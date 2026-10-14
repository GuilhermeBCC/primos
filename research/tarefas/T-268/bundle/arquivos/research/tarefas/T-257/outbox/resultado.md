---
id: RES-T-257
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
tarefa_id: T-257
gerado_por: agente-cientifico
---

# RES-T-257 — `m2_ec_fast_v2.cpp` (v2 + desempate v3 restrito) acerta o `a_p` em 16891 de 16891 primos 1 mod 3 ate 4e5 e reproduz o `mu` de v2 de T-245 a 1e8; o criterio de morte NAO dispara

## 0. Estado e rigor

- **Estado de execucao: `passou`** (criterio de morte pre-registrado nao disparou; ground truth ok). **Rigor R2** (verificacao exaustiva por forca bruta em `13 <= p <= 4e5`; sem prova formal; a formula de v3 segue sem demonstracao). `passou` nao e hipotese provada nem claim confirmado.
- Pre-registro (decisao sobre v3, leituras do criterio, ground truth) escrito em `bundle/instrucoes.md` (secao "PRE-REGISTRO") **antes** do primeiro build e de qualquer medicao; o bundle congelou com `montar-contexto.js build` (`totalBytes` 619881 < 1000000; `bundle/prova-contexto.md` l.80). Os 5 `.cpp` fonte foram declarados no manifesto com `origem_estado` antes do build: `find bundle -name '*.cpp'` -> 5 arquivos (original legado, `cornacchia-sucessor` T-235 `concluida`, `compute-ap-sucessor` T-239 `falhou`, `compute-ap-v3` e `teste-ap-v3` T-246 `concluida`).
- Autoria: a hipotese (OP-899) e a pergunta (v3 como saida para p=13 e 181) sao do Guilherme; aqui estao a montagem, o teste e a medicao.

## 1. Entrega

`outbox/codigo/m2_ec_fast_v2.cpp` (447 linhas; `sha256` com LF `17b272d51367ecc33fdce4457602d5fb23a19e86d1171607a732e2f8a2b99fb9`, convencao LF; o arquivo nao contem CR). Gerado por `outbox/codigo/gera-sucessor.js` das fontes congeladas do bundle. Mudancas em relacao a `m2_ec_fast.cpp` (cabecalho do proprio arquivo as repete):

1. `cornacchia` -> `cornacchia_v2` (T-235, verbatim);
2. `compute_ap_fast` -> `compute_ap_fast_v2` (T-239, verbatim);
3. **desempate v3** em `compute_ap_fast_sucessor`: so se v2 devolveu 0 com >= 2 sobreviventes (p >= 13, p%3==1) **e** o valor de v3 esta entre os sobreviventes de v2; senao 0. `-DT257_SEM_V3` desliga (v2 puro);
4. `main`: `MAX_P` por `-DMAXP_VAL` (padrao 10^9) e as duas chamadas de `compute_ap_fast` trocadas por `compute_ap_fast_sucessor`.

Conferencia de verbatim: `node outbox/codigo/confere-verbatim.js <bundle/arquivos> outbox/codigo/m2_ec_fast_v2.cpp` -> `tabelas/verbatim.txt`: 5 blocos `OK` e `falhas=0`; do `main` original (184 linhas) ausentes no sucessor = 3 (`MAX_P` e as 2 chamadas), exatamente o declarado.

## 2. Decisao sobre v3 (pre-registrada, nao alterada)

**Incluida, so como desempate restrito.** Razoes (de `bundle/instrucoes.md`): (a) e a unica fonte que resolve p=13 e p=181; (b) a formula e relatada de memoria (Ireland-Rosen cap. 18, NAO LIDO por T-246), calibrada em p<=1000 e testada ate 1e5, logo nao pode ser o caminho principal; (c) o criterio da tarefa exige igualdade de `mu` com v2 de T-245, e v3 so toca p=13 e p=181 (os zeros de v2 em p=1 mod 3 ate 1e8 sao esses dois mais p=7, que divide `27*D^2`), com efeito calculado ex ante de ordem 1e-9. Medido (`node -e`, `7/sqrt(13) - 26/sqrt(181)` = 0.008885906545669675; dividido por 5761455 = 1.5423e-9).

## 3. Ground truth (no output, antes da contagem)

Fonte: `tabelas/teste_4e5_sucessor.txt` l.1: `GT pi(10^6) = 78498 (esperado 78498) OK` (crivo proprio do harness). Em escala: `Total: 5761455 primes` nos dois `out_s8*.txt` l.8 (= pi(10^8)). Oraculos: (A) tabela de quadrados, (B) criterio de Euler em todo `p <= 30000` (1609 primos): 0 discordancias; Hasse: 0 violacoes. **O que o ancoramento exercita (OP-447):** o crivo e os dois oraculos validam a contagem de pontos, nao `compute_ap_fast`; a funcao e o que a matriz mede.

## 4. Resultado 1 — `a_p` contra forca bruta, p = 1 mod 3, 13 <= p <= 4e5

