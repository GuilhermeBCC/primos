---
id: RETRO-2026-08-31
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# Retrospectiva do fluxo — 2026-08-31

## Gatilho

> Item da secao 1 de `melhoria-continua.md` que produziu esta emissao. Periodo medido:
> desde **2026-08-27**.

- **nenhum** — emitida com `--forcar`, fora do gatilho. Não conta como retrospectiva por acúmulo.

<!-- gatilho nenhum forcada=1 -->

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-08-27** (pulso anterior) até **2026-08-31**
- **hipóteses testadas: 0** — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte; parecer bloqueante aberto não conta)
- tarefas terminais no período, por classe: `plataforma` 4, `pesquisa` 1 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **1** lote(s) no período + **9** com data ilegível no log, contados à parte por não terem período — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **2** de 18 — LAB-LANGLANDS-GEOMETRIC-BRIDGE, LAB-SURVEY-3-FACES-CRT — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **18** (idade mediana 15.5 dia(s)), aceitas/em tarefa 1 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=0 periodo=2026-08-27..2026-08-31 -->

## Tarefas

- total: **124**
- `bloqueada`: 13
- `cancelada`: 26
- `concluida`: 70
- `contexto_pendente`: 4
- `em_revisao`: 1
- `executando`: 1
- `falhou`: 7
- `montando_contexto`: 1
- `resultado_entregue`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 7 |
| **morreram pelo próprio critério** (resultado) | **6** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **0**
- oportunidades: 517, abertas 217, marcadas para lab 5
- pareceres bloqueantes: **29**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 15

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 82 |
| `passivo-cientifico` | 36 |
| `conclusao-alem-da-amostra` | 35 |
| `residuo-de-conserto` | 15 |
| `nao-classificada` | 11 |
| `regressao` | 1 |
| `sem-classe-declarada` | 1 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **103**, mediana de **38.1h** e **10** transições da criação ao fim
- gargalo: **`bloqueada`** com 3398.9h somadas em 89 passagens
- viva parada há mais tempo: **T-077** em `bloqueada` há 158.3h

> `média` é cumulativa e vitalícia — soma dividida por todas as passagens, amortecida por
> construção (OP-225). `recente` é a média das passagens que **fecharam** na janela de
> 2 dia(s), e é a única das duas que pode cair. `—` é nada fechou na janela, não zero.

| estado | espera acumulada | passagens | média | recente (2d) | fechamentos |
|---|--:|--:|--:|--:|--:|
| `bloqueada` | 3398.9h | 89 | 38.2h | 118.6h | 5 |
| `contexto_pendente` | 2767.4h | 174 | 15.9h | 3.6h | 2 |
| `criada` | 1832.1h | 124 | 14.8h | 56.6h | 1 |
| `em_conformidade` | 1648.9h | 98 | 16.8h | 55.7h | 1 |
| `contexto_pronto` | 365.1h | 116 | 3.1h | 0h | 1 |
| `montando_contexto` | 244.4h | 170 | 1.4h | 0.2h | 1 |
| `reivindicada` | 239.8h | 135 | 1.8h | 3.6h | 2 |
| `resultado_entregue` | 215.3h | 136 | 1.6h | — | 0 |
| `em_revisao` | 196.2h | 134 | 1.5h | — | 0 |
| `executando` | 57.5h | 130 | 0.4h | 0.2h | 1 |
| `devolvida` | 9.6h | 22 | 0.4h | — | 0 |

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
| OP-018 | `bloqueios-abertos` | 2026-08-12 | 20d | `em_tarefa` | **T-032 ja e `falhou` e a oportunidade nao fechou** — a fila aponta para o passado |
| OP-019 | `labs-sem-objeto` | 2026-08-12 | 20d | `em_tarefa` | **T-034 ja e `concluida` e a oportunidade nao fechou** — a fila aponta para o passado |

## Encerrados

> Exigido por `melhoria-continua.md` §4: *"o que melhorou desde a última, com a medida
> que comprova"*. Sem esta seção nenhuma medida podia **cair** visivelmente, e a leitura
> da retrospectiva saía enviesada para o pessimismo mesmo quando o fluxo melhorava.

