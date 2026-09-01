---
id: T-054-resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-054
papel: agente-cientifico
ator: agente-1
estado_execucao: passou
rigor_alcancado: R2
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# T-054 — resultado

**Estado de execução: `passou`.** `passou` significa aqui **apenas** que a execução satisfez
o critério pré-registrado em `tarefa.md`. Não é hipótese provada, não é claim confirmado, e
nada abaixo promove, retrata ou reclassifica nada.

**Nenhum dos quatro ramos do critério de morte disparou** (§7 deste documento).

---

## 0. Hipótese, predição e critérios — como estavam pré-registrados

- **Hipótese:** se o passo `probabilidade = 1/2` da Rota 22 §3.2 região 2 for falso, então
  `lim Ω(C(2n,n))/π(n)` não é `3/2`, porque o `1/2` é o único lugar de onde o `3/2` sai
  (`1 + 1/2 = 3/2`); substituído pelo valor correto da soma de intervalos, `2ln2 − 1`,
  o limite vira `1 + (2ln2 − 1) = 2ln2`.
- **Predição:** ao regenerar `omega-central-binomial.c` em `n = 10⁸`, espera-se
  `frac_meia ≈ 0,392` (não `0,5`), e `razao` mais próxima de `modelo_2ln2` do que de
  `modelo_3_2`.
- **Critério de sucesso:** apoiada se `razao` cair em 1,29–1,32 **e** o erro contra
  `modelo_2ln2` for menor que o erro contra `modelo_3_2`.
- **Critério de morte:** os quatro ramos de `tarefa.md`, repetidos no §7.
- **Rigor pretendido:** R2 (medição exata reproduzida + argumento aritmético conferido;
  **não** R3, porque a pergunta de precedência ficou aberta — §6).

---

## 1. Regeneração da medição

### 1.1 Integridade do arquivo não congelado

O programa **não está no bundle** (defeito `OP-141`, declarado na §12 do manifesto). Conferi
antes de rodar, com o comando:

```
sha256sum research/evidencias/omega-central-binomial.c
wc -c research/evidencias/omega-central-binomial.c
```

| grandeza | manifesto de montagem §12 | medido agora | confere |
|---|---|---|---|
| tamanho | 3.553 B | 3.553 B | sim |
| `sha256` | `e42398207225fd7bccc5e53dc2396dbf11ce19e6a6a4212bb77766e09e83938f` | `e42398207225fd7bccc5e53dc2396dbf11ce19e6a6a4212bb77766e09e83938f` | sim |

**O arquivo não mudou desde a montagem.** Não há candidato a oportunidade por esse lado.

### 1.2 Ambiente e comando

```
gcc -O2 -o omega_central research/evidencias/omega-central-binomial.c -lm
./omega_central 100000000
```

- `gcc.exe (MinGW-W64 x86_64-ucrt-posix-seh, built by Brecht Sanders, r7) 15.2.0`
  (saída de `gcc --version`);
- plataforma `win32 x64`; `node v26.7.0` (usado só nos cálculos aritméticos do §3 e §4);
- **desvio declarado:** compilei o binário para o diretório temporário da sessão, não para a
  raiz do repositório, para não escrever fora da `outbox/`. O comando é o da §12 do manifesto
  com `-o` apontando para outro caminho; nada mais mudou;
- tempo de parede da execução: **3,163 s** (`real`, saída de `time`). O manifesto e
  `MED-C093` §7 dizem 2,2 s; a diferença é de máquina/janela e não afeta nenhum número;
- **`rc = 0`, `stderr` vazio.** O programa aborta com `rc = 1` e mensagem `DIVERGENCIA`
  em qualquer ponto onde o caminho de Legendre e o caminho de carries de Kummer discordem
  (linha 79 do `.c`). Não houve nenhuma: **os dois caminhos batem nos 6 degraus da escada.**
  **Correção (`OP-149`/`RC-T-054`, 2026-08-31):** o manifesto §8 chamava isto de "modelo
  nulo"; é checagem de implementação (mesma identidade de base computada por dois trechos de
  código, 0 falhas em 45 testes de base composta), não um controle estatístico com poder
  contra uma hipótese alternativa — ver nota anexada no manifesto §8.

### 1.3 Ground truth — a verificação aparece na própria saída

A coluna `pi_n` do CSV é `π(n)` contado pelo crivo do programa. Contra a tabela conhecida:

| `n` | `π(n)` tabelado | `pi_n` na saída | confere |
|---:|---:|---:|---|
| 10⁶ | 78 498 | 78 498 | sim |
| 10⁷ | 664 579 | 664 579 | sim |
| 10⁸ | 5 761 455 | 5 761 455 | sim |

As três conferem exatamente. Nenhum resultado abaixo seria utilizável se falhassem.

### 1.4 Saída completa (CSV literal, `sha256 = aca7a0514394645b31150c6f9e1a4bc67742cdc9b866f16cb03e16fbd4552d1c`)

```
n,pi_n,pi_2n,omega,razao,modelo_2ln2,modelo_3_2,frac_meia
1000,168,303,217,1.291667,1.273199,1.386905,0.369048
10000,1229,2262,1563,1.271766,1.254480,1.368186,0.388120
100000,9592,17984,12271,1.279295,1.270156,1.383862,0.392098
1000000,78498,148933,101545,1.293600,1.286419,1.400125,0.393029
10000000,664579,1270607,867823,1.305824,1.299105,1.412811,0.392814
100000000,5761455,11078937,7579835,1.315611,1.309524,1.423229,0.392336
```

**Em `n = 10⁸`, as quatro colunas que o critério de aceitação 1 pede:**

| coluna | valor | o que é, exatamente |
|---|---:|---|
| `razao` | **1,315611** | `Ω(C(2n,n)) / π(n)`, razão adimensional de duas contagens absolutas (7 579 835 / 5 761 455) |
| `modelo_2ln2` | **1,309524** | `π(2n)/π(n) − 1 + (2ln2 − 1) + π(√2n)/π(n)`, previsão adimensional |
| `modelo_3_2` | **1,423229** | `π(2n)/π(n) − 0,5 + π(√2n)/π(n)`, previsão adimensional |
| `frac_meia` | **0,392336** | `#{p ∈ (√2n, n] : n mod p ≥ p/2} / π(n)`, razão de contagem por contagem |

