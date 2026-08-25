---
id: RETRO-2026-08-21
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# Retrospectiva do fluxo — 2026-08-21

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-08-20** (pulso anterior) até **2026-08-21**
- **hipóteses testadas: 5** — T-075 (`concluida`), T-079 (`concluida`), T-087 (`concluida`), T-088 (`concluida`), T-090 (`concluida`) — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte; parecer bloqueante aberto não conta)
- tarefas terminais no período, por classe: `pesquisa` 5 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **2** lote(s) no período + **9** com data ilegível no log, contados à parte por não terem período — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **18** de 18 — LAB-CAMINHO-B, LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES, LAB-CRIVO-TENSORIAL-BRIDGE, LAB-CURVAS-ELIPTICAS-SCHOOF, LAB-ECDLP-ORBIT-INVESTIGATION, LAB-GENERALIZACAO-ESPECTRAL-ALGEBRICA, LAB-GENERALIZACAO-RUIDO-CENTRAL, LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY, LAB-INFORMACAO-CRIVO-GAPS, LAB-LANGLANDS-GEOMETRIC-BRIDGE, LAB-MERTENS-OSCILACAO-SEGUNDA-ORDEM, LAB-P007-LEI-PARABOLICA-R3, LAB-RAMSEY-ISOMORFISMO-5V, LAB-RAMSEY-PALEY-CLIQUE, LAB-RELACAO-PRIMO-QUADRADO-AVANCADO, LAB-SATO-TATE-VERTICAL-CLIQUES, LAB-SURVEY-3-FACES-CRT, LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **15** (idade mediana 7 dia(s)), aceitas/em tarefa 1 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=5 periodo=2026-08-20..2026-08-21 -->

## Tarefas

- total: **95**
- `bloqueada`: 3
- `cancelada`: 21
- `concluida`: 36
- `contexto_pendente`: 18
- `criada`: 1
- `em_conformidade`: 11
- `executando`: 1
- `falhou`: 1
- `montando_contexto`: 1
- `reivindicada`: 2

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 1 |
| **morreram pelo próprio critério** (resultado) | **0** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **2**
- oportunidades: 341, abertas 255, marcadas para lab 3
- pareceres bloqueantes: **8**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 15

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 105 |
| `residuo-de-conserto` | 47 |
| `passivo-cientifico` | 37 |
| `conclusao-alem-da-amostra` | 25 |
| `regressao` | 7 |
| `nao-classificada` | 5 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **58**, mediana de **21.1h** e **9.5** transições da criação ao fim
- gargalo: **`criada`** com 1384.2h somadas em 95 passagens
- viva parada há mais tempo: **T-040** em `contexto_pendente` há 54.2h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 1384.2h | 95 | 14.6h |
| `contexto_pendente` | 1084.7h | 114 | 9.5h |
| `bloqueada` | 582.3h | 43 | 13.5h |
| `em_conformidade` | 340.3h | 48 | 7.1h |
| `contexto_pronto` | 163.8h | 68 | 2.4h |
| `montando_contexto` | 80.3h | 96 | 0.8h |
| `resultado_entregue` | 79.6h | 73 | 1.1h |
| `em_revisao` | 73.2h | 72 | 1h |
| `reivindicada` | 58.2h | 69 | 0.8h |
| `devolvida` | 4h | 2 | 2h |
| `executando` | 3.4h | 67 | 0.1h |

## Achados

### alta — dono: quem formula a tarefa

1 de 1 falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.

### alta — dono: quem consegue produzir o artefato

8 entidade(s) com parecer bloqueante aberto: T-049, T-052, T-055, T-066, T-067, T-076, T-080, T-085. Trabalho a jusante segue se apoiando no que esta contestado.

### baixa — dono: quem cria a tarefa: planejador ou diretor

O estado que mais acumula espera e 'criada': 1384.2h somadas em 95 passagens, media cumulativa de 14.6h por passagem. A soma e vitalicia e cobre toda tarefa que ja passou pelo estado, viva ou terminal, e nao so as que estao paradas agora; a media e amortecida por construcao e nao e taxa recente. Este achado e registro, nao veredito: o limiar que decidiria se 'criada' e defeito ainda nao existe.

### baixa — dono: curador

3 oportunidade(s) marcada(s) para virar lab e ainda sem lab.
