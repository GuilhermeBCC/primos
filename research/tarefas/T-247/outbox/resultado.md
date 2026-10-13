---
id: RES-T-247
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-13
atualizado_em: 2026-10-13
tarefa_id: T-247
gerado_por: agente-cientifico
---

# RES-T-247 — `compute_ap_fast` de m2_ec_psiE.cpp e `compute_ap` de m2_ec_logdetrend_v2.cpp acertam 1319 de 1609, como a de m2_ec_fast.cpp; os dois documentos consomem a_p de funcao com 290 erros em 1609; efeito nos numeros publicados nao medido

## 0. Estado de execucao e rigor

- **Estado: `passou`** (execucao satisfez o criterio pre-registrado: o criterio de morte NAO dispara, pois as duas funcoes erram 290 dos 1609). Nao e claim confirmado.
- **Rigor: R2** (exaustivo contra metodo independente na faixa `13 <= p < 30000`, `p = 1 mod 3`; sem prova formal; `p < 100000` informativo).
- Autoria: a hipotese e do Guilherme (OP-915/RC-T-239 A2); aqui ha teste computacional e classificacao.
- Pre-registro congelado antes de compilar/contar: `outbox/tabelas/preregistro.txt` (`sha256sum`).

## 1. Fontes (comandos)

- psiE: `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp`, sha256 `56570a3d...`; guarda na l.133 (`grep -n`). Copia pre-OP-152 (blob git de `329f324e^`) em `outbox/codigo-recuperado/`, sha256 `b8b6ea9a...`.
- logdetrend_v2: ausente de `fontes-legadas/` (`find fontes-legadas -name 'm2_ec*'` lista fast, psiE, detrended). Recuperado do git (`git show 329f324e^:legacy/brain/.../m2_ec_logdetrend_v2.cpp`), sha256 `3308a384...`, igual nas tres copias do git; guarda na l.74 (`grep -n`). Em `outbox/codigo-recuperado/`.
- Limite de proveniencia (RC-T-247 achado 2): o fonte logdetrend_v2 (3308a384...) e o do baseline git 91101954 (2026-07-14), dois meses depois do documento de 2026-05-17. A identidade com o produtor dos numeros do documento e INFERIDA da guarda identica, nao do historico (`git log --all` nao mostra versao anterior ao documento).
- Erros sem causa explicada (RC-T-247 achado 3): dos 290 erros, 288 tem verdade == -c[0]; 2 ficam sem causa explicada no escopo desta tarefa (nao investigados).
- Extracao verbatim por `outbox/codigo/gera-medicao-ap2.js` (corte do inicio ate o marcador; afirma o corte no arquivo gerado; sha256 dos cortes em `outbox/tabelas/gera-medicao-ap2-saida.txt`). Rodada: `sh outbox/codigo/roda-medicao-ap2.sh <tmp>`; g++ 15.2.0 `-O2 -std=c++17`.

## 2. Ground truth e controle (no output de cada programa, `outbox/tabelas/saida-medicao-*.txt`)

G1 `pi(10^6)=78498` OK; G2 tabela de quadrados == Euler em 3243 primos `5<=p<30000`, 0 discordancias; G3 Hasse 0 violacoes, `a_p=0` nos 1633 primos `p=2 mod 3`, `4p-a^2=3b^2` nos 1609 de `p=1 mod 3` (p=7 excluido: reducao ruim, `27*D*D=1323` divisivel por 7; a_7=0); G4 1609 primos `p=1 mod 3` (T-239: 1609). **G5 controle positivo:** `compute_ap_fast` de m2_ec_fast.cpp pelo mesmo gerador = 1319 acertos, igual a T-239.
Erro de instrumento corrigido antes de qualquer contagem: a primeira rodada abortou em G3 porque a checagem CM incluia p=7 (curva singular); excluido p=7 e rodado de novo (sem contagem na rodada abortada). Duas rodadas completas (run1, run2) deram `ap-*.tsv` byte a byte iguais.

## 3. Resultado (criterio)

