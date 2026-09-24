---
id: RES-T-184
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-184
ator: agente-2
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
criado_em: 2026-09-23
atualizado_em: 2026-09-23
---

# RES-T-184 — para os 15 claims `C-prosa` de RES-T-129, existe no inventario de `4dcad5c4` um programa que imprime a grandeza da celula?

## 1. Pre-registro (escrito antes do primeiro veredito)

Escrito depois de congelar o bundle e de conferir o digest do instrumento, e antes de ler as secoes
`Candidatos por claim` e `Linhas por blob` do indice para decidir qualquer claim. O que eu ja tinha
visto na montagem esta declarado na §3.

**Hipotese (a leitura alternativa de `RES-T-129` §7, adotada so como hipotese a testar):** se os 15
`C-prosa` sao, na maioria, saida de programa que existiu e so nao foi nomeado na celula, entao o
indice mostra, para a maioria deles, uma linha de saida que imprime a grandeza da celula.

**Predicao:** `localizado` >= 8 de 15.

**Criterio de sucesso / de morte:** o `criterio_de_morte` da tarefa, lido na §1.4. A predicao acima
e da hipotese, nao da tarefa: os dois desfechos dela sao resultado.

**Rigor pretendido:** R1 — uma leitura, um indice mecanico, um leitor.

### 1.1 A grandeza de cada claim (Instrucoes §3.1)

A grandeza e o numero, a contagem ou a forma que a **celula** afirma como evidencia. Quando a celula
nao afirma grandeza que um programa imprima, a grandeza e a afirmacao computacional central do
**enunciado**. Quando nem o enunciado afirma grandeza impressa — o claim e sobre o proprio codigo
(arquitetura, contagem de linhas de fonte, quantidade de scripts) —, o claim vai para a categoria
`sem-grandeza`, publicada a parte. Decidido por claim na §4, antes do veredito.

### 1.2 O que conta como `localizado` (Instrucoes §3.2)

| caso | veredito |
|---|---|
| uma linha de saida (`S` ou `HS`) congelada de um blob candidato imprime a grandeza: o rotulo ou o formato da linha nomeia a grandeza, e as linhas do mesmo blob amarram o programa ao objeto do claim (mesma curva, discriminante, grafo ou estatistica) | `localizado` |
| idem, mas o programa roda em escala ou dominio diferente do afirmado (parametro) | `localizado`, marcado `escala` |
| dois ou mais blobs diferentes satisfazem a linha 1 | `localizado`, todos listados |
| ha candidato cujas linhas sao consistentes com o claim, mas nenhuma linha congelada mostra a grandeza sendo impressa (faixa 2 sem linha de saida; saida que imprime variavel generica sem rotulo; print em funcao auxiliar) | `indecidivel` |
| alguma pista (documento de `4dcad5c4` ou `research/`) nomeia um programa para o claim e esse programa nao tem linha de saida congelada que decida | `indecidivel` |
| nenhum candidato; ou todos os candidatos de faixa 1 imprimem, visivelmente, outras grandezas, e nenhuma pista nomeia outro programa | `nao localizado` |
| a grandeza e `sem-grandeza` (§1.1) | `sem-grandeza` |

Nome de arquivo, pasta ou comentario **sozinhos** nunca localizam: exige-se a linha de saida.

### 1.3 Copias (Instrucoes §3.3)

Mesmo blob em varios caminhos e um programa. Blobs diferentes sao programas diferentes, mesmo com
nome parecido; se mais de um localiza, listo todos e conto o claim uma vez.

### 1.4 O criterio de morte, ao pe da letra (Instrucoes §3.4)

O ramo 2 de `T-129` dispara em `B >= 35` (`RES-T-129` §1.5). Leio "o total cruzar 35" como **atingir
o limiar do ramo 2**: `28 + L >= 35`, isto e, `L >= 7`. Publico tambem a leitura estrita (`> 35`,
`L >= 8`). `indecidivel` e `sem-grandeza` nao entram em `L`; publico o teto `L + indecidivel` para o
leitor ver se a conclusao muda.

### 1.5 Procedimento

1. aplicar a regra ao controle `C-011` (Instrucoes §4) antes dos 15;
2. para cada claim: fixar a grandeza (§1.1); ler as pistas (documento e camada); ler a tabela de
   candidatos; ler as linhas de todo blob de faixa 1 e as de faixa 2 que alguma pista nomeie; decidir;
3. para cada `nao localizado`: tentar refutar relendo as pistas;
4. contar e aplicar o criterio.

