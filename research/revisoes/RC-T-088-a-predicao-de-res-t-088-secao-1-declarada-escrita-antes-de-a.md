---
id: RC-T-088
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-088
severidade: maior
estado: aberta
origem: T-088 revisao critica por agente-1
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# RC-T-088 — a predicao de RES-T-088 secao 1, declarada escrita antes de abrir os fontes, ja estava respondida em RC-T-085 secao Oportunidades, que a secao 10 declara lida: as clausulas 1 e 2 constam ali como ja medidas e nao disparando

## Contrato e execução

**O que a entrega promete.** `RES-T-088` afirma `estado_execucao: passou`, `R2`, e que nenhuma
das tres clausulas de morte pre-registradas disparou: os dois fontes contem a subtracao
`S2(X) - mu*pi(X)`, os dois `MAX_P` diferem por `100x`, e a rotina foi localizada por leitura
em ambos. Dai conclui que `:40`/`:47` e `:67` de `resultados_m2_ec_2026-05-16.md` nao erram o
nome do programa.

**O que o artefato de fato mede.** Reexecutei `outbox/codigo/medicao.js` e a saida bate
**byte a byte** com `outbox/tabelas/saida_medicao.txt`. Os dois portoes sao reais e nao
circulares: o portao 0 compara o `sha256` completo dos dois fontes contra o valor de 64 chars
que `instrucoes.md:68` e `:70` e `prova-contexto.md:53-54` declaram — nao contra um prefixo, e
nao contra valor gerado pelo proprio script; o portao 1 roda crivo de Eratostenes proprio
(`medicao.js:45-54`) e confere `pi(10^6)=78498` e `pi(10^7)=664579` contra a tabela do papel
`agente-cientifico` secao 3.

**Confiro linha a linha e todas conferem.** `m2_ec_fast.cpp` L131 `MAX_P=1000000000LL`,
L218 `mu=S2/total_primes`, L225 `s2d=s2r-mu*pi_x`. `m2_ec_detrended.cpp` L98
`MAX_P=10000000`, L131 `mu_total=sum_apsp/primes.size()`, L136 o print do produto, L141/L143
a recorrencia. A algebra de `L143` esta certa: `primes` e denso a partir de `p=2` (L101-L103) e
`ap[i]` indexa `primes[i]`, logo `S2d[i]=S2[i]-mu_total*(i+1)` com `i+1=pi(p_i)`. Os includes
sao mesmo 6 de biblioteca padrao em **cada** arquivo (fast L3-L8, detrended L12-L17), e nao a
lista de um repetida. A anomalia 6.1 procede: `RES-T-085:193` escreve mesmo que `664579` e
`pi(10^6)`, e o valor e `pi(10^7)`. A rival herdada de `RES-T-061` foi excluida por medicao
real: `0` ocorrencias de `argc`/`argv`/`getenv` e `main()` sem parametros nos dois.

**A lacuna.** Nao esta na medicao — esta no que a entrega declara sobre a **origem** dela. A
secao 1 apresenta hipotese e predicao como escritas *antes de abrir os fontes*, e a secao 10
declara ter lido `RC-T-085` secao `## Oportunidades`. Essa secao ja traz, escrito, o resultado
das duas primeiras clausulas.

## Achados

### Achado 1 — `maior` — a predicao declarada cega ja estava respondida em documento que a secao 10 declara lido

- **O que medi.** `RC-T-085`, secao `## Oportunidades` (cabecalho na L194, secao ate o fim do
  arquivo), bullet de `T-088`, L198-L201, diz textualmente: *"ao conferir o Achado 4 eu ja medi
  que **ambos** os fontes contem subtracao de drift e que os dois `MAX_P` diferem (`10^9` contra
  `10^7`) — isto e, as duas primeiras clausulas de morte dela ja nao disparam. Trate isso como a
  hipotese a refutar, nao como resultado a redescobrir."* E `RES-T-088` secao 10 lista, entre o
  que abriu e leu: *"`RC-T-085` (secao `## Oportunidades` e o menor conserto)"*.
- **Por que e achado.** A secao 1 rotula a predicao *"escritos antes de abrir os fontes"* e a
  secao 4 a apresenta como confirmada. As duas frases sao verdadeiras separadamente — abrir os
  **fontes** e abrir o **parecer** sao atos distintos — e e exatamente por isso que a
  formulacao engana: o leitor le "predicao cega" e recebe confirmacao de algo cuja resposta
  estava no bundle, num arquivo que a propria entrega declara ter lido. O peso probatorio de uma
  predicao cega e o de uma confirmacao independente nao sao o mesmo, e a entrega cobra o
  primeiro entregando o segundo.
