---
id: OP-050
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-024
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-050 — campo motivo do inventario carrega intencao de migracao parcial que nenhuma ferramenta executa nem registra: LOG_PESQUISA.md foi inteiro e nada no preparado diz que se quis so uma secao

## Oportunidade

O campo `motivo` de `research/migracao/inventario-bruto/labs-a.jsonl` instrui, na linha de
`obsidian/labs/crivagem_kummer_altas_dimensoes/LOG_PESQUISA.md`, que *"apenas a secao 'O que
NAO fazer' (licoes com custo real) deve migrar"*, e nenhuma ferramenta do fluxo executa
recorte: `preparar-linhagem.js` grava o arquivo inteiro por invariante (linha 144,
`dest.endsWith(conteudo)`), de modo que a intencao de curadoria desaparece sem deixar rastro
no artefato preparado.

## Por que vale

Medido em T-024: `KUM-log-pesquisa.md` saiu com os 2575 bytes integrais do original e o
cabecalho do preparado nao registra que alguem quis so uma secao. Quem classificar na fase
`migrada` vai ler o documento inteiro sem saber que 3 licoes eram o alvo e o resto e andaime
do rito do loop, que esta sendo descontinuado. E classe, nao caso: reaparece em qualquer lote
onde o classificador tenha escrito recorte no `motivo`, e hoje nada mede quantas linhas do
inventario o fazem. Nao fazer custa a intencao de curadoria de todo o corpus, silenciosamente.

Origem: proposta do executor de T-024 (`outbox/resultado.md` secao 6), recusada como tarefa
pelo `revisor-critico` por nao trazer criterio de morte e por ser do fluxo e nao deste lab —
convertida em oportunidade, que e o destino que o papel manda dar a ela.

## Custo estimado

Baixo para medir, medio para decidir. Medir: varrer os `.jsonl` de
`research/migracao/inventario-bruto/` por linhas `migrar=sim` cujo `motivo` expresse recorte —
uma passada de grep sobre um corpus ja em disco. Decidir e o caro, porque sao duas rotas
excludentes: (a) declarar o `motivo` nao-normativo, e o campo passa a dizer isso; ou (b) tratar
migracao parcial como ato proprio, com papel e ferramenta, sobre o preparado inteiro e com
rastro auditavel — e entao `migrar=sim` com recorte no `motivo` deve ser recusado pela propria
fatia, nao descoberto na execucao.

## Critério de morte

A varredura das fatias de `research/migracao/inventario-bruto/` retorna **zero** linhas
`migrar=sim` cujo `motivo` expresse recorte alem da ja conhecida de `LOG_PESQUISA.md`. Se o
caso for unico em todo o corpus, nao ha classe a corrigir: o defeito e local a T-024 e morre
com a nota nesta oportunidade.

## Busca de duplicata

Buscado em `research/oportunidades/` por `parcial`, `motivo`, `recorte`. `OP-048` e a vizinha
mais proxima e trata de outra coisa — `preparar-linhagem.js` nao filtrar por lab ou populacao,
verificada e nao aplicavel em T-024 porque `labs-a.jsonl` e monopopulacional (13 de 13 linhas
do mesmo lab). `OP-039`/`OP-044` tratam de declaracao epistemologica transcrita, nao de
recorte. Nenhuma duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
