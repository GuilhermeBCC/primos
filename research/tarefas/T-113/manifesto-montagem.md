---
id: montagem:T-113:5c6d570e-ce07-48de-8f81-094a924ebae2
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-26
atualizado_em: 2026-08-26
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-113
papel: agente-cientifico
tarefa_sha256: 62db07280bc386537bfd2517cacecd63041ae5ecf1d8157f647b2ec9382ef5d7
tarefa_contrato_sha256: 04ced78bc57040827cc863854ee09c286d1dbc70dc5b6a224864586109736cc0
outbox: [resultado.md]
outbox_opcional: [propostas.md, codigo/reconciliacao.js, tabelas/ordenacoes_c2.txt]
---

# Plano de contexto minimo — T-113

## Instrucoes

Proposta pelo executor de T-107, confirmada por agente-2. Motivo declarado: medido em `RES-T-107` secao 7.1: a serie de `10d` na grade primaria e `17,7 / 15,2 / 15,7 / 7,2 / 7,3`, dois patamares separados pela troca de gargalo que `RES-T-072` secao 9.1 datou em `2026-08-22T16:00Z`, e `Q` le corretamente a distancia entre patamares como dispersao interior enquanto `A` a diluia contra o extremo. O ganho concreto: hoje `RES-T-107` secao 10 item 4 declara, como limitacao, que `Q` sozinha nao seleciona `W` — e uma limitacao escrita em prosa que nenhum criterio executavel captura, e quem trocar `C3` por `Q` sem ler essa linha seleciona a cumulativa. O que se perde ao nao fazer: a candidata entra em uso com um modo de falha conhecido e nao codificado, que e a mesma anatomia de `RC-T-106` achado 5 (um `C1` apresentado como parcimonia cujo efeito medido e inercia). Nao e duplicata da proposta anterior: aquela mede invariancia a **forma da grandeza**, esta mede interacao com o **filtro de admissibilidade**. CRITERIO DE MORTE: se sobre as duas grades de `RES-T-107` secao 3 a ordenacao de `Q` restrita aos `W` que `C2` admite (cobertura mediana <= 0,50) for identica a ordenacao de `Q` sobre os sete `W`, entao `C2` nao filtra nada em cima de `Q` e a pergunta nao existe — a tarefa **falha** por medir uma interacao que nao ha. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

O CRITERIO DE MORTE E O OBJETIVO DE `tarefa.md` NAO ESTAO TRUNCADOS, E ISSO FOI CONFERIDO E NAO SUPOSTO. `OP-138` mede que `propor.js`, funcao `ler`, casa cada campo com regex de UMA linha e descarta a continuacao. Comparei nesta montagem, por igualdade de string em Node, o campo `criterio_de_morte` do frontmatter de `research/tarefas/T-113/tarefa.md` com o campo `- morte:` do terceiro bloco `tarefa:` de `PROP-T-107` (congelado aqui): **identicos, 300 caracteres nos dois**. O mesmo para o objetivo contra `- objetivo:`: **identicos, 463 caracteres nos dois**. RESPONDA AO CRITERIO DE `tarefa.md`; ele esta integro. Nao abra oportunidade sobre truncamento: nao houve. E `OP-443` tambem NAO se repetiu: `PROP-T-107` declara `- classe: plataforma` e `tarefa.md` traz `classe: plataforma` — o campo entrou no template em 2026-08-25 e funcionou.

O QUE A TAREFA PEDE, DESEMBRULHADO. Sao **duas** grades, e sao as mesmas duas do criterio de morte de T-107, nomeadas por `RES-T-107` secao 3: (i) **os oito pontos** de `RES-T-047` secao 4 (12 a 19/ago, gargalo `criada`), cuja serie de `media_recente_horas` por `W` esta em `RES-T-072` secao 5; (ii) **a grade primaria** de `RES-T-106` (12:00Z de 20 a 24/ago, cinco instantes, top-1 movel). A **grade secundaria** de 21 instantes NAO esta no criterio de morte; ela pode ser reportada como sensibilidade, nunca como o teste que decide. Para cada grade, a comparacao pedida e entre **duas ordenacoes de `Q`**: a ordenacao de `Q` sobre os sete `W`, e a ordenacao de `Q` restrita aos `W` que `C2` admite. Note que isto NAO e a comparacao que T-107 fez: la a leitura `O3` comparava `Q` restrita contra `A` restrita; aqui e `Q` restrita contra `Q` completa. Sao objetos diferentes e o resultado de uma nao transporta para a outra.

"ORDENACAO RESTRITA" E AMBIGUA, E A AMBIGUIDADE E DO CRITERIO E NAO SUA — DECLARE AS LEITURAS ANTES DE OLHAR. O criterio de morte manda comparar uma ordenacao sobre 5 ou 6 elementos com uma ordenacao sobre 7. As duas nao sao do mesmo tipo, e existe mais de uma forma honesta de compara-las. Declare na secao 1 do `resultado.md`, ANTES de computar, **quais** leituras voce vai reportar e por que, e reporte **todas** as que declarar — nenhuma escolha posterior pode te resgatar. Leituras que a montagem enxerga, sem afirmar qual e a certa: (a) **subsequencia induzida** — a ordem relativa dos `W` sobreviventes; (b) **vetor de postos** — o posto numerico de cada `W` sobrevivente antes e depois da restricao; (c) **argmax** — o `W` que `Q` seleciona, que e a leitura que corresponde ao uso real, porque `C3` seleciona um `W` e nao uma permutacao. Se uma dessas leituras for verdadeira por construcao para QUALQUER filtro que apenas remova elementos, **diga isso com a demonstracao**, e trate a consequencia: um criterio de morte que dispara por necessidade matematica nao mede a interacao que a tarefa promete medir, e essa e uma medicao sobre o proprio criterio, que vale ser registrada. Isso NAO te autoriza a trocar o criterio — `tarefa.md` e o contrato, e `passou`/`falhou` sai dele como esta escrito (papel, secao 10: nao alterar criterio depois de aceitar). Registre o veredito na forma escrita, e registre ao lado o que a forma escrita deixa de medir.

