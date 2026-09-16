---
id: RETRO-2026-08-12
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# Retrospectiva do fluxo — 2026-08-12

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo, não a pesquisa.

## Tarefas

- total: **34**
- `cancelada`: 12
- `concluida`: 8
- `criada`: 14

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 0 |
| **morreram pelo próprio critério** (resultado) | **0** |
| morreram sem chegar a testar (formulação) | 0 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **16**
- oportunidades: 21, abertas 1, marcadas para lab 0
- pareceres bloqueantes: **3**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 8

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **20**, mediana de **8.5h** e **5** transições da criação ao fim
- gargalo: **`criada`** com 193.5h somadas em 34 passagens
- viva parada há mais tempo: **T-021** em `criada` há 0.1h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 193.5h | 34 | 5.7h |
| `bloqueada` | 14.3h | 12 | 1.2h |
| `montando_contexto` | 8.8h | 20 | 0.4h |
| `resultado_entregue` | 1.3h | 8 | 0.2h |
| `contexto_pendente` | 0.4h | 20 | 0h |
| `reivindicada` | 0.1h | 8 | 0h |
| `contexto_pronto` | 0h | 8 | 0h |
| `executando` | 0h | 8 | 0h |
| `em_revisao` | 0h | 8 | 0h |

## Achados

### alta — dono: quem consegue produzir o artefato

3 entidade(s) com parecer bloqueante aberto: C-020, C-043, C-097. Trabalho a jusante segue se apoiando no que esta contestado.

### media — dono: diretor

16 de 18 labs sem objeto declarado. Lab sem objeto nao admite tarefa com escopo conferivel, e o diretor e quem formula na primeira passagem.
