---
id: RC-T-249
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-249
ator: critico-T249-s1
severidade: menor
estado: resolvida
origem: T-249 / OP-925
criado_em: 2026-10-13T22:56:49-03:00
atualizado_em: 2026-10-13T22:59:54-03:00
---

# RC-T-249 — Ablacao guarda vs cornacchia_v2: sobrevive, ressalvas de escopo

## Contrato e execução

Prometido: a guarda `c[i]==-c[0]` sozinha explica o `Drift mu` de `m2_ec_fast` (criterio de morte: mu(so guarda) > p95 do nulo, ou mu(so cornacchia_v2) <= p95, a 10^7 ou 10^8). Medido: nenhuma perna dispara (`outbox/tabelas/stats.txt`, ultima linha). A conclusao e `sobrevive`, nao `provada`, e o resultado.md diz isso (§0, §4). Nao encontrei defeito que a derrube.

Reproducao independente a 10^7 (ator critico-T249-s1; copias geradas por `node outbox/codigo/gera-copias.js bundle/arquivos outbox/codigo $TEMP/crit249`, g++ 15.2.0, flags da §1, `-DMAXP_VAL=10000000LL`, 5 binarios rodados do zero): `Total: 664579 primes` nas cinco; S2/pi = 83536.66/664579 = 0,12570 (orig), -483.59/664579 = -0,000728 (guarda e guardacorn, S2 identico), 76910.45/664579 = 0,11573 (corn), -493.04/664579 = -0,000742 (v2). Iguais aos mu do resultado.md §3 nas casas publicadas. 10^8 e o nulo NAO reexecutados (nulo e herdado de T-245, driver verbatim; conferi apenas a aritmetica de stats.txt).

(2) "So guarda" = linha 122 corrigida e mais nada: `outbox/tabelas/diff_orig_guarda.txt` tem exatamente um hunk, `-if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;` / `+if(i>0&&c[i]==c[0])continue;`; `gera-copias.js` exige contagem exata 1 do padrao (funcao `unico`) e a unica outra edicao (MAX_P -> macro) e comum as cinco. Confere.

(4) "0,9999 da queda": 0,12642628/0,12644051 = 0,999887 e 0,12642457/0,12642621 = 0,999987 (`node -e` de divisao); residuo -0,00995631 = 0,12644051 - (0,12642628+0,00997054) confere. Aritmetica correta. Ressalva de leitura: e fracao em relacao a v2 como referencia (v2 tambem difere do oraculo em 2 de 40 primos pequenos), nao em relacao a verdade.

(5) Pre-registro anterior as corridas: sha256 (LF) recomputado = e159fa10...12b43 (`tr -d '\r' < preregistro.txt | sha256sum`), igual ao declarado. mtimes em `%TEMP%/t249`: copias 18:48:21, preregistro 18:48:51, executaveis 18:48:55-57, primeiras saidas 18:49:09. Ordem consistente (mtime e evidencia fraca, mas nada a contradiz). Observacao: as copias foram geradas ~30 s ANTES do hash; o resultado diz "antes da primeira compilacao e corrida", o que e verdade, nao "antes da geracao das copias".

## Achados

1. **menor** — Frase mecanistica sem comando. resultado.md §3 l.61: "com a guarda ativa, cornacchia_v2 so muda a_p onde a guarda ja descartava o candidato certo" e apresentada como explicacao do residuo de interacao. O que foi medido e so que guardacorn = guarda em mu e em contagens (6/6/3 em ambos, `out_comp_8.txt`). Mecanismo alternativo igualmente compativel: `eisenstein_bf` (fallback quando `cornacchia` falha) ja fornece (s,t) corretos, entao cornacchia_v2 so muda algo quando a guarda esta quebrada. Menor conserto: marcar a frase como leitura ("parece que"), AGENTS.md §2.10.
2. **menor** — Escopo de "explica o mu publicado": vale para o `Drift mu` a 10^7 e 10^8 contra o nulo de |a_p| de v2; o mu publicado de C-012/C-013 e a 10^9, nao medido (declarado em §0/§4). Alem disso o nulo preserva os zeros de v2, e v2 se abstem em p=13 e p=181 (oraculo 7 e -26), ou seja o nulo e construido sobre uma referencia nao exata. Ja declarado; registro aqui para que a promocao nao leia "explica o mu publicado" sem "a 10^7/10^8".
3. **menor** — Erro aritmetico de ordem de grandeza em resultado.md §3 l.61: "a diferenca guarda vs v2 e 1,4e-6 a 10^7 ... ~0,001-0,004 sd do nulo". A diferenca a 10^7 e 1,423e-5 (`node -e`: -0.00072766+0.00074189 = 1.423e-5), 10x maior; em sd do nulo (1,0032e-3) e 0,014, nao 0,001. A 10^8 vale: 1,64e-6, 0,0045 sd (sd 3,6541e-4). Conclusao nao muda (0,014 sd e desprezivel, e a fracao 0,999887 ja embute 1,4e-5), mas o numero escrito esta errado (AGENTS.md §2.4). Menor conserto: corrigir para 1,4e-5 e 0,014 sd.

(3) Os 6 primos em que a guarda erra com valor nao nulo (3 com sinal trocado) contradizem alguma afirmacao? Nao: §4 do resultado.md declara "a guarda corrigida **nao** e a_p exato"; o efeito em mu e pequeno: mu(guarda)-mu(v2) = -0,00072766-(-0,00074189) = 1,423e-5 a 10^7 (`node -e`: 1.423e-5; S2: -483,59 contra -493,04, diferenca 9,45, /664579 = 1,42e-5) e 1,64e-6 a 10^8 (0,00013291-0,00013127). Ver achado 3: o resultado.md escreve 1,4e-6 a 10^7. A linha ORC p=181 (`out_comp_8.txt`: oraculo -26; orig/guarda/corn/guardacorn +26; v2 0) mostra que o erro de sinal vem de ambiguidade de candidatos (varios N matam P) resolvida pela ordem de c[], vies sistematico e nao ruido. Em escala os 6 casos pesam ~1e-6 em mu, mas isso significa: recomendar "so guarda" como conserto de **mu** e sustentado; recomendar como conserto de **a_p** nao e (39/40 no oraculo contra 38/40 de v2 so porque v2 se abstem). O resultado.md nao faz a segunda recomendacao; qualquer consumidor posterior (T-239 sucessor, claims de a_p exato) precisa preserva-la.

## Explicação rival

Mais barata: a queda de mu e quase toda "zeros de a_p" — orig zera 486645 a_p em p=1 mod 3 (`zeros_p1mod3`), guarda zera 1; corn 480196. Isto e o mecanismo, nao rival: a guarda descartava o candidato -c[0] certo, a_p virava 0 ou outro valor, e S2 ficava enviesado. Rival real: o nulo e condicionado em v2, entao "dentro do nulo" mede "guarda ~ v2", nao "guarda = verdade"; excluido apenas parcialmente pelo oraculo de 40 primos pequenos. Nao muda a conclusao do escopo declarado.

## O que não caiu

Reprodução a 10^7 das cinco variantes; diff de uma linha da variante so-guarda; aritmetica de 0,9999 e do residuo; hash do pre-registro; criterio de morte nao dispara; a distincao guarda-sozinha (dentro do nulo) x cornacchia_v2 sozinho (fora, z=114/319) e robusta e vem de 5 binarios independentes mais o driver comp (concordam em 8 casas).

## Oportunidades

Nenhuma gravada neste parecer. O defeito de a_p ambiguo (varios N com P de ordem pequena) em compute_ap_fast ja e coberto por v2 (desambiguacao multiponto); sem OP nova.