`C2`, INTEGRAL E SEM PARAFRASE, DE `RES-T-106` SECAO 1.4: *"C2 — nao-redundancia. `W` e admissivel se `mediana_t [n(W,t) / passagens(W,t)] <= 0,50`."* Note que a grandeza e a **mediana das razoes por instante**, e nao a razao das medianas: na grade primaria as duas dao numeros diferentes, e a coluna publicada e a primeira. `n(W,t)` e o numero de passagens que FECHARAM em `(t - W, t]` pelo estado avaliado; `passagens(W,t)` e o total de passagens do estado ate `t`. A coluna `cobertura mediana` da grade primaria esta publicada em `RES-T-106` secao 4 e transcrita abaixo: `0,000 / 0,059 / 0,198 / 0,287 / 0,450 / 0,554 / 0,871` para `W = 0,5 / 1 / 2 / 3 / 5 / 7 / 10`. `C2` reprova `7d` e `10d` e admite os outros cinco.

A COBERTURA DOS OITO PONTOS NAO ESTA PUBLICADA PARA CINCO DOS SETE `W`, E ISSO E LIMITE MEDIDO NESTA MONTAGEM, NAO ESQUECIMENTO. `RES-T-072` secao 5 publica `n` nos oito pontos **so** para `W = 2d` e `W = 7d`, e publica o `total de passagens` por ponto (`34 / 34 / 41 / 41 / 52 / 64 / 68 / 71`, confirmado casa a casa contra a coluna `passagens` de `RES-T-047` secao 4, tambem no bundle). Para `W = 0,5d`, `1d`, `3d`, `5d` e `10d` o numerador nao existe em fonte nenhuma deste bundle, e produzi-lo exige replay, que **nao** esta autorizado aqui. O que o bundle entrega, e que e o que voce tem: os dois numeradores publicados, o denominador comum aos sete `W`, e o fato aritmetico de que `n(W,t)` e nao-decrescente em `W` com denominador independente de `W` — logo a cobertura e nao-decrescente em `W`, e a mediana tambem. Use isso para **bracketar** o conjunto admissivel dos oito pontos em vez de adivinha-lo, e reporte o bracket com os dois casos-limite, nao um so. Se voce concluir que o bracket nao decide o veredito, isso e resultado e vai dito; se concluir que precisa do `n` que falta, isso e devolucao com ponto-alvo (papel, secao 9) e **nao** e licenca para reabrir o repositorio.

`RC-T-107` E INSUMO DIRETO E ESTA ABERTO — LEIA O ACHADO 1 ANTES DE ESCREVER A SECAO 1. Severidade `maior`, estado `aberta`, contra a entrega-mae que produz as duas tabelas que voce vai usar. O achado 1 mede que, restrita aos quatro `W` com `m >= 5` na grade primaria — o unico regime em que `RES-T-107` secao 4 mede a robustez que `Q` promete —, a ordenacao de `A` e a de `Q` sao o **mesmo vetor** `[1,4,3,2]`, com o mesmo argmax `3d`; e que os postos que `RES-T-107` secao 3.2 reporta como movidos so se movem relativamente a entrada dos `W` de `m <= 4`. Isso alcanca T-113 de frente, porque **`C2` e um segundo filtro sobre a mesma grade**, e a pergunta "o que sobra quando eu restrinjo" ja tem uma resposta medida para um recorte vizinho. NAO julgue `RC-T-107`, nao o conserte e nao o trate como aceito — mas se a sua restricao por `C2` produzir o mesmo tipo de efeito que a restricao por `m`, isso tem de ser dito com numero, porque e a explicacao rival mais forte contra qualquer conclusao sua. O achado 2 mede que o ancoramento de `A` e cego ao interior das series, que e onde `Q` vive: se voce recomputar `Q` das series, o ancoramento contra `A` **nao** valida a sua leitura dos valores interiores.

GROUND TRUTH (PAPEL, SECAO 3): RECOMPUTE ANTES DE USAR. `Q`, `A`, os postos e a coluna de cobertura ja estao todos publicados; nada nesta tarefa exige medir instante novo. Antes de usar qualquer numero, recompute `A(W)` e `Q(W)` das series por instante transcritas abaixo e confira contra as colunas publicadas de `RES-T-107` secao 3, celula a celula. `Q = P75/P25` com quantis por interpolacao linear tipo 7 sobre os instantes com `n >= 1`, exatamente como `RES-T-107` secao 1.3 a definiu. Se a sua recomputacao nao reproduzir `A` = 3,2 / 2,7 / 8,2 / 9,1 / 1,8 / 2,0 / 2,5 e `Q` = 1,71 / 1,74 / 3,75 / 3,13 / 1,07 / 1,60 / 2,15 na grade primaria, **pare**: ou a transcricao esta errada, ou a sua leitura esta. Reporte a contagem de celulas conferidas e de falhas, como `RES-T-107` fez com 21 em 21.

O INSTRUMENTO E A TABELA DE T-107 NAO PUDERAM SER CONGELADOS PELA FERRAMENTA, E O DEFEITO JA ESTA REGISTRADO. `research/tarefas/T-107/outbox/codigo/estatistica.js` e `research/tarefas/T-107/outbox/tabelas/ordenacoes.txt` nao tem front matter, entao `researchFrameworkSource` os recusa; e `artefatoOutboxConcluida` exige `estado_operacional: concluida` na tarefa produtora, e `research/tarefas/T-107/tarefa.md` traz `em_conformidade`. Isso e exatamente `OP-448` (aberta, `papel_alvo: agente-cientifico`), que ja mede que o portao recusa tambem os estados intermediarios, e o residuo de `OP-445`. **Nao abra oportunidade duplicada.** O remedio desta montagem e o mesmo de T-107: `ordenacoes.txt` vai transcrito integral abaixo com o `sha256` da fonte. `estatistica.js` NAO vai suprido e nao precisa: voce reimplementa `Q` da definicao, que esta em `RES-T-107` secao 1.3, e isso e mais forte que copiar o instrumento — se a sua implementacao independente reproduzir as 21 celulas de ground truth, as duas se confirmam.

