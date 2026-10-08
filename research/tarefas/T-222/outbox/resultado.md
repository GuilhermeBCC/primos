---
id: RES-T-222
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-222
ator: agente-4
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
bundle_id: bundle:f72e6a16-05eb-41b6-a843-8f7842c962f1
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# RES-T-222 — c4(Γ_p) na vizinhança comum de uma aresta de Paley: contagem, fator 60 e módulo M_d

**Estado de execução: `passou`.** Só no sentido do papel §8: a execução satisfez o que foi
pré-registrado e nenhum ramo do critério de morte disparou. Não é hipótese provada nem claim
confirmado. Não promovo nada; a fórmula de `c6` **não** é declarada como resultado.

**Rigor alcançado: R2.** Contagem exata por duas implementações, álgebra linear exata em
racionais, tudo regenerável pelos comandos de `como-regenerar.md`. Sem prova formal.

A hipótese de fundo é de Guilherme Farias Lima (`preparacao_c6_w3_bloqueada.md`, "Hipótese
futura" e "Teste mínimo futuro"). Esta entrega executa os passos 1–2 daquele teste e o filtro
de módulo pedido pela tarefa.

---

## 1. Uma frase

Nos 120 primos `p ≡ 1 mod 4` com `5 ≤ p ≤ 1601`, as duas implementações de `c4(Γ_p)` concordam
em todo `p`; a identidade `60·c6(P_p) = p(p−1)·c4(Γ_p)` confere contra contagem global direta
de 6-cliques em 81 de 81 primos (`p ≤ 1009`); `α(p) = 2u_p` exatamente, logo `α` é colinear com
`u`; e `c4(Γ_p)` **NÃO FECHA** em `M_d` para nenhum `d = 0,1,2,3` — nem na extensão declarada
`d = 4, 5`, que já alcança o termo `p^4`.

Fonte de cada número desta seção: `tabelas/saida-executar.txt`, gerado por
`node codigo/executar.js ...` (comando exato em `como-regenerar.md` §4).

---

## 2. Pré-registro

O pré-registro (definições, hipótese, predições, veredito, controles, ground truth, gate) foi
escrito na etapa 0 e está **congelado por digest** em `bundle/instrucoes.md` §§2–5 (bundle
`bundle:f72e6a16-05eb-41b6-a843-8f7842c962f1`, conferido por `sha256sum -c` antes de
`contexto_pronto`: 47 de 47 arquivos OK). Nada dele foi alterado depois de medir. As predições
do executor, escritas lá antes de rodar, e o desfecho:

| predição (pré-registrada) | medido |
|---|---|
| (a) `α(p) = 2u_p` em todo primo; posto de `M_d` = `4(d+1)` | confirmada: núcleo `α − 2u = 0` em cada `p^i`; posto `4, 8, 12, 16, 20, 24` para `d = 0..5` |
| (b) `d = 0..3` NÃO FECHA, por grau | NÃO FECHA nos quatro; **mas** a extensão `d = 4, 5` também não fecha, então "grau insuficiente" não explica sozinho (§6) |
| (c) fator 60 confere em todo `p` conferido | 81/81 |

---

## 3. Definições usadas (iguais às do bundle, repetidas para leitura)

`χ` = Legendre mod `p` (Jacobi no gate). `P_p`: `x ~ y` sse `χ(x−y) = 1`. `Γ_p` = induzido por
`S_p = {x : χ(x) = χ(x−1) = 1}`. `u_p = A² − B²`, `p = A² + B²`, `A` ímpar, `B` par. `a_x =
−Σ_t χ(t(t−1)(t−x))`, `T5(p) = Σ_{x=2}^{p−1} χ(x)a_x² + (p−3)` (N-001 legado, itens 10–12).
`M_d` = colunas `p^i·g`, `i = 0..d`, `g ∈ {1, u, u², T5, α}`.

### 3.1 `α(p)`: derivação, conferências, e o que não foi lido

**A LMFDB não foi lida: `16.3.c.a` [NÃO LIDO]** (sem rede; AGENTS.md §2.11). O que entra no
ajuste é a forma CM de peso 3, nível 16, caractere `χ_{−4}`, CM por `Q(i)`, por duas rotas:

- **rota H** (caractere de Hecke `ψ((π)) = π²`, condutor `(2)`, nível `4·4 = 16`): para
  `p ≡ 1 mod 4`, `π = A + Bi` com `A` ímpar, `B` par, `α(p) = π² + π̄² = 2(A² − B²)`; para
  `p ≡ 3 mod 4`, `α(p) = 0`;
- **rota E**: coeficiente de `q^n` em `η(4z)^6 = q∏_{m≥1}(1 − q^{4m})^6`, em inteiros exatos.

Conferências impressas por `executar.js` (bloco `[0]` de `tabelas/saida-executar.txt`):

| conferência | resultado |
|---|---|
| H = E em todo primo ímpar `≤ 1601` | 251 de 251, 0 divergências |
| `a(n) = 0` para `n ≡ 3 mod 4`, `n ≤ 1601` | 400 ok, 0 falhas |
| `a(mn) = a(m)a(n)`, `gcd(m,n) = 1`, `m,n ≤ 200`, `mn ≤ 1601` | 4119 ok, 0 falhas |
| Hecke `a(p²) = a(p)² − χ_{−4}(p)p²`, `p` ímpar `≤ 40` | 11 ok, 0 falhas |
| Ramanujan `|a(p)| ≤ 2p` | 251 ok, 0 falhas |

**Limite declarado:** que `η(4z)^6` seja **a** forma rotulada `16.3.c.a` na LMFDB não foi
conferido. Pela definição da rota H, `α(p) = 2u_p` em todo `p ≡ 1 mod 4` **por construção**
(mesma decomposição `p = A² + B²`, `A` ímpar); a rota E confirma isso de forma independente em
120 de 120 primos da faixa (coluna `alpha_E` = `2·u` em `tabelas/c4_gamma.csv`). O
`STATUS_GLOBAL_POS_512.md` congelado já registrava `J(p) = 2u_p` como dependência (§ Riscos,
item 4); o controle CM, nesta base, é redundante com `u`.

---

## 4. Contagem de `c4(Γ_p)` — duas implementações

- **JS** (`codigo/c4gamma.js`): bitsets de vizinhos superiores, interseção recursiva.
- **C++** (`codigo/c4gamma.cpp`): matriz densa; para cada vértice `v`, triângulos dentro de
  `N(v)` por laço triplo; `c4 = Σ_v tri(v)/4`. Recomputa também `|S|`, `c3(Γ)` e `T5`.

**Concordância: 290 de 290 valores de `n`** (120 primos + 170 compostos do gate), em `|S|`,
`c3`, `c4`, `T5` e nas divisibilidades por 4 e 3 do C++ (bloco `[2]`). Tabela completa:
`tabelas/c4_gamma.csv` (colunas `c4G_js`, `c4G_cpp`). Amostra (extraída de
`tabelas/c4_gamma.csv` por `awk`):

| p | \|S\| | c3(Γ) | c4(Γ) JS | c4(Γ) C++ | T5 | u | α |
|---|---|---|---|---|---|---|---|
| 97 | 23 | 180 | 70 | 70 | 474 | 65 | 130 |
| 101 | 24 | 144 | 0 | 0 | −1570 | −99 | −198 |
| 109 | 26 | 220 | 70 | 70 | 1990 | −91 | −182 |
| 197 | 48 | 1720 | 1470 | 1470 | −1090 | −195 | −390 |
| 401 | 99 | 17744 | 43680 | 43680 | 13130 | −399 | −798 |
| 1009 | 251 | 314600 | 2278780 | 2278780 | −3030 | −559 | −1118 |
| 1601 | 399 | 1281439 | 15087051 | 15087051 | 18746 | −1599 | −3198 |

### 4.1 Ground truth (bloco `[3]`), impresso antes de qualquer ajuste

| | conferência | resultado |
|---|---|---|
| G1 | `\|S_p\| = (p−5)/4` | 120/120 |
| G1 | `c3(P_p) = p(p−1)(p−5)/48`, contado globalmente por `c6direto.cpp` | 81/81 |
| G2 | `3072·c3(Γ_p) = S_512` com `u`, `T5` desta tarefa | 120/120 |
| G3 | `c4(Γ_p) = 0` para `p < 97` (10 primos) e `c4(Γ_97) = 70` (STATUS, S1-272/S1-306) | OK |
| G4 | `c6(P_p)` global desta tarefa = `c6_M0 = c6_M1 = c6_M2` de T-095 | 39/39 primos comuns |

O que cada âncora exercita (OP-447): G2 exercita `u`, `T5` e a construção de `Γ`, **não** `c4`.
`c4` é ancorado por G3 (um valor não nulo, `p = 97`), pela concordância das duas implementações
e, sobretudo, pela identidade do fator 60 (§5), que o liga a uma contagem global que não passa
por `Γ`.

---

## 5. Identidade do fator 60

`c6direto.cpp` enumera **todo** 6-clique de `P_p` com `v1 < … < v6` por bitsets, sem usar
transitividade nem `Γ`. Comparação exata `60·c6 = p(p−1)·c4(Γ_p)` (bloco `[4]`):

**confere em 81 de 81 primos, `p = 5 … 1009`; 70 deles com `c6 > 0`.** Nenhuma falha, então o
ramo (3) do critério de morte não dispara e o fator 60 pode ser usado como **identidade
conferida nesta faixa** — continua não provado aqui; a justificativa é a conta de incidência
(`p(p−1)/4` arestas, 15 arestas por 6-clique, transitividade de arestas de `P_p`), que é
argumento, não teste. Tabela: `tabelas/fator60.csv`. A faixa parou em `1009` por custo
(`c6` cresce como `p^6`; soma da coluna `segundos` = 771,51 s, por `awk` sobre
`tabelas/c6direto.csv`); acima disso `c4` só tem as duas implementações, não o fator 60.

---

## 6. Ajuste exato em `M_d` (bloco `[5]`, `tabelas/ajuste.csv`)

Eliminação de Gauss-Jordan livre de frações em BigInt (`codigo/ajuste.js`, autoteste impresso
por `node ajuste.js`). FECHA sse `posto(A) = posto([A|y])` e `excesso ≥ 10`; sem limiar de
resíduo. Conjunto: os 120 primos.

| d | parâmetros | equações | excesso | posto(A) | posto([A\|y]) | equações − posto | veredito |
|---|---|---|---|---|---|---|---|
| 0 | 5 | 120 | 115 | 4 | 5 | 116 | **NÃO FECHA** |
| 1 | 10 | 120 | 110 | 8 | 9 | 112 | **NÃO FECHA** |
| 2 | 15 | 120 | 105 | 12 | 13 | 108 | **NÃO FECHA** |
| 3 | 20 | 120 | 100 | 16 | 17 | 104 | **NÃO FECHA** |
| 4 (extensão) | 25 | 120 | 95 | 20 | 21 | 100 | NÃO FECHA |
| 5 (extensão) | 30 | 120 | 90 | 24 | 25 | 96 | NÃO FECHA |

**Colinearidades** (núcleo de `A`, medido pelo mesmo código): exatamente uma por potência,
`p^i·α − 2·p^i·u = 0`, `i = 0..d`. Nenhuma outra: `{1, u, u², T5}` vezes `p^i` tem posto cheio
`4(d+1)` em todo `d` medido.

**Sensibilidade só com `p ≥ 101`** (109 primos): NÃO FECHA em todo `d = 0..5`, mesmos postos.

**Controle positivo do ajustador** (`y = c3(Γ_p)`): NÃO FECHA em `d = 0,1,2`; **FECHA em
`d = 3`** (excesso 100) com coeficientes **iguais** aos de `S_512/3072`
(`p³/3072 − 9p²/512 + 433p/1536 − 1193/1024 + up/256 − 19u/256 + 5·T5/1024`, impressos pelo
programa). O instrumento reconhece o fechamento que já se sabe existir.

**Controle nulo** (`c4` embaralhado entre primos, 20 seeds): 0 de 20 fecham em cada `d = 0..5`
(`tabelas/nulo.csv`).

**Leitura.** `posto([A|y]) = posto(A) + 1` em todo `d`: `c4(Γ_p)` não é combinação racional
de `p^i·{1, u, u², T5}` (com ou sem `α`, que nada acrescenta) para `i ≤ 5`. Como `d = 4, 5` já
contêm `p^4` e `p^5`, o que falta **não é grau**: é pelo menos um gerador aritmético fora desse
conjunto. Isso é compatível com a "Hipótese futura" de Guilherme (resíduo envolvendo somas de
gênero 2 ou termos `3F2`/modulares), mas **não a testa**: a tarefa proíbe comparar com `3F2`,
`W3` e `20.3.d.a`, e nada disso foi feito.

---

## 7. Gate de tautologia em `q` composto (bloco `[7]`)

170 valores `q ≡ 1 mod 4` compostos em `[9, 1001]`, `Z/qZ` com Jacobi. Computados por `q`:
`|S_q|`, `c3(Γ_q)`, `c4(Γ_q)` (duas implementações, concordam nos 170), `T5(q)`, `α(q)` pela rota
E e todas as representações `q = A² + B²` (`tabelas/gate_contagens.csv`). 72 dos 170 têm
representação (são avaliáveis); 51 têm `c4(Γ_q) > 0` (contagens por `awk` sobre
`gate_contagens.csv`).

- **`c4`: nenhuma forma fechou em `d = 0..5`, então não há forma de `c4` a avaliar.** O gate
  rodou e publica as contagens; ele não tem objeto.
- **Controle `c3` (a forma `S_512/3072` que fechou em `d = 3`):** avaliada nos 72 `q`
  avaliáveis, vale em **0** (`tabelas/gate_formas.csv`; primeiras falhas `q = 9, 25, 45, 49,
  65`). Neste gate a fórmula de `c3(Γ)` não é identidade formal vazia — informativo, não
  pedido.

---

## 8. Critério de morte — ramo a ramo

1. Implementações discordam: **não** (290/290).
2. FECHA com excesso `< 10` ou sem gate: **não há FECHA** para `c4`; o único FECHA (controle
   `c3`) tem excesso 100 e passou pelo gate.
3. Fator 60 falha em `p` conferido: **não** (81/81).
4. Valor de `exploratorio_c6/` como entrada: **não**. A árvore está em Exclusões do bundle e
   nenhum arquivo dela foi lido nesta tarefa; as únicas entradas numéricas externas são as de
   ground truth (STATUS, N-001, CSV de T-095), nenhuma usada no ajuste.

---

## 9. O que foi medido, o que não foi, e o limite

**Medido:** `c4(Γ_p)` exato em 120 primos e 170 compostos, por duas implementações; `c6(P_p)`
global em 81 primos; identidade do fator 60 nesses 81; `α` por duas rotas e cinco conferências;
posto e colinearidades de `M_d`; vereditos exatos em `d = 0..5`, sensibilidade, controle
positivo, controle nulo; gate.

**Não medido:** a identificação de `η(4z)^6` com o rótulo LMFDB `16.3.c.a` (não lido); fator
60 acima de `p = 1009`; qualquer gerador além de `{1, u, u², T5, α}`; qualquer comparação com
`3F2`, `W3`, `20.3.d.a` (proibida); prova do fator 60.

**Limite do que se afirma:** "NÃO FECHA" é sobre **este** módulo e **esta** faixa — afirma que
nenhum vetor racional de coeficientes reproduz os 120 valores; não afirma nada sobre outro
módulo. O fator 60 está conferido em 81 primos, não provado.

**Tempo e máquina (informativo, OP-440):** `executar.js` levou 12,4 s de parede (bloco final de
`saida-executar.txt`); `c6direto` 771,51 s somados (coluna `segundos`), um único processo. No
meio da execução, `Get-CimInstance Win32_Processor` deu carga média 23 % em 12 processadores
lógicos e 9,7 GB livres; `segundos_cpu/segundos_parede` não foi medido.

---

## 10. Transferência

**A estrutura abstrata deste resultado se aplica a outra frente? Sim.** Estrutura: "contagem de
`k`-cliques condicionada a uma aresta, conferida por incidência e transitividade contra contagem
global, depois testada por pertencimento exato a um módulo fixado, com controle positivo na
camada de baixo e posto/núcleo publicados antes do veredito". Frentes candidatas: a mesma
escada com `c5(Γ_p)` (passo para `c7`), e grafos de Paley generalizados de ordem `q = r^e`. Custo
real: a contagem é barata (`c4` em 120 primos em segundos); o caro é a conferência global, que
cresce como `p^k`. Risco de falsa analogia: fora de `P_p` a transitividade de arestas pode faltar,
e aí o fator de incidência deixa de ser constante — conferir antes de usar.

---

## 11. Artefatos

| arquivo | sha256 (LF) |
|---|---|
| `codigo/c4gamma.js` | `5c12c23092de62410373309c0b011212867292deb4d291d4a4b6e5363b5a6990` |
| `codigo/c4gamma.cpp` | `880250988baa5c9e043682ac9860561ebbf76519534081a80d1446eda194c5de` |
| `codigo/c6direto.cpp` | `e9d7e541d5f3b44ef6e48c758668f221d1f265a1df49511f6625cc856c8b2ffa` |
| `codigo/ajuste.js` | `b0883776836507c8cd46c66887d67f6af1446202a9758f75d42275f1fb360177` |
| `codigo/executar.js` | `3b49f7b5a28a23fa25cc36e3cab89de09847355cd04ed59ecefcafca04958064` |

Digests por `sha256sum` sobre os arquivos como gravados (LF). Tabelas em `tabelas/`; seus
digests estão no motivo da transição para `resultado_entregue`.
