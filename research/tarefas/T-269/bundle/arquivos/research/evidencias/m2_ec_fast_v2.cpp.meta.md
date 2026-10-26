---
id: research.evidencias.m2-ec-fast-v2.sidecar
tipo_documento: evidencia.saida_bruta
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
alvo: research/evidencias/m2_ec_fast_v2.cpp
---

# Sucessor completo `m2_ec_fast_v2.cpp` (T-257, OP-899)

Bytes idênticos a `research/tarefas/T-257/outbox/codigo/m2_ec_fast_v2.cpp` (sha256 LF
`17b272d51367ecc33fdce4457602d5fb23a19e86d1171607a732e2f8a2b99fb9`, conferido por `sha256sum`
antes e depois da cópia; o arquivo não contém CR). Executor: `cientifico-T257-s1`; parecer:
`RC-T-257` (`critico-T257-s1`, severidade menor); integração: `integrador-T257-s1`.

Fontes verbatim: `cornacchia_v2` de T-235 (`82eb6a18f8195947749a5780808fa0ca638d624c27feb589c979b7eee03dbaa0`),
`compute_ap_fast_v2` de T-239 (`5642275fe52d5c5544eaf0a1da4e1e1d815b8585cae920dddc09c38fc8726327`),
`compute_ap_fast_v3` de T-246 (`e9426b30c76c8609fbff8bef3b081e903401b1325e478c748451b2efb3cc1c14`).
Original legado não editado: `m2_ec_fast.cpp` `4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e`.

## Faixa de validação (o que foi e o que não foi medido)

- **Primo a primo, força bruta: 13 <= p <= 4e5, p = 1 mod 3.** 16891 de 16891 certos, 0 valores
  não nulos errados, 0 abstenções (com v3). Reproduzido pelo crítico com oráculo próprio (tabela
  de quadrados): `n=16891 bad=0 zero=0 v3usos=2`. Sem v3 (`-DT257_SEM_V3`, v2 puro) [relato: resultado.md §4, tabelas/teste_4e5_v2puro.txt]: 16889 certos,
  2 abstenções (p=13, verdade 7; p=181, verdade -26).
- **Agregado: `mu` a 1e8** igual ao de v2 de T-245 (5761455 primos; diferença < 3,5e-9 <= 1e-8).
  Isto NÃO valida `a_p` primo a primo acima de 4e5, e quase não exercita v3 (só p=13 e 181,
  efeito esperado ~1,5e-9).
- **v3 é desempate, nunca caminho principal:** aceita só se v2 devolveu 0 com >= 2 sobreviventes e o
  valor de v3 está entre eles. Fórmula de v3 relatada de memória (Ireland-Rosen cap. 18, não lido
  por T-246), calibrada em p<=1000, testada até 4e5 (T-257) e 1e5 (T-246). Sem prova formal: rigor R2.
- Que o conjunto de sobreviventes de v2 contenha a verdade está demonstrado apenas nos casos
  testados (ressalva do crítico), não provado em geral.
- Fora da faixa: p = 2 mod 3 (devolve 0; 1633 primos em 5..30000 conferidos contra oráculo [relato: resultado.md §4]; T-239
  reporta 1632 [relato: resultado.md §7], diferença atribuída por hipótese à faixa, não medida), p = 7 (singular), `D = 7`
  fixo, 10^9 não rodado (OP-927).

## Regeneração (arquivos em `m2-ec-fast-v2-medicao/`, bytes idênticos aos da outbox)

`gera-sucessor.js` `8b2b88d0...`, `confere-verbatim.js` `dfe989e1...`, `teste-sucessor.cpp`
`29bbf160...`. `teste-sucessor.cpp` faz `#include "m2_ec_fast_v2.cpp"`: compilar com `-I research/evidencias`.

```
g++ -O2 -std=c++17 -I research/evidencias -o teste research/evidencias/m2-ec-fast-v2-medicao/teste-sucessor.cpp && ./teste 400000
g++ -O2 -std=c++17 -DT257_SEM_V3 -I research/evidencias -o teste_v2 research/evidencias/m2-ec-fast-v2-medicao/teste-sucessor.cpp && ./teste_v2 400000
g++ -O3 -march=native -ffp-contract=off -std=c++17 -DMAXP_VAL=100000000LL -o s8 research/evidencias/m2_ec_fast_v2.cpp -lm && ./s8
```

`g++ 15.2.0 (MinGW-W64 x86_64-ucrt-posix-seh)`. Saídas brutas e `resultado.md` ficam em
`research/tarefas/T-257/outbox/`. A errata nos documentos cujo `a_p` vem de `compute_ap_fast`
(OP-913) e a retratação de `C-012`/`C-013` não são escopo desta integração. Testes amostrados
acima de 4e5: T-260 e T-261.

Histórico: `m2_ec_fast_v2.cpp.meta.log.md`.

## Nota datada 2026-10-14 (T-260, `RC-T-260`): desempate v3 conferido em escala

`compute_ap_fast_v3` (sha256 do código inalterado: `e9426b30c76c8609fbff8bef3b081e903401b1325e478c748451b2efb3cc1c14`, `sha256sum research/evidencias/compute-ap-v3.cpp`) foi comparado à contagem direta O(p) em 2100 primos `p = 1 mod 3` em [4e5, 1e9] (2000 amostrados, seed 20261014, + 100 de borda): 2100/2100 iguais, 0 abstenções (`awk` sobre `research/tarefas/T-260/outbox/tabelas/resultados.tsv`, coluna `igual`; sha256 do tsv `8c876f23...`). Executor `cientifico-T260-s1`; parecer `RC-T-260` (`critico-T260-s1`, menor). Rigor **R2**, apoio numérico, não prova. O desempate por v3 usado por este sucessor passa a ter sustentação numérica fora de `p <= 4e5`; a cláusula "valor de v3 entre os sobreviventes de v2" continua sendo a guarda formal.
Limites: só `D = 7`; só `p <= 1e9` (acima de ~3e9 `ez_norm` transborda; nada medido); o oráculo é a definição `a_p = -sum chi(x^3+7)`, e G2/G3 (Hasse, `(4p-a^2)/3` quadrado) são invariantes sob `a -> -a` e não testam o sinal; o maior `g` do laço `v3_raiz_w` não foi medido; a ordem pré-registro/execução vem de mtime e eventos locais, não de commit; transferência a `y^2=x^3+Dx` é hipótese não testada.
