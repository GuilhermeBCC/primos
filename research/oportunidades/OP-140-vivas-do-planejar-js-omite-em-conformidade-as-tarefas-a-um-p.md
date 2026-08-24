---
id: OP-140
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: medido pelo arquiteto em 2026-08-16 ao concluir T-042: a fila marcava 13/12 antes e 13/12 depois, e concluir nao liberou vaga
papel_alvo: diretor
criado_em: 2026-08-16
atualizado_em: 2026-08-24
---

# OP-140 — VIVAS do planejar.js omite em_conformidade: as tarefas a um passo de concluir sao invisiveis ao teto, e quanto mais empacam no integrador mais tarefa nova o planejador pode criar

## Oportunidade

`research/ferramentas/planejar.js:45` define

    const VIVAS = new Set(["criada", "contexto_pendente", "montando_contexto", "contexto_pronto",
                           "reivindicada", "executando", "resultado_entregue", "em_revisao"]);

**`em_conformidade` nao esta na lista.** Tarefa a um passo de concluir nao conta como viva, e
o teto da fila nao a enxerga.

Datado, e a ordem importa: `VIVAS` entrou em `544ab7d` (2026-08-12 01:17, DEC-004);
`em_conformidade` entrou na maquina de estados em `df4068b` (2026-08-12 **01:25**), oito
minutos depois. O estado foi acrescentado ao produtor e o consumidor ficou para tras. E residuo
de conserto, nao decisao: nenhum comentario de `planejar.js` menciona a exclusao, enquanto
`COTA_MIGRACAO` e o proprio `TETO_PADRAO` tem cada um o seu paragrafo explicando o porque.

## Por que vale

**O efeito e perverso, e nao apenas impreciso: quanto mais tarefa empaca no integrador, mais
tarefa nova o planejador pode criar.** Empacar libera vaga.

**Medido hoje, nao inferido:**

- 2026-08-16, ao criar `T-054` e `T-055`, a fila marcava **13 vivas para teto 12**;
- ~2h depois marcava **11/12** com **zero** tarefa concluida no periodo. `T-042` e `T-043`
  tinham apenas migrado de `em_revisao` para `em_conformidade` e sumido da contagem;
- ao concluir `T-042` (`em_conformidade -> concluida`, 2026-08-17T00:42Z), a fila marcava
  **13/12 antes e 13/12 depois**. **Concluir tarefa nao liberou vaga nenhuma**, porque a
  tarefa ja nao era contada.

**Quanto o teto erra agora:** 12 `criada` + 3 `em_conformidade` + 2 `bloqueada` +
1 `resultado_entregue` = **18 tarefas em voo**; `VIVAS` enxerga **13**. As 3 de
`em_conformidade` e as 2 `bloqueada` sao invisiveis.

**Por que isso nao e detalhe de contabilidade.** O comentario que abre `planejar.js` declara o
teto como uma das tres restricoes que *"separam autonomia de fila entupida"*, e diz: *"Fila que
so cresce e indistinguivel de sistema quebrado, e o custo aparece tres etapas depois, ja pago."*
O instrumento que deveria medir isso e cego justamente no degrau onde o trabalho para. Em
2026-08-16 a fila fechou o dia com **1 concluida, 12 em `criada` e 26 oportunidades novas**, e o
teto nao acusou nada.

**`bloqueada` esta fora tambem, e nao e a mesma decisao.** Tarefa bloqueada espera decisao do
diretor e nao consome ator; ha argumento honesto para nao ocupar vaga de planejamento — o
mesmo que `COTA_MIGRACAO` faz explicitamente para migracao excedente. `em_conformidade` nao
tem esse argumento: ela espera **um ator**, exatamente como `resultado_entregue` e
`em_revisao`, que estao dentro. A tarefa derivada deve decidir as duas, e **declarar** a de
`bloqueada` em vez de herda-la por omissao.

## Custo estimado

**O conserto de `em_conformidade` e de uma linha** — acrescentar o estado ao `Set`.

Caro e o efeito colateral imediato, e ele tem de ser encarado antes:

- com `em_conformidade` dentro, a fila de hoje passa de 13/12 para **16/12**, e o planejador
  para de criar tarefa ate tres fecharem. **Isso e o instrumento funcionando**, nao regressao —
  mas trava a criacao no mesmo dia em que a regra do vazio pede pesquisa na frente, e alguem
  vai querer reverter pelo motivo errado;
- por isso a tarefa derivada precisa decidir **junto** se `TETO_PADRAO = 12` continua valendo
  sobre a base corrigida, ou se o numero foi calibrado a olho sobre uma contagem que ja
  subestimava;
- `bloqueada`: decidir e escrever o motivo, qualquer que seja a decisao.

Ordem de grandeza: 1 tarefa. O conserto e trivial; a calibragem do teto e o trabalho.

## Criterio de morte

A tarefa derivada **falha** se:

1. existir comentario, decisao (`DEC-*`) ou documento de governanca que declare a exclusao de
   `em_conformidade` do teto como **deliberada** — nesse caso nao ha defeito, e o conserto e
   escrever o porque em `planejar.js`, nao mudar o `Set`;
2. depois de acrescentar o estado, a contagem de `vivas` **nao** mudar — o que significaria
   que `listTasks` ja normaliza o status por outro caminho e o diagnostico erra o atomo;
3. a fila corrigida **nao** travar a criacao: se 16/12 ainda produzir vaga, o teto nao e o
   instrumento que este documento supoe, e o achado e sobre outra coisa.

## Busca de duplicata

| busca | achado |
|---|---|
| `em_conformidade` em `research/oportunidades/` | 10 OPs citam o termo — `OP-029`, `OP-030`, `OP-035`, `OP-041`, `OP-072`, `OP-077`, `OP-081`, `OP-083`, `OP-096`, `OP-099`. **Todas `encerrada`, e nenhuma sobre contagem ou teto**: tratam de arestas da maquina de estados, devolucao por defeito formal e separacao de atores |
| `em_conformidade` em `research/ferramentas/planejar.js` | **zero ocorrencias** — o arquivo que define o teto nunca nomeia o estado |
| `teto`, `VIVAS`, `vaga` | `OP-091` (regra do vazio na ordem de triagem, `encerrada`) e `OP-114` (`classe` carimbada fixa em `criar`) — mesma familia de arquivo, campo diferente |

**Vizinhas desta rodada, e nenhuma e duplicata:** `OP-135` (o `papel_alvo` nunca lido) e
`OP-114` sao defeitos de `planejar.js` no ato de **criar** a tarefa; este e no ato de **contar**
quantas existem. Se as tres virarem tarefa, vale um lote unico sobre `planejar.js` — decisao do
planejador, nao deste documento.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Recusada em 2026-08-24 por duplicata semântica de `OP-218`. As duas medem a enumeração local e divergente de estados vivos em `planejar.js`/`labs.js`; `OP-218` fica canônica e deve absorver também a omissão de `em_conformidade` medida aqui.**
