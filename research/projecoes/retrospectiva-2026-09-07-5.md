---
id: RETRO-2026-09-07
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Retrospectiva do fluxo — 2026-09-07

## Gatilho

> Item da secao 1 de `melhoria-continua.md` que produziu esta emissao. Periodo medido:
> desde **2026-09-03**.

- **devolucoes** = 12 (limiar 3) — devolucoes ou rejeicoes desde a ultima retrospectiva

<!-- gatilho devolucoes=12 -->

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-09-03** (pulso anterior) até **2026-09-07**
- **hipóteses testadas: 1** — T-108 (`falhou`) — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte; parecer bloqueante aberto não conta)
- tarefas terminais no período, por classe: `plataforma` 5, `pesquisa` 1, `migracao` 1 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **0** lote(s) no período + **9** com data ilegível no log, contados à parte por não terem período — fonte: `research/migracao/propriedade.log.md`
- labs com atividade de pesquisa: **3** de 18 — LAB-RAMSEY-PALEY-CLIQUE, LAB-SATO-TATE-VERTICAL-CLIQUES, LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA (labs com tarefa de qualquer classe: **3** — LAB-RAMSEY-PALEY-CLIQUE, LAB-SATO-TATE-VERTICAL-CLIQUES, LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA) — fonte: campo `lab`/`classe` de `tarefa.md`, tarefa não-terminal ou terminal no período (`OP-343`: `lab.log.md` media escrita no arquivo, não pesquisa)
- oportunidades de pesquisa: abertas **6** (idade mediana 1.5 dia(s)), aceitas/em tarefa 7 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=1 periodo=2026-09-03..2026-09-07 -->

## Tarefas

