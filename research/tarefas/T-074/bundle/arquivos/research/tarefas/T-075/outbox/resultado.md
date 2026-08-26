---
id: T-075:outbox:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-075
ator: agente-1
criado_em: 2026-08-20
---

# T-075 — resultado

**Estado de execução:** `falhou`, pelo critério de morte pré-registrado, segunda metade.
**Rigor alcançado:** R2 (igualdade exata em inteiros sobre dado congelado e reproduzido por
segundo ator; sem enumeração própria de órbitas).

`falhou` aqui significa **apenas** que o critério de morte pré-registrado disparou. Não é
claim, não é promoção, e a leitura de mérito é do `revisor-critico`.

---

## 1. Hipótese, predição e critérios (§2 do papel, escritos antes de rodar)

- **Hipótese:** se as formas fechadas `T_O(p)` medidas em T-053 e `c4(P_p)` de C-074 dependem
  do mesmo invariante aritmético de `p`, então existe transformação explícita levando uma na
  outra, porque ambas seriam a mesma função a menos de normalização.
- **Predição:** ao reescrever as duas na mesma parametrização e comparar por igualdade exata
  em inteiros nos 7 primos do gate, espera-se ou (a) um fator `λ(p)` que iguale as duas, ou
  (b) um invariante que as separe.
- **Critério de sucesso:** apoiada se existir `λ(p) ≠ 0` com `λ(p)·c4(P_p) = T_O(p)`.
- **Critério de morte (o da `tarefa.md`, verbatim, não reescrito):** falha se existir
  transformação explícita levando uma forma na outra; falha também se, para as 29, nenhuma
  redução existir **e** as formas diferirem em invariante independente de normalização.
- **Modelo nulo:** dispensado por escrito pela montagem (§5 das `instrucoes.md`). Não
  introduzi nenhum ajuste com grau de liberdade — toda verificação abaixo é igualdade exata
  em inteiros contra valor congelado. A dispensa continua válida.

Fonte de todo número deste documento: `outbox/codigo/verifica.js`, saída completa em
`outbox/tabelas/saida_verificacao.txt`. Rodado com `node v26.7.0` em
`node outbox/codigo/verifica.js`, exit 0, **0 falhas**. Os dados de entrada estão embutidos
no script **verbatim** de `bundle/instrucoes.md` — nenhuma leitura fora do bundle.

---

## 2. Ground truth primeiro (§3 do papel)

O programa confere C-074 contra contagem direta de 4-cliques em `P_p` (força bruta
`O(p^4)`) **antes** de qualquer álgebra. `verifica.js` bloco 0, 11 primos
(`13,17,29,37,41,53,61,73,89,97,101`):

| grafia | fonte congelada | reproduz a força bruta |
|---|---|---|
| `c4 = p(p-1)/1536·[(p-9)² - 4b²]` | `preprint_paley_clique_ramsey.tex:351` | **11/11** |
| `c4 = p(p-1)/1536·[p² - 20p + 81 + 2u]` | mesma linha, forma em `u` | **11/11** |
| `c4 = p(p-1)/384·[(p-5)(p-9) + 12u]` | `FORMULA_C5_FROBENIUS.md:169` | **0/11** |

O CONFLITO 1 da montagem se confirma por medição independente, e com a mesma direção: a
grafia do `FORMULA_C5_FROBENIUS.md` devolve não-inteiro em 10 dos 11 e `37,375` contra
`c4 = 0` em `p = 13`. A leitura autoritativa usada daqui em diante é a do preprint. **Não
corrigi o `FORMULA_C5_FROBENIUS.md`** — não é minha autoridade; a correção está proposta em
`outbox/propostas.md`.

---

## 3. A transformação de parametrização existe, é explícita e é exata

Este é o CONFLITO 2, e a resposta é de uma linha.

Em C-074: `p = a² + b²`, `a` ímpar, `b` par, `a > 0`, e `u_C = a² − b²` (com sinal).
Em T-053: `p = u² + v²`, `u` ímpar, base de ajuste em `u²`.

`a` e `u_T` são o **mesmo** objeto — o membro ímpar do par, único a menos de sinal. Logo
`u_T² = a²`, e como `b² = p − a²`:

> **`u_C = 2·u_T² − p`**  (equivalentemente `u_T² = (p + u_C)/2`)

Verificação (`verifica.js` bloco 1):

- **6/6** contra a única amostra congelada do `u` **com sinal**
  (`FORMULA_C5_FROBENIUS.md:151-156`, `p = 5,41,97,101,293,997`): `p=101 → −99`,
  `p=97 → +65`, `p=997 → +925`, todos batendo;
- **20/20** contra a lista `u² por primo` congelada em
  `saida_modelo_p_u.txt [MODELO_p_u2_AJUSTADO_EM_16_PRIMOS_PREDIZENDO_4_CEGOS]`.

O símbolo `u` era homônimo; o objeto por trás dele não é independente. Isso responde a metade
da pergunta da tarefa e **não** é a metade decisiva — ver §6.

---

## 4. As 29 órbitas, fatoradas — e as duas famílias do CONFLITO 3

