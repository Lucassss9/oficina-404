"use strict";
const TRACKS = [
  { name: "Autonomia e lógica", desc: "Aprender a pensar e estudar sozinho" },
  { name: "Programação Java", desc: "Praticar raciocínio sobre código" },
  { name: "Cibersegurança do zero", desc: "Construir conhecimento por etapas" },
];
const STAGES = [
  "O que é",
  "Exemplo",
  "Onde colocar",
  "Sua vez",
  "Verificar",
  "Refletir",
];
const q = (prompt, answer, hint = "", type = "text") => ({
  prompt,
  answer,
  hint,
  type,
});
const choice = (prompt, answer, options, hint = "") => ({
  prompt,
  answer,
  options,
  hint,
  type: "select",
});
const L = [];
function add(
  track,
  title,
  goal,
  concept,
  example,
  where,
  warm,
  task,
  verify,
  reflection,
) {
  L.push({
    track,
    title,
    goal,
    concept,
    example,
    where,
    warm,
    task,
    verify,
    reflection,
  });
}

add(
  0,
  "Dividir um problema",
  "Transformar um pedido vago em passos que você consegue executar.",
  {
    lead: "Um problema parece grande quando tentamos resolvê-lo inteiro de uma vez. Decompor é descobrir quais partes precisam funcionar para que o resultado final aconteça.",
    terms: [
      ["Entrada", "A informação que o sistema recebe."],
      ["Processamento", "As transformações e decisões que levam ao resultado."],
      ["Saída", "O resultado que permite confirmar o objetivo."],
    ],
    note: "Ao receber uma tarefa, escreva primeiro o resultado desejado. Depois descubra de quais dados e ações você precisa.",
  },
  {
    name: "Loja de um jogo",
    context:
      "Um jogador compra 3 poções de 12 moedas. Precisamos dizer o saldo após a compra. Ele possui 50 moedas.",
    steps: [
      "Separe os dados: saldo 50, quantidade 3, preço 12.",
      "Calcule o custo total: 3 × 12 = 36.",
      "Compare saldo e custo: 50 é suficiente.",
      "Subtraia o custo: 50 − 36 = 14. A saída é o saldo restante.",
    ],
  },
  "Use antes de escrever código, em um rascunho ou no começo de uma função. Em um backend, identifique os dados da requisição, as regras que devem ser aplicadas e o retorno esperado.",
  q(
    "Qual é a saída do exemplo da loja?",
    "14",
    "O custo é 36; ele sai do saldo inicial.",
    "number",
  ),
  {
    scenario:
      "Uma assinatura custa R$ 40 por mês. Uma pessoa compra 3 meses e recebe 10% de desconto sobre o total. Queremos saber o valor que ela pagará.",
    plan: "Identifique as entradas, a transformação e a saída. Escreva sua sequência de ações antes de resolver.",
    questions: [
      q(
        "Qual é o valor antes do desconto?",
        "120",
        "Multiplique o preço mensal pelo número de meses.",
        "number",
      ),
      q("Qual é o desconto em reais?", "12", "Calcule 10% de 120.", "number"),
      q(
        "Qual é o valor final?",
        "108",
        "Subtraia apenas o valor do desconto.",
        "number",
      ),
    ],
    solution:
      "Entrada: preço 40, meses 3, desconto 10%. Processamento: total 40 × 3 = 120; desconto 12; total final 108. Saída: 108.",
  },
  {
    scenario:
      "Agora um jogo vende duas armas de 35 moedas. O jogador tem 60 moedas e a compra só ocorre se houver saldo suficiente.",
    question: choice(
      "Qual deve ser o resultado?",
      "Recusar a compra",
      ["Saldo 0", "Recusar a compra", "Concluir e registrar saldo -10"],
      "Calcule o valor total antes de decidir.",
    ),
    prompt:
      "Como você provaria que a regra de saldo está funcionando? Escreva pelo menos um caso de teste.",
  },
  [
    "Que parte do problema ficou mais simples depois que você a separou?",
    "Qual dado ou decisão você precisaria confirmar se o requisito não estivesse claro?",
    "Como você vai usar decomposição em sua próxima automação ou API?",
  ],
);

add(
  0,
  "Dedução por restrições",
  "Eliminar possibilidades a partir de fatos confirmados.",
  {
    lead: "Dedução é chegar a uma conclusão a partir de regras e informações disponíveis. Quando há várias possibilidades, você pode descartá-las uma por uma, sem precisar acertar de primeira.",
    terms: [
      ["Fato", "Informação conhecida e confirmada."],
      ["Hipótese", "Explicação ou possibilidade ainda em avaliação."],
      ["Restrição", "Regra que uma solução válida deve respeitar."],
    ],
    note: "Mantenha uma lista das possibilidades. A cada pista, risque as incompatíveis. Confira se sobrou exatamente uma.",
  },
  {
    name: "As três salas",
    context:
      "As salas Azul, Verde e Amarela contêm uma chave, um mapa e uma moeda, um objeto por sala. O mapa está na Verde, e a moeda não está na Azul.",
    steps: [
      "A sala Verde contém o mapa. Elimine os outros itens dessa sala.",
      "Restam chave e moeda para Azul e Amarela.",
      "Como a moeda não pode estar na Azul, ela só pode estar na Amarela.",
      "A chave fica na Azul. Confira as duas pistas.",
    ],
  },
  "Use quando precisa descobrir quais combinações de valores atendem às regras de negócio, interpretar logs ou resolver condições contraditórias.",
  q(
    "Em qual sala está a chave?",
    "Azul",
    "Depois de posicionar o mapa e a moeda, resta uma sala.",
  ),
  {
    scenario:
      "Três pessoas, Lia, Rui e Bia, possuem canais distintos: chat, e-mail e telefone. Lia não usa chat. Bia não usa e-mail. Rui usa telefone.",
    plan: "Escreva uma pequena tabela ou lista de possibilidades. Qual fato você aplicará primeiro?",
    questions: [
      q("Canal de Lia", "e-mail", "Rui já ocupa telefone."),
      q("Canal de Bia", "chat", "Após posicionar Rui e Lia, resta um canal."),
      q("Canal de Rui", "telefone", "Esta é a pista direta."),
    ],
    solution:
      "Rui usa telefone. Restam chat e e-mail. Lia não usa chat, então usa e-mail. Bia usa chat. Todas as restrições foram respeitadas.",
  },
  {
    scenario:
      "Os códigos X, Y e Z têm valores distintos 1, 2 e 3. Z vale 3. X não vale 1.",
    question: q(
      "Quanto vale Y?",
      "1",
      "Z já ocupa 3. X precisa de 2.",
      "number",
    ),
    prompt:
      "Qual pista eliminou a última alternativa? Como você sabe que não há outra solução?",
  },
  [
    "Você começou por qual restrição? Por quê?",
    "Que hipótese descartou e qual evidência permitiu descartá-la?",
    "Em que situação de programação uma lista de possibilidades poderia ajudar?",
  ],
);

add(
  0,
  "Aprender testando hipóteses",
  "Planejar experimentos pequenos para descobrir regras desconhecidas.",
  {
    lead: "Quando você desconhece uma ferramenta, experimente uma entrada pequena, observe a saída e crie uma hipótese. Escolha o próximo teste pensando em qual hipótese ele pode derrubar.",
    terms: [
      ["Hipótese", "Uma regra que você propõe a partir das observações."],
      ["Experimento", "Entrada escolhida para obter uma informação nova."],
      ["Previsão", "Resultado esperado antes de executar um teste."],
    ],
    note: "Uma observação que combina com uma hipótese ainda não prova que ela explica todos os casos. Teste variações e limites.",
  },
  {
    name: "Máquina do fliperama",
    context:
      "Uma máquina devolve 6 quando recebe 3. Você considera duas hipóteses: dobrar o número ou somar 3.",
    steps: [
      "As duas hipóteses explicam 3 → 6.",
      "Escolha 0 porque dobrar 0 produz 0 e somar 3 produz 3.",
      "O teste retorna 0. A segunda hipótese é incompatível com a observação.",
      "Preveja 5 → 10 e teste novamente para conferir a primeira.",
    ],
  },
  "Ao aprender uma biblioteca ou uma API, faça pequenos testes com entradas controladas. Registre o que esperava e o que recebeu. Altere uma variável por vez.",
  q(
    "Que resultado em X = 0 favorece a hipótese de dobrar?",
    "0",
    "Dobrar zero continua produzindo zero.",
    "number",
  ),
  {
    scenario:
      "Uma máquina devolve 5 quando recebe X = 2. Três hipóteses parecem possíveis: A = 2X + 1; B = X + 3; C = X² + 1. Use o laboratório para descobrir a regra.",
    plan: "Antes do primeiro teste, escreva uma entrada que produza resultados diferentes e suas previsões para as três hipóteses.",
    tool: {
      kind: "machine",
      fn: (x) => x * x + 1,
      initial: "X=2 → 5",
      reserved: [4, 6],
    },
    questions: [
      q(
        "Hipótese compatível (A, B ou C)",
        "C",
        "Compare as hipóteses para X=3.",
      ),
      q(
        "Previsão para X=4",
        "17",
        "A regra usa o quadrado de X e soma 1.",
        "number",
      ),
      q("Previsão para X=6", "37", "Calcule 6 × 6 e some 1.", "number"),
    ],
    solution:
      "Faça X=3: A produziria 7, B produziria 6 e C produziria 10. A máquina devolve 10. C é compatível. X=4 → 17; X=6 → 37.",
  },
  {
    scenario:
      "Uma máquina retorna 12 para X=4. Hipótese A: 3X. Hipótese B: X+8. Você testa X=1 e recebe 3.",
    question: q(
      "Qual hipótese ficou compatível?",
      "A",
      "3 × 1 = 3; 1 + 8 = 9.",
    ),
    prompt:
      "Por que testar X=1 trouxe mais informação do que testar X=4 novamente?",
  },
  [
    "Qual hipótese inicial você criou? O que a fez mudar ou permanecer?",
    "Qual teste produziu mais informação?",
    "Como essa estratégia serviria para aprender uma biblioteca Java desconhecida?",
  ],
);

add(
  0,
  "Ler documentação com intenção",
  "Aprender uma função nova usando entrada, saída e exemplos.",
  {
    lead: "Documentação descreve como usar uma ferramenta. Em vez de decorar tudo, procure o contrato da função: o que entra, o que volta e quais condições ela exige.",
    terms: [
      ["Parâmetro", "Dado recebido pela função."],
      ["Retorno", "Valor produzido pela função."],
      ["Pré-condição", "Condição que precisa valer antes da chamada."],
    ],
    note: "Leia o menor trecho necessário. Depois tente prever um exemplo sem olhar a resposta.",
  },
  {
    name: "Função de defesa em um jogo",
    context:
      "Manual: limitar(x, mínimo, máximo) retorna mínimo se x estiver abaixo, máximo se estiver acima, ou o próprio x dentro do intervalo.",
    steps: [
      "Identifique os três parâmetros.",
      "limitar(8, 0, 10) devolve 8, pois está dentro.",
      "limitar(15, 0, 10) devolve 10, porque está acima.",
      "limitar(-2, 0, 10) devolve 0, porque está abaixo.",
    ],
  },
  "Use quando encontrar uma classe, método, import ou endpoint que você ainda não conhece. Identifique onde os argumentos são criados e onde o retorno será usado.",
  q(
    "Qual o retorno de limitar(3, 5, 9)?",
    "5",
    "3 está abaixo do mínimo.",
    "number",
  ),
  {
    scenario:
      "Manual de três funções: max(a,b) devolve o maior; min(a,b) devolve o menor; abs(x) devolve a distância de x até 0. Calcule as chamadas sem código.",
    plan: "Em qual ordem você vai interpretar funções dentro de outras funções? Escreva o passo a passo de uma delas.",
    questions: [
      q("max(min(8, 3), 5)", "5", "min(8,3) retorna 3 antes de max.", "number"),
      q("abs(min(-7, -2))", "7", "O menor valor é -7; abs(-7) é 7.", "number"),
      q(
        "min(max(2, 9), abs(-4))",
        "4",
        "Resolva as duas chamadas internas.",
        "number",
      ),
    ],
    solution:
      "min(8,3)=3; max(3,5)=5. min(-7,-2)=-7; abs(-7)=7. max(2,9)=9 e abs(-4)=4; min(9,4)=4.",
  },
  {
    scenario:
      "Uma função nova resto(a,b) devolve o resto da divisão inteira de a por b; b não pode ser zero.",
    question: q(
      "Qual o retorno de resto(17, 5)?",
      "2",
      "17 = 5 × 3 + 2.",
      "number",
    ),
    prompt:
      "Que informação no manual evita uma chamada inválida? Explique com suas palavras.",
  },
  [
    "Qual parte da documentação você procurou primeiro?",
    "O que você fez quando encontrou uma chamada dentro de outra?",
    "Como você vai testar um método desconhecido antes de usá-lo em um projeto?",
  ],
);