Erro absoluto (mesma unidade, adimensional): `|razao − modelo_2ln2| = 0,006087`;
`|razao − modelo_3_2| = 0,107618`. **Razão entre os dois erros: 17,7.**

A tabela reproduz `MED-C093` §3 e §4 **em todos os algarismos publicados lá**. A medição
congelada regenera.

### 1.5 O discriminante, e por que ele não é o valor bruto

`razao = 1,3156` não está perto nem de `1,5` nem de `2ln2 = 1,3863`, e ler a coluna sozinha
não decide nada — `π(2n)/π(n) = 11 078 937 / 5 761 455 = 1,922931` ainda não é 2, e a
convergência é logarítmica. `MED-C093` já avisa disso na linha 88, e o aviso está certo.

O que decide é que os dois modelos são **a mesma fórmula da Rota 22 avaliada em `n` finito**,
trocando só o termo em disputa, com o termo de primos pequenos entrando idêntico nos dois.
A diferença entre eles é constante e é exatamente o objeto da disputa:

```
modelo_3_2 − modelo_2ln2 = 1,423229 − 1,309524 = 0,113705
0,5 − (2ln2 − 1)         = 0,5 − 0,386294      = 0,113706
```

E os erros andam em direções opostas ao longo da escada: o do `2ln2` cai (0,018 → 0,006),
o do `3/2` cresce (0,095 → 0,108). Não é convergência lenta de um dos dois: um converge para
a medição, o outro se afasta dela.

---

## 2. O passo defeituoso, medido diretamente

O átomo da disputa é uma frase só. **Verbatim**, `22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md`
linha 55:

> Para $p \in (\sqrt{2n}, n]$, a valoração $v_p = 1$ se e somente se o resto $n \bmod p \ge p/2$ (absorção de carry). Sob hipótese de distribuição uniforme de resíduos, a probabilidade é de $1/2$, contribuindo com $\frac{1}{2}(\pi(n) - \pi(\sqrt{2n}))$ primos.

O **"se e somente se" está correto** — é o que a coluna `frac_meia` mede, e é o que o
cross-check de carries confirma. A **probabilidade `1/2` está errada**, e a hipótese de
uniformidade é declarada e nunca testada no documento.

Medida diretamente, `frac_meia` vale 0,3690 / 0,3881 / 0,3921 / 0,3930 / 0,3928 / 0,3923 de
10³ a 10⁸. **Não é 0,5 em nenhuma década, e não está subindo para lá desde 10⁶.**

E o `1/2` é o único lugar de onde o `3/2` sai. A própria Rota 22 fecha a conta com ele
(linha 58, verbatim):

> $$ \Omega_{large}(n) \approx (\pi(2n) - \pi(n)) + \frac{1}{2}(\pi(n) - \pi(\sqrt{2n})) = \pi(2n) - \frac{1}{2}\pi(n) - \frac{1}{2}\pi(\sqrt{2n}) $$

Trocando `1/2` por `2ln2 − 1` nessa mesma linha, o limite vira `1 + (2ln2 − 1) = 2ln2`.
**A Rota 22 erra num passo, não na estrutura.** A §3.1 dela (identidade exata de
Legendre-Kummer) é o que o programa computa e é o que os dois caminhos confirmam.

---

## 3. As duas derivações concorrentes são a mesma soma

O manifesto §2 pede recomputar a aritmética das duas escritas e dizer se conferem. **Conferem,
termo a termo, e não só no total.**

- `paper_kummercarries.tex` linha 412, verbatim:
  `\sum_{k=1}^\infty \left( \frac{2}{2k+1} - \frac{1}{k+1} \right) = 2\ln 2 - 1 \approx 0.386294`
- `MED-C093-omega-central-2ln2.md` §5 linha 123, verbatim:
  `π(n)·Σ_{m≥1} [ 1/(m+½) − 1/(m+1) ]  =  π(n)·[ (ψ(1) − ψ(½)) − 1 ]  =  π(n)·(2ln2 − 1)`
- `24_Rota_Fatoracao_Central_Kummer_Preprint.md` linha 200, verbatim:
  `a condição $v_p = 1$ exige $p \in (\frac{n}{k+1}, \frac{2n}{2k+1}]$ para $k \ge 1$, com soma de comprimentos de frações igual a $2\ln 2 - 1$`

`1/(k + ½) = 2/(2k+1)` é identidade algébrica, e `2n/(2k+1) = n/(k + ½)` também. As três são
uma soma só, escrita de três modos. Rodei a conferência (script auxiliar reproduzido no §9,
executado com `node`):

```
A (tex 412)      = 0.386294336
B (MED-C093 s5)  = 0.386294336
max|a_k - b_k|   = 0            <- diferenca termo a termo, exata em ponto flutuante
2ln2 - 1         = 0.386294361
A - alvo         = -2.500e-8    (cauda truncada em K=2e7, ~1/(4K) = 1.250e-8)
2n/(2k+1) - n/(k+0.5), k=1..5   = 0,0,0,0,0
```

**Não há duas derivações concorrentes do lado do `2ln2`. Há uma, citada em três lugares.**
A concorrência real é `1/2` (assumido) contra `2ln2 − 1` (somado).

---

## 4. O resíduo 0,392 × 0,386294 — o que eu acho que ele é

`MED-C093` §5 linha 125 atribui a folga à "correção logarítmica de `π(n/c) ~ n/(c·ln(n/c))`,
que infla as faixas de `m` grande". O manifesto §9 ramo 2 pede que eu diga o que acho, e nomeia
o risco certo: `R-08` retratou `disp_min = 0,3921` por `drift ln(x) + confirmation bias`, isto é,
um platô numérico lido como limite — e o número lá é **idêntico até a quarta casa** ao platô
daqui. É outro objeto (dispersão de gaps, não resíduos de primos), mas o gênero de risco é o
mesmo, e um platô que "quase" bate numa constante é exatamente o que aquela retratação puniu.

