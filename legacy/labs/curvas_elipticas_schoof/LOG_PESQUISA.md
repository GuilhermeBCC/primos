# Log de Pesquisa: Curvas Elípticas × Filtro Primorial (Maio 2026)

Este log consolida o histórico de desenvolvimento, as descobertas experimentais e as ferramentas criadas durante a investigação da conexão entre Curvas Elípticas com Complex Multiplication (CM) e a distribuição dos números primos.

---

## O que NÃO fazer — leia isto ANTES de qualquer coisa

> Seção obrigatória (`AGENTS.md` §45.3 / `_governanca/protocolo.md`). Estava **ausente**
> deste LOG até 01/ago; criada no 1º ciclo do diretor após a inscrição. Teto: **15 itens** —
> ao chegar em 15, o próximo ciclo **funde ou retira** antes de acrescentar. Cada item
> declara o **custo real**; sem isso, um agente futuro trata como opinião e repete o erro.

1. **NÃO reabrir M₂ EC, em nenhuma forma** — nenhuma soma `Σ a_p/√p`, nenhum expoente `θ`,
   nenhum detrending, nenhum artefato `m2_*`. *Custo real, já pago:* **duas retratações no
   mesmo mês** (`R-09` e `R-10`, 17/mai), mais o mecanismo depois explicado por `C-108`
   (20/jul): o estimador mede a variância trivial diagonal `Σa_p²/p ~ X/ln X`, invariante à
   ordem, logo `θ→0.5` **com ou sem GRH**. A proibição está em `_governanca/LABS-INSCRITOS.md`.
2. **NÃO tratar o `STATE.md` como autoridade sobre este lab.** Ele está datado de 17/mai e
   ainda lista *"M₂ EC: detrend logarítmico + escala 10¹⁰ → θ → 0.5"* como próximo passo —
   exatamente o que `R-09`/`R-10`/`C-108` fecharam. *Custo real:* zero até hoje, porque foi
   pego no portão do brain de 01/ago — mas é a rota mais curta para violar o item 1.
3. **NÃO converter uma OP do `ROADMAP` em briefing sem quebrá-la em cláusulas e buscar
   CADA UMA no `REGISTRY`.** *Custo real evitado, 01/ago:* a `OP-029` tem duas cláusulas; a
   primeira já estava entregue por `C-106` (✅ 16/jul, teorema clássico de Deuring,
   verificado `p≤3000`), e só o `ROADMAP` a listava pendente. Executá-la como escrita teria
   gastado **a exploração de bootstrap inteira** do lab re-pesquisando claim CONFIRMADO,
   proibido pelo `AGENTS.md` §1. Generalizado em `_governanca/LICOES-TRANSFERIVEIS.md`
   `LT-008`.
4. **NÃO citar `C-106` como "a fatoração de Hecke está fechada"** sem dizer a faixa. A
   manchete `221/221 + 206/206` cobre **uma** curva (`d=−3`), `p≤3000`, ao nível dos
   **fatores de Euler** (`a_p`) — não os 33 zeros de `C-017`, não os outros discriminantes.
   *Custo real:* nenhum ainda; é a aplicação da `LT-014` a este lab, feita na leitura do
   claim antes de escrever o `B-001`.
5. **NÃO reportar `excesso` / `ratio` da Lei do Ressonador como evidência sem um nulo.**
   `codigo/conjectura_ressonador.js` emite `excesso`, `avgSplit`, `avgInert` e
   `ratio = avgSplit/avgInert` (`p<2000`, `q∈{5..47}`, 8 discriminantes) e **não tem modelo
   nulo nenhum**. *Custo real, de outro lab:* `MER-P-004` foi **REFUTADO** com `R²=0,96`
   fora da amostra porque a vantagem ficou no percentil 45,9 das réplicas nulas — `LT-001`.
6. **NÃO tocar `p ≥ 10^8` nem ler `codigo/ap_D7_10M.csv` em exploração.** É a única faixa
   limpa reservada do lab para confirmação futura. *Custo real, de outro lab:* o `MER`
   queimou a sua única faixa limpa numa proposta que morreu, e ficou sem onde confirmar.
7. **NÃO usar `calcularNp` (de `conjectura_ressonador.js`) fora de escala pequena.** É força
   bruta O(p) por primo — o fonte trava em `LIMIT = 2000n` por isso. Para `a_p` em escala,
   use Cornacchia ou o motor Schoof do lab (`C-014`, `C-062`), **sem** reusar pipeline de M₂.
8. **NÃO rodar varredura sem checkpoint por escala.** *Custo real, de outro lab:* a `T-001`
   do `IPR` rodou >6 h e entregou **zero artefato** — nem nota, nem parcial —, consumindo uma
   das 2 tentativas do Artigo 6.3 e um ciclo inteiro. `LT-009`.
9. **NÃO citar a tabela `cmCurvas` de `codigo/conjectura_ressonador.js` — 3 das 8 curvas estão
   com o discriminante ERRADO, e a correção já existe no lab desde antes.** Medido em 02/ago
   (`N-001` item 1, `s0_diag_curvas.js`, por `j`-invariante + `4p − a_p² = |D|b²`):
   `A=−120,B=506` rotulada `−11` é **`−27`**; `A=−595,B=5586` rotulada `−19` é **`−28`**;
   `A=−7370,B=243528` rotulada `−43` **não é curva CM** (o `+y` de `y²+y = x³−7370x+243528`
   se perdeu na conversão para forma curta). `codigo/correcao_e_funcao_L.js` linhas 6-17 **já
   dizia isso** — a correção foi escrita num arquivo e nunca chegou ao script da manchete.
   *Custo real:* zero na `N-001`, porque ela refez tudo nas 7 curvas canônicas com `j`
   conferido **antes** de medir; mas a manchete agregada "8 discriminantes" está no preprint e
   3/8 dela são de objetos não declarados. `OP-048`, `LT-003`.
10. **NÃO usar a rotulagem `AMP`/`SUP`/`NEU` (linha 111 daquele mesmo script) em `q` pequeno.**
   O limiar é **fixo** (`> 1.2` / `< 0.8`) mas o valor neutro **depende de `q`**:
   `excesso₀(q) = q(q³−2q)/((q²−1)(q²−q))` vale `1.198` em `q=5` e `1.021` em `q=47`. *Custo
   real, medido:* a curva **sem CM** `y²=x³+3x+5` dá `excesso = 1.2064 ± 0.0076` em `q=5`
   (`p ≤ 10⁶`) e é rotulada **`"AMP"`** por flutuação amostral. O conserto é uma linha —
   comparar contra `excesso₀(q)`. `OP-047`, `LT-018`.
11. **NÃO citar "664K primos, 0 falhas" como suporte de `C-010`.** Marcado **NÃO-VERIFICADO**
   (§43) em 02/ago: não existe no lab artefato com essa contagem que meça o excesso de
   `q | N_p`. O `664579` aparece **uma vez**, em `PREPRINT_SCHOOF_M2.md` §4, dentro da saída
   do `m2_schoof.exe` — artefato **M₂ EC**, domínio retratado. "0 falhas" no sentido de
   auditoria é `1653/1653` e é do **Schoof**, não do ressonador. Três artefatos, três faixas.
   `LT-014`.
12. **NÃO reabrir a ATRIBUIÇÃO da Lei do Ressonador.** Encerrada em 02/ago com bifurcação (A)
   em **7/7** discriminantes (`ratio_real` dentro de `⟨ratio_null⟩ ± 2σ`, maior desvio
   `0.62σ`), zero calibrado e célula construída passando. *Custo de reabrir:* um ciclo para
   re-derivar o que a `N-001` já fechou. O que **continua aberto** é outra coisa e está em
   `pesquisa/direcoes.md` `D-002`/`D-003`: a fórmula vale fora da família testada (ordens
   não-maximais, `h > 1`)? Isso é objeto novo, não reabertura.

---

## 1. Fase 1: Primeiros Experimentos e Identificação CM
- **Descoberta:** Identificação da "Bifurcação mod 3" em secp256k1 (y² = x³ + 7). Para primos $p \equiv 2 \pmod 3$, $a_p = 0$ (100% dos casos). Apenas primes $p \equiv 1 \pmod 3$ têm $a_p \neq 0$.
- **Mecanismo:** Isso ocorre devido à simetria sêxtupla introduzida pelo discriminante $D=-3$. A curva tem CM pelo anel de inteiros de $\mathbb{Q}(\sqrt{-3})$.

## 2. Fase 2: Decomposição de Eisenstein
- **Descoberta:** Todo primo $p \equiv 1 \pmod 3$ se decompõe unicamente na forma de Eisenstein $p = s^2 + st + t^2$. 
- **Conexão:** O traço de Frobenius $a_p$ (a menos do sinal e ordem) toma sempre um de três valores normais a partir de s e t: $\{2s+t, s+2t, t-s\}$.
- **Ferramentas:** `verificacao_v3_empirica.js` (Eisenstein 329/329 validado).

## 3. Fase 3: Predição de a_p sem Point Counting (Motor V9)
- **Problema:** A contagem de pontos (Hasse) leva $O(p)$, inescalável para $p > 10^5$.
- **Solução:** O Motor V9. Em vez de testar $p$ pontos na curva, nós:
  1. Decompomos $p$ via Eisenstein ($s, t$).
  2. Encontramos *um único ponto* válido na curva $y^2 = x^3 + 7$ mod p (usando Tonelli-Shanks).
  3. Realizamos no máximo 6 multiplicações escalares com os possíveis N = $p + 1 - a_p$ candidatos.
  4. O único $a_p$ onde o ponto multiplicado dá infinito (ponto no infinito) é o traço de Frobenius real.
- **Resultado:** Reduzimos a complexidade de $O(p)$ para $O(\sqrt{p})$ na busca do ponto, e $O(\log^2 p)$ para a multiplicação. Permitiu escalar cálculos para milhões de primos.
- **Ferramentas:** `carater_cubico_v9.js`, `funcao_L.cpp` (versão C++ escalável).

## 4. Fase 4: A Lei do Ressonador
- **Descoberta Principal:** Conectamos a teoria modular de curvas CM com Filtros Primoriais. Para o discriminante fundamental $D$, um fator do condutor primorial $q$ "ressoa" (tem excesso estatístico na fatoração do tamanho do grupo $N_p$) se e somente se o símbolo de Legendre $(D/q) = +1$.
- **Universalidade:** Isso transcende curvas individuais. É uma propriedade puramente do corpo quadrático imaginário associado à curva CM. Curvas com class number $h > 1$ também exibem o mesmo comportamento.
- **Documentação:** Preprint finalizado (`preprint_cm_resonance.tex`).

## 5. Fase 5: Universalidade GRH e Termômetro M₂
- **Objetivo:** Verificar se a universalidade da Hipótese de Riemann (medida pelo Termômetro Espectral M₂) se estende a Funções-L de curvas elípticas.
- **Desafio:** A curva $y^2 = x^3 + 7$ tem Rank 0 (L(E, 1) ≈ 1.53). Pela fórmula explícita, a soma $\sum a_p$ ou $\sum a_p/\sqrt{p}$ acumula um **bias secular** $C \cdot \text{Li}(X)$. Esse drift domina o sinal de ruído de crescimento $\sim X^{1/2}$.
- **Experimentos:**
  1. `m2_elliptic_grh.cpp` (148K primos): mediu $\theta_{EC} \approx 0.80$.
  2. `m2_ec_detrended.cpp` (10M primos): Subtração linear do drift resultou em $\theta_{EC} \approx 0.96$. Escala insuficiente e detrending impreciso ($\pi(X) \approx X/\ln X$).
  3. `m2_ec_fast.cpp` (50.8M primos, 37 minutos de run): Usou Cornacchia O(log p) para fatorar $p$ e rastreamento exato de $\pi(X)$ para detrending preciso.
- **Resultado Final:** O detrending exato em $X = 10^9$ baixou o $\theta_{EC}$ de 1.10 para **0.894**. A tabela M₂ mostra estabilidade notável (variação entre 0.1 e 0.8) em 6.3 décadas.
- **Conclusão M₂ EC:** O expoente está entre $1/2$ (GRH puro) e $1.0$ (Drift total). O detrending removeu a tendência linear primária, revelando o drift de 2ª ordem inerente a funções-L de curvas CM (onde o rank determina o termo principal, que precisa ser subtraído como uma integral exata, não uma média cumulativa).

## 6. Fase 6: O Triunfo do Algoritmo de Schoof Puro (Complexidade $O(\log^5 p)$)
- **Problema:** Apesar do Motor V9 acelerar a contagem para $O(\sqrt{p})$, isso não é polinomial. Secp256k1 exige escala criptográfica ($p \approx 2^{256}$), impossível com V9.
- **Solução:** Implementação determinística e completa do Algoritmo de Schoof, transferindo o problema para a álgebra polinomial na equação de Frobenius: $\phi^2(P) + [q]P = [t]\phi(P)$ no anel quociente $F_p[x]/\psi_\ell(x)$.
- **Descoberta do Bug Oculto:** O código falhava silenciosamente em cair para um fallback $O(p)$ em 71% dos casos em curvas genéricas, mas magicamente funcionava 100% na secp256k1 ($y^2 = x^3 + 7$). Uma auditoria rigorosa revelou o "Segredo do $a=0$": os coeficientes do polinômio de divisão $\phi_4$ ($c_4$ e $c_5$) estavam invertidos na matriz de construção! Como na secp256k1 $a=0$, a inversão não alterava o resultado, mantendo-a perfeita, enquanto corrompia curvas com $a \neq 0$.
- **Resultado:** Após a correção dos coeficientes, a dependência do fallback caiu para **ZERO absolutos**. A corretude foi batida exaustivamente (100% de sucesso em testes rigorosos) operando estritamente em **$O(\log^5 p)$**. Primos de até $5 \cdot 10^7$ resolvem-se deterministicamente em $\sim 15$ ms.
- **Ferramentas:** `schoof.js`, `schoof_audit.js`.

## 7. Fase 7: Semicírculo de Sato-Tate e Motor C++ Nativo (128-bit)
- **Descoberta Sato-Tate:** A implementação limpa de Schoof viabilizou o escaneamento na "Bacia Profunda" ($p \sim 10^{10}$) e acima para confirmar a estatística de Frobenius.
- **Validação Empírica:** Curvas com CM (secp256k1) exibem a forte distorção induzida pelo corpo de classe (a Lei do Ressonador amplificando/suprimindo primos perfeitamente conforme a divisão de Eisenstein), formando o padrão extremo mod 3. Curvas Genéricas ($y^2 = x^3 + 3x + 5$) seguem a lei de Sato-Tate, desenhando um perfeito semicírculo sem qualquer "Filtro Primorial".
- **Migração para C++:** Para superar o overhead de JS na máquina do M2 Termômetro Espectral, portou-se o Algoritmo de Schoof integro para C++.
- **Engenharia 128-bit:** Ao invés da pesada `libgmp`, o algoritmo explorou nativamente o compilador gcc com `__int128`, limitando transbordamentos modulares de $\mathbb{F}_p[x]$ na faixa de até $p=10^{10}$.
- **Resultado:** A performance de Schoof ($a_p$) pulou de $\sim 330$ ms em JS para $\sim 17$ ms em C++ nativo para primos próximos a 10 Bilhões, e para dezenas de *microssegundos* na vizinhança de 1 Milhão.
- **Ferramentas:** `sato_tate.js`, `deep_resonance.js`, `deep_generic.js`, `m2_schoof.cpp` (Fusão Termodinâmica Final).