| funcao | acertos / 1609 | erros | devolve 0 | devolve -verdade | verdade == -c[0] |
|---|--:|--:|--:|--:|--:|
| m2_ec_fast `compute_ap_fast` (controle) | 1319 | 290 | 287 | 3 | 288 |
| m2_ec_psiE `compute_ap_fast` (com contador OP-152) | 1319 | 290 | 287 | 3 | 288 |
| m2_ec_psiE pre-OP-152 | 1319 | 290 | 287 | 3 | 288 |
| m2_ec_logdetrend_v2 `compute_ap` | 1319 | 290 | 287 | 3 | 288 |

`sha256sum outbox/tabelas/ap-*.tsv`: as quatro tabelas (p, verdade, obtido) tem o mesmo digest `fa0bb168a6f3...`; ou seja as quatro funcoes coincidem primo a primo nos 1609 (e as duas copias de psiE coincidem). Primeiros erros: (67,-11,0) (157,-14,0) (181,-26,26). `p=2 mod 3`: 0 primos com a_p!=0. Informativo `13<=p<100000` (N=4783): 811 erros em cada. Tempo informativo: ~15-20 s por programa, cpu/parede 1,0 (maquina nao disputada neste intervalo).
**Criterio de morte (ambas 1609/1609): nao dispara.** Anomalia (papel §7): identidade total entre quatro programas, incluindo os que usam P de x<200; esperado porque as tres funcoes tem o mesmo laco de P e a mesma guarda; so confere por `cmp`, nao e coincidencia a explicar.

## 4. Parte B — documentos

Regra de T-239. Atribuicao por LEITURA + busca (busca-literal.js, motor ripgrep 14.1.1, 1 arquivo varrido por consulta, 0 ilegiveis, controle positivo = o proprio termo reencontrado):
- `resultados_m2_ec_2026-05-16.md`: **consome a_p de funcao com 290 erros em 1609; efeito nos numeros publicados nao medido** (linhas S1/psi_E/S3). Evidencia: l.48 `m2_ec_psiE (Σa_p·logp, 5.7M) | 1.50`, l.66 liga `m2_ec_psiE.cpp` a theta=1.5; o `main` de psiE acumula `psiE`, `S1`, `S_sqrt` na mesma passagem (l.185-187 e 212-214 por grep; `MAX_P` padrao 10^8, l.142). Leitura, nao execucao: a tabela das tres somas nao nomeia o produtor, e a ligacao e por esses trechos. Refutacao tentada: nenhuma prosa do documento atribui a tabela a outro programa (as outras atribuicoes, l.40/47/50/65, sao a m2_ec_fast e a linha de 50.8M).
- `resultados_m2_ec_logdetrend_v2_2026-05-17.md`: **consome a_p de funcao com 290 erros em 1609; efeito nos numeros publicados nao medido**. Evidencia: l.71 lista `m2_ec_logdetrend_v2.cpp` — 7 modos; os 7 nomes da tabela (RAW, LIN, DEG1..3, TWO-PASS, QUAD) sao o `names[]` do main (l.217); S2 acumula `compute_ap` de todo primo ate 10^9 (l.114). Mesma leitura.
- **Nao medido:** o efeito numerico em S1, psi_E, S3 (10^8) e nos theta/mu (10^9). 290 erros em 1609 mostra defeito da funcao, nao o tamanho do erro nos numeros publicados (T-239 mediu mu_orig/mu_suc=53,26 so ate 10^6 para fast). Ficaria a medir: re-execucao a 10^7/10^8 com a_p corrigido. Proposta em `outbox/propostas.md`. Claims nao retratados.

## 5. Limites e transferencia

Faixa 13<=p<30000. Documento `m2_ec_detrended.cpp` fora do objeto (sem a guarda, OP-915). Espelhos `research/linhagens/psq` herdam a classificacao.
Estrutura abstrata aplica-se a outra frente? **sim**: defeito de guarda copiado entre programas irmaos; frentes candidatas: qualquer `compute_ap*` clonada em `fontes-legadas` (varredura de T-239 cobre 3 .cpp); custo: minutos por fonte com este gerador; risco: falsa analogia se o clone tiver P ou candidatos diferentes (aqui nao tem).
