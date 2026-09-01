---
id: OP-533
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aceita
origem: T-131
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# OP-533 — presente_em e graph.reconciliacao existem no graph.json desde T-131 e nenhum consumidor os le: public/index.html e a API de brain.js nao citam o campo

## Oportunidade

Desde `T-131`, cada claim de `graph.json` carrega `presente_em` (`ambos`/`so_legado`/
`so_research`) e a reconciliação inteira mora em `graph.reconciliacao`
(`research/ferramentas/projetar.js:288-311`), mas nenhuma superfície de UI os exibe: `grep -rln
"presente_em"` fora de `research/tarefas/` (bundles congelados) devolve só
`research/ferramentas/projetar.js` e `research/testes/nucleo.test.js`.

## Por que vale

O campo existe para que a distância entre as duas camadas (legado × `research/`) seja legível em
qualquer superfície, e hoje é legível numa só (`research/projecoes/index.md`). **Precisão
apurada ao investigar (2026-09-01), corrigindo a formulação original da proposta:** a rota
`/api/brain/graph` em `brain.js:185-196` devolve `buildGraph(...)` inteiro sem filtrar campos —
`presente_em` e `reconciliacao` **já chegam** a qualquer consumidor da API em JSON bruto, medido
lendo `graph.claims[0]` (`presente_em: "ambos"`) e confirmando `reconciliacao` no topo do objeto.
`brain.js` não cita o campo pelo nome porque não precisa: ele não filtra, só repassa. O que
falta de verdade é UI: nenhuma página HTML do repositório consome `/api/brain/graph` hoje
(`grep -rln "api/brain/graph" --include=*.html` não devolve nada) — nem `public/index.html`
(que é a página do projeto de primos, sem relação com o grafo de pesquisa), nem
`public/dashboard/`, nem `research/ferramentas/painel/publico/`. Não há regressão de exposição
de dado: há ausência total de painel que leia o grafo.

## Custo estimado

Baixo para a API (nada a fazer — já expõe). Médio para uma UI: construir a primeira página que
consome `/api/brain/graph` e mostra `presente_em`/`reconciliacao` é trabalho de implementação de
painel novo, não um ajuste pontual.

## Critério de morte

Não se aplica — é `registro`, não `pesquisa`.

## Busca de duplicata

Buscado `presente_em`, `reconciliacao`, `api/brain/graph` em `research/oportunidades/`: nenhuma
outra oportunidade aberta cobrindo isto. Origem: proposta 3 do executor em
`research/tarefas/T-131/outbox/propostas.md`, encaminhada por `agente-2` em 2026-08-31 e
verificada antes de aceitar por `RC-T-131`
(`research/revisoes/RC-T-131-os-tres-ramos-do-criterio-de-morte-nao-dispararam-e-os-numer.md`).

## Decisão

**Aceita em 2026-09-01, com a formulação corrigida.** Investigando para consertar, medi que a
premissa da proposta original ("a API de `brain.js` não cita o campo") é enganosa: `brain.js`
repassa `buildGraph(...)` sem filtrar, e `presente_em`/`reconciliacao` já chegam a qualquer
consumidor de `/api/brain/graph` em JSON — confirmado lendo `graph.claims[0]` e o topo do objeto
nesta sessão. O que falta de verdade não é código de API, é uma UI: nenhuma página HTML do
repositório consome essa rota hoje, então não há onde "acrescentar uma linha" — é implementar um
painel novo, escopo de tarefa de implementação, não de conserto pontual de executor. Fica aceita
para essa tarefa, com a ressalva escrita para quem pegar não repetir a busca por "brain.js não
expõe o campo": ele expõe, só não tem quem leia.
