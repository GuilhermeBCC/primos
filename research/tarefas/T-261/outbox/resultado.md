---
id: T-261-resultado
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-261
ator: cientifico-T261-s1
criado_em: 2026-10-14
atualizado_em: 2026-10-14
---

# T-261 — resultado: `m2_ec_logdetrend_v2.cpp`, sucessor de `m2_ec_logdetrend.cpp` com o conserto de T-257

**Estado de execucao: `passou`** (criterio de morte pre-registrado NAO disparou). Nao e claim, nao promove nada. Rigor alcancado: R2. Quem julga merito e o `revisor-critico`; quem integra e o `revisor-integrador`. O executor (`cientifico-T261-s1`) tambem montou o bundle e nao julga a entrega. Autoria intelectual: Guilherme Farias Lima.

Pre-registro (hipotese, predicao, leituras do criterio, declaracao dos 6 `.cpp` com `origem_estado` antes do primeiro build, OP-921) esta em `research/tarefas/T-261/manifesto-montagem.md`, escrito na etapa 0 antes de qualquer build ou medicao. Datas em UTC; comandos a partir da raiz do repositorio. Motor: `g++ 15.2.0 (MinGW-W64 x86_64-ucrt-posix-seh)`, `node v26.7.0`.

## 1. Entrega

| arquivo (outbox) | o que e | sha256 (bytes; nenhum contem CR) |
|---|---|---|
| `codigo/m2_ec_logdetrend_v2.cpp` | **o sucessor** | `30f0fcb4ac579efbe79c1caf4883b0955b8624b202d3e3bd779d369d2f29fc3f` |
| `codigo/gera-logd-v2.js` | gerador: monta o sucessor so por copia de blocos verbatim das fontes congeladas, com ancoras unicas e contagens exatas | `18d6be67f4a05ad54b31bd970f90606f541cc7795cbb2dbf9f317e7371f24005` |
| `codigo/teste-logd-v2.cpp` | harness de oraculo; copia de `T-257/.../teste-sucessor.cpp` cuja unica mudanca de codigo e o `#include` | `c5e0a2514f924bc8e52bebc0bb5946cc3d37baa68833c0516ae331cf4bcad465` |
| `tabelas/*` | saidas brutas (secoes 3 a 5) | ver abaixo |

O sucessor = logdetrend com (1) `cornacchia` -> `cornacchia_v2` (T-235), (2) `compute_ap_fast` -> `compute_ap_fast_v2` (T-239) + `compute_ap_fast_v3` (T-246) como desempate restrito, (3) a funcao `compute_ap_fast_sucessor` **identica** a de `research/evidencias/m2_ec_fast_v2.cpp`, (4) `MAX_P=MAXP_VAL` (padrao 10^9, como o original) e as duas chamadas em `main`. Nada mais em `main`.

Regeneracao: `node research/tarefas/T-261/outbox/codigo/gera-logd-v2.js research/tarefas/T-261/bundle/arquivos <saida.cpp>` imprime `escrito ... bytes 21283`; `sha256sum` do resultado = o da tabela. O gerador aborta se (a) algum bloco inserido nao for substring unica de `m2_ec_fast_v2.cpp` de T-257, (b) alguma ancora nao ocorrer exatamente 1 vez, (c) restar chamada a `compute_ap_fast(` em `main`.

## 2. Diff contra o original (so as trocas declaradas)

`tabelas/diff_main.txt` (diff de `main` do logdetrend original contra o sucessor, comando `diff` apos `awk '/^int main\(\)\{/{f=1} f'`): exatamente 3 trechos, `MAX_P=1000000000LL` -> `MAX_P=MAXP_VAL` e as duas chamadas `compute_ap_fast(p)` -> `compute_ap_fast_sucessor(p)`. `tabelas/diff_logd_original_vs_v2.txt`: diff completo (`diff -u`, 330 linhas). Fora de `main`: so cornacchia e compute_ap_fast trocadas, mais o cabecalho de comentario.

## 3. Resultado 1 — `a_p` contra forca bruta, p = 1 mod 3, 13 <= p <= 4e5

Comandos: `g++ -O2 -std=c++17 -I research/tarefas/T-261/outbox/codigo -o teste research/tarefas/T-261/outbox/codigo/teste-logd-v2.cpp` e `./teste 400000` (idem com `-DT257_SEM_V3` -> `teste_v2`). Saidas: `tabelas/teste_4e5_sucessor.txt`, `tabelas/teste_4e5_v2puro.txt`. Ground truth no output: `GT pi(10^6) = 78498 (esperado 78498) OK`. Oraculo: `a_p = -soma_x chi(x^3+7)` por tabela de quadrados (todo p da faixa) e por Euler (p <= 30000), sem tocar em `compute_ap_fast`.

