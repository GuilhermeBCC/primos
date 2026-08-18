---
id: RETRO-2026-08-18
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# Retrospectiva do fluxo — 2026-08-18

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-08-16** (pulso anterior) até **2026-08-18**
- **hipóteses testadas: 4** — T-034 (`concluida`), T-042 (`concluida`), T-043 (`concluida`), T-044 (`concluida`) — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte; parecer bloqueante aberto não conta)
- tarefas terminais no período, por classe: `pesquisa` 4 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **1** lote(s) no período + **9** com data ilegível no log, contados à parte por não terem período — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **0** de 18 — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **10** (idade mediana 3 dia(s)), aceitas/em tarefa 1 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=4 periodo=2026-08-16..2026-08-18 -->

## Tarefas

- total: **61**
- `bloqueada`: 6
- `cancelada`: 20
- `concluida`: 22
- `contexto_pendente`: 4
- `criada`: 6
- `em_conformidade`: 1
- `falhou`: 1
- `resultado_entregue`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 1 |
| **morreram pelo próprio critério** (resultado) | **0** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **2**
- oportunidades: 153, abertas 71, marcadas para lab 2
- pareceres bloqueantes: **5**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 8

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 39 |
| `conclusao-alem-da-amostra` | 9 |
| `residuo-de-conserto` | 9 |
| `passivo-cientifico` | 8 |
| `regressao` | 2 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **43**, mediana de **25.5h** e **9** transições da criação ao fim
- gargalo: **`criada`** com 1293.6h somadas em 61 passagens
- viva parada há mais tempo: **T-051** em `criada` há 54h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 1293.6h | 61 | 21.2h |
| `bloqueada` | 146.3h | 26 | 5.6h |
| `contexto_pronto` | 120.8h | 29 | 4.2h |
| `resultado_entregue` | 60h | 33 | 1.8h |
| `em_revisao` | 59.4h | 32 | 1.9h |
| `contexto_pendente` | 43.7h | 56 | 0.8h |
| `montando_contexto` | 31.7h | 52 | 0.6h |
| `em_conformidade` | 30.4h | 19 | 1.6h |
| `reivindicada` | 5.9h | 29 | 0.2h |
| `executando` | 1.8h | 29 | 0.1h |

## Achados

### alta — dono: quem formula a tarefa

1 de 1 falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.

### alta — dono: quem consegue produzir o artefato

5 entidade(s) com parecer bloqueante aberto: T-033, C-020, C-043, C-097, T-038. Trabalho a jusante segue se apoiando no que esta contestado.

### baixa — dono: curador

2 oportunidade(s) marcada(s) para virar lab e ainda sem lab.