add(
  0,
  "Criar testes antes de corrigir",
  "Verificar regras através de casos normais e valores de fronteira.",
  {
    lead: "Um teste compara o resultado esperado com o resultado obtido. Pensar nos testes antes da implementação ajuda a transformar requisitos em exemplos concretos.",
    terms: [
      ["Caso normal", "Entrada comum dentro das regras."],
      [
        "Caso de fronteira",
        "Valor que está exatamente no começo ou fim de uma condição.",
      ],
      ["Caso inválido", "Entrada que deve ser rejeitada ou tratada."],
    ],
    note: "Uma regra com limite merece testes imediatamente abaixo, no limite e imediatamente acima.",
  },
  {
    name: "Entrada em uma arena",
    context:
      "Regra: a partir de nível 10, o jogador entra na arena. Nível 9 é rejeitado, 10 é aceito e 11 é aceito.",
    steps: [
      "Escreva o requisito incluindo o limite: 10 também entra.",
      "Escolha três entradas próximas ao limite: 9, 10 e 11.",
      "Registre o esperado antes de executar.",
      "Se o resultado em 10 falhar, você tem um caso de reprodução preciso.",
    ],
  },
  "Use antes de programar uma validação, regra de filtro ou cálculo. No código, organize os exemplos como testes unitários quando tiver uma função isolada.",
  choice(
    "Para descobrir se o nível mínimo está incluído, que entrada é a mais importante?",
    "10",
    ["8", "10", "15"],
    "A fronteira é o próprio limite.",
  ),
  {
    scenario:
      "A regra de uma biblioteca permite empréstimo de 1 a 5 livros, inclusive. O método atual retorna verdadeiro quando quantidade > 1 && quantidade < 5.",
    plan: "Liste os casos próximos dos dois limites e o resultado que você espera de cada um.",
    tool: {
      kind: "compare",
      label: "Quantidade",
      actual: (n) => n > 1 && n < 5,
      expected: (n) => n >= 1 && n <= 5,
    },
    questions: [
      q(
        "Menor quantidade válida rejeitada pelo método",
        "1",
        "O método usa > 1.",
        "number",
      ),
      q(
        "Maior quantidade válida rejeitada pelo método",
        "5",
        "O método usa < 5.",
        "number",
      ),
      q(
        "Operador correto para o limite inferior",
        ">=",
        "O limite deve ser incluído.",
      ),
    ],
    solution:
      "Teste 0, 1, 2, 4, 5, 6. Os resultados de 1 e 5 devem ser verdadeiros. Use quantidade >= 1 && quantidade <= 5.",
  },
  {
    scenario:
      "Um desconto é aplicado a compras de R$ 100 ou mais. A implementação usa valor > 100.",
    question: q(
      "Qual compra válida demonstra a falha?",
      "100",
      "O problema acontece no valor exato do limite.",
      "number",
    ),
    prompt:
      "Quais dois valores próximos você testaria para confirmar que o comportamento dos outros lados permanece correto?",
  },
  [
    "Qual teste demonstrou o erro de forma mais clara?",
    "Você pensou em entradas antes ou depois de ver a implementação? O que isso mudou?",
    "Que teste de fronteira você criaria para uma automação sua?",
  ],
);

add(
  0,
  "Investigar um erro",
  "Reproduzir um defeito, identificar a primeira divergência e corrigir sua causa.",
  {
    lead: "Depurar é investigar por que o comportamento real diverge do esperado. Antes de mudar o código, encontre uma entrada pequena que reproduza a falha e acompanhe os estados que ela produz.",
    terms: [
      [
        "Reprodução",
        "Passos e dados suficientes para provocar o erro novamente.",
      ],
      ["Esperado", "Comportamento definido pelo requisito."],
      ["Real", "O resultado observado."],
      [
        "Primeira divergência",
        "Primeiro ponto em que o estado deixa de corresponder ao esperado.",
      ],
    ],
    note: "Mude uma coisa por vez, teste e compare. Assim você aprende qual alteração teve efeito.",
  },
  {
    name: "Pontuação de um jogo",
    context:
      "O jogador começa com 10 pontos; ganha 5 e perde 3. Deveria terminar com 12, mas recebe 18.",
    code: "int pontos = 10;\npontos += 5;\npontos += 3;",
    steps: [
      "Reproduza: 10 + 5 = 15.",
      "O segundo evento deveria subtrair 3, produzindo 12.",
      "O programa soma 3 e produz 18. A divergência começa na terceira linha.",
      "Trocar a última soma por subtração corrige a causa. Teste novamente.",
    ],
  },
  "Use no depurador, em logs ou em um teste pequeno. Em Java, coloque um breakpoint antes da suspeita e observe os valores de variáveis passo a passo.",
  q(
    "Em qual linha do exemplo ocorre a primeira divergência?",
    "3",
    "O primeiro ganho está correto. A perda foi implementada como soma.",
    "number",
  ),
  {
    scenario:
      "Uma rotina deveria somar todos os valores de uma lista. Ela percorre apenas os elementos anteriores ao último. O código usa for (int i=0; i < dados.length-1; i++).",
    plan: "Crie a menor lista que possa demonstrar a falha. Registre o esperado antes de testar.",
    tool: { kind: "sum" },
    questions: [
      q(
        "Menor quantidade de elementos que pode revelar o bug",
        "1",
        "Uma lista vazia retorna zero nos dois casos.",
        "number",
      ),
      q(
        "Qual expressão deve substituir dados.length-1?",
        "dados.length",
        "O último índice válido é comprimento menos 1.",
      ),
      q(
        "Para [4, 8], qual é a soma correta?",
        "12",
        "Some ambos os valores.",
        "number",
      ),
    ],
    solution:
      "Com [5], o total esperado é 5 e o real é 0. i < dados.length-1 fica i < 0 logo na primeira tentativa. O limite correto é i < dados.length.",
  },
  {
    scenario:
      "Um contador deve incrementar uma vez por evento. O código usa contador += 2. Ele inicia em 0 e recebe apenas um evento.",
    question: q(
      "Qual é o valor real produzido?",
      "2",
      "A implementação adiciona dois ao valor inicial.",
      "number",
    ),
    prompt:
      "Qual era o esperado? Como você reproduziria essa divergência com o menor caso possível?",
  },
  [
    "Qual foi o seu processo até encontrar a causa?",
    "Que mudança você faria primeiro e o que testaria depois?",
    "Como esse método evita tentar mudanças aleatórias no código?",
  ],
);

add(
  1,
  "Variáveis e estado",
  "Prever o que acontece com valores em código Java.",
  {
    lead: "Variáveis guardam valores que podem mudar ao longo da execução. Para entender um programa, acompanhe a ordem das instruções e o estado atual antes de cada atribuição.",
    terms: [
      ["int", "Tipo Java usado para números inteiros."],
      [
        "Atribuição (=)",
        "Calcula o lado direito e guarda o resultado no lado esquerdo.",
      ],
      ["Estado", "Valores atuais das variáveis em determinado momento."],
    ],
    note: "Uma tabela com colunas para cada variável e linhas para cada instrução torna o código visível.",
  },
  {
    name: "Energia do personagem",
    context: "Observe como a mesma variável é atualizada em Java.",
    code: "int energia = 8;\nint bonus = 3;\nenergia = energia + bonus;\nbonus = energia - 4;",
    steps: [
      "energia começa em 8; bonus começa em 3.",
      "energia recebe 8 + 3, então vira 11.",
      "bonus agora recebe 11 − 4, então vira 7.",
      "O estado final é energia=11 e bonus=7.",
    ],
  },
  "Variáveis locais ficam dentro de métodos ou blocos. Use nomes que revelem o dado que você está guardando. Em uma função de cálculo, acompanhe cada alteração do valor.",
  q(
    "Quanto vale bonus antes de executar a última linha?",
    "3",
    "A variável só muda quando recebe uma atribuição.",
    "number",
  ),
  {
    scenario:
      "Simule este trecho Java sem executar. Faça uma tabela de estados no caderno.",
    code: "int a = 6;\nint b = 2;\na = a - b;\nb = a * 3;\na = b - a;",
    plan: "Crie uma linha por instrução, anotando a e b em cada uma. Qual valor você precisa conhecer antes de executar uma linha?",
    questions: [
      q("a após a terceira linha", "4", "6 − 2 = 4.", "number"),
      q("b após a quarta linha", "12", "O valor atual de a é 4.", "number"),
      q("a no final", "8", "12 − 4 = 8.", "number"),
    ],
    solution:
      "Comece com (6,2). Após a terceira linha: (4,2). Após a quarta: (4,12). Após a quinta: (8,12).",
  },
  {
    scenario: "int vida = 10; int dano = 3; vida -= dano; dano = vida + 1;",
    question: q(
      "Qual o valor final de dano?",
      "8",
      "vida passa a valer 7 antes de calcular dano.",
      "number",
    ),
    prompt:
      "Explique por que usar o valor inicial de vida levaria a um resultado errado.",
  },
  [
    "Você acompanhou os valores em uma tabela? O que isso ajudou a enxergar?",
    "Qual linha exigiu lembrar um valor modificado antes?",
    "Onde você usaria essa técnica ao depurar código?",
  ],
);

add(
  1,
  "Condições e operadores lógicos",
  "Transformar regras escritas em expressões que podem ser testadas.",
  {
    lead: "Uma condição é uma expressão que produz verdadeiro ou falso. O if decide se um bloco executa. Você pode combinar condições para expressar requisitos com mais de uma regra.",
    terms: [
      ["&&", "E: os dois lados precisam ser verdadeiros."],
      ["||", "OU: pelo menos um lado precisa ser verdadeiro."],
      ["!", "NÃO: inverte verdadeiro e falso."],
      [">= e <=", "Comparações que incluem igualdade."],
    ],
    note: "Leia a expressão em português e teste combinações em que apenas uma das condições é verdadeira.",
  },
  {
    name: "Portão de um jogo",
    context:
      "O portão libera a passagem quando o jogador possui uma chave e tem pelo menos 5 pontos de energia.",
    code: "boolean passar = temChave && energia >= 5;",
    steps: [
      "temChave é uma variável booleana, verdadeira ou falsa.",
      "energia >= 5 produz um segundo valor booleano.",
      "&& exige que os dois resultados sejam verdadeiros.",
      "Com chave e energia 4, a condição é falsa. Com chave e energia 5, é verdadeira.",
    ],
  },
  "Uma expressão booleana pode ficar na condição de if, while ou no retorno de um método de validação. Escreva primeiro o requisito em palavras, depois traduza os conectores.",
  choice(
    "Um jogador sem chave e com energia 9 passa?",
    "Não",
    ["Sim", "Não"],
    "A condição de chave continua falsa.",
  ),
  {
    scenario:
      "Uma conta pode entrar quando está ativa e possui idade de pelo menos 18 anos. Escreva a condição em Java usando as variáveis ativa (boolean) e idade (int).",
    plan: "Liste quatro situações: conta ativa ou inativa e idade menor ou maior/igual a 18. Defina o resultado esperado de cada uma.",
    questions: [
      {
        prompt: "Escreva a expressão Java (sem if)",
        type: "expression",
        hint: "Use && para exigir as duas condições e >= para incluir 18.",
        tests: [
          { v: { ativa: true, idade: 17 }, expected: false },
          { v: { ativa: true, idade: 18 }, expected: true },
          { v: { ativa: false, idade: 20 }, expected: false },
          { v: { ativa: false, idade: 10 }, expected: false },
        ],
        answer: "ativa && idade >= 18",
      },
    ],
    solution:
      "ativa && idade >= 18. A condição só retorna verdadeiro quando ativa é true e idade vale 18 ou mais.",
  },
  {
    scenario:
      "A regra de um acesso alternativo aceita se a pessoa tem convite OU é administradora, desde que a conta esteja ativa.",
    question: {
      prompt: "Escreva uma expressão com ativa, convite e admin",
      type: "expression",
      hint: "Agrupe as alternativas e exija a conta ativa em todos os casos.",
      tests: [
        { v: { ativa: true, convite: false, admin: true }, expected: true },
        { v: { ativa: true, convite: true, admin: false }, expected: true },
        { v: { ativa: true, convite: false, admin: false }, expected: false },
        { v: { ativa: false, convite: true, admin: true }, expected: false },
        { v: { ativa: false, convite: false, admin: true }, expected: false },
        { v: { ativa: false, convite: true, admin: false }, expected: false },
        { v: { ativa: true, convite: true, admin: true }, expected: true },
        { v: { ativa: false, convite: false, admin: false }, expected: false },
      ],
      answer: "ativa && (convite || admin)",
    },
    prompt:
      "Por que é necessário agrupar as duas alternativas? Descreva um caso que falharia com a expressão errada.",
  },
  [
    "Como você traduziu o requisito em condições?",
    "Qual combinação permitiu testar se a expressão estava correta?",
    "Em qual tipo de código você usaria essa técnica?",
  ],
);

add(
  1,
  "Laços e acumuladores",
  "Prever iterações, resultados e condições de parada.",
  {
    lead: "Um laço repete instruções. Ele pode acumular valores ou contar ocorrências. Para prever seu resultado, observe a condição do laço, a mudança de estado e os valores guardados a cada volta.",
    terms: [
      ["for", "Laço que pode percorrer elementos ou ter contador explícito."],
      ["while", "Repete enquanto a condição inicial é verdadeira."],
      ["Acumulador", "Variável que guarda um resultado construído aos poucos."],
    ],
    note: "Se o resultado estiver estranho, escreva uma tabela com iteração, valor atual e acumulador. Verifique a primeira e a última iteração.",
  },
  {
    name: "Contagem de cristais",
    context: "Um personagem coleta somente cristais de valor par.",
    code: "int[] cristais = {3, 4, 6};\nint total = 0;\nfor (int c : cristais) {\n    if (c % 2 == 0) {\n        total += c;\n    }\n}",
    steps: [
      "O for visita 3, 4 e 6.",
      "Para 3, o resto da divisão por 2 é 1, então total fica 0.",
      "Para 4, o resto é 0, então total vira 4.",
      "Para 6, o resto é 0, então total vira 10.",
    ],
  },
  "Use laços dentro de métodos que precisam percorrer coleções, repetir operações ou acumular resultados. Guarde acumuladores antes do laço para que mantenham seu valor.",
  q(
    "Quantas iterações o for realiza?",
    "3",
    "O if pode ignorar o elemento, mas o for visita todos.",
    "number",
  ),
  {
    scenario:
      "Simule o código abaixo. O sistema acumula valores diferentes dependendo de n.",
    code: "int n = 6;\nint total = 0;\nint passos = 0;\nwhile (n > 0) {\n    if (n % 2 == 0) {\n        total += n;\n        n /= 2;\n    } else {\n        total += 1;\n        n--;\n    }\n    passos++;\n}",
    plan: "Monte uma tabela com n, total e passos após cada iteração. Como você identifica o momento de parar?",
    questions: [
      q(
        "Valor de n no fim",
        "0",
        "O laço para quando n > 0 fica falso.",
        "number",
      ),
      q(
        "Valor de total no fim",
        "10",
        "As transições são 6→3→2→1→0. Some 6, 1, 2, 1.",
        "number",
      ),
      q("Número de iterações", "4", "Conte cada transição de n.", "number"),
    ],
    solution:
      "Estado inicial (6,0,0). Após cada volta: (3,6,1), (2,7,2), (1,9,3), (0,10,4).",
  },
  {
    scenario: "int soma=0; for (int i=1; i<=4; i++) { soma += i; }",
    question: q(
      "Qual valor final de soma?",
      "10",
      "Some 1 + 2 + 3 + 4.",
      "number",
    ),
    prompt:
      "Como você sabe que 5 não entra no laço? Explique a condição de parada.",
  },
  [
    "Qual estado mudou em toda iteração?",
    "Em que ponto a condição de repetição deixou de ser verdadeira?",
    "Como você usaria um teste pequeno para confirmar o comportamento de um laço seu?",
  ],
);