Controles da §4 do papel (shuffle, jitter, binning, seeds, variacao de constante) nao se aplicam:
esta tarefa le fontes; nao mede dependencia, nao usa dado aleatorio, nao ajusta constante.

---

## 2. Resumo e estado de execucao

**Estado de execucao: `passou`. Rigor alcancado: R1.** `passou` quer dizer so que a leitura foi feita
sob o pre-registro, que cada veredito `localizado` cita a linha do fonte e que o criterio de morte foi
aplicado na §7. Nao promove, nao retrata e nao reclassifica claim nenhum.

**Hipotese da §1: nao sustentada na leitura estrita, e inconclusiva no teto.** A predicao era
`localizado >= 8`; medi **6**. Mas 7 dos 15 ficaram `indecidivel` pelo bundle, e o teto
(`localizado + indecidivel`) e 13. Os indecidiveis decidem a hipotese, e o bundle nao os decide.

| veredito | n (de 15) | claims |
|---|--:|---|
| **localizado** | **6** | C-002, C-003, C-010, C-014, C-051, C-076 |
| indecidivel pelo bundle | 7 | C-016, C-018, C-021, C-045, C-063, C-107, C-110 |
| nao localizado | 1 | C-050 |
| sem-grandeza | 1 | C-066 |
| **total** | **15** | |

Dos 6 `localizado`, 4 levam a marca `escala`: o programa imprime a grandeza, mas as linhas congeladas
nao mostram que rodou na escala ou no dominio da celula (C-002, C-003, C-014, C-076).

**Criterio de morte (§7): nao dispara.** `28 + 6 = 34`, abaixo de 35 nas duas leituras de "cruzar". O
ramo 2 de `T-129` **nao** passa a disparar com a contagem estrita. Ele passaria a disparar com **1**
localizado a mais (`L >= 7`), e o teto `28 + 13 = 41` o faz disparar. Quem decide isso sao **8**
casos, nao 7 (errata 4, §3): os 7 indecidiveis, que dependem de fonte (`T-195`), e `C-066`, que
depende so de leitura da regra. `C-066` esta em `sem-grandeza` pela §1.1, mas o artefato dele esta no
inventario — `v58_kangaroo_glv.cu`, o mesmo que `T-129` contou em `B` para `C-065`. Quem ler a
pergunta da tarefa ("reexecucao de programa existente ou reimplementacao a partir de prosa") como
"o artefato existe" conta `C-066` em `L`, e entao `28 + 7 = 35`: **sob essa leitura o ramo 2 de
`T-129` passa a disparar.**

## 3. Digest do pre-registro, e o que eu ja tinha visto

O pre-registro da §1 sao os primeiros **4.269 bytes** deste arquivo, normalizados para LF. O `sha256`
foi calculado as `2026-09-23T19:01:21Z`, antes do primeiro veredito:
`95c8bf80957644c183fee6f6caedcf1a266c0293ea2c0de12f0da9d91a907b4b`. Para conferir:

```bash
tr -d '\r' < research/tarefas/T-184/outbox/resultado.md | head -c 4269 | sha256sum
```

**O pre-registro nao foi escrito as cegas.** A montagem (etapa 0) foi minha, e para escolher termos e
orcamento eu rodei buscas exploratorias sobre `4dcad5c4` antes de congelar. Antes da §1 eu ja tinha
visto:

- as contagens de blobs por termo (as mesmas da secao `Termos por claim` do indice);
- que `np_cm_transition.cpp` imprime `K_crit`. Conferi isso para garantir que o controle da §4 era
  factivel, com `git show 4dcad5c4:.../np_cm_transition.cpp | grep -n -i crit`;
- as pistas de documento de `C-010` e `C-021` que nomeiam `conjectura_ressonador.js`,
  `topological_wheel.cpp` e `curvature_capstone.cpp`.

Eu **nao** tinha lido as linhas de saida de nenhum candidato alem de `np_cm_transition.cpp`.

**Erratas de 2026-09-23, fora da faixa congelada** (os bytes da §1 nao foram reescritos). As duas
primeiras sao casos que a §1.2 nao previa, e decidi depois do pre-registro; a terceira e remissao:

1. **Execucao parcial de um claim composto.** `C-045` afirma 6 equivalencias, e o bundle mostra
   impressores para 2 delas. Pus o caso em `indecidivel`, e nao em `localizado`. A unidade e o claim, e
   as outras 4 nao estao identificadas. Quem ler de outro jeito move 1 caso e muda o total para 35.
   **Esse caso sozinho decide o ramo 2** (§7).