Comando: `g++ -O2 -std=c++17 -I outbox/codigo -o teste outbox/codigo/teste-sucessor.cpp` e `teste 400000` (idem com `-DT257_SEM_V3`). Saidas: `tabelas/teste_4e5_sucessor.txt`, `tabelas/teste_4e5_v2puro.txt`.

| quantidade | sucessor (com v3) | v2 puro (`-DT257_SEM_V3`) |
|---|---:|---:|
| primos testados | 16891 | 16891 |
| certos | 16891 | 16889 |
| valor nao nulo errado | 0 | 0 |
| abstencao (0) | 0 | 2 (p=13: verdade 7; p=181: verdade -26) |
| divergencias, leitura estrita | **0** | 2 |
| desempates por v3 | 2 | 0 |

- v3 isolada (informativo): 16891 certos, 0 errados, 0 zeros em toda a faixa (nao so nos casos de desempate).
- p = 2 mod 3, 5 <= p <= 30000: n = 1633, oraculo e sucessor dao 0 em 1633. p = 7: sucessor 0 (fora da faixa, curva singular).
- Reproduz T-239 e T-246: 1609 primos ate 30000 sem erro (v2 puro 1607 em T-239 §4; v3 em T-246 §3).

## 5. Resultado 2 — `mu` a 1e8

Comando: `g++ -O3 -march=native -ffp-contract=off -std=c++17 -DMAXP_VAL=100000000LL -o s8 outbox/codigo/m2_ec_fast_v2.cpp -lm` (e com `-DT257_SEM_V3`). Saidas: `tabelas/out_s8.txt`, `tabelas/out_s8_v2.txt`; referencia: `T-245/outbox/tabelas/out_fast_v2_8.txt` (bundle).

| programa | `Total` | `S2` impresso | `Drift mu` impresso |
|---|---:|---:|---:|
| v2 de T-245 (referencia) | 5761455 | 756.28 | 0.00013127 |
| sucessor `-DT257_SEM_V3` | 5761455 | 756.28 | 0.00013127 |
| sucessor (com v3) | 5761455 | 756.29 | 0.00013127 |

- `tabelas/diff_v2puro_vs_T245.txt`: sucessor em modo v2 puro difere da saida de T-245 **apenas em 2 linhas de tempo** (`Tempo a_p`, `Tempo total`); todo o resto (tabelas M2, theta) e igual byte a byte.
- Com v3: `|mu - 0.00013127| = 0` nas 8 casas impressas; limite superior independente do calculo ex ante: `S2` impresso difere em 0.01 entre as duas corridas, logo `|dS2| < 0.02` e `|dmu| < 0.02/5761455 = 3.5e-9 < 1e-8`. O calculo analitico de §2 (1.5e-9) cabe nesse limite. **Criterio (ii) satisfeito.** O desempate muda tambem as tabelas M2 e CV de theta na 4a casa (`tabelas/diff_sucessor_vs_v2puro.txt`, 46 linhas), por p=13 e 181; nenhum efeito sobre theta_EC impresso (0.840 e 0.805, iguais).

## 6. Criterio de morte (texto da tarefa, nao alterado)

> falha se o sucessor errar a_p nao nulo em qualquer primo p = 1 mod 3 ate 4·10^5, ou se o mu a 10^8 diferir do v2 de T-245 em mais de 1e-8.

(i) 0 divergencias na leitura **estrita** (a que conta abstencao como erro): 16891 de 16891. (ii) `|dmu| < 3.5e-9 <= 1e-8`. **Nao dispara.** Sem v3 (v2 puro) o criterio estrito dispararia por 2 abstencoes (p=13, 181) — e esta e a razao de v3 estar incluida.

## 7. Anomalias e limites

- Nenhuma anomalia: v3 isolada acerta todos os 16891; v2 puro reproduz T-245 sem diferenca; desempates usados = 2 (p=13, 181), como previsto.
- `p = 2 mod 3` conta 1633 (faixa 5..30000), T-239 reporta 1632 (T-239 G3; a faixa exata dessa contagem nao foi conferida por mim): a diferenca de 1 e **hipotese** de faixa (p=5 incluido aqui), nao medida.
- `a_p` verificado por forca bruta so ate 4e5. A 1e8 a validacao e **de agregado** (`mu` igual a v2 de T-245, que tinha 38 primos contra oraculo em T-245 §3); acima de 4e5 o sucessor nao esta provado primo a primo. O desempate v3 so e exercido nas abstencoes de v2, e v3 so foi testado ate 4e5 (aqui) e 1e5 (T-246). Proposta de teste amostrado em `propostas.md`.
- Nao rodei o sucessor a 10^9 (OP-927) nem `m2_ec_logdetrend.cpp` (proposta em `propostas.md`).
- `D = 7` fixo.
- **Tempo e carga (OP-440), informativo, nao criterio.** Maquina antes das corridas de 1e8: `load=16` (%CPU, `Win32_Processor`), `freeKB=13757468` (`tabelas/carga_8_antes.txt`); as duas corridas de 1e8 rodaram juntas (e nos primeiros ~33 s junto de 2 corridas do harness). Parede por corrida de 1e8: sucessor 352.4 s, v2 puro 352.5 s (`Tempo total`), contra 332.9 s de v2 de T-245 em outra sessao com 5 processos simultaneos e `load=31` (T-245 §5): nao comparavel; o desempate nao tem custo mensuravel (352.4 vs 352.5). CPU somada nao medida nos processos de 1e8 (so parede); no harness `cpu/parede = 1.000` (`teste_4e5_*.txt` l.14 e l.16, monothread). Antes de redigir: `load=41` em outra sessao.