| quantidade | sucessor (com v3) | v2 puro (`-DT257_SEM_V3`) |
|---|---:|---:|
| primos testados | 16891 | 16891 |
| certos | 16891 | 16889 |
| valor nao nulo errado | 0 | 0 |
| abstencao (0) | 0 | 2 (p=13, verdade 7; p=181, verdade -26) |
| divergencias, leitura estrita | **0** | 2 |
| desempates por v3 | 2 | 0 |

Controles do harness (saidas): discordancias entre os dois oraculos 0 em 1609 primos (Euler); violacoes de Hasse 0; p = 2 mod 3, 5 <= p <= 30000: oraculo e sucessor dao 0 em 1633 de 1633; p = 7: sucessor 0 (curva singular, fora da faixa). Reproduz exatamente a tabela de T-257 §4 (mesmo harness, mesma funcao, outro arquivo-hospedeiro).

**Ressalva de escopo (OP-447, pergunta do papel §3).** O oraculo nao depende de `compute_ap_fast`; ele valida a funcao, e o harness inclui os bytes do sucessor entregue. Mas o harness chama `compute_ap_fast_sucessor` diretamente: que `main` do logdetrend chama a mesma funcao sai do diff da secao 2 (as duas chamadas), nao do harness.

## 4. Resultado 2 — `mu_linear` a 1e8

Comandos: `g++ -O3 -march=native -ffp-contract=off -std=c++17 -DMAXP_VAL=100000000LL -o s8 codigo/m2_ec_logdetrend_v2.cpp -lm` (e com `-DT257_SEM_V3` -> `s8_v2`); saidas `tabelas/out_s8.txt`, `tabelas/out_s8_v2.txt`; referencia: `research/tarefas/T-245/outbox/tabelas/out_logd_v2_8.txt` (bundle). Flags iguais as de T-245 (resultado.md §3).

| programa | `Total` primos | `S2` impresso | `mu_linear` impresso | `Log fit` B |
|---|---:|---:|---:|---:|
| v2 de T-245 (referencia) | 5761455 | 756.28 | 0.00013127 | -168.9291 |
| sucessor `-DT257_SEM_V3` (controle) | 5761455 | 756.28 | 0.00013127 | -168.9291 |
| sucessor (com v3) | 5761455 | 756.29 | 0.00013127 | -168.9202 |

- Diferenca de `mu_linear` impresso contra a referencia: **0** nas 8 casas; o limite do criterio e 1e-8, que equivale a 1 unidade do ultimo digito. Limite independente: `S2` impresso difere em 0.01 entre as duas corridas, logo `|dS2| < 0.02` e `|dmu| < 0.02/5761455 < 3.5e-9 < 1e-8` (mesmo argumento de T-257 §5). Predicao de pre-registro: delta(mu) ~ 1,5e-9 (p=13 e 181 resolvidos); consistente com o `S2` impresso (756.28 -> 756.29) e com `Small primes done: S2=7.58 -> 7.59` (p=13 e 181 estao nos 1229 primos pequenos).
- `tabelas/diff_v2puro_vs_T245.txt`: o sucessor em modo v2 puro difere da saida de T-245 **apenas em 2 linhas de tempo** (`Tempo`, `Tempo total`); todo o resto (tabelas M2, theta, log fit) igual, apos remover CR.
- `tabelas/diff_sucessor_vs_v2puro.txt`: v3 so mexe em `S2` (756.28 -> 756.29), `Log fit` B e valores `S2_raw` de linhas diagnosticas (`diff` contra o controle); `R2`, `C_log` e `theta` impressos (RAW 0.8387 etc., ver os arquivos) sao a leitura da saida, nao recomputada por mim.
- Saidas brutas tem CRLF (redirecao do Windows): 176 CR em cada (medido por contagem do byte 13 em `node -e`); comparei com `tr -d '\r'`.

## 5. Tempo e carga (OP-440; informativo, nao e criterio)

Antes dos builds: `%CPU` = 28, memoria livre 13595452 KB (`tabelas/carga_antes.txt`, `Get-CimInstance Win32_Processor/Win32_OperatingSystem`). As duas corridas de 1e8 rodaram em paralelo, monothread cada, e **coincidiram com a maquina cheia** (apos elas, `LoadPercentage` = 100 e havia um `teste.exe` alheio, de outra sessao, com 3824 s de CPU acumulada, no scratchpad `.../scratchpad/t260/`). Parede por `Tempo total` impresso: sucessor 634.8 s, controle v2 puro 635.0 s (`tabelas/out_s8*.txt`); referencia de T-245: 333.1 s. A razao ~1,9x entre minha parede e a de T-245 e carga concorrente, nao diferenca de codigo (mesmo v2 puro: 635.0 s contra 333.1 s). **Tempo de CPU somado NAO foi medido** (o wrapper PowerShell nao capturou `TotalProcessorTime`; `tabelas/tempos_parede_1e8.txt` tem `cpu_s=` vazio), logo `cpu/parede` nao e publicado. Harness 4e5: parede 44.984 s com cpu 44.984 s (relatados pelo proprio programa).

