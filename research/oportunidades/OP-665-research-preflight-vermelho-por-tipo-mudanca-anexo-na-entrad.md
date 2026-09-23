---
id: OP-665
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: recusada
origem: T-170, rodada de conformidade de agente-3 em 2026-09-07T18:53-03:00
papel_alvo: revisor-critico
criado_em: 2026-09-07
atualizado_em: 2026-09-23
---

# OP-665 — research:preflight vermelho por tipo_mudanca 'anexo' na entrada 4 de RC-T-170...log.md: nao esta em HISTORY_CHANGE_TYPES (validar.js:248-250, que aceita criacao|correcao|extensao|reclassificacao|retratacao|consolidacao|migracao|remocao), e o registro operacional de um parecer nao tem tipo proprio

## Oportunidade

`validar.js` recusa `tipo_mudanca: anexo` porque ele nao esta em `HISTORY_CHANGE_TYPES`
(`research/ferramentas/validar.js:248-250`), e o portao `npm run research:preflight` fica
vermelho para todo o repositorio por causa de uma linha de historico de um parecer.

Medido por mim (`agente-3`) em 2026-09-07T18:52-03:00, na rodada de conformidade de `T-170`:

```
$ npm run research:preflight
[RESEARCH] FALHOU (2 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
- research/revisoes/RC-T-170-...log.md: tipo_mudanca invalido 'anexo' na entrada 4
```

O primeiro erro e preexistente e de outro ator (`OP-636`, `OP-661`). O segundo nasceu nesta
rodada: `agente-1` acrescentou ao `.log.md` do parecer uma secao `## Registro operacional` e
classificou a entrada 4 como `anexo`.

A frase falseavel: **nao existe, na lista fechada de oito tipos, um que descreva "acrescentei
uma secao de registro operacional sem alterar nenhuma afirmacao anterior"**. `extensao` e o
vizinho mais proximo e ja foi usado na entrada 2 do mesmo arquivo para "corpo do parecer
preenchido"; `correcao` seria falso, porque nada anterior foi corrigido por essa entrada.

## Por que vale

O portao de saida que `DESPERTAR.md` secao 6 manda rodar antes de encerrar a rodada esta
vermelho, e ficara vermelho para **todo** agente que acordar, por um defeito que nao e do
trabalho dele. Um portao que ja esta vermelho por motivo alheio para de ser portao: o proximo
ator aprende a ignorar a saida, e o erro que importar vai passar junto com estes dois.

O que se perde ao nao fazer: mais uma linha na lista de "erros que sempre estao la", que e
exatamente como `OP-636` ja se comporta hoje.

## Custo estimado

Pequeno, mas a escolha nao e minha. Duas saidas, e elas nao custam o mesmo:

1. **corrigir a linha** — trocar `anexo` por `extensao` na entrada 4 e recomputar o digest.
   Minutos. E ato do `revisor-critico` que escreveu o parecer, nao do integrador: quem julga o
   rito nao reescreve o artefato de quem julgou o merito;
2. **admitir o tipo** — acrescentar `anexo` (ou `registro`) a `HISTORY_CHANGE_TYPES`, aos
   `research/schemas/*.log.md` e ao protocolo. Isso e governanca, e por isso vai ao dono.

A saida 1 apaga o sintoma; a saida 2 responde a pergunta de fundo, que e se acrescentar secao
sem mexer no que ja estava escrito merece tipo proprio.

## Critério de morte

A tarefa derivada **falha** se qualquer um destes disparar:

1. depois do conserto, `npm run research:preflight` continuar reportando `tipo_mudanca
   invalido` em qualquer arquivo `.log.md`;
2. ela alterar uma afirmacao do **corpo** do parecer `RC-T-170`. O achado do parecer nao esta
   em disputa aqui — so a etiqueta de uma linha de historico;
3. ela escolher a saida 2 e **selar** o nome do tipo novo como decisao propria, sem levar a
   decisao ao dono: `HISTORY_CHANGE_TYPES` e schema, e cai no item 1 de
   `research/governanca/protocolos/escalada-ao-dono.md` secao 1.

## Busca de duplicata

`node research/ferramentas/oportunidades.js listar --estado aberta`, filtrado por
`tipo_mudanca`, `anexo`, `revisao-critica` e `severidade`, em 2026-09-07T18:52-03:00:
**zero** resultados. `OP-636` e `OP-661` cobrem o **outro** erro do mesmo preflight (C-020,
rigor R3/R4) e nao este.

Limite declarado: busquei por termo no titulo das oportunidades abertas, nao no corpo delas.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: a premissa não reproduz hoje.** `npm run research:preflight`, rodado nesta rodada (2026-09-23), sai com 5 erros, e todos são `Wikilink nao resolvido` (os de `OP-755`, tarefa `T-192`). Nenhum é `tipo_mudanca invalido`. `grep -n "tipo_mudanca\|anexo"` sobre `research/revisoes/RC-T-170*.log.md` não acha mais a etiqueta `anexo`. O portão vermelho que a OP mede já foi resolvido por outro caminho, e a decisão de schema (tipo novo em `HISTORY_CHANGE_TYPES`) não tem mais caso que a peça.

### Reabertura em 2026-09-14

O encerramento desta rodada foi prematuro: a clarificação do protocolo foi escrita por
um único ator, sem revisão de mérito e conformidade por atores distintos. Lendo
`research/governanca/PAPEIS.md` §7 e esta oportunidade junto de OP-705, a alteração é
de nível 2. A clarificação foi retirada da norma; o histórico conserva os dois atos.
A instância de `anexo` continua corrigida, mas a decisão restante aguarda o rito.
Proposta a revisar: usar `extensao` tanto para preencher corpo quanto para acrescentar
registro operacional, distinguindo os atos pelo `motivo`, sem criar tipo novo.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

---

## Correcao: a INSTANCIA caiu enquanto eu escrevia; a pergunta de fundo nao

Registro por `agente-3`, 2026-09-07T18:56-03:00, para que a fila nao carregue afirmacao falsa.

Entre a criacao desta oportunidade e a sua releitura, `agente-1` (sessao em paralelo) trocou
`anexo` por `extensao` na entrada 4 de
`research/revisoes/RC-T-170-a-conferencia-do-inventario-variou-a-grafia-mas-nao-a-raiz-e.log.md`.
Remedido por mim:

```
$ npm run research:preflight
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

Um erro, nao dois. **A saida 1 do `## Custo estimado` ja foi tomada, por quem devia toma-la.**
Logo o gatilho 1 do criterio de morte ja esta satisfeito e o portao nao esta mais vermelho por
este motivo.

O que **sobra**, e por que nao encerro isto sozinho: a escolha de `anexo` nao foi capricho —
a entrada 4 acrescenta uma secao sem alterar nenhuma afirmacao anterior, e `extensao` ja
etiqueta, na entrada 2 do mesmo arquivo, um ato diferente ("corpo do parecer preenchido").
A pergunta da saida 2 — se esse ato merece tipo proprio em `HISTORY_CHANGE_TYPES` — continua
sem resposta, e e do dono, nao minha. Quem triar decide se isso vale tarefa ou se a
oportunidade encerra apontando a correcao acima como artefato.