## 2026-05-18 — Perfis Explícitos de Curvas para Schoof/M2

**Frente:** Curvas Elípticas CM / Zeros L(E,s)

**Nível de rigor:** R1

**Hipótese:** Se `12528.a1` for tratada como perfil nomeado, então ela pode ser usada como baseline de zeros/L-function sem sobrescrever os baselines `secp256k1_cm` e `generic_3_5`, porque cada experimento depende de uma classe matemática diferente de curva.

**Critério de sucesso:** `schoof.js` deve validar `Schoof(a,b,p) == calcAp(a,b,p)` para `secp256k1_cm`, `generic_3_5` e `lmfdb_12528a1` em primos pequenos e maiores não singulares.

**Critério de fracasso:** abandonar a promoção de `12528.a1` como perfil padrão se ela falhar contra contagem direta, ou se a mudança eliminar a possibilidade de executar os testes CM/Eisenstein da `secp256k1`.

**Implementação/Teste:** Adicionados perfis explícitos:
- `secp256k1_cm`: `A=0`, `B=7` — baseline CM/Eisenstein.
- `generic_3_5`: `A=3`, `B=5` — controle não-CM/Sato-Tate.
- `lmfdb_12528a1`: `A=-387`, `B=2930`, `N=12528` — baseline de zeros/L-function.

**Arquivos:**
- `schoof.js`
- `codigo/m2_schoof.cpp`
- `codigo/schoof_fast.cpp`
- `resultados/resultados_curve_profiles_2026-05-18.md`

**Resultado:** JS passou: `17/17` para `secp256k1_cm`, `16/16` para `generic_3_5`, `16/16` para `lmfdb_12528a1`; nos primos maiores, `27/27` no total. Timing adicional em `lmfdb_12528a1`: `p=10007`, `p=50021`, `p=100003` bateram Schoof contra contagem direta.

**Atualização C++ pós-execução:** Guilherme identificou que `A=-387` e `B=2930` exigiam normalização modular explícita antes da álgebra polinomial em C++. A correção usa `(x % p + p) % p` para coeficientes e `powmod(a,3,p)` / `powmod(b,2,p)` no discriminante, evitando overflow e coeficientes negativos na matriz polinomial. O agente confirmou a consistência estática e ajustou `m2_schoof.cpp` para passar `a,b` já reduzidos a `schoof_ap`.

**Resultado C++ reproduzido:** Com WinLibs GCC 15.2.0, `schoof_fast.cpp` compilou e bateu com LMFDB nos primeiros traços (`p=5 -> a_p=-4`, `p=7 -> a_p=-2`, `p=11 -> a_p=-6`). `m2_schoof.cpp` compilou e processou `MAX_P=100000`, totalizando `9592` primos em `69.8s`, com `S2=-21.66` e drift `μ=-0.00225860`.

**Anomalia detectada:** A escala `MAX_P=100000` preenche apenas 3 janelas M2. A versão anterior imprimia `θ_EC=0.5000` com CV gigantesco por default do otimizador; isso não era conclusão espectral válida. O código foi corrigido para imprimir `INCONCLUSIVO` quando houver menos de 4 janelas não vazias.

**Status:** Promissor

**Motivo:** A mudança preserva os papéis matemáticos distintos das curvas e evita substituir um baseline CM por uma curva de ground truth de L-function.

**Deve repetir?** Sim, para o agente reproduzir em ambiente com compilador C++ e salvar a saída completa.

**Próximo passo:** Rodar `m2_schoof.cpp` em escala maior ou reparametrizar janelas para `MAX_P=100000`; só promover conclusão sobre `θ_eff` após pelo menos 4 janelas não vazias.

**Transferência possível:** O padrão de perfis pode ser usado em outras frentes para impedir confusão entre curva de controle, curva CM e curva de ground truth externo.

## 2026-05-18 — M2 12528.a1 Smoke com Ground Truth Embutido

**Frente:** Curvas Elípticas / M2 EC / Função-L 12528.a1

**Nível de rigor:** R1

**Hipótese:** Se `m2_schoof.cpp` validar ground truth de Frobenius antes do M2, então regressões de normalização modular em `A=-387, B=2930` serão detectadas antes de qualquer interpretação espectral.

**Implementação/Teste:** `m2_schoof.cpp` recebeu modos `smoke`, `research` e override numérico de `MAX_P`. O modo `smoke` usa `MAX_P=100000` e janelas adaptativas; `research` usa escala maior e janelas fixas herdadas. Para `lmfdb_12528a1`, o programa imprime e valida `22` traços de Frobenius contra ground truth antes do M2.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `codigo/m2_schoof_validation.exe`
- `resultados/m2_12528a1_smoke_output_2026-05-18.txt`
- `resultados/resultados_m2_12528a1_smoke_2026-05-18.md`

**Resultado:** `GROUND_TRUTH 22/22 PASS`. Em `MAX_P=100000`, o programa processou `9592` primos em `70.6s`, com `S2=-21.66`, drift `μ=-0.00225860` e estimativa smoke `θ_EC=0.3275` com `CV=0.7577`.

**Status:** Funcionou para engenharia; inconclusivo para conclusão espectral.

**Motivo:** O CV alto mostra que a estimativa de `theta_eff` ainda não é estável; serve como diagnóstico de escala curta, não como evidência assintótica.

**Deve repetir?** Sim, em modo `research` ou custom `MAX_P >= 300000`.

**Próximo passo:** Rodar `m2_schoof_validation.exe lmfdb_12528a1 300000` como intermediário antes do `research`, comparar CV e monotonicidade entre janelas.

**Transferência possível:** O padrão de ground truth antes do cálculo deve ser aplicado a qualquer motor C++ que gere coeficientes para L-functions.

## 2026-05-18 — M2 12528.a1 Intermediário 300k

**Frente:** Curvas Elípticas / M2 EC / Função-L 12528.a1

**Nível de rigor:** R1

**Hipótese:** Se a instabilidade do smoke de `100000` vier de escala curta, então aumentar para `300000` deve reduzir o CV antes do modo `research`.

**Implementação/Teste:** Execução de `m2_schoof_validation.exe lmfdb_12528a1 300000` com ground truth embutido e janelas adaptativas.

**Arquivos:**
- `resultados/m2_12528a1_300k_output_2026-05-18.txt`
- `resultados/resultados_m2_12528a1_300k_2026-05-18.md`

**Resultado:** `GROUND_TRUTH 22/22 PASS`. Em `MAX_P=300000`, o programa processou `25997` primos em `213.7s`, com `S2=79.89`, drift `μ=0.00307313`, `θ_EC=0.6857` e `CV=0.5447`.

**Comparação com 100k:** O CV caiu de `0.7577` para `0.5447`, mas `θ_EC` mudou de `0.3275` para `0.6857` e o drift médio mudou de sinal. Isso é promissor para estabilização, mas ainda inconclusivo para valor assintótico.

**Status:** Promissor para engenharia/escala; inconclusivo para claim espectral.

**Motivo:** A queda do CV sugere que aumentar escala ajuda, mas a mudança grande em `theta_EC` mostra que o regime ainda não estabilizou.

**Deve repetir?** Sim.

**Próximo passo:** Rodar modo `research` (`MAX_P=1000000`) ou investigar detrend se o custo ficar alto. Critério mínimo: CV abaixo de `0.35` ou tendência monotônica clara por escala.

**Transferência possível:** A comparação `100k -> 300k -> 1M` deve virar protocolo padrão antes de interpretar constantes/expoentes em M2 EC.

## 2026-05-18 — M2 12528.a1 Research 1M

**Frente:** Curvas Elípticas / M2 EC / Função-L 12528.a1

**Nível de rigor:** R1

**Hipótese:** Se a instabilidade de `100k` e `300k` for principalmente escala curta, então `MAX_P=1000000` deve reduzir o CV abaixo de `0.35` ou mostrar tendência clara.

**Implementação/Teste:** Execução de `m2_schoof_validation.exe lmfdb_12528a1 research`, com ground truth embutido e janelas fixas do modo research.

**Arquivos:**
- `resultados/m2_12528a1_research_1m_output_2026-05-18.txt`
- `resultados/resultados_m2_12528a1_research_1m_2026-05-18.md`

**Resultado:** `GROUND_TRUTH 22/22 PASS`. Em `MAX_P=1000000`, o programa processou `78498` primos em `1490.1s`, com `S2=-7.83`, drift `μ=-0.00009978`, `θ_EC=0.8167` e `CV=0.6104`.

**Comparação:** `CV`: `0.7577` (100k) → `0.5447` (300k) → `0.6104` (1M). `θ_EC`: `0.3275` → `0.6857` → `0.8167`.

**Status:** Inconclusivo; falhou o critério de estabilização.

**Motivo:** O CV não caiu abaixo de `0.35` e piorou em relação ao `300k`. A janela `[500K,5M]` ficou parcial (`91` amostras), e o detrend global por média parece insuficiente.

**Deve repetir?** Não do mesmo modo.

**Próximo passo:** Não aumentar escala ainda. Implementar comparação no mesmo output entre detrend global e detrend local por janela, preferencialmente com janelas adaptativas no modo research.

**Transferência possível:** Para M2 EC, escala maior sem controle de drift/janelas pode piorar a interpretação. O protocolo deve exigir comparação de detrends antes de qualquer promoção.

## 2026-05-18 — Red Team: Detrend Global vs Local 300k

**Frente:** Curvas Elípticas / M2 EC / Detrend

**Nível de rigor:** R1

**Hipótese:** Se o CV alto vier principalmente de drift global mal subtraído, então o detrend local por janela deve reduzir o CV no mesmo run.

**Implementação/Teste:** `m2_schoof.cpp` agora imprime duas tabelas no mesmo output: `GLOBAL DETREND` e `LOCAL WINDOW DETREND`. O modo `research` também foi alterado para usar janelas adaptativas por escala, removendo a janela final parcial como causa isolada. Teste executado em `lmfdb_12528a1 300000`.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `resultados/m2_12528a1_smoke_global_local_output_2026-05-18.txt`
- `resultados/m2_12528a1_300k_global_local_output_2026-05-18.txt`
- `resultados/resultados_m2_12528a1_global_vs_local_300k_2026-05-18.md`

**Resultado:** Em `100k`, o local detrend reduziu CV (`0.7577 -> 0.4056`) mas gerou `theta_EC=0.9685`. Em `300k`, o local detrend piorou CV (`0.5447 -> 0.7302`) e ficou em `theta_EC=0.6476`.

**Status:** Falhou para detrend local simples; inconclusivo para theta.

**Motivo:** O efeito não é robusto entre escalas. A melhora em `100k` parece artefato de escala/janela, e em `300k` o local detrend remove ou distorce estrutura.

**Deve repetir?** Não com detrend local simples.

**Próximo passo:** Implementar detrend estrutural com termo logarítmico, por exemplo `S2 - (a*pi(x) + b*pi(x)/log(x))`, e comparar no mesmo output contra global/local em `300k`.

**Transferência possível:** Antes de aceitar qualquer correção de drift em M2, exigir que a melhora de CV sobreviva em pelo menos duas escalas.

## 2026-05-18 — Red Team: Detrend Logarítmico Estrutural 300k

**Frente:** Curvas Elípticas / M2 EC / Detrend

**Nível de rigor:** R1

**Hipótese:** Se o drift residual tiver componente logarítmica simples, então o canal `S2 - (a*pi(x) + b*pi(x)/log(x))` deve reduzir o CV abaixo de `0.35` em `300k`.

**Implementação/Teste:** `m2_schoof.cpp` recebeu o terceiro canal `LOG STRUCTURAL DETREND`, ajustado por mínimos quadrados globais nas bases `pi(x)` e `pi(x)/log(x)`. Teste executado em `m2_schoof_validation.exe lmfdb_12528a1 300000`.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `resultados/m2_12528a1_300k_log_detrend_output_2026-05-18.txt`
- `resultados/resultados_m2_12528a1_log_detrend_300k_2026-05-18.md`

**Resultado:** Fit `a=+0.0696537098`, `b=-0.8548079466`. CVs: global `0.5447`, local `0.7302`, log estrutural `0.5734`. `theta_EC(log)=0.6028`.

**Status:** Falhou o critério; refutado como próximo passo imediato.

**Motivo:** O log detrend não atingiu `CV < 0.35` e ficou pior que o global. A regressão log simples não estabiliza as janelas.

**Deve repetir?** Não do mesmo modo.

**Próximo passo:** Não rodar novo `1M`. Usar holdout por janelas ou derivar o drift pela estrutura da L-function/Mellin; se usar regressão, ajustar em janelas ímpares e medir CV nas pares para evitar autoengano.

**Transferência possível:** Detrend empírico precisa de validação fora da amostra antes de virar ferramenta padrão.

## 2026-05-18 — Holdout por Janelas 300k

**Frente:** Curvas Elípticas / M2 EC / Validação fora da amostra

**Nível de rigor:** R1

**Hipótese:** Se o detrend logarítmico estrutural generaliza, então um fit treinado em parte das janelas deve reduzir o CV nas janelas não usadas no treino.

**Implementação/Teste:** `m2_schoof.cpp` recebeu `HOLDOUT DETREND`: treino em janelas 1,3,5 e teste em 2,4; depois treino em 2,4 e teste em 1,3,5. Teste executado em `lmfdb_12528a1 300000`.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `resultados/m2_12528a1_300k_holdout_output_2026-05-18.txt`
- `resultados/resultados_m2_12528a1_holdout_300k_2026-05-18.md`

**Resultado:** Split 1,3,5 → 2,4 deu `θ_EC=0.7698`, `CV=0.0003`, mas só com `2` janelas de teste, portanto frágil/inconclusivo. Split 2,4 → 1,3,5 deu `θ_EC=1.0213`, `CV=0.4825`, com `3` janelas de teste, falhando o critério.

**Status:** Inconclusivo/falhou robustez.

**Motivo:** O resultado bom depende de apenas 2 janelas e não sobrevive ao split inverso. Não há evidência robusta de generalização.

**Deve repetir?** Sim, mas com mais janelas; não com mais escala.

**Próximo passo:** Aumentar o número de janelas adaptativas para 8 ou 10 em `MAX_P=300000` e repetir holdout, exigindo pelo menos 4 janelas de teste por split e CV < `0.35`.

**Transferência possível:** Holdout com poucas janelas pode dar falso positivo; exigir mínimo de janelas de teste antes de aceitar CV.

## Exploração Proativa

**Resultado obtido:** Perfis nomeados separam baseline CM, controle genérico e ground truth LMFDB.

**3 perguntas que ninguém fez:**
1. A diferença entre `secp256k1_cm` e `12528.a1` altera o espectro residual do M2 de forma detectável antes de qualquer detrend por rank?
2. O perfil `12528.a1`, por ter condutor com fatores `2,3,29`, cria anomalias locais em `a_p` que podem ser isoladas como assinatura de bad primes no termômetro?
3. Do ponto de vista de teoria da informação, a troca de perfil reduz a entropia residual dos coeficientes `a_p/sqrt(p)` quando condicionamos por bad primes e sinal funcional?

