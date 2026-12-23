TRACKS[0].name = "Autonomia";
TRACKS.push(
  { name: "Lógica aplicada", desc: "Dedução, condições, padrões e algoritmos" },
  {
    name: "SQL e banco de dados",
    desc: "Consultar, organizar e proteger dados",
  },
);
const concept = (lead, terms, note) => ({ lead, terms, note });
const example = (name, context, steps, code = "") => ({
  name,
  context,
  steps,
  code,
});
const task = (
  scenario,
  plan,
  questions,
  solution,
  workspace = null,
  code = "",
) => ({ scenario, plan, questions, solution, workspace, code });
const transfer = (scenario, question, prompt) => ({
  scenario,
  question,
  prompt,
});
const board = (
  columns,
  prompts,
  description = "Organize as partes do requisito antes de implementar.",
  kind = "board",
) => ({ kind, columns, prompts, description });
const jcase = (name, args, expected, extra = {}) => ({
  name,
  args,
  expected,
  ...extra,
});
const java = (
  signature,
  starter,
  tests,
  answer,
  types = {},
  kind = "java",
) => ({ kind, signature, starter, tests, answer, types });
const refl = (specific, check, apply) => [specific, check, apply];
const reviews = {
  0: [
    "Qual decisão ou requisito específico precisou esclarecer para resolver o ticket?",
    "Qual resultado observado confirmou sua solução?",
    "Descreva como aplicaria este processo a um problema novo.",
  ],
  1: [
    "Explique como sua implementação produz o resultado esperado para um dos testes do ticket. Cite a entrada e o retorno.",
    "Escolha um caso limite ou falha que seus testes cobrem. Por que esse caso importa?",
    "Que parte do código você conseguiria implementar novamente sem consultar a solução?",
  ],
  2: [
    "Que evidência do cenário sustentou sua conclusão de segurança? Cite o evento, comando ou regra.",
    "Que acesso, condição ou resultado você verificou?",
    "Em uma situação semelhante, qual seria o primeiro passo de investigação?",
  ],
  3: [
    "Qual fato ou regra eliminou uma alternativa no desafio? Identifique a alternativa.",
    "Como verificou que a conclusão satisfaz todas as regras?",
    "Qual seria sua estratégia diante de outro problema parecido?",
  ],
  4: [
    "Explique como as cláusulas da consulta selecionam ou transformam as linhas.",
    "Cite um resultado do banco de teste que confirma o requisito.",
    "O que você verificaria antes de usar essa consulta em outro banco?",
  ],
};
function ticket(
  track,
  title,
  goal,
  c,
  e,
  where,
  warm,
  t,
  v,
  reflection = reviews[track],
) {
  add(track, title, goal, c, e, where, warm, t, v, reflection);
}
L[0].task.workspace = board(
  ["Entradas", "Processamento", "Saída", "Verificação"],
  [
    "Preço, meses e desconto",
    "Qual cálculo fazer primeiro?",
    "O que deve ser devolvido?",
    "Que casos testariam o valor?",
  ],
);
L[1].task.workspace = {
  kind: "logic",
  rows: ["Lia", "Rui", "Bia"],
  cols: ["chat", "e-mail", "telefone"],
  answer: [
    [false, true, false],
    [false, false, true],
    [true, false, false],
  ],
};
L[3].task.workspace = board(
  ["Parâmetros", "Retorno", "Ordem de avaliação", "Exemplo próprio"],
  [
    "Quais dados entram em cada função?",
    "O que cada função devolve?",
    "Quais chamadas precisam ser resolvidas primeiro?",
    "Crie um teste diferente e preveja o retorno.",
  ],
  "Leia a documentação e construa seu mapa de aprendizagem.",
  "docs",
);
L[6].task.workspace = java(
  "int executar()",
  "int a = 6;\nint b = 2;\na = a - b;\nb = a * 3;\na = b - a;\nreturn a;",
  [jcase("Estado final", {}, 8, { fields: { b: 12 } })],
  "int a = 6;\nint b = 2;\na = a - b;\nb = a * 3;\na = b - a;\nreturn a;",
  {},
  "debug",
);
L[6].reflection = refl(
  "No desafio com a=6 e b=2, quanto vale a imediatamente antes de executar b = a * 3? Explique por que esse valor é usado.",
  "Compare o estado inicial (6, 2) com o estado final. Que operações mudaram cada variável?",
  "Se esse trecho produzisse um resultado errado, em que instrução você começaria a inspecionar os valores e por quê?",
);
L[8].task.workspace = java(
  "int executar()",
  "int n = 6;\nint total = 0;\nint passos = 0;\nwhile (n > 0) {\n    if (n % 2 == 0) {\n        total += n;\n        n /= 2;\n    } else {\n        total += 1;\n        n--;\n    }\n    passos++;\n}\nreturn total;",
  [jcase("Estado final", {}, 10, { fields: { n: 0, passos: 4 } })],
  "int n = 6;\nint total = 0;\nint passos = 0;\nwhile (n > 0) {\n    if (n % 2 == 0) { total += n; n /= 2; } else { total += 1; n--; }\n    passos++;\n}\nreturn total;",
  {},
  "debug",
);
L[8].reflection = refl(
  "No while com n=6, descreva as quatro mudanças de n e o valor final de total.",
  "Por que n=0 encerra o laço? Mostre a condição exata.",
  "Que pequeno teste faria se o acumulador total estivesse incorreto?",
);

ticket(
  0,
  "Do pedido ao requisito",
  "Transformar uma tarefa ambígua em critérios de aceitação.",
  concept(
    "Um requisito define o comportamento que deve existir. Antes de implementar, descubra entradas, regras, saídas e exceções. Uma frase como “buscar clientes ativos” ainda pode deixar casos indefinidos.",
    [
      ["Escopo", "O que a tarefa inclui."],
      [
        "Critério de aceitação",
        "Condição observável que permite confirmar que a tarefa foi cumprida.",
      ],
      [
        "Caso indefinido",
        "Situação sem regra clara que precisa de uma decisão.",
      ],
    ],
    "Escreva exemplos concretos antes de escolher classes ou bibliotecas.",
  ),
  example("Ranking de um jogo", "Pedido: “mostrar os melhores jogadores”.", [
    "Pergunte se o ranking usa pontos ou tempo.",
    "Defina a ordenação e a quantidade exibida.",
    "Determine como tratar empates.",
    "Crie um exemplo de entrada e saída para confirmar a regra.",
  ]),
  "No começo de um ticket ou antes de alterar o backend. O quadro de requisitos vira a base para os testes.",
  q(
    "Que aspecto do ranking ainda precisa ser definido se dois jogadores têm a mesma pontuação?",
    "empate",
    "É a regra que decide a ordem entre valores iguais.",
  ),
  task(
    "O suporte pede “listar os pedidos pendentes”. Regra confirmada: retornar apenas pedidos com status PENDENTE, ordenar pelo menor ID e devolver lista vazia quando não houver pedidos.",
    [
      "Defina o filtro, a ordenação e o comportamento quando não há resultados.",
    ].join(""),
    [
      q("Status aceito", "PENDENTE"),
      q("Resultado quando não há pedidos", "lista vazia"),
    ],
    "Filtrar status PENDENTE; ordenar por ID crescente; devolver lista vazia quando o filtro não encontra registros.",
    board(
      ["Objetivo", "Entradas e regras", "Saída", "Critérios de aceitação"],
      [
        "O que o usuário quer?",
        "Qual campo determina inclusão e ordenação?",
        "Como representar o retorno?",
        "Escreva exemplos para pedido pendente, concluído e sem pedidos.",
      ],
    ),
  ),
  transfer(
    "Um ticket pede “bloquear compras inválidas”, mas não informa o que é inválido.",
    choice(
      "Qual é o primeiro passo?",
      "Esclarecer as regras",
      ["Escolher uma biblioteca", "Esclarecer as regras", "Criar o banco"],
      "É necessário saber o comportamento esperado.",
    ),
    "Liste duas perguntas específicas que faria ao responsável pelo requisito.",
  ),
);

ticket(
  0,
  "Dividir em responsabilidades",
  "Separar uma funcionalidade em componentes com objetivos claros.",
  concept(
    "Separar responsabilidades reduz o número de coisas que você precisa entender ao mesmo tempo. Cada parte deve ter uma função explicável e um limite claro.",
    [
      ["Entrada", "Recebe e valida dados básicos."],
      ["Regra de negócio", "Aplica critérios do sistema."],
      ["Persistência", "Guarda e consulta dados."],
      ["Resultado", "Representa o que aconteceu."],
    ],
    "Descreva o caminho dos dados e só depois escolha as classes.",
  ),
  example(
    "Inventário",
    "O jogador envia o nome de um item que deseja comprar.",
    [
      "A entrada recebe a identificação do item.",
      "Uma regra verifica saldo e estoque.",
      "A persistência registra a compra aprovada.",
      "O retorno informa o sucesso ou a razão da recusa.",
    ],
  ),
  "Em um backend, separe responsabilidades entre classes de entrada, serviços e acesso a dados, conforme a arquitetura do projeto.",
  q(
    "Qual parte decide se há saldo suficiente?",
    "regra de negócio",
    "Essa decisão depende de uma regra do sistema.",
  ),
  task(
    "Projete uma função de estacionamento que recebe placa e vaga, verifica se a vaga está livre, ocupa a vaga quando possível e informa sucesso ou indisponibilidade.",
    "Desenhe a entrada, as responsabilidades, as regras e a saída. Identifique o que muda no estado.",
    [
      q(
        "Qual estado deve ser consultado antes de ocupar?",
        "vaga",
        "A disponibilidade da vaga determina o resultado.",
      ),
      choice(
        "Se a vaga já está ocupada, qual deve ser o resultado?",
        "Recusar e manter o estado",
        [
          "Sobrescrever a ocupação",
          "Recusar e manter o estado",
          "Criar uma vaga",
        ],
        "A regra protege a ocupação existente.",
      ),
    ],
    "Receber placa e vaga; verificar existência e disponibilidade; atualizar somente se livre; informar resultado. Testar vaga livre e ocupada.",
    board(
      ["Entrada", "Validações", "Regra de negócio", "Estado e saída", "Testes"],
      [
        "Quais informações chegam?",
        "O que deve ser conferido?",
        "Qual decisão será tomada?",
        "O que muda e o que volta?",
        "Quais casos comprovam a regra?",
      ],
    ),
  ),
  transfer(
    "Uma automação precisa ler uma planilha, transformar linhas e enviar o arquivo final.",
    q(
      "Qual responsabilidade trata a alteração das linhas?",
      "processamento",
      "É a transformação dos dados já recebidos.",
    ),
    "Descreva três partes separadas dessa automação e a informação que passa entre elas.",
  ),
);

ticket(
  0,
  "Pesquisar uma solução sem copiar",
  "Usar documentação, previsões e experimentos para aprender uma ferramenta.",
  concept(
    "Aprender sem depender de uma resposta pronta significa identificar a dúvida, procurar a menor informação necessária e testar uma hipótese. Registre os resultados para formar seu próprio entendimento.",
    [
      ["Dúvida específica", "A pergunta que impede o próximo passo."],
      ["Documentação", "Descrição do contrato ou comportamento da ferramenta."],
      ["Experimento mínimo", "Exemplo isolado que testa uma hipótese."],
    ],
    "Faça uma pergunta por vez e teste as respostas com entradas diferentes.",
  ),
  example(
    "Ferramenta de texto",
    "Uma função removeEspacos(texto) apaga apenas espaços no início e no fim.",
    [
      "Leia o contrato.",
      'Preveja removeEspacos("  oi  ") = "oi".',
      'Teste um texto com espaço interno: "a b".',
      "Compare os resultados e escreva a regra com suas palavras.",
    ],
  ),
  "Use ao encontrar uma classe, ferramenta, comando ou função que nunca viu. Registre o contrato e exemplos próprios.",
  q(
    'Qual texto resulta de removeEspacos("  a b  ")?',
    "a b",
    "O espaço entre as palavras permanece.",
  ),
  task(
    'Você recebeu a documentação da função tamanho(texto), que devolve a quantidade de caracteres, e contem(texto, parte), que devolve verdadeiro quando parte aparece em texto. Descubra como verificar se um texto de 5 caracteres contém "ab".',
    "Escreva o contrato das duas funções, crie dois textos de teste e preveja os resultados antes de responder.",
    [
      q('tamanho("ab123")', "5", "", "number"),
      choice(
        'contem("zzzzz", "ab")',
        "false",
        ["true", "false"],
        "A sequência ab não aparece nesse texto.",
      ),
    ],
    'Combine tamanho(texto)==5 e contem(texto,"ab"). Teste textos de cinco caracteres com e sem ab, e textos de outros tamanhos.',
    board(
      ["Minha dúvida", "Contrato", "Experimentos", "Conclusão"],
      [
        "Qual comportamento preciso descobrir?",
        "Entradas, saída e condições",
        "Dois exemplos mínimos e suas previsões",
        "Explique a regra sem copiar o manual.",
      ],
      "Bancada de leitura técnica",
      "docs",
    ),
  ),
  transfer(
    "Uma ferramenta promete converter letras em maiúsculas, mas você não sabe se altera números.",
    q(
      "Qual entrada mínima permite testar o comportamento de letras e números juntos?",
      ["a1", "1a"],
      "Use uma letra e um número.",
    ),
    "Escreva o resultado que preveria e qual observação faria você mudar de hipótese.",
  ),
);