2. **Candidato so de faixa 2, cujas linhas com hit nao tocam o objeto do claim.** `C-050` tem 37
   candidatos, todos com um unico termo generico (`poisson` ou `bacia|basin`). Nenhuma linha com hit
   liga um deles a "bacias compostas" nem a `S₂`. A §1.2 nao dizia se isso e `nao localizado` ou
   `indecidivel`. Escolhi `nao localizado`, com a ressalva escrita na linha dele.
3. **Remissao errada.** A §1.1 diz *"Decidido por claim na §4"*. A grandeza de cada claim esta na
   coluna `grandeza` da tabela da **§5**; a §4 e o controle.

**Erratas da reentrega de 2026-09-23**, depois da devolucao formal de `agente-4` (evento `000010`)
e do parecer `RC-T-184` de `agente-1`. Tambem fora da faixa congelada; nenhum veredito muda e a
contagem estrita segue 34:

4. **O conjunto que decide o ramo 2 omitia `C-066`** (`RC-T-184` achado 1, `maior`). A versao
   entregue dizia, na §2 e na §7, que so os 7 indecidiveis decidem o ramo 2. Sao 8: `C-066`, posto em
   `sem-grandeza`, tem artefato no inventario (`v58_kangaroo_glv.cu`), o mesmo que `RES-T-129` contou em
   `B` para `C-065` (L224 do resultado de `T-129` congelado; `REGISTRY` congelado L187–L188, conferidos
   com `grep -n "^| C-065 \|^| C-066 "`). Contado como programa existente, `28 + 7 = 35` e o ramo 2
   dispara. `T-195` nao o decide, porque nao e questao de fonte. A §2 e a §7 foram corrigidas.
5. **Anomalia 1 resolvida contra a entrega** (`RC-T-184` achado 2). O blob tem 788 linhas, nao 789
   (`git cat-file -p 3d1a218e5fe0 | wc -l` -> 788, rodado na reentrega). Este comando le o blob pelo
   git, fora do bundle; foi rodado so para reproduzir a evidencia da devolucao, como o papel manda ao
   receber devolucao formal, e era o comando que a propria §8 ja nomeava como o que decide. A §8 e a
   linha de `C-066` na §5 foram corrigidas.
6. **`C-002`: rotulo e linha de suporte** (`RC-T-184` achado 3). "OFF_k = 0 para todo k=2..9" e o
   **enunciado**, nao a celula (`REGISTRY` congelado L90, `grep -n "^| C-002 "`), e a L62 imprime uma
   probabilidade estimada, nao `OFF_k`. O veredito `localizado` (`escala`) fica pela L187. A linha de
   `C-002` na §5 foi corrigida.

## 4. Controle positivo — `C-011`, antes dos 15

`C-011` no `REGISTRY` (linha 99): *"K_crit(R)=4, K_crit(N)=3, Δ=1 universal"*, com
`np_cm_transition.cpp` e 46 primos. No indice, o blob `32f7ce0551a4`
(`legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp`, com copia de mesmo
blob em `legacy/labs/curvas_elipticas_schoof/codigo/`) tem:

```
  338 S          printf("║  K_crit ressonante:     %d                                      ║\n",k_crit_res);
  339 S          printf("║  K_crit não-ressonante: %d                                      ║\n",k_crit_non);
  101 S      printf("║  y² = x³ + 7  |  Disc = -3  |  p ≤ %dM                       ║\n", (int)(MAX_P/1000000));
```

**Veredito do controle: `localizado`.** As duas grandezas do enunciado sao impressas com rotulo, e a
L101 amarra o programa a curva. A regra nao mudou depois do controle.

## 5. Tabela por claim

As linhas `blob:Lnn` sao do indice congelado (`fontes/indice-candidatos.txt`, secao `Linhas por
blob`), verbatim e encurtadas so onde marcado com `[...]`. O `blob` e o prefixo de 12 caracteres que o
indice usa.

