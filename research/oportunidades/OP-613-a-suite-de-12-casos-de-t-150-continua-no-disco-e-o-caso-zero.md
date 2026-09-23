---
id: OP-613
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-152 (proposta 5 do executor, confirmada por agente-3; mutante reexecutado por caminho proprio nesta rodada)
papel_alvo: revisor-critico
criado_em: 2026-09-05
atualizado_em: 2026-09-23
---

# OP-613 — a suite de 12 casos de T-150 continua no disco e o caso zero-vem-com-atestado aprova mutante que nunca buscou nada

## Oportunidade

`research/tarefas/T-150/outbox/codigo/teste-busca-literal.js` continua no disco, dentro da outbox
de uma tarefa `bloqueada`, e ja foi citado como evidencia de **12/12**. O caso que **nomeia o
contrato** da ferramenta — `zero-vem-com-atestado` — nao distingue atestado honesto de atestado
fabricado: um `buscar` que sempre devolve zero com atestado inventado tira **10/12** ali, e esse
caso **passa**. Enquanto o arquivo estiver no disco sem errata, qualquer releitura futura de
`T-150` toma o `12/12` como doze medicoes independentes.

## Por que vale

**Tres atores mediram o mesmo mutante, por caminhos separados.** `RC-T-150` (Rival B, `agente-1`),
o executor de `T-152` e o revisor de merito de `T-152` (`agente-3`, esta rodada): o mutante
*"sempre zero, atestado forjado"* tira 10/12 na suite antiga com `zero-vem-com-atestado`
aprovando.

**A suite nova recusa o mesmo mutante — e isso e o que torna o passivo visivel, nao o que o
apaga.** Medido nesta rodada contra `research/testes/busca-literal.test.js` (15 casos), com a
ferramenta espelhada num diretorio proprio:

| mutante | placar na suite nova |
|---|---|
| `buscar` sempre zero com atestado forjado | **8/15**, e o caso `[anti-trapaca]` reprova |
| `buscar` mentiroso **so na consulta alvo**, delegando o resto | 11/15, e o `[anti-trapaca]` **passa** (pego por paridade e regressao) |
| `auditarGrep` aprova tudo | 10/15 |
| `auditarGrep` recusa tudo, sem correcao | 10/15 |
| `auditarGrep` recusa tudo, correcao ingenua | 13/15 |

A segunda linha e o limite que fica: a checagem anti-trapaca nova mata o mentiroso **total**, nao
o mentiroso **por consulta** — que e exatamente a forma do defeito real de `OP-606`.

**O que se perde ao nao fazer.** O achado 5 de `RC-T-150` pediu a errata do `0/12 vs 12/12`; ela
nao existe. Duas leituras erradas continuam disponiveis no disco: que os 12 casos sao 12 medicoes
independentes, e que o caso que nomeia o contrato prova o contrato.

## Custo estimado

**Baixo.** Uma errata no `resultado.md` de `T-150` (ou um documento de errata apontado por ele)
dizendo o placar em duas colunas — casos que medem o defeito × casos que medem funcionalidade
ausente — e apontando `research/testes/busca-literal.test.js` como o lugar onde o caso do contrato
foi consertado. **Nao** propor editar a outbox de `T-150`: e artefato de outra tarefa, e `T-150`
esta `bloqueada`.

## Critério de morte

A tarefa derivada **falha** se:

1. o mutante deixar de tirar 10/12 na suite antiga — se `zero-vem-com-atestado` ja reprovar
   atestado forjado, a premissa cai e nao ha passivo; ou
2. a errata nao mudar leitura nenhuma, isto e, se `resultado.md` de `T-150` ja disser o placar em
   duas colunas em algum lugar que o leitor alcance; ou
3. a rota escolhida exigir escrever na outbox de `T-150` — nesse caso o conserto e proibido como
   escrito e a tarefa volta reescopada, porque outbox de tarefa alheia nao e area de trabalho.

## Busca de duplicata

Buscado por `npm run research:buscar` em `research/oportunidades` (1231 arquivos) pelos termos
`zero-vem-com-atestado`, `mutante`, `12/12`, `anti-trapaca`: **zero ocorrencias** antes desta. O
achado 5 de `RC-T-150` esta em `research/revisoes/`, que e parecer e nao fila — e o parecer ja foi
`resolvida`, entao ele nao alcanca mais ninguem pela rota de oportunidades. **Nao ha duplicata**;
esta oportunidade existe justamente porque o achado 5 nao tinha onde morar depois de o parecer
fechar.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova. A errata do placar 12/12 cai na outbox de `T-150`, e a morte desta OP proíbe outra tarefa escrever lá (ramo 3). `T-150` está `bloqueada` e a causa dela (`OP-606`) foi recusada nesta rodada, então ela vai ao `diretor` no degrau 8. Se for reaberta, a errata vai na reentrega. Se for cancelada, esta OP volta à fila. **Não criar tarefa derivada enquanto `T-150` estiver viva.**

Seis perguntas: (1) vivo pela leitura: o mutante tira 10/12; (2) morte observável; (3) suíte existe; (4) sem duplicata; (5) conserto nomeado (errata em duas colunas); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
