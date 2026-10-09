---
id: MED-C081-omega-exato-ate-1493
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: OP-105
alvo_entidade: C-081
fonte_avaliada: obsidian/brain/REGISTRY.md (linha de C-081)
origem: relatorio externo Discovery Harness 2026-08-15; regeneracao local independente
ator: arquiteto
tipo_enunciado: medicao
estado_epistemico: confirmado_no_escopo
rigor: R1
originalidade: reconstrucao_independente
modo_sustentacao:
  - evidencia_computacional
criado_em: 2026-08-15
atualizado_em: 2026-08-31
---

# Medição — `ω(P_p)` exato para todo primo `p ≡ 1 (mod 4)`, `p ≤ 1493`

`C-081` registra *"ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201)"* com evidência
`complexity_analysis.js`. Nenhuma das duas metades reproduz: o script citado **não computa
essa razão**, e o valor **1,17 é a média de 5 primos**, não de 95.

## 1. Método, e por que ele é exato

Grafo de Paley `P_p`: vértices `0..p-1`, aresta `{i,j}` quando `i-j` é resíduo quadrático
(exige `p ≡ 1 mod 4`, que garante `-1` resíduo e portanto simetria).

`P_p` é fortemente regular de rank 3, logo **arco-transitivo**: `x ↦ a²x + b` leva o arco
`(0,1)` em qualquer arco `(u,v)` — basta `b = u` e `a² = v-u`, que é resíduo por hipótese.
Então alguma clique máxima contém a aresta `{0,1}`, e

    ω(P_p) = 2 + ω( G[ N(0) ∩ N(1) ] )

O subgrafo tem ~`p/4` vértices em vez de `p`. Sobre ele roda Tomita MCQ — branch and bound
com limite por coloração gulosa, bitsets de 64 bits. **Não é heurística: é busca exaustiva
com poda que só descarta ramo comprovadamente incapaz de superar o incumbente.**

Custo total: **2,2 s** para os 116 primos até 1493.

## 2. Três verificações antes de usar o número

| verificação | resultado |
|---|---|
| B&B com a redução × B&B no grafo inteiro (sem redução), `p ≤ 200` | **21/21 primos idênticos** (corrigido de `26/26`, `OP-204`: há exatamente 21 primos `p ≡ 1 (mod 4)` com `p ≤ 200`, e `./omega_paley 200 b` produz 21 linhas) |
| cota inferior `ω(P_p) ≥ n(p)`, `n(p)` = menor não-resíduo (o segmento `{0,…,n(p)-1}` é clique, pois toda diferença é `< n(p)` e portanto resíduo) | **0 violações em 116 primos** |
| valores conhecidos `ω(P_13)=3`, `ω(P_17)=3`, `ω(P_41)=5`, `ω(P_101)=5`, `ω(P_109)=6` | batem |

## 3. De onde veio o 1,17

`obsidian/labs_archive/ramsey_paley_clique/src/complexity_analysis.js` linha 85:

    const primes = [13, 17, 29, 37, 41, 53, 61, 73];

Oito primos, e o que ele mede é **tempo de swap** (fórmula × força bruta) e o expoente do
scaling. A razão `ω/ln p` não aparece no arquivo.

O 1,17 está em `RESUMO.md` §7, padrão **P7**, que é `C-078` — e a evidência de `C-078` é
`pattern_search.js` linha 147:

    const PRIMES = [13, 17, 29, 37, 41];

**Os dois scripts foram executados, não só lidos** (2026-08-16).

`complexity_analysis.js` roda e nunca imprime 1,17: a única menção a `ω` e `log p` na saída é
o bloco estático de análise teórica (*"ω ≈ ½·log₂(p) (conjectura…)"*, *"Cenário 2: ω = O(log
p)"*). Não há tabela de razão.

`pattern_search.js` roda e imprime, no bloco **P7**, exatamente esta tabela:

| p | √p | ω₀ | ω₀/√p | ln(p) | **ω₀/ln(p)** |
|---:|:--:|:--:|:--:|:--:|:--:|
| 13 | 3.61 | 3 | 0.832 | 2.56 | **1.170** |
| 17 | 4.12 | 3 | 0.728 | 2.83 | 1.059 |
| 29 | 5.39 | 4 | 0.743 | 3.37 | 1.188 |
| 37 | 6.08 | 4 | 0.658 | 3.61 | 1.108 |
| 41 | 6.40 | 5 | 0.781 | 3.71 | 1.346 |