> **O que uma queda NÃO prova.** Contador menor não é conserto demonstrado: parecer pode
> ter sido retirado, tarefa bloqueada pode ter sido cancelada, defeito pode ter sido
> reclassificado. A seção exibe a queda e nomeia a medida; a causa está nas outras seções.

_Sem base de comparação:_ nenhuma retrospectiva anterior carrega o marcador
`<!-- medidas ... -->`. Esta rodada grava o dela; a comparação começa na próxima.

## Achados

### alta — dono: quem consegue produzir o artefato

29 entidade(s) com parecer bloqueante aberto: CCL-ONDE-ESTA-O-PADRAO, CCL-PROVA-P3-P7-2026-05-09, CTB-ANALISE-CUN, PSQ-ARTIGO-FINAL-PRIMORIAL-DILATION, PSQ-C-021-ISOMORFISMO-CRIVO-CLIQUE, PSQ-DESCOBERTA-PISO-PI2-2026-05-15, PSQ-PONTE-MAT-CS-CONEXAO-CRAMER-CRT, PSQ-PROVA-CK-OK, PSQ-RESULTADO-FASE3-BOUND, PSQ-RESULTADO-SOMAS-CARACTERES-CK, PSQ-RH-C-K-SERIE, PSQ-RH-CONSTANTE-DEBRUIJN-NEWMAN, PSQ-RH-ELEVACAO-FRACCIONAL-FASES, PSQ-RH-VALORES-SUPERIORES-ZETA, SHD-ALGORITMO-SEM-DIVISAO, SHD-COMPILACAO-TODOS-ACHADOS, SHD-CONTRIBUICOES-ORIGINAIS-V1, SHD-DOMINIOS-PRIMORIAIS-V2, SHD-ODOMETRO-SEGMENTADO, SHD-ORGANIZACAO-TEORIAS-V2, SHD-RESUMO, SHD-SPOKE-BIT-ORIGINAL, T-066, T-072, T-076, T-080, T-100, T-106, T-119. Trabalho a jusante segue se apoiando no que esta contestado.

### alta — dono: quem cria a tarefa: planejador ou diretor

13 tarefa(s) viva(s) paradas ha mais de 72h no mesmo estado: T-077 em 'bloqueada' ha 158.3h, T-080 em 'bloqueada' ha 150.5h, T-066 em 'bloqueada' ha 147.9h, T-072 em 'bloqueada' ha 146.3h, T-076 em 'bloqueada' ha 136.9h, T-082 em 'bloqueada' ha 136.2h. Tarefa parada nao e tarefa dificil: e fila que nao anda, e a causa esta em quem formulou ou em falta de ator com autoridade.

### baixa — dono: quem cria a tarefa: planejador ou diretor

O estado que mais acumula espera e 'bloqueada': 3398.9h somadas em 89 passagens, media cumulativa de 38.2h por passagem. A soma e vitalicia e cobre toda tarefa que ja passou pelo estado, viva ou terminal, e nao so as que estao paradas agora; a media e amortecida por construcao e nao e taxa recente. Este achado e registro, nao veredito: o limiar que decidiria se 'bloqueada' e defeito ainda nao existe.

### media — dono: quem cria a tarefa: planejador ou diretor

A espera recente em 'bloqueada' esta 3.1x acima da propria media historica: 118.6h por passagem fechada nos ultimos 2 dia(s) (5 fechamentos) contra 38.2h de media cumulativa em 89 passagens. As duas grandezas correm sobre o MESMO estado, entao a razao nao depende de escala nem da idade do repositorio; o que ela mede e que quem passou por 'bloqueada' nesta janela esperou mais do que quem passou por ele na historia inteira. A soma `horas` nao serve de gatilho porque so cresce, e a media cumulativa nao serve porque amortece (OP-225): esta e a unica das tres que pode cair.

### baixa — dono: curador

5 oportunidade(s) marcada(s) para virar lab e ainda sem lab.


<!-- medidas bloqueios=29 tarefas_bloqueadas=13 op_abertas=217 labs_sem_objeto=0 nao_aplicado=2 def_divergencia-nao-comparada=82 def_passivo-cientifico=36 def_conclusao-alem-da-amostra=35 def_residuo-de-conserto=15 def_nao-classificada=11 def_regressao=1 def_sem-classe-declarada=1 -->
