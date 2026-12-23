# Oficina 404 — Jornada Dev

Plataforma de aprendizagem criada integralmente por inteligência artificial (IA), sob direção de Lucas Gabriel, para praticar lógica, programação Java, cibersegurança e SQL.

## O que tem na Oficina

- 68 tickets em cinco trilhas, com conceito, exemplo, aplicação, prática, verificação e retrospectiva.
- Bancadas especializadas: editor Java com testes e debugger didático, SQLite real com editor SQL, terminais simulados, quadro de planejamento, grade lógica, firewall e explorador de projetos.
- Rafa, tech lead guiado, caderno de estudos e progressão.
- Introdução opcional de cibersegurança (nível zero): nove microaulas, oito temas básicos, exemplos e terminal fictício. Rascunho local.
- Painel Hoje com tarefas pendentes, mapa por trilha, histórico de notas reais e modo foco.
- Revisões abertas com 68 novos cenários e perguntas personalizadas a partir dos pareceres da IA.
- Avaliação rigorosa por JSON: exporte o envio, anexe-o ao ChatGPT e importe o parecer devolvido. O próximo ticket é liberado após aprovação.
- Sincronização por conta com Supabase; modo local e backup JSON também disponíveis.

## Executar localmente

Abra o arquivo `index.html` no navegador. O projeto é independente de instalação e inclui os recursos do editor, banco de treino e cliente Supabase.

Para reconstruir o arquivo de distribuição com Node.js:

```sh
npm run build
npm test
```

## Publicar no GitHub Pages

1. Envie este repositório para o GitHub.
2. Em Settings → Pages, selecione **Deploy from a branch**, branch `main` e pasta `/ (root)`.
3. Salve e abra o endereço publicado.

GitHub Pages é hospedagem estática. A sincronização usa a integração Supabase configurada em `src/cloud-config.js` com uma chave publicável, sujeita a políticas RLS por usuário. A migração SQL está em `supabase/migrations`. Os arquivos de progresso e pareceres são dados pessoais e devem ficar fora do Git.

## Como concluir um ticket

Faça todas as etapas, execute os testes, escreva como resolveu e complete a autoavaliação. Na retrospectiva, baixe o arquivo de envio e anexe-o a uma conversa do ChatGPT. Siga as instruções presentes no JSON. Importe o parecer gerado pela IA; o aplicativo verifica o ticket, a versão do envio e os critérios de aprovação. O histórico permanece no caderno.

## Sincronização

Selecione **Nuvem**, crie sua conta, confirme o e-mail e entre com a mesma conta no computador e no celular. Anotações, respostas, exercícios, avaliações e progresso são sincronizados por ticket. O backup JSON pode ser exportado e restaurado a qualquer momento. O armazenamento local permanece disponível quando a conexão não está ativa.

## Tecnologias

JavaScript, HTML e CSS. CodeMirror para os editores, sql.js (SQLite) para consultas e Supabase Auth/Postgres para sincronização. O ambiente Java executa um subconjunto didático da linguagem; não substitui uma JVM completa. Os laboratórios de ciber operam somente com dados e máquinas fictícios.

As licenças dos componentes estão em `licenses/`.
