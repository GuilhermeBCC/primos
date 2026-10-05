---
id: OP-830
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: Z-094 (promovido pelo zelador agente-2); achado em T-218 outbox/propostas.md proposta 3, outbox/tabelas/versao-scanner-validada.csv (5 linhas blob AUSENTE)
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# OP-830 — 5 linhas 'o original declara:' das linhagens CTB (CTB-N-001, CTB-P-001, CTB-ANALISE-CUN, CTB-RELATORIO-C035, CTB-VERIFICACAO-CUN) entraram em 006e821b sem ferramenta rastreada que escreva a string; proveniencia a registrar nas linhagens

## Oportunidade

As 5 linhas `o original declara:` de CTB-ANALISE-CUN, CTB-RELATORIO-C035, CTB-VERIFICACAO-CUN,
CTB-N-001 e CTB-P-001 (`grep AUSENTE research/tarefas/T-218/outbox/tabelas/versao-scanner-validada.csv`,
5 linhas) entraram no commit `006e821b` (2026-08-10, "Piloto de migração: linhagem
crivo_tensorial_bridge em fase `preparada`"), e nenhuma ferramenta rastreada naquele commit contém
a string: `git grep -l "original declara" 006e821b -- '*.js'` volta vazio, e `git ls-tree -r
--name-only 006e821b research/ferramentas` lista 11 arquivos, sem `preparar-linhagem.js`. `git log --all -S "original declara" -- research/ferramentas lib bin`
tem como commit mais antigo `56575149` [relato: hash curto impresso por esse `git log` nesta rodada] (2026-08-10 22:42:43 -0300, "Replica o piloto na linhagem
inevitabilidade"), que **cria** `research/ferramentas/preparar-linhagem.js` (156 linhas, `git show
--stat 56575149`) 18 minutos depois de `006e821b` (22:24:38), e não é ancestral dele (`git
merge-base --is-ancestor` falha). Hipótese, não verificada: as 5 linhas CTB vieram de uma versão
ainda não commitada da mesma ferramenta, ou foram escritas à mão no piloto; a proveniência não está
registrada nas linhagens.

Promovida da zeladoria (`Z-094`) pelo zelador `agente-2`: o que falta é registro de proveniência em
`research/linhagens/ctb/` (artefato de linhagem, não ferramenta do fluxo), cuja escrita é do
`revisor-integrador`; nenhum arquivo de ferramenta muda.

## Por que vale

Sem a nota, quem regenerar ou auditar essas 5 linhas (OP-819) as atribui a uma versão do scanner que
não as escreveu.

## Custo estimado

Baixo: uma nota datada em cada destino CTB (ou na auditoria do piloto), mais o `.log.md`.

## Critério de morte

Morre se alguma ferramenta rastreada ancestral de (ou igual a) `006e821b` escrever a linha; a
medição desta rodada (acima) diz que não há, então o que resta é registrar a proveniência, não
achá-la em git.

## Busca de duplicata

`grep -l "006e821b" research/oportunidades/*.md`: só esta OP. OP-819 trata a regeneração das linhas,
não a proveniência destas 5.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
