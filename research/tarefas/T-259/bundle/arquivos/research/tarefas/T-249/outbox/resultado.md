---
id: RES-T-249
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-13
atualizado_em: 2026-10-14
tarefa_id: T-249
gerado_por: agente-cientifico
---

# RES-T-249 — ablacao: a guarda corrigida sozinha leva mu para dentro do nulo a 10^7 e 10^8; cornacchia_v2 sozinho nao; o criterio de morte NAO dispara

## 0. Estado e rigor

- **Estado de execucao: `passou`** (controles ok, 40 replicas, ambas as escalas). Rigor R2. `passou` nao prova a hipotese; ela **sobrevive** ao teste ("a guarda -c[0] sozinha explica o mu publicado" = explica o `Drift mu` de `m2_ec_fast` nas duas escalas medidas, nao o mu a 10^9, que nao foi medido).
- Pre-registro: `tabelas/preregistro.txt`, sha256 (LF) = `e159fa102e1dd9a8c25eec5091d0f508234cbe4bc42ffb3a98ae455986f12b43` (comando: `tr -d '\r' < preregistro.txt | sha256sum`; calculado ANTES da primeira compilacao e corrida; reconferido apos 10^7, igual; ver tambem `tabelas/preregistro.sha256.txt`). Observacao: o pre-registro recebeu anotacoes `[relato]/[juizo]` por sed ANTES de o hash ser calculado; nenhuma mudanca depois.
- Criterio de morte (front matter de tarefa.md; leitura registrada no pre-registro): a 10^7 ou 10^8, (a) mu(so guarda) > p95 do nulo, ou (b) mu(so cornacchia_v2) <= p95. Resultado (`tabelas/stats.txt`, ultima linha): (a) falso e (b) falso nas duas escalas. **Nao dispara.**
- Predicoes pre-registradas: todas confirmadas (guarda e guardacorn <= p95; corn > p95 na faixa 0,10-0,13; v2 reproduz T-245).
- Montagem (etapa 0): os 3 .cpp (m2_ec_fast legado; cornacchia-sucessor T-235 concluida; compute-ap-sucessor T-239 `origem_estado=falhou`) declarados em `manifesto-montagem.md` ANTES do primeiro build; `find bundle -name '*.cpp'` -> 3 arquivos; `unresolvedReferences: []` na saida do build; totalBytes 609517 < 1000000 (`bundle/prova-contexto.md` l.83). Duas linhas de hash exigiram `refresh` (CRLF vs LF nos .txt de T-239; hashes batem com os do manifesto de T-245).

## 1. Metodo

Motor: g++ 15.2.0 (MinGW-W64 ucrt, Windows; `g++ --version`), `-O3 -march=native -ffp-contract=off -std=c++17 -DMAXP_VAL=<10^k>LL`. Copias geradas por `codigo/gera-copias.js` (substituicao textual de contagem exata; sha256 LF no `tabelas/gera-copias.log`; diffs em `tabelas/diff_orig_*.txt`: guarda = 2 linhas +/-, corn = 92, guardacorn = 94, v2 = 170). Variantes de `compute_ap_fast` de `m2_ec_fast.cpp`: **orig**; **guarda** (`c[i]==c[0]||c[i]==-c[0]` -> `c[i]==c[0]`); **corn** (`cornacchia` -> `cornacchia_v2`); **guardacorn** (as duas); **v2** (T-239: guarda + cornacchia_v2 + desambiguacao multiponto). Nulo: driver `codigo/nulo-main.inc` verbatim de T-245 (sha256 `348f5179...a306`), 40 replicas (seeds 1..40), |a_p| de v2 preservado, p95 tipo 7. Estatistica: `codigo/stats.js` (sd amostral n-1). Driver `codigo/comp-main.cpp` (fragmento) -> `comp.cpp`: as cinco variantes no mesmo laco. Execucao: `codigo/roda8.sh` (10^8); 10^6 e 10^7 com o mesmo padrao de lancamento em paralelo.

## 2. Ground truth e controles (todos passaram)