ticket(
  0,
  "Escolher bons casos de teste",
  "Construir uma pequena suíte que descubra defeitos diferentes.",
  concept(
    "Testes são exemplos com resultados esperados. Uma suíte pequena pode cobrir situações comuns, fronteiras e entradas inválidas se cada caso tiver uma finalidade diferente.",
    [
      ["Caso válido", "Entrada que deve ser aceita."],
      ["Caso inválido", "Entrada que deve ser recusada ou tratada."],
      ["Caso de regressão", "Reproduz um bug já encontrado."],
    ],
    "Para cada teste, escreva o motivo de existir e o esperado.",
  ),
  example("Capacidade de mochila", "Uma mochila aceita de 1 a 3 objetos.", [
    "Teste 0: deve recusar.",
    "Teste 1: deve aceitar.",
    "Teste 3: deve aceitar.",
    "Teste 4: deve recusar.",
  ]),
  "Dentro do processo de implementação, antes de escrever os testes automatizados.",
  q("Qual entrada testa o limite superior válido?", "3", "", "number"),
  task(
    "Um endpoint aceita quantidades inteiras de 2 a 6, inclusive. Crie a tabela de decisão para as entradas 1, 2, 4, 6 e 7.",
    "Derive cada teste do requisito e marque o esperado na grade.",
    [
      q("Menor quantidade válida", "2", "", "number"),
      q("Maior quantidade válida", "6", "", "number"),
    ],
    "1 recusa; 2, 4 e 6 aceitam; 7 recusa.",
    {
      kind: "logic",
      rows: ["1", "2", "4", "6", "7"],
      cols: ["Aceita", "Recusa"],
      answer: [
        [false, true],
        [true, false],
        [true, false],
        [true, false],
        [false, true],
      ],
    },
  ),
  transfer(
    "A regra muda para quantidade de 2 a menos de 6.",
    q("Qual dos casos existentes muda de resultado?", "6", "", "number"),
    "Explique por que manter o teste de valor 6 ajuda a detectar mudanças de requisito.",
  ),
);
ticket(
  1,
  "Escrever seu primeiro método",
  "Criar uma implementação Java pequena a partir de um contrato.",
  concept(
    "Um método recebe parâmetros, executa instruções e pode retornar um valor. Você precisa identificar os argumentos, suas origens e o resultado esperado.",
    [
      ["Parâmetro", "Variável recebida pelo método."],
      ["Tipo de retorno", "Tipo que o método promete devolver."],
      ["return", "Encerra o método devolvendo o valor."],
    ],
    "Primeiro leia a assinatura. Depois construa a expressão que produz o resultado.",
  ),
  example(
    "Pontuação",
    "O método pontos recebe quantidade e pontosPorItem. Ambos são int.",
    [
      "A assinatura informa que o retorno é inteiro.",
      "Os dois parâmetros já existem dentro do método.",
      "Multiplique os dois valores e use return.",
    ],
    "int pontos(int quantidade, int pontosPorItem) {\n    return quantidade * pontosPorItem;\n}",
  ),
  "O método pode ficar dentro de uma classe de regras ou cálculo. Quem chama fornece os argumentos.",
  q("Qual valor pontos(4, 3) retorna?", "12", "", "number"),
  task(
    "Implemente custo(preco, quantidade), que devolve o preço inteiro multiplicado pela quantidade. A bancada já possui a assinatura do método.",
    "Escreva o contrato, os dados que recebe e dois resultados esperados antes de codificar.",
    [q("Resultado para preço 12 e quantidade 4", "48", "", "number")],
    "O retorno calcula preco × quantidade. Teste quantidade zero e valores positivos.",
    java(
      "int custo(int preco, int quantidade)",
      "// Seu código aqui\n",
      [
        jcase("Compra comum", { preco: 12, quantidade: 4 }, 48),
        jcase("Quantidade zero", { preco: 9, quantidade: 0 }, 0),
        jcase("Uma unidade", { preco: 100, quantidade: 1 }, 100),
      ],
      "return preco * quantidade;",
      { preco: "int", quantidade: "int" },
    ),
  ),
  transfer(
    "Um método int saldo(int moedas, int custo) precisa devolver moedas menos custo.",
    q("saldo(20, 7) retorna quanto?", "13", "", "number"),
    "Identifique os parâmetros, o tipo de retorno e a operação necessária.",
  ),
);

ticket(
  1,
  "Tipos, divisão e resto",
  "Usar operadores aritméticos e divisão inteira corretamente.",
  concept(
    "Em Java, números inteiros e números de ponto flutuante têm comportamento diferente. Com dois int, a divisão descarta a parte fracionária. O operador % devolve o resto.",
    [
      ["int", "Número inteiro."],
      ["double", "Número com ponto flutuante."],
      ["/", "Divisão."],
      ["%", "Resto."],
    ],
    "Teste valores que não dividem exatamente para entender a diferença.",
  ),
  example(
    "Pacotes de munição",
    "Com 17 munições, caixas comportam 5.",
    [
      "17 / 5 com int produz 3 caixas completas.",
      "17 % 5 produz 2 munições que sobraram.",
      "3 × 5 + 2 recompõe o total.",
    ],
    "int caixas = 17 / 5;\nint sobra = 17 % 5;",
  ),
  "Use em cálculos de paginação, agrupamentos, divisões e validações de paridade.",
  q("Quanto vale 11 % 4?", "3", "", "number"),
  task(
    "Crie caixasCompletas(total, capacidade). Ambos são inteiros positivos (total pode ser zero). Retorne a quantidade de caixas completas.",
    "Calcule alguns exemplos manualmente e explique a diferença entre / e %.",
    [
      q(
        "Quantidade de caixas completas para 14 unidades e capacidade 4",
        "3",
        "",
        "number",
      ),
    ],
    "Use a divisão inteira total / capacidade.",
    java(
      "int caixasCompletas(int total, int capacidade)",
      "// Calcule o retorno\n",
      [
        jcase("Sobra", { total: 14, capacidade: 4 }, 3),
        jcase("Exato", { total: 20, capacidade: 5 }, 4),
        jcase("Sem caixas", { total: 3, capacidade: 5 }, 0),
        jcase("Zero", { total: 0, capacidade: 4 }, 0),
      ],
      "return total / capacidade;",
      { total: "int", capacidade: "int" },
    ),
  ),
  transfer(
    "Você deseja descobrir quantos itens sobraram depois que caixas completas foram montadas.",
    q("Operador Java que devolve o resto", "%"),
    "Dê uma entrada com sobra e outra sem sobra. Mostre o resultado de cada uma.",
  ),
);

ticket(
  1,
  "Decisões com if e else",
  "Implementar uma regra que tem caminhos diferentes.",
  concept(
    "Um if avalia uma condição booleana. Se ela for verdadeira, executa o bloco correspondente. O else pode tratar o caso contrário.",
    [
      ["if", "Executa um caminho quando a condição é verdadeira."],
      ["else", "Executa outro caminho quando a anterior é falsa."],
      ["return", "Pode encerrar o método em qualquer caminho."],
    ],
    "Separe os casos antes de escrever o código.",
  ),
  example(
    "Escudo de um jogo",
    "Um escudo reduz dano em 5 se o jogador estiver protegido.",
    [
      "Considere protegido e não protegido.",
      "Quando protegido, calcule o dano ajustado.",
      "Caso contrário, devolva o dano original.",
    ],
    "int dano(int base, boolean protegido) {\n    if (protegido) return base - 5;\n    return base;\n}",
  ),
  "Dentro de funções que aplicam regras, como validar pagamento ou calcular desconto.",
  choice("Com base 12 e protegido true, qual valor retorna?", "7", [
    "5",
    "7",
    "12",
  ]),
  task(
    "Implemente podeComprar(saldo, custo). Retorne true se o saldo for maior ou igual ao custo; false nos outros casos. Os valores são inteiros não negativos.",
    "Liste um saldo maior, igual e menor que o custo. Preveja cada retorno.",
    [choice("Saldo 20 e custo 20 devem ser aceitos?", "Sim", ["Sim", "Não"])],
    "A condição correta inclui igualdade: saldo >= custo. Uma implementação pode retornar diretamente o booleano.",
    java(
      "boolean podeComprar(int saldo, int custo)",
      "// Implemente os dois casos\n",
      [
        jcase("Saldo suficiente", { saldo: 30, custo: 20 }, true),
        jcase("Valor exato", { saldo: 20, custo: 20 }, true),
        jcase("Insuficiente", { saldo: 5, custo: 8 }, false),
        jcase("Compra zero", { saldo: 0, custo: 0 }, true),
      ],
      "return saldo >= custo;",
      { saldo: "int", custo: "int" },
    ),
  ),
  transfer(
    "Uma partida aceita jogador com nível maior que 5, sem incluir o próprio 5.",
    choice("Nível 5 será aceito?", "Não", ["Sim", "Não"]),
    "Explique a diferença entre > e >= no requisito.",
  ),
);

ticket(
  1,
  "Strings e métodos de texto",
  "Manipular textos usando contratos de métodos String.",
  concept(
    "String guarda texto. Métodos como trim, equals, equalsIgnoreCase e length permitem descobrir informações e transformar valores. Em Java, equals compara o conteúdo de strings.",
    [
      [
        "trim()",
        "Retorna texto sem espaços nas extremidades, conforme seu contrato.",
      ],
      ["equals()", "Compara o conteúdo."],
      [
        "equalsIgnoreCase()",
        "Compara conteúdo ignorando diferenças de maiúsculas e minúsculas.",
      ],
    ],
    "Observe se um método devolve um novo valor ou apenas consulta o texto.",
  ),
  example(
    "Comando de jogo",
    'O jogador digita "  SIM  ".',
    [
      'Use trim() para obter "SIM".',
      'Compare com "sim" usando equalsIgnoreCase().',
      "O resultado é true.",
    ],
    'boolean ok = comando.trim().equalsIgnoreCase("sim");',
  ),
  "Ao tratar entradas de console, formulários e dados textuais. Valide regras do sistema antes de usar a saída.",
  choice('equalsIgnoreCase("sim") devolve true para "SIM"?', "Sim", [
    "Sim",
    "Não",
  ]),
  task(
    'Implemente ehSaida(texto). Retorne true quando, após remover espaços das pontas, o texto for igual a "sair", ignorando maiúsculas. As entradas não são nulas.',
    'Defina resultados para " SAIR ", "sair" e "sair agora".',
    [choice('"sair agora" deve ser aceito?', "Não", ["Sim", "Não"])],
    'Use texto.trim().equalsIgnoreCase("sair").',
    java(
      "boolean ehSaida(String texto)",
      "// Normalize e compare a entrada\n",
      [
        jcase("Espaços", { texto: " SAIR " }, true),
        jcase("Minúsculas", { texto: "sair" }, true),
        jcase("Outro comando", { texto: "sair agora" }, false),
        jcase("Vazio", { texto: "" }, false),
      ],
      'return texto.trim().equalsIgnoreCase("sair");',
      { texto: "String" },
    ),
  ),
  transfer(
    'Você precisa contar caracteres do texto "abc".',
    q(
      "Qual método de String produz 3?",
      "length()",
      "Leia o contrato de length.",
    ),
    "Explique por que o tipo de retorno de length é int.",
  ),
);

ticket(
  1,
  "Programar um for",
  "Construir um laço com contador e condição de parada.",
  concept(
    "O for tradicional reúne início, condição e avanço. O corpo repete enquanto a condição for verdadeira. O acumulador precisa manter seu valor entre iterações.",
    [
      ["Inicialização", "O valor inicial do contador."],
      ["Condição", "Decide se o corpo continua."],
      ["Atualização", "Muda o contador depois do corpo."],
    ],
    "Simule a primeira e a última iteração antes de executar.",
  ),
  example(
    "Número de rodadas",
    "Some números de 1 até 3.",
    [
      "i começa em 1 e soma 1.",
      "i vira 2 e soma 2.",
      "i vira 3 e soma 3.",
      "i vira 4; i<=3 é falso. Retorno 6.",
    ],
    "int total = 0;\nfor (int i = 1; i <= 3; i++) {\n    total += i;\n}",
  ),
  "Em métodos que percorrem uma sequência de posições ou repetem uma operação determinada.",
  q("Quantas vezes o corpo executa no exemplo?", "3", "", "number"),
  task(
    "Implemente somarAte(n), que soma todos os inteiros de 1 até n, inclusive. n é inteiro não negativo. Para n=0, retorne 0.",
    "Defina contador, limite, acumulador e condição de parada. Faça uma tabela pequena para n=3.",
    [q("Resultado para n=4", "10", "", "number")],
    "Inicie total em zero; percorra i de 1 até n; acumule e retorne total.",
    java(
      "int somarAte(int n)",
      "int total = 0;\n// Implemente o laço\nreturn total;",
      [
        jcase("Quatro", { n: 4 }, 10),
        jcase("Zero", { n: 0 }, 0),
        jcase("Um", { n: 1 }, 1),
        jcase("Dez", { n: 10 }, 55),
      ],
      "int total=0;\nfor(int i=1; i<=n; i++){ total += i; }\nreturn total;",
      { n: "int" },
    ),
  ),
  transfer(
    "Um for começa em i=0 e repete enquanto i<5.",
    q("Qual o último valor de i dentro do corpo?", "4", "", "number"),
    "Escreva os valores percorridos e a condição que encerra a repetição.",
  ),
);

ticket(
  1,
  "Vetores e índices",
  "Percorrer uma coleção de tamanho fixo sem ultrapassar seus limites.",
  concept(
    "Um array Java guarda elementos de um tipo em posições numeradas a partir de zero. O comprimento indica quantas posições existem.",
    [
      ["int[]", "Vetor de int."],
      ["dados.length", "Quantidade de posições."],
      ["dados[i]", "Elemento na posição i."],
    ],
    "Em um vetor com três elementos, os índices válidos são 0, 1 e 2.",
  ),
  example(
    "Recordes de fases",
    "Dados: [7, 2, 9].",
    [
      "dados[0] é 7.",
      "dados[1] é 2.",
      "dados[2] é 9.",
      "dados.length é 3, e não existe índice 3.",
    ],
    "int[] dados = {7, 2, 9};",
  ),
  "Ao armazenar valores de tamanho fixo, receber parâmetros de cálculo e percorrer sequências.",
  q("Qual é o valor de dados[1]?", "2", "", "number"),
  task(
    "Escreva maior(dados). Recebe um vetor de inteiros não vazio e devolve o maior valor. Os dados podem ser negativos.",
    "Escolha um valor inicial baseado no próprio vetor e planeje como comparar cada elemento.",
    [q("Maior valor de [-7, -2, -11]", "-2", "", "number")],
    "Inicie maior com dados[0]. Percorra os demais e substitua maior quando encontrar valor superior.",
    java(
      "int maior(int[] dados)",
      "// Vetor não vazio\n",
      [
        jcase("Mistos", { dados: [7, 2, 9] }, 9),
        jcase("Negativos", { dados: [-7, -2, -11] }, -2),
        jcase("Um valor", { dados: [5] }, 5),
        jcase("Empates", { dados: [3, 3, 1] }, 3),
      ],
      "int max = dados[0];\nfor(int i=1; i<dados.length; i++){ if(dados[i]>max) max=dados[i]; }\nreturn max;",
      { dados: "int[]" },
    ),
  ),
  transfer(
    "Dados: [3, 8, 1, 6].",
    q("Qual é o último índice válido?", "3", "", "number"),
    "Explique por que iniciar maior=0 seria incorreto para um vetor só com valores negativos.",
  ),
);