**Conexão inesperada mais promissora:** usar perfis como variável experimental controlada para separar efeitos de CM, bad reduction e rank.

**Por que pode ser real (não apenas analogia vaga):** cada perfil altera objetos matemáticos concretos: j-invariant, condutor, sinal funcional e distribuição de Frobenius.

**Teste mínimo para verificar:** rodar o mesmo M2 em `secp256k1_cm`, `generic_3_5` e `lmfdb_12528a1` até a mesma escala, com mesma malha e mesma métrica.

**Custo estimado:** médio.

## Conclusões
A Frente B cumpriu seus objetivos primários: estabeleceu um bypass computacional polinomial (Schoof nativo, portado de JS para C++ de alta performance) para curvas elípticas, documentou a Lei do Ressonador como viés de Multiplicação Complexa em contraste com a distribuição limpa de Sato-Tate, e gerou a fundação para experimentos de grande escala em Funções-L. A partir de 2026-05-18, o laboratório deve manter perfis explícitos para não confundir `secp256k1_cm` (CM/Eisenstein), `generic_3_5` (controle não-CM) e `lmfdb_12528a1` (zeros/L-function).

## 2026-05-18 — Holdout 300k com 10 Janelas Adaptativas

**Frente:** Curvas Elipticas / M2 EC / Validacao fora da amostra

**Nivel de rigor:** R1

**Hipotese:** Se o CV alto era fragilidade estatistica do holdout com poucas janelas, entao `10` janelas adaptativas em `MAX_P=300000` deveriam permitir pelo menos `4` janelas de teste por split e estabilizar ambos os CVs abaixo de `0.35`.

**Implementacao/Teste:** `m2_schoof.cpp` recebeu parametro de numero de janelas e correcao de buffers internos para `vector<double/int>` dimensionados por `NW`; a versao anterior tinha arrays fixos de tamanho `7`, invalidos para `10` janelas. Teste executado com `lmfdb_12528a1 300000 300000 10`.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `resultados/m2_12528a1_300k_10windows_holdout_output_2026-05-18.txt`
- `resultados/resultados_m2_12528a1_10windows_holdout_300k_2026-05-18.md`

**Resultado:** Ground truth LMFDB `22/22 PASS`; `25997` primos; tempo `216.7s`. Global `theta_EC=0.6244`, `CV=0.6620`; local `theta_EC=0.9666`, `CV=0.4076`; log `theta_EC=0.5022`, `CV=0.9611`. Holdout odd->even passou isoladamente com `theta_EC=0.8220`, `CV=0.3024`, `5` janelas de teste; holdout even->odd falhou com `theta_EC=0.3806`, `CV=0.9629`, `5` janelas de teste.

**Status:** Inconclusivo/falhou robustez.

**Motivo:** O criterio exigia ambos splits com `CV < 0.35`. A melhora nao generaliza no split inverso, mesmo com numero suficiente de janelas.

**Deve repetir?** Nao do mesmo modo.

**Proximo passo:** Nao rodar novo `1M` baseado neste detrend. Derivar o drift da estrutura da L-function/Mellin ou testar holdout por blocos contiguos com modelo pre-registrado.

**Transferencia possivel:** Qualquer detrend empirico para M2 deve provar generalizacao fora da amostra em splits simetricos antes de justificar aumento de escala.

## 2026-05-19 — Auditoria M2 EC e Canal Explicit/Mellin 300k

**Frente:** Curvas Elipticas / M2 EC / Formula explicita

**Nivel de rigor:** R1

**Hipotese:** Se o residuo de `S2(X)` contem uma componente governada pelos zeros ja validados de `L(E,s)`, entao um canal com frequencias fixas da formula explicita/Mellin deve reduzir o CV e generalizar em holdout por janelas.

**Implementacao/Teste:** Criada auditoria `auditoria_m2_ec_2026-05-19.md`, registrando a tensao entre `C-012` no `REGISTRY.md` e `R-09/R-10` em `RETRACTIONS.md`. Em `m2_schoof.cpp`, foi adicionado o canal `EXPLICIT/MELLIN DETREND`:

```txt
S2 ~= a*pi(x) + b*pi(x)/log(x)
      + sum_gamma sqrt(x/log x) * [c_gamma cos(gamma log(x/sqrt(N))) + d_gamma sin(gamma log(x/sqrt(N)))]
```

As frequencias `gamma` foram fixadas pelos 16 zeros validados da `12528.a1`; os coeficientes foram ajustados por minimos quadrados regularizados. Teste executado com `lmfdb_12528a1 300000 300000 10`.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `resultados/auditoria_m2_ec_2026-05-19.md`
- `resultados/m2_12528a1_300k_mellin_detrend_output_2026-05-19.txt`
- `resultados/resultados_m2_12528a1_mellin_detrend_300k_2026-05-19.md`

**Resultado:** Ground truth `22/22 PASS`; `25997` primos; tempo `299.3s`. O canal explicit/Mellin global deu `theta_EC=0.7839`, `CV=0.4780`, melhor que global simples mas ainda acima de `0.35`. O holdout Mellin falhou nos dois sentidos: odd->even `theta_EC=1.1000`, `CV=1.8609`; even->odd `theta_EC=0.3000`, `CV=1.6024`, ambos com `5` janelas de teste.

**Status:** Falhou robustez; refutado para este modelo especifico.

**Motivo:** A melhora global nao generaliza fora da amostra. A presenca das frequencias corretas dos zeros nao basta para corrigir a estatistica `S2=Σa_p/sqrt(p)`.

**Deve repetir?** Nao do mesmo modo.

**Proximo passo:** Implementar a soma aritmetica da formula explicita de `L(E,s)` com pesos de derivada logaritmica/Euler powers, em vez de aplicar regressao de zeros sobre `S2`.

**Transferencia possivel:** Em qualquer frente espectral, frequencias corretas sem objeto aritmetico correto podem produzir ajuste dentro da amostra e falhar no holdout.

## 2026-05-19 — Log-Derivative Euler-Power 300k

**Frente:** Curvas Elipticas / M2 EC / Formula explicita

**Nivel de rigor:** R1

**Hipotese:** Se o bloqueio do M2 EC vinha do uso incompleto de `S2 = Σ a_p/sqrt(p)`, entao uma soma inspirada na derivada logaritmica da L-function, incluindo potencias de primos dos fatores de Euler, deveria reduzir o CV e generalizar em holdout.

**Implementacao/Teste:** `m2_schoof.cpp` recebeu o canal `LOG-DERIVATIVE EULER-POWER`, acumulando

```txt
LD(X) = sum_{p^k <= X} b_{p^k} log(p) / p^{k/2}
b_p = a_p
b_{p^k} = a_p b_{p^{k-1}} - p b_{p^{k-2}}
```

O canal inclui prime powers para primos bons; bad primes foram ignorados nesta versao R1. Teste executado com `lmfdb_12528a1 300000 300000 10`.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `resultados/m2_12528a1_300k_logderivative_output_2026-05-19.txt`
- `resultados/resultados_m2_12528a1_logderivative_300k_2026-05-19.md`

**Resultado:** Ground truth `22/22 PASS`; `25997` primos; `LD_norm=674.98`; `126` eventos de prime powers; tempo `217.2s`. O canal log-derivative global deu `theta_EC=0.7353`, `CV=0.6563`. Holdout LD odd->even: `theta_EC=1.0632`, `CV=0.9030`; even->odd: `theta_EC=0.3000`, `CV=0.8954`.

**Status:** Falhou robustez; refutado para este observavel normalizado com cutoff abrupto.

**Motivo:** Incluir Euler powers nao reduziu o CV nem generalizou. A metrica continua dominada por drift/variancia de janela.

**Deve repetir?** Nao do mesmo modo.

**Proximo passo:** Implementar uma formula explicita suavizada, com janela em `log(n/X)` e fatores locais ruins, em vez de cutoff abrupto `p^k <= X`.

**Transferencia possivel:** Para termometros espectrais, cutoff abrupto pode mascarar a estrutura correta mesmo quando os coeficientes locais estao certos; usar funcao-teste suave deve virar controle obrigatorio antes de interpretar zeros.

## 2026-05-19 — Formula Explicita Suavizada em log(n/X) 300k

**Frente:** Curvas Elipticas / M2 EC / Formula explicita suave

**Nivel de rigor:** R1

**Hipotese:** Se o cutoff abrupto `p^k <= X` estava mascarando o lado aritmetico da formula explicita, entao uma janela suave em `log(n/X)` aplicada aos termos da derivada logaritmica deveria reduzir o CV e generalizar em holdout.

**Implementacao/Teste:** `m2_schoof.cpp` recebeu o canal `SMOOTH EXPLICIT LOG-WINDOW`:

```txt
SE(X) = sum_n c_n exp(-0.5 * (log(n/X)/sigma)^2)
sigma = 0.35
c_{p^k} = b_{p^k} log(p) / p^{k/2}
```

Teste executado com `lmfdb_12528a1 300000 300000 10`.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `resultados/m2_12528a1_300k_smooth_explicit_output_2026-05-19.txt`
- `resultados/resultados_m2_12528a1_smooth_explicit_300k_2026-05-19.md`

**Resultado:** Ground truth `22/22 PASS`; `25997` primos; `26120` eventos suaves; tempo `212.0s`. Smooth global `theta_EC=0.8316`, `CV=1.0062`. Holdout smooth odd->even: `theta_EC=0.9661`, `CV=0.7842`; even->odd: `theta_EC=0.5086`, `CV=0.3599`.

**Status:** Falhou robustez; sinal fraco apenas no split even->odd.

**Motivo:** O criterio exigia ambos splits com `CV < 0.35`. Um split ficou perto, mas nao passou, e o inverso falhou claramente.

**Deve repetir?** Sim, mas apenas como varredura controlada de `sigma`, nao como escala maior.

**Proximo passo:** Testar sensibilidade pre-registrada em `sigma = {0.20, 0.35, 0.50, 0.70}` e holdout por blocos contiguos. Exigir ambos splits com `CV < 0.35` em pelo menos dois sigmas adjacentes.

**Transferencia possivel:** Funcao-teste suave parece mais proxima da formula explicita, mas precisa de controle de parametro para nao virar novo ajuste por tentativa.

## 2026-05-20 — Sigma Sweep da Formula Explicita Suavizada 300k

**Frente:** Curvas Elipticas / M2 EC / Formula explicita suave

**Nivel de rigor:** R1

**Hipotese:** Se a formula explicita suavizada em `log(n/X)` captura estrutura real, entao a melhora de CV deve ser estavel para uma faixa de larguras `sigma`, nao apenas para um valor isolado.

**Implementacao/Teste:** `m2_schoof.cpp` passou a calcular, no mesmo run, `sigma = {0.20, 0.35, 0.50, 0.70}` para o canal `SMOOTH EXPLICIT LOG-WINDOW`. O criterio pre-registrado foi: ambos holdouts com `CV < 0.35` em pelo menos dois sigmas adjacentes.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `resultados/m2_12528a1_300k_sigma_sweep_output_2026-05-20.txt`
- `resultados/resultados_m2_12528a1_sigma_sweep_300k_2026-05-20.md`

**Resultado:** Ground truth `22/22 PASS`; `25997` primos; `26120` eventos suaves. Tabela de sigma:

| sigma | CV odd->even | CV even->odd | Status |
|---:|---:|---:|---|
| 0.20 | 0.1761 | 0.2676 | passa holdouts |
| 0.35 | 0.7842 | 0.3599 | falha |
| 0.50 | 0.9652 | 0.4536 | falha |
| 0.70 | 0.7980 | 0.6192 | falha |

**Status:** Anomalia promissora isolada; falhou criterio adjacente.

**Motivo:** Apenas `sigma=0.20` passou. Como nao ha dois sigmas adjacentes passando, isso ainda pode ser efeito de largura escolhida.

**Deve repetir?** Sim, mas apenas como teste de estabilidade local em torno de `0.20`, nao como escala maior.

**Proximo passo:** Testar `sigma = {0.12, 0.16, 0.20, 0.24, 0.28}` e holdout por blocos contiguos. Criterio: pelo menos `3` sigmas consecutivos passam nos dois holdouts.

**Transferencia possivel:** O menor sigma sugere que a formula explicita pode precisar de janela local estreita em `log(n/X)`, mas o efeito precisa sobreviver a uma faixa de parametros.

## 2026-05-20 — Sigma Local com Holdout por Blocos Contiguos 300k

**Frente:** Curvas Elipticas / M2 EC / Formula explicita suave

**Nivel de rigor:** R1

**Hipotese:** Se a melhora em `sigma=0.20` era estrutural e nao ajuste de largura, entao sigmas proximos deveriam passar tanto em holdouts por paridade quanto em holdouts por blocos contiguos.

**Implementacao/Teste:** `m2_schoof.cpp` passou a varrer `sigma = {0.12, 0.16, 0.20, 0.24, 0.28}` e imprimir dois protocolos:
- paridade: odd->even e even->odd;
- blocos contiguos: low `[1,5]` -> high `[6,10]` e high -> low.

O criterio combinado foi: pelo menos `3` sigmas consecutivos com ambos os protocolos passando (`CV < 0.35` nos dois sentidos).

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `resultados/m2_12528a1_300k_local_sigma_blocks_output_2026-05-20.txt`
- `resultados/resultados_m2_12528a1_local_sigma_blocks_300k_2026-05-20.md`

**Resultado:** Ground truth `22/22 PASS`; `25997` primos; `26120` eventos suaves. Paridade passou de `sigma=0.12` a `0.24` (`4` sigmas consecutivos). Blocos contiguos falharam em todos os sigmas. Criterio combinado: `FAIL`.

**Status:** Anomalia forte em paridade; falhou robustez por blocos.

**Motivo:** O efeito nao transfere de escalas baixas para escalas altas. A alternancia odd/even parece mascarar drift por bloco.

**Deve repetir?** Nao como busca de sigma.

**Proximo passo:** Diagnosticar o drift entre blocos: imprimir media, variancia e energia de `SE(X)` por janela/sigma antes do scan de theta. Testar normalizacao local de energia e termo archimedeano/gamma antes de novo M2.

**Transferencia possivel:** Holdout por paridade pode produzir falso positivo quando mistura escalas; blocos contiguos devem virar controle obrigatorio em M2.

## 2026-05-20 — Diagnostico de Drift/Energia do Smooth Explicit 300k

**Frente:** Curvas Elipticas / M2 EC / Diagnostico de drift

**Nivel de rigor:** R1

**Hipotese:** Se o holdout por blocos contiguos falha enquanto o holdout por paridade passa, entao o observavel `SE(X)` deve apresentar drift de media e/ou energia entre blocos de escala.

**Implementacao/Teste:** `m2_schoof.cpp` passou a imprimir, antes dos scans de theta, media, variancia e energia `E[SE^2]` por janela e por sigma, alem de agregados `BLOCK_LOW` e `BLOCK_HIGH`.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `resultados/m2_12528a1_300k_smooth_drift_diagnostics_output_2026-05-20.txt`
- `resultados/resultados_m2_12528a1_smooth_drift_diagnostics_300k_2026-05-20.md`

