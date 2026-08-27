---
id: bundle:efa10c84-bd5e-432e-b8c6-7b1b98d90012:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:efa10c84-bd5e-432e-b8c6-7b1b98d90012
---

# Instrucoes

Proposta pelo executor de T-115, confirmada por `agente-3` em 2026-08-26. Conferi nesta
montagem, por igualdade de string e sem truncamento (`OP-138`), que o `objetivo` (623
caracteres) e o `criterio_de_morte` (420 caracteres) de `tarefa.md` sao IDENTICOS aos campos
`objetivo` e `morte` do bloco `### tarefa: achar a amplitude em que a inadmissibilidade do
argmax de S19 atravessa 0,50, que a escada de T-115 nao alcancou` de `PROP-T-115`; que a
`classe: plataforma` foi carregada da proposta (`OP-443`); e que o `porque` integral da proposta
(824 caracteres) esta reproduzido dentro do campo `Instrucoes` de `tarefa.md` (1.436 caracteres),
tambem sem corte. As duas fontes estao congeladas neste bundle e a conferencia e refazivel.

ESTA TAREFA E UMA BUSCA COM RESPOSTA NAO PUBLICADA, MAS COM LIMITES PUBLICADOS, E VOCE TEM DE
SABER DISSO ANTES DE MEDIR. Ninguem mediu onde a fracao governante de `S19` atravessa `0,50`. O
que existe publicado limita a resposta pelos dois lados, e a aritmetica desses limites e a sua
contaminacao de expectativa. Ela e menor que a de T-115 — la a resposta estava escrita, com
numero, num parecer congelado — mas nao e zero, e vai declarada na secao 1 da entrega **nesta
forma, com os numeros**, e nao em prosa vaga:

- `RES-T-115` secao 5 mede a escada ate `20 h` e publica `f19(5 h) = 0,8205`,
  `f19(10 h) = 0,7362`, `f19(20 h) = 0,6935`. A queda por dobra esta **encolhendo**: `-0,0843`
  de `5` para `10 h`, `-0,0427` de `10` para `20 h`. **Leitura (i):** se ela continuasse
  encolhendo por um fator ~2 a cada dobra, a soma restante seria da ordem de `0,043`, a curva
  assintotaria perto de `0,65` e **o criterio de morte dispararia**;
- `RES-T-115` secao 4.2 mede o controle C-sat em `1.000 h` e publica `0,2507` para `S19`.
  **Leitura (ii):** se `0,2507` e o valor em `1.000 h` e a escada de T-117 vai ate `1.280 h`,
  a curva passa por `0,50` dentro do intervalo e **o criterio de morte nao dispara**;
- **as duas leituras se contradizem, o publicado nao decide qual esta certa, e eu nao medi.** A
  leitura (ii) NAO e prova: `1.000 h` nao e degrau da escada, C-sat usou as mesmas seeds mas
  outra amplitude, e nada publicado exclui nao-monotonia entre `20` e `1.000 h` — `RES-T-115`
  secao 5 ja exibe um trecho nao monotono em `S20`, que SOBE de `0,7057` (`10 h`) para `0,7258`
  (`20 h`). Escreva a sua predicao sabendo desta aritmetica, e escreva que ela e informada.