**A distinção entre platô e convergência lenta é testável sem tocar no corpus**, porque a
correção logarítmica é *derivável antes de olhar a medição*. Se a fração é
`Σ_m [π(n/(m+½)) − π(n/(m+1))] / π(n)` restrita a `p > √(2n)`, então trocar `π` por `li`
produz uma **predição fechada**, que não usa nenhum dado do repositório. Calculei (script no §9):

| `n` | predição `li` | `frac_meia` medido | medido − predição |
|---:|---:|---:|---:|
| 10³ | 0,360220 | 0,369048 | 0,008828 |
| 10⁴ | 0,384942 | 0,388120 | 0,003178 |
| 10⁵ | 0,392020 | 0,392098 | 0,000078 |
| 10⁶ | 0,393301 | 0,393029 | −0,000272 |
| 10⁷ | 0,392976 | 0,392814 | −0,000162 |
| 10⁸ | 0,392322 | 0,392336 | **0,000014** |

A predição **reproduz o platô inteiro**, incluindo o detalhe não trivial de que ele *sobe até
10⁶ e depois desce* — e em `n = 10⁸` erra por 1,4 × 10⁻⁵. E, estendida além da escala
mensurável (mesma predição, `li` por série assintótica), ela **desce monotonicamente** para
`2ln2 − 1`:

| `n` | predição | predição − (2ln2−1) | × `ln n` |
|---:|---:|---:|---:|
| 10⁶ | 0,393220 | 6,925e−3 | 0,0957 |
| 10⁸ | 0,392322 | 6,027e−3 | 0,1110 |
| 10¹⁰ | 0,391137 | 4,842e−3 | 0,1115 |
| 10¹² | 0,390298 | 4,003e−3 | 0,1106 |
| 10¹⁶ | 0,389261 | 2,966e−3 | 0,1092 |

A última coluna é praticamente constante (0,109–0,112 de 10⁸ a 10¹⁶): **o desvio é `c/ln n`
com `c ≈ 0,110`**, que é a assinatura de uma convergência logarítmica genuína, não de um platô
em outra constante.

**Minha leitura:** o 0,392 é `2ln2 − 1` visto através da densidade `1/ln p`, e não uma
constante rival. O que separa este caso de `R-08` é que aqui a correção logarítmica é
**predita antes** e reproduz a curva medida com erro de 10⁻⁵, inclusive o máximo em 10⁶, em vez
de ser invocada depois para explicar a folga. Isso é o oposto de *confirmation bias*, e é a
razão de eu acreditar nela.

**Limites desta seção, e eles são reais:**

1. é **cálculo auxiliar, não medição do corpus** — não lê arquivo nenhum, só aritmética de PNT.
   Não é evidência sobre o repositório e não substitui a medição do §1;
2. `li` por série assintótica **não vale em `n` pequeno**: a mesma rotina devolve −2,0 em
   `n = 10³`, onde a integração numérica direta devolve 0,360. Só a uso de 10⁶ para cima, e a
   tabela de 10³–10⁸ é integração direta;
3. **não é prova.** Mostra compatibilidade, com uma aproximação (`π ≈ li`) cujo erro eu não
   controlei. Não estende a medição além de 10⁸ e não deve ser lida como se estendesse.

---

## 5. A §4 da Rota 22 não é sustentada pelo script que ela nomeia

Critério de aceitação 3. A Rota 22 linhas 72–73 dizem, verbatim:

> A lei de escala assintótica foi submetida a teste empírico rigoroso no script `experiments/18_kummer_central_valuation_sum.py`. Os resultados computacionais confirmaram:
> * **Convergência da Razão**: A razão empírica $\Omega\binom{2n}{n}/\pi(n)$ converge estavelmente para o limite teórico de $1.5$.

Lendo o arquivo congelado `experiments/18_kummer_central_valuation_sum.py`, **linha 55**,
verbatim:

```
        c1 = 2 - 2 * math.log(2) # ~ 0.6137056
```

com os comentários das linhas 52–53 dizendo
`# 1. Full Theory based on interval analysis (2 ln 2 - 1 for large primes)` e
`# V(n) ~ pi(sqrt(2n)) + (pi(2n) - pi(n)) + (2 ln 2 - 1) * (pi(n) - pi(sqrt(2n)))`.
A linha 60 é `v_log_theory = 2 * math.log(2) * pi_n * (1 - 1 / math.log(n))`. As três curvas
plotadas (linhas 93–95) são `Interval Theory: π(2n) − (2−2ln2)π(n) + (2−2ln2)π(√2n)`,
`Log-Corrected: 2ln2·π(n)(1 − 1/ln n)` e `Asymptotic Limit: 2ln2·π(n)`.

Rodei `grep -n "1\.5\|3/2\|1,5"` sobre o arquivo congelado: as **únicas** três ocorrências de
`1.5` são `linewidth=1.5` nas linhas 93, 94 e 95. **Não há modelo `1,5` nenhum no script.**

**Confirmo a leitura do montador (manifesto §6) e vou um passo além:** o script não apenas
não implementa o `3/2` — ele implementa **exatamente** o modelo `2ln2` que o programa em C
chama de `modelo_2ln2`, com a mesma fórmula `π(2n) − (2−2ln2)π(n) + (2−2ln2)π(√2n)`.
Portanto a §4 da Rota 22 **não é sustentada pelo script que ela própria nomeia como sua
validação**: ela declara convergência empírica para 1,5 citando um programa que só sabe
plotar 2ln2.

Isto é mais grave que o erro do §2, porque o §2 é um passo analítico errado — coisa que
acontece — e este é uma afirmação de validação computacional que a validação computacional
citada contradiz.

---

## 6. Item 7: candidato a originalidade ou teorema conhecido?

Critério de aceitação 4, e critério adicional do planejador. Resposta explícita:

> **Não decidido — e a parte que eu consigo decidir reduz o que resta a decidir.**

### 6.1 O que eu decidi

O item 7 não é um enunciado, são **dois**, e o `REGISTRY` linha 208 já classificou um deles.
Verbatim, `P-012_.../PROPOSTA.md` linha 62:

> 7. **Soma de Valorações Centrais:** A soma de valorações acumuladas no centro escala exatamente como $2\ln 2 \cdot \pi(n)$ no limite.

E `24_Rota_...Preprint.md` linhas 191–201 (e `paper_kummercarries.tex` linha 395) separam os
dois componentes explicitamente:

