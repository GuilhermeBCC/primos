---
id: OP-705
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: Z-070 (promovido pelo zelador agente-1 em 2026-09-09); medicao em RC-T-100-r4 achado 1 (maior)
papel_alvo: planejador
criado_em: 2026-09-09
atualizado_em: 2026-09-23
---

# OP-705 — historico-de-arquivo.md secao 1 isenta outbox de tarefa como 'imutavel por construcao' e a premissa e falsa (T-100/outbox/resultado.md editado em 09-01, 09-08 e 09-09), enquanto a secao 5 e citada como conformidade e validar.js:765 exclui outbox da listagem

## Oportunidade

A isencao de `outbox/` de tarefa em `research/governanca/protocolos/historico-de-arquivo.md`
secao 1 declara a razao *"imutaveis por construcao"*, e essa premissa e falsa para tarefa que
volta a cadeia de julgamento; junto com isso, a secao 5 (*"O validador acusa"* quando o digest
nao bate) e citada como conformidade em lugares que `research/ferramentas/validar.js:765`
nao alcanca, porque a listagem exclui `outbox` antes de ler qualquer arquivo.

## Por que vale

Medido: `research/tarefas/T-100/outbox/resultado.md` foi editado em **2026-09-01** (26174 B),
**2026-09-08** (29097 B, `991302d5d1c6`) e **2026-09-09** (`a7bfc709f854`). Entre 09-08 e 09-09
o arquivo esteve exatamente no estado que a secao 5 define como defeito — 29097 B contra um
ultimo `digest_depois` de `3684aca30ecf`, que e a versao de 26174 B — e
`npm run research:preflight` nunca emitiu linha sobre T-100, enquanto emitia a frase exata da
secao 5 para `research/migracao/propriedade.md`, `OP-698` e `RC-T-159-r3`, que sao arquivos
cobertos. A deriva so foi pega porque o integrador do evento `000024` conferiu a mao.

O que se perde ao nao fazer: o evento `000027` de T-100 e a entrada 3 de
`T-100/outbox/resultado.log.md` declaram conformidade com a secao 5, e quem le isso deixa de
olhar. A proxima edicao silenciosa de `outbox/` de tarefa passa sem alarme.

## Custo estimado

Duas ordens de grandeza distintas, e a escolha entre elas e a decisao que esta OP compra:

- **documentar a lacuna** — um ato em prosa no proprio protocolo: separar na secao 1 os dois
  casos hoje sob a mesma palavra (`bundle/` e `lease/` sao imutaveis por construcao; `outbox/`
  de tarefa nao e, e a isencao dela vale porque o ciclo de tarefa a governa), mais uma frase na
  secao 5 dizendo que *"o validador acusa"* alcanca so o que `validar.js` lista. Barato, mas
  muda norma: `research/governanca/` e nivel 2 por `DEC-010`, tres atores distintos por entrega;
- **cobrir `outbox/` no validador** — mudanca de codigo com escopo proprio, e cara pelo motivo
  que a isencao existe: artefato de outbox e congelado, reentregue apos devolucao e coberto por
  allowlist, entao a regra de pareamento `X.md`/`X.log.md` nao se aplica ali sem desenho.

## Criterio de morte

A tarefa derivada falha se, apos a entrega, uma edicao de `research/tarefas/<T-NNN>/outbox/*.md`
sem entrada correspondente no `.log.md` continuar passando por `npm run research:preflight` **e**
o protocolo continuar afirmando cobertura sobre essa pasta — isto e, se nem a ferramenta alcancar
o caso nem o texto declarar que nao alcanca. Basta uma das duas para a tarefa se sustentar.

## Busca de duplicata

Buscada e registrada em `Z-070` contra `OP-070` (encerrada; e a allowlist de `.log.md` de
`preparar-linhagem.js` em linhagens de migracao, outro objeto), `OP-036`, `OP-402`, `OP-665` e
`OP-683` — esta ultima mede o **sintoma** em T-100 (`atualizado_em` declarado em 2026-08-26
contra edicao posterior); esta OP mede a **causa normativa**. Reconferida em 2026-09-09 varrendo
os titulos abertos de `research/oportunidades/` por `outbox`, `historico`, `pareamento` e
`isencao`: nenhum incide sobre a premissa da secao 1 nem sobre o alcance declarado da secao 5.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. É a canônica de "outbox editada depois da entrega sem histórico, e a norma diz que é imutável". Absorve a parte geral de `OP-683`. A morte aceita as duas saídas (a ferramenta passa a cobrir, ou o texto declara que não cobre), então a tarefa derivada começa pela decisão. Outras decisões desta rodada dependem dela: a rota de errata de `OP-637` (seção datada em outbox concluída) está nesta mesma fronteira. Se a saída tocar `validar.js`, a tarefa derivada terá quórum de nível 3 (`ARQUIVOS_N3`).

Seis perguntas: (1) vivo pela leitura: `T-100/outbox/resultado.md` editado em 09-01, 09-08 e 09-09; (2) morte observável; (3) —; (4) canônica; (5) duas saídas nomeadas; (6) cabe.

### Proposta preparada em 2026-09-14 — ainda não integrada

Escolha proposta: corrigir a descrição da cobertura, mantendo a isenção de pareamento.
Texto para substituir o item que agrupa `bundle/`, `lease/` e `outbox/` na seção 1:

> `bundle/`, `lease/` e `outbox/` dentro de tarefas têm contratos próprios de ciclo de vida.
> O bundle congelado é verificado por hashes; leases são renováveis e expiráveis; a outbox
> pode mudar durante a execução e após devolução. A isenção de histórico companheiro não
> afirma que todas essas pastas sejam imutáveis, nem dispensa a revisão dos artefatos.

Texto para acrescentar à seção 5:

> A detecção de divergência de histórico pelo preflight abrange os documentos listados
> pelo validador, com as exclusões da seção 1. Em particular, não verifica o pareamento
> e os digests de históricos dentro de outbox de tarefa. Preflight aprovado não comprova
> que esses arquivos ficaram inalterados; sua proveniência deve ser conferida no rito
> da entrega contra os artefatos e eventos pertinentes.

Base conferida por `rg -n 'outbox' research/ferramentas/validar.js` e
`rg -n 'outbox_sha256|outbox_markdown_sha256' research/ferramentas/tarefas.js`:
há exclusão da outbox na listagem e fotografias em eventos de devolução, não uma
garantia geral de imutabilidade. A proposta inclui leases porque renovação também
contradiz a justificativa coletiva original. Não altera enums, ferramentas ou o gate.
Integração pendente de revisão de mérito e conformidade por atores distintos conforme
`PAPEIS.md` §7; não encerrar OP-705 pela existência desta proposta.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