Os `ω₀` impressos (3,3,4,4,5) batem com o `ω` exato desta medição nos cinco primos.

**Duas leituras possíveis do 1,17, e ambas moram nesta tabela:** a linha de `p=13` vale
literalmente **1,170**, e a média das cinco vale **1,1741**. Qual das duas foi copiada para o
`RESUMO.md` não é determinável pelo artefato — e não precisa ser: as duas são de **5 primos
`p ≤ 41`**, e `C-081` as declara como 95 primos `p ≤ 1201`.

**O número é reproduzível — sobre a amostra errada.** `C-078` mediu 5 primos (`p ≤ 41`);
`C-081` reescreveu o mesmo valor como se fosse medida de 95 primos (`p ≤ 1201`) e citou um
terceiro script, que não o calcula.

## 4. O valor exato sobre a amostra que `C-081` declara

95 primos, `13 ≤ p ≤ 1201` (a amostra do registro; `P_5` é trivial e fica de fora):

| quantidade | registrado | exato |
|---|:--:|:--:|
| média de `ω/ln p` | 1,17 | **1,5512** |
| faixa | — | **[1,0589 (p=17) ; 1,9263 (p=853)]** |
| 1ª metade (`p ≤ 557`) → 2ª metade (`p ≥ 569`) | tratado como constante | **1,4123 → 1,6872** (sobe) |
| `ω(P_1201)` | ~8,3 (implicado pela razão 1,17) | **13** |

Nenhum estimador natural sobre a amostra declarada chega perto de 1,17: mediana 1,5729;
mínimos quadrados pela origem 1,6007; razão das médias 1,5794; com intercepto o ajuste é
`ω ≈ 2,3517·ln p − 4,6378`.

**O corte das metades cai em `p = 569`** — exatamente a fronteira até onde `C-076` declara
verificação exata contra Bron-Kerbosch (49 primos). A deriva aparece na metade em que o
`LAB-RAMSEY-PALEY-CLIQUE` já registrava que *"os outros 46 são saída do heurístico contra
si mesmo"*.

## 5. Faixa fresca (`p > 1201`), que o registro nunca tocou

| p | ω | ω/ln p |
|---:|:--:|:--:|
| 1289 | **15** | **2,0945** |
| 1373 | 14 | 1,9378 |
| 1481 | **15** | **2,0547** |

A razão **passa de 2** duas vezes na primeira centena de primos frescos. (`1,9378` corrigido
de `1,9380`, `OP-205`: `ω(P_1373)/ln(1373) = 14/ln(1373) = 1,937782…`, batendo com a seção 9.)

## 6. O enunciado `ω = O(log p)` é falso por citação

1. `{0, 1, …, n(p)-1}` é clique de `P_p` ⟹ `ω(P_p) ≥ n(p)` — verificado em 116 primos (§2);
2. Graham–Ringrose (1990): `n(p) = Ω(log p · log log log p)` para infinitos `p`;
3. logo `ω(P_p)/log p` é **ilimitado**, e `ω = O(log p)` é falso.

**Precedência: a cadeia acima é literatura, não achado desta medição.** A cota
`ω(P_p) ≥ log p · log log log p` para infinitos `p`, obtida por Graham–Ringrose via menor
não-resíduo, é o estado da arte publicado para cliques de Paley — aparece como fundo em
trabalhos recentes de cotas (p.ex. o limite SoS de grau 4 para o número de clique do grafo de
Paley, CCC 2023). Citação conferida contra a literatura em 2026-08-16. O que esta medição faz
é **verificar o passo 1 numericamente** (116 primos, 0 violações) e apontar que `C-081`
contradiz um fato já publicado.

A conjectura que **sobrevive** é `ω(P_p) = O(polylog p)` — intocada por esta refutação, e
declarada problema aberto no próprio `lab.md` (estado da arte provado: `√(p/2)(1+o(1))`,
Hanson–Petridis 2021).

## 7. O que esta medição NÃO decide

