/* Preparação para Ciber do zero: independente dos tickets e sem alteração do progresso oficial. */
const CYBER_PRIMER = [
  {
    title: "O que existe dentro de um computador?",
    time: "4–6 min",
    goal: "Distinguir peças físicas, instruções e dados.",
    concept: [
      ["Hardware", "As peças físicas: teclado, processador (CPU), memória RAM e disco/SSD."],
      ["Software", "Instruções que o computador executa, como o navegador e o sistema operacional."],
      ["CPU, RAM e SSD", "A CPU executa instruções. A RAM mantém dados em uso e normalmente perde o conteúdo ao desligar. O SSD guarda arquivos mesmo sem energia."],
      ["Dados", "Informações representadas no computador: textos, imagens, números e registros."]
    ],
    example: "Você abre um documento salvo no SSD. O sistema coloca dados na RAM e o processador executa as instruções do editor. Ao salvar, a versão atualizada volta ao armazenamento.",
    flow: ["SSD · arquivo salvo", "RAM · arquivo aberto", "CPU · instruções", "SSD · salvar"],
    practice: [
      {q:"Você escreveu um texto num editor, mas ainda não salvou. Se o computador desligar sem recuperação automática, o que pode acontecer?",choices:["O texto estará garantido no SSD.","O texto não salvo pode ser perdido.","A memória RAM vira um SSD."],correct:1,hint:"Pense na diferença entre dados temporários e permanentes.",why:"O editor pode manter o texto em RAM. Salvar grava dados no armazenamento; sem isso, o conteúdo não está garantido."},
      {q:"Uma foto já salva continua disponível depois de desligar e ligar. O que a torna disponível?",choices:["Seu nome de usuário.","A CPU guardar todas as fotos.","O armazenamento persistente."],correct:2,hint:"Que parte do computador guarda arquivos quando está sem energia?",why:"O SSD ou outro meio de armazenamento preserva os arquivos entre desligamentos."}
    ],
    own:"Explique por que RAM e SSD não são a mesma coisa usando um exemplo seu."
  },
  {
    title:"Arquivos, pastas e caminhos",
    time:"5–7 min",
    goal:"Encontrar dados e perceber o que um caminho representa.",
    concept:[
      ["Arquivo", "Uma unidade de dados identificada por nome. Ex.: relatorio.txt."],
      ["Pasta (diretório)", "Organiza arquivos e outras pastas, como gavetas dentro de um armário."],
      ["Extensão", "A parte final do nome, como .txt ou .png. Sugere um formato, mas não comprova o conteúdo."],
      ["Caminho", "Endereço de um arquivo ou pasta. Um caminho absoluto começa na raiz ou unidade; o relativo parte da pasta atual."]
    ],
    example:"Imagine esta estrutura fictícia. No Linux a raiz é /; no Windows existe uma unidade, como C:\\. Mover ou renomear um arquivo não transforma seu conteúdo.",
    tree:"/oficina/\n  documentos/\n    mural.txt\n    agenda.txt\n  imagens/\n    foto.png",
    practice:[
      {q:"Partindo da raiz, qual caminho absoluto aponta para agenda.txt?",choices:["/oficina/documentos/agenda.txt","/oficina/imagens/agenda.txt","agenda.txt"],correct:0,hint:"Passe por cada pasta até chegar ao nome do arquivo.",why:"A raiz é /, depois vêm oficina, documentos e agenda.txt."},
      {q:"Você está na pasta /oficina/documentos. Qual caminho relativo aponta para mural.txt?",choices:["/mural.txt","imagens/mural.txt","mural.txt"],correct:2,hint:"O arquivo está dentro da pasta atual, portanto não precisa repetir o caminho inteiro.",why:"mural.txt é relativo à pasta atual; /mural.txt começaria na raiz."}
    ],
    own:"Desenhe uma árvore com duas pastas e dois arquivos. Escreva o caminho absoluto de um deles."
  },
  {
    title:"Sistema operacional e programas",
    time:"5–7 min",
    goal:"Entender Windows, Linux, aplicativos e processos sem instalar nada.",
    concept:[
      ["Sistema operacional (SO)", "O software que gerencia hardware, arquivos, memória, usuários e execução dos programas. Windows e Linux são exemplos."],
      ["Aplicativo", "Programa criado para uma tarefa, como editar texto ou navegar na internet."],
      ["Processo", "Uma instância de programa em execução. Um programa pode gerar mais de um processo."],
      ["Atualização", "Uma mudança de software que pode trazer melhorias e corrigir falhas, inclusive de segurança."]
    ],
    example:"O navegador solicita acesso a um arquivo. O sistema operacional verifica permissões e, se o acesso for permitido, fornece os dados ao processo. Não é o navegador que controla sozinho todos os arquivos.",
    flow:["Usuário", "Aplicativo", "Sistema operacional", "Hardware e arquivos"],
    practice:[
      {q:"Um programa instalado está fechado. Ao abri-lo, qual entidade representa sua execução naquele momento?",choices:["Um arquivo que nunca muda.","Uma pasta de instalação.","Um processo."],correct:2,hint:"Instalar e executar são acontecimentos diferentes.",why:"O processo é a instância em execução do programa."},
      {q:"Quem normalmente intermedeia o acesso de um aplicativo aos arquivos do computador?",choices:["O sistema operacional.","O cabo de energia.","O monitor."],correct:0,hint:"Pense em quem controla os recursos do computador.",why:"O sistema operacional controla recursos e aplica regras de acesso."}
    ],
    own:"Dê um exemplo de aplicativo que utiliza e explique o papel do sistema operacional quando você salva um arquivo."
  },
  {
    title:"Terminal: conversar com o computador",
    time:"6–8 min",
    goal:"Prever o efeito de comandos simples de navegação.",
    concept:[
      ["Terminal", "Uma interface onde você digita comandos e lê resultados em texto."],
      ["Shell", "Programa que interpreta os comandos. Bash é um shell comum no Linux."],
      ["Diretório atual", "Pasta onde os comandos são executados quando usam caminhos relativos."],
      ["Comandos seguros de leitura", "pwd mostra a pasta atual; ls lista itens; cat nome.txt exibe texto. cd pasta muda o diretório; cd .. volta à pasta anterior na árvore (a pasta pai)."]
    ],
    example:"Neste cenário simulado, você começa em /oficina. A pasta notas contém somente resumo.txt. Nenhum comando é enviado ao seu computador.",
    tree:"/oficina/\n  notas/\n    resumo.txt\n  imagens/",
    practice:[
      {q:"Se executar cd notas e depois pwd, o que espera ver?",choices:["/oficina","/oficina/notas","resumo.txt"],correct:1,hint:"cd muda a pasta, e pwd informa a pasta após essa mudança.",why:"cd notas entra na pasta notas; pwd então devolve /oficina/notas."},
      {q:"Agora em /oficina/notas, quer ler resumo.txt sem modificá-lo. Qual comando?",choices:["cat resumo.txt","cd resumo.txt","pwd resumo.txt"],correct:0,hint:"Procure o comando que exibe o conteúdo de um arquivo de texto.",why:"cat resumo.txt lê o conteúdo no cenário fictício; cd espera uma pasta."}
    ],
    own:"Comece em /oficina/notas. Preveja o resultado de cd .. seguido de ls.",
    terminal:true
  },
  {
    title:"Como computadores se comunicam",
    time:"6–8 min",
    goal:"Distinguir rede local, internet, endereço IP e roteador.",
    concept:[
      ["Rede", "Dispositivos conectados que podem trocar informações."],
      ["Rede local (LAN)", "Uma rede de alcance próximo, como seu Wi-Fi de casa."],
      ["Internet", "Uma grande interligação de redes; não é um sinônimo de Wi-Fi."],
      ["IP e roteador", "O endereço IP identifica uma interface na rede. O roteador encaminha informações entre redes."]
    ],
    example:"Seu celular pode se conectar ao Wi-Fi e ainda assim o roteador estar sem internet. Você continua conectado à rede local, mas pode não conseguir acessar um site externo.",
    flow:["Celular", "Wi-Fi · rede local", "Roteador", "Internet · servidor"],
    practice:[
      {q:"O celular está conectado ao Wi-Fi, mas nenhum site externo abre. O que é possível concluir?",choices:["A internet está garantida.","O celular foi necessariamente invadido.","A conexão local pode funcionar mesmo com falha externa."],correct:2,hint:"Separar rede local de acesso à internet ajuda a evitar diagnósticos precipitados.",why:"A associação ao Wi-Fi não garante comunicação com a internet."},
      {q:"Qual equipamento costuma encaminhar dados da rede de casa para outra rede?",choices:["Roteador.","Teclado.","SSD."],correct:0,hint:"Qual peça liga redes entre si?",why:"O roteador encaminha dados entre redes."}
    ],
    own:"Descreva o caminho de uma mensagem do seu celular até um computador em outra rede."
  },
  {
    title:"O que acontece quando você abre um site?",
    time:"6–8 min",
    goal:"Entender cliente, servidor, DNS, HTTP, HTTPS e porta.",
    concept:[
      ["Cliente e servidor", "O cliente, como o navegador, solicita algo. O servidor é o programa que atende a solicitação."],
      ["DNS", "Serviço que costuma traduzir nomes de domínio (como portal.example) em endereços IP."],
      ["HTTP e HTTPS", "HTTP define como pedidos e respostas web são enviados. HTTPS protege essa comunicação com criptografia e autenticação do servidor."],
      ["Porta", "Número que identifica um ponto de comunicação de rede. Por convenção, HTTPS geralmente usa 443."]
    ],
    example:"Ao abrir https://portal.example, o navegador normalmente descobre o endereço IP pelo DNS, estabelece conexão protegida e envia uma solicitação. O servidor devolve uma resposta.",
    flow:["Nome do site", "DNS · IP", "Conexão HTTPS", "Pedido e resposta"],
    practice:[
      {q:"O navegador precisa localizar o IP de um domínio conhecido. Que serviço costuma fazer essa tradução?",choices:["RAM.","DNS.","SSD."],correct:1,hint:"Pense numa agenda que relaciona nomes a endereços.",why:"DNS resolve nomes de domínio para registros que podem indicar endereços IP."},
      {q:"Um site tem HTTPS. Isso prova que qualquer informação publicada nele é verdadeira?",choices:["Sim, não há sites maliciosos com HTTPS.","Sim, porque HTTPS substitui senhas.","Não. Protege a conexão, mas não garante a honestidade do conteúdo."],correct:2,hint:"Separe segurança da comunicação da confiabilidade de quem oferece a informação.",why:"HTTPS protege a troca em trânsito e autentica o servidor conforme o certificado; não torna todo conteúdo confiável."}
    ],
    own:"Explique a diferença entre descobrir o endereço de um site e receber sua página."
  },
  {
    title:"Identidade, senha e permissão",
    time:"5–7 min",
    goal:"Separar entrar numa conta de poder realizar uma ação.",
    concept:[
      ["Conta", "Identidade de uma pessoa ou serviço dentro de um sistema."],
      ["Autenticação", "Verificação de identidade, por exemplo usando uma senha."],
      ["Autorização", "Verificação do que aquela identidade pode fazer depois de entrar."],
      ["MFA e privilégio mínimo", "MFA pede fatores de categorias diferentes para autenticar; privilégio mínimo concede somente o acesso necessário à tarefa."]
    ],
    example:"Em uma biblioteca fictícia, um leitor entra com a própria conta e consegue consultar livros. Ele não consegue apagar o catálogo; essa ação pertence a uma função administrativa.",
    flow:["Quem é?", "Autenticação", "O que pode fazer?", "Autorização"],
    practice:[
      {q:"Uma pessoa entrou corretamente na própria conta, mas não pode editar um relatório restrito. Qual análise explica isso?",choices:["Ela está autenticada, mas não autorizada para editar.","Toda conta autenticada deve ter acesso total.","O relatório necessariamente foi apagado."],correct:0,hint:"Entrar confirma identidade; permissões definem as ações possíveis.",why:"Autenticação bem-sucedida não garante autorização para qualquer ação."},
      {q:"Um funcionário precisa somente consultar estoque. Qual acesso aplica privilégio mínimo?",choices:["Administrador geral.","Acesso de consulta ao estoque.","Permissão para excluir todas as obras."],correct:1,hint:"Escolha o acesso suficiente, e não maior do que o necessário.",why:"Consulta é suficiente para a tarefa e limita o impacto de erros ou uso indevido."}
    ],
    own:"Escolha um sistema que conhece. Que papel você daria a um usuário que só consulta dados?"
  },
  {
    title:"Cibersegurança: o que proteger e de quê?",
    time:"6–8 min",
    goal:"Entender o objetivo da defesa antes de falar em ataques.",
    concept:[
      ["Ativo", "Algo que tem valor e precisa de proteção: contas, arquivos, sistemas, dados."],
      ["Ameaça, vulnerabilidade e risco", "Ameaça é uma causa possível de dano. Vulnerabilidade é uma fraqueza. Risco considera a possibilidade e o impacto de um dano."],
      ["Três objetivos", "Confidencialidade: acesso apenas autorizado. Integridade: dados corretos e protegidos contra mudanças indevidas. Disponibilidade: acesso quando necessário."],
      ["Controles de defesa", "Atualizações, senhas únicas, MFA, cópias de segurança, permissões e monitoramento ajudam a reduzir riscos diferentes."]
    ],
    example:"Uma planilha de salários tem dados pessoais. Leitura por pessoa não autorizada afeta confidencialidade. Alteração indevida afeta integridade. Impossibilidade de acesso durante uma tarefa afeta disponibilidade.",
    practice:[
      {q:"Uma pessoa sem permissão leu uma planilha privada, mas não alterou o conteúdo. Qual objetivo foi diretamente afetado?",choices:["Disponibilidade.","Confidencialidade.","Nenhum."],correct:1,hint:"O problema está em quem conseguiu conhecer a informação.",why:"A leitura por pessoa sem autorização viola a confidencialidade."},
      {q:"Um arquivo essencial foi perdido. Que controle ajuda a recuperar o conteúdo?",choices:["Renomear a pasta.","Colocar o mesmo arquivo em tela cheia.","Manter uma cópia de segurança testada."],correct:2,hint:"Pense em como recuperar uma versão depois da perda.",why:"Uma cópia de segurança que pode ser restaurada ajuda na recuperação e disponibilidade."}
    ],
    own:"Escolha um ativo do cotidiano e descreva uma ameaça, uma vulnerabilidade e um controle adequado."
  },
  {
    title:"Aprender segurança com responsabilidade",
    time:"6–8 min",
    goal:"Investigar evidências e reconhecer os limites de um laboratório.",
    concept:[
      ["Autorização e escopo", "Teste somente sistemas próprios ou ambientes cujo responsável autorizou expressamente a atividade e delimitou o que pode ser testado."],
      ["Laboratório", "Ambiente fictício, isolado ou intencionalmente preparado para estudo; não use contas nem dados reais."],
      ["Hipótese e evidência", "Hipótese é uma explicação possível. Evidência é uma observação verificável que pode sustentá-la ou contrariá-la."],
      ["Registro e defesa", "Anote fatos, horários, resultados e ações adotadas. Não conclua que houve invasão com base em um único sinal."
      ]
    ],
    example:"O portal fictício ficou indisponível às 14h. Um alerta não prova a causa. Você registra o horário, verifica o estado do serviço dentro do laboratório e compara observações antes de propor uma correção.",
    practice:[
      {q:"Você encontrou um site real de outra pessoa. Ele não autorizou testes. Qual decisão é apropriada?",choices:["Testar porque está na internet.","Não testar; usar o laboratório autorizado.","Testar desde que não informe a ninguém."],correct:1,hint:"Acesso público e autorização para teste são coisas distintas.",why:"A disponibilidade de um site na internet não concede autorização para testar sua segurança."},
      {q:"Um portal não abriu uma vez. Qual conclusão é sustentada por essa observação?",choices:["A indisponibilidade foi observada; a causa ainda precisa ser investigada.","Houve uma invasão com certeza.","O roteador obrigatoriamente queimou."],correct:0,hint:"Diferencie o que observou do que está supondo.",why:"A observação confirma a falha naquele momento, não identifica a causa sozinha."}
    ],
    own:"Antes de ir aos tickets, explique como você faria um estudo seguro e como registraria fatos sem confundi-los com hipóteses."
  }
];