`OP-446` E OPERACIONAL E TE ALCANCA NA HORA DE ENTREGAR. A claim lease vive 300 s e so e adquirida na entrada de `reivindicada`, e `resultado_entregue` exige o mesmo token; execucao mais longa que 5 minutos recebe `[CLAIM_LEASE_REQUIRED]`. Esta aberta e `papel_alvo: agente-cientifico`. Nao abra duplicata; se cair nisso, readquira por `research/ferramentas/lease.js` e **declare o desvio na entrega**, como `RES-T-107` secao 12 declarou o seu.

ESCOPO E PERMISSOES.

1. CONTEXTO: use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao use rede, nao abra `research/tarefas/T-107/outbox/`. Se faltar fonte, devolva com ponto-alvo — a falta e falha desta montagem, nao sua.
2. EDICAO AUTORIZADA: NENHUMA fora da `outbox/`. Esta tarefa **decide sobre um criterio**; ela nao troca constante, nao edita `research/ferramentas/retrospectiva.js` (nem comentario), nao toca `research/governanca/`, nao altera oportunidade nem parecer preexistente. `janelaRecenteDias` fica como esta. Trocar `C3` por `Q`, ou embutir `C2` na definicao de `Q`, e **implementacao** e e de outra tarefa e de outro papel: o que T-113 entrega e a decisao com criterio declarado antes, e a medicao que a sustenta.
3. EXECUCAO: nao rode `retrospectiva.js`, com ou sem `--json` — ele grava `research/projecoes/retrospectiva-<data>.md` no fim de `main()`, e uma projecao nova seria efeito colateral fora da outbox. Ele entra no bundle como LEITURA, nao como programa: `OP-394` mede que o congelamento nao fecha transitivamente os `require` relativos, e os cinco dele nao estao aqui. Codigo que voce escrever roda so sobre numeros transcritos e vai para `outbox/codigo/reconciliacao.js`.
4. SAIDA: `outbox/resultado.md` (obrigatoria); `outbox/propostas.md`, `outbox/codigo/reconciliacao.js` e `outbox/tabelas/ordenacoes_c2.txt` (opcionais e autorizadas). O caminho valido da entrega e `research/tarefas/T-113/outbox/`, e NAO `bundle/outbox/`, que contem apenas o `MANIFESTO.md` da allowlist — `OP-179` mede que as duas ferramentas do fluxo ensinam caminhos diferentes, e o executor de T-072 caiu nisso.
5. FONTES MUTAVEIS, DECLARADAS: `RES-T-107` e `PROP-T-107` sao artefatos de `T-107`, que esta `em_conformidade` e nao `concluida`, sob `RC-T-107` `maior` e **aberto**; `RES-T-106` e de `T-106`, `bloqueada` sob `RC-T-106` bloqueante e aberto; `RES-T-072` e de `T-072`, `bloqueada` sob `RC-T-072` bloqueante e aberto. `OP-336` mede a permissividade que permitiu congela-las. CITE SECAO E VALOR em todo numero que vier delas, para que divergencia futura seja detectavel. Nao ha parecer bloqueante aberto contra **T-113**; os tres bloqueantes sao contra as ancestrais, e a secao 1 da entrega tem de dizer o que isso custa.
6. NUNCA: escrever em `legacy/` ou `obsidian/`; promover claim; integrar a propria entrega; confirmar as proprias propostas; criar tarefa ou oportunidade direto (voce PROPOE, papel secao 9.5).

### Dados transcritos 1 — `ordenacoes.txt` de T-107, integral

Fonte: `research/tarefas/T-107/outbox/tabelas/ordenacoes.txt`, `sha256 c57e20cfae7fcc3bb61e004ddf5b13a6294d0218228ffce7d497089fa104afe1`, 5.843 B, lido nesta montagem. Gerada por `estatistica.js` (`sha256 4c9da06cbd871d56f485155b21bd8e2dc6324f3457ef2fb09129518bec748650`, 10.695 B). Nenhum dos dois pode ser congelado pela ferramenta — ver as Instrucoes. A fonte usa ponto decimal; transcrevo com ponto, verbatim.

