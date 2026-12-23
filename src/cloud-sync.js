let cloudClient = null,
  cloudUser = null,
  cloudTimer = null,
  cloudBusy = false,
  cloudQueued = false,
  cloudStatus = "Local",
  cloudConflicts = new Map(),
  cloudActivating = false,
  cloudPullRequested = false;
const cloudTable = "oficina_progress";
function cloudAvailable() {
  return (
    typeof window !== "undefined" &&
    window.supabase &&
    CLOUD_URL &&
    CLOUD_PUBLISHABLE_KEY
  );
}
function cloudHash(payload) {
  return fingerprint(canonical(payload));
}
function cloudBase() {
  return data.cloudBaseline || (data.cloudBaseline = {});
}
function cloudProfile() {
  return { devName: data.devName || "", last: data.last || 0 };
}
function localCloudRows() {
  const rows = new Map([[-1, cloudProfile()]]);
  for (const [key, value] of Object.entries(data.sessions)) {
    const id = Number(key);
    if (Number.isInteger(id) && id >= 0 && id < L.length) rows.set(id, value);
  }
  return rows;
}
function cloudBlank(id, payload) {
  if (id === -1) return !payload.devName && Number(payload.last || 0) === 0;
  return (
    !payload.done &&
    !payload.warmPassed &&
    !payload.practicePassed &&
    !payload.verifyPassed &&
    !payload.pendingReview &&
    !payload.review &&
    !payload.notes?.trim() &&
    !payload.plan?.trim() &&
    !payload.application?.trim() &&
    !payload.warmWhy?.trim() &&
    !payload.reflections?.some(Boolean) &&
    Number(payload.maxStage || 0) === 0
  );
}
function cloudDecide(id, local, remote, baseline) {
  if (!local) return remote ? "pull" : "idle";
  if (!remote) return cloudBlank(id, local) ? "idle" : "insert";
  const localHash = cloudHash(local),
    remoteHash = cloudHash(remote.payload);
  if (localHash === remoteHash) return "same";
  if (baseline) {
    const changedLocal = localHash !== baseline.hash,
      changedRemote = remoteHash !== baseline.hash;
    if (changedLocal && !changedRemote) return "push";
    if (changedRemote && !changedLocal) return "pull";
  }
  if (cloudBlank(id, local)) return "pull";
  if (cloudBlank(id, remote.payload)) return "push";
  if (id === -1 && local.devName === remote.payload.devName) return "pull";
  return "conflict";
}
function cloudPersistLocal() {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
    if (data.cloudOwner)
      localStorage.setItem(
        KEY + ":user:" + data.cloudOwner,
        JSON.stringify(data),
      );
  } catch {
    showToast("Não foi possível salvar localmente. Exporte o backup.");
  }
}
function cloudApply(id, payload) {
  if (id === -1) {
    data.devName =
      typeof payload.devName === "string" ? payload.devName.slice(0, 30) : "";
    if (Number.isInteger(payload.last) && L[payload.last])
      data.last = payload.last;
    return;
  }
  if (!L[id] || !payload || typeof payload !== "object") return;
  const merged = fresh(L[id]);
  for (const key of Object.keys(merged))
    if (Object.hasOwn(payload, key)) merged[key] = payload[key];
  for (const key of [
    "workspace",
    "review",
    "reviewHistory",
    "pendingReview",
    "selfAssessment",
    "reviewRequested",
    "completedAt",
    "lastReview",
    "recallHistory",
  ])
    if (Object.hasOwn(payload, key)) merged[key] = payload[key];
  if (
    !Array.isArray(merged.answers) ||
    !Array.isArray(merged.reflections) ||
    typeof merged.notes !== "string" ||
    typeof merged.maxStage !== "number"
  )
    return;
  data.sessions[id] = merged;
}
function cloudSetStatus(status) {
  cloudStatus = status;
  const button = $("cloudBtn");
  if (button) {
    button.dataset.cloud = cloudUser ? "connected" : "local";
    button.title = status;
    button.innerHTML = `<span class="cloud-icon">${cloudUser ? "●" : "☁"}</span><span class="cloud-label">${cloudUser ? "Nuvem" : "Sincronizar"}</span>`;
  }
}
function scheduleCloudSync() {
  if (!cloudUser || data.cloudOwner !== cloudUser.id) return;
  clearTimeout(cloudTimer);
  cloudSetStatus("Alterações pendentes");
  cloudTimer = setTimeout(() => syncCloud(), 1300);
}
async function cloudWrite(id, payload, remote) {
  const sent = wsClone(payload),
    row = {
      user_id: cloudUser.id,
      ticket_id: id,
      payload: sent,
      revision: remote ? Number(remote.revision) + 1 : 1,
    };
  let response;
  if (remote) {
    response = await cloudClient
      .from(cloudTable)
      .update({ payload: row.payload, revision: row.revision })
      .eq("user_id", cloudUser.id)
      .eq("ticket_id", id)
      .eq("revision", remote.revision)
      .select("revision");
  } else
    response = await cloudClient
      .from(cloudTable)
      .insert(row)
      .select("revision");
  if (response.error) {
    if (response.error.code === "23505") return false;
    throw Error(response.error.message || "Erro ao salvar na nuvem.");
  }
  if (!response.data?.length) return false;
  cloudBase()[id] = {
    hash: cloudHash(sent),
    revision: Number(response.data[0].revision),
  };
  if (cloudHash(payload) !== cloudHash(sent)) cloudQueued = true;
  return true;
}
async function syncCloud(initial = false) {
  if (!cloudUser || data.cloudOwner !== cloudUser.id || !cloudClient) return;
  if (cloudBusy) {
    cloudQueued = true;
    cloudPullRequested = cloudPullRequested || initial;
    return;
  }
  cloudBusy = true;
  cloudSetStatus("Sincronizando…");
  let changed = false;
  try {
    const response = await cloudClient
      .from(cloudTable)
      .select("ticket_id, revision, payload")
      .eq("user_id", cloudUser.id)
      .limit(1000);
    if (response.error) throw Error(response.error.message);
    const remoteRows = new Map(
      response.data.map((row) => [Number(row.ticket_id), row]),
    );
    const localRows = localCloudRows(),
      all = new Set([...localRows.keys(), ...remoteRows.keys()]);
    cloudConflicts.clear();
    for (const id of all) {
      const local = localRows.get(id),
        remote = remoteRows.get(id),
        action = cloudDecide(id, local, remote, cloudBase()[id]);
      if (action === "pull") {
        cloudApply(id, remote.payload);
        cloudBase()[id] = {
          hash: cloudHash(remote.payload),
          revision: Number(remote.revision),
        };
        changed = true;
      } else if (action === "same") {
        cloudBase()[id] = {
          hash: cloudHash(remote.payload),
          revision: Number(remote.revision),
        };
      } else if (action === "insert" || action === "push") {
        if (!(await cloudWrite(id, local, remote))) {
          cloudQueued = true;
        }
      } else if (action === "conflict") {
        cloudConflicts.set(id, { local: wsClone(local), remote });
      }
    }
    cloudPersistLocal();
    cloudSetStatus(
      cloudConflicts.size ? "Conflitos para resolver" : "Tudo sincronizado",
    );
    if (changed && view === "lesson") {
      if (initial && unlocked(data.last) && data.last !== current) {
        current = data.last;
        const s = session(current);
        stage = Math.min(s.cursor, s.maxStage);
        renderLesson();
      } else if (data.sessions[current]) {
        stage = Math.min(session().cursor, session().maxStage);
        renderLesson();
      }
      refreshNav();
    } else if (changed && view === "journal") renderJournal();
    else if(changed && view === "home") dashboardOpen(true);
    else if(changed && view === "progress") dashboardProgress(true);
    if (cloudConflicts.size)
      showToast(
        "Há versões diferentes de um ticket. Abra Nuvem para escolher.",
      );
  } catch (error) {
    cloudSetStatus("Offline ou sincronização pendente");
    showToast(
      "Progresso salvo localmente. Nuvem: " +
        String(error.message || "falha").slice(0, 130),
    );
  } finally {
    cloudBusy = false;
    if (cloudQueued) {
      const again = cloudPullRequested;
      cloudQueued = false;
      cloudPullRequested = false;
      setTimeout(() => syncCloud(again), 300);
    }
  }
}
async function cloudActivate(authSession) {
  const user = authSession?.user;
  if (!user) return;
  if (cloudUser?.id === user.id && data.cloudOwner === user.id) return;
  if (cloudActivating) return;
  cloudActivating = true;
  try {
    if (data.cloudOwner && data.cloudOwner !== user.id) {
      cloudPersistLocal();
      let saved = null;
      try {
        saved = JSON.parse(
          localStorage.getItem(KEY + ":user:" + user.id) || "null",
        );
      } catch {}
      data = saved?.sessions
        ? saved
        : { sessions: {}, last: 0, introSeen: true, teamIntroSeen: true };
    } else if (!data.cloudOwner) {
      let saved = null;
      try {
        saved = JSON.parse(
          localStorage.getItem(KEY + ":user:" + user.id) || "null",
        );
      } catch {}
      if (
        saved?.sessions &&
        Object.values(data.sessions).every((s) => cloudBlank(0, s))
      )
        data = saved;
    }
    data.cloudOwner = user.id;
    data.cloudBaseline = data.cloudBaseline || {};
    cloudUser = user;
    cloudPersistLocal();
    await syncCloud(true);
    refreshNav();
    if (view === "lesson") renderLesson();
    else if(view === "home") dashboardOpen(true);
    else if(view === "progress") dashboardProgress(true);
  } finally {
    cloudActivating = false;
  }
}
async function cloudSignOut() {
  clearTimeout(cloudTimer);
  if (cloudBusy) {
    cloudSetStatus("Aguarde a sincronização");
    cloudModalStatus(
      "Aguarde a sincronização atual terminar antes de sair.",
      "bad",
    );
    return;
  }
  cloudPersistLocal();
  const { error } = await cloudClient.auth.signOut();
  if (error) {
    cloudModalStatus(error.message, "bad");
    return;
  }
  cloudUser = null;
  cloudConflicts.clear();
  const anonymous = {
    sessions: {},
    last: 0,
    introSeen: true,
    teamIntroSeen: true,
  };
  data = anonymous;
  cloudPersistLocal();
  cloudSetStatus("Somente local");
  closeModal();
  openLesson(0, 0);
}
function cloudModalStatus(message, kind = "") {
  const el = $("cloudFeedback");
  if (el) {
    el.className = "feedback " + kind;
    el.textContent = message;
  }
}
function cloudConflictMarkup() {
  if (!cloudConflicts.size) return "";
  return `<div class="review-gate"><h3>Versões diferentes</h3><p>O mesmo ticket foi modificado em dois dispositivos. Escolha qual versão deseja manter sincronizada. A outra ficará arquivada no backup local.</p>${[...cloudConflicts.entries()].map(([id, p]) => `<div class="review-row"><div><b>${id === -1 ? "Perfil de dev" : esc(L[id]?.title || "Ticket " + id)}</b><small>Local: ${p.local?.done ? "concluído" : "em andamento"} · Nuvem: ${p.remote.payload?.done ? "concluído" : "em andamento"}</small></div><div class="actions"><button class="small secondary" data-choice="local" data-conflict="${id}">Este aparelho</button><button class="small secondary" data-choice="remote" data-conflict="${id}">Nuvem</button></div></div>`).join("")}</div>`;
}
async function resolveCloudConflict(id, pick) {
  const conflict = cloudConflicts.get(id);
  if (!conflict) return;
  if (cloudBusy) {
    cloudModalStatus("Aguarde o fim da sincronização.", "bad");
    return;
  }
  try {
    const latestLocal = localCloudRows().get(id) || conflict.local;
    data.cloudArchive = data.cloudArchive || [];
    data.cloudArchive.push({
      ticketId: id,
      at: new Date().toISOString(),
      payload:
        pick === "local" ? conflict.remote.payload : wsClone(latestLocal),
    });
    if (pick === "local") {
      if (!(await cloudWrite(id, latestLocal, conflict.remote))) {
        cloudModalStatus(
          "A versão na nuvem mudou novamente. Tente sincronizar.",
          "bad",
        );
        return;
      }
    } else {
      cloudApply(id, conflict.remote.payload);
      cloudBase()[id] = {
        hash: cloudHash(conflict.remote.payload),
        revision: Number(conflict.remote.revision),
      };
    }
    cloudConflicts.delete(id);
    cloudPersistLocal();
    refreshNav();
    if (view === "lesson") {
      stage = Math.min(session().cursor, session().maxStage);
      renderLesson();
    }
    showCloud();
    await syncCloud();
  } catch (error) {
    cloudModalStatus(error.message, "bad");
  }
}
function showCloud() {
  if (!cloudAvailable()) {
    openModal(
      `<h2 id="modalTitle">Sincronização</h2><p>A configuração do banco online ainda não foi fornecida. Você pode continuar estudando localmente e usar o backup JSON.</p><button class="primary" id="closeCloud">Voltar</button>`,
    );
    $("closeCloud").onclick = closeModal;
    return;
  }
  if (cloudUser) {
    openModal(
      `<div class="label">OFICINA 404 · NUVEM</div><h2 id="modalTitle">Seu progresso sincronizado</h2><p>Conta: ${esc(cloudUser.email || "Usuário autenticado")}</p><div class="info"><strong>${esc(cloudStatus)}</strong>Os tickets, respostas, código, SQL, anotações, reflexões e pareceres são sincronizados por ticket. Cada aparelho mantém também uma cópia local.</div>${cloudConflictMarkup()}<div class="actions"><button class="primary" id="syncNow">Sincronizar agora</button><button class="secondary" id="closeCloud">Voltar ao treino</button><button class="small ghost" id="cloudLogout">Sair da conta</button></div><div id="cloudFeedback" class="feedback"></div>`,
    );
    $("syncNow").onclick = async () => {
      await syncCloud();
      showCloud();
    };
    $("closeCloud").onclick = closeModal;
    $("cloudLogout").onclick = cloudSignOut;
    document
      .querySelectorAll("[data-conflict]")
      .forEach(
        (b) =>
          (b.onclick = () =>
            resolveCloudConflict(Number(b.dataset.conflict), b.dataset.choice)),
      );
    return;
  }
  openModal(
    `<div class="label">OFICINA 404 · NUVEM</div><h2 id="modalTitle">Continue em qualquer dispositivo</h2><p>Crie uma conta uma única vez e entre com o mesmo e-mail no PC e no celular. Seus dados de estudo serão armazenados no banco da Oficina, com acesso restrito à sua conta autenticada.</p><form id="cloudForm"><div class="question-row"><label for="cloudEmail">E-mail</label><input id="cloudEmail" type="email" autocomplete="email" required placeholder="voce@email.com"></div><div class="question-row"><label for="cloudPassword">Senha</label><input id="cloudPassword" type="password" autocomplete="current-password" minlength="8" required placeholder="Pelo menos 8 caracteres"></div><div class="actions"><button class="primary" type="submit">Entrar</button><button class="secondary" type="button" id="cloudSignup">Criar conta</button></div></form><p class="stage-note">Ao criar a conta, confirme o e-mail e volte à Oficina para entrar. A sincronização transfere suas respostas e registros ao Supabase.</p><div class="actions"><button class="small ghost" id="closeCloud">Continuar localmente</button></div><div class="feedback" id="cloudFeedback"></div>`,
  );
  $("cloudForm").onsubmit = (e) => {
    e.preventDefault();
    cloudLogin(false);
  };
  $("cloudSignup").onclick = () => cloudLogin(true);
  $("closeCloud").onclick = closeModal;
}
async function cloudLogin(signUp) {
  const email = $("cloudEmail").value.trim(),
    password = $("cloudPassword").value;
  if (!email.includes("@") || password.length < 8) {
    cloudModalStatus(
      "Digite um e-mail válido e uma senha com pelo menos oito caracteres.",
      "bad",
    );
    return;
  }
  cloudModalStatus(signUp ? "Criando conta…" : "Conectando…");
  try {
    const result = signUp
      ? await cloudClient.auth.signUp({ email, password })
      : await cloudClient.auth.signInWithPassword({ email, password });
    if (result.error) throw Error(result.error.message);
    $("cloudPassword").value = "";
    if (result.data.session) {
      await cloudActivate(result.data.session);
      closeModal();
      showToast("Conta conectada. Progresso sincronizado.");
    } else
      cloudModalStatus(
        "Confira seu e-mail para confirmar a conta. Depois volte e entre com o mesmo e-mail e senha.",
        "good",
      );
  } catch (error) {
    cloudModalStatus(error.message, "bad");
  }
}
function initCloud() {
  if (!cloudAvailable()) return;
  cloudClient = window.supabase.createClient(CLOUD_URL, CLOUD_PUBLISHABLE_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      storageKey: "oficina404-auth",
    },
  });
  cloudClient.auth.onAuthStateChange((event, s) => {
    if (s) setTimeout(() => cloudActivate(s), 0);
  });
  cloudClient.auth.getSession().then(({ data: { session } }) => {
    if (session) cloudActivate(session);
  });
  window.addEventListener("online", () => syncCloud());
  window.addEventListener("focus", () => {
    if (document.visibilityState === "visible") syncCloud();
  });
  setInterval(() => {
    if (document.visibilityState === "visible") syncCloud();
  }, 45000);
  cloudSetStatus("Somente local");
}
