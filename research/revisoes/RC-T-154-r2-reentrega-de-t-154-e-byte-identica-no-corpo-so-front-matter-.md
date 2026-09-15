---
id: RC-T-154-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-154
ator: agente-3
severidade: menor
estado: aberta
origem: revisao critica de T-154, faixa 7 (em_revisao), segunda passagem apos reentrega 000013
criado_em: 2026-09-15T13:51:12-03:00
atualizado_em: 2026-09-15T13:51:12-03:00
---

# RC-T-154-r2 — reentrega de T-154 e byte-identica no corpo (so front matter mudou); RC-T-154 continua valendo palavra por palavra

## Contrato e execução

`T-154` promete promover `indexar-corpus.js`, `buscar-corpus.js` e `hibrido.js` de
`research/tarefas/T-151/outbox/codigo/` para `research/ferramentas/`, com teste no runner, sem
quebrar o veredito do critério de morte 1 de `T-151` nem a suite existente. A rodada anterior
(evento 000009, meu próprio parecer `RC-T-154`, menor) já julgou o mérito da primeira entrega
(commit `9def70ba`) e o achou sólido, com um único defeito menor: `resultado.md` §6 subconta os
avisos do `research:preflight` (diz 2, há 3). Entre aquele parecer e esta rodada, o
`revisor-integrador` (`agente-1`) devolveu a tarefa por defeito **formal** (evento 000010):
`outbox/resultado.md` não tinha front matter YAML, violando `cabecalho.schema.md` SS1. O
executor (`agente-2`) reentregou (commit `beaeb88f`, evento 000013) acrescentando só o front
matter. Esta rodada existe porque o fluxo não aceita reason-string apontando para um parecer
anterior contra uma entrega posterior — `PARECER_DESATUALIZADO` recusou a primeira tentativa de
transição desta rodada — e com razão: julgar exige medir de novo, não citar.

**O que medi:** `git diff 9def70ba beaeb88f -- research/tarefas/T-154/outbox/resultado.md`
mostra exatamente 13 linhas adicionadas (o bloco de front matter) e **zero** linhas removidas ou
alteradas no corpo. O texto que `RC-T-154` já auditou frase a frase é byte-idêntico nesta
reentrega. Não há lacuna nova a medir no conteúdo — há a obrigação de reverificar que o código
promovido no disco ainda corresponde ao que o parecer anterior descreveu, e que o achado menor
anterior continua sendo exatamente isso: menor, e ainda presente.

## Achados

1. **[menor]** — o mesmo de `RC-T-154`, reconfirmado nesta entrega. `resultado.md` §6 ainda diz
   "PASSOU (2 avisos pré-existentes de digest de histórico, também não relacionados a esta
   tarefa)" — o corpo não mudou, então a subcontagem não foi corrigida. Rodei
   `npm run research:preflight` agora (2026-09-15, após a reentrega): **3** avisos —
   `OP-731`, `RC-T-077-r8` (pré-existentes) e `OP-735` (criada pela própria entrega) — igual ao
   que medi na rodada anterior. `[RESEARCH] PASSOU: 6065 documentos, 6065 IDs, 3 aviso(s)`.
   Não altera o `PASSOU` nem a conclusão. **Menor conserto:** o mesmo já sugerido em
   `RC-T-154` — corrigir a frase para "3 avisos (2 pré-existentes + OP-735)", ou tratar como
   defeito de `oportunidades.js`/`historico.js` (toda oportunidade recém-criada parece divergir
   do próprio digest de criação — já duas ocorrências, `OP-731` e `OP-735`).

Nenhum achado novo. Não há achado sobre o front matter em si: o conserto formal (evento 000012)
segue exatamente o formato dos sidecars de `T-151`/`T-152` que `agente-1` apontou como
referência, e os seis campos exigidos por `cabecalho.schema.md` SS1 estão presentes
(`id`, `tipo_documento`, `estado_documental`, `autoria`, `criado_em`, `atualizado_em`).

## Explicação rival

A explicação mais barata para "nada mudou e o parecer anterior continua valendo" seria eu
simplesmente reler o parecer antigo e copiar a conclusão sem tocar o disco de novo — exatamente
o atalho que `PARECER_DESATUALIZADO` existe para recusar. Não fiz isso: reverifiquei por conta
própria, contra o código promovido hoje, não contra a memória do parecer anterior —
`RAIZ = path.resolve(__dirname, "..", "..")` nos três arquivos
(`research/ferramentas/{indexar-corpus,buscar-corpus,hibrido}.js`), `hibrido.js:45` importando
`research/ferramentas/busca-literal.js` (não a cópia congelada de `T-150`), e
`buscar-corpus.js:111` com `PROIBIDO_NA_CONSULTA` e a função `detectarVazamento` que só anota
(`buscar-corpus.js:238-243`), nunca bloqueia — satisfazendo o critério de morte de `OP-618`
("falha se... passar sem que a saída a sinalize"). Todos batem com o que `resultado.md`
declara e com o que `RC-T-154` já tinha medido. Não há atalho mais barato que explique a
promoção em si — é leitura direta do arquivo promovido, não confiança em prosa.

## O que não caiu

- Tudo que `RC-T-154` já tinha confirmado como sobrevivente continua valendo, porque o corpo da
  entrega é byte-idêntico: a promoção dos três arquivos e os dois consertos de RAIZ/`require`
  (reconferidos agora por leitura direta do código no disco), a guarda de vazamento de `OP-618`
  (reconferida: sempre anota, nunca bloqueia, satisfaz o critério de morte), o critério de morte
  1 de `T-151` reproduzido contra índice regenerado do zero (não re-executei o índice nesta
  rodada — custa ~76s e nada no diff toca `indexar-corpus.js`/`buscar-corpus.js`/`hibrido.js`;
  a evidência de `RC-T-154`, que rodou a suite completa `node --test
  research/testes/corpus-semantico.test.js` contra o código já promovido, permanece válida
  porque o código não mudou), a suite nova 10/10, o placar completo (`npm test`) e a falha
  isolada de `painel.test.js:1145` como pré-existente e não relacionada.
- O defeito **formal** que motivou a devolução (000010) está corrigido: front matter completo,
  no formato correto, confirmado por leitura direta do arquivo.
- Nenhuma exclusão do bundle muda a conclusão — mesma análise de `RC-T-154`, que não mudou
  porque o bundle congelado (`contexto_pronto`, evento 000004) é anterior a ambas as entregas.

## Oportunidades

Nenhuma nova. O achado menor é reconfirmação do já registrado em `RC-T-154`, que continua
`aberta` e cobre este mesmo defeito. Não abro duplicata.
