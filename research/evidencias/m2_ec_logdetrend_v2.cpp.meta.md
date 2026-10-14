---
id: research.evidencias.m2-ec-logdetrend-v2.sidecar
tipo_documento: evidencia.saida_bruta
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
alvo: research/evidencias/m2_ec_logdetrend_v2.cpp
---

# Sucessor `m2_ec_logdetrend_v2.cpp` (T-261)

Bytes idênticos a `research/tarefas/T-261/outbox/codigo/m2_ec_logdetrend_v2.cpp` após normalização
para LF (sha256 LF `30f0fcb4ac579efbe79c1caf4883b0955b8624b202d3e3bd779d369d2f29fc3f`, conferido
por `tr -d '\r' | sha256sum` sobre a cópia da outbox e por `sha256sum` sobre esta cópia; esta cópia
não contém CR, `grep -c` = 0; a cópia da outbox na árvore de trabalho tem 486 linhas com CR, mesmo
conteúdo). Executor: `cientifico-T261-s1`; parecer: `RC-T-261` (`critico-T261-s1`, severidade
menor); integração: `integrador-T261-s1`.

É `m2_ec_logdetrend.cpp` (cópia recuperada por T-211, `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a`,
não editada) com `cornacchia` -> `cornacchia_v2`, `compute_ap_fast` -> `compute_ap_fast_v2` + `compute_ap_fast_v3`
(desempate), e em `main` apenas `MAX_P=MAXP_VAL` (padrão 10^9) e duas chamadas a `compute_ap_fast_sucessor`
[RC-T-261: diff de `main` contra T-211 = 3 trechos]. As quatro funções coincidem com as de
`research/evidencias/m2_ec_fast_v2.cpp` (T-257) [RC-T-261: hash dos corpos].
Fontes verbatim: `cornacchia_v2` de T-235 (`82eb6a18f8195947749a5780808fa0ca638d624c27feb589c979b7eee03dbaa0`),
`compute_ap_fast_v2` de T-239 (`5642275fe52d5c5544eaf0a1da4e1e1d815b8585cae920dddc09c38fc8726327`),
`compute_ap_fast_v3` de T-246 (`e9426b30c76c8609fbff8bef3b081e903401b1325e478c748451b2efb3cc1c14`).

## Faixa de validação (o que foi e o que não foi medido)

- **Primo a primo, força bruta: 13 <= p <= 4e5, p = 1 mod 3.** 16891 de 16891 certos, 0 valores não
  nulos errados, 0 abstenções (com v3); 2 desempates por v3. Reexecutado pelo crítico:
  `g++ -O2 -std=c++17 -I . teste-logd-v2.cpp && ./teste 400000` (g++ 15.2) reproduz a tabela. Sem v3
  (`-DT257_SEM_V3`) [relato: resultado.md §3, tabelas/teste_4e5_v2puro.txt]: 16889 certos, 2 abstenções (p=13, p=181).
- **Agregado: `mu_linear` a 1e8** (5761455 primos): `0.00013127` impresso, igual ao v2 de T-245. **Cota,
  não igualdade:** a diferença impressa é 0 nas 8 casas, mas o efeito previsto de v3 (~1,5e-9) está abaixo
  dessa resolução; o que se sustenta é `|dS2| < 0.02`, logo `|Δmu| < 3,5e-9 < 1e-8` [relato: resultado.md §4,
  tabelas/out_s8.txt contra tabelas/out_s8_v2.txt; RC-T-261 achado 1]. O **1e8 não foi reexecutado** pelo crítico.
- Isto NÃO valida `a_p` primo a primo acima de 4e5; v3 atua em só 2 de 5,76e6 primos. **10^9 não rodado.**
- v3 é desempate, nunca caminho principal; fórmula de memória (Ireland-Rosen cap. 18, não lido por T-246),
  sem prova formal: rigor R2.
- Fora da faixa: p = 2 mod 3 e p = 7 devolvem 0; `D = 7` fixo.
- O harness chama `compute_ap_fast_sucessor` diretamente; que `main` chame a mesma função vem do diff de
  `main`, não do teste (RC-T-261 achado 2).
- Tempo: 634,8 s contra 333,1 s de T-245 é atribuído a carga concorrente; CPU não medida [relato:
  resultado.md §5]; sem conclusão de desempenho (RC-T-261 achado 3).
- O `mu` publicado do logdetrend original (`0.12652340`) vem de `compute_ap_fast` com a guarda errada e não
  é comparável a `0.00013127`. `LOG`/`LOGFIT` herdam o conserto mas não foram reavaliados como hipótese.
  Nenhum claim foi promovido; errata de documentos que citam o número antigo não é escopo desta integração.

## Regeneração (arquivos em `m2-ec-logdetrend-v2-medicao/`, bytes LF idênticos aos da outbox)

`gera-logd-v2.js` `18d6be67f4a05ad54b31bd970f90606f541cc7795cbb2dbf9f317e7371f24005`,
`teste-logd-v2.cpp` `c5e0a2514f924bc8e52bebc0bb5946cc3d37baa68833c0516ae331cf4bcad465`.
`teste-logd-v2.cpp` faz `#include "m2_ec_logdetrend_v2.cpp"`: compilar com `-I research/evidencias`.

```
g++ -O2 -std=c++17 -I research/evidencias -o teste research/evidencias/m2-ec-logdetrend-v2-medicao/teste-logd-v2.cpp && ./teste 400000
g++ -O3 -march=native -ffp-contract=off -std=c++17 -DMAXP_VAL=100000000LL -o s8 research/evidencias/m2_ec_logdetrend_v2.cpp -lm && ./s8
```

`g++ 15.2.0 (MinGW-W64 x86_64-ucrt-posix-seh)`. Saídas brutas e `resultado.md` ficam em
`research/tarefas/T-261/outbox/`. Aplicar o mesmo sucessor a `m2_ec_psiE` e `m2_ec_detrended`: fora de escopo.

Histórico: `m2_ec_logdetrend_v2.cpp.meta.log.md`.

## Nota datada 2026-10-14 (T-260, `RC-T-260`): desempate v3 conferido em escala

`compute_ap_fast_v3` (sha256 do código inalterado: `e9426b30c76c8609fbff8bef3b081e903401b1325e478c748451b2efb3cc1c14`, `sha256sum research/evidencias/compute-ap-v3.cpp`) foi comparado à contagem direta O(p) em 2100 primos `p = 1 mod 3` em [4e5, 1e9] (2000 amostrados, seed 20261014, + 100 de borda): 2100/2100 iguais, 0 abstenções (`awk` sobre `research/tarefas/T-260/outbox/tabelas/resultados.tsv`, coluna `igual`; sha256 do tsv `8c876f23...`). Executor `cientifico-T260-s1`; parecer `RC-T-260` (`critico-T260-s1`, menor). Rigor **R2**, apoio numérico, não prova. O desempate por v3 usado por este sucessor passa a ter sustentação numérica fora de `p <= 4e5`; a cláusula "valor de v3 entre os sobreviventes de v2" continua sendo a guarda formal.
Limites: só `D = 7`; só `p <= 1e9` (acima de ~3e9 `ez_norm` transborda; nada medido); o oráculo é a definição `a_p = -sum chi(x^3+7)`, e G2/G3 (Hasse, `(4p-a^2)/3` quadrado) são invariantes sob `a -> -a` e não testam o sinal; o maior `g` do laço `v3_raiz_w` não foi medido; a ordem pré-registro/execução vem de mtime e eventos locais, não de commit; transferência a `y^2=x^3+Dx` é hipótese não testada.
