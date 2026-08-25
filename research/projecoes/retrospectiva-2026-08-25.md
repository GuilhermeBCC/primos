---
id: RETRO-2026-08-25
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# Retrospectiva do fluxo — 2026-08-25

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-08-21** (pulso anterior) até **2026-08-25**
- **hipóteses testadas: 19** — T-045 (`concluida`), T-046 (`concluida`), T-056 (`concluida`), T-061 (`falhou`), T-062 (`concluida`), T-064 (`concluida`), T-067 (`concluida`), T-068 (`concluida`), T-071 (`falhou`), T-073 (`concluida`), T-084 (`concluida`), T-087 (`concluida`), T-088 (`concluida`), T-090 (`concluida`), T-091 (`concluida`), T-093 (`concluida`), T-095 (`concluida`), T-096 (`concluida`), T-097 (`concluida`) — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte; parecer bloqueante aberto não conta)
- tarefas terminais no período, por classe: `pesquisa` 19, `plataforma` 2 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **2** lote(s) no período + **9** com data ilegível no log, contados à parte por não terem período — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **18** de 18 — LAB-CAMINHO-B, LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES, LAB-CRIVO-TENSORIAL-BRIDGE, LAB-CURVAS-ELIPTICAS-SCHOOF, LAB-ECDLP-ORBIT-INVESTIGATION, LAB-GENERALIZACAO-ESPECTRAL-ALGEBRICA, LAB-GENERALIZACAO-RUIDO-CENTRAL, LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY, LAB-INFORMACAO-CRIVO-GAPS, LAB-LANGLANDS-GEOMETRIC-BRIDGE, LAB-MERTENS-OSCILACAO-SEGUNDA-ORDEM, LAB-P007-LEI-PARABOLICA-R3, LAB-RAMSEY-ISOMORFISMO-5V, LAB-RAMSEY-PALEY-CLIQUE, LAB-RELACAO-PRIMO-QUADRADO-AVANCADO, LAB-SATO-TATE-VERTICAL-CLIQUES, LAB-SURVEY-3-FACES-CRT, LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **16** (idade mediana 9.5 dia(s)), aceitas/em tarefa 1 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=19 periodo=2026-08-21..2026-08-25 -->

## Tarefas

- total: **109**
- `bloqueada`: 21
- `cancelada`: 21
- `concluida`: 52
- `contexto_pronto`: 6
- `devolvida`: 3
- `em_conformidade`: 1
- `falhou`: 3
- `montando_contexto`: 1
- `reivindicada`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 3 |
| **morreram pelo próprio critério** (resultado) | **2** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **2**
- oportunidades: 381, abertas 246, marcadas para lab 4
- pareceres bloqueantes: **11**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 15

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 101 |
| `residuo-de-conserto` | 40 |
| `passivo-cientifico` | 37 |
| `conclusao-alem-da-amostra` | 29 |
| `nao-classificada` | 7 |
| `regressao` | 3 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **76**, mediana de **25.5h** e **10** transições da criação ao fim
- gargalo: **`contexto_pendente`** com 2504.2h somadas em 131 passagens
- viva parada há mais tempo: **T-048** em `montando_contexto` há 122.9h

> `média` é cumulativa e vitalícia — soma dividida por todas as passagens, amortecida por
> construção (OP-225). `recente` é a média das passagens que **fecharam** na janela de
> 2 dia(s), e é a única das duas que pode cair. `—` é nada fechou na janela, não zero.

| estado | espera acumulada | passagens | média | recente (2d) | fechamentos |
|---|--:|--:|--:|--:|--:|
| `contexto_pendente` | 2504.2h | 131 | 19.1h | 61h | 32 |
| `criada` | 1676.5h | 109 | 15.4h | 23.4h | 12 |
| `em_conformidade` | 1327h | 69 | 19.2h | 41.1h | 31 |
| `bloqueada` | 966.9h | 63 | 15.3h | 0.8h | 2 |
| `reivindicada` | 219.3h | 96 | 2.3h | 3h | 25 |
| `contexto_pronto` | 170.5h | 91 | 1.9h | 0.2h | 14 |
| `montando_contexto` | 164.5h | 131 | 1.3h | 0.1h | 32 |
| `resultado_entregue` | 147.3h | 101 | 1.5h | 2.7h | 25 |
| `em_revisao` | 80.3h | 100 | 0.8h | 0.1h | 25 |
| `devolvida` | 4.2h | 16 | 0.3h | 0h | 11 |
| `executando` | 4h | 94 | 0h | 0h | 24 |

## Achados

### alta — dono: quem consegue produzir o artefato

11 entidade(s) com parecer bloqueante aberto: T-049, T-052, T-055, T-066, T-072, T-076, T-080, T-085, T-094, T-101, T-106. Trabalho a jusante segue se apoiando no que esta contestado.

### alta — dono: quem cria a tarefa: planejador ou diretor

6 tarefa(s) viva(s) paradas ha mais de 72h no mesmo estado: T-048 em 'montando_contexto' ha 122.9h, T-081 em 'reivindicada' ha 107.5h, T-082 em 'bloqueada' ha 107.4h, T-083 em 'bloqueada' ha 96.4h, T-052 em 'bloqueada' ha 86.9h, T-094 em 'bloqueada' ha 78.5h. Tarefa parada nao e tarefa dificil: e fila que nao anda, e a causa esta em quem formulou ou em falta de ator com autoridade.

### baixa — dono: quem cria a tarefa: planejador ou diretor

O estado que mais acumula espera e 'contexto_pendente': 2504.2h somadas em 131 passagens, media cumulativa de 19.1h por passagem. A soma e vitalicia e cobre toda tarefa que ja passou pelo estado, viva ou terminal, e nao so as que estao paradas agora; a media e amortecida por construcao e nao e taxa recente. Este achado e registro, nao veredito: o limiar que decidiria se 'contexto_pendente' e defeito ainda nao existe.

### media — dono: quem cria a tarefa: planejador ou diretor

A espera recente em 'contexto_pendente' esta 3.19x acima da propria media historica: 61h por passagem fechada nos ultimos 2 dia(s) (32 fechamentos) contra 19.1h de media cumulativa em 131 passagens. As duas grandezas correm sobre o MESMO estado, entao a razao nao depende de escala nem da idade do repositorio; o que ela mede e que quem passou por 'contexto_pendente' nesta janela esperou mais do que quem passou por ele na historia inteira. A soma `horas` nao serve de gatilho porque so cresce, e a media cumulativa nao serve porque amortece (OP-225): esta e a unica das tres que pode cair.

### baixa — dono: curador

4 oportunidade(s) marcada(s) para virar lab e ainda sem lab.