Reescrevendo os coeficientes congelados de `modelo_p_u2.csv` em `u_C`, as 29 fatoram, e o
tamanho da órbita `|O|` sai como fator linear:

| família | órbitas | forma fechada em `u_C` | forma em `u_T` |
|---|---|---|---|
| **A** | 24 | `T_O = −2·|O|·(p−5)·(u_C + 2)` | `T_O = 2·|O|·(p−5)·(p − 2 − 2u_T²)` |
| **B** | 5 — `28, 221, 226, 550, 563` | `T_O = 2·|O|·(p−4)·(p−5)·u_C` | `T_O = 2·|O|·(p−4)·(p−5)·(2u_T² − p)` |

Verificação (`verifica.js` bloco 2 e 3), toda por igualdade exata em inteiros:

- os coeficientes congelados reproduzem os 7 `T_O` medidos de `gate_orbitas_s1_311.csv`:
  **29/29 órbitas, 7/7 primos cada** — a recontagem do bundle bate;
- as duas formas fechadas acima reproduzem os mesmos valores: **29/29 órbitas, 7/7 primos**;
- a partição é **24 + 5**, e as 5 são exatamente `28, 221, 226, 550, 563` — o que `OP-239` e
  o CONFLITO 3 mediram, confirmado de forma independente;
- na família A, `c = 2·|O|` em **24/24** órbitas;
- nos **4 primos cegos** (`173,181,193,197`, enumerados DEPOIS da hipótese de T-053), as
  formas acertam **12/12** valores, cobrindo uma órbita de cada família.

**Isto fecha o CONFLITO 3 pelo lado que a montagem deixou aberto.** As 5 órbitas que não
cabiam na base de 6 termos **têm** forma fechada — a base de 10 termos era a base errada para
ler o objeto, não sinal de ausência de forma. A frase da `tarefa.md` (`T_O = c(p−5)(p−2−2u²)`
para "as 29") permanece falsa para as 5, exatamente como `OP-239` registrou, e a correção não
é acrescentar termos: é trocar de família.

---

## 5. Anomalias (§7 do papel — reportadas antes de interpretar)

`verifica.js` bloco 7.

**A1 — as 29 formas colapsam em 2.** Dividindo `T_O` por `|O|`, a assinatura nos 7 primos
assume **2 valores distintos** nas 29 órbitas. Esperado: 29 formas independentes, ou ao menos
tantas quantas as constantes `c ∈ {96,48,24,12}` sugeriam. Observado: duas. É estranho porque
o tamanho da órbita não é quantidade aritmética — e mesmo assim divide exatamente.
*Teste que distingue bug de fenômeno:* recomputar `T_O` para órbitas fora das 29 (as 190 que
falham o gate, e as 7 restantes das 36) e ver se `T_O/|O|` continua colapsando. Não está no
bundle; proposto em `outbox/propostas.md`.

**A2 — `|O|` não determina a família.** `|O| = 6` aparece nas duas (órbita 28 → B, órbita
566 → A).

**A3 — o grau não determina a família.** Os graus `5, 6, 9, 10` aparecem nas duas. Portanto
nenhum dos dois rótulos congelados explica a partição 24/5; o que separa as famílias não está
medido.

**A4 — a família B não tem parte polinomial em `p` sem `u_C`.** `ρ[B] = 0` nos 7 primos
(§6). As 5 órbitas são `polinômio(p) × u_C` puro. Não há nada no bundle que preveja isso.

**A5 — a família B carrega um fator `(p−4)` que a A não tem.** T-053 §7.3 explica o fator
`(p−5)` (o gate `mod (p−5)` é detector de divisibilidade por `(p−5)`, com concordância de
100 % em 439 órbitas). Ele **não** explica `(p−4)`. Registrado, não interpretado.

---

## 6. O invariante que separa — e os dois que o critério nomeia e que não separam

Escrevendo `1536·c4(P_p) = p(p−1)(p²−20p+81) + 2p(p−1)·u_C`, as três formas são **afins em
`u_C`**, `F = A(p) + B(p)·u_C` com `B ≠ 0`. Todas vivem no mesmo módulo de posto 2
`Z[p]·1 ⊕ Z[p]·u_C`.

Normalizar é multiplicar por `λ(p) ≠ 0`. Sob isso, `ρ(F) := A(p)/B(p) ∈ Q(p)` é **invariante**
— e é o invariante independente de normalização que a segunda metade do critério de morte
exige. Medido em 7/7 primos (`verifica.js` bloco 4):

| forma | `ρ` |
|---|---|
| `c4(P_p)` (C-074) | `(p² − 20p + 81)/2` — grau 2 em `p` |
| família A (24 órbitas) | `2` — constante |
| família B (5 órbitas) | `0` |

Três elementos distintos de `Q(p)`. Logo **não existe `λ(p) ≠ 0`** com `λ(p)·c4(P_p)` igual a
qualquer das duas famílias — nem entre as duas famílias.