## 6. Criterio de morte (texto da tarefa, nao alterado)

"qualquer a_p divergente em p<=4e5 ou |mu_linear(sucessor) - mu_linear(v2 de T-245)| > 1e-8 a 1e8."
- a_p divergente: 0 em 16891 primos (leitura estrita: valor nao nulo errado 0, abstencao 0). **Nao dispara.**
- mu_linear: diferenca impressa 0 (limite 1e-8). **Nao dispara.**
- Estado: `passou`. Efeito esperado de v3 (delta ~1,5e-9) abaixo da resolucao impressa de 8 casas: a evidencia de que o desempate nao desloca mu e o `S2` e o `Small primes done`, nao o `mu_linear` impresso.

## 7. Anomalias e limites

- Nenhuma anomalia numerica. Observacao de registro: o hash `sha256` de `out_logd_v2_8.txt` no manifesto precisou de `montar-contexto.js refresh` (o `build` hasheia o texto LF-normalizado; o arquivo de origem tem CRLF). Proposta de registro em `propostas.md`.
- Faixa: primo a primo so ate 4e5; acima, so o agregado `mu_linear` a 1e8 (nao valida `a_p` individual). 1e9 nao rodado. `D = 7` fixo. Fora da faixa: p = 2 mod 3 devolve 0, p = 7 devolve 0. v3 (formula relatada de memoria em T-246, calibrada em p <= 1000) so atua como desempate restrito aos sobreviventes de v2: efeito medido aqui = 2 usos (p=13, 181).
- O mu publicado do logdetrend original (`0.12652340`, citado em T-261 `tarefa.md`) vem de um `compute_ap_fast` com a guarda errada e **nao e comparavel** a `0.00013127`; T-245 §4 ja mostra original 0,12655748 contra v2 0,00013127 a 1e8 com o mesmo erro de guarda. Errata dos documentos que citam o numero antigo nao e escopo daqui.
- O `main` do logdetrend original continua inalterado alem das trocas; `LOG`/`LOGFIT` herdam o conserto, mas **nao** foram reavaliados como hipotese cientifica aqui (a tarefa e de engenharia de sucessor).

## 8. Instrucao ao integrador

1. Copie `research/tarefas/T-261/outbox/codigo/m2_ec_logdetrend_v2.cpp` para `research/evidencias/m2_ec_logdetrend_v2.cpp`, conferindo `sha256sum` = `30f0fcb4ac579efbe79c1caf4883b0955b8624b202d3e3bd779d369d2f29fc3f` antes e depois (sem CR).
2. Crie `research/evidencias/m2_ec_logdetrend_v2.cpp.meta.md` (`tipo_documento: evidencia.saida_bruta`, `alvo`) e `.meta.log.md`, no molde de `m2_ec_fast_v2.cpp.meta.md` (T-257). Declare no sidecar: fontes verbatim e seus `sha256` (T-235 `82eb6a18...`, T-239 `5642275f...`, T-246 `e9426b30...`, original recuperado `bcedb551...`), faixa validada (primo a primo ate 4e5; agregado a 1e8) e as ressalvas da secao 7.
3. Opcional, na pasta `research/evidencias/m2-ec-logdetrend-v2-medicao/`: `gera-logd-v2.js` (`18d6be67...`) e `teste-logd-v2.cpp` (`c5e0a251...`); `teste-logd-v2.cpp` faz `#include "m2_ec_logdetrend_v2.cpp"` e compila com `-I research/evidencias`.
4. Regeneracao (a partir da raiz): `g++ -O2 -std=c++17 -I research/evidencias -o teste research/evidencias/m2-ec-logdetrend-v2-medicao/teste-logd-v2.cpp && ./teste 400000` e `g++ -O3 -march=native -ffp-contract=off -std=c++17 -DMAXP_VAL=100000000LL -o s8 research/evidencias/m2_ec_logdetrend_v2.cpp -lm && ./s8`.

## 9. Transferencia

A estrutura abstrata deste resultado (trocar uma funcao inteira por um sucessor ja validado e medir equivalencia por um oraculo independente mais um agregado de referencia) se aplica a outra frente? **sim.** Frentes candidatas: os outros produtores com `compute_ap` propria (`m2_ec_psiE`, `m2_ec_detrended`), que T-239 §6 nao classificou. Custo real de testar: um gerador analogo + 45 s de harness a 4e5 + um 1e8 (de 330 a 640 s conforme a carga). Risco de falsa analogia: esses programas podem ter `main` ou estatistica diferentes, entao o diff da secao 2 teria de ser refeito; a igualdade de `a_p` nao implica igualdade das estatisticas de saida.