1. CONTEXTO: use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao
   use rede. **Nao leia a cadeia de eventos viva** de `research/tarefas/*/eventos/`: a entrada
   unica do replay e
   `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`,
   `sha256 af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 57.505 B, 1.296
   linhas, 114 tarefas, congelada em `2026-08-26T14:05:36.457Z`, e o seu programa tem de
   conferir esse `sha256` antes de qualquer conta. A viva ja andou desde entao, inclusive com os
   eventos desta propria tarefa; le-la mudaria o objeto e tornaria impossivel a reproducao da
   escada de T-115, que e o ground truth de nivel 5. Se faltar fonte, devolva com ponto-alvo
   (papel, secao 9): a falta e falha desta montagem.
2. EDICAO AUTORIZADA: NENHUMA fora da `outbox/`. Esta tarefa **mede**. Ela nao edita
   `RES-T-115` nem `RES-T-114`; nao resolve, nao retira e nao julga `RC-T-115` nem `RC-T-114`;
   nao toca `research/governanca/`; nao altera oportunidade nem parecer preexistente. E nao muda
   `C2`, `Q`, `C3`, `janelaRecenteDias`, o desempate por `W` menor, nem `calcularQ` — em
   particular **NAO imponha piso em `P25`**: `RES-T-115` secao 4.2 declara que o `calcularQ`
   congelado foi usado como esta e que nenhum piso foi imposto, e impor um agora mudaria o
   objeto. Os dois "menores consertos" que `RC-T-115` prescreve para `RES-T-115` sao do executor
   de T-115 pela devolucao, **nao seus**; `OP-483` ja mede que eles ficaram sem rota, e isso
   tambem nao e desta tarefa.
3. EXECUCAO: o instrumento e `perturbar-argmax.js` de T-115, congelado neste bundle
   (`COD-T-115`, `sha256 3cf2d8592085ccd4061b0a4d3107bf847e92d3987aab9270ef381ed88fdb444f`,
   34.514 B), que por sua vez traz verbatim o nucleo de `medir-c2-selecao.js` de T-114
   (`COD-T-114`, `sha256 1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452`,
   21.352 B). Nenhum dos dois e carregavel como modulo — nao exportam nada e chamam `main()` no
   topo de nivel (`OP-482`, aberta, `papel_alvo: diretor`). Copie deles, VERBATIM e declarando
   quais declaracoes, e troque APENAS o que a tarefa manda trocar. De `COD-T-114` vem `HORA`,
   `DIA`, `TERMINAIS`, `horas`, `mediana`, `GRADE_W`, `vazaoAsOf`, `quantil7`, `calcularQ`,
   `ordenar`, `iso`, `G1`, `G2`, `G3`, `S`, `GRADES`, `DEFINIDOR`, `mulberry32`, `embaralhar`,
   `medirGrade`, `n1`, `GT` e `verificarGroundTruth`. De `COD-T-115` vem `perturbar`, `fracao`,
   `estat`, `medirBlocos`, `extrairDeclaracao`, `conferirVerbatim`, `carregarCadeiaCongelada`,
   `saidaNaoPerturbada`, `SEEDS_POR_BLOCO` e `BLOCOS`. **Reimplementar do zero seria errado
   aqui, e a razao e metodologica:** T-117 continua a escada de T-115, e uma reimplementacao
   confundiria "o degrau novo mudou a fracao" com "a minha implementacao difere da dela".
4. SAIDA: `outbox/resultado.md` (obrigatoria); `outbox/propostas.md`, `outbox/codigo/*.js` e
   `outbox/tabelas/*.txt`, `*.csv`, `*.json` (opcionais e autorizadas). O caminho valido da
   entrega e `research/tarefas/T-117/outbox/`, e NAO `bundle/outbox/`, que contem apenas o
   `MANIFESTO.md` da allowlist — `OP-179` mede que as duas ferramentas do fluxo ensinam caminhos
   diferentes, e o executor de T-072 caiu nisso.
5. FONTES SOB PARECER, DECLARADAS (`OP-336`, `OP-367`). `RES-T-114`, `MED-T-114`, `CADEIA-T-114`
   e `COD-T-114` vem de `T-114`, `concluida`; `RES-T-115`, `MED-T-115`, `COD-T-115` e
   `PROP-T-115` vem de `T-115`, `concluida`. Logo os oito artefatos sao imutaveis e atravessam a
   porta `artefatoOutboxConcluida` sem declaracao de `origem_estado`. **Mas tarefa concluida nao
   fecha parecer, e os dois pareceres desta linhagem estao `aberta`:**
   - `RC-T-115` (`maior`, `aberta`, contra `RES-T-115`) mede no achado 1 que a `0,05 h` o argmax
     e **forcado por aritmetica de intervalo** — `Q(10d)` minimo possivel `1,8145` contra `Q`
     maximo possivel do melhor rival `1,5255` em `S19` —, que o criterio de morte de T-115 nao
     podia disparar, e que as 4.000 seeds daquele degrau nao carregam evidencia. **Isso limita o
     que voce herda e nao limita o que voce mede:** o mesmo parecer declara que *"a escada acima
     de `0,5 h` e C-sat continuam genuinamente amostrais e nada muda nelas"*, e os SETE degraus
     de T-117 vivem em `>= 20 h`. O item 8 abaixo obriga voce a **demonstrar** isso em vez de
     confiar nele. O achado 2 (`menor`) mede que `RES-T-115` secao 5 descartou a coluna
     `P25 < 0`, que vale `279` no degrau de `20 h` na saida bruta — e essa coluna e obrigatoria
     aqui, item 9;
   - `RC-T-114` (`maior`, `aberta`, contra `RES-T-114`) mede no achado 1 que o episodio positivo
     de `S19`/`S20` e a recuperacao de uma parada de `64,04 h` da propria agenda, e nao a
     inundacao de fila que `RES-T-114` secao 7.5 declara. **Isso nao e objeto de T-117** — T-117
     pergunta a que amplitude a selecao se desfaz, nao o que o episodio significa —, mas a
     entrega tem de dizer, na classificacao, que achar a amplitude de travessia nao responde ao
     achado 1 e nao o enfraquece. CITE SECAO E VALOR em todo numero que vier destas fontes.
6. NUNCA: escrever em `fontes-legadas/`, `legacy/` ou `obsidian/` (a raiz legada, hoje
   `fontes-legadas/` — ver o portao de precedencia abaixo e `OP-480`); promover claim; integrar
   a propria entrega; confirmar as proprias propostas; criar tarefa, oportunidade ou lab direto
   — voce PROPOE, papel secao 9.5.
7. LEASE: `OP-446` mede que a claim lease expira no meio de tarefa longa, e que a expiracao so
   aparece na transicao. Renove pela ferramenta antes de escrever a entrega; a expiracao nao
   invalida a medicao, mas invalida a transicao.
8. O LIMITE DE ARITMETICA DE INTERVALO E OBRIGATORIO, E ELE E O QUE COMPRA O DIREITO DE FALAR EM
   LINGUAGEM PROBABILISTICA. `RC-T-115` achado 1 mediu que T-115 publicou 4.000 seeds contra uma
   quantidade **degenerada**, e que nenhum dos controles de T-115 alcancava essa explicacao
   rival. Nao repita o defeito: em CADA degrau da escada, calcule e imprima, para `S19` e `S20`,
   o `Q` minimo possivel do argmax nao perturbado (`10d`) e o `Q` maximo possivel do melhor
   rival, pela mesma conta de limite de intervalo — para cada `W`, `s(W,t) -+ A` em cada celula
   com `s != null`, tomando o pior caso de `P75/P25` — e diga, degrau a degrau, se a garantia
   se mantem. **A afirmacao que voce tem de sustentar por medicao, e nao por citacao, e que em
   nenhum dos sete degraus o argmax e forcado.** Se em algum degrau a garantia se mantiver, as
   seeds daquele degrau nao sao evidencia e voce diz isso, exatamente como o parecer diz de
   T-115. Se a conta de limite for impossivel de fazer sem alterar `calcularQ`, isso e devolucao
   com ponto-alvo (papel, secao 9), nao improvisacao.
9. A COLUNA `P25 < 0` E OBRIGATORIA, POR DEGRAU E POR `W`, E ELA DISTINGUE DOIS MECANISMOS. Toda
   a escada de T-117 vive ACIMA do unico degrau em que `RES-T-115` viu `P25` negativo, entao o
   mecanismo que `RC-T-115` achado 2 nomeia deixa de ser marginal. Reporte, por degrau: a
   contagem de `P25 < 0` e `P25 = 0` **discriminada pelos sete `W`** (denominador 4.000 seeds
   cada, e 28.000 celulas-seed no total), e a distribuicao do argmax sobre os sete `W`. Sem isso
   a travessia de `0,50` fica indistinguivel entre duas causas diferentes:
   - **(a) sorteio** — a distribuicao do argmax se aproxima da distribuicao de saturacao que
     `RES-T-115` secao 4.2 publica para `S19` (`0,163 / 0,167 / 0,159 / 0,127 / 0,135 / 0,122 /
     0,128` para `0,5 / 1 / 2 / 3 / 5 / 7 / 10`);
   - **(b) ordenacao por `Q` negativo** — `calcularQ` devolve `P75/P25`, e com `P25 < 0` o `Q` e
     negativo; `ordenar` ordena por `Q` decrescente, logo um `W` com `P25` negativo vai para o
     FIM da lista e sai da disputa pelo argmax **por aritmetica, e nao por sorte**. Como os `W`
     grandes (`7d`, `10d`) tem os maiores `s`, o `P25` deles fica positivo por mais tempo, e o
     efeito pode SUSTENTAR a inadmissibilidade em vez de derruba-la.
   Reporte qual dos dois esta ativo no degrau da travessia — ou os dois — e reporte **antes de
   interpretar** (papel, secao 7). Isto e diagnostico, nunca veredito.
10. SE O CRITERIO DE MORTE DISPARAR — se em nenhum dos sete degraus `f19` cair abaixo de `0,50`
   — registre a medicao e entregue em `resultado_entregue` declarando que ele disparou. **NAO**
   leve a tarefa direto a `falhou`: a transicao terminal com `--por-criterio-de-morte` e do
   `revisor-critico`, e resultado negativo tambem passa por revisao. **NAO** acrescente degrau,
   **NAO** troque de modelo e **NAO** estenda a escada para escapar. E **nao** tire a conclusao
   que o proprio enunciado oferece — dizer que a escada e o instrumento errado e que se deve
   medir tolerancia pela razao margem/desvio e leitura sobre o metodo alheio, e quem a pratica e
   outro papel. Voce registra a medicao e o veredito da SUA tarefa.

PRE-REGISTRO OBRIGATORIO, E ELE E DE VOCE. Este manifesto fixa a ESCADA, o MODELO, as SEEDS, a
REGRA DE LEITURA, o REFINAMENTO, os CONTROLES e o GROUND TRUTH abaixo. O que ainda e seu, e que
tem de estar escrito num arquivo e hasheado por `sha256` ANTES de o programa de medicao existir:
a hipotese na forma do papel secao 2, a predicao (escreva-a sabendo a aritmetica das duas
leituras da secao de contaminacao acima — e escreva que ela e informada, nao cega), o criterio de
sucesso, o rigor pretendido, e a declaracao de contaminacao. Publique o valor do hash FORA da
regiao que ele autentica, com sentinela e receita reproduzivel: `RC-T-107` achado 3 mede um hash
impresso dentro da propria regiao que autentica, e `RES-T-114` secao 1.8 mostra a forma correta.
Copie a forma correta.

A ESCADA, PRE-REGISTRADA E FECHADA. `A_k = 20 x 2^k` horas, `k = 0..6`, isto e
`20 / 40 / 80 / 160 / 320 / 640 / 1.280 h` — **sete degraus**, razao 2, exatamente o intervalo
que `tarefa.md` nomeia. O degrau de `20 h` entra de proposito **apesar de ja estar publicado**:
ele e o unico ponto em que a escada de T-117 e a de T-115 se tocam, e reproduzi-lo com o valor
exato `0,6935` e o ground truth de nivel 5. O degrau de `1.280 h` e o ultimo porque e o que o
criterio de morte nomeia. **Nao acrescente degrau e nao remova nenhum**, nem depois de ver
numero — foi essa disciplina que o executor de T-115 respeitou ao recusar estender a propria
escada, e e a razao de esta tarefa existir.

O MODELO, HERDADO E NAO REESCOLHIDO. **M1** — ruido uniforme independente por celula, amplitude
`A`: para cada par `(W, t)` com `s(W,t)` nao nulo, `u ~ U(-A; +A)` independente, e usa-se
`s + u`. Celulas com `n = 0` (`s` nulo) NAO sao perturbadas e NAO consomem sorteio. E o modelo
que `tarefa.md` nomeia (*"o mesmo M1"*) e o que a escada de T-115 usou; usar outro romperia a
reproducao do degrau de `20 h`. **M2 NAO e medido nesta tarefa** — ele existe em `COD-T-115` e
`RES-T-115` secao 3.2 mede que ele coincide com M1 em `S19` e `S20` pela razao especifica de
`n(10d,t)` nunca coincidir com o `n` de outro `W`. Medi-lo aqui seria alargar o escopo; **nao
o exclua por esquecimento, diga na entrega que ele ficou fora e por que**.

AS SEEDS, E A DEPENDENCIA ENTRE DEGRAUS QUE ELAS CRIAM. `mulberry32`, **20 blocos de 200 seeds =
4.000 seeds por degrau e por grade**; o bloco `b` usa as seeds `(b-1)*200 + 1` ate `b*200`. E o
que `tarefa.md` pede (*"4.000 seeds por degrau"*) e o que T-115 usou. **O conjunto de seeds e o
MESMO em todos os degraus, e isso nao e detalhe:** os degraus compartilham numeros aleatorios
comuns, logo `f19(A)` e uma funcao quase deterministica de `A` sobre este conjunto, a curva sai
mais lisa do que amostragem independente daria, e a diferenca entre dois degraus vizinhos e
MENOS ruidosa que o erro binomial de cada um. Isso e vantagem para localizar a travessia e e
limitacao para afirmar o nivel absoluto. **Declare as duas coisas.** O erro binomial com 4.000
sorteios e da ordem de `0,008` no pior caso (`p = 0,5`) e com 200 por bloco, `0,035`; reporte
`<theta> +/- sigma` mais min e max sobre os 20 blocos, como o papel secao 4 pede para dado
simulado. **Os 4.000 sorteios nao sao 4.000 realizacoes do fenomeno** — sao 4.000 sorteios sobre
uma unica serie `s`, que e uma unica realizacao da fila. Diga isso.

A ESTATISTICA GOVERNANTE, E ELA E UMA SO. `S19`, M1, **fracao de seeds em que o argmax e
INADMISSIVEL por `C2`** — a mesma que governa em T-115 e a que o `criterio_de_morte` nomeia. A
segunda estatistica, `argmax == 10d`, vai reportada ao lado em todo degrau, e **nao** e o
veredito: `RES-T-115` secao 7.3 mede que as duas se separam acima de `0,5 h` e que
`argmax == 10d` ja atravessa `0,50` em `10 h` (`0,4570`), enquanto a inadmissibilidade nao
atravessa em degrau nenhum ate `20 h`. Trocar uma pela outra responderia outra pergunta. `S20`
vai medido e reportado nos mesmos degraus, porque a escada de T-115 o reporta e a comparacao e
gratuita — mas o criterio nomeia `S19` e so `S19`, e se os dois divergirem quem decide e `S19`.

A REGRA DE LEITURA DA RESPOSTA, FIXADA AGORA E NAO DEPOIS. A escada de razao 2 responde com
resolucao de **um fator 2**, e isso esta declarado antes de existir numero:

1. `A*` = **menor** degrau da escada em que `f19(A) < 0,50`. Se nao existir, o criterio de morte
   dispara e vale o item 10 das Instrucoes;
2. reporte `A*`, o intervalo `[A*/2, A*]` que o encerra, e a razao de **ambos** para o quantum
   de `0,1 h` — que e o que `tarefa.md` pede por escrito;
3. **monotonia nao e suposta, e ha razao publicada para nao supo-la.** `RES-T-115` secao 5 mede
   `S20` SUBINDO de `0,7057` (`10 h`) para `0,7258` (`20 h`). Portanto: reporte se `f19` e nao
   crescente ao longo dos sete degraus; reporte **todos** os degraus abaixo de `0,50`, nao so o
   primeiro; e reporte se `f19` volta a subir acima de `0,50` em algum degrau maior que `A*`. Se
   voltar, a "amplitude de travessia" nao esta bem definida, e **isso e resultado, nao
   inconveniente** — nao o esconda e nao escolha um dos cruzamentos.

O REFINAMENTO, PRE-REGISTRADO, SECUNDARIO E FECHADO. Um intervalo de fator 2 e resposta fraca
para "qual amplitude", e acrescentar refinamento depois de ver a escada seria escolher
instrumento vendo o teste. Por isso a regra e escrita agora, antes de qualquer numero existir:
**se e somente se** existir `A*`, rode exatamente **4 bisseccoes geometricas** dentro de
`[A_lo, A_hi] = [A*/2, A*]` — a cada passo meca `f19` em `sqrt(A_lo x A_hi)` com o mesmo M1 e as
mesmas 4.000 seeds, e mova o extremo do lado em que `f19` continua do mesmo lado de `0,50`. O
intervalo final tem largura `2^(1/16) = 1,0443`, isto e `4,43%`. Reporte o intervalo final e a
razao dele para o quantum. **O refinamento nunca e veredito:** o criterio de morte e julgado
sobre a escada de razao 2 e mais nada. E reporte, junto, o **piso de resolucao**: com 4.000
seeds o erro binomial e `0,008`, e a partir do passo em que a largura do intervalo mover `f19`
por menos que isso, o refinamento esta lendo o conjunto de seeds e nao a curva. Diga em qual
passo isso acontece, ou que nao aconteceu em nenhum dos quatro.

OS CONTROLES, PRE-REGISTRADOS. Sem eles um numero de travessia e indistinguivel de um artefato
do conjunto de seeds.

- **C-zero — identidade a ruido nulo, deterministico.** Amplitude `0`, M1, `S19` e `S20`: a
  fracao tem de ser EXATAMENTE `1,000000` nas duas, e `MED-T-115` secao 5 publica exatamente
  isso. Se nao for, o programa esta errado e **nenhum resultado dele vale** (papel, secao 3);
- **C-sat — saturacao, agora com valor publicado a bater.** Amplitude `1.000 h`, M1: `S19` tem
  de dar `0,2507` de inadmissivel, `0,1283` de `argmax == 10d`, `21.696` de `P25 < 0` em 28.000
  celulas-seed e `0` de `P25 = 0`; `S20`, `0,2632` / `0,1295` / `21.847` / `0`. Estes numeros
  estao em `MED-T-115` secao 8 e sao ground truth, nao estimativa. C-sat tambem e a ancora da
  leitura (ii): ele mede o piso, e `1.000 h` cai DENTRO da escada de T-117 (entre `640` e
  `1.280 h`), entao os dois degraus vizinhos tem de ser coerentes com ele. Reporte a coerencia;
  **nao a use para substituir a medicao dos degraus**;
- **C-seed — NOVO nesta tarefa, e ele e a resposta ao que T-115 nao tinha.** Repita a escada
  inteira dos sete degraus, em `S19`, com um conjunto de seeds **disjunto**: 20 blocos de 200
  sobre as seeds `4.001` a `8.000`, mesma estrutura, mesmo M1. Reporte a escada inteira e, em
  especial, se `A*` cai no MESMO degrau. Declare ANTES de rodar o que voce espera: com erro
  binomial de `0,008` e degraus separados por um fator 2, `A*` deve coincidir a menos que
  `f19(A*/2)` ou `f19(A*)` fique a menos de cerca de `0,02` de `0,50`. **Se `A*` mudar de
  degrau, essa discordancia E a resolucao real da resposta**, e ela vai no veredito como
  incerteza, nao numa nota de rodape;
- **os controles de dependencia do papel secao 4** (shuffle, jitter `sigma = 0,1`, sensibilidade
  a binning) **nao se aplicam**: nao ha medicao de dependencia aqui — nem correlacao, nem
  informacao mutua, nem `R2`, nem qui-quadrado. Diga isso em vez de omitir. O `jitter` do papel
  e, por acaso, quase o objeto desta tarefa; nao o confunda com ele: la ele e controle de
  artefato de discretizacao contra uma medida de dependencia, aqui a perturbacao E a medicao;
- **N1 de `RES-T-114` NAO se repete.** O modelo nulo de permutacao ja foi medido (`theta` medio
  `0,2470 +/- 0,0899`, min `0,110` em `S13`, max `0,400` em `S4`) e esta em `MED-T-114`. Ele
  responde outra pergunta. Cite o valor, nao o recompute — ele reaparece so como parte do ground
  truth de nivel 5, onde as linhas que o contem sao comparadas contra o publicado.

GROUND TRUTH, OBRIGATORIO E NO OUTPUT (papel, secao 3). O seu programa **comeca** conferindo, a
partir da cadeia congelada e de mais nada, e imprimindo a comparacao. Sao cinco niveis, e o
quinto e o que sustenta a tarefa inteira:

- **nivel 1 — a entrada.** `sha256` de `CADEIA-T-114` conferido em memoria antes de qualquer
  conta, mais `sha256` de `MED-T-114`, `COD-T-114`, `COD-T-115` e `MED-T-115` contra os valores
  da tabela "Arquivos" deste manifesto;
- **nivel 2 — verbatimidade MEDIDA, nao afirmada, contra DUAS fontes.** `COD-T-115` traz
  `extrairDeclaracao` e `conferirVerbatim`, que extraem cada declaracao nomeada e comparam
  string a string; estenda-os para conferir contra `COD-T-114` as 23 declaracoes do item 3 das
  Instrucoes e contra `COD-T-115` as 10 declaracoes de la. Imprima o resultado. Declare
  separadamente o que e **NOVO em T-117** e portanto nao conferivel por verbatimidade: as
  constantes da escada, a bisseccao, o controle C-seed, o limite de intervalo do item 8, o
  diagnostico por `W` do item 9 e a secao de relatorio. `RES-T-115` secao 2.1 registra que a
  primeira execucao desta conferencia REPROVOU e pegou comentarios perdidos — ela funciona;
- **nivel 3 — a grade primaria, 68 celulas.** `verificarGroundTruth` e a constante `GT` de
  `COD-T-114`: estados `criada / criada / criada / contexto_pendente / contexto_pendente`; `n`
  por instante nos sete `W`; cobertura mediana `0,000 / 0,059 / 0,198 / 0,287 / 0,450 / 0,554 /
  0,871`; `A(W)` `3,2 / 2,7 / 8,2 / 9,1 / 1,8 / 2,0 / 2,5`; `Q(W)` `1,71 / 1,74 / 3,75 / 3,13 /
  1,07 / 1,60 / 2,15`; `m` `2 / 3 / 4 / 5 / 5 / 5 / 5`;
- **nivel 4 — `S19` e `S20` nao perturbadas, celula a celula**, contra `RES-T-114` secao 3.2. Em
  `S19`: argmax `10d`, `Q = 1,82`, cobertura mediana `0,688`, reprovado; segundo `7d`,
  `Q = 1,52`, cobertura `0,504`, reprovado; corte `5d`; os sete `Q` em ordem `1,82 / 1,52 /
  1,50 / 1,16 / 1,12 / 1,07 / 1,07`. Em `S20`: argmax `10d`, `Q = 1,40`, cobertura `0,688`;
  segundo `7d`, `Q = 1,32`, cobertura `0,542`; corte `5d`; os sete `Q` `1,40 / 1,32 / 1,31 /
  1,12 / 1,06 / 1,06 / 1,00`, **incluindo o empate exato de ponto flutuante em `1,06` entre
  `W = 1` e `W = 2`**. Se o empate nao aparecer identico, pare. Some a isso a igualdade linha a
  linha da saida NAO perturbada contra `MED-T-114` secoes 0 a 2 — `RES-T-115` secao 2.4 mediu
  554 linhas e 0 divergencias, e o mesmo tem de sair aqui;
- **nivel 5 — a escada publicada de T-115, reproduzida numero a numero. E o mais forte, e e o
  que autoriza os degraus novos.** Rode a escada de T-115 exatamente como ela foi rodada —
  amplitudes `0,05 / 0,1 / 0,2 / 0,5 / 1 / 2 / 5 / 10 / 20 h`, M1, as mesmas 4.000 seeds — e
  compare com `MED-T-115` secao 7, com o mesmo numero de algarismos publicado:

  | A (h) | S19 inadm. | S19 argmax==10d | S20 inadm. | S20 argmax==10d | S19 P25<0 |
  |--:|--:|--:|--:|--:|--:|
  | 0,05 | 1,0000 | 1,0000 | 1,0000 | 1,0000 | 0 |
  | 0,1 | 1,0000 | 1,0000 | 1,0000 | 1,0000 | 0 |
  | 0,2 | 1,0000 | 1,0000 | 1,0000 | 1,0000 | 0 |
  | 0,5 | 1,0000 | 1,0000 | 1,0000 | 0,9948 | 0 |
  | 1 | 1,0000 | 1,0000 | 0,9483 | 0,8498 | 0 |
  | 2 | 0,9507 | 0,8795 | 0,8217 | 0,6190 | 0 |
  | 5 | 0,8205 | 0,6038 | 0,7392 | 0,4840 | 0 |
  | 10 | 0,7362 | 0,4570 | 0,7057 | 0,4283 | 0 |
  | 20 | 0,6935 | 0,3723 | 0,7258 | 0,4345 | 279 |

  mais C-zero e C-sat como acima. **Qualquer divergencia aqui invalida os degraus novos**, porque
  a unica coisa que os liga a escada de T-115 e a identidade do instrumento, da serie e das
  seeds. **Falhou o ground truth, nenhum resultado do programa vale** — pare e reporte, e nao
  interprete.

O QUE JA E SABIDO E QUE VOCE NAO PODE APRESENTAR COMO ACHADO NOVO: os nove degraus publicados de
`RES-T-115` secao 5, com os valores da tabela acima; que a escada de T-115 nao alcanca a
travessia e que P6 daquela tarefa foi falseada (`RES-T-115` secao 7.2); que o piso e `0,2507` em
`S19` e `0,2632` em `S20` a `1.000 h` (secao 4.2); que acima de `0,5 h` as duas estatisticas se
separam (secao 7.3); que na saturacao os `W` com `m = 4` sao argmax com mais frequencia que os
com `m = 5`, com a correlacao perfeita nas duas grades e o mecanismo NAO medido (secao 7.4); que
a `0,05 h` o resultado e forcado por aritmetica de intervalo (`RC-T-115` achado 1); e que a
margem/desvio de `S19` e `71,4` (`RES-T-115` secao 3). Cite-os com secao e valor; nao os
reapresente.

O QUE O REGISTRO LEGADO OBRIGA VOCE A TRATAR. `R-05` retratou *"Coord. Multiplicativas I.M.
67x"* com o motivo *"99.8% artefato de discretizacao"* (`RETRACTIONS` linha 8, `REGISTRY` linha
225): o registro ja matou uma claim por artefato de discretizacao, que e a familia do objeto
desta linhagem. Nao e precedencia de objeto — `R-05` e sobre coordenadas multiplicativas em
aritmetica — mas e o precedente metodologico. `R-08` (*"disp_min = 1-6/pi2 = 0.3921"*, motivo
*"Drift ln(x) + confirmation bias"*) e a razao de o pre-registro existir. `R-01` (*"delta>0 e
vies de selecao"*, motivo *"vies e floor() + p impar"*, `RETRACTIONS` linha 4) morde
especificamente aqui: ele e um caso em que **o efeito medido era artefato da construcao do
instrumento**, e o item 9 destas Instrucoes existe justamente para distinguir "a travessia e
sorteio" de "a travessia e o `ordenar` empurrando `Q` negativo para o fim da lista". `R-13`
(erro semantico que out-of-sample nao pega, `RETRACTIONS` linha 21) completa o que a linhagem
carrega.

### Fim das instrucoes

Sentinela de nao-truncamento: se esta linha nao aparecer em `bundle/instrucoes.md`, a secao `Instrucoes` foi cortada por um cabecalho de nivel 2 dentro do corpo e o bundle e invalido. `SENTINELA-T-117-INSTRUCOES-COMPLETAS`.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
