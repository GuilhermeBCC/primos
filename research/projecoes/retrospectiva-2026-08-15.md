---
id: RETRO-2026-08-15
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# Retrospectiva do fluxo — 2026-08-15

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-08-14** (pulso anterior) até **2026-08-15**
- **hipóteses testadas: 1** — T-033 (`concluida`) — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte)
- tarefas terminais no período, por classe: `migracao` 13, `pesquisa` 1 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **3** lote(s) registrado(s) — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **0** de 18 — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **3** (idade mediana 0 dia(s)), aceitas/em tarefa 0 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=1 periodo=2026-08-14..2026-08-15 -->

## Tarefas

- total: **41**
- `cancelada`: 19
- `concluida`: 15
- `contexto_pronto`: 4
- `em_conformidade`: 1
- `em_revisao`: 1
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
- oportunidades: 78, abertas 31, marcadas para lab 0
- pareceres bloqueantes: **4**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 8

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 19 |
| `conclusao-alem-da-amostra` | 3 |
| `passivo-cientifico` | 2 |
| `residuo-de-conserto` | 1 |
| `regressao` | 1 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **35**, mediana de **25.5h** e **5** transições da criação ao fim
- gargalo: **`criada`** com 808h somadas em 41 passagens
- viva parada há mais tempo: **T-034** em `em_revisao` há 6.1h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 808h | 41 | 19.7h |
| `contexto_pronto` | 39h | 22 | 1.8h |
| `resultado_entregue` | 38h | 18 | 2.1h |
| `bloqueada` | 14.5h | 20 | 0.7h |
| `montando_contexto` | 12.5h | 42 | 0.3h |
| `em_revisao` | 7.4h | 18 | 0.4h |
| `em_conformidade` | 3.5h | 8 | 0.4h |
| `reivindicada` | 2.5h | 18 | 0.1h |
| `contexto_pendente` | 1.2h | 42 | 0h |
| `executando` | 0.8h | 18 | 0h |

## Achados

### alta — dono: quem formula a tarefa

1 de 1 falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.

### alta — dono: quem consegue produzir o artefato

4 entidade(s) com parecer bloqueante aberto: T-033, C-020, C-043, C-097. Trabalho a jusante segue se apoiando no que esta contestado.