```
## Ground truth — A(W) recomputado contra a coluna publicada

### oito pontos (RES-T-072 sec. 5) — falhas: 0

| W (d) | A recomputado | A arredondado | A publicado | bate |
| 0.5 | 16.57 | 16.6 | 16.6 | sim |
| 1 | 29.93 | 29.9 | 29.9 | sim |
| 2 | 4.35 | 4.4 | 4.4 | sim |
| 3 | 2.85 | 2.9 | 2.9 | sim |
| 5 | 2.85 | 2.9 | 2.9 | sim |
| 7 | 2.43 | 2.4 | 2.4 | sim |
| 10 | 2.39 | 2.4 | 2.4 | sim |

### grade primaria (RES-T-106 sec. 4) — falhas: 0

| W (d) | A recomputado | A arredondado | A publicado | bate |
| 0.5 | 3.2 | 3.2 | 3.2 | sim |
| 1 | 2.7 | 2.7 | 2.7 | sim |
| 2 | 8.17 | 8.2 | 8.2 | sim |
| 3 | 9.13 | 9.1 | 9.1 | sim |
| 5 | 1.77 | 1.8 | 1.8 | sim |
| 7 | 2.04 | 2 | 2 | sim |
| 10 | 2.46 | 2.5 | 2.5 | sim |

### grade secundaria (RES-T-106 sec. 7.2) — falhas: 0

| W (d) | A recomputado | A arredondado | A publicado | bate |
| 0.5 | 99 | 99 | 99 | sim |
| 1 | 495 | 495 | 495 | sim |
| 2 | 495 | 495 | 495 | sim |
| 3 | 495 | 495 | 495 | sim |
| 5 | 2.79 | 2.8 | 2.8 | sim |
| 7 | 2.36 | 2.4 | 2.4 | sim |
| 10 | 3.03 | 3 | 3 | sim |

TOTAL DE FALHAS DE GROUND TRUTH: 0 em 21 celulas.

## Comparacao Q x A

### oito pontos (RES-T-047 sec. 4 / RES-T-072 sec. 5)

guarda de RES-T-106 secao 1.4 (m >= 3 instantes validos) reprova: nenhum

| W (d) | m validos | guarda | min | P25 | P75 | max | A(W) | Q(W) | posto A | posto Q |
| 0.5 | 8 | ok | 2.8 | 14.63 | 27.33 | 46.4 | 16.57 | 1.87 | 2 | 3 |
| 1 | 8 | ok | 1.5 | 10.65 | 27.58 | 44.9 | 29.93 | 2.59 | 1 | 1 |
| 2 | 8 | ok | 9.6 | 13.63 | 28.55 | 41.8 | 4.35 | 2.1 | 3 | 2 |
| 3 | 8 | ok | 9.6 | 17.52 | 24.33 | 27.4 | 2.85 | 1.39 | 4 | 5 |
| 5 | 8 | ok | 9.6 | 15.28 | 23.45 | 27.4 | 2.85 | 1.54 | 4 | 4 |
| 7 | 8 | ok | 9.6 | 16.7 | 22.9 | 23.3 | 2.43 | 1.37 | 6 | 6 |
| 10 | 8 | ok | 9.6 | 16.7 | 20.45 | 22.9 | 2.39 | 1.22 | 7 | 7 |

- O1 permutacao completa: A = [2,1,3,4,4,6,7] ; Q = [3,1,2,5,4,6,7] ; mesma = false
- O2 argmax: A = 1d ; Q = 1d ; mesma = true
- O3 permutacao restrita aos admissiveis (0.5, 1, 2, 3, 5, 7, 10): A = [2,1,3,4,4,6,7] ; Q = [3,1,2,5,4,6,7] ; mesma = false

### grade primaria (RES-T-106 sec. 1.3.2)

guarda de RES-T-106 secao 1.4 (m >= 3 instantes validos) reprova: 0.5

| W (d) | m validos | guarda | min | P25 | P75 | max | A(W) | Q(W) | posto A | posto Q |
| 0.5 | 2 | REPROVA | 0.5 | 0.78 | 1.33 | 1.6 | 3.2 | 1.71 | 3 | 5 |
| 1 | 3 | ok | 1 | 1.15 | 2 | 2.7 | 2.7 | 1.74 | 4 | 4 |
| 2 | 4 | ok | 1.2 | 1.58 | 5.9 | 9.8 | 8.17 | 3.75 | 2 | 1 |
| 3 | 5 | ok | 1.5 | 3.2 | 10 | 13.7 | 9.13 | 3.13 | 1 | 2 |
| 5 | 5 | ok | 8.7 | 11.7 | 12.5 | 15.4 | 1.77 | 1.07 | 7 | 7 |
| 7 | 5 | ok | 10.2 | 10.5 | 16.8 | 20.8 | 2.04 | 1.6 | 6 | 6 |
| 10 | 5 | ok | 7.2 | 7.3 | 15.7 | 17.7 | 2.46 | 2.15 | 5 | 3 |

- O1 permutacao completa: A = [3,4,2,1,7,6,5] ; Q = [5,4,1,2,7,6,3] ; mesma = false
- O2 argmax: A = 3d ; Q = 2d ; mesma = false
- O3 permutacao restrita aos admissiveis (1, 2, 3, 5, 7, 10): A = [3,2,1,6,5,4] ; Q = [4,1,2,6,5,3] ; mesma = false

### grade secundaria — SO sensibilidade

guarda de RES-T-106 secao 1.4 (m >= 3 instantes validos) reprova: nenhum

| W (d) | m validos | guarda | min | P25 | P75 | max | A(W) | Q(W) | posto A | posto Q |
| 0.5 | 11 | ok | 0.5 | 1.1 | 2.35 | 49.5 | 99 | 2.14 | 4 | 4 |
| 1 | 13 | ok | 0.1 | 1 | 2.1 | 49.5 | 495 | 2.1 | 1 | 5 |
| 2 | 17 | ok | 0.1 | 1.2 | 9.3 | 49.5 | 495 | 7.75 | 1 | 1 |
| 3 | 21 | ok | 0.1 | 3.2 | 12 | 49.5 | 495 | 3.75 | 1 | 2 |
| 5 | 21 | ok | 8.7 | 11.7 | 13.6 | 24.3 | 2.79 | 1.16 | 6 | 7 |
| 7 | 21 | ok | 9.7 | 10.4 | 18.4 | 22.9 | 2.36 | 1.77 | 7 | 6 |
| 10 | 21 | ok | 6.3 | 7.2 | 16.1 | 19.1 | 3.03 | 2.24 | 5 | 3 |

- O1 permutacao completa: A = [4,1,1,1,6,7,5] ; Q = [4,5,1,2,7,6,3] ; mesma = false
- O2 argmax: A = 1d ; Q = 2d ; mesma = false
- O3 permutacao restrita aos admissiveis (0.5, 1, 2, 3, 5, 7, 10): A = [4,1,1,1,6,7,5] ; Q = [4,5,1,2,7,6,3] ; mesma = false

## Criterio de morte de T-107 — dispara so se MESMA nas DUAS grades

| leitura | oito pontos | grade primaria | dispara |
| O1 | diferente | diferente | nao |
| O2 | mesma | diferente | nao |
| O3 | diferente | diferente | nao |

## Controle de ruptura — perturbar SO o minimo, tudo o mais igual

### oito pontos, W = 1d
| fator sobre o minimo | minimo | A(W) | Q(W) |
| 1 | 1.5 | 29.93 | 2.59 |
| 0.5 | 0.75 | 59.87 | 2.59 |
| 0.1 | 0.15 | 299.33 | 2.59 |
| 0.01 | 0.02 | 2993.33 | 2.59 |
| 0.001 | 0 | 29933.33 | 2.59 |

### primaria, W = 3d
| fator sobre o minimo | minimo | A(W) | Q(W) |
| 1 | 1.5 | 9.13 | 3.13 |
| 0.5 | 0.75 | 18.27 | 3.13 |
| 0.1 | 0.15 | 91.33 | 3.13 |
| 0.01 | 0.02 | 913.33 | 3.13 |
| 0.001 | 0 | 9133.33 | 3.13 |

### primaria, W = 2d
| fator sobre o minimo | minimo | A(W) | Q(W) |
| 1 | 1.2 | 8.17 | 3.75 |
| 0.5 | 0.6 | 16.33 | 4.14 |
| 0.1 | 0.12 | 81.67 | 4.52 |
| 0.01 | 0.01 | 816.67 | 4.62 |
| 0.001 | 0 | 8166.67 | 4.63 |

### secundaria, W = 3d
| fator sobre o minimo | minimo | A(W) | Q(W) |
| 1 | 0.1 | 495 | 3.75 |
| 0.5 | 0.05 | 990 | 3.75 |
| 0.1 | 0.01 | 4950 | 3.75 |
| 0.01 | 0 | 49500 | 3.75 |
| 0.001 | 0 | 495000 | 3.75 |

### primaria, W = 0.5d
| fator sobre o minimo | minimo | A(W) | Q(W) |
| 1 | 0.5 | 3.2 | 1.71 |
| 0.5 | 0.25 | 6.4 | 2.15 |
| 0.1 | 0.05 | 32 | 2.77 |
| 0.01 | 0.01 | 320 | 2.98 |
| 0.001 | 0 | 3200 | 3 |
```