ticket(
  1,
  "For-each e filtros",
  "Percorrer elementos e contar aqueles que atendem uma condição.",
  concept(
    "O for-each fornece cada elemento da coleção. É útil quando você precisa dos valores sem manipular diretamente os índices.",
    [
      ["for (int x : dados)", "Visita cada valor do vetor."],
      ["Condição de filtro", "Decide se o elemento participa."],
      ["Contador", "Acumula a quantidade de elementos que passaram."],
    ],
    "Diferencie a quantidade de elementos visitados da quantidade de elementos aceitos.",
  ),
  example(
    "Cristais",
    "Conte os cristais positivos em [-2, 5, 0, 8].",
    [
      "Visite -2, o filtro falha.",
      "5 é positivo, incremente.",
      "0 não é positivo.",
      "8 é positivo, retorne 2.",
    ],
    "int cont=0;\nfor (int x : dados) { if(x>0) cont++; }",
  ),
  "Use para filtrar listas de números ou objetos com condições.",
  q("Quantos elementos foram visitados no exemplo?", "4", "", "number"),
  task(
    "Implemente contarPares(dados). Devolva a quantidade de inteiros pares, incluindo zero e negativos pares.",
    "Liste um exemplo com ímpar, par, zero e negativo. Preveja o contador.",
    [q("Quantos pares há em [3, 2, 0, -4]?", "3", "", "number")],
    "Use um contador e x % 2 == 0 dentro do laço.",
    java(
      "int contarPares(int[] dados)",
      "int cont = 0;\n// Percorra dados\nreturn cont;",
      [
        jcase("Mistos", { dados: [3, 2, 0, -4] }, 3),
        jcase("Vazio", { dados: [] }, 0),
        jcase("Ímpares", { dados: [1, 5, -3] }, 0),
        jcase("Todos pares", { dados: [2, 4, 6] }, 3),
      ],
      "int cont=0;\nfor(int x : dados){ if(x%2==0) cont++; }\nreturn cont;",
      { dados: "int[]" },
    ),
  ),
  transfer(
    "Você precisa contar elementos maiores que 10.",
    q("Qual operador compara se x é maior que 10?", ">"),
    "Como mudaria o filtro mantendo o laço e o contador?",
  ),
);

ticket(
  1,
  "List e ArrayList",
  "Trabalhar com listas e buscar elementos de forma legível.",
  concept(
    "List é uma interface para sequências ordenadas de elementos. ArrayList é uma implementação que pode crescer. Métodos como add, get, size e contains ajudam a manipular listas.",
    [
      ["List<String>", "Lista que contém textos."],
      ["add(valor)", "Adiciona um elemento."],
      ["size()", "Quantidade de elementos."],
      ["contains(valor)", "Verifica se um valor está presente."],
    ],
    "Escolha a operação que corresponde ao requisito e teste lista vazia e valores repetidos.",
  ),
  example(
    "Equipe de jogo",
    "O jogador entra em uma lista de equipe.",
    [
      "A lista inicia vazia.",
      'add("Lia") adiciona Lia.',
      'contains("Lia") devolve true.',
      "size() devolve 1.",
    ],
    'List<String> equipe = new ArrayList<>();\nequipe.add("Lia");',
  ),
  "Dentro de classes e métodos que manipulam coleções de objetos ou textos.",
  q("Qual método devolve a quantidade de elementos?", "size()"),
  task(
    "Implemente existe(nomes, alvo) para verificar se o texto alvo aparece na lista de nomes. A comparação deve considerar maiúsculas e minúsculas.",
    "Preveja resultados para lista vazia, alvo presente e alvo ausente.",
    [choice('A lista ["Ana"] contém exatamente "ana"?', "Não", ["Sim", "Não"])],
    "Use nomes.contains(alvo), ou percorra comparando cada nome com equals.",
    java(
      "boolean existe(List<String> nomes, String alvo)",
      "// Busque o elemento\n",
      [
        jcase("Presente", { nomes: ["Ana", "Lia"], alvo: "Lia" }, true),
        jcase("Ausente", { nomes: ["Ana"], alvo: "Bia" }, false),
        jcase("Maiúsculas", { nomes: ["Ana"], alvo: "ana" }, false),
        jcase("Vazio", { nomes: [], alvo: "Ana" }, false),
      ],
      "return nomes.contains(alvo);",
      { nomes: "List", alvo: "String" },
    ),
  ),
  transfer(
    'Uma lista contém ["A", "A", "B"].',
    q("Qual o retorno de size()?", "3", "", "number"),
    "Por que a presença de elementos repetidos não muda o contrato de size?",
  ),
);

ticket(
  1,
  "Map e consulta por chave",
  "Usar associações chave-valor e tratar chaves ausentes.",
  concept(
    "Um Map associa chaves a valores. Ele é útil quando você precisa localizar informação por uma chave, como ID, código ou nome.",
    [
      ["Map<String, Integer>", "Associação de texto a inteiro."],
      [
        "get(chave)",
        "Retorna o valor associado ou null quando não existe, conforme a implementação.",
      ],
      [
        "getOrDefault",
        "Retorna um valor padrão se a chave não estiver mapeada.",
      ],
      ["put", "Adiciona ou atualiza uma associação."],
    ],
    "Defina o comportamento para uma chave que não existe.",
  ),
  example(
    "Pontuação por pessoa",
    "Mapa: Lia=10, Rui=7.",
    [
      'get("Lia") devolve 10.',
      'getOrDefault("Bia",0) devolve 0.',
      'put("Rui",9) atualiza o valor.',
    ],
    "Map<String,Integer> pontos = new HashMap<>();",
  ),
  "Ao associar IDs, contar ocorrências ou consultar dados em memória.",
  q('Qual valor getOrDefault("Bia",0) retorna no exemplo?', "0", "", "number"),
  task(
    "Implemente ocorrencias(contagem, nome). O mapa contém a quantidade de ocorrências por nome. Se o nome não existir, retorne zero.",
    "Separe o caso de chave presente e ausente e escreva as previsões.",
    [q("Resultado para nome ausente", "0", "", "number")],
    "Use contagem.getOrDefault(nome, 0).",
    java(
      "int ocorrencias(Map<String,Integer> contagem, String nome)",
      "// Consulte o mapa\n",
      [
        jcase("Presente", { contagem: { Ana: 3, Bia: 1 }, nome: "Ana" }, 3),
        jcase("Ausente", { contagem: { Ana: 3 }, nome: "Leo" }, 0),
        jcase("Mapa vazio", { contagem: {}, nome: "Ana" }, 0),
      ],
      "return contagem.getOrDefault(nome, 0);",
      { contagem: "Map", nome: "String" },
    ),
  ),
  transfer(
    'Um mapa associa A=4. Você chama put("A",7).',
    q("Qual valor fica associado a A?", "7", "", "number"),
    "Explique por que uma chave não possui duas associações independentes ao mesmo tempo no Map.",
  ),
);

ticket(
  1,
  "Contagem usando Map",
  "Construir uma frequência de elementos com uma coleção.",
  concept(
    "Uma frequência é a quantidade de vezes que cada item aparece. Você pode percorrer os dados, consultar a contagem atual e incrementá-la.",
    [
      ["Chave", "O valor que será contado."],
      ["Valor do mapa", "Quantidade acumulada."],
      ["getOrDefault", "Permite iniciar a contagem em zero."],
    ],
    "Simule o mapa depois de cada elemento para entender as atualizações.",
  ),
  example(
    "Eventos",
    "Eventos: [login, logout, login].",
    [
      "Comece com mapa vazio.",
      "login ainda não existe, então salve 1.",
      "logout também recebe 1.",
      "login já tem 1, atualize para 2.",
    ],
    "Map<String,Integer> freq = new HashMap<>();\nfreq.put(evento, freq.getOrDefault(evento,0)+1);",
  ),
  "Em processadores de relatórios, agrupamentos, contadores de auditoria e inventários.",
  q("Qual frequência de login no exemplo?", "2", "", "number"),
  task(
    "Implemente contar(eventos). Retorne um mapa em que cada nome aparece com o total de ocorrências.",
    "Faça uma tabela de estado para três eventos, incluindo um repetido.",
    [q("Frequência de erro em [ok, erro, erro]", "2", "", "number")],
    "Crie um HashMap; para cada evento, recupere o valor padrão 0 e some 1; retorne o mapa.",
    java(
      "Map<String,Integer> contar(List<String> eventos)",
      "Map<String,Integer> freq = new HashMap<>();\n// Percorra os eventos\nreturn freq;",
      [
        jcase(
          "Repetições",
          { eventos: ["ok", "erro", "erro"] },
          { ok: 1, erro: 2 },
        ),
        jcase("Vazio", { eventos: [] }, {}),
        jcase("Repetido", { eventos: ["a", "a", "a"] }, { a: 3 }),
      ],
      "Map<String,Integer> freq=new HashMap<>();\nfor(String evento : eventos){ freq.put(evento,freq.getOrDefault(evento,0)+1); }\nreturn freq;",
      { eventos: "List" },
    ),
  ),
  transfer(
    "Uma lista de eventos é [x,y,x,z,y].",
    q("Frequência de y", "2", "", "number"),
    "Explique o que acontece com a chave y na primeira e na segunda ocorrência.",
  ),
);

ticket(
  1,
  "Validação e exceções",
  "Tratar entradas incompatíveis com o contrato de um método.",
  concept(
    "Uma exceção sinaliza uma situação que impede uma execução normal. Métodos precisam definir quais entradas são válidas e como tratam as inválidas.",
    [
      ["throw", "Lança uma exceção."],
      [
        "IllegalArgumentException",
        "Indica argumento inadequado em um contexto que a utiliza.",
      ],
      ["Validação", "Confere as condições antes da operação."],
    ],
    "Teste tanto o resultado normal quanto o erro previsto pelo contrato.",
  ),
  example(
    "Compra com quantidade",
    "Uma função aceita apenas quantidade positiva.",
    [
      "Se quantidade<=0, lance uma exceção.",
      "Caso contrário, processe normalmente.",
      "Teste com 1 e 0 para verificar os dois caminhos.",
    ],
    'if (quantidade <= 0) {\n    throw new IllegalArgumentException("quantidade");\n}',
  ),
  "No começo de métodos que precisam proteger pré-condições. Defina como o chamador irá tratar a falha.",
  q("Qual palavra Java lança uma exceção?", "throw"),
  task(
    "Implemente dividir(a,b). Retorne a divisão inteira. Se b=0, lance IllegalArgumentException com uma mensagem.",
    "Escreva testes para denominador positivo, negativo e zero.",
    [q("Resultado de dividir(11, 3)", "3", "", "number")],
    "Verifique b == 0 antes da divisão; lance IllegalArgumentException; senão retorne a/b.",
    java(
      "int dividir(int a, int b)",
      "// Valide b antes de dividir\n",
      [
        jcase("Normal", { a: 11, b: 3 }, 3),
        jcase("Negativo", { a: 10, b: -2 }, -5),
        jcase("Inválido", { a: 10, b: 0 }, null, {
          error: "IllegalArgumentException",
        }),
      ],
      'if(b==0) throw new IllegalArgumentException("divisor invalido");\nreturn a/b;',
      { a: "int", b: "int" },
    ),
  ),
  transfer(
    "Um método recebe idade e exige idade não negativa.",
    choice("Qual entrada viola a pré-condição?", "-1", ["0", "18", "-1"]),
    "Explique por que validar antes de executar a regra é útil.",
  ),
);

ticket(
  1,
  "Objetos e estado",
  "Entender como métodos alteram campos de uma instância.",
  concept(
    "Uma classe define uma estrutura e comportamentos. Um objeto é uma instância com estado próprio. Seus métodos podem consultar ou atualizar esse estado.",
    [
      ["Classe", "Define campos e métodos."],
      ["Objeto", "Uma instância da classe."],
      ["Campo", "Dado associado à instância."],
      ["this", "Refere-se à instância atual."],
    ],
    "Quando um método altera estado, teste também o valor final do campo.",
  ),
  example(
    "Conta de moedas",
    "Uma classe Conta possui saldo inicial 50.",
    [
      "Um método depositar recebe 10.",
      "Ele faz this.saldo += valor.",
      "O saldo do objeto vira 60.",
      "Outro objeto Conta mantém o próprio saldo.",
    ],
    "class Conta {\n    private int saldo;\n    void depositar(int valor) { this.saldo += valor; }\n}",
  ),
  "No domínio do projeto, crie classes que agrupam dados e operações relacionadas.",
  q("Saldo após depositar 10 em saldo 50", "60", "", "number"),
  task(
    "Implemente o corpo do método sacar(valor) de Conta. O campo saldo já existe. Se valor>0 e valor<=saldo, subtraia valor e retorne true; caso contrário, retorne false sem alterar o saldo.",
    "Defina o estado inicial e final para saque válido, insuficiente e zero.",
    [q("Saldo após sacar 20 de saldo 50", "30", "", "number")],
    "Valide valor>0 && valor<=saldo. Atualize o campo apenas quando válido.",
    java(
      "boolean sacar(int valor) // campo int saldo",
      "// Use this.saldo ou saldo\n",
      [
        jcase("Válido", { saldo: 50, valor: 20 }, true, {
          fields: { saldo: 30 },
        }),
        jcase("Exato", { saldo: 10, valor: 10 }, true, {
          fields: { saldo: 0 },
        }),
        jcase("Insuficiente", { saldo: 10, valor: 15 }, false, {
          fields: { saldo: 10 },
        }),
        jcase("Zero", { saldo: 10, valor: 0 }, false, {
          fields: { saldo: 10 },
        }),
      ],
      "if(valor>0 && valor<=this.saldo){ this.saldo-=valor; return true; }\nreturn false;",
      { valor: "int", saldo: "int" },
    ),
  ),
  transfer(
    "Uma conta com saldo 15 tenta sacar 20.",
    choice("O estado deve mudar?", "Não", ["Sim", "Não"]),
    "Mostre o retorno e o estado final. Por que ambos precisam de teste?",
  ),
);