- **Não retrata `C-081`.** Retratação é ato de superfície canônica e exige as quatro
  condições de `AGENTS.md §2.5` — parecer de mérito de ator distinto e conformidade. Aqui
  há um ator só. O que foi feito na fonte é o que `§2.4` manda: sinalizar como suspeito e
  clarificar com nota, sem reescrever o registro histórico. `R-14` fica para o fluxo, por
  `OP-105`;
- **não decide o estado do `LAB-RAMSEY-PALEY-CLIQUE`.** O critério de encerramento do lab
  fala em `ω` exceder *"a faixa `O(log p)` assumida"* em primo de faixa fresca. §5 entrega
  os primos; se 2,09 conta como exceder é juízo do diretor do lab — `OP-106`;
- **não toca `C-076`, `C-078` nem o `O(p^1,88)`.** `C-078` mediu o que mediu, em 5 primos,
  e está correto no escopo dele. O defeito é a migração de escopo entre `C-078` e `C-081`;
- **não substitui revisão.** Executei, medi e escrevi sozinho.

## 8. Reprodução

    gcc -O2 -o omega_paley research/evidencias/omega-paley-exato.c -lm
    ./omega_paley 1493      # tabela exata (p,omega,ratio)
    ./omega_paley 200 b     # cross-check sem a reducao arco-transitiva

`omega-paley-exato.c` imprime só `p,omega,ratio` (`grep -i "residuo\|residue\|n(p)\|nqr"`
devolve zero) — a coluna `n(p)` da §9 e a checagem "0 violações em 116 primos" da §2 vêm de
outro produtor. Os dois scripts originais (`checks.js` do executor de `T-052`, e a peneira
independente do revisor) não foram congelados no repositório (`OP-206`). O produtor agora
nomeado e congelado é `research/evidencias/n-menor-nao-residuo.js`, que computa `n(p)` por
peneira de resíduos quadráticos módulo `p` — reproduz as 116 linhas da §9 sem divergência:

    node research/evidencias/n-menor-nao-residuo.js 1493   # imprime p,n(p)

## 9. Tabela exata — 116 primos `p ≡ 1 (mod 4)`, `p ≤ 1493`

`n(p)` = menor não-resíduo quadrático, a cota inferior da §6.

