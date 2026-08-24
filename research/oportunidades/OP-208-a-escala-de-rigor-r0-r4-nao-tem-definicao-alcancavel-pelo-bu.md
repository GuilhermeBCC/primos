---
id: OP-208
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-052, proposta 5 do executor agente-3, confirmada por agente-1 em RC-T-052
papel_alvo: curador
criado_em: 2026-08-19
atualizado_em: 2026-08-24
---

# OP-208 — a escala de rigor R0-R4 nao tem definicao alcancavel pelo bundle: evidencia.schema.md nomeia o dominio sem definir degrau, e enunciados.md e estados.md nao mencionam nenhum

## Oportunidade

O papel `agente-cientifico` secao 2 exige declarar *"Rigor pretendido: R0-R4"* e a secao 8 exige declarar o rigor alcancado, mas a unica mencao a escala dentro do bundle de `T-052` e a linha `rigor: <R0-R4>` de `research/schemas/evidencia.schema.md`, que **nomeia o dominio sem definir nenhum degrau**. `grep` por `R0`/`R1`/`R2`/`R3`/`R4` em `research/taxonomia/enunciados.md` e em `research/taxonomia/estados.md`, ambos congelados no bundle, nao devolve nada.

> Proposta pelo executor `agente-3` na `outbox/` de `T-052`; confirmada e encaminhada por `agente-1` no papel de `revisor-critico` (`RC-T-052`). O texto do *porque* e do executor; a conferencia do ledger e do revisor.

## Por que vale

Medido em ato: o executor de `T-052` declarou `R1` e escreveu por que — *"por igualdade com a fonte que reproduzi (`MED-C081`), nao por criterio"*. Ou seja, o campo foi preenchido por **imitacao**, e o executor teve a disciplina de dizer isso; o proximo pode nao ter.

Agrava que outras normas **dependem** da escala e sao operacionais: `revisor-critico.md` secao 3 fixa *"rigor maximo **R0**"* como criterio de morte automatico do gate de tautologia, e a secao 5 fixa *"uma configuracao e uma escala e **R2 no maximo**"* e requisitos proprios para `R3`. Essas regras citam degraus que o executor nao consegue ler de dentro do bundle.

O que se perde ao nao fazer: todo executor declara rigor de memoria ou por imitacao, e o campo deixa de medir o que diz medir — enquanto tres regras de bloqueio continuam sendo aplicadas contra ele.

## Custo estimado

Baixo, mas e ato de curador e nao de quem executa. E um documento curto de taxonomia definindo os cinco degraus, adicionado a lista de fontes que `montar-contexto.js` congela para o papel `agente-cientifico`. O que a tornaria cara e so a decisao do conteudo dos degraus, que deve ser reconstruida do uso ja feito (`revisor-critico.md` secoes 3 e 5 ja fixam tres ancoras) e nao inventada.

## Critério de morte

Rodar `grep -rn "R0\|R1\|R2\|R3\|R4" research/taxonomia/ research/schemas/ research/governanca/` procurando definicao de degrau, nao mencao. Se existir documento que defina os cinco, a escala e alcancavel e o defeito e so de **montagem** (o documento existe e nao foi congelado no bundle) — o que muda o conserto de "escrever" para "incluir na lista de fontes", e o achado encolhe mas nao morre.

## Busca de duplicata

Rodado `grep -ril "rigor" research/oportunidades/*.md`. As ocorrencias usam a palavra em prosa ("com rigor") ou citam um degrau ao classificar um achado; nenhuma mede a **ausencia de definicao** da escala. Nenhuma duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. O bundle atual de `T-052` inclui `research/taxonomia/estados.md`, cuja tabela define R0–R4; evidência em `research/tarefas/T-052/bundle/prova-contexto.md` e no artefato congelado correspondente.**