| claim | grandeza (§1.1) | veredito | programa e linha que decide |
|---|---|---|---|
| C-002 | enunciado (a celula, "Programas CRT decorrelação", nao afirma grandeza; errata 6): "OFF_k = 0 para todo k=2..9" | **localizado** (`escala`) | `quarto_momento_decomp.cpp` (`9e95d255b88f`) L99 cabecalho `\| k \| ... \| Diag \| Off-diag \| Ratio \| Gap%% \|` e L187 `printf("\| %d \| ... %10lld \| %6.4f \| %+6.2f \|\n",` com `k, Pk, phi_q, N, actual_pi, diag, off_diag, ratio, gap_pct` (L188), para `k=3..7` (L65). O veredito se apoia na L187. A L62 imprime uma **probabilidade** estimada para `k=9` (`"Prob off-diagonal para k=9: %.2e"`), e nao a contagem `OFF_k`: nao reforca o veredito (errata 6). Tambem `quarto_momento.cpp` (`fa9366a58f5a`) L96: `"  k=%d: %d pares testados, %d correlacionados (%.4f%%)\n"`. `escala`: nenhuma linha mostra `k=2`, `8` ou `9` rodados |
| C-003 | celula: "R_k=1.9958 (gap 0.4% em k=8)"; enunciado: `C_k ~ k·log(k)` | **localizado** (`escala`) | `R_k` e `gap`: `quarto_momento_decomp.cpp` (`9e95d255b88f`) L187 (colunas `Ratio`, `Gap%%`), e L343/L345 dizem que o ratio impresso e `R_k`. `C_k`: `ck_k11_v2.cpp` (`90737a03e9ac`) L114 `\| k \| P_k# \| phi(P_k#) \| C_k \| C_k/k \|...` e L238, para `k=2..11` (L86). `escala`: `k=8` nao aparece nas linhas do impressor de `R_k` |
| C-010 | enunciado: "excesso 1.80" para `(-D/q)=+1`; celula: "664K primos, 0 falhas" | **localizado** | `conjectura_ressonador.js` (`9b92cda278fc`) L95 `"q\t(d/q)\tExcesso\t\tPrevisão\tObservado\tMatch?"`, L121 (excesso por `q` e match), L130 `RESULTADO GLOBAL: ${totalMatchs}/${totalTestes} matches` e L176 (`<Exc> split`, `ratio`). A pista `LOG-CURADORIA.md:485` nomeia este script como o da manchete de `C-010`. Tambem `np_cm_transition.cpp` (`32f7ce0551a4`) L109 `"  Primos até %dM: %d\n"` (a escala "664K") e a Fase 2 (L130–L163) |
| C-014 | celula: "15.390/15.390, 3 curvas, p≤50K" | **localizado** (`escala`) | `primos_curva_eliptica/schoof.js` (`1acadadfdaa4`) L423 `` console.log(`${name}: ${ok}/${ok+fail} ✓ ${fail > 0 ? `(${fail} falhas)` : ''}`) ``, por curva, comparando com `ap_real` (L414–L416). A versao do lab (`52cd1def8f0f`) L452 e a mesma linha. A pista `N-001...md:59` liga `codigo/schoof.js` a `C-014`. `escala`: as linhas nao mostram quantas curvas nem o `p` maximo. Ressalva: a pista `F-02_curvas_elipticas.md:22` fala de "C++ nativo __int128"; esse motor C++ nao foi identificado, e se ele for o da celula, o `.js` e outro programa que imprime a mesma forma |
| C-016 | celula: "14.351/14.351 testes, 0 falhas, 700× speedup" | **indecidivel** | `funcao_L_v2.cpp` (`d7b0e438bb86`) L342 imprime o enunciado literal, `"║  Motor CM: Cornacchia Euclidiano + Legendre mod 3 ║"`. Ha L333 (`Split=%d Inert=%d Bad=%d (%.1f ms, %.4f ms/primo)`, em stderr) e L347 (tempo), mas nenhuma linha congelada imprime testes contra referencia nem speedup. `verificacao_eisenstein.js` (`3f369791bfcb`) L302 imprime `Acertos: ${acertos}/...` contra forca bruta, mas o metodo das linhas e "caráter cúbico" (L14), nao Legendre mod 3. `cm_engine.cpp` (`98ff0dbe2994`, "motor CM") esta so na faixa 2, sem linha de saida. O unico hit de `14351` e dado em `race_data.js` (`79e93f3dd70d`), nao impressor |
| C-018 | celula: "664K primos, match 3 casas decimais" com arco-seno | **indecidivel** | `funcao_L_v2.cpp` (`d7b0e438bb86`) L417 `"═══ DISTRIBUIÇÃO DE a_p/(2√p) — SATO-TATE ═══"` e L440 imprimem a densidade empirica por bin da curva CM `d=-3`. Mas a coluna de referencia e `Ideal(unif)` (L433), e L418 diz `"(CM: deve ser UNIFORME, não semicircular)"`. Nenhuma linha congelada compara com `1/(π√(1-x²))`. `sato_tate.js` (`3003f8a54551`) esta so na faixa 2, sem linha de saida. Ver §8, anomalia 2 |
| C-021 | enunciado: curvatura `k(k-1)/((k-2)(k-3))`; celula: "4 pilares... 8 Paley Ramanujan" | **indecidivel** | `curvature_capstone.cpp` (`082fb55fcf36`), que a pista `LOG_DE_PESQUISA.md:120` diz ter sido criado para `C-021`: L67 `" Hipotese: curv_med ~= k(k-1)/((k-2)(k-3))"` e L107 `cout<<"k="<<k<<" \| Total="<<total<<" \| amostras="<<n_valid` `[...]`. A continuacao da L107, que imprimiria o valor medido, nao e linha de saida e nao esta no bundle. `ihara_zeta_pnt.cpp` (`2576cd5e32e5`) imprime o PNT topologico por Paley (L202, L217), mas "Paley sao Ramanujan" (L273) e texto fixo, nao contagem |
| C-045 | enunciado: "6 equivalencias RH validadas sem violacoes" | **indecidivel** (parcial; errata 1) | Duas das seis tem impressor nas linhas com hit. Nicolas: `validacao_forte_rh.cpp` (`a824063f9642`) L134 `"  >> NICOLAS SATISFEITO para TODOS os %d primos ate 10^7 <<"`. Robin: `validador_massivo.cpp` (`16b395d10d35`) L399 `"  Robin (equiv. RH): sigma(n)/(n*e^g*lnln(n)) < 1 para n > 5040"`. Os dois sao faixa 2, entao so as linhas `HS` aparecem. A pista `README.md:135/138` associa Robin `10^8` e Li a `C-045`. As outras 4 nao estao identificadas no bundle |
| C-050 | enunciado: "Bacias compostas seguem Poisson × S₂"; celula: "Artigo 799 linhas" | **nao localizado** (errata 2) | 37 candidatos, todos na faixa 2 com um termo generico, e nenhuma linha com hit liga um deles a bacias compostas ou a `S₂`. `teste_number_variance.cpp` (`3229ae1eba32`), cujas linhas estao inteiras por `C-051`, imprime `Σ²` contra Poisson/GOE/GUE para gaps (L92), e nao `Poisson × S₂`. Refutacao pelas pistas: as 10 de documento apontam o artigo `Bacias Compostas Induzidas por CRT.md`, e nenhuma nomeia programa. Vale para estes termos e esta arvore |
| C-051 | enunciado: "Σ²(L) linear (nao log) → nao-GUE" | **localizado** | `teste_number_variance.cpp` (`3229ae1eba32`) L92 `"  L \| W (inteiros) \| Σ²_obs \| Σ²_Poisson \| Σ²_GOE \| Σ²_GUE \| Σ²/Σ²_GUE \| Regime\n"` e L139 (a linha por `L`), sobre gaps de primos em `[10⁸, 5×10⁸]` (L81). L347 declara a hipotese GUE que a saida testa |
| C-063 | enunciado: "10 barreiras... (25 exp)"; celula: "15 scripts Python, 3+ curvas por barreira" | **indecidivel** | Candidatos de faixa 1 em `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/orbit_structure/exp{6,9,11b,13,17}*.py`, que acertam `secp256k1` e `barreira`. Ex.: `exp13_padic.py` (`76c941c254f2`) L305 `"[3] SECP256K1: LEVANTAMENTO (NAO-ANOMALO)"`, L319, e L432 `BARREIRAS CONFIRMADAS:` (linha com hit dentro de bloco impresso, sem o `print` visivel). Nenhuma linha imprime a contagem de barreiras nem a de curvas |
| C-066 | celula: "789 linhas CUDA, 5 bugs criticos V30→V58"; enunciado: arquitetura | **sem-grandeza** | O claim e sobre o proprio codigo (§1.1). O artefato esta no inventario: `v58_kangaroo_glv.cu` (`3d1a218e5fe0`, 3 caminhos, 32.749 B). O cabecalho do blob no indice diz 789 linhas, que e o comprimento de `split("\n")` no gerador; o blob tem **788** (`git cat-file -p 3d1a218e5fe0 \| wc -l`; errata 5). E o mesmo artefato que `T-129` contou em `B` para `C-065`, e por isso este caso tambem decide o ramo 2 sob outra leitura (errata 4, §7). Ver §8, anomalia 1 |
| C-076 | celula: "95 primos (p≤1201), verificado exato vs BK para 49 primos (p≤569)" | **localizado** (`escala`) | `omega_task1_bk500.js` (`3df858b3bd75`) L157 `"═══ TASK 1: BK EXACT vs BACKTRACK (p ≤ 500) ═══"`, L185 (BK_ω, BT_ω, match por `p`), L188 `` `  Verified: ${verified}/${primes.length} = ...%` ``, e L191/L214 (`B = ⌈log₂ p⌉`, o budget do enunciado). Tambem `omega_algorithm_test.js` (`46eab19b54db`) L172 e `omega_empirical_fast.js` (`fefcc21cc842`) L142. `escala`: `p ≤ 500` nas linhas, contra `p≤569` e `p≤1201` da celula |
| C-107 | celula: "455M primos em 389s (~60×)" | **indecidivel** | `fatoracao_hecke_eisenstein.py` (`5cabef21ac96`) calcula `a_p` pelo residuo sextico em `Z[ω]` (L54, L129) e imprime a comparacao (L151 `"[OK] Todos os {tested_primes} a_p ..."`), que e o metodo do enunciado. Mas e Python, e nenhuma linha imprime contagem de primos por tempo. A engine de escala nao foi identificada |
| C-110 | celula: "k=5: 1546 vs 64.8; k=6: 30300 vs 115.6; k=7: 722013 vs 185.5" | **indecidivel** | `btt_cun_investigation.py` (`0ce3badef80d`) L141 `V_hat={v_hat:.4f}, k*ln(k)={cun_bound:.4f} -> CUN=...` e L210/L213 (tabela). `btt_r3_validation.py` (`c0a1c0e04ccd`) L296, L404/L408. Os dois imprimem `V̂` contra `k·ln k` (CUN), e nao contra a cota da CUN Forte. A pista diz "red team do proprio autor (P-014 §3)", sem nomear programa. Os hits de `1546|30300|722013` sao dado (`race_data.js`, `get_modular_eigenvalues.py`). Ver §8, anomalia 3 |