let cyberPrimerIndex=0;
const cyberPrimerAnswers=CYBER_PRIMER.map(l=>l.practice.map(()=>({solved:false,attempts:0,choice:null})));
const cyberPrimerNotes=CYBER_PRIMER.map(()=>"");
let cyberPrimerFolder="/oficina";
let cyberPrimerOwner=null;
function cyberPrimerKey(){return KEY+":primer:"+(data.cloudOwner||"local");}
function loadCyberPrimer(){
 const key=cyberPrimerKey();if(key===cyberPrimerOwner)return;
 cyberPrimerOwner=key;cyberPrimerIndex=0;cyberPrimerFolder="/oficina";
 for(let i=0;i<CYBER_PRIMER.length;i++){cyberPrimerNotes[i]="";cyberPrimerAnswers[i]=CYBER_PRIMER[i].practice.map(()=>({solved:false,attempts:0,choice:null}));}
 try{const state=JSON.parse(localStorage.getItem(key)||"null");if(!state)return;
 cyberPrimerIndex=Math.min(CYBER_PRIMER.length-1,Math.max(0,Number(state.index)||0));
 if(Array.isArray(state.notes))state.notes.slice(0,CYBER_PRIMER.length).forEach((v,i)=>cyberPrimerNotes[i]=typeof v==="string"?v.slice(0,10000):"");
 if(Array.isArray(state.answers))state.answers.slice(0,CYBER_PRIMER.length).forEach((row,i)=>{if(Array.isArray(row))row.slice(0,CYBER_PRIMER[i].practice.length).forEach((a,j)=>{if(!a)return;const q=CYBER_PRIMER[i].practice[j];const choice=Number.isInteger(a.choice)&&a.choice>=0&&a.choice<q.choices.length?a.choice:null;cyberPrimerAnswers[i][j]={choice,solved:choice===q.correct&&a.solved===true,attempts:Math.max(0,Math.min(999,Number(a.attempts)||0))};});});
 }catch{}
}
function saveCyberPrimer(){try{localStorage.setItem(cyberPrimerKey(),JSON.stringify({index:cyberPrimerIndex,answers:cyberPrimerAnswers,notes:cyberPrimerNotes}));}catch{}}

