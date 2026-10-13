---
id: RC-T-245
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-245
ator: critico-T245-s1
severidade: maior
estado: resolvida
origem: T-245 outbox/resultado.md
criado_em: 2026-10-13T18:01:19-03:00
atualizado_em: 2026-10-13T18:09:33-03:00
---

# RC-T-245 — mu(v2) dentro do nulo sustenta; precedente T-213 e ablacao da guarda ausentes

Critico: `critico-T245-s1` (distinto de `cientifico-T245-s1`, que bloqueou, e de `cientifico-T245-s2`, que executou). Postura: refutar. Resultado: **a conclusao medida sobrevive**; dois defeitos de escopo (`maior`) e tres menores. Nenhum bloqueante.

## Contrato e execução

Prometido (`tarefa.md`, `resultado.md`): a 10^7 e 10^8, mu(v2) fica abaixo do p95 de um nulo de 40 replicas (sinais sorteados, |a_p| preservado), logo o criterio de morte da hipotese "o drift e efeito da guarda -c[0]" nao dispara. Medido: sim, e **reproduzi**.

Reproducao (motor: g++ 15.2.0 MinGW-W64 ucrt, mesmas flags `-O3 -march=native -ffp-contract=off -std=c++17`; copias geradas por `outbox/codigo/gera-copias.js` a partir do bundle, sha256 das 6 copias iguais as declaradas; scratch no diretorio temporario do sistema, nada escrito na outbox):
- 10^7 completo: as saidas de `fast_orig`, `fast_v2`, `logd_orig`, `logd_v2` iguais as de `outbox/tabelas/out_*_7.txt` (`diff` ignorando linhas de tempo: 4 de 4 iguais) e as 41 linhas `SEED` do nulo (seed 0 + 40 replicas) **identicas** as de `out_nulo_7.txt` (`diff` sem saida).
- 10^8: rerun do nulo, 41 linhas `SEED` **identicas** a `out_nulo_8.txt` (`diff` sem saida); mu_orig 0.12655748 e mu_v2 0.00013127 reproduzidos por programa proprio (`diff_8`, ver Explicacao rival), pi = 5761455. Os programas `fast`/`logd` a 10^8 nao foram re-rodados (so o nulo e o `diff_8`, que usam as mesmas funcoes `compute_ap_fast` e `compute_ap_fast_v2`).
- Estatisticas do nulo: `outbox/codigo/stats.js` sobre a mesma entrada; p95 = 0.00227564 (10^7) e 0.000834463 (10^8) conferem com `outbox/tabelas/stats.txt` (leitura, nao rerun do stats.js: as linhas SEED identicas implicam a mesma estatistica).
- Pre-registro (pergunta 4): `git log --follow` mostra `preregistro.txt` introduzido no commit `33909e27` (2026-10-13 12:57:04 -0300) com sha256(LF) `e652d668...` igual ao declarado (`git show <commit>:... | tr -d '\r' | sha256sum`); as saidas `out_*` entram no commit `53605bd4` (17:48:55) e o evento de inicio de `s2` e 20:35Z (17:35 local). Ordem confirmada. Anomalia menor: o evento 000009 (15:55:51Z, "pre-registro congelado") antecede em cerca de 1 min o commit do arquivo (15:57:04Z); a ancora real e o commit, nao o evento.

## Achados

**A1 (maior) — precedente nao considerado: T-213 ja mediu o mesmo mu a 10^7 por outro caminho (pergunta 10).** `research/tarefas/T-213/outbox/tabelas/diff_10e7.txt` (T-213 `concluida`, 2026-10-02) traz, com oraculo ligado na faixa inteira a 10^7: `mu_oraculo = -0.00074188` e `mu_fast - mu_oraculo = +0.12644050`. T-245 obtem mu_v2 = -0.00074189 e mu_orig - mu_v2 = 0.12644051 (meu `diff_7`). `bundle/prova-contexto.md` nao lista T-213 (`grep` em `prova-contexto.md` e `manifesto.md` por T-213: zero) nem entre exclusoes nem entre precedentes localizados (a tabela "Registro que ja mediu" tem so OP-919 e RC-T-239); a exclusao de T-091/T-092 diz que "nao produzem mu", mas T-092 `saida_10e7.txt` e T-213 produzem mu a 10^7. Alem disso `T-239/outbox/tabelas/medicao-ap-rodada1-so-guarda.txt` (nao esta no bundle; o bundle tem so `medicao-ap-30000.txt`) ja traz ablacao so-da-guarda a 10^6 (celula FO0: 4 erros em 1609, contra 290 da original, OO0). `resultado.md` nao reivindica ineditismo — por isso `maior` e nao `bloqueante` —, mas o leitor le o 10^7 como medida nova. **Menor conserto:** `resultado.md` cita T-213 (`diff_10e7.txt`) e T-239 (`medicao-ap-rodada1-so-guarda.txt`) e reescopa a contribuicao nova para: 10^8, o nulo com sigma e a comparacao de theta.