ticket(
  1,
  "Encapsulamento e invariantes",
  "Proteger o estado de uma classe por meio de métodos.",
  concept(
    "Encapsulamento organiza o acesso ao estado. Um campo privado oferece controle por meio de métodos. Uma invariante descreve uma propriedade que deve se manter válida durante a vida do objeto.",
    [
      ["private", "Restringe o acesso ao membro da classe."],
      ["Método público", "Oferece uma operação permitida."],
      ["Invariante", "Regra que deve permanecer verdadeira."],
    ],
    "Defina as mudanças permitidas em vez de permitir qualquer alteração do campo.",
  ),
  example(
    "Energia de personagem",
    "Energia deve permanecer entre 0 e 100.",
    [
      "O campo fica privado.",
      "O método carregar recebe uma quantidade.",
      "Escolha uma política para não ultrapassar 100.",
      "Teste limite superior e valor inválido.",
    ],
    "private int energia;\npublic int getEnergia() { return energia; }",
  ),
  "Use em entidades com regras de estado, como estoque, conta, pedido e vaga.",
  q("Qual modificador restringe o acesso direto ao campo?", "private"),
  task(
    "Implemente carregar(qtd). O campo energia inicia entre 0 e 100. Para qtd>0, aumente energia até no máximo 100 e retorne o novo valor. Para qtd<=0, mantenha o valor.",
    "Liste os resultados para carga normal, acima do limite e inválida.",
    [q("Energia 95, carga 20: resultado", "100", "", "number")],
    "Se qtd>0, use Math.min(100, energia+qtd). Retorne energia.",
    java(
      "int carregar(int qtd) // campo int energia",
      "// Proteja a invariante de energia\n",
      [
        jcase("Normal", { energia: 40, qtd: 10 }, 50, {
          fields: { energia: 50 },
        }),
        jcase("Limite", { energia: 95, qtd: 20 }, 100, {
          fields: { energia: 100 },
        }),
        jcase("Inválida", { energia: 20, qtd: -1 }, 20, {
          fields: { energia: 20 },
        }),
      ],
      "if(qtd>0) energia=Math.min(100,energia+qtd);\nreturn energia;",
      { energia: "int", qtd: "int" },
    ),
  ),
  transfer(
    "Uma entidade estoque nunca pode ter valor menor que zero.",
    choice("Permitir retirada maior que estoque preserva a regra?", "Não", [
      "Sim",
      "Não",
    ]),
    "Defina um teste para verificar a invariante em uma retirada inválida.",
  ),
);

ticket(
  1,
  "Interface e contrato",
  "Implementar um método conforme uma responsabilidade definida.",
  concept(
    "Uma interface define um contrato que classes podem implementar. Código que depende da interface pode lidar com diferentes implementações sem precisar conhecer suas partes internas.",
    [
      ["interface", "Declara um contrato."],
      ["implements", "Indica que uma classe implementa a interface."],
      ["Método", "Comportamento definido pelo contrato."],
    ],
    "Leia a assinatura e o significado esperado do retorno antes de escrever a implementação.",
  ),
  example(
    "Validador de jogador",
    "Validador exige boolean valido(String nome).",
    [
      "A interface declara a assinatura.",
      "Uma classe pode verificar tamanho mínimo.",
      "Outra implementação pode verificar uma regra adicional.",
      "O chamador depende do retorno booleano.",
    ],
    "interface Validador { boolean valido(String nome); }",
  ),
  "Em serviços com comportamentos intercambiáveis e separação de dependências.",
  q(
    "Qual palavra uma classe usa para declarar implementação de interface?",
    "implements",
  ),
  task(
    "Implemente valido(texto) para um validador de nome. Retorne true quando o texto, depois de trim, possuir pelo menos três caracteres; entradas não são nulas.",
    "Identifique o contrato, o tipo e três exemplos de entrada.",
    [choice('" ab " é válido?', "Não", ["Sim", "Não"])],
    "Use texto.trim().length() >= 3.",
    java(
      "boolean valido(String texto)",
      "// Implemente o contrato\n",
      [
        jcase("Válido", { texto: " Ana " }, true),
        jcase("Curto", { texto: " ab " }, false),
        jcase("Vazio", { texto: "   " }, false),
        jcase("Limite", { texto: "Rui" }, true),
      ],
      "return texto.trim().length() >= 3;",
      { texto: "String" },
    ),
  ),
  transfer(
    "Duas classes implementam a mesma interface de envio de notificação.",
    choice("O chamador pode depender do contrato da interface?", "Sim", [
      "Sim",
      "Não",
    ]),
    "Explique como isso ajuda quando o método de envio muda.",
  ),
);

ticket(
  1,
  "Projeto Maven e pacotes",
  "Organizar arquivos de produção, testes e recursos.",
  concept(
    "Projetos Java costumam organizar classes em pacotes e separar código de produção, testes e recursos. Maven utiliza uma estrutura convencional que ferramentas reconhecem.",
    [
      ["src/main/java", "Código Java da aplicação."],
      ["src/test/java", "Código Java dos testes."],
      ["src/main/resources", "Recursos utilizados pela aplicação."],
      ["pom.xml", "Descrição Maven do projeto e dependências."],
    ],
    "Organize arquivos pelo papel que desempenham.",
  ),
  example(
    "Projeto de cálculo",
    "Arquivos: App.java, CalculadoraTest.java, config.properties e pom.xml.",
    [
      "App.java pertence ao código de produção.",
      "CalculadoraTest.java fica em src/test/java.",
      "config.properties usado em execução fica em recursos.",
      "pom.xml fica na raiz do projeto.",
    ],
  ),
  "Na estrutura do projeto antes de iniciar a implementação. Pacotes organizam as responsabilidades das classes.",
  q("Diretório padrão de testes Java em Maven", "src/test/java"),
  task(
    "Organize os arquivos do projeto Pedidos nas pastas corretas. O arquivo config.properties é um recurso de execução e o pom.xml fica na raiz.",
    "Identifique a finalidade de cada arquivo e escolha a pasta antes de mover.",
    [q("Diretório de PedidoService.java", "src/main/java")],
    "Classes de produção em src/main/java, testes em src/test/java, recursos em src/main/resources e pom.xml na raiz.",
    {
      kind: "project",
      root: "pedidos",
      folders: ["src/main/java", "src/test/java", "src/main/resources", "raiz"],
      items: [
        { name: "PedidoService.java", dest: "src/main/java" },
        { name: "Pedido.java", dest: "src/main/java" },
        { name: "PedidoServiceTest.java", dest: "src/test/java" },
        { name: "config.properties", dest: "src/main/resources" },
        { name: "pom.xml", dest: "raiz" },
      ],
    },
  ),
  transfer(
    "Você cria um teste para verificar a regra de desconto de PedidoService.",
    q("Em qual diretório Maven colocaria a classe de teste?", "src/test/java"),
    "Explique por que separar testes do código de produção ajuda a organizar o projeto.",
  ),
);

ticket(
  1,
  "Depuração com testes de regressão",
  "Corrigir uma falha em um laço mantendo casos que já funcionavam.",
  concept(
    "Um teste de regressão reproduz um comportamento incorreto conhecido. Depois de corrigir, execute também casos que já funcionavam para detectar alterações indesejadas.",
    [
      ["Resultado esperado", "O que o requisito determina."],
      ["Falha reproduzida", "Caso que prova a divergência."],
      ["Correção", "Mudança que trata a causa."],
      ["Regressão", "Um comportamento anterior que deixou de funcionar."],
    ],
    "Identifique o primeiro estado incorreto antes de alterar o código.",
  ),
  example(
    "Contador incompleto",
    "Um laço precisa percorrer todos os valores do vetor.",
    [
      "Com lista de um elemento, um limite i<length-1 impede a primeira iteração.",
      "Esse caso reproduz o erro.",
      "Corrija o limite para i<length.",
      "Execute vetor vazio, com um elemento e com vários.",
    ],
    "for(int i=0; i<dados.length-1; i++) { /* soma */ }",
  ),
  "No método que falhou, usando testes e debugger antes de refatorar.",
  q("Qual tamanho mínimo pode revelar o erro?", "1", "", "number"),
  task(
    "O método total deveria somar todos os valores. A implementação fornecida possui um defeito. Execute os testes, depure e corrija o código.",
    "Reproduza uma falha e anote o primeiro ponto em que o resultado diverge do esperado.",
    [q("Qual expressão do limite deve ser usada após i <?", "dados.length")],
    "Corrija i<dados.length. O último índice é dados.length-1, que precisa ser visitado.",
    java(
      "int total(int[] dados)",
      "int soma = 0;\nfor (int i=0; i < dados.length-1; i++) {\n    soma += dados[i];\n}\nreturn soma;",
      [
        jcase("Um elemento", { dados: [5] }, 5),
        jcase("Dois elementos", { dados: [2, 4] }, 6),
        jcase("Vazio", { dados: [] }, 0),
        jcase("Negativos", { dados: [-3, 2] }, -1),
      ],
      "int soma=0;\nfor(int i=0;i<dados.length;i++){ soma+=dados[i]; }\nreturn soma;",
      { dados: "int[]" },
      "debug",
    ),
  ),
  transfer(
    "Uma versão corrigida começa em i=1 em vez de i=0.",
    choice("Essa mudança preserva a soma de todos os elementos?", "Não", [
      "Sim",
      "Não",
    ]),
    "Dê uma entrada que mostra por que a primeira posição precisa ser incluída.",
  ),
);

ticket(
  1,
  "Streams e transformação de dados",
  "Ler uma sequência de operações sobre coleções.",
  concept(
    "Streams Java permitem expressar operações sobre elementos, como filtro, transformação e redução. Uma operação terminal materializa um resultado. Nesta sessão, você vai raciocinar sobre o fluxo.",
    [
      ["filter", "Mantém elementos que satisfazem a condição."],
      ["map", "Transforma cada elemento."],
      ["collect ou sum", "Operação terminal que produz um resultado."],
    ],
    "Acompanhe o conteúdo após cada etapa antes de escolher uma implementação.",
  ),
  example(
    "Pontuação",
    "Valores [2,4,7]. Filtre pares, dobre os valores e some.",
    ["filter mantém [2,4].", "map produz [4,8].", "sum retorna 12."],
    "dados.stream().filter(x -> x % 2 == 0).mapToInt(x -> x * 2).sum();",
  ),
  "Em métodos que transformam coleções. Use a forma que você consegue ler e testar claramente.",
  q("Qual lista permanece após o filtro no exemplo?", [
    "2,4",
    "[2,4]",
    "2 e 4",
  ]),
  task(
    "Dados [1,3,4,6]. O processamento filtra valores maiores que 3 e soma os valores multiplicados por 2. Implemente a regra com um laço na bancada e descreva as operações stream equivalentes.",
    "Escreva cada etapa do fluxo e o resultado esperado antes de codificar.",
    [q("Resultado para [1,3,4,6]", "20", "", "number")],
    "Filtro mantém 4 e 6; transformação produz 8 e 12; soma 20.",
    java(
      "int processar(int[] dados)",
      "int soma = 0;\n// Implemente filtro, transformação e soma\nreturn soma;",
      [
        jcase("Mistos", { dados: [1, 3, 4, 6] }, 20),
        jcase("Limite", { dados: [3] }, 0),
        jcase("Vazio", { dados: [] }, 0),
        jcase("Um válido", { dados: [5] }, 10),
      ],
      "int soma=0;\nfor(int x : dados){ if(x>3) soma += x*2; }\nreturn soma;",
      { dados: "int[]" },
    ),
  ),
  transfer(
    "Uma pipeline filtra x>2 e multiplica por 3. Dados [1,2,3,4].",
    q("Soma final", "21", "", "number"),
    "Mostre os valores após cada etapa.",
  ),
);

ticket(
  1,
  "API, DTO e serviço",
  "Separar dados de entrada, regras e resposta em um backend.",
  concept(
    "Uma API recebe dados e entrega uma resposta. Um DTO pode representar os dados transmitidos. A camada de serviço aplica regras e interage com outras partes necessárias.",
    [
      ["Controller", "Ponto de entrada da requisição."],
      ["DTO", "Representação dos dados enviados ou recebidos."],
      ["Service", "Coordena regras e operações."],
      ["Repository", "Abstrai acesso a dados."],
    ],
    "Defina as responsabilidades de acordo com o projeto e mantenha a regra testável.",
  ),
  example("Cadastro de item", "O cliente POST /itens envia nome e preço.", [
    "A entrada recebe e interpreta os dados.",
    "O serviço valida as regras de cadastro.",
    "O repositório registra o item.",
    "O controller devolve o resultado HTTP.",
  ]),
  "No desenho de uma aplicação backend com endpoints e acesso a dados.",
  q(
    "Qual componente deve concentrar a regra de cadastro no exemplo?",
    "Service",
  ),
  task(
    "Desenhe o fluxo de POST /pedidos. Ele recebe clienteId e valor, valida valor>0, registra o pedido e devolve ID. Organize cada responsabilidade no quadro antes de responder.",
    "Identifique o caminho dos dados, a validação e o retorno.",
    [
      q("Campo que deve retornar após criar o pedido", "ID"),
      choice("Valor 0 deve passar pela regra?", "Não", ["Sim", "Não"]),
    ],
    "Entrada recebe clienteId e valor; serviço valida valor; repositório salva; retorno informa ID ou erro.",
    board(
      [
        "Requisição / DTO",
        "Controller",
        "Service",
        "Repository",
        "Resposta e testes",
      ],
      [
        "Quais campos chegam?",
        "Qual rota e qual ação coordena?",
        "Qual regra de negócio?",
        "O que precisa ser persistido?",
        "O que retornar e quais casos testar?",
      ],
    ),
  ),
  transfer(
    "Uma API devolve 400 quando o corpo recebido não atende ao contrato de entrada.",
    choice("O cliente deve corrigir a requisição?", "Sim", ["Sim", "Não"]),
    "Identifique quais informações do pedido e da resposta você analisaria antes de mudar o servidor.",
  ),
);

