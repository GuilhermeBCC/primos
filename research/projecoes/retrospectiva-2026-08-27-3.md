---
id: RETRO-2026-08-27
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# Retrospectiva do fluxo — 2026-08-27

## Gatilho

> Item da secao 1 de `melhoria-continua.md` que produziu esta emissao. Periodo medido:
> desde **2026-08-26**.

- **terminais** = 14 (limiar 10) — tarefas terminais desde a ultima retrospectiva

<!-- gatilho terminais=14 -->

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-08-26** (pulso anterior) até **2026-08-27**
- **hipóteses testadas: 10** — T-050 (`concluida`), T-053 (`concluida`), T-055 (`concluida`), T-059 (`concluida`), T-074 (`falhou`), T-081 (`concluida`), T-085 (`concluida`), T-086 (`concluida`), T-094 (`concluida`), T-107 (`concluida`) — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte; parecer bloqueante aberto não conta)
- tarefas terminais no período, por classe: `pesquisa` 10, `plataforma` 3, `migracao` 1 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **1** lote(s) no período + **9** com data ilegível no log, contados à parte por não terem período — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **0** de 18 — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **18** (idade mediana 10.5 dia(s)), aceitas/em tarefa 1 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=10 periodo=2026-08-26..2026-08-27 -->

## Tarefas

- total: **119**
- `bloqueada`: 16
- `cancelada`: 26
- `concluida`: 67
- `criada`: 1
- `em_conformidade`: 1
- `executando`: 2
- `falhou`: 5
- `resultado_entregue`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 5 |
| **morreram pelo próprio critério** (resultado) | **4** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **2**
- oportunidades: 488, abertas 259, marcadas para lab 5
- pareceres bloqueantes: **29**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 15

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 100 |
| `passivo-cientifico` | 39 |
| `residuo-de-conserto` | 35 |
| `conclusao-alem-da-amostra` | 33 |
| `nao-classificada` | 11 |
| `regressao` | 5 |
| `nao_classificada` | 1 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **98**, mediana de **39.4h** e **10** transições da criação ao fim
- gargalo: **`contexto_pendente`** com 2688.9h somadas em 164 passagens
- viva parada há mais tempo: **T-106** em `bloqueada` há 51.6h

> `média` é cumulativa e vitalícia — soma dividida por todas as passagens, amortecida por
> construção (OP-225). `recente` é a média das passagens que **fecharam** na janela de
> 2 dia(s), e é a única das duas que pode cair. `—` é nada fechou na janela, não zero.

| estado | espera acumulada | passagens | média | recente (2d) | fechamentos |
|---|--:|--:|--:|--:|--:|
| `contexto_pendente` | 2688.9h | 164 | 16.4h | 8.4h | 22 |
| `criada` | 1711.5h | 119 | 14.4h | 3.7h | 9 |
| `bloqueada` | 1617.5h | 87 | 18.6h | 13.1h | 16 |
| `em_conformidade` | 1586.3h | 93 | 17.1h | 11.2h | 23 |
| `contexto_pronto` | 310.6h | 111 | 2.8h | 5.9h | 24 |
| `reivindicada` | 232.3h | 129 | 1.8h | 0.4h | 30 |
| `montando_contexto` | 197.9h | 164 | 1.2h | 1.5h | 22 |
| `resultado_entregue` | 168.1h | 129 | 1.3h | 0.8h | 25 |
| `em_revisao` | 88.4h | 127 | 0.7h | 0.3h | 26 |
| `executando` | 9.4h | 124 | 0.1h | 0.1h | 26 |
| `devolvida` | 8.6h | 21 | 0.4h | 0.4h | 5 |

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
| OP-018 | `bloqueios-abertos` | 2026-08-12 | 15d | `em_tarefa` | **T-032 ja e `falhou` e a oportunidade nao fechou** — a fila aponta para o passado |
| OP-019 | `labs-sem-objeto` | 2026-08-12 | 15d | `em_tarefa` | **T-034 ja e `concluida` e a oportunidade nao fechou** — a fila aponta para o passado |

## Achados

### alta — dono: quem consegue produzir o artefato

29 entidade(s) com parecer bloqueante aberto: CCL-ONDE-ESTA-O-PADRAO, CCL-PROVA-P3-P7-2026-05-09, CTB-ANALISE-CUN, PSQ-ARTIGO-FINAL-PRIMORIAL-DILATION, PSQ-C-021-ISOMORFISMO-CRIVO-CLIQUE, PSQ-DESCOBERTA-PISO-PI2-2026-05-15, PSQ-PONTE-MAT-CS-CONEXAO-CRAMER-CRT, PSQ-PROVA-CK-OK, PSQ-RESULTADO-FASE3-BOUND, PSQ-RESULTADO-SOMAS-CARACTERES-CK, PSQ-RH-C-K-SERIE, PSQ-RH-CONSTANTE-DEBRUIJN-NEWMAN, PSQ-RH-ELEVACAO-FRACCIONAL-FASES, PSQ-RH-VALORES-SUPERIORES-ZETA, SHD-ALGORITMO-SEM-DIVISAO, SHD-COMPILACAO-TODOS-ACHADOS, SHD-CONTRIBUICOES-ORIGINAIS-V1, SHD-DOMINIOS-PRIMORIAIS-V2, SHD-ODOMETRO-SEGMENTADO, SHD-ORGANIZACAO-TEORIAS-V2, SHD-RESUMO, SHD-SPOKE-BIT-ORIGINAL, T-049, T-066, T-072, T-076, T-080, T-100, T-106. Trabalho a jusante segue se apoiando no que esta contestado.

### baixa — dono: quem cria a tarefa: planejador ou diretor

O estado que mais acumula espera e 'contexto_pendente': 2688.9h somadas em 164 passagens, media cumulativa de 16.4h por passagem. A soma e vitalicia e cobre toda tarefa que ja passou pelo estado, viva ou terminal, e nao so as que estao paradas agora; a media e amortecida por construcao e nao e taxa recente. Este achado e registro, nao veredito: o limiar que decidiria se 'contexto_pendente' e defeito ainda nao existe.

### baixa — dono: curador

5 oportunidade(s) marcada(s) para virar lab e ainda sem lab.