### Dados transcritos 2 — cobertura e series por instante, da varredura de T-106

Fonte primeira: `research/tarefas/T-106/outbox/tabelas/varredura_w.txt`, `sha256 cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12`, 5.256 B — irresoluvel pela ferramenta pela mesma causa de `OP-448`. As linhas abaixo sao a mesma tabela que a montagem de T-107 transcreveu (`research/tarefas/T-107/manifesto-montagem.md`) e conferem casa a casa com a coluna `cobertura mediana` publicada em `RES-T-106` secao 4, que **esta** congelada neste bundle. Transcrevo com virgula decimal, que e a convencao dos documentos deste repositorio; nenhum digito muda.

#### grade primaria — 12:00Z de 20 a 24/ago, top-1 movel; estados: criada / criada / criada / contexto_pendente / contexto_pendente

`—` significa `n = 0` naquele instante, isto e, medida ausente e nao zero.

| W (d) | n por instante | mediana n | cobertura mediana | C2 (<= 0,50) | media_recente_horas por instante | A(W) | n>=1 |
|--:|---|--:|--:|---|---|--:|--:|
| 0,5 | 6 / 6 / 0 / 0 / 0 | 0 | 0,000 | ok | 0,5 / 1,6 / — / — / — | 3,2x | 2 |
| 1 | 9 / 14 / 6 / 0 / 0 | 6 | 0,059 | ok | 1 / 1,3 / 2,7 / — / — | 2,7x | 3 |
| 2 | 18 / 23 / 20 / 6 / 0 | 18 | 0,198 | ok | 4,6 / 1,2 / 1,7 / 9,8 / — | 8,2x | 4 |
| 3 | 28 / 32 / 29 / 21 / 6 | 28 | 0,287 | ok | 13,7 / 3,2 / 1,5 / 10 / 9,8 | 9,1x | 5 |
| 5 | 36 / 47 / 48 / 44 / 36 | 44 | 0,450 | ok | 15,4 / 11,7 / 8,7 / 12,5 / 12,1 | 1,8x | 5 |
| 7 | 56 / 69 / 56 / 54 / 50 | 56 | 0,554 | **reprova** | 20,8 / 16,8 / 10,5 / 10,2 / 11 | 2x | 5 |
| 10 | 77 / 91 / 88 / 77 / 76 | 77 | 0,871 | **reprova** | 17,7 / 15,2 / 15,7 / 7,2 / 7,3 | 2,5x | 5 |

A coluna `C2` acima e a leitura direta do limiar `<= 0,50` sobre a coluna `cobertura mediana` publicada; nao e medicao minha e nao antecipa nada do veredito, que e sobre **ordenacao** e nao sobre admissibilidade.

#### grade secundaria (6 em 6h, 20/ago 00:00Z a 25/ago 00:00Z, 21 instantes) — SO sensibilidade, e sem coluna de cobertura em fonte nenhuma

| W (d) | media_recente_horas por instante | A(W) | mediana n | n>=1 |
|--:|---|--:|--:|--:|
| 0,5 | 2 / 1,1 / 0,5 / 0,8 / 1,1 / 1,5 / 1,6 / 1,3 / 2,7 / 4 / — / — / — / — / — / — / — / — / — / — / 49,5 | 99x | 3 | 11 |
| 1 | 1,6 / 1,1 / 1 / 1 / 0,8 / 1,2 / 1,3 / 1,4 / 2,1 / 2,7 / 2,7 / 0,1 / — / — / — / — / — / — / — / — / 49,5 | 495x | 6 | 13 |
| 2 | 11,5 / 9,3 / 4,6 / 3,6 / 1 / 1,2 / 1,2 / 1,2 / 1,4 / 1,6 / 1,7 / 7,6 / 6,1 / 9,5 / 9,8 / 0,1 / — / — / — / — / 49,5 | 495x | 16 | 17 |
| 3 | 19,2 / 14,7 / 13,7 / 11,7 / 6,5 / 5,7 / 3,2 / 2,8 / 1,4 / 1,5 / 1,5 / 12 / 12,1 / 10,7 / 10 / 7,6 / 6,1 / 9,5 / 9,8 / 0,1 / 49,5 | 495x | 28 | 21 |
| 5 | 16,1 / 16,3 / 15,4 / 13,6 / 13 / 11,7 / 11,7 / 10,9 / 10,1 / 8,7 / 8,7 / 11 / 11,7 / 11,7 / 12,5 / 13,1 / 14,1 / 12,7 / 12,1 / 12 / 24,3 | 2,8x | 44 | 21 |
| 7 | 22,9 / 21,6 / 20,8 / 19,2 / 18,4 / 16,8 / 16,8 / 15,1 / 9,9 / 10,5 / 10,5 / 9,7 / 9,8 / 10,2 / 10,2 / 10,4 / 10,6 / 11 / 11 / 11 / 20,8 | 2,4x | 56 | 21 |
| 10 | 19,1 / 18,1 / 17,7 / 16,7 / 16,1 / 15,2 / 15,2 / 14,7 / 14,4 / 15,7 / 15,7 / 6,3 / 7 / 7,2 / 7,2 / 7,2 / 7,2 / 7,3 / 7,3 / 7,5 / 16,6 | 3x | 78 | 21 |