add(
  1,
  "Pensar em algoritmos",
  "Comparar estratégias e escolher uma que use menos trabalho.",
  {
    lead: "Um algoritmo é uma sequência de ações que resolve um problema. Estratégias diferentes podem gerar a mesma resposta, mas executar quantidades de trabalho diferentes.",
    terms: [
      ["Busca linear", "Examina os elementos um por um."],
      [
        "Busca binária",
        "Em uma lista ordenada, compara o meio e elimina metade das possibilidades.",
      ],
      [
        "Condição de parada",
        "Determina quando a busca termina com resultado ou ausência.",
      ],
    ],
    note: "Antes de otimizar, confirme se o algoritmo escolhido pode ser aplicado. A busca binária depende da ordenação.",
  },
  {
    name: "Encontrar um item",
    context:
      "Uma lista ordenada contém [2, 4, 6, 8, 10, 12, 14]. Queremos encontrar 12.",
    steps: [
      "Compare o elemento do meio: 8.",
      "12 é maior que 8, então elimine a metade inferior, incluindo 8.",
      "Restam 10, 12 e 14. Compare o meio, 12.",
      "O elemento foi encontrado em duas comparações.",
    ],
  },
  "Use uma busca adequada dentro de métodos que precisam localizar um dado. Se a coleção estiver ordenada, considere busca binária; em uma lista desordenada, a comparação elemento a elemento é uma estratégia possível.",
  q(
    "Qual foi o primeiro elemento comparado?",
    "8",
    "Escolha o meio da lista ordenada.",
    "number",
  ),
  {
    scenario:
      "A lista ordenada [1, 3, 5, 7, 9, 11, 13, 15, 17] contém o alvo 15. Simule a busca binária escolhendo o elemento do meio de cada intervalo. Se houver dois elementos centrais, escolha o menor índice.",
    plan: "Registre o intervalo restante depois de cada comparação e explique qual metade deve ser descartada.",
    questions: [
      q(
        "Primeiro elemento comparado",
        "9",
        "O meio de nove elementos é o quinto.",
        "number",
      ),
      q(
        "Segundo elemento comparado",
        "13",
        "Após descartar até 9, restam 11, 13, 15, 17. Escolha o menor dos dois centrais.",
        "number",
      ),
      q(
        "Terceiro elemento comparado",
        "15",
        "Restam 15 e 17; escolha o menor índice central.",
        "number",
      ),
    ],
    solution:
      "Compare 9, depois 13 e finalmente 15. Em cada etapa o alvo é maior que o elemento comparado até ser encontrado.",
  },
  {
    scenario:
      "Você precisa buscar um número em uma lista não ordenada. Quer usar busca binária diretamente.",
    question: choice(
      "A estratégia garante o resultado?",
      "Não",
      ["Sim", "Não"],
      "Sem ordenação, escolher uma metade pode descartar o alvo.",
    ),
    prompt:
      "O que você precisaria mudar para aplicar busca binária? Quando seria melhor usar outra estratégia?",
  },
  [
    "Qual é a condição necessária para busca binária?",
    "O que você descartou em cada comparação?",
    "Ao receber um problema novo, como você decidiria entre duas estratégias?",
  ],
);

add(
  2,
  "O que é cibersegurança",
  "Entender os objetivos da proteção e identificar impactos.",
  {
    lead: "Cibersegurança protege informações e sistemas digitais. Para começar, pense no que precisa estar protegido, de quem pode representar ameaça e de quais falhas permitem que algo ruim aconteça.",
    terms: [
      [
        "Confidencialidade",
        "Informações só ficam disponíveis para quem tem autorização.",
      ],
      [
        "Integridade",
        "Informações permanecem corretas e sem alterações indevidas.",
      ],
      [
        "Disponibilidade",
        "Sistemas e dados ficam acessíveis para usuários autorizados quando necessário.",
      ],
      [
        "Ameaça e vulnerabilidade",
        "Ameaça é uma possível causa de dano; vulnerabilidade é uma fraqueza que pode ser explorada.",
      ],
    ],
    note: "Um incidente pode afetar mais de um objetivo. Identifique primeiro o impacto que foi comprovado.",
  },
  {
    name: "Servidor de um jogo",
    context:
      "Alguém descobre uma lista privada de jogadores, altera a pontuação de outro usuário e derruba o servidor em eventos separados.",
    steps: [
      "Ler a lista privada sem autorização compromete a confidencialidade.",
      "Alterar pontuações sem permissão compromete a integridade.",
      "Derrubar o serviço compromete a disponibilidade.",
      "As três propriedades ajudam a organizar a análise de segurança.",
    ],
  },
  "Use ao descrever incidentes e requisitos de segurança. Antes de aplicar controles, pergunte que ativo você protege, quais acessos são autorizados e que impacto precisa evitar.",
  q(
    "Alterar indevidamente uma pontuação afeta qual propriedade?",
    "Integridade",
    "O valor perdeu a correção.",
  ),
  {
    scenario:
      "Um portal corporativo teve três ocorrências. A: um visitante leu relatórios privados. B: um campo de valor foi modificado sem autorização. C: o portal ficou indisponível por duas horas.",
    plan: "Para cada ocorrência, identifique a ação, o ativo afetado e o resultado observado.",
    questions: [
      q(
        "Propriedade afetada em A",
        "Confidencialidade",
        "Houve leitura sem autorização.",
      ),
      q("Propriedade afetada em B", "Integridade", "O conteúdo foi alterado."),
      q(
        "Propriedade afetada em C",
        "Disponibilidade",
        "O serviço ficou inacessível.",
      ),
    ],
    solution:
      "A compromete confidencialidade; B compromete integridade; C compromete disponibilidade. Uma situação real pode afetar várias propriedades simultaneamente.",
  },
  {
    scenario:
      "Um arquivo de backup existe e contém dados corretos, mas usuários autorizados não conseguem acessá-lo quando precisam.",
    question: q(
      "Qual propriedade está comprometida?",
      "Disponibilidade",
      "O obstáculo é conseguir acessar.",
    ),
    prompt:
      "Explique em uma frase a diferença entre uma vulnerabilidade e o impacto de um incidente.",
  },
  [
    "Qual propriedade foi mais fácil identificar? Por quê?",
    "Qual informação adicional você procuraria antes de concluir o impacto de um incidente?",
    "Como esses objetivos aparecem em uma API que armazena dados pessoais?",
  ],
);

add(
  2,
  "Terminal e arquivos",
  "Navegar em pastas e ler arquivos usando comandos básicos.",
  {
    lead: "Um terminal é uma interface em que você digita comandos. Muitos servidores e ferramentas de desenvolvimento são operados dessa forma. O sistema possui pastas e arquivos organizados em caminhos.",
    terms: [
      ["pwd", "Mostra a pasta atual."],
      ["ls", "Lista os itens da pasta."],
      ["cd pasta", "Muda para uma pasta. cd .. volta um nível."],
      ["cat arquivo", "Exibe o conteúdo de um arquivo de texto."],
      ["grep termo arquivo", "Mostra linhas de um arquivo que contêm o termo."],
    ],
    note: "Descubra primeiro onde você está com pwd e o que existe com ls. Execute um comando por vez.",
  },
  {
    name: "Pasta de um projeto de jogo",
    context:
      "Você está em /home/jogador. A pasta config guarda a configuração.",
    code: "pwd\nls\ncd config\nls\ncat regras.txt",
    steps: [
      "pwd confirma o diretório atual.",
      "ls mostra suas subpastas, incluindo config.",
      "cd config entra na pasta.",
      "ls mostra regras.txt; cat regras.txt lê o conteúdo.",
    ],
  },
  "No terminal Linux, em ambientes de desenvolvimento e servidores. Este curso usa um console local simulado para praticar sem acessar máquinas externas.",
  q(
    "Qual comando lista os itens da pasta atual?",
    "ls",
    "É diferente de pwd, que mostra o caminho.",
  ),
  {
    scenario:
      "Você está em /home/aluno. Localize o arquivo de regras na subpasta projeto/config e o código de treinamento. Use o console.",
    plan: "Antes de digitar, escreva quais comandos espera usar e por que escolheu cada um.",
    tool: {
      kind: "terminal",
      cwd: "/home/aluno",
      files: {
        "/home/aluno/README.txt": "Projeto do laboratório.",
        "/home/aluno/projeto/config/regras.txt": "REGRA-ACESSO=TRN-821",
        "/home/aluno/projeto/app.txt": "Serviço de treino.",
        "/home/aluno/rascunhos/teste.txt": "Rascunho.",
      },
    },
    questions: [
      q(
        "Código encontrado no arquivo de regras",
        "TRN-821",
        "Entre em projeto, depois em config, e leia regras.txt.",
      ),
      q(
        "Comando usado para ler um arquivo de texto",
        "cat",
        "Use o nome do arquivo como argumento.",
      ),
    ],
    solution:
      "pwd → ls → cd projeto → ls → cd config → ls → cat regras.txt. O arquivo contém TRN-821.",
  },
  {
    scenario:
      "Você está em /home/aluno/projeto/config e precisa voltar uma pasta, para /home/aluno/projeto.",
    question: q(
      "Qual comando executa essa ação?",
      "cd ..",
      ".. representa a pasta anterior.",
    ),
    prompt:
      "Explique como descobriria a pasta atual se estivesse perdido no terminal.",
  },
  [
    "O que você descobriu sobre caminhos relativos e absolutos?",
    "Qual comando te ajudou a escolher o próximo passo?",
    "Como você praticaria terminal sozinho, sem executar comandos desconhecidos em uma máquina de produção?",
  ],
);

add(
  2,
  "IP, DNS e conexão",
  "Entender o caminho básico de uma comunicação de rede.",
  {
    lead: "Em uma rede, dispositivos se comunicam usando protocolos. Um endereço IP ajuda a identificar o destino de uma comunicação. DNS permite resolver nomes, como portal.exemplo.test, em endereços IP.",
    terms: [
      ["IP", "Endereço associado a uma interface de rede."],
      ["DNS", "Sistema que resolve nomes, entre outras informações."],
      ["Porta", "Identifica um ponto de comunicação usado por um serviço."],
      ["HTTPS", "HTTP protegido por TLS durante o transporte."],
    ],
    note: "Se uma página não abre, descubra qual etapa falhou: resolução do nome, conexão, requisição ou resposta.",
  },
  {
    name: "Abrindo o portal de um jogo",
    context:
      "Um navegador conhece apenas o nome arena.exemplo.test. Não possui informações ou conexão anterior.",
    steps: [
      "O navegador pede a resolução do nome. DNS fornece o endereço IP correspondente.",
      "Ele estabelece uma conexão com o destino e negocia proteção TLS para HTTPS.",
      "Envia uma requisição HTTP dentro dessa conexão.",
      "O servidor processa e devolve uma resposta.",
    ],
  },
  "Use ao investigar conexão com uma API, falha de URL ou acesso a um serviço. Compare nome, endereço, porta e protocolo com a configuração do ambiente.",
  q(
    "Qual sistema resolve um nome de host em endereço IP?",
    "DNS",
    "O navegador ainda precisa descobrir o endereço.",
  ),
  {
    scenario:
      "Um teste em rede fictícia registra: A resolve portal.interno.test para 10.0.0.8; B não consegue estabelecer a conexão TCP com 10.0.0.8:443; C ainda não recebeu resposta HTTP.",
    plan: "Identifique o que já funcionou e qual etapa ainda não chegou a acontecer. Registre a hipótese antes de concluir.",
    questions: [
      q("Etapa que funcionou", "DNS", "O nome foi resolvido."),
      q(
        "Porta de destino tentada",
        "443",
        "Leia o valor após os dois-pontos.",
        "number",
      ),
      choice(
        "Qual etapa apresentou falha?",
        "Conexão",
        ["DNS", "Conexão", "Resposta HTTP"],
        "O log B descreve a etapa que falhou.",
      ),
    ],
    solution:
      "DNS funcionou, pois retornou 10.0.0.8. A conexão ao serviço na porta 443 falhou. Ainda não há resposta HTTP para analisar.",
  },
  {
    scenario:
      "Um nome de domínio não pode ser resolvido em IP e o aplicativo ainda não tentou conectar.",
    question: q(
      "Qual etapa você investigaria primeiro?",
      "DNS",
      "O problema aparece na resolução do nome.",
    ),
    prompt:
      "Quais evidências permitiriam confirmar que uma falha é de conexão e não de DNS?",
  },
  [
    "Como nome, IP e porta se relacionam?",
    "Qual etapa do caminho você investigou primeiro e por quê?",
    "Como usaria esse método quando uma chamada HTTP em Java não funciona?",
  ],
);

add(
  2,
  "HTTP e APIs",
  "Ler requisições e respostas e localizar o tipo de falha.",
  {
    lead: "HTTP organiza a comunicação entre cliente e servidor. O cliente envia uma requisição com método e caminho, e o servidor responde com um código de status e, quando aplicável, um corpo.",
    terms: [
      ["GET", "Método normalmente usado para obter um recurso."],
      [
        "POST",
        "Método usado para enviar dados para processamento, conforme a API.",
      ],
      ["200", "Resposta bem-sucedida."],
      ["401 / 403", "Credenciais ausentes ou inválidas / acesso recusado."],
      ["404 / 500", "Recurso não localizado / erro interno."],
    ],
    note: "O código de status ajuda a localizar o problema. Leia o contrato da API e o corpo da resposta para entender o caso específico.",
  },
  {
    name: "API de inventário",
    context: "O cliente consulta um item do inventário de um jogo.",
    code: 'GET /itens/32\n→ HTTP 200\n{ "id": 32, "nome": "Espada" }',
    steps: [
      "GET solicita o recurso identificado pelo caminho.",
      "O servidor localiza o item e responde com 200.",
      "O corpo contém os dados do item.",
      "Se o item não existir, a API pode responder 404.",
    ],
  },
  "Ao usar uma API no backend, confira método, URL, status e resposta antes de tratar os dados. Isso também é útil para ler logs de aplicações.",
  q(
    "Qual código indica recurso não localizado?",
    "404",
    "Um identificador inexistente pode produzir 404.",
    "number",
  ),
  {
    scenario:
      "Você recebeu logs da API: R1 GET /perfil → 401; R2 GET /admin → 403; R3 GET /produtos/999 → 404; R4 GET /relatorios → 500. Neste sistema, 401 é ausência de login e 403 é permissão insuficiente.",
    plan: "Separe os eventos por etapa: identidade, autorização, localização do recurso e funcionamento do servidor.",
    questions: [
      q(
        "ID do evento relacionado a falta de login",
        "R1",
        "Procure o status 401.",
      ),
      q(
        "ID do evento de permissão insuficiente",
        "R2",
        "Procure o status 403.",
      ),
      q("ID do erro interno de servidor", "R4", "Procure o status 500."),
    ],
    solution:
      "R1 é falha de autenticação; R2 é acesso recusado; R3 é recurso não localizado; R4 é erro interno.",
  },
  {
    scenario: "Uma requisição GET /clientes/44 retorna HTTP 404.",
    question: choice(
      "O que esse status convencional indica?",
      "Recurso não localizado",
      ["Login ausente", "Recurso não localizado", "Sucesso"],
      "Leia o significado de 404.",
    ),
    prompt:
      "Quais informações adicionais você procuraria antes de concluir a causa exata?",
  },
  [
    "Qual diferença entre uma requisição e uma resposta?",
    "Qual código você achou mais difícil interpretar e por quê?",
    "Como você usaria esses dados para investigar um erro de API?",
  ],
);

