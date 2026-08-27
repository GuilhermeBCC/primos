---
id: montagem:T-117:437f5745-e3ca-4e8f-aac6-93f518df13f7
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-26
atualizado_em: 2026-08-26
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-117
papel: agente-cientifico
tarefa_sha256: aa67eb963a84403d4be706a4e6514459cb4f03fde5b73b3f10f1508f30b42d8c
tarefa_contrato_sha256: 22b6669b8def3029a429a72cd21c3653b09cf1620a928013bd6f527c366815cc
outbox: [resultado.md]
outbox_opcional: [codigo/*.js, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.txt]
---

# Plano de contexto minimo — T-117

## Instrucoes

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

## Portao de precedencia

Busca por **constante e termo tecnico exato**, e nao por tema (papel, secao 0.2), sobre
`fontes-legadas/brain/REGISTRY.md` (35.690 B) e
`fontes-legadas/brain/.research/RETRACTIONS.md` (2.593 B), em 2026-08-26. Em contagem de
caracteres o `REGISTRY` tem **34.058 unidades de codigo UTF-16** e **34.038 pontos de codigo**
(a diferenca de 20 sao caracteres fora do plano basico, e `String.prototype.length` conta
unidades); o `RETRACTIONS` da **2.432** nas duas, porque nao tem caractere fora do plano basico.
Registro as duas unidades para que o numero seja reproduzivel em qualquer linguagem.

**A raiz legada resolvida em disco e `fontes-legadas/`, e nao `legacy/`.** O papel secao 0.1 e
`DESPERTAR.md` secao 7 nomeiam `legacy/`, que **nao existe em disco**; `lib/legado.js` resolve
`RAIZES = ["legacy", "obsidian", "fontes-legadas"]` pela primeira que existir. O meu script
imprime a raiz que resolveu (`fontes-legadas/`) antes de ler qualquer coisa, e os dois arquivos
batem em bytes com os que as montagens de T-114 e T-115 declararam. `OP-480` (`aberta`,
`papel_alvo: diretor`) ja mede este descompasso normativo; **nao abro duplicata**.

A busca e literal, por `indexOf` byte a byte em minusculas, sem regex e sem interpretacao de
escape, em duas passadas: literal e normalizada por acento (NFD com remocao de diacriticos,
porque a literal nao casa `Dispersao` com `Dispersão` — a cegueira que `OP-147` mede).
**145 termos, 0 duplicados**, sendo 16 em grafia LaTeX/simbolica. `OP-481` (`aberta`,
`papel_alvo: agente-cientifico`) mede a terceira camada de escape de `OP-093` — o parser de
string do proprio JavaScript come a barra invertida de um termo LaTeX escrito como literal, sem
aviso. Apliquei o conserto que `OP-481` prescreve: a barra e construida em tempo de execucao por
`String.fromCharCode(92)`, e o relatorio imprime `BS e um caractere de codigo 92, comprimento 1`
mais a lista efetiva por `JSON.stringify`, para que o negativo seja auditavel. Depois do
conserto o termo LaTeX de maximo casa **2 vezes na linha 157** — exatamente o que as montagens
de T-114 e T-115 mediram de forma independente, o que confirma que o conserto esta ativo neste
script e nao apenas citado. O script integral esta transcrito na secao "Proveniencia".

**22 termos positivos no REGISTRY, 6 no RETRACTIONS. Nenhum com colisao de objeto.**

| termo | REGISTRY | RETRACTIONS | o que e |
|---|--:|--:|---|
| `floor` | 2 (linhas 221, 222) | 2 (linhas 4, 5) | `R-01` e `R-02`, as duas copias. E o `Math.floor` de um crivo aritmetico, nao piso de amplitude nem piso de sorteio. **Retratados** — e `R-01` e o precedente metodologico das Instrucoes |
| `dobra` | 1 (linha 195) | 0 | `C-068`, *"qpair64 ... dobra linearmente para o `lane_mask`"*. E dobra no sentido de mapear, nao de duplicar amplitude |
| `step` | 1 (linha 126) | 0 | `C-077`, *"21 vs 112 steps em P17"*. Passo de algoritmo de poda, nao degrau de escada |
| `discretizacao` (normalizada) | 1 (225) | 1 (8) | **`R-05`**, as duas copias: *"99.8% artefato de discretizacao"*. **Retratado.** Precedente METODOLOGICO, ja nas Instrucoes; nao e colisao de objeto |
| `p25` | 9 (linhas 23, 105, 107 duas vezes, 108, 184, 185, 186, 267) | 0 | **artefato de substring**: as nove estao dentro de `secp256k1`. Nenhuma e o percentil 25. Mesma medicao das montagens de T-114 e T-115 |
| `corte` | 1 (130) | 0 | `C-081`, prosa de retratacao pendente por `OP-105`. Nao e corte de admissibilidade |
| `limiar` / `threshold` | 1 (144) / 1 (143) | 0 | `C-099` (limiar `n*_3 = 11` de grafos cospectrais) e `C-098`. Limiar combinatorio, nao de cobertura |
| `0.50` | 1 (163) | 0 | `C-040`, `theta_Riemann(psi-x) ~ 0.503`. Coincidencia decimal com o limiar `0,50` de `C2`; objetos sem relacao |
| `monotonic` | 2 literal, 3 normalizada (152, 166, 205) | 0 | `C-032`, `C-043`, `C-073`. Monotonia aritmetica, nao a da cobertura em `W` |
| `throughput` | 1 (274) | 0 | *"Throughput V58 = 89M jumps/s"*. Vazao de PROGRAMA, nao de fila de tarefas |
| `out-of-sample` | 1 (233) | 1 (21) | as duas copias de `R-13`. **Retratado.** Licao de metodo, ja nas Instrucoes |
| `vies de selecao` / `selecao` (normalizada) | 1 / 2 (221) | 1 / 2 (4) | as duas copias de `R-01`. **Retratado.** Licao de metodo |
| `admissivel` (normalizada) | 0 | 1 (18) | `R-11`, *"a Formula de Weil e valida para qualquer par de Fourier admissivel"*. Prosa, nao criterio de admissibilidade |
| termos LaTeX (`maximo`, `sigma`, `theta`, `fracao`, `produto`, `aproximacao`, `menor-igual`, `maior-igual`) | 2, 2, 1, 2, 4, 1, 8, 2 (linhas 110, 155, 156, 157, 207) | 0 | notacao matematica de `C-108` a `C-111` e `C-091`. Nenhuma sobre argmax, amplitude, travessia ou perturbacao |

**O objeto de T-117 nao aparece em nenhuma das duas fontes, em nenhuma das duas passadas.** Dao
**zero**, entre outros: `ponto de virada`, `turning point`, `travessia`, `crossing`, `atravessa`,
`amplitude`, `amplitude critica`, `critical amplitude`, `tolerancia`, `tolerance`, `piso de
sorteio`, `saturacao`, `saturation`, `achatamento`, `plateau`, `razao 2`, `doubling`,
`bisseccao`, `bisection`, `busca binaria`, `binary search`, `escada`, `staircase`, `ladder`,
`degrau`, `argmax`, `arg max`, `argmin`, `perturbacao`, `perturbation`, `perturbar`, `ruido
uniforme`, `uniform noise`, `jitter`, `robustez`, `robustness`, `arredondamento`, `rounding`,
`quantum`, `quantizacao`, `0,05`, `0.05`, `p75`, `quartil`, `quantil`, `interquartil`, `iqr`,
`cobertura`, `coverage`, `admissibilidade`, `c2`, `c_2`, `prefixo`, `replay`, `as-of`, `vazao`,
`gargalo`, `janela`, `grade`, `instante`, `media_recente`, `fila`, `agenda`, `lease`, `seed`,
`seeds`, `mulberry32`, `fisher-yates`, `permutacao`, `modelo nulo`, `bootstrap`, `monte carlo`,
`pre-registro`, `post hoc`, `p_{75}`, `p_{25}`, `q(w)`, `a(w)`, `c_{2}`.

**Nao ha precedencia a respeitar como objeto**, e o motivo e categorial: os enunciados positivos
do registro sao todos aritmeticos — distribuicao de primos, `secp256k1`, grafos cospectrais,
poda de decaimento cinetico —, enquanto T-117 e `classe: plataforma` e localiza a amplitude de
ruido em que uma selecao de parametro de alarme de fluxo se desfaz. A tarefa **nao afirma
novidade cientifica** e nao pede promocao de claim. O resultado negativo dos outros 123 termos e
**artefato da lista** (`OP-074`, `OP-093`, `OP-253`, `OP-377`): ela foi montada a partir do
objetivo, do criterio de morte e dos nomes que uma busca por amplitude critica plausivelmente
usaria. Ausencia de precedente **nao** prova originalidade. `OP-247` mede que este portao compara
SIMBOLO enquanto a colisao pode ser de FORMA: a forma sob risco aqui e *"um limiar localizado por
busca sobre uma curva medida com numeros aleatorios comuns"*, e ela **nao** esta no registro
legado — mas **esta** dentro do proprio repositorio, e a precedencia interna esta declarada
abaixo. `OP-266` mede que a varredura externa nao tem lista canonica de repositorios: **nao fiz
varredura externa**, nao usei rede, e nao declaro nada sobre precedencia fora deste repositorio.

**A precedencia que existe e INTERNA, e ela e parcial.** `RES-T-115` secao 5 ja mediu nove
degraus da mesma curva com o mesmo instrumento e as mesmas seeds, e `RES-T-115` secao 4.2 ja
mediu o piso. T-117 **nao** e tarefa inedita: e a continuacao declarada de uma escada que parou
por disciplina de pre-registro. Pela regra conservadora do papel secao 0.2 — em divergencia,
prevalece a leitura que nao promove —, o que T-117 acrescenta e **os sete degraus que faltam,
o refinamento, o controle de conjunto de seeds e o diagnostico por `W`**, e nada alem disso. A
entrega tem de dizer isso e nao pode se apresentar como primeira medicao da curva.

## Verificacao de integridade da montagem

- **`sha256` conferido em disco, casa a casa.** As onze fontes da tabela "Arquivos" devolvem
  exatamente os valores publicados la. `cadeia_congelada.csv` devolve
  `af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 57.505 B — identico ao
  `SHA_CADEIA` que `COD-T-114` linha 19 e `COD-T-115` linha 35 carregam, ao que a montagem de
  T-115 declarou e ao que `tarefa.md` de T-115 nomeia. A entrada do replay e a mesma em T-114,
  T-115 e T-117, e o `sha256` comum e a prova;
- **`RC-T-115` e `RC-T-114` foram lidos integralmente**, e nao resumidos: entram inteiros,
  12.723 B e 16.294 B. O achado 1 de `RC-T-115` e a fonte do item 8 das Instrucoes, e o achado 2
  e a fonte do item 9. Os dois estao `aberta`, e nenhum e `bloqueante` — a porta
  `PARECER_BLOQUEANTE_ABERTO` nao se aplica e eu nao a contornei: conferi a severidade em cada
  um;
- **conferencia de nao-truncamento de `tarefa.md` contra `PROP-T-115`** (`OP-138`), por
  igualdade de string em codigo, com os comprimentos publicados nas Instrucoes: `objetivo`
  623 = 623, `morte` 420 = 420, `classe` `plataforma` = `plataforma` (`OP-443`), `porque` de 824
  caracteres contido nos 1.436 de `Instrucoes`, e o titulo do bloco identico ao de `tarefa.md`.
  As duas fontes estao no bundle, entao a conferencia e refazivel pelo executor e pelo critico;
- **NAO rodei o replay, e este ponto e mais sensivel aqui do que foi em T-115.** Nao executei
  `perturbar-argmax.js`, nao executei `medir-c2-selecao.js`, nao chamei `vazaoAsOf` em instante
  nenhum, nao gerei numero perturbado nenhum, e nao meci nenhuma amplitude acima de `20 h`. Se
  eu tivesse rodado um unico degrau novo antes de fechar a escada, a escolha do intervalo
  `[20; 1.280]` e do refinamento teria sido feita vendo o resultado — que e exatamente o vicio
  que a etapa 0 existe para impedir e o que o executor de T-115 recusou fazer. Os unicos numeros
  de `S19` e `S20` que passaram pelos meus olhos sao os **ja publicados** em `RES-T-115` secoes
  3, 4.2, 5 e 7.2-7.4, em `MED-T-115` secoes 5 a 8, em `RES-T-114` secao 3.2 e em `RC-T-115`
  achado 1, e todos entram no bundle como ground truth obrigatorio ou como contaminacao
  declarada.

## Contaminacao desta montagem, declarada e nao escondida

A etapa 0 e do mesmo ator que vai executar (`PAPEIS.md` secao 8, papel secao 0). Declaro
exatamente o que eu vi, para que a pergunta 10 do `revisor-critico` tenha o que auditar:

1. **Li integralmente** `RES-T-115` (as 13 secoes), `RC-T-115` (os 2 achados, a explicacao rival
   e "O que nao caiu"), `COD-T-115` (as 34.514 B de codigo), `PROP-T-115`, e as secoes 5 a 8 de
   `MED-T-115`. Li tambem, de `RES-T-114`, as secoes 1.3, 1.4, 3.2 e 3.3, e o achado 1 de
   `RC-T-114`. Portanto **eu sei a forma inteira da curva ate `20 h` e sei o piso em `1.000 h`**,
   e a aritmetica das duas leituras contraditorias que isso permite esta escrita nas Instrucoes,
   com os numeros, para o executor;
2. **Escolhi a escada, o refinamento e os controles sabendo disso.** A escada `20..1.280 h` de
   razao 2 e literalmente o que `tarefa.md` enuncia e nao foi escolha minha; o numero de seeds
   e o modelo M1 tambem nao. **Sao escolha minha, e declaro a razao de cada uma:** o refinamento
   por 4 bisseccoes existe porque um intervalo de fator 2 e resposta fraca para "qual amplitude"
   e porque acrescenta-lo depois seria escolher instrumento vendo o teste; **C-seed** existe
   porque a escada inteira roda sobre UM conjunto de seeds e nada em T-115 mediu a sensibilidade
   a essa escolha; o limite de intervalo do item 8 existe porque `RC-T-115` achado 1 mostrou que
   uma escada pode publicar 4.000 seeds contra quantidade degenerada, e a unica defesa e medir;
   o diagnostico por `W` do item 9 existe porque `RC-T-115` achado 2 nomeou a coluna que
   `RES-T-115` descartou e ela e o segundo mecanismo possivel da travessia;
3. **Nao rodei nada em amplitude nenhuma**, e por isso nao pude escolher degrau pelo valor que
   ele produz: no momento em que fechei a escada eu nao podia saber onde a travessia cai —
   sei apenas, do publicado, que ela esta acima de `20 h`, e que o piso a `1.000 h` e `0,2507`;
4. **A contaminacao que resta e de expectativa, e ela e menor que a de T-115 e mais ambigua.**
   Em T-115 a resposta esperada estava escrita com numero num parecer congelado. Aqui ninguem
   publicou a resposta, e o publicado sustenta **duas leituras que se contradizem** — a queda
   por dobra encolhendo, que faria o criterio disparar, e o piso a `1.000 h`, que faria a curva
   atravessar. Eu **nao** escolhi entre elas e nao dou veredito. A mitigacao nao e a minha
   boa-fe: e que o limiar `0,50` esta declarado antes, que a escada esta fechada em sete degraus,
   que C-zero e C-sat tem valores publicados a bater, que C-seed pode contradizer a escada e vai
   reportado se contradisser, e que o item 10 proibe estender a escada para escapar do criterio.

## Defeito encontrado nesta montagem e nao silenciado

1. **`RC-T-115` prescreve dois consertos em `RES-T-115` que nao foram feitos, e a escada que
   T-117 estende e a que carrega um deles.** A tabela da secao 5 de `RES-T-115` — a fonte de
   todos os nove valores que o meu ground truth de nivel 5 usa — **descartou a coluna `P25<0`**,
   que vale `279` no degrau de `20 h` na saida bruta. Os valores que eu uso vem de `MED-T-115`,
   a saida bruta, que a tem; entao o meu bundle nao herda o defeito. Mas quem ler `RES-T-115`
   como fonte lera a tabela incompleta. `OP-483` (`aberta`, `papel_alvo: agente-cientifico`) ja
   mede que um parecer `aberta` e nao bloqueante contra tarefa `concluida` nao e servido a ator
   nenhum, e nomeia exatamente estes dois consertos como sem rota. **Nao abro duplicata** e nao
   pratico o conserto: `research/tarefas/T-115/outbox/` esta fora da minha outbox e o conserto e
   do executor de T-115 pela devolucao;
2. **`COD-T-115` herdou de `COD-T-114` a ausencia de interface, e T-117 e a terceira tarefa da
   linhagem a pagar por isso.** Nenhum dos dois tem `module.exports`, os dois chamam `main()` no
   topo de nivel, e `carregarCadeiaCongelada` resolve caminho relativo ao proprio arquivo. T-115
   copiou 19 declaracoes a mao e escreveu `conferirVerbatim` para tornar a copia auditavel;
   T-117 vai copiar **33** (23 de `COD-T-114` e 10 de `COD-T-115`) e conferir contra **duas**
   fontes. `RC-T-115` registra que o proprio critico teve de avaliar `perturbar-argmax.js` em
   `vm` com `main()` neutralizado para extrair as series. `OP-482` (`aberta`,
   `papel_alvo: diretor`) ja mede isto e propoe a convencao minima; **nao abro duplicata**, e
   nao conserto `COD-T-115`, que e artefato imutavel de tarefa concluida;
3. **A norma continua nomeando uma raiz legada que nao existe.** O papel secao 0.1 e
   `DESPERTAR.md` secao 7 dizem `legacy/`; em disco existe `fontes-legadas/`. `OP-480`
   (`aberta`, `papel_alvo: diretor`) ja mede isto. **Nao abro duplicata.** Registro que o meu
   script do portao imprime a raiz resolvida antes de ler, para que o negativo do portao nao
   possa ser artefato de `ENOENT` silencioso — que foi o modo de falha que a montagem de T-115
   encontrou.

Nao abro oportunidade daqui: o papel secao 9.5 manda propor por `outbox/propostas.md`, e a
outbox so existe depois deste bundle. Os tres achados acima ja tem oportunidade aberta com o
numero declarado, e abrir duplicata seria enchimento de fila.

## Proveniencia

O script do portao de precedencia, integral, `sha256`
`19ee7f66a228d7702c4317885134ccd3d1ae2beb96c7a58f8f12a32fc5f13ffd`, 5.008 B. Ele roda fora do
bundle porque a etapa 0 e a unica em que isso e autorizado (papel, secao 0), e o resultado dele
esta na secao "Portao de precedencia". Indentado em quatro espacos: nenhuma linha dele comeca com
um cabecalho de nivel 2, mas a indentacao torna a garantia estrutural em vez de conferida.

    #!/usr/bin/env node
    "use strict";
    // T-117 — portao de precedencia (papel agente-cientifico, secao 0.2).
    // Busca LITERAL por indexOf, byte a byte, em minusculas. Sem regex e sem escape de shell.
    // Duas passadas: (1) literal; (2) normalizada por acento (NFD + remocao de diacriticos).
    // A barra invertida dos termos LaTeX e construida em runtime por String.fromCharCode(92),
    // porque OP-481 mede que escreve-la como literal de string JS a faz desaparecer sem aviso.

    const fs = require("node:fs");
    const path = require("node:path");
    const { caminhoLegado, raizLegada } = require("C:/Users/guilh/projects/javascript/primos/lib/legado.js");

    const ROOT = "C:/Users/guilh/projects/javascript/primos";
    const FONTES = [
      ["REGISTRY", caminhoLegado(ROOT, "brain", "REGISTRY.md")],
      ["RETRACTIONS", caminhoLegado(ROOT, "brain", ".research", "RETRACTIONS.md")],
    ];

    const BS = String.fromCharCode(92);

    const TERMOS = [
      // o objeto proprio de T-117: onde a inadmissibilidade atravessa 0,50
      "ponto de virada", "turning point", "travessia", "crossing", "atravessa",
      "amplitude", "amplitude critica", "critical amplitude", "tolerancia", "tolerance",
      "piso de sorteio", "piso", "floor", "saturacao", "saturation", "achatamento", "plateau",
      "razao 2", "doubling", "dobra", "bisseccao", "bisection", "busca binaria", "binary search",
      "escada", "staircase", "ladder", "degrau", "step",
      // herdados de T-115/T-114, porque o objeto e o mesmo instrumento
      "arredondamento", "rounding", "quantum", "quantizacao", "quantization",
      "discretizacao", "discretization", "meio passo", "half-step", "0,05", "0.05",
      "perturbacao", "perturbation", "perturbar", "ruido uniforme", "uniform noise",
      "jitter", "sensibilidade", "robustez", "robustness",
      "estabilidade do argmax", "argmax", "arg max", "argmin",
      "p75", "p25", "quartil", "quartile", "percentil", "percentile", "quantil", "quantile",
      "interquartil", "interquartile", "iqr", "razao interquartil",
      "mediana", "median", "cobertura", "coverage", "admissibilidade", "admissivel",
      "c2", "c_2", "corte", "cutoff", "limiar", "threshold", "0,50", "0.50",
      "prefixo", "prefix", "monotonia", "monotonic", "nao-decrescente", "non-decreasing",
      "replay", "as-of", "as of", "vazao", "gargalo", "bottleneck", "throughput",
      "janela", "window", "grade", "grid", "instante", "media_recente", "media recente",
      "fila", "queue", "agenda", "lease", "seed", "seeds", "mulberry32",
      "fisher-yates", "permutacao", "permutation", "modelo nulo", "null model",
      "bootstrap", "monte carlo", "monte-carlo",
      // grafias LaTeX / simbolicas (OP-093, OP-481)
      ...["max", "arg" + BS + "max", "operatorname{argmax}", "text{argmax}",
          "sigma", "theta", "lfloor", "rceil", "mathrm{round}", "pm 0,05", "pm 0.05",
          "frac", "cdot", "approx", "le", "ge"].map((t) => BS + t),
      "p_{75}", "p_{25}", "q(w)", "a(w)", "c_{2}",
      // termos do registro que, se positivos, mudam a leitura
      "out-of-sample", "out of sample", "pre-registro", "pre-registrado", "preregistr",
      "post hoc", "post-hoc", "escolhido por confirmar", "vies de selecao", "selecao",
    ];

    const semAcento = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    function contar(texto, termo) {
      let n = 0; let i = texto.indexOf(termo);
      while (i !== -1) { n += 1; i = texto.indexOf(termo, i + 1); }
      return n;
    }

    function linhasCom(bruto, termo, normalizar) {
      const out = [];
      bruto.split(/\r?\n/).forEach((l, i) => {
        const alvo = normalizar ? semAcento(l.toLowerCase()) : l.toLowerCase();
        if (alvo.includes(termo)) out.push(i + 1);
      });
      return out;
    }

    const rel = [];
    rel.push(`raiz legada resolvida em disco: ${raizLegada(ROOT)}/`);
    rel.push(`BS e um caractere de codigo ${BS.charCodeAt(0)}, comprimento ${BS.length}`);
    rel.push(`termos LaTeX efetivos: ${JSON.stringify(TERMOS.filter((t) => t.startsWith(BS)))}`);
    rel.push(`total de termos: ${TERMOS.length} | duplicados: ${TERMOS.length - new Set(TERMOS).size}`);
    rel.push("");

    for (const [nome, caminho] of FONTES) {
      const bruto = fs.readFileSync(caminho, "utf8");
      const bytes = Buffer.byteLength(bruto);
      const unidadesUTF16 = bruto.length;
      const pontosDeCodigo = [...bruto].length;
      const baixa = bruto.toLowerCase();
      const norm = semAcento(baixa);
      rel.push(`## ${nome} — ${path.relative(ROOT, caminho).split(path.sep).join("/")}`);
      rel.push(`bytes: ${bytes} | unidades UTF-16: ${unidadesUTF16} | pontos de codigo: ${pontosDeCodigo}`);
      const positivos = [];
      for (const termo of TERMOS) {
        const nLit = contar(baixa, termo);
        const nNorm = contar(norm, semAcento(termo));
        if (nLit || nNorm) {
          const linhas = nNorm > nLit ? linhasCom(bruto, semAcento(termo), true) : linhasCom(bruto, termo, false);
          positivos.push(`  ${JSON.stringify(termo)}: literal ${nLit} | normalizada ${nNorm} | linhas ${linhas.join(",")}`);
        }
      }
      rel.push(`positivos: ${positivos.length} de ${TERMOS.length}`);
      rel.push(...positivos);
      rel.push("");
    }

    process.stdout.write(`${rel.join("\n")}\n`);

A conferencia de nao-truncamento contra `PROP-T-115` (`OP-138`, `OP-443`) foi feita por igualdade
de string, com o bloco da proposta selecionado pela ULTIMA ocorrencia de `### tarefa: ` — a
primeira e o comentario-modelo `<!-- ... -->` do arquivo, e casar com ela produz um falso negativo
de 19 caracteres contra 623. Registro a armadilha porque ela e silenciosa e reaparece em qualquer
montagem que leia `propostas.md` por `split`.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| CADEIA-T-114 | research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv | af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 | **a entrada UNICA do replay**, 57.505 B, 1.296 linhas, 114 tarefas, `(tarefa, instante ISO, estado_destino)`, cobrindo `2026-08-11T20:57:50.063Z` a `2026-08-26T14:05:36.457Z`. E o mesmo `sha256` que `COD-T-114` linha 19 e `COD-T-115` linha 35 conferem; a identidade da entrada e o que liga a escada de T-117 a de T-115. IMUTAVEL — T-114 concluida | |
| COD-T-115 | research/tarefas/T-115/outbox/codigo/perturbar-argmax.js | 3cf2d8592085ccd4061b0a4d3107bf847e92d3987aab9270ef381ed88fdb444f | **o instrumento a estender**, 34.514 B. Traz `perturbar` (M1 e M2), `fracao`, `estat`, `medirBlocos`, `extrairDeclaracao`, `conferirVerbatim`, `carregarCadeiaCongelada`, `saidaNaoPerturbada`, `SEEDS_POR_BLOCO = 200`, `BLOCOS = 20`, a escada de nove degraus de T-115 e os controles C-zero e C-sat; e traz VERBATIM o nucleo de `COD-T-114`. NAO e modulo e NAO roda como esta — ver "Defeito encontrado" item 2. IMUTAVEL — T-115 concluida | |
| MED-T-115 | research/tarefas/T-115/outbox/tabelas/medicao.txt | 43a7aa3d88fd8dc7bad6b8e80aea707aefa8daae08bd254b44c069195a20d9f2 | **o ground truth de nivel 5**, 5.897 B: a saida bruta de `COD-T-115`, com a secao 5 (C-zero, quatro linhas), a secao 6 (medicao principal e `Q(10d)`), a secao 7 (os NOVE degraus da escada COM a coluna `S19 P25<0`, que `RES-T-115` descartou) e a secao 8 (C-sat, com `0,2507` / `0,2632` e as contagens de `P25<0`). Os numeros que T-117 tem de reproduzir vem DAQUI, e nao da secao 5 de `RES-T-115`. IMUTAVEL — T-115 concluida | |
| RES-T-115 | research/tarefas/T-115/outbox/resultado.md | 37acb404721ca6b1e54e5cccf9a3c20a8aca5525d9cf4ff3622748151131bd87 | **a entrega-mae**, 40.326 B. Secao 1.3 fixa a definicao operacional herdada e o item 7 que declara qual estatistica governa; 1.4 os casos de borda (`P25 = 0`, `P25 < 0`, guarda `m >= 3`); 3 mede a margem/desvio `71,4` que o criterio de morte de T-117 nomeia; 4.2 publica o piso de saturacao; 5 e a escada de nove degraus que T-117 continua; 7.2 e a anomalia (P6 falseada) que criou T-117; 7.3 mede a separacao entre as duas estatisticas; 7.4 a nao uniformidade do argmax na saturacao. **A tabela da secao 5 esta incompleta — ver "Defeito encontrado" item 1.** IMUTAVEL — T-115 concluida | |
| RC-T-115 | research/revisoes/RC-T-115-o-resultado-governante-de-0-05-h-e-deterministico-por-aritme.md | f8c502eb2cd823f8b176416fad2f02f5866aac347fcc75360ca26d2294c6a325 | parecer `severidade: maior`, `estado: aberta` contra `RES-T-115`, 12.723 B, e a fonte mais importante deste bundle depois da cadeia. **Achado 1** mede o limite de aritmetica de intervalo (`Q(10d)` minimo `1,8145` contra rival maximo `1,5255` em `S19` a `0,05 h`), conclui que o criterio de morte de T-115 era infalseavel, e declara explicitamente que a escada acima de `0,5 h` e C-sat continuam amostrais — e a base do item 8 das Instrucoes. **Achado 2** mede a coluna `P25<0` descartada, com `279` no degrau de `20 h` — e a base do item 9 | |
| PROP-T-115 | research/tarefas/T-115/outbox/propostas.md | c26262f0dc0e0758040dbc6c437b9d6cbf2f18bde7e3c0f7df5024d839ca79f2 | o texto integral da proposta que virou T-117 e a decisao de `agente-3` que a confirmou, 10.641 B. Contra ele conferi por igualdade de string que `tarefa.md` nao esta truncada (`OP-138`) e que a classe foi carregada (`OP-443`). Traz tambem as quatro propostas de oportunidade que viraram `OP-479` a `OP-482`. IMUTAVEL — T-115 concluida | |
| COD-T-114 | research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js | 1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452 | **o nucleo de medicao**, 21.352 B, contra o qual a verbatimidade de nivel 2 e conferida. Traz `horas` (o arredondamento cujo quantum e o denominador da resposta, linha 27), `vazaoAsOf` verbatim de `replay.js` de T-106, `quantil7`, `calcularQ` (que devolve `Q` negativo quando `P25 < 0` — mecanismo (b) do item 9), `ordenar` com o desempate por `W` menor, `medirGrade`, as 25 grades, `DEFINIDOR`, `mulberry32`, `embaralhar`, `n1` e a constante `GT`. IMUTAVEL — T-114 concluida | |
| MED-T-114 | research/tarefas/T-114/outbox/tabelas/medicao.txt | 22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964 | a saida bruta de `COD-T-114`, 36.708 B: as 25 grades celula a celula, com `n`, `s`, `m`, cobertura mediana, `C2`, guarda, `Q`, `A`, ordem, argmax, corte e `theta` de N1. `S19` nas linhas 472-491 e `S20` nas 493-512. E o alvo da comparacao linha a linha do ground truth de nivel 4. IMUTAVEL — T-114 concluida | |
| RES-T-114 | research/tarefas/T-114/outbox/resultado.md | 85e57edee21c448d0ba4608185f8462cacf06d7c31c8425c3e7c875c68f09bfc | 36.480 B. Secao 1.3 fixa a definicao operacional de argmax, do segundo colocado, de `Q` e de `C2`, com o desempate pelo `W` MENOR; 1.4 traz os casos de borda (`m = 0`, `P25 = 0`, guarda de 3 instantes, grade degenerada) — indispensaveis para ler o regime de `P25` negativo em amplitude alta; 3.2 e a tabela de `S19` e `S20` cuja tolerancia T-117 quantifica; 3.3 mede que `S19` e `S20` sao UM episodio; 5 publica o `theta` de N1 que nao deve ser recomputado. IMUTAVEL — T-114 concluida | |
| RC-T-114 | research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.md | f73a0769fb879875fe54164c9036630ca19532cfa6a2a9ab25858c67dd798159 | parecer `severidade: maior`, `estado: aberta` contra `RES-T-114`, 16.294 B. Entra porque a entrega de T-117 tem de declarar, na classificacao, que localizar a amplitude de travessia **nao** responde ao achado 1 — que o episodio positivo de `S19`/`S20` e a recuperacao de uma parada de `64,04 h` da propria agenda e nao a inundacao de fila da secao 7.5 — e nao o enfraquece. Traz tambem o achado 3, cuja estimativa analitica `OP-479` corrige por um fator `sqrt(3)` | |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 91eb30e9a11b39a1191fb231a07c2f8c266dc4edfd6b53dc13fe213656d3bbfa | papel integral do executor, 17.450 B, porque `bundle/papel.md` e apenas ponteiro (`OP-143`) | |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-115/bundle/ (7 arquivos congelados + contexto.md de 193.779 B) | copia congelada das MESMAS fontes de T-114 que este bundle ja serve direto, com o mesmo `sha256`. Servir os dois seria dois caminhos para os mesmos bytes no mesmo bundle. Escolhi a outbox de T-114, que e a forma direta. **O que se perde, declarado:** o `bundle/instrucoes.md` de T-115 traz o pre-registro que aquela tarefa recebeu; ele nao e necessario porque `RES-T-115` secao 1 o reproduz inteiro na entrega, e `manifesto-montagem.md` de T-115 (tambem excluido) e a fonte dele. Nao ha perda de numero |
| research/tarefas/T-115/manifesto-montagem.md (46.539 B) | o pre-registro de T-115. T-117 nao herda instrucao de T-115: herda o INSTRUMENTO (`COD-T-115`) e os NUMEROS (`MED-T-115`), os dois congelados aqui. Congelar o manifesto alheio convidaria o executor a seguir pre-registro que nao e o dele — o pre-registro desta tarefa e este documento. As duas regras de T-115 que continuam valendo em T-117 (M1 como governante e a proibicao de acrescentar degrau depois de ver numero) estao reescritas nas Instrucoes acima, com a razao |
| research/tarefas/T-114/outbox/propostas.md e research/tarefas/T-114/bundle/ | a proposta que gerou T-115 e o bundle dela. A conferencia `OP-138` de T-117 e contra `PROP-T-115`, que esta congelada aqui; `PROP-T-114` nao alcanca esta tarefa |
| research/tarefas/T-106/outbox/codigo/replay.js | o instrumento original, com o `horas()` cujo quantum de `0,1 h` e o denominador da resposta. Esta transcrito VERBATIM dentro de `COD-T-114` (bloco "BLOCO VERBATIM — replay.js de T-106", com o `sha256 dd7b0433...` da fonte declarado la), que ESTA congelado aqui, e por sua vez VERBATIM dentro de `COD-T-115`. T-106 esta `bloqueada` e a porta `artefatoOutboxConcluida` o recusaria (`OP-445`). Nao ha perda: a copia chega por duas vias com proveniencia declarada |
| research/tarefas/T-113/, T-107/, T-072/, T-047/ (entregas) e research/revisoes/RC-T-113, RC-T-107, RC-T-106, RC-T-072 | a linhagem que define `Q`, `C2`, `C3`, o quantil tipo 7, a leitura top-1 movel e as grades, e os pareceres abertos contra ela. Todas essas definicoes chegam a T-117 por TRES vias ja congeladas: `RES-T-114` secao 1.3 as enuncia operacionalmente, `COD-T-114` as implementa e `RES-T-115` secao 1.3 as reafirma. T-117 nao redefine nenhuma e nao mede nenhuma — ela localiza a amplitude em que a selecao ja medida se desfaz. `RES-T-114` secao 1.7 declara a dependencia e o que ela custa, e essa secao esta congelada aqui. **O que se perde, declarado:** o executor nao pode auditar se `RES-T-114` leu a linhagem corretamente. Nao precisa: o ground truth de nivel 4 confere a saida contra `MED-T-114`, e a auditoria da linhagem ja foi feita por `RC-T-114` numa terceira implementacao independente. Excluidos por redundancia declarada, nao por esquecimento — foi a omissao SILENCIOSA que `OP-367` mediu contra a montagem de T-072 |
| research/tarefas/*/eventos/*.md (a cadeia viva) | a cadeia congelada e a projecao `(tarefa, instante, estado_destino)` dela, e `vazaoAsOf` le apenas `at` e `destino`. A viva ja andou desde `2026-08-26T14:05:36.457Z`, inclusive com os eventos desta propria tarefa: usa-la mudaria o objeto, tornaria impossivel o ground truth de nivel 5 e quebraria a comparacao com T-115 e T-114. `RC-T-114` mediu a fidelidade da projecao dia a dia e a declarou fiel |
| research/oportunidades/OP-479, OP-480, OP-481, OP-482, OP-483 (e OP-074, OP-093, OP-105, OP-138, OP-143, OP-147, OP-179, OP-247, OP-253, OP-266, OP-336, OP-367, OP-377, OP-443, OP-445, OP-446, OP-450) | achados de processo. As cinco primeiras nasceram de T-115 e sao as que mais alcancam esta ordem; todas estao resumidas nas Instrucoes ou neste manifesto com o numero, o `papel_alvo` e o que fazer a respeito — que e, em todas, **nao abrir duplicata**. Congelar 22 integrais convidaria a reconciliar defeito de fluxo alheio, que nao e esta tarefa. `OP-483` e a unica cuja consequencia MUDA o bundle, e ela ja mudou: e por causa dela que o ground truth de nivel 5 le `MED-T-115` e nao a tabela incompleta da secao 5 de `RES-T-115` |
| research/migracao/propriedade.md | conferido por busca literal por `T-114`, `T-115`, `T-117`, `RES-T-11`, `RC-T-11`, `cadeia_congelada`, `medir-c2`, `perturbar-argmax` e `agente-cientifico`: **zero linhas**. Nenhuma das onze entidades deste bundle aparece no manifesto de propriedade, e as onze vivem sob `research/`, que e nativo e nao migrado. Ele e lido para VALIDAR a montagem e o `sha256` dele fica em `prova-contexto.md`; nao e fonte desta tarefa |
| fontes-legadas/ (todo o corpus, exceto as duas fontes do portao) | o objeto e a amplitude de ruido em que uma selecao de parametro de alarme de fluxo se desfaz, nao corpus aritmetico. `REGISTRY.md` e `RETRACTIONS.md` foram LIDOS para o portao e o resultado integral esta na secao propria; nenhum dos dois entra no bundle, porque o que T-117 precisa deles sao quatro licoes de metodo (`R-01`, `R-05`, `R-08`, `R-13`), ja transcritas nas Instrucoes com o ID e o motivo que as sustenta |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| a serie de `s(W,t)` ANTES do arredondamento de `horas()` | resolveria por medicao direta a pergunta de T-115, e por tabela a de T-117: com as medias em `ms` nao arredondadas, "a que amplitude o argmax muda" teria resposta exata e sem seed. NAO SUPRIDA, e a razao e a mesma de T-115: `horas()` esta embutida dentro de `vazaoAsOf`, e altera-la romperia o ground truth de nivel 4 e mudaria o objeto. Consequencia declarada: a amplitude que T-117 localiza e a de uma perturbacao **reconstruida**, e a resposta e sobre a estabilidade da selecao sob ruido uniforme, nao sobre a diferenca entre o valor arredondado e o verdadeiro |
| a amplitude de travessia em forma FECHADA, deduzida da geometria de `Q` em vez de medida por busca | seria a resposta forte: em vez de localizar a travessia por 7 degraus mais 4 bisseccoes sobre um conjunto de seeds, deduzi-la da distribuicao de `P75/P25` sob `s + U(-A, A)` com `m = 5`. NAO SUPRIDA e nao suprivel deste bundle: `RES-T-115` secao 7.4 registra que o mecanismo analogo na saturacao (a correlacao do argmax com `m`) foi observado e **nao** medido, e nada aqui traz a distribuicao de ordens estatisticas necessaria. Consequencia declarada: a resposta de T-117 e empirica e tem a resolucao do instrumento — um fator 2 pela escada, `4,43%` pelo refinamento, e o que C-seed mostrar de dispersao entre conjuntos de seeds. **Nao apresente a resposta como se fosse exata** |
| a distribuicao de `P75/P25` de amostras uniformes de tamanho 4 contra tamanho 5, sem cadeia envolvida | e o teste que `RES-T-115` secao 7.4 nomeia para distinguir bug de fenomeno na anomalia da saturacao, e ele NAO foi feito. NAO SUPRIDA. Nao alcanca o veredito de T-117 — a travessia e medida sobre a serie real, nao sobre uniformes —, mas alcanca a INTERPRETACAO do item 9: se o mecanismo (a) "sorteio" for o ativo no degrau da travessia, a nao uniformidade por `m` que a secao 7.4 mediu ja estara presente, e a entrega nao pode chamar a distribuicao de "uniforme" sem esse teste. Reporte a distribuicao observada; nao a rotule |
| `n(W,t)`, `passagens(W,t)` e a cobertura como quantidades incertas | esta tarefa perturba `s` e **nao** perturba `n`, `passagens` nem a cobertura, porque essas sao contagens inteiras e exatas: nao passam por `horas()` e nao tem quantum. Logo `C2`, o conjunto admissivel `{0,5; 1; 2; 3; 5}` e o corte `5d` ficam FIXOS em toda seed e em todo degrau, e o conjunto de `W` reprovados contra o qual a inadmissibilidade e medida — `{7d, 10d}` — nunca muda. Isto nao e referencia faltando, e propriedade do objeto, e ela e o que torna a fracao interpretavel: declaro aqui para que ninguem a leia como omissao |
| replicacao do episodio de `S19`/`S20` em outro periodo | `RES-T-114` secao 3.3 e limitacao 1 ja declaram que o dado congelado tem exatamente um episodio, e `RC-T-114` achado 1 mede que ele e a recuperacao de uma parada de `64,04 h` da propria agenda. NAO SUPRIDA e nao suprivel: a cadeia termina em `2026-08-26T14:05:36.457Z`. Nao alcanca a medicao de T-117 — que pergunta a que amplitude a selecao se desfaz nesta serie —, mas limita o que a entrega pode concluir, e a classificacao tem de dizer isso |