- `Total: N primes` em cada corrida (`tabelas/out_var_*_{6,7,8}.txt`): 78498 (10^6), 664579 (10^7), 5761455 (10^8); `GT pi(...)` do comp e do nulo identicos.
- Controle a 10^6 (`out_var_orig_6.txt`, `out_var_v2_6.txt`): mu(orig)=0,12853071; mu(v2)=0,00241328, iguais aos valores de T-239 [relato: T-245 resultado.md §3, medicao-ap-30000.txt linha EFEITO].
- Verificacao cruzada: o `mu` de cada variante no comp (`out_comp_{7,8}.txt`, linhas `VAR`) iguala em 8 casas o `Drift mu` do programa independente (compilacoes diferentes): conferido linha a linha, 10 de 10 (5 variantes x 2 escalas).
- Controle do nulo: SEED 0 (sinais reais de v2) = mu(v2) do programa v2: 10^7 -0,00074189 e 10^8 0,00013127 (`out_nulo_{7,8}.txt`). O nulo reproduz T-245 exatamente: media 0,00112029, sd 0,0010032, p95 0,00227564 (10^7) e 0,000247909 / 0,00036541 / 0,000834463 (10^8) (`stats.txt`).
- Hasse: 0 violacoes em todas as variantes (coluna `hasse_violacoes`, comp 6/7/8).
- Oraculo de forca bruta O(p) nos 40 primeiros primos <= 2e6 em que alguma variante diverge de v2 (`ORC` em `out_comp_*.txt`, as mesmas 40 linhas nas tres escalas): certos orig=4, guarda=39, corn=6, guardacorn=39, v2=38 de 40. Os dois que v2 erra sao **abstencoes** (v2=0) em p=13 (oraculo 7) e p=181 (oraculo -26); neste p=181 guarda/orig/corn devolvem +26 (sinal errado). Ressalva: 40 primos pequenos; nao valida a escala, so mostra quem esta certo onde divergem.

## 3. Resultados (fonte: `tabelas/stats.txt`, `out_var_*`, `out_comp_*`)

mu = `Drift mu` = S2/pi(X) (diferenca absoluta por primo). z = (mu - media do nulo)/sd do nulo (calculo de `stats.js`).

| X | variante | mu | z | acima do p95 do nulo |
|---|---|---|---|---|
| 10^7 | orig | 0,12569862 | 124,18 | sim |
| 10^7 | so guarda | -0,00072766 | -1,84 | nao |
| 10^7 | so cornacchia_v2 | 0,11572808 | 114,24 | sim |
| 10^7 | guarda+cornacchia_v2 | -0,00072766 | -1,84 | nao |
| 10^7 | v2 completo | -0,00074189 | -1,86 | nao |
| 10^8 | orig | 0,12655748 | 345,66 | sim |
| 10^8 | so guarda | 0,00013291 | -0,31 | nao |
| 10^8 | so cornacchia_v2 | 0,11669095 | 318,66 | sim |
| 10^8 | guarda+cornacchia_v2 | 0,00013291 | -0,31 | nao |
| 10^8 | v2 completo | 0,00013127 | -0,32 | nao |

Nulo (40 replicas): 10^7 media 0,00112029, sd 0,0010032, min -0,000482910, max 0,00329418, p95 0,00227564; 10^8 media 0,000247909, sd 0,00036541, min -0,000689930, max 0,00110128, p95 0,000834463.

Decomposicao pre-registrada (componente = mu(orig)-mu(k); fracao = componente/(mu(orig)-mu(v2)); `stats.txt`):

| X | mu(orig)-mu(v2) | so guarda | fracao | so corn | fracao | residuo de interacao |
|---|---|---|---|---|---|---|
| 10^7 | 0,12644051 | 0,12642628 | 0,999887 | 0,00997054 | 0,078856 | -0,00995631 |
| 10^8 | 0,12642621 | 0,12642457 | 0,999987 | 0,00986653 | 0,078042 | -0,00986489 |

Leitura: a guarda corrigida sozinha reproduz 99,99 % da queda original->v2 (a diferenca absoluta |mu(guarda)-mu(v2)| e 1,423e-5 a 10^7 = 0,0142 sd do nulo (sd 1,0032e-3) e 1,640e-6 a 10^8 = 0,0045 sd (sd 3,6541e-4); comando: `node -e` com mu de `stats.txt`: abs(-0.00072766-(-0.00074189))=1.4230e-5, abs(0.00013291-0.00013127)=1.6400e-6, divididos pelos sd do nulo -> 0.0142 e 0.0045); cornacchia_v2 sozinho remove ~0,0099 (~8 %) e deixa mu 100+ sd acima do nulo. A soma guarda+corn excede o total porque os efeitos nao sao aditivos (o residuo -0,00996 e o mesmo tamanho do componente corn (comparacao de numeros da tabela): [juizo/leitura, nao medido por comando: a explicacao seria que, com a guarda corrigida, cornacchia_v2 so muda a_p onde a guarda original descartava o candidato certo; os dados que existem sao so mu e a divergencia contra v2]). guardacorn = guarda em mu (mesmo mu em 8 casas), logo cornacchia_v2 nao acrescenta nada ao mu quando a guarda ja esta corrigida; a desambiguacao multiponto tambem nao (|v2 - guarda| = 1,423e-5 a 10^7 e 1,640e-6 a 10^8, valores acima).