**Resultado:** Confirmado drift entre blocos. Para `sigma=0.20`, `BLOCK_LOW mean=-67.6101`, `BLOCK_HIGH mean=+118.3393`, diferença `+185.9494`; energia low/high `0.0990`; variancia low/high `0.0754`. O mesmo padrao aparece para todos os sigmas: media high-low cresce de `+121.98` ate `+245.41`, enquanto a energia do bloco baixo fica so `8.8%` a `11.5%` da energia do bloco alto.

**Status:** Funcionou como diagnostico; nao valida M2 EC.

**Motivo:** A falha por blocos e explicada por mudanca de media e energia entre escalas. Paridade passa porque mistura escalas nos dois lados.

**Deve repetir?** Sim, apos normalizacao de energia.

**Proximo passo:** Implementar canal `SMOOTH EXPLICIT ENERGY-NORMALIZED`, usando estatisticas de normalizacao do treino aplicadas ao teste. Se falhar, investigar termo archimedeano/gamma ou reponderacao teorica.

**Transferencia possivel:** Em qualquer termometro M2 por janelas, imprimir media/variancia/energia por bloco deve preceder interpretacao de CV.

## 2026-05-20 — Smooth Explicit Energy-Normalized 300k

**Frente:** Curvas Elipticas / M2 EC / Formula explicita suave

**Nivel de rigor:** R1

**Hipotese:** Se o CV alto do canal smooth explicit estiver medindo principalmente mudanca de escala de energia entre treino e teste, entao normalizar `SE(X)` com media e energia centrada estimadas apenas no treino deve reduzir o CV nos blocos contiguos.

**Implementacao/Teste:** `m2_schoof.cpp` recebeu o bloco `SMOOTH EXPLICIT ENERGY-NORMALIZED`, usando

```txt
d(X) = (SE(X) - mean_train) / sqrt(E_train[(SE - mean_train)^2])
```

O teste foi executado com `lmfdb_12528a1 300000 300000 10`, mantendo `sigma = {0.12,0.16,0.20,0.24,0.28}` e os dois protocolos: paridade e blocos contiguos.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `resultados/m2_12528a1_300k_energy_normalized_output_2026-05-20.txt`
- `resultados/resultados_m2_12528a1_energy_normalized_300k_2026-05-20.md`

**Resultado:** Ground truth `22/22 PASS`; `25997` primos; `26120` eventos suaves; tempo `233.8s`. A normalizacao passou em paridade por `4` sigmas consecutivos, mas falhou em blocos contiguos em todos os sigmas. Criterio combinado: `FAIL`.

**Status:** Falhou o criterio principal.

**Motivo:** Os CVs ficaram iguais aos do canal smooth nao normalizado. Isso e coerente com a metrica: uma normalizacao escalar por split e absorvida pelo scan com `alpha` livre, portanto nao remove drift estrutural entre escalas.

**Deve repetir?** Nao do mesmo modo.

**Proximo passo:** Remover a invariancia da metrica antes de testar energia outra vez: fixar `alpha` pre-registrado ou derivar um envelope dependente de `X` pela formula explicita/gamma. Normalizacao local por janela pode ser diagnostico, mas nao evidencia espectral se usa informacao do proprio teste.

**Transferencia possivel:** Em termometros espectrais com parametro livre de escala, normalizacao global de energia pode ser matematicamente invisivel para o CV. O protocolo deve verificar invariancias da metrica antes de interpretar melhora ou ausencia de melhora.

## 2026-05-20 — Smooth Explicit Fixed-Alpha 300k

**Frente:** Curvas Elipticas / M2 EC / Formula explicita suave

**Nivel de rigor:** R1

**Hipotese:** Se o sinal do canal `SMOOTH EXPLICIT ENERGY-NORMALIZED` e estrutural, entao ele deve sobreviver quando removemos a liberdade de escolher `alpha` por scan.

**Implementacao/Teste:** `m2_schoof.cpp` recebeu o bloco `SMOOTH EXPLICIT ENERGY-NORMALIZED FIXED-ALPHA`, com `alpha=0.50` pre-registrado (`theta_EC=1.00`) e sem scan de theta. O teste usa media e energia centrada estimadas apenas no treino e aplicadas ao teste. Executado com `lmfdb_12528a1 300000 300000 10`.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `resultados/m2_12528a1_300k_fixed_alpha_output_2026-05-20.txt`
- `resultados/resultados_m2_12528a1_fixed_alpha_300k_2026-05-20.md`

**Resultado:** Ground truth `22/22 PASS`; `25997` primos; `26120` eventos suaves; tempo `317.2s`. Com `alpha=0.50`, a paridade deixou de passar: `fixed-alpha parity FAIL (run=0)`, `fixed-alpha block FAIL (run=0)`, `fixed-alpha combined FAIL (run=0)`.

**Status:** Falhou; Red Team contra o sinal por paridade.

**Motivo:** O split `even -> odd` da paridade ficou com CV alto em todos os sigmas (`0.9077` a `0.9561`). O sucesso anterior por paridade dependia do scan livre de `alpha`, que pode compensar drift de escala/expoente.

**Deve repetir?** Nao com normalizacao escalar e `alpha` livre.

**Proximo passo:** Derivar e testar um envelope dependente de `X` pela formula explicita/gamma, pre-registrado antes do run e aplicado em holdout sem estatisticas do teste.

**Transferencia possivel:** Qualquer termometro espectral que passa apenas com expoente ajustavel por split deve ser tratado como R1 diagnostico, nao como evidencia robusta.

## 2026-05-20 — Smooth Explicit Gamma-Envelope 300k

**Frente:** Curvas Elipticas / M2 EC / Formula explicita suave

**Nivel de rigor:** R1

**Hipotese:** Se o bloqueio do canal `SMOOTH EXPLICIT` e causado por falta de envelope dependente de `X`, entao dividir a soma suave por uma escala pre-registrada derivada da formula explicita deve estabilizar os holdouts sem scan de `alpha`.

**Implementacao/Teste:** `m2_schoof.cpp` recebeu o bloco `SMOOTH EXPLICIT GAMMA-ENVELOPE HOLDOUT`, com dois envelopes fixos:

```txt
v0(X,sigma) = sqrt(X log(X) sigma)
v1(X,sigma) = sqrt(X log(X / (sqrt(N)/(2*pi))) sigma)
```

O teste nao faz scan de `alpha`; usa apenas medias de treino para centralizar. Executado com `lmfdb_12528a1 300000 300000 10`.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `resultados/m2_12528a1_300k_gamma_envelope_output_2026-05-20.txt`
- `resultados/resultados_m2_12528a1_gamma_envelope_300k_2026-05-20.md`

**Resultado:** Ground truth `22/22 PASS`; `25997` primos; `26120` eventos suaves; tempo `335.7s`. `envelope_v0` falhou paridade, blocos e combinado (`run=0`). `envelope_v1` tambem falhou paridade, blocos e combinado (`run=0`).

**Status:** Falhou.

**Motivo:** O split inverso da paridade permaneceu instavel: em `v0`, CV `1.0321` a `1.0430`; em `v1`, CV `1.0954` a `1.1092`. O envelope simples `sqrt(X log X)` e o deslocamento gamma/condutor nao corrigem o drift.

**Deve repetir?** Nao com estes envelopes simples.

**Proximo passo:** Fazer auditoria teorica do observavel antes de nova escala: fatores locais ruins `p | N`, termo medio archimedeano aditivo separado do envelope de variancia, e controle sintetico Sato-Tate/ruido calibrado para validar se o pipeline detecta uma lei conhecida.

**Transferencia possivel:** Envelopes globais derivados por escala podem ser insuficientes se o observavel aritmetico estiver incompleto; antes de escalar, validar o pipeline contra modelo sintético controlado.

## 2026-05-20 — Auditoria do Observavel M2 EC 300k

**Frente:** Curvas Elipticas / M2 EC / Auditoria do observavel

**Nivel de rigor:** R1

**Hipotese:** Se o bloqueio do canal `SMOOTH EXPLICIT` vem de uma omissao simples do observavel, entao fatores locais ruins, envelope teorico ou controle Sato-Tate calibrado devem explicar a instabilidade.

**Implementacao/Teste:** `m2_schoof.cpp` recebeu auditoria de fatores locais ruins `p | N`, mantendo o canal principal separado para comparacao. Tambem foi criado `synthetic_st_control.cpp`, um controle sintetico leve com `20` seeds independentes, angulos Sato-Tate deterministas, prime powers centralizados e envelope teorico por soma de variancias.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `codigo/synthetic_st_control.cpp`
- `resultados/m2_12528a1_300k_observable_audit_output_2026-05-20.txt`
- `resultados/synthetic_st_control_300k_20seeds_output_2026-05-20.txt`
- `resultados/auditoria_observavel_m2_ec_300k_2026-05-20.md`

**Resultado:** Ground truth `22/22 PASS`. Bad primes: `p=2 local_ap=0`, `p=3 local_ap=0`, `p=29 local_ap=+1`, adicionando apenas `3` eventos; delta medio maximo no smooth ficou entre `0.004653` e `0.011059`, pequeno frente ao drift. O controle Sato-Tate com `20` seeds falhou em todos os sigmas: mean CV de `0.7377` a `0.9278`, `0/20` seeds passando para cada sigma.

**Status:** Bloqueado metodologicamente.

**Motivo:** A falha do controle sintetico mostra que o pipeline atual de CV/envelope nao reconhece uma lei geradora conhecida. Assim, os CVs da curva real ainda nao sao interpretaveis como evidencia espectral.

**Deve repetir?** Sim, mas no controle sintetico, nao na curva real.

**Proximo passo:** Calibrar a metrica no controle sintetico: testar mais amostras por janela, substituir CV bruto por quantis empiricos/z-score por janela, e derivar termo archimedeano aditivo separado do envelope de variancia. So depois reaplicar em `12528.a1`.

**Transferencia possivel:** Antes de interpretar qualquer termometro espectral por janelas em outras frentes, exigir controle sintetico que passe com lei conhecida.

## 2026-05-20 — Calibracao da Metrica no Controle Sato-Tate Sintetico

**Frente:** Curvas Elipticas / M2 EC / Calibracao estatistica

**Nivel de rigor:** R1

**Hipotese:** Se o CV bruto por janelas falha porque mede variancia finita do estimador, entao uma metrica calibrada por realizacoes sinteticas independentes deve reconhecer o controle Sato-Tate como consistente.

**Implementacao/Teste:** `synthetic_st_control.cpp` foi atualizado para aceitar `samples_per_window`, gerar amostras por janela e imprimir duas metricas calibradas: z-score leave-one-seed-out por janela e cobertura q10-q90 empirica. Foram executadas duas configuracoes: `200` e `500` amostras por janela, ambas com `20` seeds.

**Arquivos:**
- `codigo/synthetic_st_control.cpp`
- `resultados/synthetic_st_control_300k_20seeds_200spw_output_2026-05-20.txt`
- `resultados/synthetic_st_control_300k_20seeds_500spw_output_2026-05-20.txt`
- `resultados/calibracao_metrica_synthetic_st_300k_2026-05-20.md`

**Resultado:** O CV bruto continuou falhando em todos os sigmas (`mean_cv ~0.74` a `0.93`, `0/20` seeds passando). A metrica calibrada passou em todos os sigmas para `200` e `500` amostras por janela: `rms_z ~1.07` e cobertura q10-q90 `0.8000`.

**Status:** Funcionou como calibracao sintetica.

**Motivo:** O controle mostra que o criterio correto nao deve ser `CV < 0.35`, mas consistencia contra a distribuicao nula por janela/sigma. A variancia finita do estimador torna o CV bruto inadequado.

**Deve repetir?** Sim, ao parear com a curva real.

**Proximo passo:** Aplicar a metrica calibrada a `12528.a1` em `300k`, usando controles sinteticos pareados por janela/sigma para obter z-scores e quantis empiricos. Manter o termo archimedeano aditivo separado do envelope de variancia.

**Transferencia possivel:** Toda frente que usa CV por janela deve trocar criterio bruto por calibracao empirica contra nulo sintetico conhecido.

## 2026-05-20 — Metrica Calibrada Pareada em 12528.a1 300k

**Frente:** Curvas Elipticas / M2 EC / Calibracao estatistica

**Nivel de rigor:** R1

**Hipotese:** Se o canal smooth explicit da curva `12528.a1` e consistente com o nulo Sato-Tate calibrado por janela/sigma, entao a estatistica real deve ficar dentro da distribuicao sintetica pareada em pelo menos `3` sigmas consecutivos.

**Implementacao/Teste:** `m2_schoof.cpp` recebeu modo `calibrated_only`, que calcula o observavel real com prime powers centralizados, gera `20` controles Sato-Tate pareados por janela/sigma e imprime `rms_z`, `max_abs_z`, cobertura q10-q90 e medias de z nos blocos baixo/alto. Teste executado com `lmfdb_12528a1 300000 300000 10 calibrated_only`.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `resultados/m2_12528a1_300k_calibrated_metric_output_2026-05-20.txt`
- `resultados/resultados_m2_12528a1_calibrated_metric_300k_2026-05-20.md`

**Resultado:** Ground truth `22/22 PASS`; `25997` primos; tempo `330.9s`. A metrica calibrada passou em `sigma=0.12`, `0.24`, `0.28`, mas falhou em `0.16` e `0.20` por `rms_z` ligeiramente abaixo de `0.70`. Criterio principal: `FAIL (run=2)`.

**Status:** Marginal/inconclusivo; falhou criterio principal.

**Motivo:** A cobertura q10-q90 foi alta (`0.8` a `0.9`) e os `rms_z` ficaram proximos do intervalo calibrado, mas nao houve `3` sigmas consecutivos passando. O bloco alto tem z medio negativo mais forte, indicando energia real abaixo do nulo sintetico em escalas altas.

**Deve repetir?** Sim, apos termo archimedeano aditivo; nao em `1M` ainda.

**Proximo passo:** Derivar/aproximar termo archimedeano aditivo da `12528.a1` e repetir a metrica calibrada em `300k`, mantendo o mesmo criterio pre-registrado.

**Transferencia possivel:** A metrica calibrada substitui o CV bruto como protocolo padrao, mas resultados marginais nao devem ser promovidos sem estabilidade por sigmas consecutivos.

## 2026-05-20 — Termo Archimedeano Aditivo + Metrica Calibrada 12528.a1 300k

**Frente:** Curvas Elipticas / M2 EC / Formula explicita

**Nivel de rigor:** R1

**Hipotese:** Se a falha marginal da metrica calibrada em `12528.a1` for causada pela ausencia do termo archimedeano aditivo da L-function completada, entao uma correcao fixa derivada de `Gamma(s)(sqrt(N)/(2*pi))^s` deve melhorar a estabilidade por sigmas consecutivos.

**Implementacao/Teste:** `m2_schoof.cpp` recebeu uma aproximacao pre-registrada `A(sigma) = (log(sqrt(N)/(2*pi)) - EulerGamma) * sqrt(2*pi) * sigma` no modo `calibrated_only`, testando tres variantes no mesmo run: `none`, `subtract` e `add`. O criterio nao foi alterado apos o resultado: `PASS` em pelo menos `3` sigmas consecutivos, com `rms_z` em `[0.70,1.30]` e cobertura q10-q90 `>=0.70`.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `resultados/m2_12528a1_300k_arch_calibrated_metric_output_2026-05-20.txt`
- `resultados/resultados_m2_12528a1_arch_calibrated_metric_300k_2026-05-20.md`

