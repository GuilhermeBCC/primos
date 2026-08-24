---
id: RETRO-2026-08-19
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# Retrospectiva do fluxo — 2026-08-19

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-08-18** (pulso anterior) até **2026-08-19**
- **hipóteses testadas: 4** — T-054 (`concluida`), T-060 (`concluida`), T-063 (`concluida`), T-065 (`concluida`) — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte; parecer bloqueante aberto não conta)
- tarefas terminais no período, por classe: `pesquisa` 4, `migracao` 1 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **2** lote(s) no período + **9** com data ilegível no log, contados à parte por não terem período — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **0** de 18 — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **12** (idade mediana 4 dia(s)), aceitas/em tarefa 1 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=4 periodo=2026-08-18..2026-08-19 -->

## Tarefas

- total: **68**
- `bloqueada`: 8
- `cancelada`: 20
- `concluida`: 27
- `contexto_pendente`: 10
- `contexto_pronto`: 1
- `em_conformidade`: 1
- `falhou`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 1 |
| **morreram pelo próprio critério** (resultado) | **0** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **2**
- oportunidades: 195, abertas 112, marcadas para lab 3
- pareceres bloqueantes: **7**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 8

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 59 |
| `residuo-de-conserto` | 17 |
| `conclusao-alem-da-amostra` | 12 |
| `passivo-cientifico` | 12 |
| `regressao` | 2 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **48**, mediana de **24.9h** e **9** transições da criação ao fim
- gargalo: **`criada`** com 1353.2h somadas em 68 passagens
- viva parada há mais tempo: **T-040** em `bloqueada` há 62.5h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 1353.2h | 68 | 19.9h |
| `bloqueada` | 314.6h | 31 | 10.1h |
| `contexto_pendente` | 222.4h | 72 | 3.1h |
| `contexto_pronto` | 125.3h | 38 | 3.3h |
| `resultado_entregue` | 66.6h | 43 | 1.5h |
| `em_revisao` | 61.4h | 42 | 1.5h |
| `em_conformidade` | 36.5h | 26 | 1.4h |
| `montando_contexto` | 32.8h | 62 | 0.5h |
| `reivindicada` | 12h | 37 | 0.3h |
| `executando` | 2h | 37 | 0.1h |

## Achados

### alta — dono: quem formula a tarefa

1 de 1 falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.

### alta — dono: quem consegue produzir o artefato

7 entidade(s) com parecer bloqueante aberto: T-033, C-020, C-043, C-097, T-038, T-055, T-067. Trabalho a jusante segue se apoiando no que esta contestado.

### baixa — dono: curador

3 oportunidade(s) marcada(s) para virar lab e ainda sem lab.