Divergencia de a_p contra v2 (comp, colunas `diverge_de_v2 / errado_nao_nulo / sinal_trocado`; `zeros_p1mod3`): 10^8: orig 486650/6/3 (zeros 486645), guarda 6/6/3 (zeros 1), corn 480202/7/3 (zeros 480196), v2 0 (zeros 3). Ou seja, a guarda original zera ~486 mil a_p (8,4 % dos primos, 16,9 % dos primos p=1 mod 3: contagens divididas por 5761455 e 2880517, calculo a mao) onde v2 acerta; v2 e guarda divergem em apenas 6 primos ate 10^8.

Escopo da conclusao: vale a 10^7 e 10^8, **nao** a 10^9 (nao medido). "Dentro do nulo" significa aqui guarda ~ v2 contra um nulo **condicionado em v2** (|a_p| de v2 preservado, sinais sorteados): afirma que a guarda sozinha produz um mu estatisticamente indistinguivel do de v2 e do nulo, nao que a_p da guarda seja exato.

## 4. Anomalias e ressalvas (nao limpadas)

- Os 6 primos em que guarda difere de v2 sao todos "errado nao nulo", 3 com sinal trocado (a_p=-v2): v2 e a unica variante que se abstem (0) em casos ambiguos; guarda chuta. Isto nao muda mu (efeito ~1e-6) mas mostra que a guarda corrigida **nao** e a_p exato; v2 tambem nao e (3 zeros em p=1 mod 3: p=7, 13, 181 pela lista do comp/nulo).
- O banner dos programas imprime "10^9" porque so o literal de MAX_P foi trocado por macro; o `Total` impresso e o ground truth correto.
- O alcance do oraculo e 40 primos <= 2e6; a atribuicao em escala vem de mu (soma sobre 5,7 milhoes de primos) e da divergencia contra v2, nao do oraculo.
- Apenas um modelo nulo (sinais independentes); p95 de 40 replicas (piso p97,5); apenas `m2_ec_fast` (logdetrend nao entra); sem medida a 10^9.
- Nao se promove claim nem se retrata C-012/C-013 (escopo da tarefa).

## 5. Tempo e carga (OP-440; informativo, nao e criterio)

Corrida a 10^8: 7 processos monothread simultaneos (5 variantes + nulo + comp) numa maquina de 12 nucleos; antes: `%CPU`=34 e memoria livre 11706308 KB (`tabelas/carga_8_antes.txt`). Parede (`Tempo total` impresso): orig 254,5 s; guarda 293,5 s; corn 268,3 s; guardacorn 284,7 s; v2 434,2 s; nulo 442,9 s; comp 1171,5 s (`out_var_*_8.txt`, `out_nulo_8.txt`, `out_comp_8.txt`). Soma das paredes = 3149,6 s sobre ~1171,5 s de relogio total: ~2,7 nucleos efetivos de 7 pedidos [inferencia: CPU somada nao foi medida; programas monothread]. 10^7: carga 39 %, 10^6: 59 % (`carga_7_antes.txt`, `carga_6_antes.txt`); parede do comp a 10^7 124,5 s e do nulo 48,3 s. Os tempos absolutos nao sao denominador de custo para outra tarefa sem repetir esta declaracao de carga.

## 6. Transferencia

A estrutura abstrata ("remover uma de varias mudancas simultaneas e medir cada uma contra um nulo, com decomposicao nao aditiva declarada") **se aplica sim** a outras correcoes multi-componente do projeto, p.ex. qualquer sucessor que muda mais de uma coisa por vez (compute_ap em outros programas `m2_ec_*` com a mesma guarda, T-239 §6). Custo: um template textual + nulo ja pronto, minutos a 10^7. Risco de falsa analogia: o nulo aqui depende de |a_p| de um sucessor ainda sem prova de exatidao em escala.

## 7. Reproducao

`node codigo/gera-copias.js bundle/arquivos codigo <tmp>`; compilar com as flags da §1; rodar `var_*_S.exe`, `nulo_S.exe 40`, `comp_S.exe`; `node codigo/stats.js <tmp>`. Binarios e copias em `%TEMP%/t249` (fora do repositorio).