- **(a) a identidade exata** `Ω(C(2n,n)) = Σ_{p≤2n} (2s_p(n) − s_p(2n))/(p−1)`. Isto é
  **Legendre aplicado duas vezes** — a própria Rota 22 §3.1 e a Rota 24 linha 200 assim a
  derivam, e o `REGISTRY` linha 208 já rotula os itens 3–4 como "Legendre [conhecidos]". A
  identidade do item 7 é o **mesmo teorema conhecido** dos itens 3–4, num ponto particular
  (`k = n`). Ela não é candidata a originalidade, e isso eu decido pelo bundle;
- **(b) a assintótica** `lim = 2ln2`. **Esta**, e só esta, é o que resta como candidata.

### 6.2 O que eu não consigo decidir, e por quê

Sobre **(b)** eu não posso concluir nada, e a razão é dura: `Ω(C(2n,n))` é grandeza clássica,
a pergunta de precedência é sobre **publicação fora deste repositório**, e o bundle não tem
literatura externa — o próprio manifesto declara isso como limite 1 da §6 e como o portão da
§7. Meu papel proíbe sair do bundle e proíbe usar rede. **Ausência de precedente aqui dentro
não é evidência de originalidade lá fora**, e o precedente `OP-106`/`C-081` só virou
"teorema conhecido" porque apareceu uma **citação nomeada** (Graham–Ringrose). Aqui não há
nenhuma.

Registro dois sinais que **não decidem** e que não devem ser lidos como se decidissem:

1. a demonstração de (b) no bundle (Rota 24 linha 200 + `tex` linha 412) é curta e elementar:
   partição por `k = ⌊n/p⌋`, comprimentos de intervalo, PNT, soma telescópica. Argumento curto
   e elementar **sugere** literatura antiga, mas "parece fácil" não é achado de precedência e
   eu não classifico nada com isso;
2. o manifesto §6 registra que `08_super_chebyshev_bounds.py` linhas 98–104 usa `2ln2 − 1`
   como constante clássica de Chebyshev em `θ(2n) − θ(n) ~ ln C(2n,n) − (2ln2−1)n`. **Esse é
   outro teorema.** Ali o `2ln2` vem de `ln C(2n,n) ~ 2n·ln2`; aqui vem de uma soma de
   comprimentos de intervalos entre primos. Mesma constante, derivações diferentes: é
   coincidência com origem comum trivial (`ln 2`), e não é confirmação. **Não conferi essa
   leitura** — o arquivo não está no bundle e eu a reporto como medição do montador, não minha.

### 6.3 O que faltou, exatamente

Para fechar (b) faltam duas coisas, nenhuma delas obtenível de dentro deste bundle:

- **acesso a literatura externa** (a mesma faixa que `OP-105`/`OP-106` usaram para `C-081`),
  buscando `Omega(binomial(2n,n))`, `total number of prime factors of central binomial
  coefficient`, `2 log 2 pi(n)`, e a partição `p ∈ (n/(k+1), 2n/(2k+1)]` como método;
- **o PDF compilado** `paper_kummercarries.pdf` (2.168.581 B, fora do bundle por binário e
  por tamanho — manifesto §11 e limite 2 da §6). Se ele divergir do `.tex`, a superfície
  publicada afirma outra coisa, e eu não tenho como ver.

Proponho a tarefa correspondente em `outbox/propostas.md`. **Não afirmo originalidade e não
afirmo precedência.**

### 6.4 Achado adjacente: a ação da auditoria nunca foi aplicada

`REGISTRY` linha 208 manda, verbatim: `Citar` `[Teorema conhecido]` `no preprint`. Contei nos
arquivos congelados, com `grep -o "Teorema conhecido" <arquivo> | wc -l`:

| arquivo congelado | `Teorema conhecido` | `Teorema demonstrado` |
|---|---:|---:|
| `paper_kummercarries.tex` | **0** | 21 |
| `24_Rota_Fatoracao_Central_Kummer_Preprint.md` | **0** | 21 |

E `paper_kummercarries.tex` linha 47 (tabela de rigor), verbatim:

> `Valoração Central & Teorema demonstrado & Provado analiticamente; escala limite $2\ln 2 \cdot \pi(n)$ \\`

A ação pendente desde 30/mai **não foi aplicada**, e a linha 47 classifica a valoração central
como `Teorema demonstrado` sem a ressalva. Isto é material para a §6.3 e **não** a responde.

---

## 7. Por qual ramo do critério de morte a tarefa fechou

**Nenhum dos quatro disparou.** Ramo a ramo, contra a medição do §1:

| ramo | o que exigia | medido | disparou |
|---|---|---|---|
| 1 | `Ω/π(n)` fora de 1,29–1,32 em `n = 10⁸`, **ou** os dois caminhos divergirem | `1,315611`, dentro da faixa; `rc = 0`, zero divergências nos 6 degraus | **não** |
| 2 | `frac_meia` subir na direção de 0,5 ao estender a escada | 0,3921 → 0,3930 → 0,3928 → 0,3923 de 10⁵ a 10⁸: desce nas duas últimas décadas | **não** |
| 3 | uma leitura da Rota 22 em que o `1/2` da §3.2 região 2 não seja usado | li o documento: o `1/2` de resíduos aparece **uma vez** (linha 55) e a aritmética das linhas 58, 61 e 64–65 fecha `1,5` com ele | **não** |
| 4 | o item 7 nunca ter afirmado `2·ln2` | afirmou, em `P-012` linha 62 e `REGISTRY` linha 208, e em mais quatro documentos (§8) | **não** |

**Ressalva no ramo 2, e ela importa:** avaliei o ramo na **mesma escada** de `MED-C093`
(10³–10⁸). Não estendi para 10⁹ — estender seria refazer a medição, o que o manifesto §3
proíbe. Então o que eu posso afirmar é que a fração não sobe **dentro da escada medida**; que
ela não subirá acima de 10⁸ é predição do §4, não medição.

**Ressalva no ramo 3:** o ramo não disparou, mas o manifesto §1 abre um ramo que `OP-119` não
previu — "documento intermediário superado" em vez de "erro numérico". Decido no §8.

---

## 8. As sete fontes, e sobre qual objeto cada uma fala