## 6. Contagem, com o denominador

Contagens de claims; denominador 15. Tiradas da tabela da §5, contando a coluna `veredito`.

| veredito | n |
|---|--:|
| localizado | 6 |
| — dos quais com marca `escala` | 4 |
| indecidivel pelo bundle | 7 |
| nao localizado | 1 |
| sem-grandeza | 1 |
| **soma** | **15** |

Os numeros do instrumento, da secao `Totais` e `Universo` do indice congelado:

- 339 blobs candidatos distintos, 99 com faixa 1 em algum claim;
- 1.583 arquivos de codigo varridos (14.398.537 B);
- 1.704 documentos lidos para pistas, e 3 acima do teto, **nao** lidos;
- 3 de 3 controles positivos acertaram, com 59 linhas de saida no controle do extrator.

Nao escrevi programa nesta etapa: a contagem e a da tabela, 15 linhas lidas uma a uma.

## 7. O criterio de morte, ao pe da letra

**Ramo (a) — atribuicao por proximidade.** Cada `localizado` da §5 cita a linha de saida verbatim, com
o blob. A atribuicao por nome ou pasta aparece so como pista, e nenhum veredito se apoia nela. Nos
casos em que so havia nome (`cm_engine.cpp` para `C-016`, `sato_tate.js` para `C-018`, o motor C++
para `C-014`), o veredito nao virou `localizado` por causa dele. **Nao dispara.**