- total: **163**
- `bloqueada`: 15
- `cancelada`: 28
- `concluida`: 76
- `contexto_pendente`: 10
- `criada`: 21
- `em_conformidade`: 1
- `em_revisao`: 1
- `falhou`: 10
- `montando_contexto`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 10 |
| **morreram pelo próprio critério** (resultado) | **9** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 9, sem objeto **2**
- oportunidades: 647, abertas 67, marcadas para lab 4
- pareceres bloqueantes: **24**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 15

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `sem-classe-declarada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 66 |
| `passivo-cientifico` | 43 |
| `residuo-de-conserto` | 35 |
| `conclusao-alem-da-amostra` | 26 |
| `nao-classificada` | 13 |
| `regressao` | 4 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- terminais: **114** (cancelada 28, concluida 76, falhou 10), mediana de **36.1h** e **10** transições da criação ao fim
- só `concluida`: **76**, mediana de **36.1h**
- mediana por classe (só `concluida`): `(sem classe)` **0.6h** em 8 · `migracao` **29.9h** em 10 · `pesquisa` **92.1h** em 45 · `plataforma` **12.5h** em 13
- gargalo: **`bloqueada`** com 6066.7h somadas em 103 passagens
- viva parada há mais tempo: **T-080** em `bloqueada` há 307.7h

<!-- vazao gargalo_estado=bloqueada -->

> `média` é cumulativa e vitalícia — soma dividida por todas as passagens, amortecida por
> construção (OP-225). `recente` é a média das passagens que **fecharam** na janela de
> 2 dia(s), e é a única das duas que pode cair. `—` é nada fechou na janela, não zero.

| estado | espera acumulada | passagens | média | recente (2d) | fechamentos |
|---|--:|--:|--:|--:|--:|
| `bloqueada` | 6066.7h | 103 | 58.9h | 122.8h | 6 |
| `contexto_pendente` | 4247.2h | 202 | 21h | 107.4h | 6 |
| `criada` | 3668.7h | 163 | 22.5h | 0.1h | 1 |
| `em_conformidade` | 1775.2h | 124 | 14.3h | 1.5h | 11 |
| `contexto_pronto` | 504.2h | 136 | 3.7h | 18.6h | 6 |
| `em_revisao` | 397.8h | 171 | 2.3h | 3.5h | 15 |
| `resultado_entregue` | 249.7h | 172 | 1.5h | 1.6h | 15 |
| `montando_contexto` | 248.4h | 192 | 1.3h | 0.2h | 5 |
| `reivindicada` | 241.6h | 171 | 1.4h | 0.1h | 13 |
| `executando` | 64.5h | 166 | 0.4h | 0.2h | 13 |
| `devolvida` | 62h | 38 | 1.6h | 4.8h | 7 |

## Não aplicado

> Exigido por `melhoria-continua.md` §4, que chama este item de **"o sintoma mais grave:
> o loop de melhoria não fecha"**. Era o único dos cinco que esta ferramenta não media —
> a falha principal dela era invisível para ela mesma.

> Mede: oportunidade nascida de retrospectiva anterior (`origem: retrospectiva:<chave>`)
> que ainda não chegou a `encerrada` nem `recusada`. **Limite declarado:** só alcança o que
> carrega essa marca. Seção vazia significa *nada marcado está parado*, nunca *tudo foi
> aplicado*.

- **1** de 2 oportunidade(s) nascida(s) de retrospectiva seguem sem fechar

| OP | chave do achado | nascida em | idade | estado | situação |
|---|---|---|--:|---|---|
| OP-018 | `bloqueios-abertos` | 2026-08-12 | 26d | `em_tarefa` | **T-032 ja e `falhou` e a oportunidade nao fechou** — a fila aponta para o passado |

## Encerrados

> Exigido por `melhoria-continua.md` §4: *"o que melhorou desde a última, com a medida
> que comprova"*. Sem esta seção nenhuma medida podia **cair** visivelmente, e a leitura
> da retrospectiva saía enviesada para o pessimismo mesmo quando o fluxo melhorava.

> **O que uma queda NÃO prova.** Contador menor não é conserto demonstrado: parecer pode
> ter sido retirado, tarefa bloqueada pode ter sido cancelada, defeito pode ter sido
> reclassificado. A seção exibe a queda e nomeia a medida; a causa está nas outras seções.

- comparado com a retrospectiva de **2026-09-03**

| medida | antes | agora | queda |
|---|--:|--:|--:|
| pareceres bloqueantes abertos | 34 | 24 | **-10** |
| tarefas em `bloqueada` | 17 | 15 | **-2** |

> 7 medida(s) comparável(is) **subiram** desde 2026-09-03. Esta seção mostra o que melhorou; o que piorou vai nomeado abaixo, porque contar sem nomear foi como `bloqueios-abertos` passou de 3 a 37 em 23 retrospectivas sem nenhuma acusar o crescimento.

| medida | antes | agora | alta |
|---|--:|--:|--:|
| oportunidades abertas | 8 | 67 | **+59** |
| defeitos vivos da classe `divergencia-nao-comparada` | 49 | 66 | **+17** |
| defeitos vivos da classe `residuo-de-conserto` | 19 | 35 | **+16** |
| defeitos vivos da classe `passivo-cientifico` | 32 | 43 | **+11** |
| defeitos vivos da classe `conclusao-alem-da-amostra` | 21 | 26 | **+5** |
| defeitos vivos da classe `nao-classificada` | 8 | 13 | **+5** |
| defeitos vivos da classe `regressao` | 1 | 4 | **+3** |

## Achados

### alta — dono: diretor, enquanto OP-566 estiver aberta: fechar parecer e ato de revisor-critico, mas nenhum degrau da escada o serve e o arquivo do papel nao ensina o comando

24 entidade(s) com parecer bloqueante aberto: CCL-ONDE-ESTA-O-PADRAO, CCL-PROVA-P3-P7-2026-05-09, CTB-ANALISE-CUN, PROP-LINGUAGEM-ASERCAO, PSQ-ARTIGO-FINAL-PRIMORIAL-DILATION, PSQ-C-021-ISOMORFISMO-CRIVO-CLIQUE, PSQ-DESCOBERTA-PISO-PI2-2026-05-15, PSQ-PONTE-MAT-CS-CONEXAO-CRAMER-CRT, PSQ-PROVA-CK-OK, PSQ-RESULTADO-FASE3-BOUND, PSQ-RESULTADO-SOMAS-CARACTERES-CK, PSQ-RH-C-K-SERIE, PSQ-RH-CONSTANTE-DEBRUIJN-NEWMAN, PSQ-RH-ELEVACAO-FRACCIONAL-FASES, PSQ-RH-VALORES-SUPERIORES-ZETA, SHD-ALGORITMO-SEM-DIVISAO, SHD-COMPILACAO-TODOS-ACHADOS, SHD-CONTRIBUICOES-ORIGINAIS-V1, SHD-DOMINIOS-PRIMORIAIS-V2, SHD-ODOMETRO-SEGMENTADO, SHD-ORGANIZACAO-TEORIAS-V2, SHD-RESUMO, SHD-SPOKE-BIT-ORIGINAL, T-105. Trabalho a jusante segue se apoiando no que esta contestado.

### alta — dono: quem cria a tarefa: planejador ou diretor

27 tarefa(s) viva(s) paradas ha mais de 72h no mesmo estado: T-080 em 'bloqueada' ha 307.7h, T-066 em 'bloqueada' ha 305.2h, T-072 em 'bloqueada' ha 303.5h, T-076 em 'bloqueada' ha 294.1h, T-082 em 'bloqueada' ha 293.5h, T-104 em 'bloqueada' ha 290.2h. Tarefa parada nao e tarefa dificil: e fila que nao anda, e a causa esta em quem formulou ou em falta de ator com autoridade.

### baixa — dono: quem cria a tarefa: planejador ou diretor

O estado que mais acumula espera e 'bloqueada': 6066.7h somadas em 103 passagens, media cumulativa de 58.9h por passagem. A soma e vitalicia e cobre toda tarefa que ja passou pelo estado, viva ou terminal, e nao so as que estao paradas agora; a media e amortecida por construcao e nao e taxa recente. Este achado e registro, nao veredito: o limiar que decidiria se 'bloqueada' e defeito ainda nao existe.

### media — dono: quem cria a tarefa: planejador ou diretor

A espera recente em 'bloqueada' esta 2.08x acima da propria media historica: 122.8h por passagem fechada nos ultimos 2 dia(s) (6 fechamentos) contra 58.9h de media cumulativa em 103 passagens. As duas grandezas correm sobre o MESMO estado, entao a razao nao depende de escala nem da idade do repositorio; o que ela mede e que quem passou por 'bloqueada' nesta janela esperou mais do que quem passou por ele na historia inteira. A soma `horas` nao serve de gatilho porque so cresce, e a media cumulativa nao serve porque amortece (OP-225): esta e a unica das tres que pode cair.

### baixa — dono: curador

4 oportunidade(s) marcada(s) para virar lab e ainda sem lab.


<!-- medidas bloqueios=24 tarefas_bloqueadas=15 op_abertas=67 labs_sem_objeto=2 nao_aplicado=1 def_divergencia-nao-comparada=66 def_passivo-cientifico=43 def_residuo-de-conserto=35 def_conclusao-alem-da-amostra=26 def_nao-classificada=13 def_regressao=4 -->