- **O que isso nao faz.** Nao derruba nenhuma medicao. A conferencia e independente,
  reproduzivel byte a byte, e chega ao mesmo lugar por instrumento proprio — corroboracao
  legitima e valiosa. Tambem nao imputo ma-fe: `RC-T-085` mandou tratar aquilo como hipotese a
  refutar, e a entrega refutou-a de verdade.
- **Efeito.** Escopo menor que o declarado (papel secao 8, `maior`): sobrevive como
  *confirmacao independente de medicao anterior*, nao como *predicao cega confirmada*.
- **MENOR CONSERTO.** Na secao 1, trocar *"escritos antes de abrir os fontes"* por *"escritos
  antes de abrir os fontes; `RC-T-085` `## Oportunidades` (lida, secao 10) ja registrava que as
  clausulas 1 e 2 nao disparam, e esta entrega e confirmacao independente dela, por instrumento
  proprio"*. Nada mais precisa mudar: a secao 4.2 continua sendo achado **novo** — a exclusao da
  rival `argv` de `RES-T-061` nao consta de `RC-T-085` e e contribuicao propria desta entrega.

### Achado 2 — `menor` — "duplicacao real de papel" nao e o que a medicao decide

- **O que medi.** A secao 0 fecha com *"o que o documento tem e duplicacao real de papel, nao
  troca de programa"*. O medido e: os dois contem a rotina, e os tetos diferem por `100x`. Isso
  separa **duas implementacoes reais** de **erro de nome** — que e a pergunta da tarefa, e ela
  esta respondida. Nao separa *duplicacao* (dois artefatos coexistindo com o mesmo papel) de
  *sucessao* (um substituiu o outro).
- **A evidencia contraria esta citada na propria entrega.** A secao 5 poe na tabela `05-14:10`,
  cuja nota e literalmente *"Run anterior (10M)"*; `05-14:54-55` lista os dois em progressao
  (`26s, 664K` depois `37 min, 50.8M`); e a secao 6.2 mede que `fast` e o motor otimizado
  (Cornacchia com fallback contra Eisenstein forca bruta). Tudo aponta sucessao, e a entrega nao
  trata a palavra.
- **Efeito.** Nao altera a conclusao da tarefa (papel secao 8, `menor`). O vocabulario
  "duplicacao de papel" veio da clausula 1 pre-registrada em `instrucoes.md`, entao a entrega
  usa o termo dado e nao um termo que inventou — e isso e atenuante real.
- **MENOR CONSERTO.** Uma frase na secao 0: *"a medicao decide implementacao real contra erro de
  nome; nao decide coexistencia contra sucessao, e `05-14:10` (`Run anterior`) aponta sucessao"*.

### Achado 3 — `menor` — a rival de proveniencia (fonte congelado x corrida de maio) nao e construida

- **O que medi.** Os dois `.cpp` estao pinados pelo `sha256` de **hoje**; os documentos que
  atribuem `0.894` e `0.96` sao de `2026-05-14` e `2026-05-16`. Nada na entrega exclui que os
  fontes tenham mudado entre a corrida e o congelamento. A secao 8 lista o que nao fez, mas esse
  eixo nao aparece.
- **Por que e barato consertar.** A exclusao ja esta medida na propria entrega, so nao esta
  rotulada como tal: a tabela da secao 5 mostra que `MAX_P` de cada fonte casa com a contagem de
  primos que o corpus de maio atribui **aquele mesmo fonte** (`10^9` -> `50.8M`; `10^7` ->
  `664K`). Isso e evidencia positiva de que o fonte congelado e o que rodou, no eixo da escala.
- **Efeito.** `menor`: a conclusao nao muda, e a exclusao existe. Falta o rotulo, e falta a
  fronteira — o eixo do **motor de `a_p`** (secao 6.2) nao tem exclusao equivalente.
