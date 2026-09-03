---
id: RETRO-2026-09-03
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-09-03
atualizado_em: 2026-09-03
---

# Retrospectiva do fluxo — 2026-09-03

## Gatilho

> Item da secao 1 de `melhoria-continua.md` que produziu esta emissao. Periodo medido:
> desde **2026-09-01**.

- **devolucoes** = 4 (limiar 3) — devolucoes ou rejeicoes desde a ultima retrospectiva

<!-- gatilho devolucoes=4 -->

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-09-01** (pulso anterior) até **2026-09-03**
- **hipóteses testadas: 0** — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte; parecer bloqueante aberto não conta)
- tarefas terminais no período, por classe: `plataforma` 3 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **0** lote(s) no período + **9** com data ilegível no log, contados à parte por não terem período — fonte: `research/migracao/propriedade.log.md`
- labs com atividade de pesquisa: **2** de 18 — LAB-RAMSEY-PALEY-CLIQUE, LAB-SATO-TATE-VERTICAL-CLIQUES (labs com tarefa de qualquer classe: **2** — LAB-RAMSEY-PALEY-CLIQUE, LAB-SATO-TATE-VERTICAL-CLIQUES) — fonte: campo `lab`/`classe` de `tarefa.md`, tarefa não-terminal ou terminal no período (`OP-343`: `lab.log.md` media escrita no arquivo, não pesquisa)
- oportunidades de pesquisa: abertas **1** (idade mediana 4 dia(s)), aceitas/em tarefa 6 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=0 periodo=2026-09-01..2026-09-03 -->

## Tarefas

