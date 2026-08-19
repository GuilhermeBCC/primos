---
id: RETRO-2026-08-13
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-13
atualizado_em: 2026-08-13
---

# Retrospectiva do fluxo — 2026-08-13

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo, não a pesquisa.

## Tarefas

- total: **34**
- `cancelada`: 12
- `concluida`: 8
- `contexto_pronto`: 1
- `criada`: 12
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
- oportunidades: 28, abertas 5, marcadas para lab 0
- pareceres bloqueantes: **3**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 8

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 7 |
| `conclusao-alem-da-amostra` | 1 |
| `passivo-cientifico` | 1 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **21**, mediana de **8.5h** e **5** transições da criação ao fim
- gargalo: **`criada`** com 543.9h somadas em 34 passagens
- viva parada há mais tempo: **T-021** em `criada` há 26.9h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 543.9h | 34 | 16h |
| `resultado_entregue` | 22.4h | 9 | 2.5h |
| `bloqueada` | 14.5h | 13 | 1.1h |
| `montando_contexto` | 8.9h | 23 | 0.4h |
| `contexto_pronto` | 0.7h | 10 | 0.1h |
| `contexto_pendente` | 0.5h | 23 | 0h |
| `reivindicada` | 0.2h | 9 | 0h |
| `em_revisao` | 0.2h | 9 | 0h |
| `executando` | 0.1h | 9 | 0h |

## Achados

### alta — dono: quem formula a tarefa

1 de 1 falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.

### alta — dono: quem consegue produzir o artefato

3 entidade(s) com parecer bloqueante aberto: C-020, C-043, C-097. Trabalho a jusante segue se apoiando no que esta contestado.

### media — dono: diretor

16 de 18 labs sem objeto declarado. Lab sem objeto nao admite tarefa com escopo conferivel, e o diretor e quem formula na primeira passagem.