function cyberPrimerDone(i){return cyberPrimerAnswers[i].every(a=>a.solved);}
function showCyberPrimer(j=null){
  loadCyberPrimer();
  if(typeof dashboardReset==="function")dashboardReset();
  cyberPrimerIndex=Number.isInteger(j)?Math.max(0,Math.min(CYBER_PRIMER.length-1,j)):cyberPrimerIndex;
  view="cyber-primer";saveCyberPrimer();
  closeModal();refreshNav();$("sidebar").classList.remove("open");
  renderCyberPrimer();
  window.scrollTo(0,0);
}
function cyberPrimerChoice(qIndex){
  const lesson=CYBER_PRIMER[cyberPrimerIndex],q=lesson.practice[qIndex],a=cyberPrimerAnswers[cyberPrimerIndex][qIndex];
  const index=qIndex;
  return `<fieldset class="cyber-primer-question" id="cyber-question-${index}"><legend>${index+1}. ${esc(q.q)}</legend><div class="cyber-primer-choices">${q.choices.map((c,k)=>`<label class="${a.choice===k?"selected":""}"><input type="radio" name="cyber-choice-${index}" value="${k}"${a.choice===k?" checked":""}${a.solved?" disabled":""}><span>${esc(c)}</span></label>`).join("")}</div><button class="small secondary" data-cyber-check="${index}"${a.solved?" disabled":""}>${a.solved?"Conferido ✓":"Conferir previsão"}</button><div class="cyber-primer-feedback ${a.solved?"ok":a.attempts?"retry":""}" role="status">${a.solved?esc(q.why):a.attempts?esc("Ainda não. Pista: "+q.hint):"Escolha uma resposta antes de conferir."}</div></fieldset>`;
}
function renderCyberPrimer(){
  const l=CYBER_PRIMER[cyberPrimerIndex],done=CYBER_PRIMER.filter((_,k)=>cyberPrimerDone(k)).length;
  $("main").innerHTML=`<section class="cyber-primer"><div class="dash-top"><div><div class="label">CIBERSEGURANÇA · NÍVEL 0</div><h1>Do absoluto zero</h1><p>Não precisa saber Linux, redes nem programação. Aprenda os fundamentos antes de abrir os tickets.</p></div><button class="secondary" id="cyberPrimerHome">← Central de estudos</button></div>
  <div class="cyber-primer-banner card"><div><div class="label">PREPARAÇÃO OPCIONAL</div><h2>Antes do primeiro laboratório</h2><p>9 microaulas em ordem, com explicações, exemplos e previsões. Sem instalar ferramentas e sem usar sistemas reais. O treino é separado dos 68 tickets e não altera XP ou notas.</p></div><div class="cyber-primer-count"><strong>${done}/${CYBER_PRIMER.length}</strong><small>Microaulas conferidas neste navegador</small><div class="dash-bar"><i style="width:${done/CYBER_PRIMER.length*100}%"></i></div></div></div>
  <div class="cyber-primer-grid"><nav class="card cyber-primer-map" aria-label="Microaulas"><div class="label">SEQUÊNCIA</div>${CYBER_PRIMER.map((a,k)=>`<button class="cyber-primer-step ${k===cyberPrimerIndex?"active":""}" data-cyber-step="${k}" ${k===cyberPrimerIndex?'aria-current="step"':""}><span class="cyber-primer-num">${cyberPrimerDone(k)?"✓":String(k+1).padStart(2,"0")}</span><span>${esc(a.title)}<small>${esc(a.time)}</small></span></button>`).join("")}</nav>
  <article class="card cyber-primer-content"><div class="label">MICROAULA ${cyberPrimerIndex+1}/${CYBER_PRIMER.length} · ${esc(l.time)}</div><h2>${esc(l.title)}</h2><p class="cyber-primer-goal">${esc(l.goal)}</p><h3>Entenda primeiro</h3><dl class="cyber-primer-definitions">${l.concept.map(([term,description])=>`<div><dt>${esc(term)}</dt><dd>${esc(description)}</dd></div>`).join("")}</dl>
  <div class="cyber-primer-example"><div class="label">EXEMPLO GUIADO</div><p>${esc(l.example)}</p>${l.flow?`<div class="cyber-primer-flow">${l.flow.map((s,k)=>`<span>${esc(s)}</span>${k===l.flow.length-1?"":'<i aria-hidden="true">→</i>'}`).join("")}</div>`:""}${l.tree?`<pre>${esc(l.tree)}</pre>`:""}</div>
  <h3>Faça a previsão, depois confira</h3><div id="cyberPrimerQuestions">${l.practice.map((_,k)=>cyberPrimerChoice(k)).join("")}</div>
  ${l.terminal?`<details class="cyber-primer-lab"><summary>Laboratório de terminal fictício</summary><p>Execute comandos de leitura e navegação nesta árvore simulada. Nada acontece fora da Oficina.</p><div><span class="cyber-primer-prompt">${esc(cyberPrimerFolder)} $</span> <select id="cyberPrimerCommand" aria-label="Escolha um comando simulado">${["pwd","ls","cd notas","cd imagens","cd ..","cat resumo.txt"].map(c=>`<option>${esc(c)}</option>`).join("")}</select><button class="small secondary" id="cyberPrimerRun">Executar no cenário</button></div><pre id="cyberPrimerOutput" role="status">Aguardando comando...</pre></details>`:""}
  <div class="cyber-primer-reflection"><label for="cyberPrimerReflection"><strong>Explique com suas palavras</strong><span>${esc(l.own)}</span></label><textarea id="cyberPrimerReflection" placeholder="Escreva seu raciocínio; não copie uma definição.">${esc(cyberPrimerNotes[cyberPrimerIndex])}</textarea><small>Rascunho salvo neste navegador (não sincroniza pela nuvem). Você também pode anotar no seu caderno.</small></div>
  <div class="cyber-primer-actions"><button class="secondary" id="cyberPrimerPrev"${cyberPrimerIndex===0?" disabled":""}>← Anterior</button><button class="primary" id="cyberPrimerNext">${cyberPrimerIndex===CYBER_PRIMER.length-1?"Abrir trilha de ciber →":"Próxima microaula →"}</button></div><p class="muted cyber-primer-tip">Quer pular a introdução ou voltar depois? <button class="ghost small" id="cyberPrimerTrack">Abrir tickets de ciber agora →</button></p></article></div></section>`;
  document.querySelectorAll("[data-cyber-step]").forEach(b=>b.onclick=()=>showCyberPrimer(Number(b.dataset.cyberStep)));
  document.querySelectorAll("[data-cyber-check]").forEach(b=>b.onclick=()=>{
    const k=Number(b.dataset.cyberCheck),a=cyberPrimerAnswers[cyberPrimerIndex][k],q=l.practice[k];
    const selected=document.querySelector('input[name="cyber-choice-'+k+'"]:checked');
    if(!selected){showToast("Escolha uma previsão antes de conferir.");return;}
    a.choice=Number(selected.value);a.solved=a.choice===q.correct;a.attempts++;saveCyberPrimer();
    // Render somente a questão e a contagem, mantendo foco, reflexão e rolagem.
    const el=$("cyber-question-"+k),y=window.scrollY;
    el.outerHTML=cyberPrimerChoice(k);
    const next=$("cyber-question-"+k).querySelector("[data-cyber-check]");
    next.onclick=b.onclick;
    const n=CYBER_PRIMER.filter((_,i)=>cyberPrimerDone(i)).length;
    document.querySelector(".cyber-primer-count strong").textContent=n+"/"+CYBER_PRIMER.length;
    document.querySelector(".cyber-primer-count .dash-bar i").style.width=(100*n/CYBER_PRIMER.length)+"%";
    const badge=document.querySelector('[data-cyber-step="'+cyberPrimerIndex+'"] .cyber-primer-num');
    if(cyberPrimerDone(cyberPrimerIndex))badge.textContent="✓";
    if(a.solved)try{$("cyber-question-"+k).querySelector('[role="status"]').setAttribute("tabindex","-1");$("cyber-question-"+k).querySelector('[role="status"]').focus({preventScroll:true});}catch{}
    else next.focus({preventScroll:true});
    window.scrollTo(0,y);
  });
  $("cyberPrimerReflection").oninput=e=>{cyberPrimerNotes[cyberPrimerIndex]=e.target.value;saveCyberPrimer();};
  $("cyberPrimerHome").onclick=()=>dashboardOpen();
  $("cyberPrimerTrack").onclick=()=>openLesson(firstTrack(2));
  $("cyberPrimerPrev").onclick=()=>showCyberPrimer(cyberPrimerIndex-1);
  $("cyberPrimerNext").onclick=()=>cyberPrimerIndex===CYBER_PRIMER.length-1?openLesson(firstTrack(2)):showCyberPrimer(cyberPrimerIndex+1);
  if(l.terminal)$("cyberPrimerRun").onclick=()=>{
    const c=$("cyberPrimerCommand").value;
    const result=cyberPrimerCommand(c,cyberPrimerFolder);
    cyberPrimerFolder=result.folder;
    document.querySelector(".cyber-primer-prompt").textContent=cyberPrimerFolder+" $";
    $("cyberPrimerOutput").textContent="$ "+c+"\n"+result.output;
  };
}
function cyberPrimerCommand(command,folder){
  const tree={"/oficina":["notas/","imagens/"],"/oficina/notas":["resumo.txt"],"/oficina/imagens":[]};
  const error=(s)=>({folder,output:s}),ok=(s)=>({folder,output:s});
  if(!Object.hasOwn(tree,folder))folder="/oficina";
  if(command==="pwd")return ok(folder);
  if(command==="ls")return ok(tree[folder].join("  ")||"(pasta vazia)");
  if(command==="cd ..")return {folder:folder==="/oficina"?"/oficina":"/oficina",output:"Pasta atualizada (limite do cenário: /oficina)."};
  if(command==="cd notas"||command==="cd imagens"){
    const target=folder+"/"+command.slice(3);
    return Object.hasOwn(tree,target)?{folder:target,output:"Pasta atualizada."}:error("Pasta não encontrada a partir do diretório atual.");
  }
  if(command==="cat resumo.txt")return folder==="/oficina/notas"?ok("Primeiro dia: distinguir arquivos de pastas."):error("Arquivo não encontrado na pasta atual.");
  return error("Comando fora deste laboratório.");
}