**A2 (maior) — a atribuicao "guarda" nao esta separada de cornacchia_v2 e do loop multiponto.** v2 muda tres coisas (`compute-ap-sucessor.cpp` l.239-241 e codigo: guarda, `cornacchia_v2`, desambiguacao por varios pontos). A entrega compara v2 inteiro contra o original, e o titulo/§0 falam em "efeito da guarda". `resultado.md` §4 admite a limitacao ("outras causas de vies que v2 tambem remova nao sao distinguidas aqui"), logo a conclusao medida e honesta; o que falta e a ablacao. **Medi-a** (exploratoria, scratch, 10^7; `var.cpp` = `compute_ap_fast` copiada do cabecalho de `nulo.cpp` com substituicoes literais: remover a metade `||c[i]==-c[0]` da guarda `if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;`; trocar `cornacchia` por `cornacchia_v2`; ambas):

| variante | mu a 10^7 | zeros em p=1 mod 3 |
|---|---|---|
| original | 0.12569862 | 56109 |
| so guarda corrigida | -0.00072766 | 1 |
| so cornacchia_v2 | 0.11572808 | 55315 |
| guarda + cornacchia_v2 (loop de 1 ponto) | -0.00072766 | 1 |
| v2 completo | -0.00074189 | 3 |

So a guarda leva mu para dentro do nulo (p95 0.00227564); so cornacchia_v2 deixa 0.1157. A hipotese da guarda sai **mais forte** do que a entrega a escreveu — mas esta evidencia e do critico, nao esta na outbox, e nao se promove por parecer (OP-925). **Menor conserto:** `resultado.md` troca "efeito da guarda" por "efeito de v2 (guarda + cornacchia_v2 + multiponto)" ate existir a ablacao como artefato.

**A3 (menor) — a predicao pre-registrada sobre theta foi falsificada e nao e dita assim.** `preregistro.txt`: "theta_lin(v2) difere de theta_lin(original) por mais de 0.05". Medido (`resultado.md` §4): 0.0498 e 0.0310 (theta_lin), 0.0485 e 0.0336 (theta_det): falsa nas quatro. `resultado.md` diz "theta NAO discrimina" mas nao nomeia a predicao como refutada. Consequencia para a errata: o artefato e mensuravel em mu, e os theta publicados **nao mudam** alem do ruido do nulo (sigma de theta 0.13 a 10^7 e 0.07 a 10^8). **Menor conserto:** uma linha em §4.

**A4 (menor) — z mistura media empirica.** `resultado.md` reporta z = -1.86 (10^7) usando a media empirica do nulo (0.00112, 1,1 sigma acima do zero teorico, por acaso). Contra o nulo teorico (media 0; sigma previsto 1.2259e-3 e 4.1654e-4, linha `E[a_p^2/p]` de `out_nulo_*`): z = -0.61 (10^7) e +0.32 (10^8) (calculo a mao). Nao altera nada; o criterio e unilateral por p95. **Conserto:** escrever os dois z.

**A5 (menor) — escala.** O numero publicado e `mu_linear = 0.12652340` a **10^9** (`resultados_m2_ec_logdetrend_2026-05-17.md` l.53). T-245 mede 10^7 e 10^8; mu_orig nessas escalas (0.12569862, 0.12655748) e coerente com 0.12652340, mas v2 a 10^9 nao foi rodado (OP-927).

## Explicação rival

Pergunta (2) do despacho: o nulo (sinais sorteados) destroi por construcao a estrutura do drift, entao mu(nulo) ~ 0 e esperado e nao decide a causa. Concordo; o que o nulo nao mede, medi: **decomposicao exata de mu_orig - mu_v2 sobre os primos onde diferem** (`diff_7`/`diff_8`: cabecalho das copias, `-DMAXP_VAL`, loop sobre todos os primos).
- 10^7: orig != v2 em 56113 primos (16,9% dos 332194 com p=1 mod 3); em 56108 deles orig = 0; v2 < 0 em 56111 dos 56113; so 5 tem orig nao-nulo errado. A soma de (a_v2 - a_orig)/sqrt(p) nesse conjunto = -84029.7076 = S2_v2 - S2_orig: o conjunto explica **toda** a diferenca (mu_orig - mu_v2 = 0.12644051).
- 10^8: 486650 primos (16,89%), 486644 com orig = 0, v2 < 0 em 486648; mu_orig - mu_v2 = 0.12642621, tudo no conjunto.
- A fracao de primos diferentes e uniforme em p mod 4, 7 e 9 (0,166 a 0,172): sem estrutura aritmetica alem do sinal. O mecanismo e **censura unilateral dos a_p negativos** (a original nunca testa -c[0]; isolado a guarda em A2).