ticket(
  1,
  "Desafio integrado Java",
  "Resolver uma regra completa e conferir uma suíte de testes.",
  concept(
    "Um problema de programação pode combinar variáveis, condições, coleções e testes. Comece modelando o requisito, escreva uma função pequena e implemente uma regra por vez.",
    [
      ["Contrato", "Entrada, saída e regras."],
      ["Algoritmo", "Sequência que aplica as regras."],
      ["Teste", "Evidência de que o resultado atende ao contrato."],
    ],
    "Se houver várias regras, avalie uma por vez e depois combine.",
  ),
  example(
    "Compras válidas",
    "Uma compra ignora valores negativos e soma os demais.",
    [
      "Separe a regra de filtro.",
      "Percorra os itens e acumule os válidos.",
      "Teste entradas vazias e negativas.",
      "Confira o total usando cálculo manual.",
    ],
  ),
  "Ao implementar tarefas reais com requisitos combinados, como uma função de cálculo de relatório.",
  q("Soma dos valores positivos em [-2,5,3]", "8", "", "number"),
  task(
    "Implemente totalComDesconto(valores). Ignore valores negativos e zero; some os positivos. Se o total for pelo menos 100, subtraia 10. Devolva o total final inteiro.",
    "Escreva casos de teste para lista vazia, abaixo de 100, exatamente 100 e acima de 100. Depois escreva seu método.",
    [q("Resultado para [60,40,-5]", "90", "", "number")],
    "Percorra valores positivos; acumule; após o laço, aplique desconto se total>=100; retorne total.",
    java(
      "int totalComDesconto(int[] valores)",
      "int total=0;\n// Implemente cada regra\nreturn total;",
      [
        jcase("Abaixo", { valores: [20, -5, 30] }, 50),
        jcase("Limite", { valores: [60, 40, -5] }, 90),
        jcase("Acima", { valores: [100, 20] }, 110),
        jcase("Vazio", { valores: [] }, 0),
        jcase("Só inválidos", { valores: [0, -4] }, 0),
      ],
      "int total=0;\nfor(int x:valores){ if(x>0) total+=x; }\nif(total>=100) total-=10;\nreturn total;",
      { valores: "int[]" },
    ),
  ),
  transfer(
    "A regra muda para desconto quando o total for maior que 100, sem incluir 100.",
    q("Qual resultado esperado para [60,40]?", "100", "", "number"),
    "Qual teste antigo você alteraria e quais manteria? Explique a razão.",
  ),
);
ticket(
  3,
  "Tabela-verdade",
  "Relacionar valores booleanos a uma regra de decisão.",
  concept(
    "Uma tabela-verdade enumera combinações possíveis de uma condição. Para duas variáveis booleanas existem quatro combinações. Isso permite verificar a regra de maneira sistemática.",
    [
      ["AND (E)", "Saída verdadeira quando ambas são verdadeiras."],
      ["OR (OU)", "Saída verdadeira quando pelo menos uma é verdadeira."],
      ["NOT (NÃO)", "Inverte o valor."],
    ],
    "Examine todas as combinações, inclusive aquelas que parecem improváveis.",
  ),
  example("Porta de uma arena", "A porta abre com energia E autorização.", [
    "Energia=0 e autorização=0: fecha.",
    "Energia=0 e autorização=1: fecha.",
    "Energia=1 e autorização=0: fecha.",
    "Energia=1 e autorização=1: abre.",
  ]),
  "Em validações, regras condicionais e verificação de permissões.",
  q("Energia 1, autorização 0. A porta abre?", ["não", "fecha", "false"]),
  task(
    "A alavanca liga quando A OU B está ativo, mas precisa estar sem falha F. Complete a tabela com todas as combinações de A, B e F.",
    "Traduza a regra em (A OU B) E NÃO F e analise cada combinação.",
    [choice("A=1, B=1, F=1 produz saída 1?", "Não", ["Sim", "Não"])],
    "Saída verdadeira somente quando não há falha e pelo menos A ou B está ativo.",
    {
      kind: "logic",
      rows: [
        "A0 B0 F0",
        "A0 B0 F1",
        "A0 B1 F0",
        "A0 B1 F1",
        "A1 B0 F0",
        "A1 B0 F1",
        "A1 B1 F0",
        "A1 B1 F1",
      ],
      cols: ["Liga", "Desliga"],
      answer: [
        [false, true],
        [false, true],
        [true, false],
        [false, true],
        [true, false],
        [false, true],
        [true, false],
        [false, true],
      ],
    },
  ),
  transfer(
    "Regra: (A E B) OU C. A=0, B=0, C=1.",
    choice("A saída é verdadeira?", "Sim", ["Sim", "Não"]),
    "Explique como a terceira variável altera o resultado mesmo quando as duas primeiras são falsas.",
  ),
);

ticket(
  3,
  "Combinações e exclusividade",
  "Resolver uma condição em que apenas uma alternativa pode valer.",
  concept(
    "Alguns requisitos aceitam uma ou outra alternativa, mas impedem que ambas sejam verdadeiras juntas. Essa propriedade é chamada exclusão exclusiva ou XOR.",
    [
      ["Exclusividade", "Exatamente uma alternativa satisfaz a condição."],
      ["OR comum", "Permite uma ou ambas."],
      ["Contraexemplo", "Combinação que distingue duas regras."],
    ],
    "Para diferenciar OU comum de XOR, teste as duas entradas verdadeiras.",
  ),
  example(
    "Duas chaves",
    "O dispositivo ativa se exatamente uma chave estiver ligada.",
    [
      "0 e 0: não ativa.",
      "0 e 1: ativa.",
      "1 e 0: ativa.",
      "1 e 1: não ativa.",
    ],
  ),
  "Ao validar opções mutuamente exclusivas ou estados incompatíveis.",
  choice("Duas chaves ligadas ativam o dispositivo?", "Não", ["Sim", "Não"]),
  task(
    "Um portal aceita um dos dois modos de login, A (cartão) ou B (senha), desde que exatamente um esteja selecionado. Complete a tabela.",
    "Liste todas as combinações; compare com o OU comum.",
    [choice("A=1 e B=1 deve ser aceito?", "Não", ["Sim", "Não"])],
    "Aceite somente 01 e 10. 00 e 11 são recusados.",
    {
      kind: "logic",
      rows: ["A0 B0", "A0 B1", "A1 B0", "A1 B1"],
      cols: ["Aceitar", "Recusar"],
      answer: [
        [false, true],
        [true, false],
        [true, false],
        [false, true],
      ],
    },
  ),
  transfer(
    "Um filtro aceita pedido pendente OU em análise; nenhum pedido pode ter dois status ao mesmo tempo.",
    choice(
      "O OU comum e a exclusividade diferem para ambas as entradas verdadeiras?",
      "Sim",
      ["Sim", "Não"],
    ),
    "Mostre qual combinação distingue as duas regras.",
  ),
);

ticket(
  3,
  "Dedução com múltiplas pistas",
  "Resolver uma associação usando restrições acumuladas.",
  concept(
    "Em uma grade de dedução, cada linha representa uma pessoa ou item e cada coluna uma possibilidade. Uma pista pode eliminar células e provocar novas inferências.",
    [
      ["Célula confirmada", "Associação que precisa ser verdadeira."],
      ["Célula eliminada", "Associação incompatível com as regras."],
      ["Unicidade", "Cada item ocupa exatamente uma posição no cenário."],
    ],
    "Aplique as pistas mais restritivas primeiro e propague suas consequências.",
  ),
  example(
    "Armas e jogadores",
    "Ana, Bia e Caio têm uma arma cada: arco, espada e lança.",
    [
      "Caio tem lança.",
      "Ana não tem arco.",
      "Restam arco e espada para Ana e Bia.",
      "Ana tem espada e Bia tem arco.",
    ],
  ),
  "Em problemas de agendamento, permissões, alocação e correlação de dados.",
  q("Qual arma Bia possui?", "arco"),
  task(
    "Quatro devs usam ferramentas distintas: Java, SQL, Linux e Git. Davi usa Java. Lara não usa SQL nem Git. Nico não usa SQL. Rita não usa Linux. Cada ferramenta tem apenas um dev.",
    "Marque ✓ e × na grade. Registre a primeira consequência de cada pista.",
    [
      q("Ferramenta de Lara", "Linux"),
      q("Ferramenta de Nico", "Git"),
      q("Ferramenta de Rita", "SQL"),
    ],
    "Davi=Java. Lara só pode Linux. Restam SQL e Git para Nico e Rita. Nico não usa SQL, então Git; Rita usa SQL.",
    {
      kind: "logic",
      rows: ["Davi", "Lara", "Nico", "Rita"],
      cols: ["Java", "SQL", "Linux", "Git"],
      answer: [
        [true, false, false, false],
        [false, false, true, false],
        [false, false, false, true],
        [false, true, false, false],
      ],
    },
  ),
  transfer(
    "Três salas A, B e C guardam X, Y e Z, um objeto por sala. A guarda Y. C não guarda Z.",
    q("O que B guarda?", "Z"),
    "Explique a ordem das eliminações.",
  ),
);

ticket(
  3,
  "Padrões e previsões",
  "Descobrir regras por observação e testar generalizações.",
  concept(
    "Um padrão é uma regularidade observada entre valores. Várias regras podem explicar poucos dados; por isso uma hipótese precisa de testes que consigam distingui-la de outras.",
    [
      ["Variação", "Diferença entre valores consecutivos."],
      ["Hipótese de regra", "Expressão que descreve o padrão."],
      [
        "Teste de previsão",
        "Entrada nova cujo resultado pode confirmar ou contrariar a hipótese.",
      ],
    ],
    "Compare diferentes situações e registre as previsões antes de testar.",
  ),
  example("Sequência do jogo", "2, 5, 8, 11.", [
    "Calcule as diferenças: +3, +3, +3.",
    "Proponha a regra somar 3 a cada termo.",
    "Preveja o próximo valor 14.",
    "Teste a previsão com uma nova observação.",
  ]),
  "Em algoritmos, detecção de padrões, análise de dados e investigação de comportamento.",
  q("Próximo valor da sequência", "14", "", "number"),
  task(
    "Uma máquina devolve 8 para X=2. Hipóteses: A=4X, B=X³, C=X+6. Todas explicam a primeira observação. Use o laboratório para distinguir as regras e prever X=4 e X=5.",
    "Calcule como as três hipóteses se comportam em X=1 ou X=0.",
    [
      q("Hipótese compatível", "B"),
      q("Previsão X=4", "64", "", "number"),
      q("Previsão X=5", "125", "", "number"),
    ],
    "A máquina calcula X³. A hipótese explica 2³=8, 3³=27 e as novas entradas.",
    null,
  ),
  transfer(
    "Sequência 4, 9, 14, 19. A hipótese é somar 5 a cada termo.",
    q("Próximo valor esperado", "24", "", "number"),
    "Como você testaria se a regra se mantém após o quinto termo?",
  ),
);
L.at(-1).task.tool = {
  kind: "machine",
  fn: (x) => x * x * x,
  initial: "X=2 → 8",
  reserved: [4, 5],
};

ticket(
  3,
  "Binário e representação",
  "Converter números pequenos entre decimal e binário.",
  concept(
    "O sistema binário usa os dígitos 0 e 1. Cada posição representa uma potência de dois. Computadores representam informações com bits que podem formar números e outros dados.",
    [
      ["Bit", "Dígito binário 0 ou 1."],
      ["Posição", "Valor de uma potência de 2."],
      ["Decimal", "Sistema numérico que usamos com base 10."],
    ],
    "Some apenas os valores das posições que contêm 1.",
  ),
  example(
    "Converter 1011",
    "As posições, da direita para a esquerda, valem 1, 2, 4 e 8.",
    [
      "1 na posição 8 contribui 8.",
      "0 na posição 4 contribui 0.",
      "1 nas posições 2 e 1 contribui 3.",
      "Total em decimal: 11.",
    ],
  ),
  "Em fundamentos de redes, sistemas, máscaras de bits e representações de dados.",
  q("Valor decimal de 1011", "11", "", "number"),
  task(
    "Converta números binários de quatro bits usando pesos 8,4,2,1. Calcule 0110, 1101 e 1000.",
    "Escreva os pesos ativos de cada número, sem estimar mentalmente de uma vez.",
    [
      q("0110 em decimal", "6", "", "number"),
      q("1101 em decimal", "13", "", "number"),
      q("1000 em decimal", "8", "", "number"),
    ],
    "0110=4+2=6; 1101=8+4+1=13; 1000=8.",
    board(
      ["0110", "1101", "1000"],
      [
        "Liste os pesos ativos.",
        "Liste os pesos ativos.",
        "Liste os pesos ativos.",
      ],
      "Quadro de representação binária",
    ),
  ),
  transfer(
    "O decimal 5 é composto pelas potências de 2: 4 e 1.",
    q("Qual a representação binária de quatro bits?", "0101"),
    "Mostre a relação entre cada bit e o seu peso.",
  ),
);

