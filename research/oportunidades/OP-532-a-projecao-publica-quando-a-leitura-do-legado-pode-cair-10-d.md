---
id: OP-532
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aceita
origem: T-131
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# OP-532 — a projecao publica quando a leitura do legado pode cair (10 dossies e 70 promocoes) e nada no fluxo observa esse par periodicamente

## Oportunidade

`research/projecoes/index.md` publica, desde T-131, as duas condições que liberam a leitura do
`REGISTRY` legado: zero claims presentes só no legado (`so_legado`) **e** todas as entidades do
manifesto em fase `migrada`. Nenhum degrau do fluxo observa esse par periodicamente nem avisa
quando ele fecha — quem descobrir que zerou vai ser quem por acaso reler a projeção.

## Por que vale

`T-131` escreveu o critério de encerramento dentro da própria projeção para o progresso ficar
visível, e visível não é o mesmo que observado. Hoje (medido em 2026-09-01 rodando
`buildGraph`): `claims_so_legado = 10`, `entidades_migradas = 0` de 630 no manifesto — as duas
condições estão longe de fechar, e nada dispara quando isso mudar. Sem observação periódica, o
dia em que a leitura do legado puder cair passa despercebido até alguém reler `index.md` por
acaso, e a distância entre "os dois números convergiram" e "alguém agiu sobre isso" cresce sem
limite. A retrospectiva já tem o hábito de medir distância e a seção "Encerrados" já compara
contador com contador — os dois números deste par cabem nela.

## Custo estimado

Baixo: não é código novo, é acrescentar os dois contadores (`claims_so_legado`,
`entidades_migradas`/`entidades_total`) a um relatório que já existe e já lê `graph.json`
(retrospectiva ou equivalente), com um limiar de alerta quando os dois zeram/completam juntos.

## Critério de morte

Não se aplica — é `registro`, não `pesquisa`: não há hipótese a refutar, só a ausência de
observação a suprir.

## Busca de duplicata

Buscado `so_legado`, `entidades_migradas`, `leitura do legado` em `research/oportunidades/` e
`research/retrospectivas/`: nenhuma oportunidade aberta cobrindo a falta de observação periódica
deste par. Origem: proposta 1 do executor em `research/tarefas/T-131/outbox/propostas.md`,
encaminhada por `agente-2` em 2026-08-31 e registrada no achado de `RC-T-131`
(`research/revisoes/RC-T-131-os-tres-ramos-do-criterio-de-morte-nao-dispararam-e-os-numer.md`).

## Decisão

**Aceita em 2026-09-01.** Achado bom e correto — a lacuna de observação é real e verificada de
novo hoje (10 claims `so_legado`, 0 de 630 entidades `migrada`) — mas o conserto é criar
observação periódica num relatório de retrospectiva/fluxo, e nenhum desses documentos é o
arquivo desta oportunidade nem cabe no alcance de um conserto pontual de executor: exige decidir
ONDE esse par passa a ser lido regularmente (retrospectiva, `despertar.js`, outro degrau) e por
qual papel, o que é escopo de planejamento, não de correção de um defeito isolado. Fica para uma
tarefa que crie essa observação.