**Os dois invariantes que o critério nomeia não servem, e isso precisa ficar escrito**
(`verifica.js` bloco 5): grau em `u` é `1` em `u_C` e `2` em `u_T` nas **três** formas; a
dependência do sinal muda com o sinal de `u_C` nas três e não muda com o sinal de `u_T` em
nenhuma — este último por identidade algébrica, já que `u_C = 2u_T² − p` é par em `u_T`, e
não por medição independente. `ρ` é invariante diferente dos dois nomeados; o critério diz
"como o grau em `u` ou a dependência do sinal", e li "como" como exemplo, não como lista
fechada.

**A relação afim existe e não é redução** (`verifica.js` bloco 6). Resolvendo
`T_O = α(p)·c4(P_p) + β(p)` para a família A:

```
α(p) = −1536·|O|·(p−5) / (p(p−1))        β(p) = |O|·(p−5)·(p² − 20p + 77)
```

reconstrói `T_O` em **7/7** primos, e `α(p)` **não é inteiro em 0/7** deles. Lendo a
expressão: `deg(p(p−1)) = 2 > deg(p−5) = 1` e os fatores são coprimos em `Q[p]`, logo `α` não
é polinômio e a relação não é normalização. Ela também é automática: **qualquer** par de
formas afins no mesmo `u_C` se relaciona assim, porque o módulo tem posto 2. Uma relação que
vale para todo o módulo não distingue nada e não é evidência de redução.

---

## 7. Veredito contra o critério de morte

O critério tem duas metades e **as duas terminam em `falha`**. O veredito não depende de qual
leitura se adote, e isso é o que o torna robusto:

- **primeira metade** — "existir transformação explícita levando uma forma na outra". Existe
  transformação explícita entre as **parametrizações** (§3, `u_C = 2u_T² − p`, exata, 26/26
  pontos). Se alguém contar a relação afim de §6 como "transformação entre formas", esta
  metade dispara;
- **segunda metade** — "nenhuma redução existir **e** as formas diferirem em invariante
  independente de normalização". Nenhuma redução por normalização existe, e `ρ` as separa
  (§6). Esta metade dispara.

Pelo que foi medido, a segunda é a leitura sustentada: a relação afim de §6 não é redução, é
pertinência ao mesmo módulo de posto 2. A conclusão que o próprio critério prescreve para esta
metade é **"são objetos distintos e a colisão é só de método"**.

**Uma ressalva que não pode ser omitida, e que qualifica essa frase.** A colisão medida é mais
funda do que "método": `T_O` e `c4(P_p)` dependem de `p` através do **mesmo invariante
aritmético** `u_C = a² − b²`, com o **mesmo grau 1**. Isso é colisão de *objeto de
dependência*, e a montagem estava certa em reabrir por FORMA o que a busca por SÍMBOLO tinha
fechado — o portão anterior (`STV-ESTADO`, 01/ago) leu "objeto vizinho, não o mesmo" por
símbolo, e por forma o parentesco é real ainda que a igualdade não seja. Escrever apenas "só
de método" subdeclararia o que foi medido; escrever "é o mesmo objeto" contradiria `ρ`. As
duas frases juntas são o resultado.

---

## 8. Limitações e o que ficou fora

1. **Não enumerei órbita nenhuma.** Todos os `T_O` são valores congelados de T-053, que está
   `em_revisao`, com veredito próprio `inconclusivo` e `RC-T-053` **aberta** (severidade
   `maior`) contra si. O que este resultado estabelece é álgebra **sobre** esses números; se
   a enumeração de T-053 cair, a §4 cai junto. A §3 e a §6 não — dependem só de C-074 e da
   definição das parametrizações.
2. **7 primos no gate, 4 cegos.** As formas de §4 são exatas nesses 11 pontos. Não são prova
   de identidade polinomial: 6 e 10 coeficientes ajustados contra 7 valores é underdetermined
   para a base de 10 termos, e foi T-053 que fixou os coeficientes, não eu. O que medi é que
   a **fatoração** reproduz os mesmos valores, não que a base fosse determinada.
3. **T-053 §7.5 limita o peso dos 4 primos cegos**, e a limitação vale igual aqui: `R-13`
   sobreviveu a cinco predições cegas com erro zero e ainda era erro semântico. Os 12/12 de
   §4 não estabelecem conteúdo aritmético.
4. **`ρ` supõe normalização = multiplicação por `λ(p)`.** Se alguém definir normalização como
   incluindo soma de `β(p)`, `ρ` deixa de ser invariante e a segunda metade do critério não
   fecha — mas então a primeira fecha, pela relação afim de §6. O veredito `falha` sobrevive
   às duas definições; a *interpretação* não, e essa escolha é do `revisor-critico`.
5. **Não reclassifiquei C-074, não promovi claim, não escrevi em `obsidian/` nem em
   `legacy/`, não corrigi o `FORMULA_C5_FROBENIUS.md`.** As duas tentativas pré-registradas
   pela montagem (§6 das `instrucoes.md`, uma por família) foram gastas nas famílias A e B.
6. **Não medi o que separa as famílias** (A2, A3): nem `|O|` nem grau explicam a partição
   24/5, e o bundle não traz outro rótulo por órbita.