Rival "v2 introduz um vies que cancela um drift real": refutada por oraculo de forca bruta O(p): v2 certo em 400/400 primos p=1 mod 3 aleatorios em [2.000.003, 9.999.991] (`oraculo.exe`; original certa 333, zero 67 = 16,75%); em 299/300 dos primos do conjunto "diferentes" ate 3e6 (o erro e p=13, conhecido); e em **todos** os 16892 primos p=1 mod 3 de 7 a 400000 (`ex.exe`: v2 errado em 2 — p=13 e p=181 —; original errada em 2816). Somado aos 38 do oraculo da entrega: nenhum erro de v2 fora de p=13 e 181.

Pergunta (3), zeros de v2: o `nulo_8` da entrega e meu `diff_8` contam **3** zeros de v2 em p=1 mod 3 ate 10^8 (p = 7, 13, 181). 7 e primo mau (`27*D^2 % p == 0`, zero por desenho); 13 e 181 sao erros reais (forca bruta: 7 e -26), efeito em mu < 1e-6 (calculo a mao: 7/sqrt(13)/5761455 ~ 3e-7). Os 38 primos da entrega nao garantiriam a escala; garantem-na o exaustivo ate 4e5, as 700 amostras, Hasse 0 violacoes e a coincidencia com o oraculo de T-213 a 10^7 (A1). Limite: acima de 4e5 e fora das amostras, v2 nao foi comparado a oraculo primo a primo (T-213 o fez nos primos de discordancia, 56116 de 664579, a 10^7).

## O que não caiu

- Os numeros: 10^7 inteiro (4 programas + nulo) e nulo a 10^8 reproduzem linha a linha; mu_orig e mu_v2 a 10^8 reproduzidos por programa proprio (compartilha apenas as fontes).
- O criterio de morte pre-registrado, a ordem (git) e a aritmetica do percentil/sigma.
- A direcao da conclusao: mu(v2) ~ 0 e mu(orig) ~ 0.126 sao propriedades de a_p; a diferenca e inteiramente o conjunto de primos com a_p negativo que a original zera.
- Limites que a entrega declarou (um nulo; p95 de 40 replicas) estao corretos.

## Oportunidades

- OP-925: ablacao formal da guarda isolada (resolve A2).
- OP-926: lista de consumidores de mu = 0.12652340 para a errata de T-248. Busca: `research/ferramentas/busca-literal.js buscar --termo 0.1265234 --termo 0,1265234 --termo 0.12652 --termo 0,12652 --em research --em fontes-legadas --em artigos --em public --permitir-ilegiveis`; motor ripgrep 14.1.1 do harness (rota fragil), 22573 arquivos varridos, 103 ilegiveis (PDF), linhas divergentes 0; controle positivo: a fonte `resultados_m2_ec_logdetrend_2026-05-17.md` l.53 foi reencontrada. Documentos vivos (fora de `*/bundle/*`, copias congeladas): fonte `fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md`; `research/linhagens/psq/PSQ-resultados-m2-ec-logdetrend-2026-05-17.md`; OP-318, OP-913; RC-T-087, -089, -090, -096, -239; saidas e resultados de T-087, T-089, T-090, T-093, T-096, T-104; T-239 (`classificacao-consumidores.csv`, `classifica-consumidores.js`, `propostas.md`, `resultado.md`); `research/avaliacoes/fluxo-ciencia-2026-09-07/medidas.json`. **Sobre T-248:** seu objetivo e a errata em `resultados_m2_ec_2026-05-16.md` e `resultados_m2_ec_logdetrend_v2_2026-05-17.md`; a busca de `resultados_m2_ec_logdetrend_2026-05-17` em `research/tarefas/T-248` devolve zero (controle positivo "T-248" reencontrado em `tarefa.md`). O documento que publica 0.12652340 **nao esta no escopo atual de T-248**.
- OP-927: re-medir mu com a guarda corrigida a 10^9.