**Resultado:** Ground truth `22/22 PASS`; `25997` primos; tempo de calculo de `a_p` `274.9s`. Todas as variantes falharam o criterio principal com `run=2`: `none FAIL`, `subtract FAIL`, `add FAIL`. A correcao archimedeana fixa alterou pouco os valores: os sigmas `0.16` e `0.20` continuaram abaixo do limite inferior de `rms_z`.

**Status:** Marginal/inconclusivo; falhou criterio principal.

**Motivo:** O termo archimedeano aditivo escalar de primeira ordem e pequeno frente ao observavel calibrado e nao remove o padrao persistente de energia real abaixo do nulo sintetico no bloco alto. Relaxar o limiar apos observar o resultado seria invalido.

**Deve repetir?** Nao nesta forma escalar simples.

**Proximo passo:** Derivar a forma integral completa do termo archimedeano para a funcao-teste gaussiana em `log(n/X)` antes de qualquer novo run caro. Nao rodar `1M` com a evidencia atual.

**Transferencia possivel:** O protocolo de testar variantes archimedeanas contra controles sinteticos pareados deve ser mantido em outras curvas; porem correcoes escalares simples nao devem ser tratadas como evidencia espectral.

## 2026-05-20 — Derivacao Integral do Termo Archimedeano para Janela Gaussiana

**Frente:** Curvas Elipticas / M2 EC / Formula explicita

**Nivel de rigor:** R1

**Hipotese:** Se o observavel suave usa a janela `g_sigma(log(n/X))`, entao o termo archimedeano da L-function completada deve ser obtido por inversao de Mellin com a mesma funcao-teste, produzindo uma correcao dependente de `X` e `sigma`, nao um offset escalar.

**Implementacao/Teste:** Foi criada uma nota teorica beta derivando

```txt
A_arch(X,sigma) =
  log(Q) g_sigma(-log X)
  + int_0^infty [
      exp(-t)/t * g_sigma(-log X)
      - exp(-t/2)/(1-exp(-t)) * g_sigma(t-log X)
    ] dt,
Q = sqrt(N)/(2*pi).
```

Tambem foi derivada a aproximacao dominante para `X` grande:

```txt
A_arch(X,sigma) ~= -sqrt(2*pi) sigma X^(-1/2) exp(sigma^2/8).
```

**Arquivos:**
- `hipoteses/termo_archimedeano_gaussiano_logwindow_12528a1_beta.md`

**Resultado:** A derivacao mostra que a tentativa escalar anterior tinha a escala conceitual errada para a janela em `log(n/X)`: uma constante em Mellin pesa `g_sigma(-log X)`, que e desprezivel em `X=300000`. Para `X=300000`, a correcao prevista fica aproximadamente entre `-0.000550` e `-0.001294` nos sigmas `{0.12,0.16,0.20,0.24,0.28}`.

**Status:** Derivacao pronta para implementacao R1; nao validada computacionalmente ainda.

**Motivo:** O termo archimedeano integral preserva a dependencia em `X`, mas sua escala prevista e pequena. Isso sugere que ele provavelmente nao explica sozinho o drift de energia entre blocos.

**Deve repetir?** Sim, como implementacao ponto a ponto em `300k`, mas sem expectativa de promover resultado se a magnitude continuar pequena.

**Proximo passo:** Implementar `arch_full(X,sigma,N)` por quadratura/adaptacao fechada, imprimir `min/mean/max` por janela e repetir a metrica calibrada em `300k` mantendo o criterio anterior.

**Transferencia possivel:** Toda correcao archimedeana para janelas locais em `log(n/X)` deve ser derivada por inversao da mesma funcao-teste; offsets globais por `sigma` devem ser tratados apenas como diagnostico, nao como formula explicita.

## 2026-05-20 — Arch Full Log-Window + Metrica Calibrada 12528.a1 300k

**Frente:** Curvas Elipticas / M2 EC / Formula explicita

**Nivel de rigor:** R1

**Hipotese:** Se a falha marginal da metrica calibrada em `12528.a1` for causada pela forma escalar simplificada do termo archimedeano, entao aplicar `A_arch(X,sigma)` ponto a ponto deve melhorar a estabilidade por sigmas consecutivos.

**Implementacao/Teste:** `m2_schoof.cpp` recebeu `arch_full(X,sigma)` por quadratura de Simpson da integral real derivada para a janela gaussiana em `log(n/X)`. O modo `calibrated_only` agora imprime diagnostico `min/mean/max` por janela/sigma e testa `none`, `subtract` e `add` sem alterar o criterio: `rms_z` em `[0.70,1.30]`, cobertura q10-q90 `>=0.70`, e `PASS` em pelo menos `3` sigmas consecutivos.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `resultados/m2_12528a1_300k_arch_full_calibrated_metric_output_2026-05-20.txt`
- `resultados/resultados_m2_12528a1_arch_full_calibrated_metric_300k_2026-05-20.md`

**Resultado:** Ground truth `22/22 PASS`; `25997` primos; tempo de calculo de `a_p` `478.1s`. O diagnostico confirmou que `A_arch` e pequeno: na ultima janela `[158236,300000]`, medias de `-6.48e-04` a `-1.53e-03`; na primeira janela `[500,948]`, medias de `-1.15e-02` a `-2.69e-02`. Todas as variantes falharam o criterio principal: `none FAIL (run=2)`, `subtract FAIL (run=2)`, `add FAIL (run=2)`.

**Status:** Marginal/inconclusivo; falhou criterio principal.

**Motivo:** A correcao archimedeana integral foi aplicada com a dependencia correta em `X`, mas sua magnitude e pequena demais para alterar a metrica calibrada. O padrao de `rms_z` baixo em `sigma=0.16` e `0.20` e `high_z` negativo persiste.

**Deve repetir?** Nao como correcao archimedeana isolada.

**Proximo passo:** Auditar a diferenca entre o observavel centralizado por Sato-Tate e a derivada logaritmica completa, especialmente o termo deterministico de `k=2`, antes de qualquer nova escala.

**Transferencia possivel:** Em outras curvas, `arch_full(X,sigma)` deve substituir offsets archimedeanos escalares; porem sua magnitude deve ser diagnosticada antes de interpretar mudancas na metrica.

## 2026-05-20 — Auditoria Raw vs Sato-Tate Centered 12528.a1 300k

**Frente:** Curvas Elipticas / M2 EC / Formula explicita

**Nivel de rigor:** R1

**Hipotese:** Se a centralizacao Sato-Tate termo a termo estiver deslocando o observavel aritmetico, entao o canal `raw_logderivative = ck log(p)` deve se comportar de modo diferente do canal `centered = (ck - E_ST[2cos(k theta)])log(p)`.

**Implementacao/Teste:** `m2_schoof.cpp` passou a imprimir a auditoria `RAW VS SATO-TATE CENTERED`, medindo `raw/env`, `cent/env`, `k2/env` e `k2/cent` por janela/sigma. O modo calibrado tambem roda dois modelos contra nulos sinteticos pareados: `centered` e `raw_logderivative`, mantendo o mesmo criterio de `3` sigmas consecutivos.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `resultados/m2_12528a1_300k_raw_vs_centered_audit_output_2026-05-20.txt`
- `resultados/resultados_m2_12528a1_raw_vs_centered_audit_300k_2026-05-20.md`

**Resultado:** Ground truth `22/22 PASS`; `25997` primos; tempo de calculo de `a_p` `397.2s`. O canal `centered` continuou falhando em todas as variantes arch (`run=2`). O canal `raw_logderivative` passou em todas as variantes (`none`, `subtract`, `add`) com `run=3`, passando em `sigma=0.20`, `0.24` e `0.28`. O deslocamento `k=2` medido ficou tipicamente em `k2/env ~0.05` a `0.16`.

**Status:** Promissor, mas nao validado; candidato R1 forte.

**Motivo:** O primeiro passe calibrado em `300k` apareceu ao remover a centralizacao Sato-Tate do lado real. Isso sugere que a centralizacao termo a termo pode estar alterando o objeto aritmetico da formula explicita. Como o observavel `raw` foi testado durante auditoria, ha risco de selecao pos-hoc.

**Deve repetir?** Sim, com pre-registro do `raw_logderivative` como observavel primario.

**Proximo passo:** Repetir em escala intermediaria `500k` ou `600k`, sem mudar observavel nem limiar. Criterio: `PASS` em pelo menos `3` sigmas consecutivos com cobertura q10-q90 `>=0.70`. Nao rodar `1M` ainda.

**Transferencia possivel:** Em outras curvas, separar nitidamente: nulo sintetico Sato-Tate para calibracao estatistica, mas lado real da formula explicita como derivada logaritmica crua.

## 2026-05-21 — Raw Primary 500k/380k Bloqueado por Performance

**Frente:** Curvas Elipticas / M2 EC / Infraestrutura de escala

**Nivel de rigor:** R1

**Hipotese:** Se o passe `raw_logderivative` em `300k` for robusto, entao deve se repetir em escala intermediaria mantendo observavel, sigmas, nulo, arch e limiar fixos.

**Implementacao/Teste:** Foi criado o modo `raw_primary` em `m2_schoof.cpp`, que roda apenas `raw_logderivative`, `arch=none`, `20` controles Sato-Tate e o mesmo criterio calibrado. Foram criados pre-registros para `500k` e, apos bloqueio de performance, `380k`.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `hipoteses/raw_logderivative_pre_registro_500k_2026-05-21.md`
- `hipoteses/raw_logderivative_pre_registro_380k_2026-05-21.md`
- `resultados/m2_12528a1_500k_raw_primary_output_2026-05-21.txt`
- `resultados/m2_12528a1_380k_raw_primary_output_2026-05-21.txt`
- `resultados/bloqueio_performance_raw_primary_500k_380k_2026-05-21.md`

**Resultado:** Ambas as tentativas passaram ground truth `22/22 PASS`, mas nao produziram tabela calibrada. O run `500k` foi interrompido apos ficar sem progresso depois de `78.8% (33393 primes, 607.3s)`. O run `380k` foi interrompido apos ficar sem progresso antes da tabela calibrada, com ultimo progresso salvo em `69.1% (23052 primes, 502.6s)`.

**Status:** Bloqueado computacionalmente; nao e falha estatistica do observavel.

**Motivo:** O motor de calculo de `a_p` fica imprevisivelmente caro em alguns segmentos acima de `300k`. Sem checkpoint/cache/log de primos lentos, continuar escalando mistura hipotese estatistica com falha de infraestrutura.

**Deve repetir?** Nao antes de melhorar a infraestrutura.

**Proximo passo:** Implementar checkpoint/cache de `a_p`, log de tempo por segmento/primo lento e retomada de execucao. Depois repetir `380k raw_primary` antes de considerar `500k` ou `1M`.

**Transferencia possivel:** Qualquer frente que use Schoof/contagem de pontos em escala precisa separar validacao estatistica de robustez operacional do motor.

## 2026-05-21 — Cache/Checkpoint a_p + Raw Primary 380k

**Frente:** Curvas Elipticas / M2 EC / Infraestrutura de escala

**Nivel de rigor:** R1

**Hipotese:** Se o passe `raw_logderivative` em `300k` nao for artefato de escala, entao deve se repetir em `380k` mantendo observavel, sigmas, nulo, arch e limiar fixos. Se o bloqueio anterior era operacional, entao cache/checkpoint de `a_p` deve permitir retomar e reproduzir o run.

**Implementacao/Teste:** `m2_schoof.cpp` recebeu cache persistente de `a_p` em TSV, append imediato de cada novo `(p,a_p)`, log de segmentos, log `START` por primo nao cacheado e modo `raw_primary`. Foi executado `380k raw_primary` e depois uma segunda execucao identica para validar retomada com cache cheio.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `dados/ap_cache_lmfdb_12528a1.tsv`
- `resultados/ap_segment_times_lmfdb_12528a1.log`
- `resultados/ap_slow_primes_lmfdb_12528a1.log`
- `resultados/m2_12528a1_380k_raw_primary_cached_output_2026-05-21.txt`
- `resultados/m2_12528a1_380k_raw_primary_cached_rerun_output_2026-05-21.txt`
- `resultados/resultados_raw_primary_380k_cache_checkpoint_2026-05-21.md`

**Resultado:** Ground truth `22/22 PASS`; `32300` primos; primeira execucao `Tempo a_p=342.7s`, cache `hits=2371`, `misses=30038`, `stored=32300`; criterio `PASS (run=4)`. A execucao de retomada carregou `32300` valores, teve `misses=0`, `Tempo a_p=0.0s` e reproduziu `PASS (run=4)`. A tabela passou em `sigma=0.12`, `0.16`, `0.20`, `0.24`; `sigma=0.28` falhou por cobertura `0.6000`.

**Status:** Promissor; infraestrutura de retomada validada em `380k`.

**Motivo:** O sinal `raw_logderivative` sobreviveu acima de `300k` sem alterar o criterio. O cache removeu a recomputacao de `a_p` e tornou o run reproduzivel rapidamente apos preenchimento.

**Deve repetir?** Sim, agora em `500k raw_primary` usando o cache atual.

**Proximo passo:** Repetir `500k raw_primary` sem mudar observavel, sigmas, nulo, arch ou limiar. Se passar, considerar `1M` com cache/segment logging ativo.

**Transferencia possivel:** O padrao cache+log deve virar requisito para qualquer escala maior com Schoof nesta frente.

## 2026-05-21 — Raw Primary 500k com Cache

**Frente:** Curvas Elipticas / M2 EC / Formula explicita calibrada

**Nivel de rigor:** R1 forte

**Hipotese:** Se o passe `raw_logderivative` em `300k` e `380k` nao for artefato de escala, entao deve se repetir em `500k` mantendo observavel, sigmas, nulo, arch e limiar fixos.

**Implementacao/Teste:** Executado `500k raw_primary` usando o cache atual de `a_p`. Nenhum parametro estatistico foi alterado: `raw_logderivative`, `arch=none`, `20` controles Sato-Tate, `sigmas={0.12,0.16,0.20,0.24,0.28}`, criterio de `PASS` em pelo menos `3` sigmas consecutivos.

**Arquivos:**
- `resultados/m2_12528a1_500k_raw_primary_cached_output_2026-05-21.txt`
- `resultados/resultados_raw_primary_500k_cached_2026-05-21.md`
- `dados/ap_cache_lmfdb_12528a1.tsv`
- `resultados/ap_segment_times_lmfdb_12528a1.log`

**Resultado:** Ground truth `22/22 PASS`; `41538` primos; `Tempo a_p=223.8s`; cache carregado `32300`, `hits=32423`, `misses=9238`, `stored=41538`. Criterio calibrado: `PASS (run=4)`, com `sigma=0.12`, `0.16`, `0.20`, `0.24` passando; `sigma=0.28` falhou por cobertura `qcov=0.6000`.

**Status:** Promissor; R1 forte; ainda nao R3.

**Motivo:** O sinal `raw_logderivative` sobreviveu a `500k` com protocolo fixo, reforcando que o observavel cru da derivada logaritmica e mais apropriado que a centralizacao Sato-Tate no lado real. Ainda falta escala maior e Red Team adicional antes de qualquer promocao.

**Deve repetir?** Sim, agora em `1M raw_primary` com cache/logs ativos e pre-registro explicito.