add(
  2,
  "Identidade, acesso e MFA",
  "Separar autenticação de autorização e entender fatores de autenticação.",
  {
    lead: "Autenticar significa verificar uma identidade. Autorizar significa decidir quais recursos e ações essa identidade pode acessar. Um usuário logado ainda pode não ter permissão para uma ação.",
    terms: [
      ["Autenticação", "Verificação de identidade."],
      ["Autorização", "Verificação de permissões."],
      ["Conhecimento", "Algo que você sabe, como uma senha."],
      ["Posse", "Algo que você tem, como uma chave de segurança."],
      ["Inerência", "Algo que você é, como uma característica biométrica."],
    ],
    note: "MFA combina fatores de categorias diferentes. O tipo de MFA influencia a resistência a diferentes ataques.",
  },
  {
    name: "Entrada de uma arena",
    context:
      "Um jogador usa a senha para entrar na conta e tenta alterar as regras da arena.",
    steps: [
      "A senha correta ajuda a autenticar a identidade.",
      "A arena verifica se o papel do jogador permite alterar regras.",
      "Um jogador comum pode ter login válido e ser recusado.",
      "Adicionar uma chave de segurança física à senha combina conhecimento e posse.",
    ],
  },
  "Em aplicações, autenticação estabelece a identidade da sessão. Antes de acessar um recurso sensível, o backend também deve verificar se a identidade tem as permissões necessárias.",
  q(
    "Qual conceito decide se alguém pode modificar um recurso?",
    "Autorização",
    "A identidade já pode estar confirmada.",
  ),
  {
    scenario:
      "A conta de Ana fez login corretamente, mas tentou acessar uma área de administrador sem possuir esse papel. O sistema usa senha e uma chave física de segurança.",
    plan: "Separe as verificações de identidade, permissão e fatores. Explique o que acontece em cada ponto.",
    questions: [
      q(
        "Verificação que passou no login",
        "Autenticação",
        "A identidade foi confirmada.",
      ),
      q(
        "Verificação que deve bloquear o acesso à área",
        "Autorização",
        "A pessoa não possui o papel necessário.",
      ),
      q(
        "Categoria da chave física",
        "Posse",
        "A identidade precisa possuir a chave.",
      ),
    ],
    solution:
      "A autenticação de Ana passa. A autorização deve recusar a área administrativa. Senha é conhecimento e chave física é posse.",
  },
  {
    scenario:
      "Uma aplicação propõe senha + PIN como dois fatores de categorias distintas.",
    question: choice(
      "Essa combinação atende ao requisito?",
      "Não",
      ["Sim", "Não"],
      "Ambos são fatores de conhecimento.",
    ),
    prompt:
      "Dê um exemplo de uma combinação de categorias diferentes e explique por que ela é diferente.",
  },
  [
    "Qual a diferença entre estar logado e possuir permissão?",
    "Por que duas senhas não representam duas categorias distintas?",
    "Onde uma API precisa conferir autorização ao receber uma requisição?",
  ],
);

add(
  2,
  "Phishing e verificação",
  "Investigar mensagens suspeitas com evidências verificáveis.",
  {
    lead: "Phishing tenta convencer alguém a revelar dados ou executar uma ação por meio de uma comunicação enganosa. Mensagens podem usar urgência, aparência confiável e pedidos incomuns.",
    terms: [
      [
        "Domínio",
        "Nome usado por um site ou serviço, como portal.empresa.test.",
      ],
      [
        "Remetente visível",
        "Identidade exibida na mensagem, que pode ser falsificada.",
      ],
      [
        "Canal independente",
        "Contato ou endereço conhecido previamente, usado para confirmar a mensagem.",
      ],
    ],
    note: "Verifique pelo canal oficial que você já conhece e reporte mensagens suspeitas pelos procedimentos da organização.",
  },
  {
    name: "Mensagem de suporte",
    context:
      "O domínio oficial fictício é arena.test. Uma mensagem diz que a conta será encerrada em 5 minutos e pede a senha em arena-validacao.test.",
    steps: [
      "Observe o pedido de credenciais e o prazo urgente.",
      "Compare o destino arena-validacao.test com arena.test.",
      "O domínio não pertence ao endereço oficial esperado.",
      "Use um canal confiável para verificar o aviso e reporte a tentativa.",
    ],
  },
  "Use quando receber uma solicitação de login, pagamento, arquivo ou código inesperado. Em uma investigação, registre remetente, destino, pedido e contexto.",
  q(
    "Qual domínio da mensagem é suspeito?",
    "arena-validacao.test",
    "Compare o destino com arena.test.",
  ),
  {
    scenario:
      "A empresa fictícia usa iris.test. Mensagem M1: avisos@iris.test, link intranet.iris.test, aviso de reunião confirmado. M2: suporte@iris.test, link iris-conta.test, “senha expirando em 3 minutos, confirme agora”. M3: rh@iris.test, link rh.iris.test, calendário confirmado.",
    plan: "Anote quais sinais são verificáveis e quais informações poderiam ser enganosas. Decida como confirmaria a solicitação.",
    questions: [
      q(
        "ID da mensagem suspeita",
        "M2",
        "Procure o domínio divergente e o pedido urgente.",
      ),
      q(
        "Domínio suspeito",
        "iris-conta.test",
        "É o destino real informado em M2.",
      ),
      choice(
        "Ação apropriada",
        "Verificar e reportar pelo canal conhecido",
        [
          "Clicar e inserir senha",
          "Verificar e reportar pelo canal conhecido",
          "Responder com o código de acesso",
        ],
        "Use um canal independente da mensagem.",
      ),
    ],
    solution:
      "M2 possui destino diferente do domínio oficial, urgência e pedido de senha. Verifique pelo canal conhecido e reporte de acordo com o procedimento.",
  },
  {
    scenario:
      "Uma mensagem tem aparência idêntica à comunicação oficial, mas pede um código de MFA por resposta. Você não esperava esse contato.",
    question: choice(
      "Qual ação é apropriada?",
      "Verificar pelo canal oficial",
      [
        "Enviar o código",
        "Verificar pelo canal oficial",
        "Confiar na aparência",
      ],
      "A aparência sozinha não confirma a origem.",
    ),
    prompt:
      "Quais duas informações ou provas você verificaria antes de confiar nessa mensagem?",
  },
  [
    "Quais evidências você usou para decidir?",
    "Como evitaria confundir remetente exibido e destino real?",
    "Como aplicaria esse processo diante de uma mensagem inesperada no trabalho?",
  ],
);

add(
  2,
  "Hash, integridade e backup",
  "Comparar informações e verificar mudanças usando referências confiáveis.",
  {
    lead: "Um hash criptográfico produz um resumo de tamanho fixo a partir dos dados. Ele é útil para verificar se dados correspondem a uma referência confiável. Criptografia, por sua vez, protege dados usando chaves e permite recuperação autorizada conforme o esquema.",
    terms: [
      ["Hash", "Resumo calculado a partir de dados."],
      [
        "Criptografia",
        "Transformação destinada a proteger conteúdo, com chaves.",
      ],
      ["Backup", "Cópia usada para recuperação."],
      [
        "Referência confiável",
        "Resumo ou informação esperada por uma fonte cuja integridade foi confirmada.",
      ],
    ],
    note: "Comparação de hashes pode detectar mudança. Um hash por si só não prova a procedência do arquivo se a referência também puder ser alterada.",
  },
  {
    name: "Arquivo de configuração",
    context:
      "Uma configuração possui hash esperado 81ab. O arquivo X retorna 81ab; o arquivo Y retorna 44ac. Os códigos foram abreviados neste exercício.",
    steps: [
      "Compare cada resumo atual ao resumo esperado.",
      "X corresponde à referência. Y tem um resumo diferente.",
      "Investigue o que provocou a alteração de Y.",
      "Em uma recuperação, também verifique quando o backup foi criado e se é restaurável.",
    ],
  },
  "Use para verificar downloads quando há resumos oficiais confiáveis, comparar cópias de arquivos e investigar alterações. Senhas exigem métodos específicos de armazenamento seguro, diferentes de um hash simples de arquivo.",
  q(
    "Qual arquivo apresentou divergência no exemplo?",
    "Y",
    "O resumo 44ac difere de 81ab.",
  ),
  {
    scenario:
      "O incidente começou às 12:00. B1 09:00 hash esperado a1f2, atual a1f2; B2 10:00 esperado b4a1, atual c3ff; B3 11:30 esperado 4d9c, atual 4d9c; B4 13:00 esperado 8abc, atual 8abc. Selecione o backup mais recente anterior ao incidente cujo hash coincide.",
    plan: "Primeiro filtre o horário. Depois compare integridade e escolha a versão mais recente dentre as válidas.",
    questions: [
      q("ID com resumo divergente", "B2", "Compare os pares de hash."),
      q(
        "ID escolhido",
        "B3",
        "B4 é posterior; B2 diverge; B3 é o mais recente válido.",
      ),
    ],
    solution:
      "B2 está divergente. B1 e B3 coincidem e antecedem o incidente. B3 é o candidato mais recente conforme as regras do exercício.",
  },
  {
    scenario:
      "Um arquivo e seu resumo de referência podem ser modificados pela mesma pessoa sem autorização.",
    question: choice(
      "Comparar os dois é prova suficiente de procedência?",
      "Não",
      ["Sim", "Não"],
      "A referência também precisa ser confiável.",
    ),
    prompt:
      "Que informação ou controle adicional você procuraria para confiar no resultado?",
  },
  [
    "Como decidiu qual backup escolher?",
    "Qual é a diferença entre hash e criptografia?",
    "O que precisa ser verdadeiro para a referência de integridade ser útil?",
  ],
);

add(
  2,
  "Permissões e firewall",
  "Aplicar regras de acesso e o princípio de privilégio mínimo.",
  {
    lead: "Permissões controlam quais ações uma identidade pode fazer. Um firewall controla comunicações conforme uma política. Privilégio mínimo significa conceder somente o acesso necessário para a tarefa.",
    terms: [
      ["Permitir", "Autorizar uma ação ou conexão prevista."],
      ["Bloquear", "Recusar uma ação ou conexão."],
      [
        "Regra específica",
        "Condição que filtra critérios como origem, destino e serviço.",
      ],
      [
        "Padrão restritivo",
        "Recusar acessos que não foram explicitamente autorizados pela política.",
      ],
    ],
    note: "Comece pelos requisitos legítimos. Teste tanto operações que precisam funcionar quanto ações que precisam ser bloqueadas.",
  },
  {
    name: "Servidor da arena",
    context:
      "Visitantes acessam apenas o portal na porta TCP 443. A equipe técnica acessa também a administração em 22. As demais comunicações são bloqueadas por padrão.",
    steps: [
      "Permita 443 para visitantes e equipe.",
      "Permita 22 somente para equipe técnica.",
      "Não conceda outras portas sem um requisito.",
      "Teste visitante:443, visitante:22, equipe:22 e equipe:80.",
    ],
  },
  "Use ao configurar permissões de usuários e serviços e regras de rede. Confirme os requisitos de comunicação e tenha casos de teste de acesso permitido e negado.",
  choice(
    "Um visitante deve conseguir acessar a porta 22 nesse cenário?",
    "Não",
    ["Sim", "Não"],
    "A administração foi reservada à equipe.",
  ),
  {
    scenario:
      "Um serviço de relatórios precisa ler registros no banco e nada mais. Um auditor lê registros e logs. A equipe técnica lê logs e configura contas. Permissões independentes: registros, logs, contas, exclusão.",
    plan: "Escreva quais acessos cada papel realmente precisa. Não conceda acesso adicional sem requisito.",
    questions: [
      q(
        "Permissões do serviço de relatórios (uma palavra)",
        "registros",
        "Apenas leitura dos registros.",
      ),
      choice(
        "Auditor pode configurar contas?",
        "Não",
        ["Sim", "Não"],
        "Sua tarefa não exige configurar contas.",
      ),
      choice(
        "Equipe técnica precisa excluir registros?",
        "Não",
        ["Sim", "Não"],
        "A política não inclui essa tarefa.",
      ),
    ],
    solution:
      "Serviço: registros. Auditor: registros e logs. Equipe técnica: logs e contas. Exclusão não é necessária para nenhum dos papéis.",
  },
  {
    scenario:
      "Uma regra de firewall permite origem Equipe na porta 443. Todo outro tráfego é bloqueado por padrão.",
    question: choice(
      "Visitante na porta 443 será permitido?",
      "Não",
      ["Sim", "Não"],
      "A origem também é parte da regra.",
    ),
    prompt:
      "Quais três casos você testaria para confirmar a regra, incluindo pelo menos um que deve ser negado?",
  },
  [
    "Qual acesso você decidiu não conceder? Por quê?",
    "Como os testes de acesso permitido e negado se complementam?",
    "Onde aplicaria privilégio mínimo em uma aplicação ou automação?",
  ],
);

