---
id: RC-T-171
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-171
ator: agente-3
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-09-17T15:54:05-03:00
atualizado_em: 2026-09-17T15:54:05-03:00
---

# RC-T-171 — T-171: Par 6 verificado por reproducao independente, nenhum achado sobrevive

## Contrato e execução

Prometido (`tarefa.md`): instalar em `validateNormVsCode` um sexto par que compare a enumeração
de `estado` do schema de oportunidade (`research/schemas/oportunidade.schema.md`) contra
`OPPORTUNITY_STATES` de `validar.js` e `STATES` de `oportunidades.js`, e reprovar quando
divergirem. Critério de morte: falha se uma divergência plantada numa das três listas não
derrubar `validar.js`, ou se o par reprovar a árvore intacta.

Medido por mim, com execução própria, não confiando nos números do `resultado.md` como dado:

- **Diff real, não só descrito.** `grep -n "Par 6" research/ferramentas/validar.js` confirma o
  bloco no arquivo vivo (linhas 759–784), fora de qualquer laço — mesmo padrão dos Pares 1–5, não
  aninhado dentro do `for` do Par 5 que o precede.
- **As três listas batem hoje.** `grep -n "^estado:"` no schema devolve
  `<aberta|aceita|em_tarefa|sem_desfecho|recusada|encerrada>`; `OPPORTUNITY_STATES` (`validar.js:259`)
  e `STATES` (`oportunidades.js:57`) têm exatamente os mesmos seis valores.
- **Árvore intacta passa.** `node research/ferramentas/validar.js` → `PASSOU: 6228 documentos,
  6228 IDs` (a diferença para os 6226 do `resultado.md` é deriva natural de novos documentos
  criados depois da entrega, não regressão).
- **Divergência plantada reprova, e com a mensagem certa.** Plantei eu mesmo `"fantasma_verify"`
  em `OPPORTUNITY_STATES` (`sed` direto no arquivo vivo), rodei `validar.js` e obtive
  `FALHOU (1 erro(s))` — `estado de oportunidade 'fantasma_verify' ausente de: schema
  (research/schemas/oportunidade.schema.md), STATES (oportunidades.js)`. Isso reproduz
  exatamente o padrão da corrida 1 do `resultado.md` (falta simultânea nas duas listas que não
  receberam o plantio). Revertido por cópia do backup; `sha256` do arquivo pós-reversão
  (`7f10fcfd9150938ab4c60a7933c29b0e106458e57b310d5139c8db90aeb06559`) bate byte a byte com o
  "DEPOIS" que o `resultado.md` declara.
- **Sem regressão.** `npm test` completo, árvore intacta: `tests 360, pass 357, fail 0, skipped 3`
  — os três mesmos `skipped` que o `resultado.md` já nomeia (visualizador legado e CLI de
  registry só existentes em `legacy/`). Números idênticos aos declarados.
- **Sem `require` circular.** `grep -n "require(" research/ferramentas/oportunidades.js` não
  acha `validar.js`; o `require("./oportunidades.js")` dentro da função é o mesmo padrão já usado
  por `validateDefectClass` (que já requeria o mesmo módulo antes desta entrega), e o topo de
  `oportunidades.js` não roda efeito colateral no `require` — só declara constantes.
- **Pergunta 10 (exclusão do bundle).** `bundle/prova-contexto.md` lista dez `.js` excluídos, todos
  dependências estáticas de `validar.js`/`oportunidades.js` alheias ao objetivo. Busquei os três
  fragmentos de string do enum (`"aberta", "aceita", "em_tarefa"` e variações) em todo
  `research/ferramentas/*.js`: a única terceira cópia hardcoded do conjunto completo seria uma
  quarta fonte de verdade, e não existe nenhuma — `despertar.js` e `evidencia.js` só citam a
  lista em comentário, e `propor.js:207` faz uma comparação posicional contra os mesmos valores,
  não mantém uma lista paralela. Nenhuma exclusão do bundle esconderia uma quarta lista.
- **Pergunta 9.** A única afirmação de ausência é "nenhuma outra linha do arquivo mudou" — não é
  ausência de citação bibliográfica, é fato de diff, e o diff que confirmei acima sustenta.

Nenhuma lacuna entre o prometido e o medido.

## Achados

Nenhum. Tentei ativamente derrubar a entrega — reexecutando as quatro corridas do critério de
morte com meu próprio plantio (não o deles), conferindo as três listas fonte por fonte, rodando
a suíte inteira e checando a lista de exclusões do bundle contra uma varredura de string por todo
`research/ferramentas/` atrás de uma quarta cópia oculta do enum — e nada sobreviveu como defeito.
`severidade: menor` no front matter é o piso da ferramenta (não há valor "sem achado"); não há
item de conserto a listar.

## Explicação rival

A explicação mais barata para "as quatro corridas bateram" seria que o par nunca roda de fato —
por exemplo se `enumeracaoDe` devolvesse `null` e o bloco inteiro fosse pulado em silêncio (o
código faz essa guarda, igual aos Pares 1–5). Excluída por execução própria: plantei uma
divergência que **eu** escolhi (não a do `resultado.md`) e ela foi pega, com a mensagem certa
nomeando a lista que ficou para trás — isso só acontece se o comparador estiver de fato ativo e
lendo as três fontes reais, não uma cópia congelada ou um caminho morto.

## O que não caiu

As duas pontas do critério de morte sobrevivem à tentativa de refutação: o par não reprova a
árvore intacta (confirmado por execução própria) e reprova qualquer uma das três divergências
unilaterais (confirmado plantando uma divergência própria, distinta das três do relato, com o
mesmo resultado). A reversão é verificável por hash, não só por alegação. `npm test` completo
bate número a número com o declarado. Não há `outbox/propostas.md` nesta entrega para confirmar.

## Oportunidades

Nenhuma nova. `resultado.md` já registra, nas próprias limitações, que os Pares 1–5 tampouco têm
teste unitário dedicado em `research/testes/` — se isso virar exigência, é mudança que atinge os
seis pares juntos, não só o instalado aqui; não abro oportunidade separada para não duplicar o
que a própria entrega já nomeou.