| p | ω(P_p) | ω/ln p | n(p) | | p | ω(P_p) | ω/ln p | n(p) |
|---:|:--:|:--:|:--:|:-:|---:|:--:|:--:|:--:|
| 5 | 2 | 1.2427 | 2 | | 677 | 11 | 1.6877 | 2 |
| 13 | 3 | 1.1696 | 2 | | 701 | 10 | 1.5261 | 2 |
| 17 | 3 | 1.0589 | 3 | | 709 | 10 | 1.5235 | 2 |
| 29 | 4 | 1.1879 | 2 | | 733 | 11 | 1.6674 | 2 |
| 37 | 4 | 1.1078 | 2 | | 757 | 11 | 1.6593 | 2 |
| 41 | 5 | 1.3464 | 3 | | 761 | 11 | 1.6580 | 3 |
| 53 | 5 | 1.2594 | 2 | | 769 | 11 | 1.6554 | 7 |
| 61 | 5 | 1.2163 | 2 | | 773 | 11 | 1.6541 | 2 |
| 73 | 5 | 1.1654 | 5 | | 797 | 9 | 1.3471 | 2 |
| 89 | 5 | 1.1139 | 3 | | 809 | 11 | 1.6428 | 3 |
| 97 | 6 | 1.3116 | 5 | | 821 | 12 | 1.7882 | 2 |
| 101 | 5 | 1.0834 | 2 | | 829 | 11 | 1.6369 | 2 |
| 109 | 6 | 1.2790 | 2 | | 853 | 13 | 1.9263 | 2 |
| 113 | 7 | 1.4807 | 3 | | 857 | 13 | 1.9249 | 3 |
| 137 | 7 | 1.4228 | 3 | | 877 | 13 | 1.9184 | 2 |
| 149 | 7 | 1.3989 | 2 | | 881 | 11 | 1.6222 | 3 |
| 157 | 7 | 1.3844 | 2 | | 929 | 13 | 1.9022 | 3 |
| 173 | 8 | 1.5524 | 2 | | 937 | 11 | 1.6076 | 5 |
| 181 | 7 | 1.3465 | 2 | | 941 | 11 | 1.6066 | 2 |
| 193 | 7 | 1.3301 | 5 | | 953 | 11 | 1.6036 | 3 |
| 197 | 8 | 1.5142 | 2 | | 977 | 13 | 1.8883 | 3 |
| 229 | 9 | 1.6563 | 2 | | 997 | 13 | 1.8828 | 2 |
| 233 | 7 | 1.2842 | 3 | | 1009 | 11 | 1.5904 | 11 |
| 241 | 7 | 1.2763 | 7 | | 1013 | 11 | 1.5894 | 2 |
| 257 | 7 | 1.2615 | 3 | | 1021 | 11 | 1.5876 | 2 |
| 269 | 8 | 1.4299 | 2 | | 1033 | 11 | 1.5850 | 5 |
| 277 | 8 | 1.4225 | 2 | | 1049 | 11 | 1.5815 | 3 |
| 281 | 7 | 1.2415 | 3 | | 1061 | 12 | 1.7224 | 2 |
| 293 | 8 | 1.4084 | 2 | | 1069 | 12 | 1.7206 | 2 |
| 313 | 8 | 1.3922 | 5 | | 1093 | 12 | 1.7151 | 2 |
| 317 | 9 | 1.5628 | 2 | | 1097 | 12 | 1.7142 | 3 |
| 337 | 9 | 1.5464 | 5 | | 1109 | 11 | 1.5689 | 2 |
| 349 | 9 | 1.5371 | 2 | | 1117 | 12 | 1.7098 | 2 |
| 353 | 9 | 1.5341 | 3 | | 1129 | 13 | 1.8495 | 11 |
| 373 | 8 | 1.3510 | 2 | | 1153 | 13 | 1.8439 | 5 |
| 389 | 9 | 1.5092 | 2 | | 1181 | 12 | 1.6963 | 2 |
| 397 | 9 | 1.5040 | 2 | | 1193 | 11 | 1.5527 | 3 |
| 401 | 9 | 1.5015 | 3 | | 1201 | 13 | 1.8333 | 11 |
| 409 | 9 | 1.4966 | 7 | | 1213 | 13 | 1.8308 | 2 |
| 421 | 9 | 1.4894 | 2 | | 1217 | 13 | 1.8299 | 3 |
| 433 | 11 | 1.8120 | 5 | | 1229 | 12 | 1.6868 | 2 |
| 449 | 9 | 1.4737 | 3 | | 1237 | 13 | 1.8257 | 2 |
| 457 | 11 | 1.7960 | 5 | | 1249 | 13 | 1.8233 | 7 |
| 461 | 11 | 1.7935 | 2 | | 1277 | 11 | 1.5380 | 2 |
| 509 | 9 | 1.4441 | 2 | | 1289 | 15 | 2.0945 | 3 |
| 521 | 9 | 1.4387 | 3 | | 1297 | 13 | 1.8137 | 5 |
| 541 | 11 | 1.7479 | 2 | | 1301 | 13 | 1.8129 | 2 |
| 557 | 11 | 1.7398 | 2 | | 1321 | 13 | 1.8090 | 7 |
| 569 | 9 | 1.4187 | 3 | | 1361 | 12 | 1.6630 | 3 |
| 577 | 10 | 1.5729 | 5 | | 1373 | 14 | 1.9378 | 2 |
| 593 | 11 | 1.7227 | 3 | | 1381 | 12 | 1.6596 | 2 |
| 601 | 11 | 1.7191 | 7 | | 1409 | 13 | 1.7929 | 3 |
| 613 | 12 | 1.8696 | 2 | | 1429 | 13 | 1.7895 | 2 |
| 617 | 11 | 1.7121 | 3 | | 1433 | 13 | 1.7888 | 3 |
| 641 | 11 | 1.7020 | 3 | | 1453 | 12 | 1.6480 | 2 |
| 653 | 11 | 1.6971 | 2 | | 1481 | 15 | 2.0547 | 3 |
| 661 | 11 | 1.6939 | 2 | | 1489 | 13 | 1.7794 | 7 |
| 673 | 11 | 1.6893 | 5 | | 1493 | 12 | 1.6419 | 2 |
