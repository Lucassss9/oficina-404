const fs = require("node:fs"),
  vm = require("node:vm");
const source = fs.readFileSync("index.html", "utf8");
const script = [...source.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
const context = { console, atob, Date };
vm.createContext(context);
vm.runInContext(
  script +
    "\nglobalThis.api={L,TRACKS,grade,executeJava,parseJava,wsEqual,fireDecision,sameSQL,makeTicketId};",
  context,
);

vm.runInContext(`
  if (STUDY_TICKETS.length !== L.length || new Set(STUDY_TICKETS).size !== L.length || STUDY_TICKETS.some(i => !L[i])) throw Error("Invalid study sequence");
  if (STUDY_TRACK_ORDER.flatMap(trackTickets).join(",") !== STUDY_TICKETS.join(",")) throw Error("Incorrect sprint sequence");
  data={sessions:{},last:0};
  if (recommendedTicket() !== 0 || unlocked(21)) throw Error("Initial sequence incorrect");
  data.sessions[0]={done:true};
  if (recommendedTicket() !== 21 || !unlocked(21) || nextFor(0)!==21) throw Error("Prerequisite progression incorrect");
  data.sessions[1]={maxStage:2,notes:"existing",pendingReview:{submissionId:"persisted"}};
  if (!unlocked(1) || makeTicketId(1)!=="OF404-002" || ticketNumber(1)!=="03") throw Error("Existing progress lost");
  for (let i of STUDY_TICKETS) data.sessions[i]={done:true};
  if(recommendedTicket()!==-1 || nextFor(0)!==-1) throw Error("Completed sequence incorrect");
  data={sessions:{},last:0};
  console.log("Study order: 68 unique tickets; prerequisites and saved IDs passed.");
  const focus=recallFocus({review:{criteria:[{id:"execucao",score:92},{id:"planejamento",score:71,feedback:"Weak"}],nextStudy:"Practice this"}});
  if(focus.label!=="Planejamento"||focus.practice!=="Practice this"||focus.score!==71)throw Error("AI focus incorrect");
  const start=Date.parse("2026-12-23T18:00:00Z");
  let next=recallSchedule(null,true,true,start);
  if(next.days!==1||next.level!==0||recallDue({reviewAt:next.reviewAt},start))throw Error("First recall schedule");
  next=recallSchedule(next,true,true,start);if(next.days!==3||next.level!==1)throw Error("Recall interval");
  next=recallSchedule(next,false,true,start);if(next.days!==1||next.level!==-1)throw Error("Failed recall interval");
  if(recallQuestion(L[0],{lastReview:{kind:"transfer"}}).kind!=="example")throw Error("Recall variation");
  data.sessions[0]={...fresh(L[0]),done:true,recallHistory:[{at:"2026-12-23T18:00:00Z"}]};
  if(validBackup({schema:"oficina404.backup.v1",data}).sessions[0].recallHistory.length!==1)throw Error("Recall backup lost");
  cloudApply(0,data.sessions[0]);if(data.sessions[0].recallHistory.length!==1)throw Error("Recall sync lost");
  data={sessions:{},last:0};
  console.log("AI focus, spaced retrieval, backup and cloud merge passed.");
`,context);


vm.runInContext(`
  if(OPEN_RECALL_BANK.length!==L.length||new Set(OPEN_RECALL_BANK).size!==68||OPEN_RECALL_BANK.some(x=>x.length<40))throw Error("Open question coverage incorrect");
  data={sessions:{},last:0};
  const s=session(0),custom={criterion:"execucao",prompt:"Em uma loja nova, explique como validar uma compra com saldo insuficiente."};
  s.done=true;s.review={status:"approved",overallScore:86,criteria:[{id:"execucao",score:75}],recallQuestions:normalizeRecallQuestions([custom])};
  if(openRecallPrompt(0,s).prompt!==custom.prompt)throw Error("Personalized question not used");
  if(openRecallPrompt(1,session(1)).prompt!==OPEN_RECALL_BANK[1])throw Error("Fallback question wrong");
  const r={at:"2026-12-23T18:00:00Z",reviewId:"sample",question:custom.prompt,answer:"Prevejo o saldo e verifico a regra.",why:"O saldo deve cobrir o preço.",confidence:"solo",awaitingAI:true,previousLevel:0};
  s.lastReview=r;s.recallHistory=[r];
  const report=recallReport(0,r);
  if(report.schema!=="oficina404.recall.submission.v2"||report.outputSchema.reviewId!=="sample"||report.revisao.resposta!==r.answer)throw Error("Incorrect recall export");
  const approval={...report.outputSchema,status:"approved",score:87,feedback:"Explicou a condição de saldo com clareza.",nextStudy:"Teste os valores iguais e insuficientes.",nextQuestion:"Num sistema de reservas com três vagas, proponha os casos de teste."};
  function reject(fn,label){let threw=false;try{fn()}catch{threw=true}if(!threw)throw Error("Accepted "+label);}
  reject(()=>validateRecallReport(JSON.stringify({...approval,reviewId:"other"}),0,r),"wrong revision");
  reject(()=>validateRecallReport(JSON.stringify({...approval,ticketId:"OF404-002"}),0,r),"wrong ticket");
  reject(()=>validateRecallReport(JSON.stringify({...approval,score:79}),0,r),"low approval");
  reject(()=>validateRecallReport(JSON.stringify({...approval,nextQuestion:r.question}),0,r),"same question");
  const updated=finishRecallAI(0,JSON.stringify(approval));
  if(updated.awaitingAI||updated.level!==1||s.review.overallScore!==86||s.recallHistory[0].aiReview.score!==87)throw Error("Approval did not preserve ticket and schedule");
  if(openRecallPrompt(0,s).prompt!==approval.nextQuestion)throw Error("Adaptive next question not selected");
  reject(()=>finishRecallAI(0,JSON.stringify(approval)),"duplicate import");
  s.lastReview={...r,reviewId:"second",confidence:"help",previousLevel:2};
  s.recallHistory.push(s.lastReview);
  const weak=finishRecallAI(0,JSON.stringify({...approval,reviewId:"second",score:63,status:"needs_revision"}));
  if(weak.level!==-1||weak.correct||s.review.overallScore!==86)throw Error("Revision interval incorrect");
  const backup=validBackup({schema:"oficina404.backup.v1",data});
  if(backup.sessions[0].recallHistory[1].aiReview.score!==63)throw Error("AI report lost in backup");
  cloudApply(0,backup.sessions[0]);if(data.sessions[0].lastReview.aiReview.score!==63)throw Error("AI report lost in sync");
  data={sessions:{},last:0};
  console.log("68 new open questions; custom questions, export, import, rejection, scheduling, backup and cloud passed.");
`,context);


vm.runInContext(`
  data={sessions:{},last:0};
  { let m=studyOverview();
  if(m.next!==0||m.done.length||m.aiScores.length||m.solo.length||m.tracks.reduce((n,t)=>n+t.total,0)!==68)throw Error("Empty dashboard metrics");
  const s=session(0);s.done=true;s.reviewAt="2000-01-01T00:00:00Z";s.completedAt="2026-12-23T18:00:00Z";
  s.review={status:"approved",overallScore:88,criteria:REVIEW_CRITERIA.map((c,i)=>({id:c.id,score:80+i}))};
  s.reviewHistory=[{...s.review,importedAt:s.completedAt,submission:{autoavaliacao:SELF_ITEMS.map(()=>({resposta:SELF_OPTIONS[0]}))}}];
  m=studyOverview();
  if(m.done.length!==1||m.due.length!==1||m.next!==21||m.aiScores[0].score!==88||m.solo.length!==1||!m.solo[0].solo)throw Error("Dashboard data derivation");
  const cyber=session(10);cyber.cursor=1;cyber.maxStage=1;data.last=10;
  m=studyOverview();if(m.next!==10)throw Error("Resume selected track failed");
  s.lastReview={awaitingAI:true};m=studyOverview();if(m.due.length!==0||m.waiting.length!==1)throw Error("Pending recall double counted");
  s.lastReview={awaitingAI:false,aiReview:{score:75}};
  s.recallHistory=[{at:s.completedAt,confidence:"help",aiReview:{score:75,status:"needs_revision"}}];
  m=studyOverview();if(m.recallScores.length!==1||m.recallScores[0].score!==75||m.solo.length!==2||m.solo[1].solo)throw Error("Recall evidence missing");
  if(!scorePlot(m.aiScores,"Test").includes("88")||!dashboardTracks(m.tracks,true).includes("Mapa")&& !dashboardTracks(m.tracks,true).includes("Melhor critério"))throw Error("Dashboard view missing scores");
  data={sessions:{},last:0};
  console.log("Dashboard: empty, resume, tracks, due/pending distinction, actual grades and self-reports passed."); }
`,context);

const a = context.api;
console.log(
  "Tickets:",
  a.L.length,
  "Tracks:",
  a.TRACKS.map((t) => t.name).join(", "),
);
let errors = [];
for (const [i, l] of a.L.entries()) {
  for (const q of [l.warm, ...l.task.questions, l.verify.question]) {
    const answer = Array.isArray(q.answer) ? q.answer[0] : q.answer;
    if (!a.grade(q, answer).ok)
      errors.push(`${i + 1} ${l.title}: answer ${q.prompt}`);
  }
  const w = l.task.workspace;
  if (w?.kind === "java" || w?.kind === "debug") {
    try {
      const ast = a.parseJava(w.answer);
      for (const test of w.tests) {
        try {
          const result = a.executeJava(ast, test.args || {}, w.types || {});
          if (
            test.error ||
            !a.wsEqual(result.value, test.expected) ||
            (test.fields &&
              !Object.entries(test.fields).every(([k, v]) =>
                a.wsEqual(result.vars[k], v),
              ))
          )
            errors.push(
              `${i + 1} ${l.title} ${test.name}: actual ${JSON.stringify(result)} expected ${JSON.stringify(test.expected)}`,
            );
        } catch (err) {
          if (!test.error || !err.message.includes(test.error))
            errors.push(`${i + 1} ${l.title} ${test.name}: ${err.message}`);
        }
      }
      console.log("Java validated", i + 1, l.title);
    } catch (err) {
      errors.push(`${i + 1} Parse ${l.title}: ${err.message}`);
    }
  }
}
async function main() {
  const init = require("../vendor/sql-wasm.js");
  const SQL = await init({
    wasmBinary: fs.readFileSync("vendor/sql-wasm.wasm"),
  });
  for (const [i, l] of a.L.entries()) {
    const w = l.task.workspace;
    if (w?.kind !== "sql") continue;
    const db = new SQL.Database();
    try {
      db.exec(w.schema);
      const out = db.exec(w.answerSql);
      const check = w.checkSql ? db.exec(w.checkSql) : out;
      if (!check.length) errors.push(`${i + 1} SQL no result ${l.title}`);
      else console.log("SQL validated", i + 1, l.title, JSON.stringify(check));
    } catch (err) {
      errors.push(`${i + 1} ${l.title}: ${err.message}`);
    } finally {
      db.close();
    }
  }
  if (errors.length) {
    console.error(errors.join("\n"));
    process.exitCode = 1;
  } else console.log("All content and reference solutions passed.");
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