ticket(
  3,
  "Dependências e ordem lógica",
  "Construir uma sequência de tarefas que respeita pré-requisitos.",
  concept(
    "Uma tarefa depende de outra quando só pode ocorrer depois que a anterior estiver concluída. Um processo válido precisa respeitar todas as dependências.",
    [
      ["Pré-requisito", "Tarefa que precisa ocorrer antes."],
      ["Dependência", "Relação entre tarefas."],
      [
        "Ciclo",
        "Quando dependências se prendem, podendo impedir uma ordem válida.",
      ],
    ],
    "Identifique primeiro as tarefas sem dependências, depois remova as concluídas e repita.",
  ),
  example(
    "Build de um jogo",
    "Os assets são coletados antes da compilação; o teste roda depois da compilação.",
    [
      "Assets não depende das outras tarefas.",
      "Após assets, compile.",
      "Após compilar, teste.",
      "Confira cada relação na sequência final.",
    ],
  ),
  "Em fluxo de build, implantação, execução de serviços e organização de projetos.",
  q("Qual tarefa precisa terminar antes de testar?", "compilação"),
  task(
    "Cinco tarefas: Obter código (A), Compilar (B), Testar (C), Empacotar (D), Publicar (E). A precede B; C acontece depois de B; D depois de C; E depois de D. Monte a tabela de posições.",
    "Identifique as dependências diretas e deduza a ordem total.",
    [q("Primeira tarefa", "A"), q("Última tarefa", "E")],
    "A, B, C, D, E.",
    {
      kind: "logic",
      rows: ["A", "B", "C", "D", "E"],
      cols: ["1ª", "2ª", "3ª", "4ª", "5ª"],
      answer: Array.from({ length: 5 }, (_, i) =>
        Array.from({ length: 5 }, (_, j) => i === j),
      ),
    },
  ),
  transfer(
    "A depende de B e B depende de A. Nenhuma pode iniciar sem a outra.",
    q("Qual problema de dependência essa situação apresenta?", "ciclo"),
    "Explique por que não existe uma tarefa inicial válida.",
  ),
);
ticket(
  2,
  "Terminal de diagnóstico de rede",
  "Interpretar comandos e localizar uma falha sem adivinhar.",
  concept(
    "Ferramentas de diagnóstico mostram partes distintas da comunicação. Um endereço IP pode ser consultado, um nome resolvido e uma conexão testada. Resultados isolados têm limites.",
    [
      ["ip addr", "Mostra endereços do dispositivo no Linux."],
      ["nslookup", "Consulta resolução de nomes DNS."],
      ["ping", "Testa alcançabilidade via ICMP quando permitido."],
      ["curl", "Envia requisições e mostra respostas conforme as opções."],
    ],
    "Investigue uma etapa de cada vez. Ausência de resposta ao ping não prova que todo serviço está fora do ar.",
  ),
  example(
    "Portal de treino",
    "O DNS resolve portal.test para 10.0.0.8; a requisição HTTP recebe 200.",
    [
      "Confirme o endereço do cliente.",
      "Resolva o nome do servidor.",
      "Teste a comunicação apropriada.",
      "Interprete a resposta da aplicação.",
    ],
  ),
  "Em ambientes autorizados de desenvolvimento e laboratório, para verificar problemas de conexão com serviços.",
  q("Qual comando do exemplo consulta a resolução DNS?", "nslookup"),
  task(
    "Um portal fictício não abre. Use os comandos disponíveis na bancada de rede e descubra em qual etapa a comunicação falhou.",
    "Preveja o que cada comando deve revelar; comece pela configuração e DNS, depois pela aplicação.",
    [
      q("Endereço do servidor resolvido", "10.0.0.8"),
      choice(
        "Qual etapa falhou?",
        "Conexão TCP",
        ["DNS", "Conexão TCP", "Resposta HTTP"],
        "curl não estabeleceu conexão.",
      ),
    ],
    "A configuração local e o DNS funcionam. curl informa falha na conexão à porta 443, então ainda não houve resposta HTTP.",
    {
      kind: "net",
      commands: {
        "ip addr": "eth0: inet 10.0.0.5/24",
        "nslookup portal.iris.test":
          "Name: portal.iris.test\nAddress: 10.0.0.8",
        "ping 10.0.0.8": "64 bytes from 10.0.0.8: time=2 ms",
        "curl https://portal.iris.test":
          "curl: (7) Failed to connect to 10.0.0.8 port 443",
      },
      required: ["nslookup portal.iris.test", "curl https://portal.iris.test"],
    },
  ),
  transfer(
    "DNS resolve o nome, mas uma requisição recebe HTTP 403.",
    choice("O servidor respondeu à requisição?", "Sim", ["Sim", "Não"]),
    "Explique a diferença entre falha de conexão e acesso recusado.",
  ),
);

ticket(
  2,
  "Firewall de laboratório",
  "Criar e testar regras de filtragem de tráfego.",
  concept(
    "Um firewall aplica políticas de comunicação. Regras podem combinar origem, destino, porta e ação. Nesta simulação, o primeiro resultado correspondente decide, e o padrão bloqueia tudo que não foi explicitamente permitido.",
    [
      ["Origem", "Grupo que inicia a comunicação."],
      ["Porta", "Ponto de comunicação do serviço."],
      ["Permitir / bloquear", "Decisão da regra."],
    ],
    "Use regras específicas e teste acessos necessários e desnecessários.",
  ),
  example("Portal de uma equipe", "Visitantes usam 443; equipe usa 443 e 22.", [
    "Crie regra para aceitar 443 das origens previstas.",
    "Crie regra de aceitação de 22 apenas para equipe.",
    "Mantenha o padrão restritivo.",
    "Teste visitante:22 e equipe:22.",
  ]),
  "Em redes e infraestrutura autorizadas, para restringir serviços conforme requisitos.",
  choice("Visitante:22 deve ser permitido?", "Não", ["Sim", "Não"]),
  task(
    "Configure duas ou três regras para o laboratório. Política: visitantes e equipe podem acessar TCP 443; somente equipe pode usar TCP 22; demais combinações devem ser bloqueadas.",
    "Liste as combinações permitidas e negadas antes de montar as regras.",
    [
      q("Porta HTTPS prevista na política", "443", "", "number"),
      q("Origem autorizada em 22", "Equipe"),
    ],
    "Permitir TCP 443 para todas as origens do cenário. Permitir TCP 22 para Equipe. Padrão bloquear.",
    {
      kind: "firewall",
      maxRules: 3,
      origins: ["Visitante", "Equipe"],
      ports: ["22", "80", "443"],
      packets: ["Visitante", "Equipe"].flatMap((origin) =>
        ["22", "80", "443", "8080"].map((port) => ({
          origin,
          port,
          expected:
            port === "443" || (origin === "Equipe" && port === "22")
              ? "PERMITIR"
              : "BLOQUEAR",
        })),
      ),
    },
  ),
  transfer(
    "A política muda e visitantes também precisam acessar 80.",
    choice(
      "Uma regra permitindo todas as portas para visitantes é adequada?",
      "Não",
      ["Sim", "Não"],
    ),
    "Indique a regra específica nova e quais testes manteria.",
  ),
);

ticket(
  2,
  "Permissões em Linux",
  "Interpretar permissões r, w e x por identidade.",
  concept(
    "Em sistemas Unix, arquivos possuem permissões para dono, grupo e outros. r permite leitura, w escrita e x execução em arquivos. Os grupos de permissões são analisados conforme a identidade que acessa.",
    [
      ["r", "Leitura."],
      ["w", "Escrita."],
      ["x", "Execução."],
      ["-", "Permissão ausente."],
    ],
    "Aplique privilégio mínimo: conceda apenas o acesso necessário.",
  ),
  example(
    "Arquivo de configuração",
    "Permissões rw-r----- indicam três grupos.",
    [
      "Dono: rw-, pode ler e escrever.",
      "Grupo: r--, pode ler.",
      "Outros: ---, nenhum direito.",
      "Confira a função do usuário antes de concluir.",
    ],
  ),
  "Ao ler ls -l, revisar permissões de scripts ou entender proteção de arquivos.",
  q("Símbolo de escrita", "w"),
  task(
    "A permissão de um arquivo é rw-r--r--. Complete a grade de permissões de dono, grupo e outros.",
    "Separe os nove caracteres em três grupos de três.",
    [choice("Outros podem escrever nesse arquivo?", "Não", ["Sim", "Não"])],
    "Dono lê e escreve; grupo e outros apenas leem; ninguém executa.",
    {
      kind: "logic",
      rows: ["Dono", "Grupo", "Outros"],
      cols: ["Ler", "Escrever", "Executar"],
      answer: [
        [true, true, false],
        [true, false, false],
        [true, false, false],
      ],
    },
  ),
  transfer(
    "Um arquivo privado deve ser lido e escrito pelo dono e inacessível ao grupo e outros.",
    q("Permissões em forma rwx de 9 caracteres", "rw-------"),
    "Explique por que retirar escrita e leitura dos outros limita acesso.",
  ),
);

ticket(
  2,
  "Investigar logs de autenticação",
  "Conectar eventos de login e ações da aplicação pela sessão.",
  concept(
    "Logs de sistemas distintos podem usar um identificador comum. Correlacionar eventos significa reunir registros que descrevem partes do mesmo fluxo e ordenar os fatos confirmados.",
    [
      ["Sessão", "Identificador ligado a uma sequência de ações."],
      ["Status", "Resultado registrado de uma ação."],
      ["Linha do tempo", "Ordenação por horário."],
    ],
    "Uma origem diferente pode ser um indício; a conclusão precisa de evidência adicional.",
  ),
  example(
    "Acesso a uma sala",
    "Login de Bia cria sessão S1 às 10:01 e log de arquivo S1 registra leitura às 10:04.",
    [
      "Use sessão S1 para correlacionar os eventos.",
      "Identifique a identidade associada.",
      "Ordene os eventos.",
      "Verifique se a ação era autorizada.",
    ],
  ),
  "Em um laboratório de segurança, use registros de autenticação, aplicação e artefatos para investigar um alerta.",
  q("Qual campo liga os dois registros do exemplo?", "sessão"),
  task(
    "Analise a rede simulada. A exportação indevida foi confirmada no registro de API. Descubra a conta associada e o horário da exportação.",
    "Leia primeiro a ação comprovada, encontre a sessão e procure a mesma sessão no log de login.",
    [
      q("Sessão da exportação", "S72"),
      q("Conta associada", "leo"),
      q("Horário", "11:08"),
    ],
    "A API mostra S72 às 11:08, o log de login indica leo para S72 e o arquivo exportado é relatorio.csv.",
    {
      kind: "net",
      commands: {
        "cat auth.log":
          "11:00 user=ana sessao=S71 OK\n11:04 user=leo sessao=S72 OK\n11:06 user=bia sessao=S73 OK",
        "grep EXPORT api.log": "11:08 sessao=S72 EXPORT status=INDEVIDA",
        "grep S72 auth.log": "11:04 user=leo sessao=S72 OK",
        "grep S72 arquivos.log": "11:08 sessao=S72 arquivo=relatorio.csv",
      },
      required: ["grep EXPORT api.log", "grep S72 auth.log"],
    },
  ),
  transfer(
    "Um registro mostra login negado e nenhum evento subsequente.",
    choice("É prova de exportação de dados?", "Não", ["Sim", "Não"]),
    "Indique quais registros adicionais seriam necessários.",
  ),
);

ticket(
  2,
  "Codificação de dados",
  "Distinguir representação de dados de proteção criptográfica.",
  concept(
    "Uma codificação representa o mesmo dado em outro formato para transporte ou armazenamento. A transformação pode ser revertida por quem conhece o formato. Criptografia usa chaves para proteger dados, e hash tem outro objetivo.",
    [
      ["Hexadecimal", "Representação de valores com dígitos 0–9 e A–F."],
      ["Base64", "Codificação de bytes em texto."],
      ["Criptografia", "Proteção por meio de chaves e algoritmos apropriados."],
    ],
    "Reconhecer o formato ajuda a interpretar registros sem confundir representação com segurança.",
  ),
  example(
    "Bytes em hexadecimal",
    "ASCII de A é 65 decimal, representado por 41 hexadecimal.",
    [
      "A posição 16 do número 41 contribui 64.",
      "O último 1 contribui 1.",
      "65 corresponde a A na tabela ASCII.",
      "Qualquer pessoa com a tabela consegue interpretar o valor.",
    ],
  ),
  "Em logs, redes, arquivos e desenvolvimento, quando dados chegam em formatos diferentes.",
  q("Valor decimal de 41 em hexadecimal", "65", "", "number"),
  task(
    "O laboratório registrou uma sequência hexadecimal 41 42 43. O mapa ASCII fornece 41=A, 42=B, 43=C, 44=D. Decodifique e explique o que representa.",
    "Separe a sequência em bytes, consulte o mapa e reconstrua o texto.",
    [
      q("Texto decodificado", "ABC"),
      choice(
        "A codificação impede leitura por quem conhece o formato?",
        "Não",
        ["Sim", "Não"],
      ),
    ],
    "41 42 43 representa ABC. A codificação pode ser revertida com a informação do formato.",
    board(
      ["Bytes identificados", "Mapeamento", "Resultado", "Conclusão"],
      [
        "Separe os três valores.",
        "Associe cada byte ao caractere.",
        "Escreva o texto.",
        "Explique o que a codificação realiza.",
      ],
    ),
  ),
  transfer(
    "Um token apenas codificado em Base64 contém informação privada.",
    choice("Base64 protege essa informação por criptografia?", "Não", [
      "Sim",
      "Não",
    ]),
    "Explique a diferença entre representar dados e protegê-los.",
  ),
);