add(
  2,
  "Autorização em APIs",
  "Descobrir uma falha de acesso a objetos e testar uma correção.",
  {
    lead: "Uma API precisa verificar se o usuário tem permissão para o objeto específico que está tentando acessar. Conhecer o endereço ou identificador de um recurso não concede automaticamente autorização.",
    terms: [
      ["Recurso", "Objeto acessado, como relatório ou pedido."],
      [
        "Dono",
        "Identidade autorizada a acessar seu próprio objeto conforme a regra.",
      ],
      ["Papel", "Conjunto de responsabilidades ou permissões."],
      [
        "Controle no servidor",
        "Verificação aplicada pelo backend ao executar a ação.",
      ],
    ],
    note: "Para testar autorização, compare o acesso de duas identidades diferentes ao mesmo recurso.",
  },
  {
    name: "Inventário privado do jogador",
    context:
      "A regra exige login e propriedade do inventário, ou papel de administrador com login. O código atual só verifica login.",
    code: "boolean permitido = logado;",
    steps: [
      "Um jogador logado acessando seu próprio inventário deve ser permitido.",
      "Outro jogador logado acessando inventário alheio deve ser recusado.",
      "O código atual permite ambos, revelando o defeito.",
      "A condição deve verificar login e (dono ou administrador).",
    ],
  },
  "Dentro do backend, antes de retornar ou modificar o objeto. A regra precisa ser aplicada em cada acesso protegido, usando informações de identidade e permissões verificadas pelo servidor.",
  choice(
    "Jogador logado, sem propriedade nem papel de administrador, deve acessar?",
    "Não",
    ["Sim", "Não"],
    "Login não concede permissão a qualquer objeto.",
  ),
  {
    scenario:
      "Um endpoint de relatórios usa apenas logado. Casos: A (logado, dono, usuário); B (logado, não dono, usuário); C (logado, não dono, admin); D (não logado, dono, usuário). Requisito: login e dono ou admin.",
    plan: "Preveja a decisão esperada para A, B, C e D. Depois identifique o caso que demonstra o defeito.",
    questions: [
      q(
        "ID do caso concedido indevidamente",
        "B",
        "Está logado, mas não é dono nem admin.",
      ),
      {
        prompt: "Escreva a condição Java usando logado, dono, admin",
        type: "expression",
        hint: "O login deve valer para as duas alternativas. Use parênteses.",
        answer: "logado && (dono || admin)",
        tests: Array.from({ length: 8 }, (_, i) => {
          const v = { logado: !!(i & 4), dono: !!(i & 2), admin: !!(i & 1) };
          return { v, expected: v.logado && (v.dono || v.admin) };
        }),
      },
    ],
    solution:
      "B é indevido. A correção pode ser logado && (dono || admin). Teste as oito combinações booleanas para confirmar a condição.",
  },
  {
    scenario:
      "A interface esconde o botão “Abrir relatório” de usuários sem permissão, mas o servidor não verifica autorização ao receber a requisição.",
    question: choice(
      "O controle é suficiente?",
      "Não",
      ["Sim", "Não"],
      "A ação protegida precisa ser autorizada no servidor.",
    ),
    prompt:
      "Explique onde você aplicaria a verificação e qual teste demonstraria que ela funciona.",
  },
  [
    "Como encontrou o caso que provava a falha?",
    "O que muda entre verificar identidade e verificar propriedade do objeto?",
    "Quais testes de autorização você incluiria em uma API que você desenvolvesse?",
  ],
);

add(
  2,
  "Dados e comandos SQL",
  "Entender a diferença entre entrada do usuário e estrutura de uma consulta.",
  {
    lead: "Uma vulnerabilidade de injeção acontece quando uma entrada fornecida vira parte de um comando. Em uma consulta SQL parametrizada, a estrutura da consulta é definida separadamente dos valores recebidos.",
    terms: [
      ["SQL", "Linguagem usada para consultar e modificar dados."],
      ["Parâmetro", "Valor vinculado a uma posição da consulta."],
      [
        "PreparedStatement",
        "Recurso JDBC que permite preparar a consulta e vincular parâmetros.",
      ],
      [
        "Validação",
        "Verificação de formato e regras da entrada, complementar à parametrização.",
      ],
    ],
    note: "Use consultas parametrizadas para valores. Permissões do banco e validação também ajudam a reduzir riscos.",
  },
  {
    name: "Consulta de nome de jogador",
    context:
      "O sistema recebe um nome, inclusive nomes com apóstrofo, e procura pelo valor no banco.",
    code: 'String sql = "SELECT * FROM jogadores WHERE nome = ?";\nPreparedStatement ps = con.prepareStatement(sql);\nps.setString(1, nome);',
    steps: [
      "O texto SQL define a estrutura da consulta.",
      "O ? representa uma posição que recebe um valor.",
      "setString vincula o nome como valor do parâmetro.",
      "O conteúdo do nome permanece dado e não altera a estrutura fixa da consulta.",
    ],
  },
  "Na camada que conversa com o banco. Use os recursos de parametrização da biblioteca ou framework, e evite construir a estrutura SQL a partir de valores externos.",
  q(
    "Qual símbolo marca o parâmetro no exemplo?",
    "?",
    "É o caractere após a igualdade.",
  ),
  {
    scenario:
      "Compare duas implementações. A concatena nome diretamente em uma string SQL. B prepara SELECT * FROM clientes WHERE nome = ? e chama setString(1, nome). Uma pessoa envia o nome D'Ávila.",
    plan: "Identifique onde a consulta é construída e onde o valor do usuário entra. Explique qual implementação mantém esses elementos separados.",
    questions: [
      q(
        "ID da implementação parametrizada",
        "B",
        "Procure o ? e a associação do valor por método.",
      ),
      q(
        "Método que vincula o valor textual",
        "setString",
        "No exemplo, é chamado com índice 1 e nome.",
      ),
      choice(
        "Como o nome deve ser tratado?",
        "Dado",
        ["Dado", "Estrutura de comando"],
        "O valor deve permanecer um parâmetro.",
      ),
    ],
    solution:
      "B mantém a estrutura SQL separada. setString(1, nome) vincula um valor, inclusive nomes com apóstrofo, à consulta parametrizada.",
  },
  {
    scenario:
      "Uma aplicação valida o tamanho do nome antes de concatená-lo em SQL.",
    question: choice(
      "A validação substitui a parametrização?",
      "Não",
      ["Sim", "Não"],
      "Validação e parametrização têm funções complementares.",
    ),
    prompt:
      "Explique com suas palavras por que separar dados e comandos reduz a possibilidade de injeção.",
  },
  [
    "Qual é a diferença entre a estrutura SQL e o valor recebido?",
    "Onde no código você aplicaria a parametrização?",
    "Que outro controle ajudaria a limitar danos se uma consulta fosse usada indevidamente?",
  ],
);

add(
  2,
  "Logs e investigação de incidentes",
  "Reunir evidências, correlacionar eventos e justificar conclusões.",
  {
    lead: "Logs são registros de eventos produzidos por sistemas. Uma investigação organiza fatos no tempo, conecta eventos relacionados e separa indícios de conclusões comprovadas.",
    terms: [
      ["Evento", "Uma ação observada e registrada."],
      [
        "Identificador",
        "Campo usado para ligar registros, como sessão, conta ou requisição.",
      ],
      ["Linha do tempo", "Ordenação dos eventos por horário."],
      [
        "Contenção",
        "Medidas para limitar a continuidade do impacto, conforme o procedimento aplicável.",
      ],
    ],
    note: "Não conclua comprometimento com um único sinal sem contexto. Registre fatos, procure outras evidências e siga um procedimento de resposta.",
  },
  {
    name: "Conta de um jogo",
    context:
      "Log de login: 09:02 conta lia, sessão S4. Log de API: 09:05 S4, consulta restrita; 09:06 S4, exportação. Log de arquivos: 09:06 S4, jogadores.csv.",
    steps: [
      "Identifique o campo de ligação: sessão S4.",
      "Conecte S4 à conta lia no log de login.",
      "Ordene a consulta restrita e a exportação por horário.",
      "Conecte o evento de exportação ao arquivo jogadores.csv.",
    ],
  },
  "Use logs de autenticação, aplicação e arquivos ao investigar erros e incidentes. Preservação de registros, comunicação, contenção, correção e recuperação seguem o plano da organização.",
  q(
    "Qual campo liga os eventos no exemplo?",
    "sessão",
    "O mesmo valor S4 aparece nos três conjuntos.",
  ),
  {
    scenario:
      "Use o terminal para investigar arquivos de logs na pasta /home/aluno/logs. A equipe confirmou que uma exportação sem autorização aconteceu. Descubra a conta, a sessão e o arquivo.",
    plan: "Decida qual informação procurar em cada log. Comece pelo evento confirmado e rastreie seu identificador.",
    tool: {
      kind: "terminal",
      cwd: "/home/aluno",
      files: {
        "/home/aluno/logs/login.log":
          "10:00 conta=ana sessao=S10 origem=interna\n10:02 conta=bia sessao=S11 origem=externa\n10:04 conta=leo sessao=S12 origem=interna",
        "/home/aluno/logs/api.log":
          "10:01 sessao=S10 acao=consulta OK\n10:03 sessao=S11 acao=exportacao INDEVIDA\n10:05 sessao=S12 acao=consulta OK",
        "/home/aluno/logs/arquivos.log":
          "10:03 sessao=S11 arquivo=clientes.csv\n10:05 sessao=S12 arquivo=produtos.csv",
      },
    },
    questions: [
      q(
        "Conta associada",
        "bia",
        "Conecte a sessão do evento indevido ao login.",
      ),
      q("Sessão associada", "S11", "Procure INDEVIDA em api.log."),
      q(
        "Arquivo exportado",
        "clientes.csv",
        "Procure a mesma sessão em arquivos.log.",
      ),
    ],
    solution:
      "cd logs; grep INDEVIDA api.log mostra sessão S11. grep S11 login.log mostra bia. grep S11 arquivos.log aponta clientes.csv.",
  },
  {
    scenario:
      "Um alerta mostra várias tentativas de login negadas para uma conta, sem login bem-sucedido ou acesso confirmado.",
    question: choice(
      "O alerta sozinho prova que dados foram acessados?",
      "Não",
      ["Sim", "Não"],
      "Uma tentativa negada não demonstra acesso efetivo.",
    ),
    prompt:
      "Que registros você procuraria para investigar se houve comprometimento? Como registraria a diferença entre suspeita e fato confirmado?",
  },
  [
    "Qual identificador conectou suas evidências?",
    "Que informação foi confirmada e o que ainda seria hipótese?",
    "Como você organizaria uma investigação real respeitando o plano da equipe responsável?",
  ],
);

const $ = (id) => document.getElementById(id);
const esc = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const norm = (v) =>
  String(v ?? "")
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ");
const KEY = "autonomia-training-v1";
const RAFA_AVATAR = "__RAFA_AVATAR__";
const MENTOR_LINES = [
  "antes de colocar a mão no código, vamos entender o problema. Leia o conceito e anote o que ainda não consegue explicar.",
  "vou demonstrar um exemplo pequeno de outro contexto. Tente antecipar o próximo passo antes de revelar. Quero conhecer seu raciocínio.",
  "agora me diga onde esse conhecimento entraria no seu trabalho. Uma aplicação concreta ajuda a transformar teoria em habilidade.",
  "esse ticket é seu. Me mostre primeiro seu plano. Depois resolva, teste e registre suas descobertas. Se travar, use as perguntas de ajuda.",
  "a solução precisa funcionar em uma situação nova também. Use o que aprendeu, confira o resultado e explique como verificou.",
  "antes de fechar o ticket, vamos fazer uma retrospectiva. Quero saber como você pensou, o que descobriu e como vai aplicar isso sozinho.",
];
const portrait = (className = "mentor-portrait") =>
  `<img class="${className}" src="${RAFA_AVATAR}" alt="Rafa, tech lead da equipe">`;
function restore() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || "null");
    if (data && data.sessions && typeof data.sessions === "object") return data;
  } catch {}
  return { sessions: {}, last: 0, introSeen: false };
}
let data = restore(),
  current = 0,
  stage = 0,
  view = "lesson",
  toastTimer = null,
  reviewIndex = null;
