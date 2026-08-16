---
id: RETRO-2026-08-16
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# Retrospectiva do fluxo — 2026-08-16

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-08-15** (pulso anterior) até **2026-08-16**
- **hipóteses testadas: 0** — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte; parecer bloqueante aberto não conta)
- tarefas terminais no período, por classe: `migracao` 6 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **2** lote(s) no período + **9** com data ilegível no log, contados à parte por não terem período — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **0** de 18 — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **8** (idade mediana 2 dia(s)), aceitas/em tarefa 1 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=0 periodo=2026-08-15..2026-08-16 -->

## Tarefas

- total: **52**
- `bloqueada`: 1
- `cancelada`: 20
- `concluida`: 18
- `contexto_pronto`: 3
- `criada`: 7
- `em_conformidade`: 1
- `falhou`: 1
- `reivindicada`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 1 |
| **morreram pelo próprio critério** (resultado) | **0** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **2**
- oportunidades: 113, abertas 35, marcadas para lab 2
- pareceres bloqueantes: **5**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 8

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 20 |
| `conclusao-alem-da-amostra` | 5 |
| `residuo-de-conserto` | 5 |
| `passivo-cientifico` | 2 |
| `regressao` | 1 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **39**, mediana de **23h** e **9** transições da criação ao fim
- gargalo: **`criada`** com 975h somadas em 52 passagens
- viva parada há mais tempo: **T-045** em `criada` há 21.3h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 975h | 52 | 18.7h |
| `contexto_pronto` | 95.5h | 26 | 3.7h |
| `em_revisao` | 56.2h | 23 | 2.4h |
| `resultado_entregue` | 50.1h | 23 | 2.2h |
| `bloqueada` | 14.9h | 21 | 0.7h |
| `montando_contexto` | 12.8h | 46 | 0.3h |
| `em_conformidade` | 6.6h | 12 | 0.6h |
| `reivindicada` | 2.8h | 23 | 0.1h |
| `contexto_pendente` | 1.9h | 46 | 0h |
| `executando` | 1.4h | 22 | 0.1h |

## Achados

### alta — dono: quem formula a tarefa

1 de 1 falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.

### alta — dono: quem consegue produzir o artefato

5 entidade(s) com parecer bloqueante aberto: T-033, C-020, C-043, C-097, T-038. Trabalho a jusante segue se apoiando no que esta contestado.

### baixa — dono: curador

2 oportunidade(s) marcada(s) para virar lab e ainda sem lab.

### alta — dono: planejador

Dois pulsos consecutivos com ZERO hipotese testada (ate 2026-08-16). A regra do vazio esta EM VIGOR: oportunidade de pesquisa com artefato pronto passa a frente de defeito de rastreabilidade na ordem de escolha, ate um pulso registrar ao menos uma hipotese testada (planejador.md secao 4). O rito esta andando e a ciencia nao.
