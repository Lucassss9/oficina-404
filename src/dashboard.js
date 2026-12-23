/* Learning dashboard derives every metric from saved sessions; no new personal data. */
function studyOverview(now=Date.now()) {
  const entries=STUDY_TICKETS.map(i=>({i,l:L[i],s:data.sessions[i]}));
  const done=entries.filter(e=>e.s?.done);
  const due=done.filter(e=>!e.s.lastReview?.awaitingAI&&recallDue(e.s,now)).sort((a,b)=>(Date.parse(a.s.reviewAt)||0)-(Date.parse(b.s.reviewAt)||0));
  const waiting=entries.filter(e=>e.s?.lastReview?.awaitingAI || (!e.s?.done&&e.s?.pendingReview&&e.s.reviewRequested));
  const fixes=entries.filter(e=>!e.s?.done&&e.s?.review?.status==="needs_revision"&&!e.s.reviewRequested);
  const started=entries.filter(e=>!e.s?.done&&hasStarted(e.i)&&unlocked(e.i));
  const resumed=started.find(e=>e.i===Number(data.last))||started[0];
  const next=resumed?.i??recommendedTicket();
  const tracks=STUDY_TRACK_ORDER.map(t=>{
    const rows=entries.filter(e=>e.l.track===t),scores=new Map();
    for(const {s} of rows) for(const c of s?.review?.criteria||[]){
      if(!Number.isFinite(c.score))continue;
      if(!scores.has(c.id))scores.set(c.id,[]);
      scores.get(c.id).push(c.score);
    }
    const strengths=[...scores].map(([id,values])=>({id,score:Math.round(values.reduce((a,b)=>a+b,0)/values.length),count:values.length})).sort((a,b)=>b.score-a.score);
    return {t,rows,total:rows.length,done:rows.filter(e=>e.s?.done).length,started:rows.filter(e=>!e.s?.done&&hasStarted(e.i)).length,strengths,next:rows.find(e=>!e.s?.done&&unlocked(e.i))?.i??-1};
  });
  let aiScores=[],recallScores=[],solo=[];
  const decision=(answers)=>answers.length===SELF_ITEMS.length&&answers.every(v=>SELF_OPTIONS.includes(v))?answers.every(v=>v===SELF_OPTIONS[0]):null;
  for(const {i,l,s} of entries){
    if(!s)continue;
    const reviews=s.reviewHistory?.length?s.reviewHistory:(s.review?[s.review]:[]);
    for(const r of reviews){
      if(Number.isInteger(r.overallScore)&&r.overallScore>=0&&r.overallScore<=100)aiScores.push({i,title:l.title,score:r.overallScore,at:r.importedAt||s.completedAt||"",status:r.status});
      const a=r.submission?.autoavaliacao;
      if(Array.isArray(a)){const d=decision(a.map(x=>x.resposta));if(d!==null)solo.push({i,title:l.title,solo:d,at:r.importedAt||"",kind:"Ticket"});}
    }
    if(!reviews.some(r=>Array.isArray(r.submission?.autoavaliacao))&&s.done){const d=decision(SELF_ITEMS.map(([key])=>s.selfAssessment?.[key]));if(d!==null)solo.push({i,title:l.title,solo:d,at:s.completedAt||"",kind:"Ticket"});}
    for(const r of s.recallHistory||[]){
      if(Number.isInteger(r.aiReview?.score))recallScores.push({i,title:l.title,score:r.aiReview.score,at:r.aiReview.importedAt||r.at,status:r.aiReview.status});
      if(["solo","help","forgot"].includes(r.confidence))solo.push({i,title:l.title,solo:r.confidence==="solo",at:r.at,kind:"Revisão"});
    }
  }
  const chron=(a,b)=>(Date.parse(a.at)||0)-(Date.parse(b.at)||0);
  aiScores.sort(chron);recallScores.sort(chron);solo.sort(chron);
  return {entries,done,due,waiting,fixes,started,next,tracks,aiScores,recallScores,solo};
}
function dashboardReset(){
  document.body.classList.remove("study-focus","study-focus-notes");
  $("focusToggle")?.setAttribute("aria-pressed","false");
  if($("focusToggle"))$("focusToggle").hidden=true;
}
function dashboardOpen(keepModal=false){
  dashboardReset();view="home";if(keepModal!==true)closeModal();refreshNav();$("sidebar").classList.remove("open");
  const m=studyOverview(),day=new Date().toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"});
  const todo=[
    ...m.waiting.map(e=>({...e,kind:e.s.lastReview?.awaitingAI?"recall":"ticket",label:"Importar parecer",detail:"Envio preparado. Traga o JSON devolvido pela IA."})),
    ...m.fixes.map(e=>({...e,kind:"ticket",label:"Corrigir ticket",detail:"O Rafa solicitou uma revisão."})),
    ...m.due.map(e=>({...e,kind:"recall",label:"Revisar",detail:"Prática espaçada disponível."}))
  ];
  const next=m.next>=0?L[m.next]:null;
  $("main").innerHTML=`<div class="dash-top"><div><div class="label">CENTRAL DE ESTUDOS · ${esc(day)}</div><h1>${esc(devAlias()==="Você"?"Seu próximo passo":devAlias()+", seu próximo passo")}</h1><p class="muted">Continue o seu aprendizado de onde parou. Sem precisar escolher tudo de novo.</p></div><button class="secondary" id="dashProgress">Ver minha evolução →</button></div>
    <div class="dash-metrics">
      <div class="dash-metric"><span>Tickets aprovados</span><strong>${m.done.length}<small>/${L.length}</small></strong><div class="dash-bar"><i style="width:${m.done.length/L.length*100}%"></i></div></div>
      <div class="dash-metric"><span>Revisões para hoje</span><strong>${m.due.length}</strong><small>Prática sem consulta</small></div>
      <div class="dash-metric"><span>Pareceres e correções</span><strong>${m.waiting.length+m.fixes.length}</strong><small>Prontos para continuar</small></div>
    </div>
    <div class="dash-main-grid"><section class="dash-hero card"><div class="label">01 · CONTINUAR ESTUDANDO</div>${next?`<span class="dash-tag">${esc(TRACKS[next.track].name)} · Ticket ${ticketNumber(m.next)}</span><h2>${esc(next.title)}</h2><p>${esc(next.goal)}</p><div class="dash-hero-foot"><span>${hasStarted(m.next)?"Retome de onde parou · etapa "+((data.sessions[m.next]?.cursor||0)+1)+"/6":"Novo ticket · 6 etapas"}</span><button class="primary" id="dashContinue">${hasStarted(m.next)?"Continuar ticket":"Começar ticket"} →</button></div>`:`<h2>Trilhas concluídas!</h2><p>Consolide o aprendizado com as revisões e observe sua evolução.</p><button class="primary" id="dashContinue">Revisar agora</button>`}</section>
    <section class="card dash-queue"><div class="label">02 · SUA FILA DE HOJE</div><h2>${todo.length?todo.length+" tarefa"+(todo.length===1?"":"s")+" pendente"+(todo.length===1?"":"s"):"Tudo em dia"}</h2>${todo.length?todo.slice(0,4).map(x=>`<div class="dash-queue-row"><div><b>${esc(x.l.title)}</b><small>${esc(x.detail)}</small></div><button class="small secondary" data-dash-action="${x.kind}" data-dash-i="${x.i}">${esc(x.label)} ›</button></div>`).join(""):'<p>Nenhum retorno ou revisão pendente. Pode seguir no próximo ticket.</p>'}<button class="small ghost" id="dashAllReviews">Abrir todas as revisões →</button></section></div>
    <div class="dash-section-head"><div><div class="label">03 · MAPA DE APRENDIZAGEM</div><h2>Sua jornada</h2></div><span class="muted">As trilhas são independentes.</span></div>
    ${dashboardTracks(m.tracks,false)}`;
  $("dashContinue").onclick=()=>next?openLesson(m.next):showReview();
  $("dashProgress").onclick=dashboardProgress;
  $("dashAllReviews").onclick=showReview;
  document.querySelectorAll("[data-dash-action]").forEach(b=>b.onclick=()=>b.dataset.dashAction==="recall"?openAdaptiveReview(Number(b.dataset.dashI)):openLesson(Number(b.dataset.dashI),5));
  bindDashboardTracks();
  window.scrollTo(0,0);
}
function dashboardTracks(tracks,expanded){
  return '<div class="dash-tracks">'+tracks.map(t=>{
    const p=Math.round(t.done/t.total*100),strong=t.strengths[0],weak=t.strengths.length>1?t.strengths.at(-1):null;
    const criterion=c=>REVIEW_CRITERIA.find(x=>x.id===c.id)?.label||c.id;
    return `<section class="card dash-track"><div class="dash-track-head"><span class="label">SPRINT ${sprintNumber(t.t)}</span><span class="dash-tag">${t.done}/${t.total}</span></div><h3>${esc(TRACKS[t.t].name)}</h3><p>${esc(TRACKS[t.t].desc)}</p><div class="dash-bar" role="progressbar" aria-label="Progresso de ${esc(TRACKS[t.t].name)}" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div><small>${p}% concluído · ${t.started} em andamento</small>${expanded?`<div class="dash-insights">${strong?`<p><span>Melhor critério avaliado</span><b>${esc(criterion(strong))} · ${strong.score}/100</b></p>`:'<p>Sem pareceres para avaliar domínio ainda.</p>'}${weak?`<p><span>Prioridade de prática</span><b>${esc(criterion(weak))} · ${weak.score}/100</b></p>`:""}</div><details><summary>Ver tickets (${t.total})</summary><div class="dash-ticket-list">${t.rows.map(e=>`<button class="small secondary" data-dash-ticket="${e.i}" ${unlocked(e.i)?"":"disabled"}><span>${ticketNumber(e.i)} · ${esc(e.l.title)}</span><span>${e.s?.done?"✓":unlocked(e.i)?"›":"Bloqueado"}</span></button>`).join("")}</div></details>`:""}${t.t===2?'<button class="primary" data-cyber-prep>Introdução do absoluto zero →</button>':""}<button class="secondary" data-dash-ticket="${t.next>=0?t.next:t.rows[0].i}">${t.done===t.total?"Rever trilha":t.started?"Continuar trilha":"Estudar trilha"} →</button></section>`;
  }).join("")+'</div>';
}
function bindDashboardTracks(){document.querySelectorAll("[data-dash-ticket]").forEach(b=>b.onclick=()=>openLesson(Number(b.dataset.dashTicket)));document.querySelectorAll("[data-cyber-prep]").forEach(b=>b.onclick=()=>showCyberPrimer());}
function scorePlot(rows,label){
  const points=rows.slice(-12);
  if(!points.length)return '<p class="dash-empty">Nenhum parecer avaliado ainda. Os gráficos aparecerão quando os JSONs forem importados.</p>';
  return `<div class="dash-chart" aria-label="${esc(label)}: últimas ${points.length} avaliações">${points.map(v=>`<button class="dash-score-point" data-dash-ticket="${v.i}" aria-label="${esc(v.title)}: ${v.score} de 100"><span>${v.score}</span><i style="height:${v.score}%"></i><small>#${ticketNumber(v.i)}</small></button>`).join("")}</div><div class="dash-chart-key"><span>0 a 100 · ordem cronológica</span><span>${points.length} de ${rows.length} avaliações</span></div>`;
}
function dashboardProgress(keepModal=false){
  dashboardReset();view="progress";if(keepModal!==true)closeModal();refreshNav();$("sidebar").classList.remove("open");
  const m=studyOverview(),solo=m.solo.filter(x=>x.solo).length,avg=rows=>rows.length?Math.round(rows.reduce((a,b)=>a+b.score,0)/rows.length):null;
  $("main").innerHTML=`<div class="dash-top"><div><div class="label">EVOLUÇÃO · DADOS REAIS</div><h1>Minha aprendizagem</h1><p class="muted">Veja o que você já demonstrou, não apenas quantas aulas abriu.</p></div><button class="secondary" id="dashBack">← Hoje</button></div><div class="dash-metrics"><div class="dash-metric"><span>Média dos pareceres dos tickets</span><strong>${avg(m.aiScores)??"—"}${m.aiScores.length?"<small>/100</small>":""}</strong><small>${m.aiScores.length} avaliações</small></div><div class="dash-metric"><span>Média das revisões avaliadas</span><strong>${avg(m.recallScores)??"—"}${m.recallScores.length?"<small>/100</small>":""}</strong><small>${m.recallScores.length} avaliações</small></div><div class="dash-metric"><span>Sem ajuda declarada</span><strong>${m.solo.length?Math.round(solo/m.solo.length*100)+"%":"—"}</strong><small>${solo}/${m.solo.length} registros · autoavaliação</small></div></div>
    <div class="dash-main-grid"><section class="card dash-chart-card"><div class="label">PARECERES IMPORTADOS</div><h2>Notas dos tickets</h2>${scorePlot(m.aiScores,"Notas dos tickets")}</section><section class="card dash-chart-card"><div class="label">PRÁTICA ESPAÇADA</div><h2>Notas das revisões</h2>${scorePlot(m.recallScores,"Notas das revisões")}</section></div>
    <section class="card dash-history"><div class="dash-section-head"><div><div class="label">COMO VOCÊ RESOLVEU</div><h2>Últimas tentativas registradas</h2></div><span class="muted">Autorrelato, não uma nota automática.</span></div>${m.solo.length?'<div class="dash-autonomy">'+m.solo.slice(-12).map(x=>'<span class="'+(x.solo?'solo':'help')+'" title="'+esc(x.title)+'">'+(x.solo?'✓':'↻')+'</span>').join("")+'</div><p class="stage-note">✓ Sem consulta · ↻ Com ajuda, consulta ou não lembrou</p>':'<p class="dash-empty">Os registros aparecerão depois de concluir tickets ou revisões.</p>'}</section>
    <div class="dash-section-head"><div><div class="label">DOMÍNIO POR TRILHA</div><h2>Mapa de progresso</h2></div><span class="muted">Médias do parecer mais recente de cada ticket.</span></div>${dashboardTracks(m.tracks,true)}`;
  $("dashBack").onclick=dashboardOpen;bindDashboardTracks();window.scrollTo(0,0);
}
function focusPane(){
  const toggle=$("focusToggle");
  if(!toggle)return;
  toggle.hidden=false;
  toggle.setAttribute("aria-pressed",String(document.body.classList.contains("study-focus")));
  toggle.textContent=document.body.classList.contains("study-focus")?"Sair do foco":"Modo foco";
}
function toggleStudyFocus(){
  if(view!=="lesson")return;
  document.body.classList.toggle("study-focus");
  document.body.classList.remove("study-focus-notes");
  $("sidebar").classList.remove("open");
  focusPane();
  // Let the existing editor adapt to the wider lesson without re-rendering input.
  window.dispatchEvent(new Event("resize"));
}