**A grade secundaria nao tem cobertura publicada em fonte nenhuma deste bundle**, e por isso `C2` nao e aplicavel a ela. Isso nao prejudica o criterio de morte, que nomeia so as duas grades de `RES-T-107` secao 3.

#### oito pontos — o que existe de `n` e de `passagens`, e o que NAO existe

De `RES-T-072` secao 5, integral das duas linhas publicadas, e de `RES-T-047` secao 4 para a coluna `passagens`:

| linha | 12/ago | 13/ago | 14/ago | 15/ago | 16/ago | 18/ago | 19/ago | 19/ago (vivo) |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| `passagens` (denominador, comum a todo `W`) | 34 | 34 | 41 | 41 | 52 | 64 | 68 | 71 |
| `n(2d, t)` | 20 | 22 | 14 | 19 | 22 | 16 | 18 | 18 |
| `n(7d, t)` | 20 | 22 | 34 | 40 | 45 | 61 | 59 | 50 |
| `n` para `W` = 0,5d, 1d, 3d, 5d, 10d | — | — | — | — | — | — | — | — |

As celulas de traco da ultima linha sao **ausencia de dado publicado**, e nao zero. A serie de `media_recente_horas` nos oito pontos, por `W`, esta em `RES-T-072` secao 5 e congelada neste bundle: `0,5d` = 16,5 / 26 / 46,4 / 31,3 / 15,6 / 19,2 / 11,7 / 2,8; `1d` = 9,6 / 26 / 44,9 / 32,3 / 11 / 25,9 / 14,8 / 1,5; `2d` = 9,6 / 10,1 / 41,8 / 32 / 26,9 / 27,4 / 20,7 / 14,8; `3d` = 9,6 / 10,1 / 22,9 / 25 / 27,4 / 24,1 / 22,7 / 20; `5d` = 9,6 / 10,1 / 22,9 / 20,1 / 18,9 / 27,4 / 25,1 / 17; `7d` = 9,6 / 10,1 / 22,9 / 20,1 / 18,9 / 21,2 / 22,9 / 23,3; `10d` = 9,6 / 10,1 / 22,9 / 20,1 / 18,9 / 21,2 / 20,2 / 19,4.

## Portao de precedencia

Busca por constante e termo tecnico exato, e nao por tema, sobre `legacy/brain/REGISTRY.md` (34.058 caracteres) e `legacy/brain/.research/RETRACTIONS.md` (2.432 caracteres), contando ocorrencias literais em minusculas por script, em 2026-08-26. Termos e contagens no par (REGISTRY, RETRACTIONS): `cobertura` 0 e 0; `redundancia` 0 e 0; `nao-redundancia` 0 e 0; `admissibilidade` 0 e 0; `criterio de admissibilidade` 0 e 0; `filtro de admissibilidade` 0 e 0; `janela cumulativa` 0 e 0; `cumulativa` 0 e 0; `interquartil` 0 e 0; `razao interquartil` 0 e 0; `iqr` 0 e 0; `quartil` 0 e 0; `percentil` 0 e 0; `p75` 0 e 0; `q(w)` 0 e 0; `a(w)` 0 e 0; `c2` 0 e 0; `estatistica de selecao` 0 e 0; `selecao de janela` 0 e 0; `janelarecentedias` 0 e 0; `media_recente_horas` 0 e 0; `ordenacao` 0 e 0; `permutacao` 0 e 0; `kendall` 0 e 0; `spearman` 0 e 0; `monotonia` 0 e 0; `robusta` 0 e 0; `estimador robusto` 0 e 0; `ponto de ruptura` 0 e 0; `breakdown point` 0 e 0; `mediana` 0 e 0; `amplitude` 0 e 0; `max/min` 0 e 0; `fracao coberta` 0 e 0; `sobreposicao` 0 e 0; `p25` **9 e 0**; `monotonic` **2 e 0**; `dispersao` **2 e 1**.

Os tres resultados positivos foram abertos e nenhum e colisao de objeto. **`p25` = 9 e artefato de substring**: as nove ocorrencias estao todas dentro de `secp256k1` (linhas 23, 105, 107, 108, 184, 185, 186 e 267 de `REGISTRY.md`), a curva eliptica das claims `C-017`, `C-019`, `C-062` a `C-064` e `C-106`. Nenhuma e o percentil 25. Registro porque a busca e literal e o falso positivo tem de aparecer, e nao ser filtrado em silencio. **`monotonic` = 2** sao `C-032` ("Dispersão decresce monotonicamente com H", confirmado) e `C-043` (residuo do crivo crescendo monotonicamente em direcao a zero, confirmado com `RC-C-043` achado 3 aberto). **`dispersao` = 2 e 1** sao `C-030`, `C-032` e as duas copias de `R-08` ("disp_min = 1-6/pi^2 = 0.3921"), retratado em 16/mai por *"Drift ln(x) + confirmation bias"*.