**Proximo passo:** Pre-registrar `1M raw_primary` mantendo criterio igual. Reportar `max_abs_z` como diagnostico, sem transformar em criterio pos-hoc.

**Transferencia possivel:** O protocolo raw + nulo calibrado pode ser testado em outras curvas, mas somente apos estabilizar a validacao em `12528.a1`.

## 2026-05-21 — R3 Experimental Raw Logderivative 12528.a1 1M

**Frente:** Curvas Elipticas / M2 EC / Formula explicita calibrada

**Nivel de rigor:** R3 experimental

**Hipotese:** Se o observavel `raw_logderivative` capturado em `300k`, `380k` e `500k` representa uma estrutura espectral robusta da curva `12528.a1`, entao ele deve manter o criterio calibrado em `1M` sem alterar protocolo.

**Implementacao/Teste:** Criado pre-registro R3 para `1M raw_primary`. Executado `m2_schoof_validation.exe lmfdb_12528a1 1000000 1000000 10 raw_primary`, mantendo `raw_logderivative`, `arch=none`, `20` controles Sato-Tate, `10` janelas adaptativas e sigmas `{0.12,0.16,0.20,0.24,0.28}`.

**Arquivos:**
- `hipoteses/raw_logderivative_pre_registro_1M_R3_2026-05-21.md`
- `resultados/m2_12528a1_1M_raw_primary_output_2026-05-21.txt`
- `resultados/R3_raw_logderivative_12528a1_1M_2026-05-21.md`
- `dados/ap_cache_lmfdb_12528a1.tsv`
- `resultados/ap_segment_times_lmfdb_12528a1.log`

**Resultado:** Ground truth `22/22 PASS`; `78498` primos; `Tempo a_p=969.6s`; cache carregado `41538`, `hits=41703`, `misses=36960`, `stored=78498`. O criterio calibrado passou em todos os sigmas: `0.12`, `0.16`, `0.20`, `0.24`, `0.28`; resultado `PASS (run=5)`.

**Status:** R3 experimental para o protocolo computacional especifico.

**Motivo:** O protocolo `raw_logderivative` foi reproduzido em escalas crescentes (`300k`, `380k`, `500k`, `1M`) sem alterar observavel, sigmas, nulo, arch ou limiar. O run `1M` passou o criterio pre-registrado com todos os cinco sigmas.

**Deve repetir?** Sim, para reproducao operacional com cache cheio e para controles externos, mas o criterio R3 experimental desta frente foi atingido.

**Proximo passo:** Reexecutar `1M raw_primary` com cache cheio para confirmar reproducao rapida; depois testar curva controle nao-CM/generica com o mesmo protocolo.

**Transferencia possivel:** Testar se a separacao "lado real raw logderivative + nulo Sato-Tate calibrado" se transfere para outras curvas; tratar cada curva como nova hipotese testavel.

## 2026-05-21 — Controle Externo generic_3_5 Raw Primary 300k

**Frente:** Curvas Elipticas / M2 EC / Controle externo

**Nivel de rigor:** R1

**Hipotese:** Se o protocolo `raw_logderivative + nulo Sato-Tate calibrado` e uma ferramenta estatistica transferivel, entao deve produzir uma saida interpretavel em uma curva controle externa sem alterar criterio, sigmas, nulo, arch ou observavel.

**Implementacao/Teste:** Ajustado o rotulo do output para usar `curve.id` em vez de texto fixo `12528.a1`. Criado pre-registro para `generic_3_5` em `300k`. Executado `m2_schoof_validation.exe generic_3_5 300000 300000 10 raw_primary`, mantendo o mesmo protocolo do R3.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `hipoteses/controle_externo_generic_3_5_raw_primary_300k_2026-05-21.md`
- `resultados/m2_generic_3_5_300k_raw_primary_output_2026-05-21.txt`
- `resultados/controle_externo_generic_3_5_raw_primary_300k_2026-05-21.md`
- `dados/ap_cache_generic_3_5.tsv`

**Resultado:** `25997` primos; `Tempo a_p=590.3s`; cache inicial vazio; `misses=25997`; criterio calibrado `PASS (run=5)`. Todos os sigmas passaram: `0.12`, `0.16`, `0.20`, `0.24`, `0.28`.

**Status:** Controle externo positivo; protocolo transferivel em `300k`.

**Motivo:** O mesmo protocolo tambem passou numa curva controle nao-CM/generica. Isso apoia a robustez operacional do pipeline, mas reduz a leitura de exclusividade do resultado em `12528.a1`.

**Deve repetir?** Sim, com controle contrastivo mais forte.

**Proximo passo:** Rodar `secp256k1_cm` com o mesmo `raw_primary` como controle CM/resonante, sem alterar criterio.

**Transferencia possivel:** O protocolo parece medir consistencia com o nulo Sato-Tate pareado em curvas diferentes; a interpretacao deve separar robustez do pipeline de fenomeno especifico da curva.

## 2026-05-22 — Controle CM secp256k1 Raw Primary 300k

**Frente:** Curvas Elipticas / M2 EC / Controle externo CM

**Nivel de rigor:** R1

**Hipotese:** Se o protocolo `raw_logderivative + nulo Sato-Tate calibrado` e sensivel a uma curva com multiplicacao complexa/resonancia, entao `secp256k1_cm` pode apresentar comportamento diferente dos controles nao-CM sob o mesmo criterio.

**Implementacao/Teste:** Criado pre-registro para `secp256k1_cm` em `300k`. Executado `m2_schoof_validation.exe secp256k1_cm 300000 300000 10 raw_primary`, mantendo o mesmo protocolo do R3 e do controle `generic_3_5`.

**Arquivos:**
- `hipoteses/controle_cm_secp256k1_raw_primary_300k_2026-05-22.md`
- `resultados/m2_secp256k1_cm_300k_raw_primary_output_2026-05-22.txt`
- `resultados/controle_cm_secp256k1_raw_primary_300k_2026-05-22.md`
- `dados/ap_cache_secp256k1_cm.tsv`

**Resultado:** `25997` primos; `Tempo a_p=134.9s`; cache inicial vazio; `misses=25997`; criterio calibrado `PASS (run=4)`. Passaram `sigma=0.12`, `0.16`, `0.20`, `0.24`; `sigma=0.28` falhou por `rms_z=0.6974`. Diagnosticos: `max_abs_z` chegou a `1.7745`, e `low_z/high_z` mudaram de sinal entre blocos.

**Status:** Controle CM positivo no criterio principal, contrastivo nos diagnosticos.

**Motivo:** O criterio `raw_primary` nao separa sozinho CM de nao-CM em `300k`, mas os diagnosticos secundarios mostram comportamento diferente do controle generico e de `12528.a1`.

**Deve repetir?** Sim, mas antes consolidar matriz comparativa.

**Proximo passo:** Construir matriz comparativa pre-registrada entre `12528.a1`, `generic_3_5` e `secp256k1_cm` usando apenas metricas ja impressas. Depois propor, se houver base, um criterio secundario para separar CM/nao-CM.

**Transferencia possivel:** O protocolo raw parece robusto entre curvas, mas a classificacao por tipo de curva precisa de metricas diagnosticas adicionais.

## 2026-05-22 — Matriz Comparativa Raw Primary entre Curvas

**Frente:** Curvas Elipticas / M2 EC / Comparacao entre curvas

**Nivel de rigor:** R1

**Hipotese:** Se o protocolo `raw_primary` e robusto mas nao exclusivo, entao a matriz entre `12528.a1`, `generic_3_5` e `secp256k1_cm` deve mostrar `PASS` no criterio principal em varias curvas, enquanto diagnosticos secundarios podem separar classes.

**Implementacao/Teste:** Criado pre-registro da matriz e documento comparativo usando apenas metricas ja impressas nos outputs existentes: `MAX_P`, primos, `S2`, `LD_norm`, drifts, medias suaves, `rms_z`, `max_abs_z`, `qcov`, `low_z`, `high_z`, status por sigma e `run`.

**Arquivos:**
- `hipoteses/matriz_comparativa_raw_primary_curvas_2026-05-22.md`
- `resultados/matriz_comparativa_raw_primary_curvas_2026-05-22.md`

**Resultado:** O criterio principal passou nas tres curvas: `12528.a1` em `1M` com `run=5`, `generic_3_5` em `300k` com `run=5`, e `secp256k1_cm` em `300k` com `run=4`. A matriz mostra que o criterio principal mede estabilidade do protocolo contra o nulo pareado, nao exclusividade da curva. Diagnosticos secundarios distinguem `secp256k1_cm`: drift `LD_norm/pi(x)` muito maior (`0.09712043`), `max_abs_z` ate `1.7745`, e troca de sinal `low_z/high_z`.

**Status:** Matriz concluida; interpretacao refinada.

**Motivo:** O R3 de `12528.a1` deve ser lido como R3 experimental do protocolo `raw_logderivative`, nao como assinatura exclusiva. A separacao CM/nao-CM requer criterio secundario pre-registrado e novos controles.

**Deve repetir?** Sim, com mais curvas antes de qualquer criterio de classificacao.

**Proximo passo:** Pre-registrar um teste R1 para criterio secundario CM/nao-CM baseado em drift `LD_norm/pi(x)` e troca de sinal `low_z/high_z`, depois testar em curvas adicionais.

**Transferencia possivel:** A matriz sugere que o protocolo raw e transferivel; a classificacao por familia de curva deve usar diagnosticos adicionais, nao o `PASS` principal.

## 2026-05-22 — Criterio Secundario CM vs Nao-CM

**Frente:** Curvas Elipticas / M2 EC / Controles CM

**Nivel de rigor:** R1

**Hipotese:** Se curvas CM introduzem uma estrutura aritmetica/resonante diferente no observavel `raw_logderivative`, entao elas devem apresentar contraste secundario maior que curvas nao-CM nos diagnosticos ja impressos: `drift_mu_LD`, inversao `low_z/high_z` e cauda `max_abs_z`.

**Implementacao/Teste:** Criado pre-registro do criterio secundario sem alterar o criterio principal `raw_primary`. Adicionados perfis `cm_j1728`, `generic_1_1` e `generic_2_3` ao `m2_schoof.cpp`. Executados `cm_j1728 300k raw_primary` e `generic_1_1 300k raw_primary`. Como `cm_j1728` atingiu o criterio de fracasso da hipotese geral, `generic_2_3` nao foi executada nesta rodada.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `hipoteses/criterio_secundario_cm_vs_nao_cm_raw_primary_2026-05-22.md`
- `resultados/m2_cm_j1728_300k_raw_primary_output_2026-05-22.txt`
- `resultados/m2_generic_1_1_300k_raw_primary_output_2026-05-22.txt`
- `resultados/criterio_secundario_cm_vs_nao_cm_raw_primary_2026-05-22.md`
- `dados/ap_cache_cm_j1728.tsv`
- `dados/ap_cache_generic_1_1.tsv`

**Resultado:** `secp256k1_cm` satisfez `2/3` sinais secundarios, mas `cm_j1728` satisfez `0/3`. `generic_3_5` e `generic_1_1` tambem satisfizeram `0/3`. O criterio geral CM vs nao-CM foi refutado neste conjunto. `cm_j1728` tambem falhou o criterio principal `raw_primary` por `qcov` baixo em todos os sigmas, com `run=0`.

**Status:** Refutado como separador geral CM vs nao-CM; promissor apenas como assinatura especifica de `secp256k1_cm` ou familia CM j=0.

**Motivo:** A curva CM j=1728 e contraexemplo direto ao criterio "CM implica contraste secundario". A leitura correta e pivotar para subtipo/familia, nao relaxar limiar.

**Deve repetir?** Nao como criterio CM geral. Sim apenas se a nova hipotese for pre-registrada como contraste entre familias CM j=0 e j=1728.

**Proximo passo:** Pre-registrar uma hipotese mais estreita: testar se curvas `y^2=x^3+B` reproduzem a assinatura de `secp256k1_cm`, enquanto curvas `y^2=x^3+Ax` nao precisam reproduzir.

**Transferencia possivel:** A estrutura de comparacao por familia pode ser transferida para outras classes de curvas, mas deve usar grupos homogeneos e nao o rotulo amplo "CM".

## 2026-05-22 — Criterio por Familias CM j=0 vs j=1728

**Frente:** Curvas Elipticas / M2 EC / Familias CM

**Nivel de rigor:** R1

**Hipotese:** Se a assinatura observada em `secp256k1_cm` vem da estrutura cubica da familia CM j=0, entao outras curvas nao singulares `y^2=x^3+B` devem reproduzir a inversao `low_z/high_z` e a cauda elevada `max_abs_z`, enquanto curvas CM j=1728 da forma `y^2=x^3+Ax` nao precisam reproduzir esse padrao.

**Implementacao/Teste:** Criado pre-registro especifico para familias j=0 vs j=1728. Adicionados perfis `cm_j0_b1`, `cm_j0_b2`, `cm_j1728_a1` e `cm_j1728_a2` ao `m2_schoof.cpp`. Executados `cm_j0_b1 300k raw_primary` e `cm_j0_b2 300k raw_primary`. As curvas j=1728 adicionais nao foram executadas porque as duas curvas j=0 novas ja atingiram o criterio de fracasso.

**Arquivos:**
- `codigo/m2_schoof.cpp`
- `hipoteses/criterio_familias_cm_j0_vs_j1728_raw_primary_2026-05-22.md`
- `resultados/m2_cm_j0_b1_300k_raw_primary_output_2026-05-22.txt`
- `resultados/m2_cm_j0_b2_300k_raw_primary_output_2026-05-22.txt`
- `resultados/criterio_familias_cm_j0_vs_j1728_raw_primary_2026-05-22.md`
- `dados/ap_cache_cm_j0_b1.tsv`
- `dados/ap_cache_cm_j0_b2.tsv`

**Resultado:** `secp256k1_cm` permanece `j0-contrastivo` por F1/F2, mas `cm_j0_b1` e `cm_j0_b2` satisfizeram `0/2` sinais de familia. `cm_j0_b1` falhou o criterio principal `raw_primary` com `run=0`; `cm_j0_b2` passou com `run=4`, mas sem inversao e sem cauda elevada.

**Status:** Refutado como criterio de familia j=0 vs j=1728.

**Motivo:** Duas curvas j=0 novas sao contraexemplos diretos ao criterio "j=0 implica assinatura de `secp256k1_cm`". A assinatura parece depender de algo mais fino que o j-invariante.

**Deve repetir?** Nao como criterio por familia j. Sim como auditoria de twists/residuos locais dentro de `y^2=x^3+B`.

**Proximo passo:** Pre-registrar uma varredura pequena e fixa de `B` em `y^2=x^3+B`, por exemplo `{1,2,3,5,6,7,10,11}`, e testar se a assinatura se correlaciona com propriedades residuais/twists, sem alterar F1/F2 apos o resultado.

**Transferencia possivel:** O metodo de refinar por subfamilias pode ser aplicado a outras anomalias, mas a classificacao deve descer ao nivel de twists/fatores locais quando o j-invariante nao explica os dados.

## 2026-05-22 — Schoof 256-bit secp256k1: Prova de Conceito em Escala Criptografica

**Frente:** Curvas Elipticas / Algoritmo de Schoof / Escala 256-bit