**Ramo (b) — o total contra 35.**

| leitura | condicao | total | ramo 2 de T-129 |
|---|---|--:|---|
| estrita (so `localizado`) | `28 + L >= 35` | `28 + 6 = 34` | **nao dispara** |
| estrita, "cruzar" = `> 35` | `28 + L > 35` | 34 | nao dispara |
| teto (`localizado + indecidivel`) | `28 + 13 >= 35` | 41 | **dispararia** |
| `C-066` (`sem-grandeza`) contado como programa existente (errata 4) | `28 + 7 >= 35` | 35 | **dispara** |

**O total nao cruza 35 na contagem estrita, e o criterio nao dispara.** O que esta entrega mede, e
que nenhuma leitura muda, e isto: o ramo 2 de `T-129` fica a **um** claim de disparar. Oito casos o
fazem disparar sozinhos, cada um sob uma leitura diferente (errata 4, §3):

- qualquer um dos 7 indecidiveis que vire `localizado`. A errata 1 (`C-045`) basta. Estes dependem de
  congelar o fonte inteiro dos candidatos, que e o objeto de `T-195`;
- `C-066`, se `sem-grandeza` for lido como "programa existente". O artefato esta no inventario
  (`v58_kangaroo_glv.cu`, blob `3d1a218e5fe0`, §5), e `RES-T-129` o contou em `B` para `C-065`
  (`bundle/arquivos/research/tarefas/T-129/outbox/resultado.md` L224: *"C-065 | B | 3 |
  v58_kangaroo_glv.cu, recuperável"*). Sob essa leitura, `28 + 7 = 35` e **o ramo 2 de `T-129` passa
  a disparar**. `T-195` nao decide este caso: nao falta fonte nenhum, falta decidir se a categoria
  `sem-grandeza` da §1.1 entra na pergunta da tarefa. Isso e leitura de regra, nao medicao.

A contagem desta entrega fica na leitura pre-registrada (§1.1: `sem-grandeza` fora de `L`), e por ela
o total e 34.

## 8. Anomalias — reportadas antes de interpretar (papel §7)

1. **`C-066`: o blob difere por uma linha do numero que a celula afirma** (titulo corrigido pela
   errata 5, §3; o titulo original dizia que o blob tinha o numero da celula, e o comando abaixo
   desmente).
   - Esperado: a celula "789 linhas CUDA" e prosa. Nada obrigava o arquivo a ter esse tamanho.
   - Observado no indice: o cabecalho do blob `3d1a218e5fe0` diz `789 linhas`.
   - O que distingue: o gerador conta `split("\n").length` depois de `CRLF -> LF`, o que da o numero
     de quebras mais 1. Se o arquivo termina em quebra de linha, sao 788 linhas; se nao, 789.
   - **Decidido pelo comando** (rodado em 2026-09-23 na reentrega, reproduzindo `RC-T-184` achado 2):
     `git cat-file -p 3d1a218e5fe0 | wc -l` -> `788`; `git cat-file -p 3d1a218e5fe0 | tail -c 3 | od -c`
     -> `\n } \n`; `git cat-file -s 3d1a218e5fe0` -> `32749`. O arquivo termina em quebra de linha e
     tem **788** linhas. O `789` do indice e o `split("\n").length`, uma unidade acima. A celula nao
     confere com o blob; difere por uma.
   - Nao muda contagem: `C-066` segue `sem-grandeza`. `RC-T-184` registra o mesmo desvio de uma unidade
     em `C-050` ("799 linhas" contra 798) [relato: `RC-T-184` achado 2, nao reconferido aqui] e levanta, como hipotese nao medida, que o contador do legado
     tambem usava `split("\n").length`.
2. **O programa que carrega o enunciado de `C-016` espera, para Sato-Tate CM, o contrario de
   `C-018`.**
   - `funcao_L_v2.cpp` (`d7b0e438bb86`) imprime o enunciado de `C-016` (L342) e, na mesma saida,
     `"(CM: deve ser UNIFORME, não semicircular)"` (L418), comparando com `Ideal(unif)`.
   - `C-018` afirma arco-seno, "NÃO uniforme", na mesma curva `d=-3`.
   - Por que e estranho: um programa do mesmo motor, na mesma curva, testa uma hipotese oposta a do
     claim irmao.
   - O que distingue: ler a saida (ou o fonte inteiro) e ver se o KS contra uniforme (L453) foi o que
     levou a `C-018` por rejeicao, ou se o impressor de `C-018` e outro programa.
3. **Os comparadores da celula de `C-110` sao `(k ln k)²` sem `/φ(q)`.** Calculado com
   `node -e "for (const k of [5,6,7]) { const b=k*Math.log(k); console.log(k, (b*b).toFixed(2)); }"`,
   a saida e `5 64.76`, `6 115.57`, `7 185.54`: os 64.8, 115.6 e 185.5 da celula arredondados.
   - O enunciado diz `V̂ <= (k ln k)²/φ(q)`, e com `φ(P_5#)=480`, `φ(P_6#)=5760`, `φ(P_7#)=92160` a
     cota seria `0.1349`, `0.0201`, `0.0020` (mesmo comando, com `/phi`).
   - Por que e estranho: ou os valores 1546, 30300 e 722013 estao em outra normalizacao
     (`V̂·φ(q)`?), ou a celula compara grandezas de escalas diferentes.
   - O que distingue: ler P-014 §3, que nao esta no bundle. Nao e objeto desta tarefa; vai como
     proposta.
4. **Os termos numericos da celula acertam dado, nao programa.** `15390`, `14351` e `1546|30300|722013`
   so acertaram arrays de dados (`race_data.js`, 913.843 B, e `get_modular_eigenvalues.py`). O termo
   "especifico" numerico da montagem nao localizou nada. Numero de celula e mau termo de busca em codigo.
5. **`C-010`: o programa existe, e o proprio legado marcou o numero como nao verificado.** A pista
   `legacy/labs/curvas_elipticas_schoof/LOG_PESQUISA.md:65` diz *"NÃO citar '664K primos, 0 falhas'
   como suporte de `C-010`"*. `s5_manchete.js` L4–L5 diz que as duas manchetes de `C-010` usam
   quantidades diferentes. `localizado` aqui quer dizer "ha programa que imprime", e nao "o numero
   regenera". `OP-723` ja trata disso.

## 9. Limitacoes

- **R1**: uma leitura, um indice, um leitor. A fronteira entre `localizado` e `indecidivel` e juizo
  meu, com a linha citada para quem quiser mover.
- **O instrumento decide o tamanho da coluna `indecidivel`.** Os 7 indecidiveis tem candidato nomeado,
  mas o bundle nao traz o fonte inteiro nem as linhas de saida da faixa 2. Eles nao sao "nao ha
  programa". Sao "o bundle nao mostra a linha".
- **A faixa e regra de orcamento.** Blob de faixa 2 so aparece pelas linhas com hit, ate 5. Isso deixou
  sem linha de saida `cm_engine.cpp`, `sato_tate.js`, os validadores de Nicolas e Robin e os motores
  C++ de Schoof.
- **"Localizado" nao e "reexecutado" nem "regenera"**: e o que o objetivo pede — existir programa que
  imprime. Para 4 dos 6, a escala da celula nao esta conferida.
- **Os termos sao da montagem, que fui eu.** A pergunta 10 do revisor (as Exclusoes) cabe aqui: a
  lista de termos de `C-045` nao inclui `Li`, `Keiper`, `Weil` nem `de Bruijn`, e a de `C-018` nao
  inclui `1/(pi*sqrt`.
- **Leitura de "cruzar 35"** (§1.4) e minha. As duas leituras dao o mesmo veredito, 34.
- **Duas decisoes depois do pre-registro** (§3, erratas 1 e 2), e uma delas decide o ramo 2.

## 10. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.**

- **A estrutura:** numa populacao de afirmacoes herdadas cuja evidencia e prosa, localizar o programa
  por indice mecanico de linhas separa tres coisas. Uma e programa que imprime a grandeza. Outra e
  programa que existe e cuja saida o indice nao mostra. A terceira e afirmacao sem programa. A segunda
  classe e a maior, e e artefato do instrumento, nao do acervo.
- **Frentes candidatas:** os 6 `C-irrecuperavel` de `RES-T-129` (a §5 dela aponta fonte possivel sob outro nome para
  `C-030` e `C-031`), e as retratacoes que citam numero sem programa.
- **Custo real de testar:** uma rodada por frente. O gerador troca a lista de claims e de termos.
- **Risco de falsa analogia:** alto. O tamanho da coluna do meio depende do teto do bundle e dos
  termos, nao da frente. Comparar frentes por essa coluna mede o instrumento.

## 11. O que eu nao fiz

- nao promovi, nao retratei e nao reclassifiquei claim nenhum;
- nao editei dossie nem celula, e nao escrevi fora de `outbox/`, na etapa 1;
- nao rodei nenhum artefato legado. Os comandos da etapa 1 foram:
  - `tr` + `sha256sum` para o digest;
  - um leitor do indice congelado no meu scratchpad (`ver.js`), que so imprime secoes dele;
  - o `node -e` da anomalia 3;
  - `propor.js` e `tarefas.js transition`;
- nao consultei fonte fora do bundle depois do aceite, com uma excecao declarada. O `git show ... |
  grep crit` da §3 foi na etapa 0, antes do congelamento. A excecao e da reentrega: os tres
  `git cat-file` sobre o blob `3d1a218e5fe0` (errata 5), que reproduzem a evidencia da devolucao e nao
  alteram veredito nenhum.

## 12. Propostas

Em `outbox/propostas.md`, para o revisor decidir:

1. **tarefa**: decidir os 7 indecidiveis congelando o fonte inteiro dos candidatos ja nomeados na §5;
2. **oportunidade** (anomalia 3): os comparadores da celula de `C-110` contra o enunciado;
3. **oportunidade** (anomalia 2): a expectativa "UNIFORME" de `funcao_L_v2.cpp` contra `C-018`.