- total: **146**
- `bloqueada`: 17
- `cancelada`: 27
- `concluida`: 73
- `contexto_pendente`: 10
- `contexto_pronto`: 1
- `criada`: 9
- `em_conformidade`: 1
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
- oportunidades: 581, abertas 8, marcadas para lab 3
- pareceres bloqueantes: **34**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 15

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `sem-classe-declarada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 49 |
| `passivo-cientifico` | 32 |
| `conclusao-alem-da-amostra` | 21 |
| `residuo-de-conserto` | 19 |
| `nao-classificada` | 8 |
| `regressao` | 1 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- terminais: **108** (cancelada 27, concluida 73, falhou 8), mediana de **36.1h** e **10** transições da criação ao fim
- só `concluida`: **73**, mediana de **40.6h**
- mediana por classe (só `concluida`): `(sem classe)` **0.6h** em 8 · `migracao` **29.9h** em 10 · `pesquisa` **92.1h** em 45 · `plataforma` **11.1h** em 10
- gargalo: **`bloqueada`** com 4725.7h somadas em 99 passagens
- viva parada há mais tempo: **T-080** em `bloqueada` há 225.7h

<!-- vazao gargalo_estado=bloqueada -->

> `média` é cumulativa e vitalícia — soma dividida por todas as passagens, amortecida por
> construção (OP-225). `recente` é a média das passagens que **fecharam** na janela de
> 2 dia(s), e é a única das duas que pode cair. `—` é nada fechou na janela, não zero.

| estado | espera acumulada | passagens | média | recente (2d) | fechamentos |
|---|--:|--:|--:|--:|--:|
| `bloqueada` | 4725.7h | 99 | 47.7h | 126.8h | 6 |
| `contexto_pendente` | 3345h | 192 | 17.4h | 56.7h | 2 |
| `criada` | 2477.8h | 146 | 17h | — | 0 |
| `em_conformidade` | 1738.1h | 108 | 16.1h | 14.8h | 5 |
| `contexto_pronto` | 439.3h | 127 | 3.5h | 27.7h | 1 |
| `em_revisao` | 344.4h | 150 | 2.3h | 2.7h | 4 |
| `montando_contexto` | 246.7h | 182 | 1.4h | 0.1h | 2 |
| `reivindicada` | 240.6h | 150 | 1.6h | 0.1h | 4 |
| `resultado_entregue` | 224.6h | 151 | 1.5h | 0.4h | 3 |
| `executando` | 59.3h | 145 | 0.4h | 0.1h | 4 |
| `devolvida` | 27.3h | 27 | 1h | 5.4h | 3 |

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
| OP-018 | `bloqueios-abertos` | 2026-08-12 | 23d | `em_tarefa` | **T-032 ja e `falhou` e a oportunidade nao fechou** — a fila aponta para o passado |

## Encerrados

> Exigido por `melhoria-continua.md` §4: *"o que melhorou desde a última, com a medida
> que comprova"*. Sem esta seção nenhuma medida podia **cair** visivelmente, e a leitura
> da retrospectiva saía enviesada para o pessimismo mesmo quando o fluxo melhorava.

> **O que uma queda NÃO prova.** Contador menor não é conserto demonstrado: parecer pode
> ter sido retirado, tarefa bloqueada pode ter sido cancelada, defeito pode ter sido
> reclassificado. A seção exibe a queda e nomeia a medida; a causa está nas outras seções.

- comparado com a retrospectiva de **2026-09-01**

| medida | antes | agora | queda |
|---|--:|--:|--:|
| oportunidades abertas | 94 | 8 | **-86** |
| defeitos vivos da classe `divergencia-nao-comparada` | 64 | 49 | **-15** |
| defeitos vivos da classe `conclusao-alem-da-amostra` | 27 | 21 | **-6** |
| pareceres bloqueantes abertos | 37 | 34 | **-3** |
| achados de retrospectiva sem fechar | 2 | 1 | **-1** |
| defeitos vivos da classe `nao-classificada` | 9 | 8 | **-1** |

> 3 medida(s) comparável(is) **subiram** desde 2026-09-01. Esta seção mostra o que melhorou; o que piorou vai nomeado abaixo, porque contar sem nomear foi como `bloqueios-abertos` passou de 3 a 37 em 23 retrospectivas sem nenhuma acusar o crescimento.

| medida | antes | agora | alta |
|---|--:|--:|--:|
| defeitos vivos da classe `residuo-de-conserto` | 14 | 19 | **+5** |
| defeitos vivos da classe `passivo-cientifico` | 28 | 32 | **+4** |
| tarefas em `bloqueada` | 15 | 17 | **+2** |

## Achados

### alta — dono: diretor, enquanto OP-566 estiver aberta: fechar parecer e ato de revisor-critico, mas nenhum degrau da escada o serve e o arquivo do papel nao ensina o comando

34 entidade(s) com parecer bloqueante aberto: CCL-ONDE-ESTA-O-PADRAO, CCL-PROVA-P3-P7-2026-05-09, CTB-ANALISE-CUN, PROP-LINGUAGEM-ASERCAO, PSQ-ARTIGO-FINAL-PRIMORIAL-DILATION, PSQ-C-021-ISOMORFISMO-CRIVO-CLIQUE, PSQ-DESCOBERTA-PISO-PI2-2026-05-15, PSQ-PONTE-MAT-CS-CONEXAO-CRAMER-CRT, PSQ-PROVA-CK-OK, PSQ-RESULTADO-FASE3-BOUND, PSQ-RESULTADO-SOMAS-CARACTERES-CK, PSQ-RH-C-K-SERIE, PSQ-RH-CONSTANTE-DEBRUIJN-NEWMAN, PSQ-RH-ELEVACAO-FRACCIONAL-FASES, PSQ-RH-VALORES-SUPERIORES-ZETA, SHD-ALGORITMO-SEM-DIVISAO, SHD-COMPILACAO-TODOS-ACHADOS, SHD-CONTRIBUICOES-ORIGINAIS-V1, SHD-DOMINIOS-PRIMORIAIS-V2, SHD-ODOMETRO-SEGMENTADO, SHD-ORGANIZACAO-TEORIAS-V2, SHD-RESUMO, SHD-SPOKE-BIT-ORIGINAL, T-066, T-072, T-076, T-100, T-106, T-119, T-126, T-133, T-135, T-138, T-139. Trabalho a jusante segue se apoiando no que esta contestado.

### media — dono: planejador: e quem converte fila em tarefa, e passivo que cresce e fila que nao vira trabalho

2 frente(s) de passivo subiram desde a retrospectiva de 2026-09-01: defeitos vivos da classe `residuo-de-conserto` 14->19; defeitos vivos da classe `passivo-cientifico` 28->32; tarefas em `bloqueada` 15->17. Nivel alto e estado; nivel que sobe entre rodadas e passivo, e nenhum outro achado desta ferramenta mede a derivada. Frente, e nao medida: 'oportunidades abertas' fica fora do gatilho por ser a soma que inclui as classes de defeito, e as classes contam como uma so.

### alta — dono: quem cria a tarefa: planejador ou diretor

17 tarefa(s) viva(s) paradas ha mais de 72h no mesmo estado: T-080 em 'bloqueada' ha 225.7h, T-066 em 'bloqueada' ha 223.2h, T-072 em 'bloqueada' ha 221.5h, T-076 em 'bloqueada' ha 212.1h, T-082 em 'bloqueada' ha 211.5h, T-104 em 'bloqueada' ha 208.2h. Tarefa parada nao e tarefa dificil: e fila que nao anda, e a causa esta em quem formulou ou em falta de ator com autoridade.

### baixa — dono: quem cria a tarefa: planejador ou diretor

O estado que mais acumula espera e 'bloqueada': 4725.7h somadas em 99 passagens, media cumulativa de 47.7h por passagem. A soma e vitalicia e cobre toda tarefa que ja passou pelo estado, viva ou terminal, e nao so as que estao paradas agora; a media e amortecida por construcao e nao e taxa recente. Este achado e registro, nao veredito: o limiar que decidiria se 'bloqueada' e defeito ainda nao existe.

### media — dono: quem cria a tarefa: planejador ou diretor

A espera recente em 'bloqueada' esta 2.66x acima da propria media historica: 126.8h por passagem fechada nos ultimos 2 dia(s) (6 fechamentos) contra 47.7h de media cumulativa em 99 passagens. As duas grandezas correm sobre o MESMO estado, entao a razao nao depende de escala nem da idade do repositorio; o que ela mede e que quem passou por 'bloqueada' nesta janela esperou mais do que quem passou por ele na historia inteira. A soma `horas` nao serve de gatilho porque so cresce, e a media cumulativa nao serve porque amortece (OP-225): esta e a unica das tres que pode cair.

### baixa — dono: curador

3 oportunidade(s) marcada(s) para virar lab e ainda sem lab.

### alta — dono: planejador

Dois pulsos consecutivos com ZERO hipotese testada (ate 2026-09-03). A regra do vazio esta EM VIGOR: oportunidade de pesquisa com artefato pronto passa a frente de defeito de rastreabilidade na ordem de escolha, ate um pulso registrar ao menos uma hipotese testada (planejador.md secao 4). O rito esta andando e a ciencia nao.


<!-- medidas bloqueios=34 tarefas_bloqueadas=17 op_abertas=8 labs_sem_objeto=2 nao_aplicado=1 def_divergencia-nao-comparada=49 def_passivo-cientifico=32 def_conclusao-alem-da-amostra=21 def_residuo-de-conserto=19 def_nao-classificada=8 def_regressao=1 -->