ticket(
  2,
  "Relatório de incidente",
  "Construir uma resposta baseada em fatos, evidências e ações de contenção.",
  concept(
    "Um relatório de incidente precisa separar o que foi observado, o que é uma hipótese e as ações tomadas. Registre tempos, sistemas e fontes. As etapas de resposta dependem da política da organização.",
    [
      ["Fato confirmado", "Informação sustentada por evidência."],
      ["Hipótese", "Explicação ainda não comprovada."],
      ["Contenção", "Ação para limitar o impacto."],
      [
        "Correção e recuperação",
        "Tratar a causa e restaurar os serviços de forma verificada.",
      ],
    ],
    "Não atribua uma causa sem evidência. Documente o que ainda falta investigar.",
  ),
  example(
    "Portal de relatórios",
    "Logs confirmam exportação indevida pela sessão S8, mas ainda não indicam como a credencial foi obtida.",
    [
      "Registre a exportação confirmada.",
      "Identifique a sessão e a conta.",
      "Separe a causa do comprometimento como uma hipótese.",
      "Comunique a equipe e siga o procedimento de contenção e investigação.",
    ],
  ),
  "Em equipes de defesa e suporte, para registrar incidentes e comunicar evidências.",
  choice(
    "A exportação confirma automaticamente como a credencial foi obtida?",
    "Não",
    ["Sim", "Não"],
  ),
  task(
    "Log API: 10:20 S8 exportou clientes.csv sem autorização. Login: S8 pertence a ana. Não há evidência de como a sessão foi obtida. Monte um relatório com fatos, hipóteses, contenção e verificação.",
    "Liste fatos antes de propor ações. Identifique uma hipótese que ainda não pode ser afirmada.",
    [
      q("Conta associada à sessão", "ana"),
      q("Arquivo impactado", "clientes.csv"),
    ],
    "Fatos: S8, conta ana, 10:20, exportação de clientes.csv. Causa ainda não comprovada. Siga o procedimento para conter a sessão, preservar registros, investigar, corrigir e recuperar.",
    board(
      [
        "Fatos comprovados",
        "Hipóteses a verificar",
        "Contenção e preservação",
        "Correção e recuperação",
      ],
      [
        "Cite eventos e registros.",
        "O que falta confirmar?",
        "Qual ação prevista e que evidência precisa ser preservada?",
        "Como confirmar a recuperação?",
      ],
    ),
  ),
  transfer(
    "Após corrigir uma falha, os testes de autorização passam e os logs não mostram outros eventos no período verificado.",
    choice(
      "A recuperação deve ser acompanhada de verificação e monitoramento?",
      "Sim",
      ["Sim", "Não"],
    ),
    "Escreva quais fatos você registraria no relatório final.",
  ),
);
const SHOP_SCHEMA = `CREATE TABLE clientes (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, cidade TEXT, ativo INTEGER NOT NULL);
CREATE TABLE pedidos (id INTEGER PRIMARY KEY, cliente_id INTEGER NOT NULL REFERENCES clientes(id), valor INTEGER NOT NULL, status TEXT NOT NULL);
CREATE TABLE produtos (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, preco INTEGER NOT NULL, estoque INTEGER NOT NULL);
INSERT INTO clientes VALUES (1,'Ana','SP',1),(2,'Bia','RJ',1),(3,'Caio','SP',0),(4,'Davi',NULL,1);
INSERT INTO pedidos VALUES (101,1,120,'PAGO'),(102,1,80,'PENDENTE'),(103,2,200,'PAGO'),(104,3,50,'CANCELADO'),(105,2,40,'PENDENTE');
INSERT INTO produtos VALUES (1,'Teclado',120,5),(2,'Mouse',60,10),(3,'Cabo',20,0),(4,'Monitor',900,2);`;
const SHOP_TABLES = {
  clientes: "id INTEGER PK, nome TEXT, cidade TEXT, ativo INTEGER",
  pedidos: "id INTEGER PK, cliente_id INTEGER FK, valor INTEGER, status TEXT",
  produtos: "id INTEGER PK, nome TEXT, preco INTEGER, estoque INTEGER",
};
const sql = (
  answerSql,
  starter = "-- Escreva sua consulta\n",
  ordered = false,
  checkSql = null,
  schema = SHOP_SCHEMA,
  tables = SHOP_TABLES,
) => ({ kind: "sql", schema, tables, answerSql, starter, ordered, checkSql });

ticket(
  4,
  "Tabelas e SELECT",
  "Consultar dados escolhendo as colunas necessárias.",
  concept(
    "Um banco relacional organiza dados em tabelas com linhas e colunas. SELECT recupera informações. Você escolhe quais colunas deseja e a tabela de origem.",
    [
      ["Tabela", "Estrutura de linhas e colunas."],
      ["Linha", "Registro representando uma ocorrência ou entidade."],
      ["Coluna", "Atributo de um registro."],
      ["SELECT / FROM", "Escolhem campos e origem."],
    ],
    "Abra as tabelas no explorador e leia os nomes das colunas antes de escrever a consulta.",
  ),
  example(
    "Itens do jogo",
    "A tabela itens tem id, nome e preco. Queremos id e nome.",
    [
      "Escolha as colunas id e nome.",
      "Defina itens como origem.",
      "Execute a consulta e confira se aparecem duas colunas.",
    ],
    "SELECT id, nome FROM itens;",
  ),
  "Na camada de acesso a dados, em consultas de análise e relatórios.",
  q("Qual palavra identifica a tabela de origem?", "FROM"),
  task(
    "Na tabela clientes, retorne somente as colunas id e nome de todos os registros. Mantenha essa ordem das colunas.",
    "Abra clientes no explorador e identifique as colunas antes de consultar.",
    [q("Quantidade de colunas solicitadas", "2", "", "number")],
    "SELECT id, nome FROM clientes;",
    sql("SELECT id,nome FROM clientes;"),
  ),
  transfer(
    "Você precisa consultar nome e preço da tabela produtos.",
    q("Qual tabela deve aparecer após FROM?", "produtos"),
    "Explique como escolheu as colunas do resultado.",
  ),
);

ticket(
  4,
  "WHERE e operadores",
  "Filtrar registros de acordo com uma condição.",
  concept(
    "WHERE limita as linhas que entram no resultado. A condição pode comparar valores e combinar regras. Textos são escritos entre aspas simples.",
    [
      ["WHERE", "Define o filtro."],
      ["=", "Comparação de igualdade em SQL."],
      ["AND", "Exige ambas as condições."],
      ["OR", "Permite pelo menos uma das condições."],
    ],
    "Teste a consulta e confira se alguma linha que deveria ser recusada foi incluída.",
  ),
  example(
    "Itens em estoque",
    "Queremos nomes de itens com estoque maior que zero e preço menor que 100.",
    [
      "Comece com SELECT nome FROM itens.",
      "Adicione WHERE estoque > 0.",
      "Combine com AND preco < 100.",
      "Confira os itens que satisfazem ambas.",
    ],
    "SELECT nome FROM itens WHERE estoque > 0 AND preco < 100;",
  ),
  "Em filtros de consultas e regras de seleção de dados.",
  q("Qual operador combina condições que devem valer juntas?", "AND"),
  task(
    "Na tabela pedidos, retorne id e valor somente dos pedidos com status PAGO e valor maior ou igual a 100.",
    "Confira as colunas e preveja quais linhas satisfazem as duas condições.",
    [
      q(
        "Quantidade de pedidos que atendem às duas condições",
        "2",
        "",
        "number",
      ),
    ],
    "SELECT id, valor FROM pedidos WHERE status = 'PAGO' AND valor >= 100;",
    sql("SELECT id,valor FROM pedidos WHERE status='PAGO' AND valor>=100;"),
  ),
  transfer(
    "Para buscar produtos de preço menor que 100, incluindo estoque zero, qual condição é suficiente?",
    q("Cláusula de comparação após WHERE", ["preco < 100", "preco<100"]),
    "Explique por que não deve ser incluído outro filtro de estoque se o requisito não pede.",
  ),
);

ticket(
  4,
  "Ordenação e LIMIT",
  "Controlar a ordem e a quantidade de registros retornados.",
  concept(
    "ORDER BY define uma ordenação, podendo ser crescente ASC ou decrescente DESC. LIMIT limita a quantidade de linhas retornadas em SQLite.",
    [
      ["ORDER BY", "Ordena o resultado."],
      ["ASC", "Crescente."],
      ["DESC", "Decrescente."],
      ["LIMIT", "Limite do número de linhas."],
    ],
    "Quando a ordem é necessária, escreva-a explicitamente. Se houver empates, use uma coluna adicional para desempate.",
  ),
  example(
    "Ranking",
    "Consulte os dois maiores valores de pontos.",
    [
      "Selecione nome e pontos.",
      "Ordene por pontos DESC.",
      "Use LIMIT 2 para retornar os dois primeiros.",
    ],
    "SELECT nome, pontos FROM ranking ORDER BY pontos DESC LIMIT 2;",
  ),
  "Em rankings, paginações e consultas dos registros mais antigos ou recentes.",
  q("Qual palavra define ordem decrescente?", "DESC"),
  task(
    "Retorne nome e preco dos dois produtos mais caros, ordenados do mais caro para o mais barato.",
    "Abra produtos e calcule quais dois nomes devem aparecer antes de executar.",
    [q("Nome do produto mais caro", "Monitor")],
    "SELECT nome, preco FROM produtos ORDER BY preco DESC LIMIT 2;",
    sql(
      "SELECT nome,preco FROM produtos ORDER BY preco DESC LIMIT 2;",
      "-- Ordenação e limite\n",
      true,
    ),
  ),
  transfer(
    "Se você precisar primeiro dos produtos mais baratos, qual direção utilizaria?",
    q("Direção da ordenação", "ASC"),
    "Explique o efeito de LIMIT 2 quando a ordenação é invertida.",
  ),
);

ticket(
  4,
  "COUNT, SUM e AVG",
  "Calcular resumos a partir de várias linhas.",
  concept(
    "Funções agregadas calculam um resultado a partir de um conjunto de linhas. COUNT(*) conta registros, SUM soma valores e AVG calcula a média, seguindo as regras de NULL da função.",
    [
      ["COUNT(*)", "Conta linhas."],
      ["SUM(coluna)", "Soma valores não nulos."],
      ["AVG(coluna)", "Calcula a média dos valores não nulos."],
    ],
    "Defina quais linhas participam antes de aplicar a agregação.",
  ),
  example(
    "Vendas",
    "Três vendas têm valores 20, 30 e 40.",
    ["COUNT(*) = 3.", "SUM(valor) = 90.", "AVG(valor) = 30."],
    "SELECT COUNT(*), SUM(valor), AVG(valor) FROM vendas;",
  ),
  "Em relatórios, indicadores e análises de dados.",
  q("Qual função agrega a soma?", "SUM"),
  task(
    "Retorne em uma única linha a quantidade de pedidos PAGO e a soma de seus valores. Use esta ordem: quantidade, soma.",
    "Identifique os pedidos pagos e calcule manualmente quantidade e soma.",
    [q("Soma esperada dos pedidos PAGO", "320", "", "number")],
    "SELECT COUNT(*), SUM(valor) FROM pedidos WHERE status = 'PAGO';",
    sql("SELECT COUNT(*), SUM(valor) FROM pedidos WHERE status='PAGO';"),
  ),
  transfer(
    "Quatro vendas valem 10, 20, 30 e 40.",
    q("Qual AVG(valor) é esperado?", "25", "", "number"),
    "Mostre como a média é calculada e por que devemos filtrar as vendas antes quando necessário.",
  ),
);

ticket(
  4,
  "GROUP BY e HAVING",
  "Agrupar registros e filtrar resultados agregados.",
  concept(
    "GROUP BY reúne linhas que possuem valores iguais em uma coluna. HAVING filtra grupos depois da agregação; WHERE filtra linhas antes do agrupamento.",
    [
      ["GROUP BY", "Forma grupos por um ou mais campos."],
      ["HAVING", "Filtra grupos após calcular agregações."],
      ["COUNT", "Conta elementos de cada grupo."],
    ],
    "Identifique a unidade que cada linha do resultado representa: um pedido, um cliente ou um grupo.",
  ),
  example(
    "Jogadores por guilda",
    "Queremos guildas com pelo menos dois jogadores.",
    [
      "Agrupe os jogadores pela coluna guilda.",
      "Conte cada grupo com COUNT(*).",
      "Use HAVING COUNT(*) >= 2.",
    ],
    "SELECT guilda, COUNT(*) FROM jogadores GROUP BY guilda HAVING COUNT(*) >= 2;",
  ),
  "Em relatórios por categoria, cliente, data ou status.",
  q("Qual cláusula filtra os grupos após a agregação?", "HAVING"),
  task(
    "Retorne status e COUNT(*) dos pedidos, apenas para status com dois ou mais pedidos.",
    "Observe os registros, conte os grupos manualmente e confira a consulta.",
    [q("Quantos status possuem pelo menos dois pedidos?", "2", "", "number")],
    "SELECT status, COUNT(*) FROM pedidos GROUP BY status HAVING COUNT(*) >= 2;",
    sql(
      "SELECT status,COUNT(*) FROM pedidos GROUP BY status HAVING COUNT(*)>=2;",
    ),
  ),
  transfer(
    "Quer contar somente pedidos de valor maior que 50 antes de agrupar por cliente.",
    q("Qual cláusula filtra essas linhas antes do GROUP BY?", "WHERE"),
    "Explique por que WHERE e HAVING atuam em momentos diferentes.",
  ),
);