function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
    if (data.cloudOwner)
      localStorage.setItem(
        KEY + ":user:" + data.cloudOwner,
        JSON.stringify(data),
      );
    if (typeof scheduleCloudSync === "function") scheduleCloudSync();
    return true;
  } catch {
    if (typeof document !== "undefined" && $("toast"))
      showToast("Não foi possível salvar localmente. Exporte um backup.");
    return false;
  }
}
function fresh(l) {
  return {
    maxStage: 0,
    cursor: 0,
    revealed: 1,
    warm: "",
    warmWhy: "",
    warmPassed: false,
    application: "",
    plan: "",
    answers: l.task.questions.map(() => ""),
    practicePassed: false,
    verify: "",
    verifyWhy: "",
    verifyPassed: false,
    reflections: l.reflection.map(() => ""),
    confidence: 0,
    notes: "",
    done: false,
    attempts: { 1: 0, 3: 0, 4: 0 },
    hints: { 1: false, 3: false, 4: false },
    solutions: { 1: false, 3: false, 4: false },
    toolLog: l.task.tool?.initial ? [l.task.tool.initial] : [],
    toolCwd: l.task.tool?.cwd || "",
    toolHistory:
      l.task.tool?.kind === "terminal"
        ? "Terminal de treino · console local\nDigite help para ver os comandos.\n"
        : "",
    reviewAt: null,
  };
}
function session(i = current) {
  return data.sessions[i] || (data.sessions[i] = fresh(L[i]));
}
function completed() {
  return L.filter((_, i) => data.sessions[i]?.done).length;
}
function devLevel() {
  return 1 + Math.floor(completed() / 3);
}
function devAlias() {
  return data.devName?.trim() || "Você";
}
function firstTrack(t) {
  return trackTickets(t).find(i => !data.sessions[i]?.done && unlocked(i)) ?? trackTickets(t)[0] ?? 0;
}
function showToast(message) {
  clearTimeout(toastTimer);
  $("toast").textContent = message;
  $("toast").hidden = false;
  toastTimer = setTimeout(() => ($("toast").hidden = true), 2300);
}
function refreshNav() {
  const num = completed(),
    level = devLevel(),
    recommended = recommendedTicket();
  $("score").textContent = String(num * 100);
  $("devNameHud").textContent = devAlias();
  $("devLevel").textContent = "Nível " + level;
  $("sidebar").innerHTML =
    `<div class="side-head"><div class="dev-rank"><span class="dev-icon">DEV</span><div><b>${esc(devAlias())}</b><div class="mentor-role">Dev da Oficina</div></div></div><div class="label">Nível ${level} · EXP de treino</div><strong>${num * 100} XP</strong><div class="progress"><i style="width:${(100 * num) / L.length}%"></i></div><div class="rank-line">${num}/${L.length} tickets concluídos · Jornada de autonomia</div></div>${recommended >= 0 ? `<div class="study-route"><div class="label">SEQUÊNCIA RECOMENDADA</div><button class="study-next" data-lesson="${recommended}"><span>Próximo passo · ${ticketNumber(recommended)}/${L.length}</span><strong>${esc(L[recommended].title)} ›</strong></button><small>Fundamentos → lógica → Java → SQL → ciber.</small></div>` : '<div class="study-route">Trilha completa!</div>'}${STUDY_TRACK_ORDER.map(
      (t) => {
        const track = TRACKS[t];
        const units = trackTickets(t).map(i => ({ l: L[i], i }));
        return `<div class="track-title"><span>SPRINT ${sprintNumber(t)} · ${esc(track.name)}</span><span>${units.filter((x) => data.sessions[x.i]?.done).length}/${units.length}</span></div>${units.map(({ l, i }) => `<button class="lesson-link ${view === "lesson" && i === current ? "active" : ""} ${data.sessions[i]?.done ? "complete" : ""}" data-lesson="${i}" ${unlocked(i) ? "" : "disabled"}><span class="num">${ticketNumber(i)}</span><span>${esc(l.title)}</span><span class="status">${data.sessions[i]?.done ? "✓" : unlocked(i) ? "›" : "·"}</span></button>`).join("")}`;
      },
    ).join(
      "",
    )}<div class="side-caption">Siga a numeração de 01 a 68. As cinco trilhas podem ser estudadas em paralelo; cada uma tem pré-requisitos próprios.</div>`;
}
function openLesson(i, requested = null) {
  if (!unlocked(i)) return;
  current = i;
  const s = session(i);
  stage =
    requested === null
      ? Math.min(s.cursor, s.maxStage)
      : Math.min(requested, s.maxStage);
  s.cursor = stage;
  data.last = i;
  view = "lesson";
  persist();
  $("sidebar").classList.remove("open");
  closeModal();
  refreshNav();
  renderLesson();
  window.scrollTo(0, 0);
}
function openModal(content) {
  $("modal").innerHTML = content;
  $("overlay").hidden = false;
}
function closeModal() {
  $("overlay").hidden = true;
}
function welcome() {
  openModal(
    `<div class="label">ONBOARDING · OFICINA 404</div><h2 id="modalTitle">Bem-vindo ao time, dev.</h2><div class="intro-mentor">${portrait()}<div><div class="mentor-role">RAFA · TECH LEAD</div><p>Eu vou acompanhar sua jornada. A ideia é você ganhar confiança para entender requisitos, testar hipóteses, construir soluções e aprender tecnologias por conta própria.</p></div></div><div class="dev-name-field"><label for="devAliasInput">Como você quer ser chamado na equipe? (opcional)</label><input id="devAliasInput" maxlength="30" placeholder="Seu apelido" value="${esc(data.devName || "")}"></div><div class="welcome-stages">${["Entender a ideia", "Acompanhar um exemplo e prever", "Identificar onde aplicar", "Resolver um ticket com seu plano", "Testar outra situação", "Fazer a retrospectiva"].map((v, i) => `<div><b>${i + 1}</b>${v}</div>`).join("")}</div><p class="stage-note">Cada ticket tem uma bancada própria, testes e reflexão. A avaliação rigorosa das respostas abertas acontece por parecer JSON do ChatGPT, importado na Oficina. Fechar um ticket aprovado rende 100 XP de treino.</p><div class="welcome-choice"><button class="primary" id="beginBtn">${completed() ? "Seguir sequência recomendada" : "Começar trilha recomendada"}</button><button class="secondary" id="logicTrack">Lógica</button><button class="secondary" id="javaTrack">Java</button><button class="secondary" id="sqlTrack">SQL</button><button class="secondary" id="cyberTrack">Ciber do zero</button></div><div class="actions"><button class="small ghost" id="closeWelcome">Voltar à Oficina</button></div>`,
  );
  const saveProfile = () => {
    data.devName = $("devAliasInput").value.trim();
    data.introSeen = true;
    data.teamIntroSeen = true;
    persist();
  };
  const begin = (i) => {
    saveProfile();
    openLesson(i);
  };
  $("beginBtn").onclick = () => begin(recommendedTicket() >= 0 ? recommendedTicket() : (unlocked(data.last) ? data.last : 0));
  $("javaTrack").onclick = () => begin(firstTrack(1));
  $("cyberTrack").onclick = () => begin(firstTrack(2));
  $("logicTrack").onclick = () => begin(firstTrack(3));
  $("sqlTrack").onclick = () => begin(firstTrack(4));
  $("closeWelcome").onclick = () => {
    saveProfile();
    closeModal();
    refreshNav();
  };
}
function goStage(n) {
  const s = session();
  if (n < 0 || n > 5 || n > s.maxStage) return;
  stage = n;
  s.cursor = n;
  persist();
  renderLesson();
  window.scrollTo(0, 0);
}
function unlockAndGo(n) {
  const s = session();
  s.maxStage = Math.max(s.maxStage, n);
  persist();
  goStage(n);
}
function renderLesson() {
  const l = L[current],
    s = session(),
    track = TRACKS[l.track],
    message =
      s.done && stage === 5
        ? "Ticket fechado! Você registrou a sua maneira de resolver e já pode ir para o próximo. Também pode voltar e revisar quando precisar."
        : MENTOR_LINES[stage];
  $("main").innerHTML =
    `<div class="lesson-header"><div><div class="label">SPRINT ${sprintNumber(l.track)} · ${esc(track.name)} · TICKET ${ticketNumber(current)}</div><h1>${esc(l.title)}</h1><p>${esc(l.goal)}</p></div><div class="badge">${s.done ? "✓ TICKET FECHADO" : "ETAPA " + (stage + 1) + " / 6"}</div></div><nav class="stage-strip" aria-label="Etapas do ticket">${STAGES.map((name, i) => `<button class="stage-btn ${stage === i ? "current" : ""} ${i < stage || s.done ? "past" : ""}" data-stage="${i}" ${i > s.maxStage ? "disabled" : ""}><span class="stage-num">${i < stage || s.done ? "✓" : i + 1}</span><span>${name}</span></button>`).join("")}</nav><div class="columns"><section class="card lesson-card"><div class="card-head"><div><div class="ticket-kicker">Ticket #${ticketNumber(current)} <span class="ticket-ref">ID ${makeTicketId(current)}</span> · Atribuído a você</div><h2>Etapa ${stage + 1} de 6 · ${STAGES[stage]}</h2></div><span class="label">${["Conceito", "Compreensão", "Aplicação", "Desafio", "Transferência", "Retrospectiva"][stage]}</span></div><div class="card-content content" id="stageContent"></div></section><aside class="workspace-stack"><section class="card lead-card"><div class="mentor-head">${portrait()}<div><div class="mentor-role">TECH LEAD</div><div class="mentor-name">Rafa</div><div class="mentor-status"><i></i> Na sua squad</div></div></div><div class="mentor-speech"><strong>${esc(devAlias() === "Você" ? "Dev" : devAlias())},</strong> ${esc(message)}<span class="tiny">ORIENTAÇÃO · ETAPA ${stage + 1}</span></div></section><section class="card workspace-card"><div class="card-head"><h2>Meu caderno de dev</h2><span class="label">Salvo localmente</span></div><div class="card-content notepad"><label for="notes" class="stage-note">Anote dúvidas, fatos, cálculos e descobertas do ticket.</label><textarea id="notes" placeholder="O que sei? O que falta descobrir? O que testei?..."></textarea><div class="meta">As anotações ficam disponíveis em Caderno.</div><div class="aside-checklist"><div class="label">Checklist do ticket</div><ul><li class="${s.warmPassed ? "done" : ""}">Entendi o exemplo e fiz uma previsão.</li><li class="${s.plan.trim() ? "done" : ""}">Planejei uma forma de resolver.</li><li class="${s.practicePassed ? "done" : ""}">Confirmei a solução inicial.</li><li class="${s.verifyPassed ? "done" : ""}">Usei o conceito em outra situação.</li><li class="${s.done ? "done" : ""}">Fiz minha retrospectiva.</li></ul></div></div></section></aside></div>`;
  $("notes").value = s.notes;
  $("notes").oninput = () => {
    s.notes = $("notes").value;
    persist();
  };
  document
    .querySelectorAll("[data-stage]")
    .forEach((b) => (b.onclick = () => goStage(Number(b.dataset.stage))));
  renderStage();
}
function navBar(nextText = "Avançar →", disabled = false) {
  return `<div class="next-bar"><button id="backStage" class="secondary" ${stage === 0 ? "disabled" : ""}>← Voltar</button><button id="forwardStage" class="primary" ${disabled ? "disabled" : ""}>${esc(nextText)}</button></div>`;
}
function bindNav(action) {
  $("backStage").onclick = () => goStage(stage - 1);
  $("forwardStage").onclick = action;
}
function codeView(code) {
  return code ? `<pre class="code">${esc(code)}</pre>` : "";
}
function questionView(question, value, id) {
  const type = question.type;
  return `<div class="question-row"><label for="${id}">${esc(question.prompt)}</label>${type === "select" ? `<select id="${id}"><option value="">Escolha uma resposta...</option>${question.options.map((x) => `<option value="${esc(x)}" ${value === x ? "selected" : ""}>${esc(x)}</option>`).join("")}</select>` : type === "expression" ? `<input id="${id}" class="code-input" value="${esc(value)}" placeholder="Expressão Java" autocomplete="off" autocapitalize="none" spellcheck="false"><span class="help">Você pode testar expressões equivalentes. A correção verifica a regra com exemplos.</span>` : `<input id="${id}" ${type === "number" ? 'inputmode="decimal"' : ""} value="${esc(value)}" placeholder="Escreva sua resposta" autocomplete="off" spellcheck="false">`}</div>`;
}
function textArea(
  id,
  label,
  value,
  placeholder = "Escreva com suas palavras...",
) {
  return `<div class="question-row"><label for="${id}">${esc(label)}</label><textarea id="${id}" placeholder="${esc(placeholder)}">${esc(value)}</textarea></div>`;
}
function bindValue(id, setter) {
  const input = $(id);
  input.oninput = () => {
    setter(input.value);
    persist();
  };
  input.onchange = input.oninput;
}
function feedback(message, type = "") {
  const f = $("feedback");
  if (!f) return;
  f.className = "feedback " + type;
  f.innerHTML =
    `<div class="review-signature">${portrait("review-avatar")} RAFA · REVIEW DO TICKET</div>` +
    (typeof message === "string"
      ? esc(message)
      : message.map((v) => `<div>${esc(v)}</div>`).join(""));
}
function grade(q, value) {
  if (!String(value ?? "").trim())
    return { ok: false, message: "Preencha a resposta." };
  if (q.type === "expression") {
    try {
      const ast = parseLogic(value);
      for (const test of q.tests) {
        const output = evalLogic(ast, test.v);
        if (typeof output !== "boolean" || output !== test.expected)
          return {
            ok: false,
            message: `Teste com ${Object.entries(test.v)
              .map(([k, v]) => `${k}=${v}`)
              .join(
                ", ",
              )}: esperado ${test.expected}, recebido ${String(output)}.`,
          };
      }
      return { ok: true };
    } catch (e) {
      return { ok: false, message: "Expressão inválida: " + e.message };
    }
  }
  if (q.type === "number") {
    const number = Number(String(value).replace(",", "."));
    return { ok: Number.isFinite(number) && number === Number(q.answer) };
  }
  const variants = Array.isArray(q.answer) ? q.answer : [q.answer];
  return {
    ok: variants.some(
      (a) =>
        norm(value) === norm(a) ||
        norm(value).replace(/[-\s]/g, "") === norm(a).replace(/[-\s]/g, ""),
    ),
  };
}
function isThought(v) {
  return String(v || "").trim().length >= 4;
}
function assistanceMarkup(kind) {
  const s = session(),
    l = L[current],
    qs =
      kind === 1
        ? [l.warm]
        : kind === 3
          ? l.task.questions
          : [l.verify.question];
  let solution =
    kind === 3
      ? l.task.solution
      : kind === 1
        ? `Resposta: ${qs[0].answer}. ${qs[0].hint || ""}`
        : `Resposta possível: ${qs[0].answer}. ${qs[0].hint || ""}`;
  return `<details class="stage-note" style="margin:13px 0 4px"><summary style="cursor:pointer;font-weight:700;color:#247166">Travei. Como posso avançar sozinho?</summary><ol style="padding-left:20px;line-height:1.65"><li>Escreva exatamente qual parte ainda não entendeu.</li><li>Localize a informação do enunciado ou do exemplo que pode ajudá-lo.</li><li>Reduza o problema a uma entrada ou situação pequena.</li><li>Faça uma previsão, teste e anote o que acontece.</li></ol></details><div class="actions"><button class="small secondary" id="hintBtn">${s.hints[kind] ? "Pista consultada" : "Pedir pista"}</button>${s.attempts[kind] >= 2 ? `<button class="small secondary" id="solutionBtn">Comparar explicação</button>` : ""}</div><div class="reveal" id="hintView" ${s.hints[kind] ? "" : "hidden"}>${qs.map((q, i) => `<div><b>${qs.length > 1 ? "Questão " + (i + 1) : "Pista"}</b> · ${esc(q.hint || "Releia o requisito e observe as entradas e condições.")}</div>`).join("")}</div><div class="reveal" id="solutionView" ${s.solutions[kind] ? "" : "hidden"}><b>Compare com seu raciocínio.</b><br>${esc(solution)}<br><br>Volte à sua resposta e reescreva a conclusão com suas próprias palavras.</div>`;
}
function bindAssistance(kind) {
  const s = session();
  $("hintBtn").onclick = () => {
    s.hints[kind] = true;
    persist();
    $("hintView").hidden = false;
    $("hintBtn").textContent = "Pista consultada";
  };
  if ($("solutionBtn"))
    $("solutionBtn").onclick = () => {
      s.solutions[kind] = true;
      persist();
      $("solutionView").hidden = false;
    };
}
function renderStage() {
  const l = L[current],
    s = session(),
    root = $("stageContent");
  if (stage === 0) {
    root.innerHTML = `<div class="label">Entenda a ideia</div><h2>${esc(l.title)}</h2><p class="lead">${esc(l.concept.lead)}</p><div class="definition-list">${l.concept.terms.map(([name, desc]) => `<div class="definition"><b>${esc(name)}</b><div>${esc(desc)}</div></div>`).join("")}</div><div class="info"><strong>Leve para o treino</strong>${esc(l.concept.note)}</div>${l.track === 2 ? '<details class="source-list"><summary class="stage-note">Referências da trilha de cibersegurança</summary><a href="https://www.nist.gov/itl/smallbusinesscyber/training/glossary" target="_blank" rel="noopener">NIST — Glossário</a><br><a href="https://www.cisa.gov/secure-our-world" target="_blank" rel="noopener">CISA — Segurança digital</a><br><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview" target="_blank" rel="noopener">MDN — HTTP</a><br><a href="https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html" target="_blank" rel="noopener">OWASP — Autorização</a><br><a href="https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html" target="_blank" rel="noopener">OWASP — Consultas parametrizadas</a></details>' : ""}${navBar("Ver exemplo →")}`;
    bindNav(() => unlockAndGo(1));
    return;
  }
  if (stage === 1) {
    const ex = l.example;
    root.innerHTML = `<div class="label">Exemplo trabalhado</div><h2>${esc(ex.name)}</h2><p>${esc(ex.context)}</p>${codeView(ex.code)}<div class="steps">${ex.steps.map((step, i) => `<div class="worked-step ${i >= s.revealed ? "hidden-step" : ""}"><span class="step-number">${i + 1}</span><div class="step-body">${i < s.revealed ? esc(step) : "Pense no próximo passo antes de revelar."}</div></div>`).join("")}</div>${s.revealed < ex.steps.length ? '<button id="revealStep" class="small secondary">Revelar próximo passo ↓</button>' : ""}<div class="question-block"><h3>Confira se entendeu</h3>${questionView(l.warm, s.warm, "warm")}${textArea("warmWhy", "Como você chegou a essa resposta?", s.warmWhy, "Explique a ideia em uma frase.")}<button class="primary" id="checkWarm">Conferir previsão</button>${assistanceMarkup(1)}<div class="feedback" id="feedback">${s.warmPassed ? "Compreensão confirmada. Você pode avançar." : ""}</div></div>${navBar("Entender onde usar →", !s.warmPassed)}`;
    if ($("revealStep"))
      $("revealStep").onclick = () => {
        s.revealed++;
        persist();
        renderStage();
      };
    bindValue("warm", (v) => {
      s.warm = v;
      s.warmPassed = false;
      $("forwardStage").disabled = true;
    });
    bindValue("warmWhy", (v) => {
      s.warmWhy = v;
      s.warmPassed = false;
      $("forwardStage").disabled = true;
    });
    bindAssistance(1);
    $("checkWarm").onclick = () => {
      if (!isThought(s.warmWhy)) {
        feedback("Registre como pensou antes de conferir a previsão.", "bad");
        return;
      }
      const result = grade(l.warm, s.warm);
      s.attempts[1]++;
      s.warmPassed = result.ok;
      persist();
      renderStage();
      feedback(
        result.ok
          ? "Resposta correta. Sua explicação ficou registrada no caderno da sessão."
          : result.message ||
              "A resposta ainda não confere. Revise o exemplo e tente novamente.",
        result.ok ? "good" : "bad",
      );
    };
    bindNav(() => unlockAndGo(2));
    return;
  }
  if (stage === 2) {
    root.innerHTML = `<div class="label">Transferir para o dia a dia</div><h2>Onde colocar esse conhecimento?</h2><p class="lead">${esc(l.where)}</p><div class="question-block"><h3>Conecte com algo que você já conhece</h3><p>Antes de continuar, descreva uma situação em que esse conceito ajudaria você. Pode ser em uma automação, uma API, um jogo ou uma investigação.</p>${textArea("application", "Onde você aplicaria isso?", s.application)}<div class="feedback" id="feedback"></div></div>${navBar("Ir para minha vez →")}`;
    bindValue("application", (v) => (s.application = v));
    bindNav(() => {
      if (!isThought(s.application)) {
        feedback("Registre uma situação de aplicação antes de avançar.", "bad");
        return;
      }
      unlockAndGo(3);
    });
    return;
  }
  if (stage === 3) {
    const task = l.task;
    root.innerHTML = `<div class="label">Resolver com autonomia</div><h2>Sua vez</h2><div class="case-box"><h3>O problema</h3><p>${esc(task.scenario)}</p>${codeView(task.code)}${task.workspace ? '<div class="actions"><button class="small secondary" id="jumpDesk">Abrir bancada de prática ↓</button></div>' : ""}</div><div class="question-block"><h3>1. Planeje antes de resolver</h3><p>${esc(task.plan)}</p>${textArea("plan", "Meu plano de resolução", s.plan, "O que sei, o que preciso descobrir, quais etapas seguirei...")}</div>${renderWorkspace(l, s)}${toolView(task.tool, s)}<div class="question-block"><h3>2. Execute e registre sua solução</h3>${task.questions.map((q, i) => questionView(q, s.answers[i], `answer${i}`)).join("")}<div class="actions"><button class="primary" id="checkPractice">Conferir minha solução</button></div>${assistanceMarkup(3)}<div class="feedback" id="feedback">${s.practicePassed ? "Solução confirmada. Você pode testar em outro contexto." : ""}</div></div>${navBar("Testar em outro contexto →", !s.practicePassed)}`;
    bindValue("plan", (v) => {
      s.plan = v;
    });
    task.questions.forEach((q, i) =>
      bindValue(`answer${i}`, (v) => {
        s.answers[i] = v;
        s.practicePassed = false;
        $("forwardStage").disabled = true;
      }),
    );
    bindTools(task.tool, s);
    bindWorkspace(l, s);
    if ($("jumpDesk"))
      $("jumpDesk").onclick = () => {
        $("labdesk").scrollIntoView({ behavior: "smooth", block: "start" });
      };
    bindAssistance(3);
    $("checkPractice").onclick = () => {
      if (!isThought(s.plan)) {
        feedback("Escreva seu plano antes de conferir a solução.", "bad");
        return;
      }
      if (task.workspace && !s.workspace?.passed) {
        s.attempts[3]++;
        persist();
        renderStage();
        feedback(
          "Resolva e valide a bancada de prática antes de enviar as respostas.",
          "bad",
        );
        return;
      }
      const results = task.questions.map((q, i) => grade(q, s.answers[i]));
      s.attempts[3]++;
      s.practicePassed = results.every((r) => r.ok);
      persist();
      renderStage();
      if (s.practicePassed)
        feedback(
          "Todas as respostas objetivas conferem. Sua estratégia foi registrada. Avance para verificar em outro contexto.",
          "good",
        );
      else {
        const lines = results.map(
          (r, i) =>
            `Questão ${i + 1}: ${r.ok ? "correta" : r.message || "ainda não confere"}.`,
        );
        feedback(lines, "bad");
      }
    };
    bindNav(() => unlockAndGo(4));
    return;
  }
  if (stage === 4) {
    const verify = l.verify;
    root.innerHTML = `<div class="label">Transferência de aprendizagem</div><h2>Você consegue usar isso em outra situação?</h2><p>Use a mesma ideia em um problema diferente. Tente fazer uma previsão antes de consultar as pistas.</p><div class="case-box"><h3>Novo cenário</h3><p>${esc(verify.scenario)}</p></div><div class="question-block">${questionView(verify.question, s.verify, "verify")}${textArea("verifyWhy", verify.prompt, s.verifyWhy)}<button class="primary" id="checkVerify">Conferir verificação</button>${assistanceMarkup(4)}<div class="feedback" id="feedback">${s.verifyPassed ? "Verificação confirmada." : ""}</div></div>${navBar("Registrar o aprendizado →", !s.verifyPassed)}`;
    bindValue("verify", (v) => {
      s.verify = v;
      s.verifyPassed = false;
      $("forwardStage").disabled = true;
    });
    bindValue("verifyWhy", (v) => {
      s.verifyWhy = v;
      s.verifyPassed = false;
      $("forwardStage").disabled = true;
    });
    bindAssistance(4);
    $("checkVerify").onclick = () => {
      if (!isThought(s.verifyWhy)) {
        feedback("Explique seu raciocínio ou como faria a verificação.", "bad");
        return;
      }
      const result = grade(verify.question, s.verify);
      s.attempts[4]++;
      s.verifyPassed = result.ok;
      persist();
      renderStage();
      feedback(
        result.ok
          ? "A resposta objetiva está correta. Você aplicou o conceito em um novo cenário."
          : result.message ||
              "Ainda não confere. Revise o requisito e sua hipótese.",
        result.ok ? "good" : "bad",
      );
    };
    bindNav(() => unlockAndGo(5));
    return;
  }
  renderReviewStage(l, s, root);
}
function advanceLesson() {
  const next = nextFor(current);
  if (next >= 0) openLesson(next, 0);
  else showJournal();
}
function parseLogic(source) {
  const pattern = /\s*(\|\||&&|>=|<=|==|!=|[!()<>]|-?\d+|[A-Za-z_]\w*)/y;
  let tokens = [],
    pos = 0;
  while (pos < source.length) {
    if (source.slice(pos).trim() === "") break;
    pattern.lastIndex = pos;
    const match = pattern.exec(source);
    if (!match) throw Error("Há um símbolo não reconhecido.");
    tokens.push(match[1]);
    pos = pattern.lastIndex;
  }
  let i = 0;
  const peek = () => tokens[i];
  function primary() {
    const t = tokens[i++];
    if (t === "(") {
      const node = or();
      if (tokens[i++] !== ")") throw Error("feche o parêntese.");
      return node;
    }
    if (t === "true" || t === "false")
      return { op: "value", value: t === "true" };
    if (/^-?\d+$/.test(t || "")) return { op: "value", value: Number(t) };
    if (/^[A-Za-z_]\w*$/.test(t || "")) return { op: "var", name: t };
    throw Error("esperava uma variável ou valor.");
  }
  function unary() {
    return peek() === "!" ? (i++, { op: "!", right: unary() }) : primary();
  }
  function compare() {
    let n = unary();
    if ([">=", "<=", ">", "<", "==", "!="].includes(peek())) {
      const op = tokens[i++];
      n = { op, left: n, right: unary() };
    }
    return n;
  }
  function and() {
    let n = compare();
    while (peek() === "&&") {
      i++;
      n = { op: "&&", left: n, right: compare() };
    }
    return n;
  }
  function or() {
    let n = and();
    while (peek() === "||") {
      i++;
      n = { op: "||", left: n, right: and() };
    }
    return n;
  }
  const result = or();
  if (i !== tokens.length)
    throw Error("revise o operador próximo de " + peek() + ".");
  return result;
}
function evalLogic(node, values) {
  if (node.op === "value") return node.value;
  if (node.op === "var") {
    if (!Object.prototype.hasOwnProperty.call(values, node.name))
      throw Error("variável desconhecida: " + node.name);
    return values[node.name];
  }
  if (node.op === "!") {
    const b = evalLogic(node.right, values);
    if (typeof b !== "boolean") throw Error("! exige uma condição booleana.");
    return !b;
  }
  const a = evalLogic(node.left, values),
    b = evalLogic(node.right, values);
  if (node.op === "&&" || node.op === "||") {
    if (typeof a !== "boolean" || typeof b !== "boolean")
      throw Error("operadores lógicos exigem condições booleanas.");
    return node.op === "&&" ? a && b : a || b;
  }
  if (node.op === "==") return a === b;
  if (node.op === "!=") return a !== b;
  if (typeof a !== "number" || typeof b !== "number")
    throw Error("comparações de ordem exigem números.");
  return { ">=": a >= b, "<=": a <= b, ">": a > b, "<": a < b }[node.op];
}
function toolView(tool, s) {
  if (!tool) return "";
  if (tool.kind === "terminal")
    return `<div class="lab"><div class="label">Seu ambiente de prática</div><div class="terminal"><div class="terminal-header">CONSOLE DE TREINO</div><div class="lab-log" id="toolOutput">${esc(s.toolHistory)}</div><div class="terminal-input"><span>$</span><input id="toolInput" placeholder="help" autocomplete="off" autocapitalize="none" spellcheck="false"><button id="toolRun">Executar</button></div></div><div class="stage-note">O terminal opera somente com os arquivos desta simulação.</div></div>`;
  const label =
    tool.kind === "machine"
      ? "Entrada X"
      : tool.kind === "sum"
        ? "Inteiros separados por vírgula"
        : tool.label;
  return `<div class="lab"><div class="label">Seu ambiente de prática</div><div class="lab-controls"><label>${esc(label)}<input id="toolInput" ${tool.kind === "sum" ? 'type="text" placeholder="Ex.: 2, 4, 6"' : 'type="number" placeholder="Digite um valor"'}></label><button id="toolRun" class="secondary">Executar teste</button></div><div class="lab-log" id="toolOutput">${esc(s.toolLog.join("\n") || "Escolha uma entrada e observe o resultado.")}</div><div id="toolMsg" class="stage-note">Compare o resultado real com sua previsão antes de escolher outro teste.</div></div>`;
}
function pathFrom(cwd, raw) {
  const parts = (raw.startsWith("/") ? raw : cwd + "/" + raw).split("/"),
    out = [];
  for (const p of parts) {
    if (!p || p === ".") continue;
    if (p === "..") out.pop();
    else out.push(p);
  }
  return "/" + out.join("/");
}
function dirExists(files, p) {
  return p === "/" || Object.keys(files).some((n) => n.startsWith(p + "/"));
}
function terminalRun(tool, s, text) {
  const parts = (text.match(/"[^"]*"|'[^']*'|\S+/g) || []).map((v) =>
    v.replace(/^(['"])([\s\S]*)\1$/, "$2"),
  );
  const [cmd, ...args] = parts,
    files = tool.files;
  if (cmd === "help")
    return "pwd · ls [pasta] · cd [pasta] · cat arquivo\ngrep termo arquivo · clear";
  if (cmd === "pwd") return s.toolCwd;
  if (cmd === "ls") {
    const p = pathFrom(s.toolCwd, args[0] || ".");
    if (!dirExists(files, p)) return "Pasta inexistente.";
    const prefix = p === "/" ? "/" : p + "/";
    return (
      [
        ...new Set(
          Object.keys(files)
            .filter((f) => f.startsWith(prefix))
            .map((f) => {
              const tail = f.slice(prefix.length);
              return tail.split("/")[0] + (tail.includes("/") ? "/" : "");
            }),
        ),
      ]
        .sort()
        .join("  ") || "(vazio)"
    );
  }
  if (cmd === "cd") {
    const p = pathFrom(s.toolCwd, args[0] || tool.cwd);
    if (!dirExists(files, p)) return "Pasta inexistente.";
    s.toolCwd = p;
    return "";
  }
  if (cmd === "cat") {
    const p = pathFrom(s.toolCwd, args[0] || "");
    return Object.prototype.hasOwnProperty.call(files, p)
      ? files[p]
      : "Arquivo inexistente. Use ls para investigar.";
  }
  if (cmd === "grep") {
    if (args.length < 2) return "Uso: grep termo arquivo";
    const p = pathFrom(s.toolCwd, args[1]);
    return Object.prototype.hasOwnProperty.call(files, p)
      ? files[p]
          .split("\n")
          .filter((line) => line.includes(args[0]))
          .join("\n") || "(nenhuma linha)"
      : "Arquivo inexistente.";
  }
  return "Comando desconhecido. Digite help.";
}
function bindTools(tool, s) {
  if (!tool) return;
  const run = () => {
    const raw = $("toolInput").value.trim(),
      output = $("toolOutput");
    if (tool.kind === "terminal") {
      if (!raw) return;
      const before = s.toolCwd;
      if (raw === "clear") s.toolHistory = "";
      else {
        const result = terminalRun(tool, s, raw);
        s.toolHistory += `${before}$ ${raw}\n${result ? result + "\n" : ""}`;
      }
      output.textContent = s.toolHistory;
      $("toolInput").value = "";
      $("toolInput").focus();
    } else {
      const msg = $("toolMsg");
      try {
        let log;
        if (tool.kind === "machine") {
          const x = Number(raw);
          if (!raw || !Number.isInteger(x) || Math.abs(x) > 100)
            throw Error("Use um inteiro entre -100 e 100.");
          if (tool.reserved.includes(x))
            throw Error(
              "Essa entrada está reservada para sua previsão. Escolha outra.",
            );
          log = `X=${x} → ${tool.fn(x)}`;
        } else if (tool.kind === "compare") {
          const n = Number(raw);
          if (!raw || !Number.isInteger(n)) throw Error("Digite um inteiro.");
          const expected = tool.expected(n),
            actual = tool.actual(n);
          log = `${n} | esperado=${expected} | real=${actual} | ${actual === expected ? "OK" : "DIVERGE"}`;
        } else {
          const values =
            raw === ""
              ? []
              : raw.split(",").map((v) => {
                  if (v.trim() === "" || !Number.isInteger(Number(v)))
                    throw Error("Separe inteiros por vírgula.");
                  return Number(v);
                });
          const expected = values.reduce((a, b) => a + b, 0),
            actual = values.slice(0, -1).reduce((a, b) => a + b, 0);
          log = `[${values.join(", ")}] → esperado=${expected}; real=${actual} ${expected === actual ? "OK" : "DIVERGE"}`;
        }
        s.toolLog.push(log);
        output.textContent = s.toolLog.join("\n");
        msg.textContent =
          "Teste registrado. O que essa observação permite concluir?";
      } catch (e) {
        msg.textContent = e.message;
        return;
      }
    }
    output.scrollTop = output.scrollHeight;
    persist();
  };
  $("toolRun").onclick = run;
  $("toolInput").onkeydown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      run();
    }
  };
  $("toolOutput").scrollTop = $("toolOutput").scrollHeight;
}

function showJournal() {
  closeModal();
  renderJournal();
  window.scrollTo(0, 0);
}
const RECALL_DAYS = [1, 3, 7, 14, 30];
function recallFocus(s) {
  const scores = Array.isArray(s.review?.criteria) ? [...s.review.criteria] : [];
  scores.sort((a,b) => a.score-b.score);
  const weakest = scores[0];
  return {
    label: weakest ? REVIEW_CRITERIA.find(x=>x.id===weakest.id)?.label || "Consolidar" : "Consolidar",
    score: weakest?.score,
    feedback: weakest?.feedback || "",
    practice: s.review?.nextStudy || ""
  };
}
function recallQuestion(l,s) {
  const last = s.lastReview?.kind;
  const focus = recallFocus(s).label;
  const kind = last === "example" ? "transfer" : last === "transfer" ? "example" : focus === "Compreens\u00e3o" ? "example" : "transfer";
  return kind === "example"
    ? {kind, question:l.warm, context:l.example.context, code:l.example.code}
    : {kind, question:l.verify.question, context:l.verify.scenario, code:null};
}
function recallSchedule(previous,correct,independent,now=Date.now()) {
  const old = Number.isInteger(previous?.level) ? Math.max(0,Math.min(RECALL_DAYS.length-1,previous.level)) : -1;
  const level = correct && independent ? Math.min(RECALL_DAYS.length-1,old+1) : -1;
  const days = level < 0 ? 1 : RECALL_DAYS[level];
  return {level,days,reviewAt:new Date(now+days*86400000).toISOString()};
}
function recallDue(s,now=Date.now()) {
  const when=Date.parse(s.reviewAt||s.completedAt||"");
  return !Number.isFinite(when)||when<=now;
}
function recallDate(s) {
  const d=new Date(s.reviewAt||s.completedAt||Date.now());
  return Number.isFinite(d.getTime())?d.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"}):"Hoje";
}
function recallDailyCount(now=new Date()) {
  const today=now.toLocaleDateString("pt-BR");
  return Object.values(data.sessions).reduce((n,s)=>n+(Array.isArray(s.recallHistory)?s.recallHistory.filter(x=>x?.at&&new Date(x.at).toLocaleDateString("pt-BR")===today).length:0),0);
}
function showReview() {
  view = "review";
  refreshNav();
  const entries=STUDY_TICKETS.map(i=>({l:L[i],i,s:data.sessions[i]}));
  const done=entries.filter(e=>e.s?.done).sort((a,b)=>(Date.parse(a.s.reviewAt)||0)-(Date.parse(b.s.reviewAt)||0));
  const due=done.filter(e=>recallDue(e.s));
  const pending=entries.filter(e=>!e.s?.done&&e.s?.review?.status==="needs_revision");
  const cards=(rows)=>rows.map(({l,i,s})=>{
    const f=recallFocus(s);
    const tag=recallDue(s)?"Para hoje":"Em "+recallDate(s);
    return '<div class="review-row recall-row"><div><b>'+esc(ticketNumber(i)+" · "+l.title)+'</b><small>'+esc(tag+" · Foco: "+f.label+(Number.isInteger(f.score)?" ("+f.score+"/100)":""))+'</small>'+(f.practice?'<p class="recall-focus">'+esc(f.practice)+'</p>':'')+'</div><button class="small primary" data-review="'+i+'">Revisar</button></div>';
  }).join("");
  $("main").innerHTML='<div class="view-head"><div><div class="label">Mem\u00f3ria e pr\u00e1tica</div><h1>Revis\u00e3o ativa</h1><p class="muted">O Rafa usa o parecer JSON para indicar o ponto mais fraco e o pr\u00f3ximo estudo. Recupere o conceito sem consulta e aplique a recomenda\u00e7\u00e3o.</p></div></div>'+
    '<div class="recall-summary"><div><b>'+due.length+'</b><span>Para revisar hoje</span></div><div><b>'+recallDailyCount()+'</b><span>Pr\u00e1ticas hoje</span></div><div><b>'+pending.length+'</b><span>Pareceres a corrigir</span></div></div>'+
    (pending.length?'<h3>Corre\u00e7\u00f5es solicitadas pelo Rafa</h3><div class="review-list">'+pending.map(({l,i,s})=>'<div class="review-row recall-row"><div><b>'+esc(ticketNumber(i)+" · "+l.title)+'</b><small>Ticket ainda n\u00e3o aprovado</small><ul>'+s.review.revisionTasks.map(t=>'<li>'+esc(t)+'</li>').join("")+'</ul></div><button class="small secondary" data-revise-ticket="'+i+'">Corrigir ticket</button></div>').join("")+'</div>':'')+
    '<h3>Revis\u00f5es para hoje</h3><div class="review-list">'+(due.length?cards(due):'<div class="card card-content">'+(done.length?'Nenhuma revis\u00e3o atrasada. Continue seu pr\u00f3ximo ticket.':'Conclua um ticket com parecer aprovado; o Rafa montar\u00e1 a revis\u00e3o a partir dele.')+'</div>')+'</div>'+
    (done.length>due.length?'<h3>Pr\u00f3ximas revis\u00f5es</h3><div class="review-list">'+cards(done.filter(e=>!recallDue(e.s)))+'</div>':'')+
    '<div class="actions"><button class="secondary" id="returnLesson">Voltar ao treino</button></div>';
  document.querySelectorAll("[data-review]").forEach(b=>b.onclick=()=>openReview(Number(b.dataset.review)));
  document.querySelectorAll("[data-revise-ticket]").forEach(b=>b.onclick=()=>openLesson(Number(b.dataset.reviseTicket),5));
  $("returnLesson").onclick=()=>openLesson(data.last);
  window.scrollTo(0,0);
}
function openReview(i) {
  if(!data.sessions[i]?.done)return;
  reviewIndex=i;
  const l=L[i],s=session(i),focus=recallFocus(s),item=recallQuestion(l,s);
  let finished=false;
  openModal('<div class="label">Revis\u00e3o sem consulta · '+esc(ticketNumber(i))+'</div><h2 id="modalTitle">'+esc(l.title)+'</h2>'+
    '<div class="info"><strong>Foco do Rafa: '+esc(focus.label)+(Number.isInteger(focus.score)?" ("+focus.score+"/100)":"")+'</strong></div>'+
    '<p>'+esc(item.context||"")+'</p>'+codeView(item.code)+questionView(item.question,"","reviewAnswer")+
    textArea("reviewWhy","Explique a regra e como chegou a essa resposta.","")+
    (focus.practice?'<div class="info"><strong>Pr\u00f3ximo estudo do parecer</strong>'+esc(focus.practice)+'</div>'+textArea("reviewPractice","Registre como aplicou ou o que tentaria para cumprir essa recomenda\u00e7\u00e3o.",""):'')+
    '<label class="criteria-row recall-confidence"><span>Como resolveu?</span><select id="recallConfidence"><option value="">Selecione...</option><option value="solo">Sem consulta</option><option value="help">Com consulta ou ajuda</option></select></label>'+
    '<p class="stage-note">A resposta objetiva \u00e9 corrigida automaticamente. Sua explica\u00e7\u00e3o e a pr\u00e1tica livre ficam salvas para refletir, n\u00e3o recebem nota artificial.</p>'+
    '<div class="actions"><button class="primary" id="gradeReview">Conferir e salvar</button><button class="secondary" id="forgotReview">N\u00e3o consegui lembrar</button><button class="secondary" id="exitReview">Fechar</button></div><div class="feedback" id="feedback"></div><div id="recallAfter"></div>');
  const finish=(forgot)=>{
    if(finished)return;
    const answer=$("reviewAnswer").value,why=$("reviewWhy").value,practice=$("reviewPractice")?.value||"",confidence=forgot?"forgot":$("recallConfidence").value;
    if(!forgot&&(!answer.trim()||!isThought(why)||!confidence||(focus.practice&&!isThought(practice)))){feedback("Registre a resposta, o racioc\u00ednio, a pr\u00e1tica e se usou ajuda.","bad");return}
    const result=forgot?{ok:false}:grade(item.question,answer);
    const schedule=recallSchedule(s.lastReview,result.ok,confidence==="solo");
    const record={at:new Date().toISOString(),kind:item.kind,question:item.question.prompt,answer,why,practice,focus:focus.label,nextStudy:focus.practice,correct:Boolean(result.ok),confidence,level:schedule.level};
    s.lastReview=record;
    s.recallHistory=[...(Array.isArray(s.recallHistory)?s.recallHistory:[]),record].slice(-50);
    s.reviewAt=schedule.reviewAt;
    finished=true;
    $("gradeReview").disabled=true;$("forgotReview").disabled=true;
    persist();
    feedback(result.ok?"Resposta objetiva correta. "+(confidence==="solo"?"Boa recupera\u00e7\u00e3o sem consulta.":"Pratique novamente sem consulta."):"Ainda precisa consolidar. Revise o conceito e tente lembrar novamente.",""+(result.ok?"good":"bad"));
    $("recallAfter").innerHTML='<div class="review-outcome"><h3>Pr\u00f3xima revis\u00e3o: '+esc(recallDate(s))+' (em '+schedule.days+(schedule.days===1?' dia':' dias')+')</h3>'+(focus.feedback?'<p><b>Feedback original da IA:</b> '+esc(focus.feedback)+'</p>':'')+'<p>O registro foi salvo. Se quiser, releia o ticket para consolidar esse ponto.</p><div class="actions"><button class="small secondary" id="recallRelearn">Rever o ticket</button><button class="small secondary" id="recallSend">Baixar revis\u00e3o para IA</button><button class="small ghost" id="recallBack">Voltar \u00e0s revis\u00f5es</button></div></div>';
    $("recallSend").onclick=()=>downloadJSON({schema:"oficina404.recall.v1",ticketId:makeTicketId(i),titulo:l.title,contexto:item.context||"",codigoFornecido:item.code||null,respostaEsperada:item.question.answer,parecerOriginal:{focus:focus.label,feedback:focus.feedback,nextStudy:focus.practice},revisao:record,instructionForChatGPT:"Avalie a explica\u00e7\u00e3o e a pr\u00e1tica de revis\u00e3o com base no enunciado e no parecer original. Diga o que o aluno compreendeu, o que precisa corrigir e sugira um exerc\u00edcio curto sem entregar a solu\u00e7\u00e3o. Responda em portugu\u00eas simples, sem alterar a nota do ticket original."},makeTicketId(i)+"-revisao.json");
    $("recallRelearn").onclick=()=>openLesson(i,0);
    $("recallBack").onclick=()=>{closeModal();showReview()};
    showToast("Revis\u00e3o salva.");
  };
  $("exitReview").onclick=()=>{closeModal();showReview()};
  $("gradeReview").onclick=()=>finish(false);
  $("forgotReview").onclick=()=>finish(true);
}
function bind() {
  $("sidebar").onclick = (e) => {
    const b = e.target.closest("[data-lesson]");
    if (b) openLesson(Number(b.dataset.lesson));
  };
  $("menuToggle").onclick = () => $("sidebar").classList.toggle("open");
  $("journalBtn").onclick = showJournal;
  $("reviewBtn").onclick = showReview;
  $("startBtn").onclick = welcome;
  $("cloudBtn").onclick = showCloud;
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("overlay").hidden) closeModal();
  });
  openLesson(unlocked(Number(data.last)) ? Number(data.last) : 0);
  if (!data.teamIntroSeen) welcome();
}
