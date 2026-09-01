---
id: RETRO-2026-09-01
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Retrospectiva do fluxo — 2026-09-01

## Gatilho

> Item da secao 1 de `melhoria-continua.md` que produziu esta emissao. Periodo medido:
> desde **2026-08-31**.

- **defeito_de_fluxo** = 1 (limiar 1) — defeito de norma ou ferramenta que travou o fluxo — **declarado** por quem emitiu, não inferido dos eventos

<!-- gatilho defeito_de_fluxo=1 -->

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-08-31** (pulso anterior) até **2026-09-01**
- **hipóteses testadas: 0** — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte; parecer bloqueante aberto não conta)
- tarefas terminais no período, por classe: `plataforma` 1, `pesquisa` 1 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **2** lote(s) no período + **9** com data ilegível no log, contados à parte por não terem período — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **10** de 18 — LAB-CAMINHO-B, LAB-CRIVO-TENSORIAL-BRIDGE, LAB-ECDLP-ORBIT-INVESTIGATION, LAB-GENERALIZACAO-RUIDO-CENTRAL, LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY, LAB-LANGLANDS-GEOMETRIC-BRIDGE, LAB-RAMSEY-PALEY-CLIQUE, LAB-RELACAO-PRIMO-QUADRADO-AVANCADO, LAB-SATO-TATE-VERTICAL-CLIQUES, LAB-SURVEY-3-FACES-CRT — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **4** (idade mediana 6 dia(s)), aceitas/em tarefa 4 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=0 periodo=2026-08-31..2026-09-01 -->

## Tarefas