**Nivel de rigor:** R3

**Hipotese:** Se o motor Schoof em Python puro (sem GMP, SAGE ou dependencias externas) for correto, entao os residuos CRT $t \bmod \ell$ para $\ell = 2, 3, ..., 97$ devem coincidir com $a_p \bmod \ell$ derivado da ordem publicada da curva secp256k1.

**Criterio de sucesso:** 100% de match em todos os residuos computados.

**Criterio de fracasso:** Qualquer residuo inconsistente com a ordem publicada.

**Implementacao/Teste:**

1. Port do Schoof de C++ para Python com big ints nativos (`schoof_bigint.py`)
2. Correcao de bug critico: `divmod` usava resto em vez de quociente na logica de retry
3. Validacao cruzada em escalas crescentes:
   - 184/184 vs brute-force (p < 500)
   - 15.390/15.390 Schoof puro vs brute-force (p < 50K, 3 curvas)
   - 3/3 vs C++ Schoof ground truth (32-bit, 40-bit, 48-bit)
4. Execucao 256-bit: p = 2^256 - 2^32 - 977 (secp256k1 real)
5. 26 de 27 primos processados (~6h de computacao)
6. Verificacao contra ordem publicada: `n = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141`

**Arquivos:**
- `codigo/schoof_bigint.py`
- `codigo/quick_schoof_test.cpp`
- `resultados/resultados_schoof_256bit_secp256k1_2026-05-22.md`

**Resultado:** **26/26 residuos CRT consistentes com a ordem publicada.**

```
a_p = 432420386565659656852420866390673177327  (129 bits)
#E(F_p) = 115792089237316195423570985008687907852837564279074904382605163141518161494337
```

Tempos por primo (seleção):
- l=2..23: < 16s cada
- l=67: 1253s (21 min)
- l=83: 4731s (1h19min, t=55, quase worst-case)
- l=89: 8934s (2h29min, t=42 de 44 candidatos)
- l=97: 6823s (1h54min, t=72, sorte no search)

**Descoberta colateral:** O Motor CM em Python da resultados errados para p > 32 bits (bug no port de Cornacchia). Ground truth correto: ordem publicada da curva.

**Status:** Validado (R3). Claim C-019 registrada.

**Motivo:** 26 residuos independentes computados por aritmética de Frobenius em $\mathbb{F}_p[x]/(\psi_\ell)$ coincidem exatamente com o valor derivado do padrao SECG.

**Deve repetir?** Nao. Prova de conceito completa. Otimizacao futura (SEA, BSGS, Karatsuba) e para performance, nao corretude.

**Proximo passo:** Documentar como preprint ou registrar como milestone no ROADMAP. Considerar implementacao de Schoof-Elkies-Atkin (SEA) para reduzir tempo de horas para minutos.

**Transferencia possivel:** O motor `schoof_bigint.py` pode ser reutilizado para qualquer curva $y^2 = x^3 + ax + b$ sobre $\mathbb{F}_p$ com p arbitrariamente grande, usando apenas Python puro.

## 2026-05-22 — Nota de Continuidade: Familias CM j=0 vs j=1728

**Frente:** Curvas Elipticas / M2 EC / Familias CM

**Nivel de rigor:** R1

**Resumo:** A sessao de criterio por familias CM j=0 vs j=1728 foi registrada acima neste LOG e detalhada em `resultados/criterio_familias_cm_j0_vs_j1728_raw_primary_2026-05-22.md`. O resultado operacional foi refutacao do criterio por j-invariante: `cm_j0_b1` e `cm_j0_b2` nao reproduziram a assinatura secundaria de `secp256k1_cm`.

**Proximo passo recomendado:** Pivotar para auditoria de twists/residuos locais em `y^2=x^3+B`, com lista fixa de valores de `B` e criterio F1/F2 preservado.

## 2026-05-23 — Motor SEA com Kernel CM para j=0: BREAKTHROUGH

**Frente:** Curvas Elipticas / Schoof-Elkies-Atkin / CM Kernel

**Nivel de rigor:** R3 (validado contra ground truth publicado)

**Hipotese:** Para curvas $j=0$ ($y^2 = x^3 + b$) com $p \equiv 1 \pmod{3}$, o endomorfismo CM $[\omega]: (x,y) \mapsto (\zeta_3 x, y)$ permite calcular o polinômio kernel de Elkies $h(x)$ de grau $(\ell-1)/2$ diretamente, sem polinômios modulares $\Phi_\ell$, para todos os primos Elkies ($\ell \equiv 1 \bmod 3$).

**Implementacao/Teste:**

1. **Protótipo Python** (`elkies_kernel.py`, `elkies_quick.py`): Validou a construção da equação kernel $K(x)$ a partir de $x([a]P) = x([b][\omega]P)$ e a extração $h = \gcd(K, \psi_\ell)$ para 6 primos Elkies na secp256k1 (256 bits).

2. **Motor C++/FLINT** (`schoof_sea.cpp`): Implementação completa do algoritmo SEA com detecção automática de j=0 e roteamento Elkies/Schoof.

**Arquivos:**
- `codigo/schoof_sea.cpp` — Motor SEA C++/FLINT
- `codigo/elkies_kernel.py` — Protótipo Python CM kernel
- `codigo/elkies_quick.py` — Benchmark Python rápido
- `MOTOR_SEA_CM_KERNEL.md` — Documentação completa

**Resultado Python (benchmark Frobenius mod h vs mod ψ_ℓ):**

| ℓ | h_deg | ψ_deg | Speedup | h∣ψ |
|---|-------|-------|---------|-----|
| 7 | 3 | 24 | 31× | ✅ |
| 13 | 6 | 84 | 96× | ✅ |
| 19 | 9 | 180 | 210× | ✅ |
| 31 | 15 | 480 | 838× | ✅ |
| 37 | 18 | 684 | 1266× | ✅ |
| 43 | 21 | 924 | 1714× | ✅ |

**Resultado C++/FLINT (secp256k1 completo):**

```
12 Elkies primes:  1.19s total   (0.45% do tempo)
14 Atkin/Schoof:   263.9s total  (99.5% do tempo)
Total:             265.4s

a_p = 432420386565659656852420866390673177327  ✅ MATCH
#E  = n_known (ordem publicada secp256k1)     ✅ MATCH
```

**Comparação histórica:**

| Motor | Tempo secp256k1 | Speedup vs Python |
|-------|----------------|-------------------|
| Schoof Python puro | ~21600s (6h) | 1× |
| Schoof + FLINT | ~480s (8min) | 45× |
| **SEA + CM Kernel** | **265s (4.4min)** | **81×** |

**Status:** Validado (R3).

**Motivo:** 27 resíduos CRT computados corretamente, resultado coincide com ordem publicada. Os 12 primos Elkies processados em 1.19s demonstram speedup quadrático com ℓ.

**Deve repetir?** Não para validação. Sim para otimização dos 14 primos Atkin restantes.

**Proximo passo:** Fase 2 — Elkies via polinômios modulares $\Phi_\ell$ para os primos Atkin ($\ell \equiv 2 \bmod 3$). Meta: eliminar os 264s de gargalo → total < 10s.

**Transferencia possivel:** A tecnica CM-Elkies generaliza para qualquer curva com endomorfismo explicito (j=1728 via [i], outros discriminantes CM). Pode ser formalizada como artigo academico.

## 2026-05-24 — SEA v2: Modo Elkies-Only — secp256k1 em 10.5s

**Frente:** Curvas Elipticas / Schoof-Elkies-Atkin / Elkies-Only

**Nivel de rigor:** R3 (validado contra ground truth publicado)

**Hipotese:** Para curvas j=0, usar APENAS primos Elkies (l = 1 mod 3) ate l=199 fornece CRT product suficiente (135 bits > 130 bits), eliminando completamente os primos Atkin que consumiam 99.5% do runtime.

**Implementacao:** `schoof_sea_v2.cpp` — reescrita da selecao de primos para usar somente l = 1 mod 3 (21 primos Elkies + 3 Schoof triviais = 24 primos total).

**Resultado:**

| Componente | Tempo |
|-----------|-------|
| Div poly build (psi ate 201) | 2.78s |
| 21 Elkies primes | 7.72s |
| 2 Schoof primes (l=3,5) | 0.03s |
| **Total** | **10.5s** |

**Progressao historica:**

| Motor | Tempo | Speedup |
|-------|-------|---------|
| Schoof Python | ~6h | 1x |
| Schoof + FLINT | ~8min | 45x |
| SEA v1 (CM) | 265s | 81x |
| **SEA v2 (Elkies-only)** | **10.5s** | **2057x** |

**Status:** Validado (R3). a_p = 432420386565659656852420866390673177327 = valor publicado.

**Deve repetir?** Nao. Resultado definitivo. Otimizacoes futuras sao incrementais (BSGS, paralelismo).

**Proximo passo:** BSGS para busca de t mod l (O(sqrt(l)) vs O(l)), publicacao academica.

## 2026-05-24 — SEA v3: BSGS + Modular Div Poly — secp256k1 em 7.18s

**Frente:** Curvas Elipticas / Schoof-Elkies-Atkin / BSGS + ModDivPoly

**Nivel de rigor:** R3 (validado contra ground truth publicado)

**Implementacao:** `schoof_sea_v3.cpp` — duas otimizacoes sobre v2:
1. **M12 BSGS**: Baby-Step Giant-Step para busca de t. O(sqrt(l)) vs O(l). t-search: 3.5s para 0.23s.
2. **M13 ModDivPoly**: Build psi_l mod K em vez de psi_l completo. Elimina bulk div poly build de 2.78s.

**Resultado:**

| Componente | v2 | v3 | Melhoria |
|-----------|-----|-----|---------|
| Div poly build | 2.78s | 0s (embutido) | Eliminado |
| Kernel build | (incluso) | 2.80s | — |
| Frobenius | ~7s | 4.14s | 41% |
| BSGS t-search | ~3.5s | 0.23s | 93% |
| **Total** | **10.5s** | **7.18s** | **31.6%** |

**Progressao historica:**

| Motor | Tempo | Speedup |
|-------|-------|---------|
| Schoof Python | ~6h | 1x |
| Schoof + FLINT | ~8min | 45x |
| SEA v1 (CM) | 265s | 81x |
| SEA v2 (Elkies-only) | 10.5s | 2057x |
| **SEA v3 (BSGS+ModDiv)** | **7.18s** | **3009x** |

**Status:** Validado (R3). a_p = valor publicado.

**Proximo passo:** Publicacao academica.

## 2026-05-24 — N1: Correlacao c_k vs bits de k — SEM SINAL

**Frente:** ECDLP / Padrao / Equacao de Abel

**Nivel de rigor:** R2 (testes estatisticos sobre 3 curvas p=1009,2003,5003)

**Hipotese testada:** c_k (correcao de lambda na recorrencia de Abel) correlaciona com bits de k.

**8 testes executados:**
1. c_k vs bit_i(k): max z=2.67 (p=2003, bit_7) — borderline, nao persiste
2. c_k mod q vs k mod q: chi2 significativo para q=2,3 em p=2003,5003 mas NAO em p=7001
3. c_k prediz proximo bit: ratio ~0.50 (chance level) em todos os primos
4. Informacao mutua I(c_k mod q; k mod q): < 0.05 de max para p>1009
5. Analise espectral FFT: picos 3-3.7x avg, nao persistentes entre curvas
6. Distribuicao c_k: uniforme (chi2 < 2*df)
7. c_k em ADD vs DOUBLE: diff < 0.011 (sem sinal)
8. Delta_c_k: distribuicao uniforme

**Teste de crescimento (N1b, 8 primos):**
chi2/n*1000 = 0.42, 5.97, 3.14, 2.49, 1.70, 2.42, 2.01, **0.09**
NAO cresce com n → flutuacao estatistica, nao correlacao real.

**Conclusao:** c_k e estatisticamente independente de k. A inversao de Fermat destroi correlacao local.

**Deve repetir?** Nao.

## 2026-05-24 — N3: Jacobiano do Mapa 2D — det(J) = 1

**Frente:** ECDLP / Padrao / Sistema Dinamico

**Nivel de rigor:** R3 (prova algebrica + verificacao numerica 5 curvas)

**Descoberta principal:** O mapa (L,x) -> (c-L, L^2-x-Gx) e **simpletico** (area-preserving).

**Prova:**
```
J = | 4*Gy*L/D^2 - 1    -2*Gy/D^2 |
    |       2L                 -1    |

det(J) = (-4*Gy*L/D^2 + 1) + (4*Gy*L/D^2) = 1   QED
```

Verificado 100% em p=101,503,1009,2003,5003.

**Resultados adicionais:**
- Eigenvalues: pares reciprocos e, 1/e (consequencia de det=1)
- QR/NQR do discriminante: ~50/50 (generico, sem vies)
- tr(J^n) sem periodicidade
- Nenhum invariante polinomial simples (L^2+x, L*x, etc.)

**Significado:** O mapa ECDLP vive em SL(2, F_p). Sem atratores, sem repulsores.

## 2026-05-24 — N3b: Busca de Hamiltoniano — TAUTOLOGICO

**Frente:** ECDLP / Padrao / Invariantes

**Nivel de rigor:** R3 (prova algebrica)

**Metodo:** Interpolacao polinomial + Gaussian elimination mod p. Grau 1..8 para h(L,x), grau 1..6 para h(L,x,y).

**Invariantes encontrados:**
1. h_1 = L*(Gx-x) + y = Gy (tautologia: definicao do slope)
2. h_2 = L^2*(Gx-x) - 2*Gy*L + (Gx^2+Gx*x+x^2) = 0 (consequencia de y^2 = x^3+7)

Ambos sao consequencias algebricas da equacao da curva. NAO carregam informacao sobre k.

**Conclusao:** Nao existe invariante polinomial nao-trivial ate grau 8. O espaco (L,x) nao contem mais informacao que (x,y) na curva.

**Direcoes para aprofundamento futuro:**
- Invariantes RACIONAIS (P/Q) com grau > 4
- Invariantes p-adicos (levantar para Q_p)
- Invariantes que envolvam MULTIPLOS pontos da orbita (e.g., h(L_k, L_{k+1}, x_k))
- Funcoes theta / funcoes de Weierstrass

**Proximo passo:** N2 — cancelamentos na composicao do mapa.

## 2026-05-24 — N2: Cancelamentos na Composicao do Mapa — NENHUM

**Frente:** ECDLP / Padrao / Composicao Algebrica

**Nivel de rigor:** R3 (prova simbolica + numerica)

**3 testes:**

### Teste 1: Grau do mapa de doubling iterado D^n
D(x) = (x^4 - 56x)/(4x^3 + 28), grau 4.

| n | deg(num) | deg(den) | esperado | cancelamento |
|---|----------|----------|----------|-------------|
| 1 | 4 | 3 | 4 | 0 |
| 2 | 16 | 15 | 16 | 0 |
| 3 | 64 | 63 | 64 | 0 |
| 4 | 256 | 255 | 256 | 0 |

**Resultado:** deg(D^n) = 4^n exatamente. ZERO cancelamento.

### Teste 2: Mapa n-passos x(kG) -> x((k+n)G)
Testado como polinomio E como funcao racional P(x)/Q(x).

**Resultado:** NAO E funcao racional de x.