Critério de aceitação 2. Todas citadas verbatim, com caminho e linha, das cópias congeladas em
`bundle/arquivos/`.

| # | fonte (linha) | verbatim | objeto |
|---|---|---|---|
| 1 | `22_Rota_...Central_Kummer.md` **linha 30** | `$$ \lim_{n \to \infty} \frac{\Omega\binom{2n}{n}}{\pi(n)} = \frac{3}{2} $$` | **a grandeza em disputa**, valor `3/2` |
| 2 | `24_Rota_...Preprint.md` **linha 197** | `$$ \lim_{n \to \infty} \frac{\Omega\binom{2n}{n}}{\pi(n)} = 2\ln 2 \approx 1.386294 $$` | **a mesma grandeza**, valor `2ln2` |
| 3 | `paper_kummercarries.tex` **linha 395** | `\lim_{n \to \infty} \frac{\Omega\binom{2n}{n}}{\pi(n)} = 2\ln 2 \approx 1.386294` | **a mesma grandeza**, na fonte LaTeX do Artigo 2 |
| 4 | `P-012_.../PROPOSTA.md` **linha 62** | `7. **Soma de Valorações Centrais:** A soma de valorações acumuladas no centro escala exatamente como $2\ln 2 \cdot \pi(n)$ no limite.` | **a mesma grandeza**, como o item 7 foi enunciado |
| 5 | `obsidian/brain/REGISTRY.md` **linha 208** | `**Auditoria P-012 (atribuição):** itens 1–2 = **Teorema de Kummer (1852)**, 3–4 = Legendre [conhecidos]; só 5–7 candidatos a originalidade real (ex.: 7 ~ 2·ln2·π(n)). Citar` `[Teorema conhecido]` `no preprint` | **atribuição** do item 7 na superfície canônica; cita o valor de passagem |
| 6 | `00_Hub_Pesquisa.md` **linha 33** | `[[22_Rota_Teorema_Soma_Valoracoes_Central_Kummer]] - Rota 5.7: O Teorema da Soma de Valorações Centrais de Kummer e a escala $2\ln 2 \cdot \pi(n)$.` | **o índice que aponta para a fonte 1**, descrevendo-a com o valor da fonte 2 |
| 7 | `05_Roadmap_Completo_Pesquisa.md` **linha 101** | `*Objetivo*: Mostrar a equivalência assintótica $\Omega\binom{2n}{n} \sim 2\ln 2 \cdot \pi(n)$ corrigida para escalas finitas.` | **o objetivo declarado da sub-rota 5.7**, que é a própria Rota 22 |

**A leitura que eu escolho, e por quê.** O manifesto §1 diz que o bundle sustenta duas leituras
— "erro numérico do item 7" (a de `OP-119`) e "documento intermediário superado pelo próprio
preprint sucessor" — e que a escolha é minha. **Escolho a segunda**, e a decido por três
observações do bundle, nenhuma por contagem de documentos:

1. **o índice que linka a Rota 22 já a descreve com `2ln2`** (fonte 6, linha 33). Um índice
   não discorda do documento que ele indexa por acidente: discorda porque o conteúdo mudou
   depois e o documento não foi atualizado;
2. **o roadmap declara `2ln2` como o objetivo da própria sub-rota 5.7** (fonte 7, linha 101) —
   isto é, do trabalho de que a Rota 22 é o produto;
3. **o script de validação que a Rota 22 nomeia implementa `2ln2`** (§5). A validação citada
   pela Rota 22 já traz o outro número.

Ou seja: `2ln2` está no índice, no roadmap, no script de validação, no preprint sucessor, no
`.tex`, na `P-012` e no `REGISTRY`. A Rota 22 é **a única superfície que ficou parada em
`3/2`**, e o resto do lab seguiu sem ela. Isso muda **o texto da correção** (nota de superação,
não errata isolada) e **não** muda a existência dela.

E muda quem retrata o quê: **a `OP-119` supôs que o item 7 estava errado. Está certo.** Quem
está errado é a Rota 22 — e a medição do §1 concorda com o item 7, não com ela.

**Limite desta leitura:** ela é inferência sobre *ordem de escrita*, e eu **não tenho datas**.
Nenhum dos sete arquivos congelados traz `criado_em`/`atualizado_em`, e eu não posso consultar
histórico de git (fora do bundle). A leitura se apoia em coerência de conteúdo, não em
cronologia medida. Se o `revisor-integrador` tiver acesso ao histórico e ele contradisser isto,
o histórico ganha.

---

## 9. Scripts auxiliares deste resultado (reproduzíveis)

Nenhum lê o repositório. Só aritmética. Rodados com `node v26.7.0`.

**(a) conferência das duas escritas da soma (§3):**

```js
let A = 0, B = 0, maxdif = 0;
for (let k = 1; k <= 20000000; k++) {
  const a = 2/(2*k+1) - 1/(k+1);
  const b = 1/(k+0.5) - 1/(k+1);
  maxdif = Math.max(maxdif, Math.abs(a-b));
  A += a; B += b;
}
console.log(A.toFixed(9), B.toFixed(9), maxdif, (2*Math.log(2)-1).toFixed(9));
```

**(b) predição `li` da fração `frac_meia` (§4, tabela 10³–10⁸):**

```js
function li(x) { // Simpson composto em dt/ln t, de 2 a x
  if (x <= 2) return 0;
  const N = 200000, h = (x - 2) / N;
  let s = 1/Math.log(2) + 1/Math.log(x);
  for (let i = 1; i < N; i++) s += (i % 2 ? 4 : 2) / Math.log(2 + i*h);
  return s * h / 3;
}
for (const n of [1000,10000,100000,1000000,10000000,100000000]) {
  const sq = Math.sqrt(2*n); let num = 0;
  for (let m = 1; ; m++) {
    const hi = n/(m+0.5), lo = n/(m+1);
    if (hi <= sq) break;
    num += li(hi) - li(Math.max(lo, sq));
    if (lo <= sq) break;
  }
  console.log(n, (num / li(n)).toFixed(6));
}
```

