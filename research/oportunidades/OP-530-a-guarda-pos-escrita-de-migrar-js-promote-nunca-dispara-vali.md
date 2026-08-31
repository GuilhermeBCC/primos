---
id: OP-530
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: RC-T-128, achado 1, reproduzido em raiz temporaria
papel_alvo: agente-cientifico
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# OP-530 — a guarda pos-escrita de migrar.js promote nunca dispara: validateResearch RETORNA o veredito e o retorno e descartado, entao promocao que deixa o repositorio invalido nao e desfeita

> Forcada para a fila de oportunidades com `--forcar-op true`, contra o roteamento por titulo.
> O roteador viu `migrar.js` e mandou para a zeladoria; isto nao e item de zeladoria: e o achado
> bloqueante de `RC-T-128` e a `--oportunidade` que a porta 3 de `tarefas.js` exige para levar
> `T-128` de `em_revisao` a `bloqueada`. Essa porta so aceita `OP-NNN`.

## Oportunidade

`migrar.js:322-328` chama `validateResearch(projectRoot)` dentro de um `try` e **descarta o
retorno**. `validateResearch` (`validar.js:744`) **retorna** `{ ok, issues, warnings, files, ids }`
e so lanca em erro de runtime — logo o `catch` que desfaz a escrita e devolve `PROMOCAO_INVALIDA`
nunca ve uma reprovacao de validacao, e uma promocao que deixa o repositorio invalido e gravada e
mantida.

## Por que vale

`propriedade.md` e superficie canonica: a fase `migrada` transfere autoridade da origem legada para
`research/`, e ao entrar nela a entidade **sai** de `FASES_ISENTAS` de `validar.js`, de modo que as
regras plenas voltam a valer sobre ela. A guarda existe precisamente porque esse retorno das regras
pode reprovar a entidade, e o item 4 da `tarefa.md` de `T-128` mandou desfazer a escrita nesse caso.
Sem ela, a primeira promocao real do repositorio pode deixar o ledger canonico escrito contra um
repositorio que o proprio validador reprova, e o defeito so aparece no preflight seguinte — depois
do ato, e sem nada que o reverta.

Reproduzido na mesma raiz temporaria que o teste do commit monta: `validateResearch` devolve
`ok: false` com 8 erros, `promoteEntity` devolve `ok: true`, e a linha fica em `migrada`. A escrita
nao foi desfeita.

## Custo estimado

Baixo, e o conserto e de poucas linhas: ler o retorno —
`const r = validateResearch(projectRoot); if (!r.ok) throw new Error(r.issues.slice(0,5).join("; "));`
dentro do `try` que ja existe, mantendo o `catch` que ja desfaz. O que custa mais que o conserto e o
teste que faltava: promover numa raiz que o validador reprova e exigir `PROMOCAO_INVALIDA` **com a
linha de volta em `preparada`**.

## Critério de morte

Se, com o retorno conferido, um teste que promove numa raiz reprovada pelo validador **nao** devolver
`PROMOCAO_INVALIDA` com a linha restaurada a `preparada`, o diagnostico esta errado e a causa e
outra. E se `validateResearch` passar a lancar em reprovacao por outro motivo, este achado morre
sozinho e a tarefa derivada falha por nao ter objeto.

## Busca de duplicata

Buscado em `research/oportunidades/` e `research/zeladoria/` por `PROMOCAO_INVALIDA`,
`validateResearch` e `promote`; nada encontrado. `grep -rn "PROMOCAO_INVALIDA\|DOSSIE_DIVERGE"
research/testes/` devolve vazio, o que e a razao de o defeito ter passado: os dois caminhos de recusa
mais importantes do comando nao tem teste nenhum. O achado 2 de `RC-T-128` trata dessa cobertura.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