- total: **145**
- `bloqueada`: 15
- `cancelada`: 27
- `concluida`: 70
- `contexto_pendente`: 7
- `criada`: 9
- `em_conformidade`: 1
- `em_revisao`: 8
- `falhou`: 8

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 8 |
| **morreram pelo próprio critério** (resultado) | **7** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 9, sem objeto **2**
- oportunidades: 550, abertas 94, marcadas para lab 3
- pareceres bloqueantes: **37**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 15

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `sem-classe-declarada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 64 |
| `passivo-cientifico` | 28 |
| `conclusao-alem-da-amostra` | 27 |
| `residuo-de-conserto` | 14 |
| `nao-classificada` | 9 |
| `sem-classe-declarada` | 1 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **105**, mediana de **38.1h** e **10** transições da criação ao fim
- gargalo: **`bloqueada`** com 3508h somadas em 91 passagens
- viva parada há mais tempo: **T-077** em `bloqueada` há 165.8h

> `média` é cumulativa e vitalícia — soma dividida por todas as passagens, amortecida por
> construção (OP-225). `recente` é a média das passagens que **fecharam** na janela de
> 2 dia(s), e é a única das duas que pode cair. `—` é nada fechou na janela, não zero.

| estado | espera acumulada | passagens | média | recente (2d) | fechamentos |
|---|--:|--:|--:|--:|--:|
| `bloqueada` | 3508h | 91 | 38.5h | 118.6h | 5 |
| `contexto_pendente` | 2808.5h | 185 | 15.2h | 0h | 8 |
| `criada` | 1868.6h | 145 | 12.9h | 0h | 12 |
| `em_conformidade` | 1649.5h | 101 | 16.3h | 0.3h | 2 |
| `contexto_pronto` | 365.1h | 124 | 2.9h | 0h | 8 |
| `montando_contexto` | 246.1h | 178 | 1.4h | 5.2h | 9 |
| `reivindicada` | 240h | 144 | 1.7h | 0h | 9 |
| `em_revisao` | 235.6h | 145 | 1.6h | 29h | 4 |
| `resultado_entregue` | 223.1h | 146 | 1.5h | 4.8h | 11 |
| `executando` | 58.8h | 139 | 0.4h | 4.6h | 10 |
| `devolvida` | 9.8h | 23 | 0.4h | 0.2h | 1 |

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

- comparado com a retrospectiva de **2026-08-31**
- **nenhuma medida comparável caiu.** Isso não é atestado de parada: as medidas
  cobrem o que se sabia contar, e melhoria fora delas não aparece aqui

## Achados

### alta — dono: quem consegue produzir o artefato

37 entidade(s) com parecer bloqueante aberto: CCL-ONDE-ESTA-O-PADRAO, CCL-PROVA-P3-P7-2026-05-09, CTB-ANALISE-CUN, PROP-LINGUAGEM-ASERCAO, PSQ-ARTIGO-FINAL-PRIMORIAL-DILATION, PSQ-C-021-ISOMORFISMO-CRIVO-CLIQUE, PSQ-DESCOBERTA-PISO-PI2-2026-05-15, PSQ-PONTE-MAT-CS-CONEXAO-CRAMER-CRT, PSQ-PROVA-CK-OK, PSQ-RESULTADO-FASE3-BOUND, PSQ-RESULTADO-SOMAS-CARACTERES-CK, PSQ-RH-C-K-SERIE, PSQ-RH-CONSTANTE-DEBRUIJN-NEWMAN, PSQ-RH-ELEVACAO-FRACCIONAL-FASES, PSQ-RH-VALORES-SUPERIORES-ZETA, SHD-ALGORITMO-SEM-DIVISAO, SHD-COMPILACAO-TODOS-ACHADOS, SHD-CONTRIBUICOES-ORIGINAIS-V1, SHD-DOMINIOS-PRIMORIAIS-V2, SHD-ODOMETRO-SEGMENTADO, SHD-ORGANIZACAO-TEORIAS-V2, SHD-RESUMO, SHD-SPOKE-BIT-ORIGINAL, T-066, T-072, T-076, T-080, T-100, T-106, T-119, T-126, T-128, T-133, T-134, T-135, T-138, T-139. Trabalho a jusante segue se apoiando no que esta contestado.

### alta — dono: quem cria a tarefa: planejador ou diretor

12 tarefa(s) viva(s) paradas ha mais de 72h no mesmo estado: T-077 em 'bloqueada' ha 165.8h, T-080 em 'bloqueada' ha 158h, T-066 em 'bloqueada' ha 155.5h, T-072 em 'bloqueada' ha 153.8h, T-076 em 'bloqueada' ha 144.4h, T-082 em 'bloqueada' ha 143.8h. Tarefa parada nao e tarefa dificil: e fila que nao anda, e a causa esta em quem formulou ou em falta de ator com autoridade.

### baixa — dono: quem cria a tarefa: planejador ou diretor

O estado que mais acumula espera e 'bloqueada': 3508h somadas em 91 passagens, media cumulativa de 38.5h por passagem. A soma e vitalicia e cobre toda tarefa que ja passou pelo estado, viva ou terminal, e nao so as que estao paradas agora; a media e amortecida por construcao e nao e taxa recente. Este achado e registro, nao veredito: o limiar que decidiria se 'bloqueada' e defeito ainda nao existe.

### media — dono: quem cria a tarefa: planejador ou diretor

A espera recente em 'bloqueada' esta 3.08x acima da propria media historica: 118.6h por passagem fechada nos ultimos 2 dia(s) (5 fechamentos) contra 38.5h de media cumulativa em 91 passagens. As duas grandezas correm sobre o MESMO estado, entao a razao nao depende de escala nem da idade do repositorio; o que ela mede e que quem passou por 'bloqueada' nesta janela esperou mais do que quem passou por ele na historia inteira. A soma `horas` nao serve de gatilho porque so cresce, e a media cumulativa nao serve porque amortece (OP-225): esta e a unica das tres que pode cair.

### baixa — dono: curador

3 oportunidade(s) marcada(s) para virar lab e ainda sem lab.

### alta — dono: planejador

Dois pulsos consecutivos com ZERO hipotese testada (ate 2026-09-01). A regra do vazio esta EM VIGOR: oportunidade de pesquisa com artefato pronto passa a frente de defeito de rastreabilidade na ordem de escolha, ate um pulso registrar ao menos uma hipotese testada (planejador.md secao 4). O rito esta andando e a ciencia nao.


<!-- medidas bloqueios=37 tarefas_bloqueadas=15 op_abertas=94 labs_sem_objeto=2 nao_aplicado=2 def_divergencia-nao-comparada=64 def_passivo-cientifico=28 def_conclusao-alem-da-amostra=27 def_residuo-de-conserto=14 def_nao-classificada=9 def_sem-classe-declarada=1 -->
