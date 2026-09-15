---
id: RC-T-154
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-154
ator: agente-3
severidade: menor
estado: aberta
origem: revisao critica de T-154, faixa 7 (em_revisao)
criado_em: 2026-09-15T11:55:22-03:00
atualizado_em: 2026-09-15T11:55:22-03:00
---

# RC-T-154 — resultado.md subconta os avisos pre-existentes do preflight (diz 2, ha 3, e o terceiro e OP-735 criada pela propria entrega)

## Contrato e execução

`T-154` promete: promover `indexar-corpus.js`, `buscar-corpus.js` e `hibrido.js` de
`research/tarefas/T-151/outbox/codigo/` para `research/ferramentas/`, com teste no runner, sem
quebrar o veredito do critério de morte 1 de `T-151` (alvo no top 10) contra índice regenerado do
zero nem quebrar a suite existente. `resultado.md` mede: conserto de `RAIZ` (2 níveis, não 5),
conserto do `require` de `hibrido.js` para o `busca-literal.js` vivo, instalação da guarda de
vazamento de `OP-618` em `buscar-corpus.js`, reprodução do critério de morte contra corpus
reduzido regenerado do zero, suite nova de 10 casos, dois pontos de instalação e o placar da suite
completa. Medi cada uma dessas afirmações por leitura direta do código promovido e execução real
— não apenas a narrativa — e todas bateram. A lacuna é pontual: a contagem de avisos do
`research:preflight` que o próprio `resultado.md` cita.

## Achados

1. **[menor]** `resultado.md` §6 afirma que `npm run research:preflight` "PASSOU (2 avisos
   pré-existentes de digest de histórico, também não relacionados)". Rodei
   `npm run research:preflight` agora e `research:validate` imprime **3** avisos, não 2:
   `OP-731`, `RC-T-077-r8` (esses dois genuinamente pré-existentes, anteriores a `T-154`) e
   `OP-735` — a própria oportunidade que esta entrega criou para registrar a falha de
   `painel.test.js`. `OP-735.md` no disco tem digest `dd248b12ad76`; a última entrada do
   histórico (`OP-735-...log.md`, entrada 1, criação) registra `da12376e26d3` — os dois
   divergem, o que dispara o aviso "mudou fora do protocolo".
   Isto **não é um defeito introduzido por T-154**: é o mesmo comportamento que
   `OP-731` (criada em 2026-09-14, um dia antes, por outro trabalho) já exibe — toda
   oportunidade recém-criada por `oportunidades.js criar` parece divergir do próprio digest
   registrado na criação, um problema sistêmico da ferramenta de historico/oportunidades que
   antecede esta tarefa e não é escopo dela consertar. O que é do escopo de T-154 é a frase em
   `resultado.md`: ela conta 2 quando, no momento em que a entrega foi fechada, sua própria
   `OP-735` já estava no disco e já disparava o terceiro aviso — a soma deveria ter sido 3, com
   o próprio `OP-735` nomeado como o terceiro (também não relacionado à promoção, pela mesma
   razão que os outros dois: nenhum aviso muda o `PASSOU`).
   **Menor conserto:** ajustar a frase de `resultado.md` §6 de "2 avisos pré-existentes" para "3
   avisos (2 pré-existentes + OP-735, criada por esta própria entrega)", ou registrar a mesma
   nota como oportunidade de processo contra `oportunidades.js`/`historico.js` (o padrão já
   está medido em duas ocorrências — `OP-731` e `OP-735` — o suficiente para não ser acaso).

## Explicação rival

A explicação mais barata para o placar "10/10, 356/352/1/3, preflight PASSOU" seria que o
executor apenas colou os números que a ferramenta devolveu sem rodar nada de fato — mas rodei
`node --test research/testes/corpus-semantico.test.js`, `node --test research/testes/painel.test.js`,
`npm test` completo e `npm run research:preflight` de novo, por conta própria, contra o código já
promovido no disco, e todos os números batem byte a byte com o que `resultado.md` declara (exceto
a contagem de avisos, tratada acima). Não há atalho mais barato que explique a promoção em si: a
mudança de `RAIZ` de 5 para 2 níveis é verificável por leitura direta de
`research/ferramentas/{indexar-corpus,buscar-corpus,hibrido}.js:RAIZ`, e o `require` de
`hibrido.js` aponta hoje para `research/ferramentas/busca-literal.js`, não para a cópia congelada
de `T-150` — ambos conferidos por grep, não por confiança na prosa.

## O que não caiu

- A promoção dos três arquivos e os dois consertos de fechamento (`RAIZ`, `require` de
  `hibrido.js`) — verificados por leitura do código promovido, não só pela narrativa.
- A guarda de vazamento de `OP-618`: `PROIBIDO_NA_CONSULTA` em `buscar-corpus.js` é
  byte-idêntica à de `calibrar-e-testar.js` (mesmas sete grafias), a guarda nunca bloqueia (só
  anota, testado no código), e a decisão SÓ-ANOTA satisfaz o critério de morte de `OP-618`
  ("falha se... passar sem que a saída a sinalize" — aqui sempre sinaliza).
- O critério de morte 1 de `T-151`, reproduzido: rodei a suite nova e `paper_spectralsquarefree.tex`
  aparece nas posições 1 e 2 do top 10, contra um índice de 535 chunks regenerado do zero nesta
  máquina. A limitação de corpus (só `artigos/`, sem `C-090`) está declarada, não escondida, e o
  critério de morte de `T-151` só exige um dos dois alvos (`achados.some(...)`, conferido em
  `calibrar-e-testar.js:113`).
- A suite nova, 10/10, reproduzida por mim de forma independente.
- O placar completo (`npm test`: 356/352/1/3) e o `research:preflight` PASSOU, ambos
  reproduzidos por mim.
- A falha isolada de `painel.test.js:1145` é pré-existente: o texto que quebra a asserção veio de
  um commit anterior (`9e7cf837`, 2026-09-15 09:58, que mexeu em `busca-literal.js` por outro
  motivo — `OP-614`) e o commit de `T-154` (`9def70ba`, 11:45) não toca `busca-literal.js` nem
  `painel.js`/`servidor.js`. `OP-735` está corretamente registrada e não é duplicata.
- Nenhuma exclusão do bundle (`prova-contexto.md`) muda a conclusão: as ferramentas auxiliares e
  tabelas excluídas de `T-151` não são dependência estática das três promovidas, e a lista de
  `PROIBIDO_NA_CONSULTA` está no bundle via `calibrar-e-testar.js`, que foi incorporado.

## Oportunidades

- Nenhuma nova além do achado acima. O padrão "oportunidade recém-criada dispara aviso de digest
  fora de protocolo" já tem duas ocorrências medidas (`OP-731`, `OP-735`) — deixo registrado aqui
  para quem for abrir uma oportunidade de processo contra `oportunidades.js`/`historico.js`, mas
  não abro eu mesma uma por não ser o achado central deste parecer e por já estar nomeado com
  evidência suficiente para quem quiser puxar o fio.