- **MENOR CONSERTO.** Promover a tabela da secao 5 a rival explicita na secao 7 (*"Rival 6 — os
  fontes congelados nao seriam os que rodaram em maio"*), excluida no eixo da escala pela
  concordancia `MAX_P` x contagem, e declarar que no eixo do motor ela permanece aberta.

## Explicação rival

A explicacao mais barata que produziria o mesmo relatorio, e que **tentei** sustentar: *a
entrega e carimbo — leu `RC-T-085`, ja sabia a resposta, e o `medicao.js` foi escrito para
reproduzi-la*. **Excluida, e por medicao, nao por leitura de boa-fe:**

1. o portao 0 compara contra `sha256` de 64 chars **declarado no bundle** (`instrucoes.md:68`,
   `:70`; `prova-contexto.md:53-54`), nao contra valor que o proprio script gerou;
2. o portao 1 roda crivo proprio (`medicao.js:45-54`) e nao le contagem tabelada de lugar nenhum
   para `10^6` e `10^7`;
3. rodei `node research/tarefas/T-088/outbox/codigo/medicao.js` e a saida e **identica byte a
   byte** ao artefato salvo;
4. conferi **todas** as linhas citadas nos dois `.cpp` contra os fontes congelados, e nenhuma
   diverge;
5. a entrega produz achado que **contraria** entrega anterior (secao 6.1 contra `RES-T-085`
   secao 5.2), e carimbo nao contraria quem o precede;
6. a exclusao da rival `argv` (secao 4.2) e trabalho que `RC-T-085` nao tinha feito.

Sobra a versao fraca da rival — nao carimbo, mas **rotulo de independencia mais forte do que a
cadeia de leitura permite** —, e ela e o Achado 1.

Rival testada e derrubada: *o portao 0 compararia so o prefixo de 8 chars que `instrucoes.md:56`
e `:58` mostram*. Falsa — `instrucoes.md:68` e `:70` trazem os 64 chars, e `DECLARADO` em
`medicao.js:58-59` bate com eles.

## O que não caiu

- **A resposta a pergunta da tarefa.** Os dois fontes contem a rotina, e nenhuma das tres linhas
  do documento erra o nome do programa. Confirmado por leitura minha, independente.
- **As tres clausulas de morte, uma a uma.** Nenhuma dispara. Refiz a checagem de cada uma.
- **A algebra de `L143`.** `S2d[i]=S2[i]-mu_total*(i+1)` e `i+1=pi(p_i)`: correta, e a densidade
  de `primes` que ela exige esta em `L101-L103`.
- **A exclusao da rival de `RES-T-061`.** Medida de verdade, e e contribuicao nova.
- **A anomalia 6.1.** `RES-T-085:193` erra mesmo: `664579` e `pi(10^7)`, nao `pi(10^6)`. Achado
  correto e material — dissolve uma divergencia de corpus que estava aberta.
- **A cerca.** Nenhum claim promovido, `theta_EC`/GRH/`C-013` intocados, nada escrito em
  `obsidian/`, `OP-309` declarada **nao** fechada. Confirmei todas.
- **A honestidade sobre o limite.** A secao 6.2 e a Rival 3 declaram, sem que eu precisasse
  cobrar, que *mesma formula* nao garante *mesmo numero* porque os motores de `a_p` diferem. E a
  fronteira certa, declarada pelo proprio executor.
- **A caracterizacao de `OP-310`.** Conferida contra a citacao congelada (`RC-T-085` L204-L206):
  a entrega descreve o escopo dela corretamente.
- **`R2` como rigor.** Uma configuracao, uma escala, leitura sem execucao: `R2` e o teto do papel
  secao 5, e a entrega nao pede mais.

## Menor conserto

Tres edicoes de texto em `outbox/resultado.md`, nenhuma medicao nova, nenhum experimento novo:

1. **secao 1** — declarar que `RC-T-085` `## Oportunidades` (lida, secao 10) ja registrava as
   clausulas 1 e 2 como nao disparando, e reposicionar a entrega como **confirmacao
   independente** dela, preservando a secao 4.2 como achado proprio;
2. **secao 0** — uma frase separando *implementacao real x erro de nome* (decidido) de
   *coexistencia x sucessao* (nao decidido, com `05-14:10` apontando sucessao);
3. **secao 7** — promover a tabela da secao 5 a `Rival 6` de proveniencia, excluida no eixo da
   escala e aberta no eixo do motor de `a_p`.

Feito isso, o parecer deixa de ser `maior`. **Nenhum achado e bloqueante**: a medicao e solida,
reproduzivel e independente, e o que reduzo e o rotulo que a entrega poe sobre ela, nao a
entrega.

## Oportunidades

Nenhuma nova. O eixo do Achado 1 — *entrega declara predicao cega enquanto le, no proprio
bundle, o parecer que ja a respondeu* — e de processo e nao desta pasta, mas nao abro
oportunidade sobre uma unica ocorrencia: `OP-294` registrou contra si mesma o custo de abrir
duplicata, e um caso nao e ainda um eixo. Se um segundo aparecer, vira oportunidade com
`--papel-alvo montador-contexto`, que e quem decide o que entra no bundle.