Objeto diferente em todos: os cinco sao enunciados aritmeticos sobre a distribuicao de primos ou sobre secp256k1, e T-113 e uma decisao sobre o criterio de admissibilidade de um parametro de alarme de fluxo. **Nao ha precedencia a respeitar**, e a tarefa nao afirma novidade cientifica nem pede promocao de claim — ela e `classe: plataforma`. O que o registro carrega e metodologico e vale aqui: `R-08` foi retratado por escolher a medida de dispersao que confirmava a hipotese de quem a escolheu, e T-113 vai escolher entre duas formas de um criterio de selecao. Por isso as Instrucoes exigem declarar as leituras de "ordenacao restrita" ANTES de computar.

O resultado negativo dos outros trinta e quatro termos e artefato da lista (`OP-074`, `OP-093`, `OP-253`): a lista foi montada a partir do objetivo, do criterio de morte e dos nomes que um criterio de admissibilidade plausivelmente usaria. Ausencia de precedente **nao** prova originalidade. `OP-093` mede que a varredura cobre unicode e ASCII mas nao LaTeX; aqui nao ha simbolo matematico em jogo — os termos sao palavras e nomes de constante —, entao a lacuna de LaTeX nao alcanca esta varredura.

## Contaminacao desta montagem, declarada e nao escondida

