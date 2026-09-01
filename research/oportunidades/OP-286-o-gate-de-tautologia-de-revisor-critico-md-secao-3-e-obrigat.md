---
id: OP-286
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: RC-T-064
papel_alvo: agente-cientifico
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-064/bundle/arquivos/legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/12_kummer_single_carry.py@89aef4d79986
  - research/tarefas/T-064/bundle/arquivos/research/governanca/papeis/revisor-critico.md@6107f18ff7e9
atualizado_em: 2026-08-31
---

# OP-286 — o gate de tautologia de revisor-critico.md secao 3 e obrigatorio antes de R2+ e nenhuma das tres entregas seguidas desta linha o rodou: RC-T-062 o rodou pelo critico, RC-T-063 fez dele o titulo, e RES-T-064 declara R3 sem roda-lo nem citar que ja fora rodado no mesmo laco

## Oportunidade

O gate de tautologia de `revisor-critico.md` secao 3 e declarado **obrigatorio** antes de qualquer formula fechada sobre quantidade aritmetica subir a R2+, e nenhuma das tres entregas seguidas desta linha o rodou: em todas as tres quem o rodou (ou reclamou dele) foi o critico, depois da entrega. Um gate obrigatorio que so o revisor executa nao e gate de entrega — e achado recorrente.

## Por que vale

Medido em tres pareceres consecutivos sobre o mesmo objeto (o laco de carries de `12_kummer_single_carry.py`):

- `RC-T-062`: *"Este e o gate de tautologia do papel, secao 3, e o executor **nao** o rodou. Rodei (novo)"* — seis bases compostas, quebra em todas;
- `RC-T-063`: o gate virou o **titulo** do parecer;
- `RC-T-064`: `RES-T-064` secao 0 declara **R3** e nao roda o gate, nem cita que `RC-T-062` ja o rodara no mesmo laco. Rodado por `agente-2` em `RC-T-064`: quebra nas 8 bases compostas testadas (4, 6, 8, 9, 10, 12, 14, 15) e vale exato nas 6 primas (2, 3, 5, 7, 11 e **13**, fora do conjunto da entrega), `n <= 120`.

O gate PASSA sempre — nao e o veredito que muda. O que se perde e o lugar dele: enquanto viver so no papel do critico, cada entrega desta linha sobe a R2+ com o passo obrigatorio ausente do proprio registro, e o custo e uma ida e volta de revisao por tarefa. `RES-T-062` e `RES-T-064` poderiam ter herdado a tabela de `RC-T-062` por citacao, e nenhuma citou.

## Custo estimado

Baixo. O gate custa segundos de execucao (medido: `n <= 120`, 14 bases, sob 10 s). O trabalho e normativo: nomear o gate como criterio de aceitacao no papel `agente-cientifico` e no template de montagem, para que ele saia da outbox do critico e entre na do executor.

## Critério de morte

A tarefa derivada falha se o gate, movido para a entrega, produzir veredito diferente do que os criticos vinham produzindo — isto e, se alguma entrega desta linha passar no gate rodado pelo executor e quebrar no gate rodado pelo critico. Nesse caso o problema nao e de LUGAR e sim de metodo, e o resultado e essa divergencia, com a base composta que a expoe.

## Busca de duplicata

Buscado em `research/oportunidades/` por `gate`, `tautologia`, `nao primo` e `base composta`. Quatro vizinhas, nenhuma duplicata:

- **`OP-004`** (*detector de tautologia nao avalia p nao-primo*, `em_tarefa`) — o objeto e o **detector automatico** do legado, que nao avalia `p` nao-primo. Aqui o objeto e o gate MANUAL do papel, que existe e funciona, e o defeito e ele so ser executado depois da entrega;
- **`OP-076`** (*gate de tautologia nunca foi exercido sobre a camada formal STV*, `aberta`) — mesma forma de defeito (gate ausente) noutra linhagem e noutra camada; e a evidencia de que o padrao nao e local desta linha, nao a mesma medicao;
- **`OP-181`** — mede que um gate de base composta que calcula `v_b` como **min sobre fatores** perde o controle positivo: e sobre o METODO do gate, e foi evitado aqui (o `v_b` de `RC-T-064` e por divisao inteira direta do inteiro exato, base-agnostico);
- **`OP-166`** — pede separar Rota a Rota quais erros zero tem conteudo empirico: objeto vizinho, escopo diferente (as Rotas 16-21, nao o lugar do gate no fluxo).

O que esta oportunidade acrescenta e a **recorrencia medida em tres entregas seguidas do mesmo objeto**, com o custo por rodada nomeado.

## Decisão

**Aceita em 2026-08-31, bloqueada por alvo em governança protegida.** O conserto é
"normativo: nomear o gate como critério de aceitação no papel `agente-cientifico` e no
template de montagem" — ambos vivem em `research/governanca/papeis/`, governança protegida,
exclusiva do dono. Não é caso de reescrever código: o gate já existe, já funciona (passou nas
6 bases compostas testadas por `RC-T-062`, quebra nas 8 bases compostas de `RC-T-064`, vale
exato nas 6 primas) — falta só o lugar dele no fluxo, e mover o lugar é editar a norma que
descreve o papel do executor, exatamente o que
`research/governanca/protocolos/escalada-ao-dono.md` §1.1 reserva ao dono ("nenhum papel do
fluxo edita norma, nem a que descreve o próprio papel"). A recorrência medida (três entregas
seguidas do mesmo objeto sem rodar o gate antes de subir a R2+) fica registrada aqui como
está.