## 8. Como o integrador aplica

1. Copiar `research/tarefas/T-257/outbox/codigo/m2_ec_fast_v2.cpp` para `research/evidencias/m2_ec_fast_v2.cpp` (bytes identicos; conferir `sha256` LF `17b272d51367ecc33fdce4457602d5fb23a19e86d1171607a732e2f8a2b99fb9` antes e depois; o arquivo ja traz o bloco `research-meta` no cabecalho).
2. Criar `research/evidencias/m2_ec_fast_v2.cpp.meta.md` (modelo: `research/evidencias/cornacchia-v2.cpp.meta.md`) e seu `.meta.log.md` (motivo: integracao de T-257/OP-899). Conteudo do sidecar: executor `cientifico-T257-s1`; fontes verbatim T-235 (`82eb6a18...`), T-239 (`5642275f...`), T-246 (`e9426b30...`); limites de §7; comandos de §4 e §5.
3. Copiar tambem `gera-sucessor.js`, `confere-verbatim.js` e `teste-sucessor.cpp` para uma subpasta (por exemplo `research/evidencias/m2-ec-fast-v2-medicao/`), pois `teste-sucessor.cpp` faz `#include "m2_ec_fast_v2.cpp"` e precisa de `-I` apontando para a pasta do sucessor.
4. `OP-899`: o encerramento e do integrador/planejador; a nota de errata nos documentos cujo `a_p` vem de `compute_ap_fast` (OP-913) e a retratacao de `C-012`/`C-013` **nao** sao escopo desta tarefa.

## 9. Comandos para regenerar

```
S=$(node -e "console.log(require('os').tmpdir())")/t257; mkdir -p $S
B=research/tarefas/T-257/bundle/arquivos; C=research/tarefas/T-257/outbox/codigo
node $C/gera-sucessor.js $B $C/m2_ec_fast_v2.cpp
node $C/confere-verbatim.js $B $C/m2_ec_fast_v2.cpp > research/tarefas/T-257/outbox/tabelas/verbatim.txt
g++ -O2 -std=c++17 -I $C -o $S/teste $C/teste-sucessor.cpp && $S/teste 400000
g++ -O2 -std=c++17 -DT257_SEM_V3 -I $C -o $S/teste_v2 $C/teste-sucessor.cpp && $S/teste_v2 400000
F="-O3 -march=native -ffp-contract=off -std=c++17 -DMAXP_VAL=100000000LL"
g++ $F -o $S/s8 $C/m2_ec_fast_v2.cpp -lm && $S/s8 > out_s8.txt
g++ $F -DT257_SEM_V3 -o $S/s8_v2 $C/m2_ec_fast_v2.cpp -lm && $S/s8_v2 > out_s8_v2.txt
```
`g++ (MinGW-W64 x86_64-ucrt-posix-seh, built by Brecht Sanders, r7) 15.2.0`. As saidas `.txt` de binarios MinGW saem com CRLF; `tabelas/` foi normalizado para LF (`tr -d '\r'`) antes do digest. `sha256` (LF): `m2_ec_fast_v2.cpp` `17b272d5...`, `teste-sucessor.cpp` `29bbf160...`, `gera-sucessor.js` `8b2b88d0...`, `confere-verbatim.js` `dfe989e1...`, `teste_4e5_sucessor.txt` `8c68b11d...`, `teste_4e5_v2puro.txt` `02dc4de5...`, `out_s8.txt` `236b09d7...`, `out_s8_v2.txt` `287a987f...`.

## 10. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: um desempate por fonte independente e mais fraca (formula nao provada) restrito ao conjunto de sobreviventes do metodo principal — a fonte secundaria nunca introduz valor novo, so escolhe dentro de um conjunto que o metodo provado ja garante conter a verdade. Frentes candidatas: `m2_ec_logdetrend.cpp` (mesma guarda, proposta registrada) e qualquer `compute_ap` de `y^2=x^3+D` com `D` diferente (trocar `T246_D`/`D`). Custo de testar: baixo (minutos, harness reutilizavel por `-DT246_D`). Risco de falsa analogia: v3 foi calibrada so para `D=7`; para outro `D` a convencao de sinal/conjugacao exige nova calibracao (T-246 §5).