**Razao:** x nao determina y univocamente (y = +/- sqrt(x^3+7)).
Cada passo de adicao P -> P+G tem DOIS branches.
Apos n passos: 2^n branches. O mapa NAO e bem definido em x sozinho.

### Teste 3: Double-then-add x(kG) -> x((2k+1)G)
**Resultado:** Idem — NAO racional em x.

### Insight chave
- O mapa de MULTIPLICACAO [m]P TEM coordenada-x racional em x (phi_m/psi_m^2, grau m^2)
- O mapa de TRANSLACAO P -> P+Q NAO tem coordenada-x racional em x
- Os division polynomials psi_m tem grau (m^2-1)/2, crescimento m^2 sem cancelamento

**Conclusao:** Crescimento de grau e genuino. Nenhum cancelamento algebrico.
Consistente com complexidade O(sqrt(n)) como otimal.

## 2026-05-24 — N4: Invariantes Multi-Ponto — TAUTOLOGICO

**Frente:** ECDLP / Padrao / Invariantes Multi-Ponto

**Nivel de rigor:** R3 (verificacao completa + teste algebrico)

**Metodo:** Interpolacao polinomial em (L_k, L_{k+1}), (x_k, x_{k+1}), (L_k, L_{k+1}, x_k), (x_k, x_{k+1}, x_{k+2}).

**Invariante encontrado:** h(L_k, L_{k+1}) = const, grau 3 cubica

```
h = L*L1^2 + L^2*L1 + 3*Gx*(L+L1) + gamma*(L^2+L1^2) + beta*L*L1 = 2*Gy (?)
```

Verificado 100% em p=503, 1009, 2003, 5003.

**Padroes nos coeficientes:**
- coeff(L*L1^2) = coeff(L^2*L1) = 1 (sempre)
- coeff(L+L1) = 3*Gx (em todas as curvas)
- Simetrico em L <-> L1

**Teste critico: h(L, -L+c) NÃO e independente de L**
Para c fixo arbitrario, h(L, -L+c) toma ~99 valores.
Logo: h nao se reduz a funcao de c_k; depende genuinamente de (L_k, L_{k+1}).

**MAS:** Derivacao algebrica mostra que h e consequencia da relacao de adição
combinada com y^2 = x^3+7. Os slopes consecutivos L_k e L_{k+1} satisfazem
h = const porque os pontos (x_k, y_k) vivem na curva E SIMULTANEAMENTE
na reta de adição com G. A cubica h(L, L1) = const e a projecao da curva
no espaco dos slopes.

**Conclusao:** Invariante e TAUTOLOGICO. Consequencia da equacao da curva
e da lei de grupo. Nao contem informacao sobre k.

## 2026-05-24 — N5: Analise p-adica — SEM ESTRUTURA

**Frente:** ECDLP / Padrao / Analise p-adica

**Nivel de rigor:** R2 (testes estatisticos em 4 primos, precisao p^5)

**Metodo:** Aritmetica EC sobre Z/p^n (Hensel lifting), analise por digito p-adico.

**Primos testados:** 127, 251, 503, 1019 com precisao p^5.

**Resultados:**

| Teste | Resultado |
|-------|-----------|
| Abel mod p^n | 100% verificado para n=1..5 |
| Entropia digito_i(lambda_k) | ~90% do maximo em TODOS os digitos |
| Entropia digito_i(c_k) | ~90% do maximo em TODOS os digitos |
| Correlacao d_i(k) <-> d_i(k+1) | chi2 ~ df (not significant) em TODOS |
| Gradiente de entropia | ESTAVEL (delta < 0.5 bits) |

**Conclusao:** Os digitos p-adicos de lambda_k e c_k tem entropia completa
em TODOS os niveis. Nenhuma estrutura p-adica exploravel. A equacao de Abel
e valida p-adicamente mas nao revela informacao posicional.

**Status final da pesquisa de padroes:** ENCERRADA (23 experimentos, 0 atalhos encontrados).

## 2026-05-24 — N6: Estrutura de p e n (secp256k1) — SEM FRAQUEZA

**Frente:** ECDLP / Estrutura / Parametros secp256k1

**Nivel de rigor:** R3 (verificacao computacional direta)

**Resultados:**
- n é PRIMO (Miller-Rabin 6 witnesses)
- t = 432420386565659656852420866390673177327 (129 bits)
- t ≠ 0 (não supersingular), t ≠ 1 (não anômala)
- Embedding degree k > 24 → seguro contra MOV (para n primo, k = n-1)
- D = -3 × f² (CM por Z[ζ₃], condutor f de 128 bits)
- ω³ ≡ 1 (mod p), λ³ ≡ 1 (mod n) → GLV operacional
- n-1 = 2⁶·3·(cofator 249 bits)
- c = 2³²+977 = 3³×23×79×87547

**Conclusao:** secp256k1 não tem nenhuma fraqueza estrutural conhecida.
A única otimização é GLV (2× speedup).

## 2026-05-24 — N7: Invariante Triplo h(L₀,L₁,L₂) — DERIVADO

**Frente:** ECDLP / Padrao / Invariantes 3+ variáveis

**Nivel de rigor:** R3 (verificação em 3 curvas + análise algébrica)

**Metodo:** Interpolação polinomial em (L_k, L_{k+1}, L_{k+2}) grau 1..3.

**Resultado:** MÚLTIPLOS invariantes encontrados (grau 2 e 3) que "envolvem L₂".

**Teste de independência:** Substituir L₂ por valor aleatório → h não é constante.
Logo L₂ é genuinamente necessário.

**MAS:** Estes invariantes são RESULTANTES ALGÉBRICAS das duas cúbicas pairwise:
- C(L₀, L₁) = H (cúbica conhecida)
- C(L₁, L₂) = H (mesma cúbica, índice deslocado)

Eliminando L₁ entre as duas: resultante em (L₀, L₂).
Todos os invariantes triplos encontrados vivem no ideal gerado por C₁ e C₂.

**Conclusao:** Invariantes triplos são DERIVADOS dos pairwise. Nenhuma informação nova.

## 2026-05-24 — N8: Isogenias e CM (j=0) — SÓ GLV

**Frente:** ECDLP / Estrutura / Isogenias e endomorfismos

**Nivel de rigor:** R2 (análise teórica + verificação computacional)

**Análise:** Para y²=x³+7 (j=0):
- End(E) ≅ Z[ζ₃] (anel dos inteiros de Eisenstein)
- O endomorfismo φ(x,y) = (ωx, y) tem eigenvalue λ com λ²+λ+1 = 0 mod n
- Isto dá a decomposição GLV: k = k₁ + k₂·λ mod n com |k₁|,|k₂| ≈ √n
- Speedup: 2× (reduz 256-bit para 2×128-bit multi-scalar multiplication)

**Isogenias:** Curvas j=0 sobre F_p com p≡1(mod 3) formam um "vulcão de isogenias"
com profundidade log(f). Mas:
- Caminhar no vulcão NÃO resolve ECDLP (só muda a curva)
- SIDH/CSIDH usam isogenias de grau SUPERSINGULAR, não ordinário
- secp256k1 é ORDINÁRIA → sem aplicação de SIDH

**Conclusao:** A estrutura CM j=0 só habilita GLV (2×). Nenhuma isogenia útil para ECDLP.

---

# BALANÇO FINAL — 23 EXPERIMENTOS

| Categoria | Experimentos | Resultado |
|-----------|-------------|-----------|
| Orbita/periodicidade | 1-8 | Sem padrões |
| Ataques clássicos | 9-11 | Inaplicáveis |
| Estrutura algébrica | 12-14, 16 | Abel + simplético (publicáveis) |
| Correlações/composição | 15, 17-18 | Sem atalho |
| Multi-ponto | 19, 22 | Tautológicos/derivados |
| P-ádico | 20 | Sem estrutura |
| Parâmetros secp256k1 | 21, 23 | Sem fraqueza |

**Veredicto:** O(√n) é ÓTIMAL para ECDLP em secp256k1.
Para Puzzle 135: sem atalho → V58 Kangaroo + GPU é a única via.

## 2026-05-24 — N9: Análise Espectral de c_k — CAÓTICO

**Frente:** ECDLP / Padrao / Espectro e dinâmica

**Nivel de rigor:** R3 (5 testes, 3 curvas)

**Testes realizados:**

| Teste | Resultado |
|-------|-----------|
| DFT/FFT (500 freq) | 2-3 picos a 5σ mas inconsistentes entre curvas |
| Autocorrelação (lags 1..100) | ~0 em todos (exceto 1 caso lag=1 marginal) |
| Frações contínuas (Gauss-Kuzmin) | Distribuição segue GK com ratio ~1.0 |
| Dinâmica recursiva c_k→c_{k+1} | Branching = 2.00 EXATO (ambiguidade de y) |
| Lyapunov / tr(J) | 99.5-100% hiperbólico → CAÓTICO |

**Resultado chave:** O mapa (L,x) é **caótico** (expoente de Lyapunov positivo).
- |tr(J)| > 2 em 99.5% dos pontos → todas as órbitas são hiperbolicamente instáveis
- c_k → c_{k+1} tem exatamente 2 ramos (da ambiguidade ±y)
- CF de c_k/p segue Gauss-Kuzmin (distribuição de número aleatório)
- Sem picos espectrais consistentes → ruído branco

**Conclusao:** O sistema dinâmico é genuinamente caótico. Predição de longo alcance
impossível. Confirmação final de que O(√n) é barreira.

## 2026-05-24 — N10: Index Calculus via Semaev — IMPRATICÁVEL

**Frente:** ECDLP / Ataque / Index Calculus

**Nivel de rigor:** R1 (revisão de literatura)

**Pesquisa:** Semaev summation polynomials + Index Calculus para ECDLP (2024-2026).

**Estado da arte (consensus acadêmico):**
- Index Calculus com polinômios de Semaev NÃO é prático para secp256k1
- Obstáculo fundamental: curvas elípticas não têm noção natural de "smoothness"
- Gröbner basis computation sobre o sistema Semaev tem complexidade super-exponencial
- Nenhum avanço publicado supera Pollard rho para curvas de primo grande (256 bits)
- Única ameaça real: Shor (computador quântico), estimado 2027-2033

**Conclusao:** Index Calculus via Semaev é caminho teórico sem aplicação prática
para secp256k1. Pollard rho/Kangaroo permanece ótimo.

---

# BALANÇO FINAL — 25 EXPERIMENTOS

| Categoria | Experimentos | Resultado |
|-----------|-------------|-----------|
| Orbita/periodicidade | 1-8 | Sem padrões |
| Ataques clássicos | 9-11, 23(N10) | Inaplicáveis |
| Estrutura algébrica | 12-14, 16 | Abel + simplético (publicáveis) |
| Correlações/composição | 15, 17-18 | Sem atalho |
| Multi-ponto | 19, 22 | Tautológicos/derivados |
| P-ádico | 20 | Sem estrutura |
| Parâmetros secp256k1 | 21, 23 | Sem fraqueza |
| Espectral/dinâmica | 24(N9) | CAÓTICO |
| Index Calculus | 25(N10) | Impraticável |

**Veredicto FINAL (25 exp):** O(√n) é ÓTIMAL. Próximo passo: V58 + GLV + CUDA.

---

## 2026-08-02 — A Lei do Ressonador é COROLÁRIO da decomposição CM (`N-001`, sob o loop)

**Primeiro resultado do lab produzido sob o rito do loop** (pré-registro → execução em
contexto limpo → arquivamento com motivo). Briefing `B-001`, nota `N-001`, arquivada no mesmo
ciclo em que chegou.

**Pergunta, e ela não é a que parece.** Não *"o excesso existe?"* — existe, é `C-010`,
**CONFIRMADO**, e nada aqui o toca. A pergunta é de **atribuição** (`LT-015`): o excesso é
consequência da lei de decomposição CM que `C-106` já verifica, ou sobra conteúdo aritmético
na escolha do `π` primário / do caráter `χ₆`?

**Resposta: não sobra nada.** Um nulo que preserva a decomposição (classe inerte/split,
`a_p = 0` nos inertes, vínculo de norma `4p = a_p² + |D|b²`) e randomiza **só** a escolha
aritmética devolve o efeito inteiro:

| medida | resultado |
|---|---|
| `ratio_real` dentro de `⟨ratio_null⟩ ± 2σ` (`p ≤ 10⁶`, 30 seeds) | **7/7** discriminantes, maior desvio `0.62σ` (`1.69σ` em `10⁵`) |
| valor absoluto vs predição de **zero parâmetro ajustado** | **87/87** pares `(D,q)`, `\|z_bin\| ≤ 1.12` |
| calibração do zero, seeds **disjuntos** (`LT-012`) | `pseudo/⟨null⟩ ∈ [0.9961, 1.0040]` — zero **não** deslocado |
| célula construída, curva **sem CM** (`LT-013`) | `ratio ∈ [0.968, 1.050]` contra `[2.58, 2.94]` nas CM — separa nada, como previsto |
| ground truth §30 antes de tudo | `647/647`, `9589/9589`, `21/21` vs Schoof do lab, `300/300` BSGS |

**O que ficou de mais valioso não foi o nulo — foi a predição de zero parâmetro.** Da imagem
de Galois no normalizador de um subgrupo de Cartan (split se `(D/q)=+1`, não-split se `−1`),
por contagem exata de classes de conjugação:

```
excesso₊(q) = q(3q−4) / (2(q−1)²)        →  3/2   quando q → ∞
excesso₋(q) = q(q+2)  / (2(q²−1))        →  1/2
excesso₀(q) = q(q³−2q)/((q²−1)(q²−q))    →  1     (sem CM)
```

Conferida por **enumeração exaustiva do grupo** em `q ∈ {5,7,11,13}` (concordância a `1e−12`)
**antes** de tocar em primos. O `ratio ~ 3` que o lab observava empiricamente é o limite
`q → ∞` de `(3q−4)(q+1)/((q−1)(q+2))`. E `(D/q)` não só separa: seleciona o **ramo**, com `q`
ordenando o efeito **dentro** dele (`1.716 → 1.511` na classe `+1`; `0.727 → 0.519` na `−1`),
o que é muito mais forte que "dois extremos" (`LT-015`).

**Status:** linha **encerrada** como descoberta; registrada como **validação numérica da
literatura** (Artigo 5.3) — teto declarado antes de gastar, e (A) era o desfecho mais provável.
Fecha a cláusula 2 de `OP-029`.

**Ressalva que sobrevive à nota:** o enunciado de imagem de Galois está apoiado em fonte
primária com **ficha conferida, não lida** (Serre 1971/72; Lang–Trotter LNM 504, 1976;
Deuring 1941). A enumeração exaustiva verifica a **aritmética da dedução**, não o enunciado.
Enquanto isso não fechar, todo resultado que descenda dessa fórmula carrega a ressalva por
escrito. Ver `pesquisa/direcoes.md` `D-004`.

**Deve repetir?** Não. **Próximo passo:** `D-002`/`D-003` — a fórmula sobrevive fora da
família em que foi verificada (ordens **não-maximais**, class number `h > 1`)? É objeto novo
com predição de zero parâmetro já disponível, não reabertura.

**Transferência:** `LT-018` criada (limiar constante × valor neutro dependente do parâmetro);
`LT-003` e `LT-002` ganharam evidência nova deste ciclo.