ticket(
  4,
  "Relacionamentos e INNER JOIN",
  "Combinar registros relacionados de duas tabelas.",
  concept(
    "Bancos relacionais podem guardar entidades em tabelas distintas. Uma chave primária identifica um registro. Uma chave estrangeira pode fazer referência a uma chave em outra tabela. JOIN combina dados relacionados.",
    [
      ["PRIMARY KEY", "Identificador único definido para a tabela."],
      ["FOREIGN KEY", "Referência a um registro associado."],
      ["INNER JOIN", "Retorna combinações que atendem à condição de junção."],
      ["ON", "Especifica como as linhas se associam."],
    ],
    "Antes de fazer uma junção, identifique quais campos representam o mesmo relacionamento.",
  ),
  example(
    "Jogadores e equipes",
    "jogadores.equipe_id aponta para equipes.id.",
    [
      "Selecione jogadores.nome e equipes.nome.",
      "Una jogadores com equipes.",
      "Use ON jogadores.equipe_id = equipes.id.",
      "O resultado combina cada jogador com sua equipe relacionada.",
    ],
    "SELECT j.nome, e.nome FROM jogadores j JOIN equipes e ON j.equipe_id=e.id;",
  ),
  "Em consultas que precisam de dados de entidades relacionadas.",
  q("Qual palavra introduz a condição de junção?", "ON"),
  task(
    "Retorne o ID do pedido e o nome do cliente para todos os pedidos. Use pedidos.cliente_id = clientes.id.",
    "Identifique a chave primária de clientes, a chave estrangeira em pedidos e as duas colunas da saída.",
    [q("Nome da coluna estrangeira em pedidos", "cliente_id")],
    "SELECT p.id, c.nome FROM pedidos p INNER JOIN clientes c ON p.cliente_id = c.id;",
    sql(
      "SELECT p.id,c.nome FROM pedidos p JOIN clientes c ON p.cliente_id=c.id;",
    ),
  ),
  transfer(
    "Você possui tabela produtos e categorias, e produtos.categoria_id referencia categorias.id.",
    q("Qual campo de produtos entra na condição?", "categoria_id"),
    "Escreva a relação entre os dois campos usando nomes das tabelas.",
  ),
);

ticket(
  4,
  "LEFT JOIN e NULL",
  "Entender como encontrar registros sem associação.",
  concept(
    "LEFT JOIN preserva todas as linhas da tabela da esquerda, mesmo quando não existe uma combinação na direita. Nesse caso, os valores da direita podem ficar NULL. Para verificar NULL, use IS NULL.",
    [
      ["LEFT JOIN", "Preserva registros da esquerda."],
      ["NULL", "Representa valor ausente."],
      ["IS NULL", "Verifica ausência de valor."],
    ],
    "Escolha a tabela que precisa ser preservada como esquerda e teste casos sem relação.",
  ),
  example(
    "Usuários sem equipe",
    "Queremos encontrar jogadores que não possuem equipe associada.",
    [
      "Use jogadores como tabela esquerda.",
      "Faça LEFT JOIN com equipes pela chave.",
      "Os jogadores sem equipe têm campos da equipe NULL.",
      "Filtre com IS NULL.",
    ],
    "SELECT j.nome FROM jogadores j LEFT JOIN equipes e ON j.equipe_id=e.id WHERE e.id IS NULL;",
  ),
  "Em relatórios que precisam detectar dados sem correspondência ou pendências.",
  q("Como verificar um valor ausente em SQL?", "IS NULL"),
  task(
    "Liste apenas o nome dos clientes que não possuem nenhum pedido. Preserve clientes com LEFT JOIN e procure ausência de pedido.",
    "Preveja quais clientes aparecem sem pedido antes de executar.",
    [q("Nome do cliente sem nenhum pedido", "Davi")],
    "SELECT c.nome FROM clientes c LEFT JOIN pedidos p ON p.cliente_id=c.id WHERE p.id IS NULL;",
    sql(
      "SELECT c.nome FROM clientes c LEFT JOIN pedidos p ON p.cliente_id=c.id WHERE p.id IS NULL;",
    ),
  ),
  transfer(
    "Um campo cidade pode ter NULL.",
    q("Qual expressão testa se cidade está ausente?", [
      "cidade IS NULL",
      "IS NULL",
    ]),
    "Explique por que um valor NULL representa ausência, diferente de comparar uma cidade com um texto vazio.",
  ),
);

ticket(
  4,
  "INSERT e criação de registros",
  "Inserir uma nova linha com as colunas previstas.",
  concept(
    "INSERT adiciona linhas a uma tabela. Ao listar os nomes das colunas, você especifica quais valores estão sendo fornecidos. Restrições do banco protegem partes do contrato.",
    [
      ["INSERT INTO", "Indica a tabela destino."],
      ["VALUES", "Define os valores da linha."],
      ["PRIMARY KEY", "Identifica a linha de forma única."],
    ],
    "Defina os campos obrigatórios e confira os dados antes de inserir.",
  ),
  example(
    "Cadastro de item",
    "Adicione um item de id 3, nome “Botas”, preço 30.",
    [
      "Especifique a tabela e suas colunas.",
      "Forneça os valores na ordem escolhida.",
      "Execute e consulte a linha gravada.",
    ],
    "INSERT INTO itens (id,nome,preco) VALUES (3,'Botas',30);",
  ),
  "Em operações de cadastro da camada de dados, usando parâmetros para entradas externas.",
  q("Qual comando adiciona uma linha?", "INSERT"),
  task(
    "Insira na tabela produtos um produto com id 5, nome Webcam, preço 150 e estoque 4. O banco será recriado para cada execução.",
    "Especifique colunas e valores correspondentes e confira o registro após inserir.",
    [q("Preço do produto inserido", "150", "", "number")],
    "INSERT INTO produtos(id,nome,preco,estoque) VALUES(5,'Webcam',150,4);",
    sql(
      "INSERT INTO produtos(id,nome,preco,estoque) VALUES(5,'Webcam',150,4);",
      "-- Insira o produto\n",
      true,
      "SELECT id,nome,preco,estoque FROM produtos ORDER BY id;",
    ),
  ),
  transfer(
    "Sua tabela exige id único. Um novo registro tenta usar um id que já existe.",
    choice("A restrição deve recusar a duplicidade?", "Sim", ["Sim", "Não"]),
    "Explique como você verificaria o estado da tabela depois de uma falha de inserção.",
  ),
);

ticket(
  4,
  "UPDATE e alteração seletiva",
  "Modificar apenas os registros previstos no requisito.",
  concept(
    "UPDATE altera valores em linhas existentes. SET especifica os campos e valores novos. WHERE determina as linhas afetadas.",
    [
      ["UPDATE", "Indica a tabela a alterar."],
      ["SET", "Define valores novos."],
      ["WHERE", "Restringe a alteração a registros específicos."],
    ],
    "Antes de executar em um sistema real, confirme quais linhas o filtro seleciona.",
  ),
  example(
    "Estoque",
    "O produto de ID 2 recebeu três unidades de estoque.",
    [
      "Identifique o produto pelo ID.",
      "Use SET estoque = estoque + 3.",
      "Adicione WHERE id = 2.",
      "Consulte o produto e verifique o novo valor.",
    ],
    "UPDATE produtos SET estoque=estoque+3 WHERE id=2;",
  ),
  "Em métodos de atualização do backend e operações de manutenção autorizadas.",
  q("Qual cláusula define o novo valor?", "SET"),
  task(
    "Some 5 unidades de estoque apenas ao produto Cabo, id 3. Mantenha os demais registros exatamente como estavam.",
    "Escreva o filtro e determine o valor inicial e final antes de executar.",
    [q("Estoque esperado do Cabo depois da alteração", "5", "", "number")],
    "UPDATE produtos SET estoque=estoque+5 WHERE id=3;",
    sql(
      "UPDATE produtos SET estoque=estoque+5 WHERE id=3;",
      "-- Atualize apenas o produto indicado\n",
      true,
      "SELECT * FROM produtos ORDER BY id;",
    ),
  ),
  transfer(
    "Você precisa atualizar o status de um pedido id 101.",
    q("Campo que pode ser usado para identificar o pedido", "id"),
    "Explique como verificaria quais linhas serão afetadas antes de uma atualização real.",
  ),
);

ticket(
  4,
  "DELETE e filtros precisos",
  "Remover somente os dados definidos por uma regra.",
  concept(
    "DELETE remove linhas de uma tabela. O filtro WHERE determina as linhas afetadas. Em sistemas reais, a política de exclusão pode exigir histórico, autorização ou outra estratégia.",
    [
      ["DELETE FROM", "Identifica a tabela da exclusão."],
      ["WHERE", "Restringe os registros removidos."],
      ["Verificação", "Comparação do conjunto antes e depois."],
    ],
    "Sempre derive o conjunto de registros do requisito. Nesta bancada, os dados são descartáveis.",
  ),
  example(
    "Sessões antigas",
    "Remover apenas sessões marcadas como expiradas.",
    [
      "Consulte sessões com status EXPIRADA.",
      "Confirme o conjunto de registros.",
      "Execute DELETE com o mesmo filtro.",
      "Verifique que as outras sessões continuam presentes.",
    ],
    "DELETE FROM sessoes WHERE status='EXPIRADA';",
  ),
  "Em operações de remoção autorizadas e ambientes de teste, conforme a regra da aplicação.",
  q("Qual comando consulta os registros antes da remoção?", "SELECT"),
  task(
    "Remova apenas o pedido CANCELADO da tabela pedidos. Preserve todos os outros.",
    "Identifique o status e confirme quais IDs estão no conjunto antes de executar.",
    [q("ID do pedido cancelado", "104", "", "number")],
    "DELETE FROM pedidos WHERE status='CANCELADO';",
    sql(
      "DELETE FROM pedidos WHERE status='CANCELADO';",
      "-- Remova somente os registros cancelados\n",
      true,
      "SELECT * FROM pedidos ORDER BY id;",
    ),
  ),
  transfer(
    "A condição de remoção é status PENDENTE e valor menor que 50.",
    q("Qual operador combina os dois filtros?", "AND"),
    "Escreva como verificaria quais linhas correspondem ao filtro antes de remover.",
  ),
);

ticket(
  4,
  "Transações e consistência",
  "Entender como um conjunto de alterações pode ser confirmado ou revertido.",
  concept(
    "Uma transação reúne operações de banco em uma unidade de trabalho. BEGIN inicia a transação, COMMIT confirma e ROLLBACK desfaz alterações não confirmadas da transação. Isso ajuda a manter consistência.",
    [
      ["BEGIN", "Inicia uma transação."],
      ["COMMIT", "Confirma as mudanças."],
      ["ROLLBACK", "Reverte mudanças da transação."],
    ],
    "Verifique a condição que precisa estar verdadeira antes de confirmar todas as mudanças.",
  ),
  example(
    "Compra de jogo",
    "Uma transação altera estoque e registra a compra.",
    [
      "Inicie a transação.",
      "Execute as operações necessárias.",
      "Se uma regra falhar, reverta as mudanças.",
      "Se tudo estiver correto, confirme a transação.",
    ],
    "BEGIN;\nUPDATE itens SET estoque=estoque-1 WHERE id=2;\nROLLBACK;",
  ),
  "Em operações com várias alterações relacionadas, como registro de venda ou transferência.",
  q("Qual comando desfaz alterações não confirmadas?", "ROLLBACK"),
  task(
    "Faça uma transação que aumente o estoque de Mouse (id 2) em 100. Depois, reverta a transação. A consulta final precisa mostrar a tabela original, com estoque do Mouse igual a 10.",
    "Preveja o estado antes, durante e depois da reversão.",
    [q("Estoque final do Mouse", "10", "", "number")],
    "BEGIN; UPDATE produtos SET estoque=estoque+100 WHERE id=2; ROLLBACK;",
    sql(
      "BEGIN; UPDATE produtos SET estoque=estoque+100 WHERE id=2; ROLLBACK;",
      "-- Implemente a transação e a reversão\n",
      true,
      "SELECT * FROM produtos ORDER BY id;",
    ),
  ),
  transfer(
    "Uma transação deve manter a alteração após todos os testes de consistência passarem.",
    q("Qual comando confirma as mudanças?", "COMMIT"),
    "Explique como você verificaria se era correto confirmar a transação.",
  ),
);

ticket(
  4,
  "Relatório integrado SQL",
  "Construir uma consulta que combina junção, filtros e agregação.",
  concept(
    "Consultas de relatórios podem combinar tabelas, filtros, agrupamentos e ordenação. Comece pela unidade da saída, depois determine quais linhas entram e que cálculo precisa ser realizado.",
    [
      ["Unidade do resultado", "O que cada linha representa."],
      ["JOIN", "Relaciona dados."],
      ["WHERE", "Filtra linhas."],
      ["GROUP BY e SUM", "Agrupam e calculam os valores."],
    ],
    "Construa e teste a consulta em partes, depois compare o resultado completo com uma previsão.",
  ),
  example(
    "Relatório por guilda",
    "Queremos a soma de pontos de jogadores ativos por guilda.",
    [
      "Una as tabelas por identificador.",
      "Filtre jogadores ativos.",
      "Agrupe por guilda e some pontos.",
      "Ordene os resultados pela soma decrescente.",
    ],
  ),
  "Em dashboards e relatórios de backend, para transformar dados relacionados em indicadores.",
  q("Qual função calcula a soma por grupo?", "SUM"),
  task(
    "Retorne nome do cliente e soma dos valores de pedidos PAGO. Inclua apenas clientes que possuem pedidos pagos. Ordene da maior soma para a menor.",
    "Primeiro descubra a relação entre as tabelas. Depois filtre, agrupe, calcule e ordene.",
    [
      q("Total de pedidos pagos de Bia", "200", "", "number"),
      q("Total de pedidos pagos de Ana", "120", "", "number"),
    ],
    "SELECT c.nome, SUM(p.valor) FROM pedidos p JOIN clientes c ON p.cliente_id=c.id WHERE p.status='PAGO' GROUP BY c.id,c.nome ORDER BY SUM(p.valor) DESC;",
    sql(
      "SELECT c.nome,SUM(p.valor) FROM pedidos p JOIN clientes c ON p.cliente_id=c.id WHERE p.status='PAGO' GROUP BY c.id,c.nome ORDER BY SUM(p.valor) DESC;",
      "-- Desenvolva a consulta em partes\n",
      true,
    ),
  ),
  transfer(
    "O relatório agora deve mostrar somente clientes cujo total pago é superior a 150.",
    q("Qual cláusula filtra esse total agregado?", "HAVING"),
    "Descreva como você adicionaria esse critério sem filtrar incorretamente as linhas individuais.",
  ),
);
L.find((x) => x.title === "Transações e consistência").task.workspace.requires =
  ["BEGIN", "UPDATE", "ROLLBACK"];

for (const lesson of L) {
  const cfg = lesson.task.workspace;
  if (cfg?.starter)
    cfg.starter = cfg.starter.replace(/^\s*(?:\/\/|--)[^\n]*\n?/gm, "");
}