A extensão a 10¹⁶ (§4, segunda tabela) troca `li` pela série assintótica
`ln li(e^L) = L − ln L + ln(Σ_{k≥0} k!/L^k)` truncada em `k = 12`, e trabalha em escala
logarítmica. **Essa variante não vale abaixo de ~10⁵** (devolve −2,0 em 10³) e por isso as
duas tabelas são separadas.

---

## 10. TEXTO PROPOSTO DA CORREÇÃO — **proposta, não aplicada**

⚠️ **Nada disto foi escrito em `obsidian/`.** É texto redigido para o `revisor-integrador`
aplicar, se a barra de `AGENTS.md` §2.5 for atravessada. Eu não promovo, não retrato e não
reclassifico. `AGENTS.md` §2.4: registro histórico datado **se anota, não se reescreve** — por
isso as duas propostas abaixo são **anexos**, e nenhuma altera texto existente nem o estado 🟡.

### 10.1 `obsidian/brain/REGISTRY.md`, linha 208 (`C-093`)

**A linha 208 não precisa de correção de valor: o `2·ln2·π(n)` dela está certo, e a medição o
sustenta.** O que ela precisa é de nota, por três motivos que ela hoje não registra. Texto
proposto, para **acrescentar ao final da célula de nota de `C-093`**, preservando tudo que já
está lá:

> **T-054 (18/ago):** valor do item 7 **confirmado por medição** — `Ω(C(2n,n))/π(n)` regenerada
> por identidade de Legendre com cross-check por carries de Kummer até `n = 10⁸`, zero
> divergências; erro do modelo `2ln2` = 0,006 e do modelo `3/2` = 0,108 em `n = 10⁸`
> (`research/evidencias/omega-central-binomial.c`, `sha256 e42398…3938f`;
> `research/evidencias/externas/MED-C093-omega-central-2ln2.md`). ⚠️ A Rota 22
> (`labs_archive/relacao_primo_quadrado_avancado/22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md`)
> **contradiz esta linha**, enuncia `3/2` com `Q.E.D.` e está **superada** pela §4.7 da Rota 24
> — ver nota anexada lá. ⚠️ A ação `Citar [Teorema conhecido] no preprint` **continua não
> aplicada**: `paper_kummercarries.tex` e `24_Rota_...Preprint.md` têm **0** ocorrências de
> `[Teorema conhecido]` e 21 de `[Teorema demonstrado]` (medido em 18/ago). ⚠️ Originalidade do
> item 7 **não decidida**: a identidade é Legendre [conhecido]; só a assintótica `lim = 2ln2`
> resta como candidata, e falta varredura de literatura externa — ver proposta em
> `research/tarefas/T-054/outbox/propostas.md`.

*Retrato datado.* Os `sha256` e as contagens acima foram tomados em 2026-08-18 contra as cópias
congeladas em `research/tarefas/T-054/bundle/arquivos/`; o `REGISTRY` vivo pode ter mudado
(`OP-113`).

### 10.2 `22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md` — nota anexada

Texto proposto, para **acrescentar ao final do arquivo**, sem alterar nenhuma linha existente:

