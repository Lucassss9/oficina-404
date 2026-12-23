const workspaceStyles = {
  java: "Java | IDE de treino",
  sql: "SQL | conexão local",
  board: "Planejamento | quadro do ticket",
  logic: "Lógica | mesa de dedução",
  debug: "Debug | execução monitorada",
  net: "Ciber | console de rede",
  firewall: "Ciber | política de tráfego",
  docs: "Documentação | leitura técnica",
  project: "Java | explorador de projeto",
};
const wsClone = (v) => JSON.parse(JSON.stringify(v));
function canonical(v) {
  if (Array.isArray(v)) return v.map(canonical);
  if (v && typeof v === "object")
    return Object.fromEntries(
      Object.keys(v)
        .sort()
        .map((k) => [k, canonical(v[k])]),
    );
  return v;
}
const wsEqual = (a, b) =>
  JSON.stringify(canonical(a)) === JSON.stringify(canonical(b));
function initWorkspace(l, s) {
  if (!s.workspace) s.workspace = {};
  const w = s.workspace,
    config = l.task.workspace;
  if (!config) return w;
  if (w.kind !== config.kind) {
    s.workspace = {
      kind: config.kind,
      passed: false,
      code: config.starter || "",
      log: [],
      board: {},
      rows: [],
      rules: [],
      order: [],
      trace: [],
      traceIndex: 0,
      tab: "editor",
    };
    if (config.kind === "board")
      s.workspace.board = Object.fromEntries(
        config.columns.map((c) => [c, ""]),
      );
    if (config.kind === "logic")
      s.workspace.rows = config.rows.map(() => config.cols.map(() => ""));
    if (config.kind === "project")
      s.workspace.order = config.items.map((x) => ({ name: x.name, dest: "" }));
    return s.workspace;
  }
  return w;
}
function workspaceHeader(cfg, detail, body) {
  return `<div class="labdesk" id="labdesk" data-kind="${cfg.kind}"><div class="desk-title"><span class="desk-dot"></span><span>${esc(workspaceStyles[cfg.kind] || "Bancada")}</span><span class="desk-file">${esc(detail || "")}</span><button class="desk-expand" id="expandDesk" title="Expandir bancada">⤢</button></div>${body}</div>`;
}
function renderWorkspace(l, s) {
  const cfg = l.task.workspace;
  if (!cfg) return "";
  const w = initWorkspace(l, s);
  if (cfg.kind === "board" || cfg.kind === "docs")
    return renderPlanningDesk(cfg, w);
  if (cfg.kind === "logic") return renderLogicDesk(cfg, w);
  if (cfg.kind === "project") return renderProjectDesk(cfg, w);
  if (cfg.kind === "java" || cfg.kind === "debug")
    return renderJavaDesk(cfg, w);
  if (cfg.kind === "sql") return renderSQLDesk(cfg, w);
  if (cfg.kind === "net") return renderNetDesk(cfg, w);
  if (cfg.kind === "firewall") return renderFirewallDesk(cfg, w);
  return "";
}
function bindWorkspace(l, s) {
  const cfg = l.task.workspace;
  if (!cfg) return;
  const w = initWorkspace(l, s);
  const expand = $("expandDesk");
  if (expand)
    expand.onclick = () => {
      $("labdesk").classList.toggle("desk-expanded");
      expand.textContent = $("labdesk").classList.contains("desk-expanded")
        ? "⤡"
        : "⤢";
      setTimeout(() => window.activeDeskEditor?.refresh(), 80);
    };
  const root = $("labdesk");
  if (!root) return;
  const changed = () => {
    w.passed = false;
    s.practicePassed = false;
    $("forwardStage").disabled = true;
    persist();
  };
  if (cfg.kind === "board" || cfg.kind === "docs") {
    root.querySelectorAll("[data-board]").forEach(
      (input) =>
        (input.oninput = () => {
          w.board[input.dataset.board] = input.value;
          changed();
        }),
    );
    $("checkBoard").onclick = () => {
      const done = cfg.columns.every((c) => isThought(w.board[c]));
      w.passed = done;
      persist();
      deskMessage(
        done
          ? "Quadro preenchido. Confira se as partes explicam o requisito e avance para as perguntas do ticket."
          : "Complete os campos do quadro com sua própria análise.",
        done ? "good" : "bad",
      );
    };
    return;
  }
  if (cfg.kind === "logic") {
    root.querySelectorAll("[data-cell]").forEach(
      (input) =>
        (input.onclick = () => {
          const [r, c] = input.dataset.cell.split(",").map(Number),
            old = w.rows[r][c];
          w.rows[r][c] = old === "" ? "✓" : old === "✓" ? "×" : "";
          input.textContent = w.rows[r][c] || "·";
          input.dataset.mark = w.rows[r][c];
          changed();
        }),
    );
    $("checkLogic").onclick = () => {
      const actual = w.rows.map((row) => row.map((v) => v === "✓"));
      const allMarked = w.rows.every((row) => row.every((v) => v !== ""));
      const ok = allMarked && wsEqual(actual, cfg.answer);
      w.passed = ok;
      persist();
      deskMessage(
        ok
          ? "Todas as combinações estão coerentes com as pistas."
          : !allMarked
            ? "Marque ✓ ou × em todas as casas antes de validar."
            : "Há uma ou mais inferências incompatíveis com as pistas. Revise cada linha.",
        ok ? "good" : "bad",
      );
    };
    return;
  }
  if (cfg.kind === "project") {
    root.querySelectorAll("[data-destination]").forEach(
      (input) =>
        (input.onchange = () => {
          w.order[Number(input.dataset.destination)].dest = input.value;
          changed();
        }),
    );
    $("checkStructure").onclick = () => {
      const correct = cfg.items.filter(
        (item, i) => item.dest === w.order[i].dest,
      ).length;
      w.passed = correct === cfg.items.length;
      persist();
      deskMessage(
        `${correct}/${cfg.items.length} arquivos no local correto.`,
        w.passed ? "good" : "bad",
      );
    };
    return;
  }
  if (cfg.kind === "java" || cfg.kind === "debug") {
    bindCodeEditor(w, changed, "java");
    $("runDesk").onclick = () => runJavaDesk(cfg, w);
    $("debugDesk").onclick = () => debugJavaDesk(cfg, w);
    $("resetDesk").onclick = () => {
      w.code = cfg.starter || "";
      w.trace = [];
      w.traceIndex = 0;
      w.log = [];
      setDeskCode(w.code);
      changed();
      $("deskOutput").innerHTML =
        '<span class="desk-muted">Console reiniciado.</span>';
    };
    return;
  }
  if (cfg.kind === "sql") {
    bindCodeEditor(w, changed, "sql");
    $("runDesk").onclick = () => runSQLDesk(cfg, w);
    $("resetDesk").onclick = () => {
      w.code = cfg.starter || "";
      setDeskCode(w.code);
      changed();
      $("deskOutput").innerHTML =
        '<span class="desk-muted">Banco reiniciado para o estado inicial.</span>';
    };
    root
      .querySelectorAll("[data-table]")
      .forEach((b) => (b.onclick = () => showSQLTable(cfg, b.dataset.table)));
    return;
  }
  if (cfg.kind === "net") {
    const input = $("networkInput");
    const execute = () => {
      const cmd = input.value.trim();
      if (!cmd) return;
      const reply = netCommand(cfg, cmd);
      w.log.push("$ " + cmd + "\n" + reply);
      $("deskOutput").textContent = w.log.join("\n");
      $("deskOutput").scrollTop = $("deskOutput").scrollHeight;
      input.value = "";
      persist();
      if (
        cfg.required.every((command) =>
          w.log.some((row) => row.startsWith("$ " + command + "\n")),
        )
      ) {
        w.passed = true;
        persist();
        deskMessage(
          "Você executou os comandos de investigação esperados. Use as evidências para responder ao ticket.",
          "good",
        );
      }
    };
    $("runDesk").onclick = execute;
    input.onkeydown = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        execute();
      }
    };
    return;
  }
  if (cfg.kind === "firewall") {
    root.querySelectorAll("[data-rule]").forEach(
      (input) =>
        (input.onchange = () => {
          w.rules[Number(input.dataset.rule)][input.dataset.field] =
            input.value;
          changed();
        }),
    );
    $("addRule").onclick = () => {
      if (w.rules.length >= cfg.maxRules) return;
      w.rules.push({ origin: "Todas", port: "443", action: "PERMITIR" });
      changed();
      refreshWorkspace();
    };
    root.querySelectorAll("[data-remove-rule]").forEach(
      (b) =>
        (b.onclick = () => {
          w.rules.splice(Number(b.dataset.removeRule), 1);
          changed();
          refreshWorkspace();
        }),
    );
    $("runDesk").onclick = () => {
      const actual = cfg.packets.map((p) => ({
        ...p,
        decision: fireDecision(w.rules, p),
      }));
      w.passed = actual.every((p) => p.decision === p.expected);
      persist();
      $("deskOutput").innerHTML = actual
        .map(
          (p) =>
            `<div class="desk-test ${p.decision === p.expected ? "pass" : "fail"}"><span>${esc(p.origin)} → TCP ${p.port}</span><span>${esc(p.decision)} ${p.decision === p.expected ? "✓" : "✗"}</span></div>`,
        )
        .join("");
      deskMessage(
        w.passed
          ? "Política validada para todos os pacotes de teste."
          : "Há pacotes tratados de maneira diferente da política solicitada.",
        w.passed ? "good" : "bad",
      );
    };
  }
}
function refreshWorkspace() {
  const l = L[current],
    s = session();
  const old = $("labdesk");
  if (!old) return;
  const div = document.createElement("div");
  div.innerHTML = renderWorkspace(l, s);
  old.replaceWith(div.firstElementChild);
  bindWorkspace(l, s);
}
function deskMessage(text, type) {
  const out = $("deskMessage");
  if (out) {
    out.textContent = text;
    out.className = "desk-message " + type;
  }
}
function renderPlanningDesk(cfg, w) {
  const body = `<div class="desk-body planning-desk"><div class="desk-toolbar"><span class="desk-muted">${esc(cfg.description || "Organize sua análise em partes.")}</span><button class="desk-action" id="checkBoard">Revisar quadro</button></div><div class="planning-grid">${cfg.columns.map((name, i) => `<section class="planning-card"><div class="planning-head"><span class="planning-index">${String(i + 1).padStart(2, "0")}</span><b>${esc(name)}</b></div><textarea data-board="${esc(name)}" placeholder="${esc(cfg.prompts?.[i] || "Escreva sua análise...")}">${esc(w.board[name] || "")}</textarea></section>`).join("")}</div><div class="desk-message ${w.passed ? "good" : ""}" id="deskMessage">${w.passed ? "Quadro preenchido." : ""}</div></div>`;
  return workspaceHeader(
    cfg,
    cfg.kind === "docs" ? "contrato.md" : "ticket.board",
    body,
  );
}
function renderLogicDesk(cfg, w) {
  return workspaceHeader(
    cfg,
    "regras.grid",
    `<div class="desk-body"><div class="desk-toolbar"><span class="desk-muted">Clique em cada casa para alternar · → ✓ → ×.</span><button class="desk-action" id="checkLogic">Validar hipóteses</button></div><div class="matrix-wrap"><table class="deduction-table"><thead><tr><th>Possibilidade</th>${cfg.cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${cfg.rows.map((r, i) => `<tr><th>${esc(r)}</th>${cfg.cols.map((c, j) => `<td><button data-cell="${i},${j}" data-mark="${esc(w.rows[i][j])}" aria-label="${esc(r)}: ${esc(c)}">${w.rows[i][j] || "·"}</button></td>`).join("")}</tr>`).join("")}</tbody></table></div><div id="deskMessage" class="desk-message ${w.passed ? "good" : ""}">${w.passed ? "Grade validada." : ""}</div></div>`,
  );
}
function renderProjectDesk(cfg, w) {
  return workspaceHeader(
    cfg,
    "projeto/",
    `<div class="desk-body"><div class="desk-toolbar"><span class="desk-muted">Atribua cada arquivo ao diretório correto.</span><button class="desk-action" id="checkStructure">Verificar estrutura</button></div><div class="project-layout"><div class="project-tree"><div class="tree-title">▾ ${esc(cfg.root || "projeto")}</div>${cfg.folders.map((p) => `<div>▸ ${esc(p)}</div>`).join("")}</div><div class="project-files">${cfg.items.map((item, i) => `<label class="project-file"><span>◇ ${esc(item.name)}</span><select data-destination="${i}"><option value="">Mover para...</option>${cfg.folders.map((folder) => `<option ${w.order[i].dest === folder ? "selected" : ""}>${esc(folder)}</option>`).join("")}</select></label>`).join("")}</div></div><div class="desk-message ${w.passed ? "good" : ""}" id="deskMessage">${w.passed ? "Estrutura validada." : ""}</div></div>`,
  );
}
function renderEditor(cfg, w, language) {
  return `<div class="desk-project"><aside class="desk-tree"><div class="tree-title">EXPLORADOR</div>${
    language === "java"
      ? '<div>▾ projeto</div><div class="tree-indent">▾ src</div><div class="tree-indent tree-active">◇ Main.java</div><div class="tree-indent">▸ test</div><div>◇ README.md</div>'
      : "<div>▾ oficina.db</div>" +
        Object.keys(cfg.tables)
          .map(
            (t) =>
              `<button class="tree-table" data-table="${esc(t)}">▸ ${esc(t)}</button>`,
          )
          .join("")
  }</aside><div class="desk-editor-column"><div class="desk-tabbar"><span class="desk-tab active">${language === "java" ? "◇ Main.java" : "◇ consulta.sql"}</span><span class="desk-tab">${language === "java" ? "Java" : "SQLite"}</span></div>${language === "java" ? `<div class="desk-signature">${esc(cfg.signature)} {</div>` : ""}<div class="desk-editor-wrap"><pre id="lineNumbers" aria-hidden="true">${w.code
    .split("\n")
    .map((_, i) => i + 1)
    .join(
      "\n",
    )}</pre><textarea spellcheck="false" autocorrect="off" autocomplete="off" autocapitalize="none" aria-label="Editor ${language}" class="desk-editor" id="deskEditor">${esc(w.code)}</textarea></div>${language === "java" ? '<div class="desk-signature">}</div>' : ""}</div></div>`;
}
function renderJavaDesk(cfg, w) {
  const body = `${renderEditor(cfg, w, "java")}<div class="desk-toolbar"><button class="desk-action" id="runDesk">▶ Executar testes</button><button class="desk-action secondary-desk" id="debugDesk">◉ ${w.trace.length ? "Próximo passo" : "Depurar"}</button><button class="desk-action secondary-desk" id="resetDesk">Reiniciar código</button></div><div class="desk-output-head"><span>RUN / TESTS</span><span>${cfg.tests.length} casos disponíveis</span></div><div id="deskOutput" class="desk-output">${w.log?.length ? w.log.map((x) => `<div class="desk-test ${x.ok ? "pass" : "fail"}"><span>${esc(x.text)}</span><span>${x.ok ? "PASS" : "FAIL"}</span></div>`).join("") : '<span class="desk-muted">Escreva a implementação no corpo do método e execute os testes.</span>'}</div><div class="desk-message ${w.passed ? "good" : ""}" id="deskMessage">${w.passed ? "Todos os testes conferem." : ""}</div><div class="desk-foot">Simulador didático de um subconjunto de Java · métodos e lógica local</div>`;
  return workspaceHeader(cfg, "Main.java", body);
}
function renderSQLDesk(cfg, w) {
  return workspaceHeader(
    cfg,
    "oficina.db",
    `${renderEditor(cfg, w, "sql")}<div class="desk-toolbar"><button class="desk-action" id="runDesk">▶ Executar SQL</button><button class="desk-action secondary-desk" id="resetDesk">Restaurar dados</button><span class="desk-muted">SQLite local</span></div><div class="desk-output-head"><span>RESULT GRID</span><span>Banco temporário</span></div><div id="deskOutput" class="desk-output">${w.result ? sqlResultsHTML(w.result) : '<span class="desk-muted">Execute uma consulta ou abra uma tabela no explorador.</span>'}</div><div id="deskMessage" class="desk-message ${w.passed ? "good" : ""}">${w.passed ? "Resultado validado." : ""}</div><div class="desk-foot">Banco SQLite real incorporado · dados fictícios · cada execução começa do estado inicial</div>`,
  );
}
function bindCodeEditor(w, changed, language) {
  const editor = $("deskEditor");
  window.activeDeskEditor = null;
  const onChange = () => {
    if (w.code === editor.value) return;
    w.code = editor.value;
    w.trace = [];
    w.traceIndex = 0;
    w.log = [];
    w.result = null;
    updateLineNumbers();
    changed();
    if ($("deskOutput"))
      $("deskOutput").innerHTML =
        '<span class="desk-muted">Código alterado. Execute novamente para conferir.</span>';
    if ($("deskMessage")) $("deskMessage").textContent = "";
    if ($("debugDesk")) $("debugDesk").textContent = "◉ Depurar";
  };
  editor.oninput = onChange;
  if (typeof CodeMirror !== "undefined") {
    const cm = CodeMirror.fromTextArea(editor, {
      mode: language === "java" ? "text/x-java" : "text/x-sql",
      theme: "oficina",
      lineNumbers: true,
      matchBrackets: true,
      autoCloseBrackets: true,
      indentUnit: 4,
      tabSize: 4,
      lineWrapping: true,
      extraKeys: {
        "Ctrl-Enter": () => $("runDesk").click(),
        "Cmd-Enter": () => $("runDesk").click(),
      },
    });
    window.activeDeskEditor = cm;
    $("lineNumbers").style.display = "none";
    cm.on("change", () => {
      cm.save();
      onChange();
    });
    cm.setSize("100%", 200);
    setTimeout(() => cm.refresh(), 40);
    return;
  }
  editor.onscroll = () => {
    $("lineNumbers").scrollTop = editor.scrollTop;
  };
  editor.onkeydown = (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const start = editor.selectionStart,
        end = editor.selectionEnd;
      editor.setRangeText("    ", start, end, "end");
      editor.dispatchEvent(new Event("input", { bubbles: true }));
    } else if (e.key === "Enter" && e.ctrlKey) {
      e.preventDefault();
      $("runDesk").click();
    }
  };
  updateLineNumbers();
}
function setDeskCode(code) {
  if (
    window.activeDeskEditor &&
    window.activeDeskEditor.getTextArea() === $("deskEditor")
  )
    window.activeDeskEditor.setValue(code);
  else $("deskEditor").value = code;
  updateLineNumbers();
}
function updateLineNumbers() {
  const ed = $("deskEditor"),
    gutter = $("lineNumbers");
  if (ed && gutter) {
    gutter.textContent = ed.value
      .split("\n")
      .map((_, i) => i + 1)
      .join("\n");
    gutter.scrollTop = ed.scrollTop;
  }
}
function javaValue(v) {
  if (typeof v === "string") return JSON.stringify(v);
  if (v === undefined) return "void";
  return JSON.stringify(v);
}
function runJavaDesk(cfg, w) {
  w.trace = [];
  w.traceIndex = 0;
  let ast;
  try {
    ast = parseJava(w.code);
  } catch (e) {
    w.passed = false;
    w.log = [{ ok: false, text: e.message }];
    $("deskOutput").textContent = e.message;
    deskMessage("Revise a sintaxe indicada e execute novamente.", "bad");
    persist();
    return;
  }
  w.log = cfg.tests.map((test, i) => {
    try {
      const result = executeJava(
        ast,
        test.args || {},
        cfg.types || {},
        undefined,
      );
      const ok = test.error
        ? false
        : wsEqual(result.value, test.expected) &&
          (!test.fields ||
            Object.entries(test.fields).every(([k, v]) =>
              wsEqual(result.vars[k], v),
            ));
      return {
        ok,
        text: `${test.name || "Caso " + (i + 1)} · esperado ${javaValue(test.expected)} · retorno ${javaValue(result.value)}${test.fields ? " · campos " + javaValue(Object.fromEntries(Object.entries(test.fields).map(([k]) => [k, result.vars[k]]))) : ""}`,
      };
    } catch (e) {
      const ok = Boolean(test.error && e.message.includes(test.error));
      return { ok, text: `${test.name || "Caso " + (i + 1)} · ${e.message}` };
    }
  });
  w.passed = w.log.every((x) => x.ok);
  persist();
  $("deskOutput").innerHTML = w.log
    .map(
      (x) =>
        `<div class="desk-test ${x.ok ? "pass" : "fail"}"><span>${esc(x.text)}</span><span>${x.ok ? "PASS" : "FAIL"}</span></div>`,
    )
    .join("");
  deskMessage(
    w.passed
      ? "Todos os casos passaram. Agora explique suas decisões."
      : "Há testes com falha. Compare o esperado com o retorno e depure o caso.",
    w.passed ? "good" : "bad",
  );
}
function debugJavaDesk(cfg, w) {
  if (!w.trace.length) {
    try {
      const ast = parseJava(w.code),
        test = cfg.tests[0],
        trace = [];
      try {
        executeJava(ast, test.args || {}, cfg.types || {}, trace);
      } catch (e) {
        trace.push({ line: null, note: e.message, vars: {} });
      }
      w.trace = trace;
      w.traceIndex = 0;
    } catch (e) {
      deskMessage(e.message, "bad");
      return;
    }
  }
  const point = w.trace[w.traceIndex];
  if (!point) {
    deskMessage("Sem mais instruções. Execute os testes ou reinicie.", "good");
    w.trace = [];
    w.traceIndex = 0;
    return;
  }
  $("deskOutput").innerHTML =
    `<div class="debug-state"><span class="desk-muted">PASSO ${w.traceIndex + 1}/${w.trace.length}${point.line ? " · linha " + point.line : ""}</span><strong>${esc(point.note || "Estado das variáveis")}</strong><table><tbody>${
      Object.entries(point.vars)
        .map(
          ([k, v]) =>
            `<tr><td>${esc(k)}</td><td>${esc(javaValue(v))}</td></tr>`,
        )
        .join("") || "<tr><td>Nenhuma variável</td></tr>"
    }</tbody></table></div>`;
  w.traceIndex++;
  $("debugDesk").textContent =
    w.traceIndex >= w.trace.length ? "◉ Finalizar debug" : "◉ Próximo passo";
  persist();
}
function renderNetDesk(cfg, w) {
  return workspaceHeader(
    cfg,
    "iris-lab@terminal",
    `<div class="network-terminal"><div class="desk-output" id="deskOutput">${esc(w.log.join("\n") || "Oficina 404 · rede de treinamento\nDigite help para ver os comandos disponíveis.")}</div><div class="desk-shell-line"><span>dev@oficina:~$</span><input id="networkInput" placeholder="help" autocomplete="off" autocapitalize="none" spellcheck="false"><button class="desk-action" id="runDesk">Executar</button></div></div><div class="desk-message ${w.passed ? "good" : ""}" id="deskMessage">${w.passed ? "Investigações registradas." : ""}</div><div class="desk-foot">Console simulado · apenas os hosts e registros fictícios deste ticket</div>`,
  );
}
function netCommand(cfg, cmd) {
  if (cmd === "help") return Object.keys(cfg.commands).join("\n");
  return (
    cfg.commands[cmd] ??
    "Comando indisponível neste laboratório. Digite help para consultar os comandos simulados."
  );
}
function renderFirewallDesk(cfg, w) {
  return workspaceHeader(
    cfg,
    "firewall.rules",
    `<div class="desk-body"><div class="desk-toolbar"><span class="desk-muted">Processamento de cima para baixo</span><button id="addRule" class="desk-action secondary-desk" ${w.rules.length >= cfg.maxRules ? "disabled" : ""}>+ Regra</button><button id="runDesk" class="desk-action">Testar pacotes</button></div><div class="fw-list">${
      w.rules
        .map(
          (r, i) =>
            `<div class="fw-row"><span>${i + 1}</span>${[
              ["origin", ["Todas", ...cfg.origins]],
              ["port", ["Todas", ...cfg.ports]],
              ["action", ["PERMITIR", "BLOQUEAR"]],
            ]
              .map(
                ([field, list]) =>
                  `<select data-rule="${i}" data-field="${field}">${list.map((v) => `<option ${r[field] === v ? "selected" : ""}>${esc(v)}</option>`).join("")}</select>`,
              )
              .join("")}<button data-remove-rule="${i}">×</button></div>`,
        )
        .join("") || '<p class="desk-muted">Nenhuma regra explícita.</p>'
    }<div class="fw-default">POLÍTICA PADRÃO · BLOQUEAR</div></div></div><div class="desk-output-head"><span>SIMULAÇÃO DE TRÁFEGO</span></div><div class="desk-output" id="deskOutput">Configure as regras e teste as combinações.</div><div id="deskMessage" class="desk-message ${w.passed ? "good" : ""}">${w.passed ? "Validação concluída." : ""}</div>`,
  );
}
function fireDecision(rules, p) {
  return (
    rules.find(
      (r) =>
        (r.origin === "Todas" || r.origin === p.origin) &&
        (r.port === "Todas" || r.port === p.port),
    )?.action || "BLOQUEAR"
  );
}
function tokenizeJava(source) {
  const result = [];
  let i = 0,
    line = 1;
  const re =
    /\s+|\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])'|\d+(?:\.\d+)?|[A-Za-z_$][\w$]*|\+\+|--|\+=|-=|\*=|\/=|%=|==|!=|<=|>=|&&|\|\||[{}()[\].,;:+\-*/%<>=!?]/y;
  while (i < source.length) {
    re.lastIndex = i;
    const m = re.exec(source);
    if (!m)
      throw Error(`Linha ${line}: símbolo não reconhecido (${source[i]}).`);
    const value = m[0],
      startLine = line;
    line += (value.match(/\n/g) || []).length;
    i = re.lastIndex;
    if (/^\s/.test(value) || value.startsWith("//") || value.startsWith("/*"))
      continue;
    result.push({ value, line: startLine });
  }
  result.push({ value: "<fim>", line });
  return result;
}
function parseJava(source) {
  const tokens = tokenizeJava(source);
  let pos = 0;
  const peek = (offset = 0) => tokens[pos + offset]?.value || "<fim>";
  const next = () => tokens[pos++];
  const fail = (msg) => {
    throw Error(`Linha ${tokens[pos]?.line || tokens.at(-1).line}: ${msg}`);
  };
  const eat = (t) => {
    if (peek() !== t) return false;
    pos++;
    return true;
  };
  const need = (t) => {
    if (!eat(t)) fail(`esperava '${t}', recebeu '${peek()}'.`);
  };
  const identifier = () => {
    const t = next();
    if (
      !/^[A-Za-z_$][\w$]*$/.test(t.value) ||
      ["true", "false", "null"].includes(t.value)
    )
      fail("esperava um nome de variável.");
    return t.value;
  };
  const types = new Set([
    "int",
    "long",
    "double",
    "float",
    "boolean",
    "String",
    "char",
    "Integer",
    "List",
    "ArrayList",
    "Map",
    "HashMap",
    "Set",
    "HashSet",
    "var",
  ]);
  function parseType() {
    let type = next().value;
    if (eat("<")) {
      let depth = 1;
      while (depth && peek() !== "<fim>") {
        if (eat("<")) depth++;
        else if (eat(">")) depth--;
        else next();
      }
      if (depth) fail("feche o tipo genérico.");
    }
    while (peek() === "[" && peek(1) === "]") {
      next();
      next();
      type += "[]";
    }
    return type;
  }
  function arrayLiteral() {
    need("{");
    const items = [];
    if (!eat("}")) {
      do {
        items.push(expr());
      } while (eat(","));
      need("}");
    }
    return { kind: "array", items };
  }
  function primary() {
    const t = next(),
      v = t.value;
    if (v === "(") {
      const n = expr();
      need(")");
      return n;
    }
    if (v === "true" || v === "false" || v === "null")
      return {
        kind: "literal",
        value: v === "null" ? null : v === "true",
        type: v === "null" ? "null" : "boolean",
      };
    if (/^\d+(\.\d+)?$/.test(v))
      return {
        kind: "literal",
        value: Number(v),
        type: v.includes(".") ? "double" : "int",
      };
    if (v.startsWith('"')) {
      try {
        return { kind: "literal", value: JSON.parse(v), type: "String" };
      } catch {
        fail("texto inválido.");
      }
    }
    if (v.startsWith("'"))
      return { kind: "literal", value: v.slice(1, -1), type: "char" };
    if (v === "new") {
      const type = identifier();
      if (eat("<")) {
        while (peek() !== ">" && peek() !== "<fim>") next();
        need(">");
      }
      if (eat("[")) {
        if (eat("]")) return arrayLiteral();
        const len = expr();
        need("]");
        return { kind: "newArray", type, len };
      }
      need("(");
      const args = argumentsList();
      return { kind: "new", type, args };
    }
    if (/^[A-Za-z_$][\w$]*$/.test(v)) return { kind: "var", name: v };
    fail(`expressão inválida perto de '${v}'.`);
  }
  function argumentsList() {
    const args = [];
    if (!eat(")")) {
      do {
        args.push(expr());
      } while (eat(","));
      need(")");
    }
    return args;
  }
  function postfix() {
    let n = primary();
    for (;;) {
      if (eat("[")) {
        const index = expr();
        need("]");
        n = { kind: "index", obj: n, index };
      } else if (eat(".")) {
        const name = identifier();
        if (eat("("))
          n = { kind: "method", obj: n, name, args: argumentsList() };
        else n = { kind: "field", obj: n, name };
      } else if (eat("(")) {
        n = { kind: "call", fn: n, args: argumentsList() };
      } else if (peek() === "++" || peek() === "--") {
        n = { kind: "increment", target: n, op: next().value, post: true };
      } else break;
    }
    return n;
  }
  function unary() {
    const v = peek();
    if (["!", "-", "+", "++", "--"].includes(v)) {
      next();
      const n = unary();
      return ["++", "--"].includes(v)
        ? { kind: "increment", target: n, op: v, post: false }
        : { kind: "unary", op: v, right: n };
    }
    return postfix();
  }
  function fold(lower, operators) {
    let n = lower();
    while (operators.includes(peek()))
      n = { kind: "binary", op: next().value, left: n, right: lower() };
    return n;
  }
  const mul = () => fold(unary, ["*", "/", "%"]),
    add = () => fold(mul, ["+", "-"]),
    compare = () => fold(add, ["<", ">", "<=", ">="]),
    equal = () => fold(compare, ["==", "!="]),
    and = () => fold(equal, ["&&"]),
    or = () => fold(and, ["||"]);
  function expr() {
    let n = or();
    if (eat("?")) {
      const yes = expr();
      need(":");
      n = { kind: "ternary", condition: n, yes, no: expr() };
    }
    if (["=", "+=", "-=", "*=", "/=", "%="].includes(peek()))
      n = { kind: "assign", target: n, op: next().value, right: expr() };
    return n;
  }
  function declaration(end = true) {
    const line = tokens[pos].line,
      type = parseType(),
      name = identifier();
    let value = eat("=") ? (peek() === "{" ? arrayLiteral() : expr()) : null;
    if (end) need(";");
    return { kind: "declare", type, name, value, line };
  }
  function block() {
    need("{");
    const statements = [];
    while (peek() !== "}" && peek() !== "<fim>") statements.push(statement());
    need("}");
    return { kind: "block", statements };
  }
  function statement() {
    const t = tokens[pos],
      v = t.value,
      line = t.line;
    if (v === "{") return block();
    if (eat(";")) return { kind: "empty", line };
    if (eat("if")) {
      need("(");
      const condition = expr();
      need(")");
      const yes = statement(),
        no = eat("else") ? statement() : null;
      return { kind: "if", condition, yes, no, line };
    }
    if (eat("while")) {
      need("(");
      const condition = expr();
      need(")");
      return { kind: "while", condition, body: statement(), line };
    }
    if (eat("for")) {
      need("(");
      let initial = null;
      if (types.has(peek())) {
        initial = declaration(false);
        if (eat(":")) {
          const values = expr();
          need(")");
          return {
            kind: "foreach",
            variable: initial,
            values,
            body: statement(),
            line,
          };
        }
      } else if (peek() !== ";")
        initial = { kind: "expression", value: expr(), line };
      need(";");
      const condition =
        peek() === ";"
          ? { kind: "literal", value: true, type: "boolean" }
          : expr();
      need(";");
      const post = peek() === ")" ? null : expr();
      need(")");
      return { kind: "for", initial, condition, post, body: statement(), line };
    }
    if (eat("return")) {
      const value = peek() === ";" ? null : expr();
      need(";");
      return { kind: "return", value, line };
    }
    if (eat("throw")) {
      const value = expr();
      need(";");
      return { kind: "throw", value, line };
    }
    if (eat("break")) {
      need(";");
      return { kind: "break", line };
    }
    if (eat("continue")) {
      need(";");
      return { kind: "continue", line };
    }
    if (types.has(v)) return declaration();
    const value = expr();
    need(";");
    return { kind: "expression", value, line };
  }
  const statements = [];
  while (peek() !== "<fim>") statements.push(statement());
  return { kind: "block", statements };
}
function executeJava(program, input = {}, inputTypes = {}, trace = null) {
  const vars = Object.assign(Object.create(null), wsClone(input)),
    types = Object.assign(Object.create(null), inputTypes);
  let budget = 10000;
  const out = [];
  const tick = () => {
    if (--budget < 0)
      throw Error(
        "Limite do simulador atingido. Verifique a condição de parada.",
      );
  };
  const snap = (line, note) => {
    if (trace && trace.length < 180)
      trace.push({ line, note, vars: wsClone(vars) });
  };
  function typeOf(node) {
    if (node.kind === "literal") return node.type;
    if (node.kind === "var") return types[node.name] || "int";
    if (node.kind === "binary")
      return typeOf(node.left) === "double" || typeOf(node.right) === "double"
        ? "double"
        : "int";
    if (node.kind === "unary") return typeOf(node.right);
    return "int";
  }
  function getVar(name) {
    if (name === "this") return vars;
    if (name === "System") return { special: "System" };
    if (name === "Math") return { special: "Math" };
    if (!Object.prototype.hasOwnProperty.call(vars, name))
      throw Error("Variável desconhecida: " + name);
    return vars[name];
  }
  function reference(node) {
    if (node.kind === "var") {
      getVar(node.name);
      return {
        get: () => vars[node.name],
        set: (value) => {
          vars[node.name] = value;
        },
      };
    }
    if (node.kind === "field") {
      const obj = value(node.obj);
      if (!Object.prototype.hasOwnProperty.call(obj, node.name))
        throw Error("Campo desconhecido: " + node.name);
      return {
        get: () => obj[node.name],
        set: (x) => {
          obj[node.name] = x;
        },
      };
    }
    if (node.kind === "index") {
      const obj = value(node.obj),
        i = value(node.index);
      if (
        !Array.isArray(obj) ||
        !Number.isInteger(i) ||
        i < 0 ||
        i >= obj.length
      )
        throw Error("Índice fora do limite: " + i);
      return {
        get: () => obj[i],
        set: (x) => {
          obj[i] = x;
        },
      };
    }
    throw Error("O lado esquerdo não é uma variável modificável.");
  }
  function operate(op, a, b, left, right) {
    switch (op) {
      case "+":
        return a + b;
      case "-":
        return a - b;
      case "*":
        return a * b;
      case "/":
        if (b === 0) throw Error("ArithmeticException: divisão por zero");
        return typeOf(left) === "double" || typeOf(right) === "double"
          ? a / b
          : Math.trunc(a / b);
      case "%":
        if (b === 0) throw Error("ArithmeticException: divisão por zero");
        return a % b;
      case "==":
        return a === b;
      case "!=":
        return a !== b;
      case "<":
        return a < b;
      case ">":
        return a > b;
      case "<=":
        return a <= b;
      case ">=":
        return a >= b;
      default:
        throw Error("Operador indisponível: " + op);
    }
  }
  function method(obj, name, args) {
    if (obj === null) throw Error("NullPointerException");
    if (obj?.special === "System.out" && name === "println") {
      out.push(javaValue(args[0]));
      return undefined;
    }
    if (obj?.special === "Math") {
      if (["max", "min", "abs", "round"].includes(name))
        return Math[name](...args);
      throw Error("Método Math não disponível.");
    }
    if (typeof obj === "string") {
      switch (name) {
        case "length":
          return obj.length;
        case "equals":
          return obj === args[0];
        case "equalsIgnoreCase":
          return obj.toLowerCase() === String(args[0]).toLowerCase();
        case "trim":
          return obj.trim();
        case "toUpperCase":
          return obj.toUpperCase();
        case "toLowerCase":
          return obj.toLowerCase();
        case "contains":
          return obj.includes(args[0]);
        case "startsWith":
          return obj.startsWith(args[0]);
        case "substring":
          return obj.substring(...args);
        case "charAt":
          return obj.charAt(args[0]);
        case "isEmpty":
          return obj.length === 0;
      }
    }
    if (Array.isArray(obj)) {
      switch (name) {
        case "size":
          return obj.length;
        case "isEmpty":
          return obj.length === 0;
        case "get":
          if (args[0] < 0 || args[0] >= obj.length)
            throw Error("IndexOutOfBoundsException");
          return obj[args[0]];
        case "add":
          obj.push(args[0]);
          return true;
        case "contains":
          return obj.includes(args[0]);
        case "set":
          obj[args[0]] = args[1];
          return undefined;
      }
    }
    if (obj && typeof obj === "object") {
      switch (name) {
        case "get":
          return obj[args[0]] ?? null;
        case "getOrDefault":
          return Object.prototype.hasOwnProperty.call(obj, args[0])
            ? obj[args[0]]
            : args[1];
        case "containsKey":
          return Object.prototype.hasOwnProperty.call(obj, args[0]);
        case "put": {
          const old = obj[args[0]] ?? null;
          Object.defineProperty(obj, String(args[0]), {
            value: args[1],
            writable: true,
            enumerable: true,
            configurable: true,
          });
          return old;
        }
        case "size":
          return Object.keys(obj).length;
        case "isEmpty":
          return Object.keys(obj).length === 0;
      }
    }
    throw Error("Método não suportado neste simulador: " + name);
  }
  function value(n) {
    tick();
    switch (n.kind) {
      case "literal":
        return n.value;
      case "var":
        return getVar(n.name);
      case "array":
        return n.items.map(value);
      case "newArray": {
        const size = value(n.len);
        if (size < 0 || size > 1000 || !Number.isInteger(size))
          throw Error("Tamanho de vetor inválido.");
        return Array.from({ length: size }, () =>
          n.type === "boolean" ? false : n.type === "String" ? null : 0,
        );
      }
      case "new": {
        const args = n.args.map(value);
        if (n.type === "ArrayList" || n.type === "HashSet") return [];
        if (n.type === "HashMap") return Object.create(null);
        if (n.type.endsWith("Exception"))
          return { exception: n.type, message: String(args[0] ?? "") };
        throw Error("Construção não suportada: " + n.type);
      }
      case "field": {
        const obj = value(n.obj);
        if (obj === null) throw Error("NullPointerException");
        if (obj?.special === "System" && n.name === "out")
          return { special: "System.out" };
        if (n.name === "length" && Array.isArray(obj)) return obj.length;
        if (Object.prototype.hasOwnProperty.call(obj, n.name))
          return obj[n.name];
        throw Error("Campo desconhecido: " + n.name);
      }
      case "index":
        return reference(n).get();
      case "method":
        return method(value(n.obj), n.name, n.args.map(value));
      case "call":
        throw Error(
          "Use o corpo do método exibido; métodos adicionais não estão disponíveis nesta bancada.",
        );
      case "unary": {
        const v = value(n.right);
        return n.op === "!" ? !v : n.op === "-" ? -v : +v;
      }
      case "binary": {
        const a = value(n.left);
        if (n.op === "&&") return Boolean(a) && Boolean(value(n.right));
        if (n.op === "||") return Boolean(a) || Boolean(value(n.right));
        return operate(n.op, a, value(n.right), n.left, n.right);
      }
      case "ternary":
        return value(n.condition) ? value(n.yes) : value(n.no);
      case "assign": {
        const ref = reference(n.target),
          right = value(n.right);
        const next =
          n.op === "="
            ? right
            : operate(n.op[0], ref.get(), right, n.target, n.right);
        ref.set(next);
        return next;
      }
      case "increment": {
        const ref = reference(n.target),
          previous = ref.get(),
          next = previous + (n.op === "++" ? 1 : -1);
        ref.set(next);
        return n.post ? previous : next;
      }
      default:
        throw Error("Expressão não suportada.");
    }
  }
  function exec(n) {
    tick();
    if (!n) return null;
    if (n.kind === "block") {
      for (const statement of n.statements) {
        const signal = exec(statement);
        if (signal) return signal;
      }
      return null;
    }
    switch (n.kind) {
      case "empty":
        return null;
      case "declare": {
        const defaultValue =
          n.type === "boolean"
            ? false
            : n.type === "String" || n.type.endsWith("[]")
              ? null
              : 0;
        vars[n.name] = n.value ? value(n.value) : defaultValue;
        types[n.name] = n.type === "var" ? typeOf(n.value) : n.type;
        snap(n.line, "Declaração de " + n.name);
        return null;
      }
      case "expression":
        value(n.value);
        snap(n.line, "Instrução executada");
        return null;
      case "return": {
        const result = n.value ? value(n.value) : undefined;
        snap(n.line, "Retorno " + javaValue(result));
        return { kind: "return", value: result };
      }
      case "throw": {
        const ex = value(n.value);
        throw Error(`${ex?.exception || "Exception"}: ${ex?.message || ""}`);
      }
      case "if": {
        const test = Boolean(value(n.condition));
        snap(n.line, "if → " + test);
        return test ? exec(n.yes) : exec(n.no);
      }
      case "while":
        for (;;) {
          tick();
          const test = Boolean(value(n.condition));
          snap(n.line, "while → " + test);
          if (!test) break;
          const r = exec(n.body);
          if (r?.kind === "return") return r;
          if (r?.kind === "break") break;
        }
        return null;
      case "for": {
        if (n.initial) exec(n.initial);
        while (value(n.condition)) {
          tick();
          snap(n.line, "for: condição verdadeira");
          const r = exec(n.body);
          if (r?.kind === "return") return r;
          if (r?.kind === "break") break;
          if (n.post) value(n.post);
        }
        snap(n.line, "for: condição falsa ou encerrado");
        return null;
      }
      case "foreach": {
        const list = value(n.values);
        if (!Array.isArray(list))
          throw Error("A expressão do for-each precisa ser uma coleção.");
        for (const item of list) {
          tick();
          vars[n.variable.name] = item;
          types[n.variable.name] = n.variable.type;
          snap(
            n.line,
            "for-each: " + n.variable.name + " = " + javaValue(item),
          );
          const r = exec(n.body);
          if (r?.kind === "return") return r;
          if (r?.kind === "break") break;
        }
        return null;
      }
      case "break":
      case "continue":
        return { kind: n.kind };
      default:
        throw Error("Instrução não suportada.");
    }
  }
  snap(null, "Estado inicial");
  const result = exec(program);
  return { value: result?.value, vars, out };
}
let sqliteEngine = null;
function getSqlEngine() {
  return (
    sqliteEngine ||
    (sqliteEngine = initSqlJs({
      wasmBinary: Uint8Array.from(atob(SQLITE_WASM), (c) => c.charCodeAt(0)),
    }))
  );
}
function sqlResultsHTML(results) {
  if (!results?.length)
    return '<span class="desk-muted">Comando concluído sem linhas de retorno.</span>';
  return results
    .map(
      (result) =>
        `<div class="sql-grid-wrap"><table class="sql-grid"><thead><tr>${result.columns.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${result.values.map((row) => `<tr>${row.map((v) => `<td>${v === null ? '<span class="sql-null">NULL</span>' : esc(v)}</td>`).join("")}</tr>`).join("") || `<tr><td colspan="${result.columns.length}">0 linhas</td></tr>`}</tbody></table></div><div class="desk-muted">${result.values.length} linha(s)</div>`,
    )
    .join("");
}
function sqlSafe(source) {
  if (source.length > 6000)
    throw Error("Consulta muito longa para esta bancada.");
  if (/\b(?:WITH\s+RECURSIVE|ATTACH|VACUUM|load_extension)\b/i.test(source))
    throw Error("Comando indisponível nesta bancada de treinamento.");
}
function sameSQL(a, b, ordered) {
  if (a.length !== b.length) return false;
  return a.every((x, i) => {
    const actual = x.values.map((row) => JSON.stringify(row)),
      expected = b[i].values.map((row) => JSON.stringify(row));
    if (!ordered) {
      actual.sort();
      expected.sort();
    }
    return (
      x.columns.length === b[i].columns.length && wsEqual(actual, expected)
    );
  });
}
async function runSQLDesk(cfg, w) {
  const output = $("deskOutput"),
    run = $("runDesk");
  run.disabled = true;
  output.textContent = "Carregando SQLite...";
  let db, reference;
  try {
    sqlSafe(w.code);
    if (!w.code.replace(/--[^\n]*/g, "").trim())
      throw Error("Escreva uma instrução SQL antes de executar.");
    const SQL = await getSqlEngine();
    db = new SQL.Database();
    reference = new SQL.Database();
    db.exec(cfg.schema);
    reference.exec(cfg.schema);
    const actual = db.exec(w.code);
    const expected = reference.exec(cfg.answerSql);
    const actualCheck = cfg.checkSql ? db.exec(cfg.checkSql) : actual,
      expectedCheck = cfg.checkSql ? reference.exec(cfg.checkSql) : expected;
    w.result = actual.length ? actual : cfg.checkSql ? actualCheck : actual;
    const required = cfg.requires || [];
    w.passed =
      sameSQL(actualCheck, expectedCheck, cfg.ordered || false) &&
      required.every((word) =>
        new RegExp("\\b" + word + "\\b", "i").test(
          w.code.replace(/--[^\n]*/g, ""),
        ),
      );
    persist();
    output.innerHTML = sqlResultsHTML(w.result);
    deskMessage(
      w.passed
        ? "Resultado conferido com os dados de teste. Agora explique a consulta."
        : "A consulta executou, mas os dados ou comandos não atendem ao requisito.",
      w.passed ? "good" : "bad",
    );
  } catch (e) {
    w.passed = false;
    persist();
    output.textContent = "SQL error: " + e.message;
    deskMessage("Revise a sintaxe e o esquema da tabela.", "bad");
  } finally {
    db?.close();
    reference?.close();
    run.disabled = false;
  }
}
async function showSQLTable(cfg, name) {
  const output = $("deskOutput");
  if (!Object.hasOwn(cfg.tables, name)) return;
  let db;
  try {
    const SQL = await getSqlEngine();
    db = new SQL.Database();
    db.exec(cfg.schema);
    output.innerHTML =
      `<div class="desk-muted">Estrutura: ${esc(cfg.tables[name])}</div>` +
      sqlResultsHTML(db.exec("SELECT * FROM " + name + " LIMIT 15;"));
  } catch (e) {
    output.textContent = e.message;
  } finally {
    db?.close();
  }
}