A etapa 0 e do mesmo ator que vai executar (`PAPEIS.md` §8), e a montagem exige ler as fontes para escolhe-las. Declaro, para que a pergunta 10 do `revisor-critico` tenha o que auditar: **eu li, nesta montagem, `ordenacoes.txt` inteiro e a coluna `cobertura mediana` da grade primaria antes de o pre-registro da etapa 1 existir.** Logo eu ja vi quais `W` o `C2` reprova e quais postos `Q` da. Nao computei nenhuma ordenacao restrita e nao formei conclusao — mas a cegueira nao existe, e afirmar que existe seria pior que a contaminacao. A mitigacao possivel e a mesma que `RES-T-107` secao 1.7 usou e que `RC-T-107` aceitou: o pre-registro da etapa 1 tem de ser **derivado de principio** (o que "ordenacao restrita" pode significar, e por que), congelado com `sha256` antes de computar, e tem de reportar **todas** as leituras declaradas, sem que nenhuma escolha posterior possa resgatar a conclusao.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| RES-T-107 | research/tarefas/T-107/outbox/resultado.md | 07a541baa778c26c5b17b2530344b72442d6a710fe509bc2c92021c8b7c1f4c0 | a entrega-mae: secao 1.3 define `Q = P75/P25` e os quantis tipo 7; secao 3 traz as DUAS grades do criterio de morte com `Q`, `A` e os postos; secao 4 mede os tres regimes por `m`; secao 7.1 e a anomalia que criou T-113; secao 10 item 4 e a limitacao em prosa que T-113 existe para codificar ou recusar. MUTAVEL — T-107 esta em_conformidade, nao concluida, sob RC-T-107 aberto |
| RC-T-107 | research/revisoes/RC-T-107-a-diferenca-de-ordenacao-da-grade-primaria-vem-inteira-do-re.md | ef6d7d246fc7de16a4260b3c50406e68ec2a4976f8f6c8cac401c9a44b32e50b | parecer maior ABERTO contra a entrega-mae. Achado 1 e insumo direto: restrita a m >= 5, a grade primaria da A = Q = [1,4,3,2], que e o precedente medido de "restringir a grade nao move o que voce esperava". Achado 2 mede que o ancoramento por A e cego ao interior das series, que e onde Q vive |
| PROP-T-107 | research/tarefas/T-107/outbox/propostas.md | 76acc6cc8d572f108624fe5682f89c240591dd3f7d4ec98b0271332e7f228cc1 | o texto integral da proposta que virou T-113, contra o qual conferi por igualdade de string que tarefa.md NAO esta truncada (OP-138) e que a classe plataforma foi carregada (OP-443); e a decisao de agente-2 que a confirmou |
| RES-T-106 | research/tarefas/T-106/outbox/resultado.md | 02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30 | secao 1.4 e a FONTE NORMATIVA de C1, C2, C3 e da guarda de 3 instantes — C2 e o objeto desta tarefa e o texto dele esta la, nao aqui; secao 4 publica a coluna cobertura mediana da grade primaria, o unico dado de cobertura congelado; secao 1.3.2 define a grade primaria. MUTAVEL — T-106 esta bloqueada sob RC-T-106 bloqueante e aberto |
| RC-T-106 | research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md | ba799723c655f8656dc1ed2dab68b97647c8f595c676adf03d3e2cce172cdde4 | parecer BLOQUEANTE e ABERTO contra RES-T-106. Achado 5 e insumo direto e a analogia que a propria proposta de T-113 invoca: mede que C1 e inalcancavel por construcao, um criterio apresentado como parcimonia cujo efeito medido e inercia. Se C2 sofrer do mesmo sobre Q, e o mesmo defeito. Achado 3 obriga a marca da guarda em W = 0,5d |
| RES-T-072 | research/tarefas/T-072/outbox/resultado.md | 3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f | secao 5 e a UNICA fonte de n e de total de passagens nos oito pontos — os dois numeradores publicados (2d e 7d) e o denominador comum —, e a serie de media_recente_horas por W nos oito pontos; secao 9.1 data a troca de gargalo em 2026-08-22T16:00Z, causa dos dois patamares de 10d. MUTAVEL — T-072 esta bloqueada sob RC-T-072 bloqueante e aberto |
| RC-T-072 | research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md | bfb7da09fbbb1de04a2635dcb480d6f082b739030121d075dac5cb96edcd7ddf | parecer BLOQUEANTE e ABERTO contra RES-T-072, cuja secao 5 fornece o n dos oito pontos. Entra porque omitir o bloqueante aberto contra uma fonte usada seria a omissao silenciosa que OP-367 mediu. NAO e o objeto de T-113: a forma mediana que ele propoe e a proposta IRMA, e nao esta |
| RES-T-047 | research/tarefas/T-047/outbox/resultado.md | 80399416c8c55347f70d5fd7ced6811af276c1385d3b370ec1f8e5b411921155 | secao 4 define, com fonte e linha por valor, os oito pontos que o criterio de morte nomeia, e publica a coluna passagens (34/34/41/41/52/64/68/71) contra a qual conferi o denominador de RES-T-072 secao 5 |
| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | 5a7696111a43f2531a65bfa434fe5aa2a24c564095711bae9c216315c068ca90 | LEITURA, nao alvo e nao programa: LIMIARES, medirVazao, janelaRecenteDias e o gatilho publicado — e o que media_recente_horas e passagens significam no codigo vivo, e e o artefato que herdaria a decisao desta tarefa. NAO carregavel: OP-394, os cinco require relativos estao fora do bundle. NAO executar (grava projecao) |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 3e7aa07685b9de1f791253e7af6d38dde40dc666c552691bf5dbb7d77562a403 | papel integral do executor, porque bundle/papel.md e apenas ponteiro (OP-143) |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-107/outbox/tabelas/ordenacoes.txt e research/tarefas/T-107/outbox/codigo/estatistica.js | irresoluveis pela ferramenta: sem front matter, researchFrameworkSource recusa; e artefatoOutboxConcluida exige concluida, enquanto T-107 esta em_conformidade. Ver "Referencias nao resolvidas" — a tabela vai SUPRIDA por transcricao integral com sha256; o instrumento nao vai suprido, de proposito |
| research/tarefas/T-106/outbox/tabelas/varredura_w.txt e research/tarefas/T-106/outbox/codigo/replay.js | mesma causa, com T-106 bloqueada (OP-445). A parte que T-113 precisa — a coluna cobertura mediana da grade primaria — esta publicada em RES-T-106 secao 4, que ESTA congelada aqui; o resto vai transcrito |
| research/ferramentas/tarefas.js, metadata.js, lease.js, papeis.js, propor.js, revisao-critica.js, labs.js, oportunidades.js | os require relativos de retrospectiva.js. retrospectiva.js entra como LEITURA e nao como programa; fechar a transitividade (OP-394) custaria a cadeia inteira de ferramentas para um arquivo que ninguem vai executar. lease.js e nomeado nas Instrucoes por OP-446 como saida operacional, e usa-lo e ato de fluxo, nao leitura de fonte |
| research/projecoes/ (retrospectivas publicadas) | nenhuma tem coluna media_recente_horas — medido em RES-T-106 e reconferido pelo revisor em RC-T-106, zero ocorrencias em nove arquivos —, entao nao acrescentam nem a grandeza que Q ordena nem o n por W que falta nos oito pontos. Excluidas por redundancia declarada, e nao por esquecimento: foi a omissao SILENCIOSA de projecao que OP-367 mediu contra a montagem de T-072 |
| research/oportunidades/OP-138, OP-143, OP-179, OP-336, OP-367, OP-394, OP-443, OP-445, OP-446, OP-448 | achados de processo, todos resumidos nas Instrucoes com o numero que os sustenta e com o que o executor deve fazer a respeito (que e, em quase todos, nao abrir duplicata). Congelar dez integrais convidaria a reconciliar defeito de fluxo alheio, que nao e esta tarefa |
| research/tarefas/T-112 e research/tarefas/T-105 | tarefas irmas vivas. T-112 nomeia replay.js e estatistica.js e nao toca C2; T-105 nao toca a estatistica de selecao |
| research/tarefas/T-107/bundle/ e research/tarefas/T-106/bundle/ | copias congeladas mais antigas das mesmas fontes. Usar as vivas evita servir dois sha256 do mesmo arquivo no mesmo bundle |
| research/migracao/propriedade.md | nenhuma das dez entidades deste bundle aparece no manifesto de propriedade, conferido por busca literal por RES-T-107, RC-T-107, PROP-T-107, RES-T-106, RC-T-106, RES-T-072, RC-T-072, RES-T-047, retrospectiva e T-113 (zero linhas em 691). Ele e lido para validar a montagem e nao e fonte desta tarefa |
| legacy/ | nenhuma fonte legada e necessaria: o objeto e o criterio de admissibilidade de um parametro de alarme de fluxo, nao corpus. A varredura de precedencia leu REGISTRY.md e RETRACTIONS.md e o resultado esta na secao acima |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| n(W, t) nos oito pontos para W = 0,5d, 1d, 3d, 5d e 10d | o numerador da cobertura. RES-T-072 secao 5 publica n so para 2d e 7d, e nenhuma outra fonte deste bundle o traz. Logo C2 NAO e diretamente computavel em 5 dos 7 W da grade dos oito pontos. NAO SUPRIDA e nao suprivel sem replay, que esta fora do escopo. O que o bundle da em lugar disso: os dois numeradores publicados, o denominador comum (34/34/41/41/52/64/68/71, conferido entre RES-T-072 secao 5 e RES-T-047 secao 4) e a monotonia de n em W com denominador fixo. As Instrucoes mandam bracketar e reportar os dois casos-limite, e proibem adivinhar |
| cobertura por instante na grade secundaria de 21 instantes | nao publicada em fonte nenhuma. Nao prejudica: a grade secundaria nao esta no criterio de morte, e sem cobertura C2 simplesmente nao se aplica a ela. Reporte-a, se reportar, so como sensibilidade de Q e sem C2 |
| research/tarefas/T-107/outbox/codigo/estatistica.js | o instrumento que gerou ordenacoes.txt. Irresoluvel por OP-448. NAO suprido, e de proposito: RES-T-107 secao 1.3 define Q por formula fechada, e reimplementar da definicao e reproduzir as 21 celulas de ground truth e um controle mais forte que copiar o codigo |
| serie de media_recente_horas em qualquer instante posterior a 25/ago 00:00Z | so existe por replay, e replay nao esta autorizado nesta tarefa. A decisao e tomada sobre as duas grades que o criterio de morte nomeia, ambas historicas e congeladas |
| serie de vazao.paradas filtrada por estado ao longo do tempo | herdada de RES-T-047 secao 5, RES-T-072 secao 12 item 5, RES-T-106 limitacao 4 e RES-T-107 limitacao 2. Continua nao resolvida em todas as montagens desta linhagem, e nao alcanca o objeto de T-113 |
