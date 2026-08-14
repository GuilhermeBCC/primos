---
id: RETRO-2026-08-14
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# Retrospectiva do fluxo — 2026-08-14

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo, não a pesquisa.

## Tarefas

- total: **41**
- `cancelada`: 19
- `concluida`: 13
- `contexto_pendente`: 1
- `criada`: 7
- `falhou`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 1 |
| **morreram pelo próprio critério** (resultado) | **0** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **16**
- oportunidades: 51, abertas 16, marcadas para lab 0
- pareceres bloqueantes: **4**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 8

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 13 |
| `residuo-de-conserto` | 3 |
| `conclusao-alem-da-amostra` | 2 |
| `passivo-cientifico` | 1 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **33**, mediana de **25.5h** e **5** transições da criação ao fim
- gargalo: **`criada`** com 783.6h somadas em 41 passagens
- viva parada há mais tempo: **T-035** em `criada` há 0.7h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 783.6h | 41 | 19.1h |
| `resultado_entregue` | 33.5h | 14 | 2.4h |
| `bloqueada` | 14.5h | 20 | 0.7h |
| `montando_contexto` | 9.2h | 34 | 0.3h |
| `contexto_pronto` | 2.6h | 14 | 0.2h |
| `em_conformidade` | 2.6h | 5 | 0.5h |
| `reivindicada` | 2.3h | 14 | 0.2h |
| `contexto_pendente` | 0.9h | 35 | 0h |
| `em_revisao` | 0.9h | 14 | 0.1h |
| `executando` | 0.4h | 14 | 0h |

## Achados

### alta — dono: quem formula a tarefa

1 de 1 falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.

### alta — dono: quem consegue produzir o artefato

4 entidade(s) com parecer bloqueante aberto: T-033, C-020, C-043, C-097. Trabalho a jusante segue se apoiando no que esta contestado.

### media — dono: diretor

16 de 18 labs sem objeto declarado. Lab sem objeto nao admite tarefa com escopo conferivel, e o diretor e quem formula na primeira passagem.
