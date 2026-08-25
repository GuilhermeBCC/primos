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
- tarefas terminais no período, por classe: `pesquisa` 23, `plataforma` 2 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **2** lote(s) no período + **9** com data ilegível no log, contados à parte por não terem período — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **18** de 18 — LAB-CAMINHO-B, LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES, LAB-CRIVO-TENSORIAL-BRIDGE, LAB-CURVAS-ELIPTICAS-SCHOOF, LAB-ECDLP-ORBIT-INVESTIGATION, LAB-GENERALIZACAO-ESPECTRAL-ALGEBRICA, LAB-GENERALIZACAO-RUIDO-CENTRAL, LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY, LAB-INFORMACAO-CRIVO-GAPS, LAB-LANGLANDS-GEOMETRIC-BRIDGE, LAB-MERTENS-OSCILACAO-SEGUNDA-ORDEM, LAB-P007-LEI-PARABOLICA-R3, LAB-RAMSEY-ISOMORFISMO-5V, LAB-RAMSEY-PALEY-CLIQUE, LAB-RELACAO-PRIMO-QUADRADO-AVANCADO, LAB-SATO-TATE-VERTICAL-CLIQUES, LAB-SURVEY-3-FACES-CRT, LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **16** (idade mediana 10.5 dia(s)), aceitas/em tarefa 1 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=19 periodo=2026-08-21..2026-08-25 -->

## Tarefas

- total: **111**
- `bloqueada`: 5
- `cancelada`: 25
- `concluida`: 52
- `contexto_pendente`: 13
- `contexto_pronto`: 6
- `em_conformidade`: 7
- `falhou`: 3

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 3 |
| **morreram pelo próprio critério** (resultado) | **2** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **2**
- oportunidades: 405, abertas 256, marcadas para lab 4
- pareceres bloqueantes: **9**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 15

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 107 |
| `residuo-de-conserto` | 40 |
| `passivo-cientifico` | 37 |
| `conclusao-alem-da-amostra` | 31 |
| `nao-classificada` | 8 |
| `regressao` | 5 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **80**, mediana de **25.5h** e **10** transições da criação ao fim
- gargalo: **`contexto_pendente`** com 2505.2h somadas em 155 passagens
- viva parada há mais tempo: **T-106** em `bloqueada` há 14.2h

> `média` é cumulativa e vitalícia — soma dividida por todas as passagens, amortecida por
> construção (OP-225). `recente` é a média das passagens que **fecharam** na janela de
> 2 dia(s), e é a única das duas que pode cair. `—` é nada fechou na janela, não zero.

| estado | espera acumulada | passagens | média | recente (2d) | fechamentos |
|---|--:|--:|--:|--:|--:|
| `contexto_pendente` | 2505.2h | 155 | 16.2h | 45.4h | 43 |
| `criada` | 1688.3h | 111 | 15.2h | 20.9h | 14 |
| `em_conformidade` | 1384.6h | 77 | 18h | 38.9h | 33 |
| `bloqueada` | 1168.8h | 73 | 16h | 21.2h | 28 |
| `contexto_pronto` | 290.2h | 99 | 2.9h | 2.3h | 22 |
| `reivindicada` | 224.2h | 108 | 2.1h | 4.9h | 38 |
| `montando_contexto` | 164.7h | 142 | 1.2h | 2.8h | 44 |
| `resultado_entregue` | 150.7h | 111 | 1.4h | 2h | 35 |
| `em_revisao` | 82.4h | 110 | 0.7h | 0.2h | 35 |
| `devolvida` | 7.4h | 18 | 0.4h | 0.2h | 16 |
| `executando` | 4.2h | 104 | 0h | 0h | 34 |

## Não aplicado

> Exigido por `melhoria-continua.md` §4, que chama este item de **"o sintoma mais grave:
> o loop de melhoria não fecha"**. Era o único dos cinco que esta ferramenta não media —
> a falha principal dela era invisível para ela mesma.

> Mede: oportunidade nascida de retrospectiva anterior (`origem: retrospectiva:<chave>`)
> que ainda não chegou a `encerrada` nem `recusada`. **Limite declarado:** só alcança o que
> carrega essa marca. Seção vazia significa *nada marcado está parado*, nunca *tudo foi
> aplicado*.

- **2** de 2 oportunidade(s) nascida(s) de retrospectiva seguem sem fechar

| OP | chave do achado | nascida em | idade | estado | situação |
|---|---|---|--:|---|---|
| OP-018 | `bloqueios-abertos` | 2026-08-12 | 14d | `em_tarefa` | **T-032 ja e `falhou` e a oportunidade nao fechou** — a fila aponta para o passado |
| OP-019 | `labs-sem-objeto` | 2026-08-12 | 14d | `em_tarefa` | **T-034 ja e `concluida` e a oportunidade nao fechou** — a fila aponta para o passado |

## Achados

### alta — dono: quem consegue produzir o artefato

9 entidade(s) com parecer bloqueante aberto: T-049, T-055, T-066, T-072, T-076, T-080, T-094, T-101, T-106. Trabalho a jusante segue se apoiando no que esta contestado.

### baixa — dono: quem cria a tarefa: planejador ou diretor

O estado que mais acumula espera e 'contexto_pendente': 2505.2h somadas em 155 passagens, media cumulativa de 16.2h por passagem. A soma e vitalicia e cobre toda tarefa que ja passou pelo estado, viva ou terminal, e nao so as que estao paradas agora; a media e amortecida por construcao e nao e taxa recente. Este achado e registro, nao veredito: o limiar que decidiria se 'contexto_pendente' e defeito ainda nao existe.

### media — dono: quem cria a tarefa: planejador ou diretor

A espera recente em 'contexto_pendente' esta 2.8x acima da propria media historica: 45.4h por passagem fechada nos ultimos 2 dia(s) (43 fechamentos) contra 16.2h de media cumulativa em 155 passagens. As duas grandezas correm sobre o MESMO estado, entao a razao nao depende de escala nem da idade do repositorio; o que ela mede e que quem passou por 'contexto_pendente' nesta janela esperou mais do que quem passou por ele na historia inteira. A soma `horas` nao serve de gatilho porque so cresce, e a media cumulativa nao serve porque amortece (OP-225): esta e a unica das tres que pode cair.

### baixa — dono: curador

4 oportunidade(s) marcada(s) para virar lab e ainda sem lab.