> ---
>
> ## Nota de superação — anexada em 2026-08-18 (`T-054`, agente-cientifico; não retroativa)
>
> **Este documento está superado quanto ao valor assintótico.** O limite correto é
> `lim Ω(C(2n,n))/π(n) = 2ln2 ≈ 1,386294`, enunciado e demonstrado na §4.7 de
> `24_Rota_Fatoracao_Central_Kummer_Preprint.md` (linhas 191–201) e em
> `paper_kummercarries.tex` linha 395. O `3/2` das §2 (linha 30), §3.2 (linhas 58, 61, 64–65) e
> §1 (linha 18) **não se sustenta**.
>
> **O passo defeituoso é um só, e está na §3.2, região 2, linha 55:** *"Sob hipótese de
> distribuição uniforme de resíduos, a probabilidade é de 1/2"*. A hipótese é declarada e nunca
> testada, e é falsa. A fração real `#{p ∈ (√2n, n] : n mod p ≥ p/2}/π(n)` foi medida
> diretamente em `n = 10³…10⁸` e vale **0,369 / 0,388 / 0,392 / 0,393 / 0,393 / 0,392** — nunca
> 0,5, e decrescente desde `10⁶`. O valor correto é `Σ_{k≥1} (2/(2k+1) − 1/(k+1)) = 2ln2 − 1 =
> 0,386294`, e o resíduo até 0,392 é a correção logarítmica de `π`, compatível com `c/ln n`,
> `c ≈ 0,11`. Trocando `1/2` por `2ln2 − 1` na linha 58, o limite da linha 65 vira
> `1 + (2ln2 − 1) = 2ln2`.
>
> **O que continua de pé:** a §3.1 (identidade exata de Legendre-Kummer,
> `Ω = Σ_{p≤2n} (2s_p(n) − s_p(2n))/(p−1)`) — checada por dois caminhos de cálculo da mesma
> identidade de base (Legendre e carries de Kummer), checagem de implementação e não de
> modelo, até `n = 10⁸`, zero divergências (`RC-T-054`, achado 1: a identidade vale em base
> composta, 45/45 testes, então a checagem não pode falhar por erro de modelo). A §3.1
> **não** está em disputa e é o que o programa da medição computa.
>
> **⚠️ A §4 não é sustentada pelo script que ela nomeia.** A §4 afirma que
> `experiments/18_kummer_central_valuation_sum.py` confirmou convergência "para o limite teórico
> de 1.5". O script **não implementa modelo `1,5` nenhum**: sua linha 55 é
> `c1 = 2 - 2 * math.log(2)`, e as três curvas plotadas (linhas 93–95) são `interval theory`,
> `2ln2·π(n)(1 − 1/ln n)` e `2ln2·π(n)`. As únicas ocorrências de `1.5` no arquivo são
> `linewidth=1.5`.
>
> **⚠️ A hipótese de uniformidade da §3.2 região 1** (linha 47, dígitos "independentes e
> uniformemente distribuídas") **continua não testada.** Ela não afeta a decisão acima — entra
> idêntica nos dois modelos e vale `π(√2n)/π(n) = 0,00029` em `n = 10⁸` — mas ninguém a mediu.
>
> **Evidência:** `research/evidencias/externas/MED-C093-omega-central-2ln2.md`;
> regeneração independente em `research/tarefas/T-054/outbox/resultado.md`
> (`research/evidencias/omega-central-binomial.c`, `sha256 e42398…3938f`, 3.553 B; `rc = 0`).
>
> **Registro histórico preservado:** nada acima foi reescrito. Esta nota anota
> (`AGENTS.md` §2.4).

### 10.3 O que eu **não** redigi, de propósito

- **não redigi retratação `R-14`** nem mudança do estado 🟡 de `C-093`. Minha leitura é que
  **cabe** avaliar retratação da metade assintótica da Rota 22 — não do claim `C-093`, cujo
  item 7 a medição sustenta. **Escrevo que cabe e paro aqui**, que é o que a §3 do manifesto
  manda;
- **não redigi correção do `00_Hub` nem do `05_Roadmap`**: eles já dizem `2ln2` e estão certos;
- **não redigi rótulo `[Teorema conhecido]` para o preprint.** Ele depende da §6, que ficou
  aberta: aplicar o rótulo agora seria classificar sem precedência, exatamente o que a §7 do
  manifesto proíbe.

---

## 11. Avaliação da varredura do montador (§6 do manifesto)

Critério de aceitação 7 — julgar, não repetir. Concordo com a maior parte e **discordo em dois
pontos medidos**.

### 11.1 O que o método sustenta

O método é o certo para o que se propõe: script `node` com decodificação explícita em vez de
`grep` (que pula UTF-16 em silêncio — 261 arquivos aqui, o defeito de `OP-098`), e lista de
grafias em unicode/ASCII/LaTeX em vez de uma grafia só (`OP-074`, `OP-093`). Os 50 arquivos não
decodificados e os 395 binários estão declarados como limite, não escondidos. Isso é o padrão
correto e sustenta os **positivos** que ele reporta — e confirmei um dos negativos dele por
outro caminho no §12.

### 11.2 Discordância 1 — o padrão `3/2` perde 2 das 5 ocorrências no próprio arquivo em disputa

O manifesto diz: *"3 são a Rota 22 (linhas 18, 30, 64)"*. Rodei
`grep -n "1\.5\|frac{3}{2}\|3/2"` sobre a cópia congelada e achei **5**: linhas 18, 30, 64,
**65** e **73**.

- **linha 65:** `Dividindo ambos os lados por $\pi(n)$, obtemos a razão limite exata de $1.5$ ($3/2$).`
  — o padrão `= 3/2` não casa `($3/2$)`, e `1.5 \pi` / `1.5 \cdot` não casam `de $1.5$`;
- **linha 73:** `A razão empírica ... converge estavelmente para o limite teórico de $1.5$.`
  — o padrão previa `teorico de 1,5` (sem acento, com vírgula), e o texto tem `teórico de $1.5$`.

**Consequência.** Não muda a conclusão — as duas linhas perdidas também dizem `3/2`, e reforçam
que o `3/2` está concentrado na Rota 22. Mas **enfraquece o negativo**: um padrão que perde 40%
das ocorrências dentro do único arquivo que ele cobre não sustenta com a mesma força a
afirmação *"nenhuma outra fonte do projeto afirma `3/2`"* sobre 8.621 arquivos. Eu leria esse
negativo como **provável, não estabelecido**. Isto é uma instância do limite 3 que o próprio
montador declarou — só que maior do que ele estimou, e mensurável de dentro do bundle.

### 11.3 Discordância 2 — as contagens de rótulo de rigor

O manifesto reporta 19 `Teorema demonstrado` no `.tex` e 11 no `24_Rota`. Rodei
`grep -o "Teorema demonstrado" <arquivo> | wc -l` nas cópias congeladas: **21 e 21** (e
`grep -c`, por linha, dá os mesmos 21 e 21 — não é diferença de ocorrência × linha). Confirmo
o número que decide (`Teorema conhecido` = **0** nos dois), e ele é o que importa; mas duas das
três contagens divergem, e a do `24_Rota` quase dobra.

### 11.4 Qual dos três limites declarados pesa mais

1. **limite 1 (literatura externa) — de longe o mais pesado.** É o único que impede fechar o
   critério de aceitação 4, e nenhuma varredura deste repositório o resolve. Toda a §6 fica
   aberta por causa dele;
2. **limite 2 (os 395 binários, entre eles `paper_kummercarries.pdf`) — segundo.** O PDF é a
   superfície **publicada** do Artigo 2. Se ele divergir do `.tex`, a divergência está no que
   saiu para fora, e este bundle não permite ver;
3. **limite 3 (grafia não prevista) — o menos pesado, mas maior do que o declarado**, pela
   §11.2. Pesa pouco porque a estrutura das sete fontes já explica a divergência sem precisar
   de um oitavo documento; pesa mais do que o texto sugere porque foi medido errando dentro do
   arquivo alvo.

### 11.5 O que faltaria medir

- `Ω_small` (`p ≤ √(2n)`) separadamente. A Rota 22 §3.2 **região 1** (linha 47) carrega uma
  **segunda** hipótese de uniformidade — *"dígitos ... como variáveis aleatórias independentes
  e uniformemente distribuídas"* — e **eu não a testei**. Ela entra idêntica nos dois modelos
  (`π(√2n)/π(n) = 0,00029` em `n = 10⁸`), então não afeta a decisão `2ln2 × 3/2`, mas
  **continua não verificada** e ninguém mediu;
- o PDF contra o `.tex`;
- a varredura de literatura da §6.3.

---

## 12. Terceiro item — as Rotas 16 a 21 herdam a hipótese de uniformidade?

Só depois de fechar a 22, como o planejador ordenou. **Resposta: não herdam**, e a razão é
estrutural, não só terminológica.

Rodei `grep -n -i "hipotese\|hipótese\|assum\|uniform\|aleat\|probabilidade\|heuristic"` e
`grep -n "frac{1}{2}\|1/2\|0\.5\|exata\|exato\|Q.E.D"` e `grep -n "independen"` sobre as seis
cópias congeladas (36.497 B no total, lidas). **Confirmo o negativo do montador** — zero
ocorrências de `uniforme`/`uniformidade`/`equidistrib` — e confirmo também a localização exata
das três ocorrências da palavra `independentes` que ele reporta: **Rota 17 linha 82, Rota 18
linha 71, Rota 20 linha 61.** (O radical `independen` dá 7 linhas, as outras quatro sendo
`independente`/`independência` no mesmo sentido combinatório.)

Acrescento a leitura que a varredura por termo não dá:

**As seis contam sobre um conjunto de índice completo; a 22 soma sobre os primos.** As Rotas
16–21 enunciam identidades **exatas e fechadas** sobre *todas* as `p^m` primeiras linhas de
Pascal ou sobre *toda* uma linha fixa — conjuntos finitos e completamente enumerados, onde
"média" é média exata por construção e não hipótese distributiva:

- Rota 16 linha 25: *"A razão entre essas quantidades satisfaz a identidade linear exata"*;
- Rota 17 linha 24: *"satisfaz a identidade exata"*; linha 65: *"A discrepância observada foi
  exatamente zero em todos os testes"*;
- Rota 18 linha 24: contagem de `binom(n,k)` com *"valoração p-adic exatamente"* `K`;
  linha 88: *"o desvio ... foi **exatamente zero**"*;
- Rota 19 linha 57: a média `(p-1)/2` é a **média aritmética exata** dos dígitos de `0` a
  `p^m − 1`, não uma probabilidade assumida; linha 88: desvio *"exatamente zero"*;
- Rota 20 linha 18: *"provamos uma identidade exata, fechada e geral"*; linha 86: desvio
  *"exatamente zero"*;
- Rota 21 linha 26: `μ_p(p^m) = m/2 − 1/2 − 1/(p−1) + ε_p(m)`, **derivada da forma fechada
  exata `T_p(p^m)` da Rota 20** (linhas 13 e 42), com `ε_p(m)` provado `O(p^{-m})`. O `m/2`
  aqui é resultado de uma conta exata, **não** um `1/2` assumido.

As três ocorrências de `independentes` são, como o montador leu, sobre **fatoração de escolhas
de dígitos em contagem combinatória exata** — Rota 18 linha 71 diz explicitamente *"para
qualquer sequência de carries fixa `C`, as escolhas locais dos dígitos são independentes"*, que
é afirmação de produto cartesiano, não de distribuição.

**Por que a 22 é diferente, e por que isso é a lição.** A Rota 22 é a única das sete que soma
sobre **os primos `p ≤ 2n`** — um conjunto cuja densidade natural é `1/ln p`, não uniforme. É
exatamente aí que "assumir uniformidade" deixa de ser inofensivo: a medição do §4 mostra que a
ponderação `1/ln p` é a diferença entre `0,5` e `0,386294`. As Rotas 16–21 nunca ponderam por
primo, e por isso não têm onde herdar o defeito.

**Limite:** li as seis integralmente (36.497 B) procurando hipótese distributiva, e não achei.
**Não** conferi a corretude das identidades delas, **não** rodei os scripts que elas citam, e
**não** repeti para elas a checagem do §5 (documento × script nomeado) — que, dado o que o §5
achou na Rota 22, é candidata a valer a pena. Proponho isso em `outbox/propostas.md`.

---

## 13. O que eu medi, o que eu não medi, e o limite do que afirmo

**Medi (comando nomeado, saída publicada):**

- `sha256` e tamanho de `omega-central-binomial.c` (§1.1) — conferem com o manifesto;
- `Ω(C(2n,n))`, `π(n)`, `π(2n)`, `razao`, os dois modelos e `frac_meia` em `n = 10³…10⁸`
  (§1.4), por identidade exata de Legendre com cross-check independente por carries de Kummer,
  `rc = 0`, zero divergências, ground truth de `π` conferido em três pontos;
- a igualdade termo a termo das três escritas da soma `2ln2 − 1` (§3);
- as ocorrências de `1.5`/`3/2` na Rota 22 e no script Python (§5, §11.2) e as contagens de
  rótulo de rigor (§6.4, §11.3), por `grep` nomeado sobre cópias congeladas;
- a ausência de hipótese distributiva nas Rotas 16–21 (§12), por `grep` nomeado **e** leitura
  integral dos 36.497 B.

**Calculei, mas não é medição do corpus:** a predição `li` da fração (§4). Aritmética pura,
sem ler arquivo; mostra compatibilidade, não prova.

**Li, não rodei:** tudo que este documento diz sobre o *conteúdo* das sete fontes e das Rotas
16–21 vem de leitura das cópias congeladas, com o `grep` nomeado quando houve contagem.

**Não medi:**

- **literatura externa** — proibido pelo papel, ausente do bundle. É por isso que a §6 fica
  aberta;
- **`paper_kummercarries.pdf`** contra o `.tex` — fora do bundle (binário, 2.168.581 B);
- **`outputs/csv/kummer_central_valuation_sum.csv`** — fora do bundle por tamanho. **Não contei
  nada sobre ele** e não reaproveitei número dele;
- **a hipótese de uniformidade da região 1** da Rota 22 (§11.5);
- **a escada acima de `n = 10⁸`** — seria refazer a medição;
- **a corretude das identidades das Rotas 16–21**, e o cruzamento documento × script nelas;
- **cronologia** — não tenho datas dos sete arquivos nem acesso a histórico (§8, limite).

**O limite do que afirmo.** Afirmo que **a evidência disponível sustenta `2ln2` e não `3/2`**
para `lim Ω(C(2n,n))/π(n)`, e que o passo que produz o `3/2` é a hipótese de uniformidade não
testada da Rota 22 §3.2 linha 55. **Não afirmo** que `2ln2` esteja provado — a demonstração é
do bundle, não minha, e eu conferi a aritmética dela, não a completude. **Não afirmo**
originalidade nem precedência de nada. **Não promovi, não retratei e não reclassifiquei
claim.** O estado 🟡 de `C-093` está como estava. **Nada foi escrito fora de
`research/tarefas/T-054/outbox/`.**

**Retrato datado.** Toda afirmação sobre conteúdo de arquivo do repositório nesta entrega vale
para as cópias **congeladas no bundle em 2026-08-17**, exceto o `sha256` do `.c` (§1.1), que é
do arquivo vivo em 2026-08-18. Fonte legada muda por rotina (`OP-113`); não trate nada disto
como invariante do estado atual de `obsidian/`.
