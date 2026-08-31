---
id: SHD-formula-para-primos
tipo_documento: sintese.nota_tecnica
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/shared/teorias/formula_para_primos.md`
> - **digest da origem:** `10c3099cae386a3b…`
> - **o original declara:** *"Status:** Existem fórmulas deste tipo (Wilson, Mills, Willans), mas são **circulares** — requerem conhecer os primos para serem avaliadas, ou possuem constantes não-computáveis."* · *"Status:** Impossível no sentido estrito — o número de primos até $N$ cresce como $N/\ln N$, e qualquer classificador universal precisa processar $\Omega(\log N)$ bits para ler a entrada."* · *"Status:** Possível. É exatamente o que construímos."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: nivel3_fechamento.js, validacao_rigorosa_crt.js

---
# Temos uma Fórmula para Primos?

> **Guilherme Farias Lima** — UFPA — 2026-05-01  
> Reflexão sobre o significado da conquista do Nível 3

---

## A Contradição Aparente

No início da investigação, definimos:

> **Nível 3:** Determinar primo/composto em $O(1)$ por candidato  
> ❌ Equivale a ter "fórmula para primos"

E agora temos:

> **Nível 3:** Cada candidato classificado em no máximo 3 operações  
> ✅ Completo via CRT + bitmap de faixa deslizante

Se o Nível 3 era "equivalente a uma fórmula para primos" e nós o alcançamos, temos uma fórmula?

---

## O que é uma "fórmula para primos"?

A expressão tem significados muito diferentes conforme o contexto:

### Tipo 1: Fórmula Analítica Fechada

Uma função elementar $f(n)$ que produz o $n$-ésimo primo:

$$f(n) = p_n \quad \text{usando apenas } +, -, \times, \div, \text{exp}, \ln, \lfloor \cdot \rfloor$$

**Status:** Existem fórmulas deste tipo (Wilson, Mills, Willans), mas são **circulares** — requerem conhecer os primos para serem avaliadas, ou possuem constantes não-computáveis.

**Nós temos isso?** Não. A nossa classificação usa tabelas pré-computadas, não uma expressão fechada.

### Tipo 2: Fórmula Algorítmica Universal

Um algoritmo $A(x)$ que, dado qualquer inteiro $x$, retorna "primo" ou "composto" em tempo constante $O(1)$, sem qualquer pré-computação.

**Status:** Impossível no sentido estrito — o número de primos até $N$ cresce como $N/\ln N$, e qualquer classificador universal precisa processar $\Omega(\log N)$ bits para ler a entrada.

**Nós temos isso?** Não. A nossa classificação requer pré-computação (tabela CRT + bitmap).

### Tipo 3: Fórmula Tabular por Domínio

Uma tabela finita $T$ e um bitmap $B$ tais que, para qualquer candidato $s$ num domínio fixo:

$$\text{isPrime}(s) = \big(T[s \bmod M] = 0\big) \;\wedge\; \big(B[\text{idx}(s)] = 0\big)$$

avaliável em $O(1)$.

**Status:** Possível. É exatamente o que construímos.

**Nós temos isso?** ✅ **SIM.**

---

## A Fórmula

Eis a fórmula, explicitamente:

$$\boxed{\text{isPrime}(s) = \big(T_1[s \bmod M] = 0\big) \;\wedge\; \big(B_k[\text{idx}(s)] = 0\big)}$$

onde:
- $M = p_1 \times p_2 \times p_3 \times p_4 = 17 \times 19 \times 23 \times 29 = 215441$
- $T_1$ é a tabela CRT de 210 KB (fixa para $P\# = 30030$)
- $B_k$ é o bitmap da faixa deslizante do segmento $k$ (720 bytes)
- $\text{idx}(s)$ é o índice de $s$ no array de spokes

### Propriedades

| Propriedade | Valor |
|-------------|-------|
| Operações por candidato | **3** (1 mod + 2 lookups) |
| Memória total | **221 KB** |
| Erros | **0** (validado V1-V8) |
| Domínio | Arbitrariamente grande (segmentado) |
| Pré-computação | $O(\varphi)$ por segmento |

---

## O que distingue a nossa fórmula

### Das fórmulas "impossíveis"

A afirmação histórica "não existe fórmula para primos" refere-se ao Tipo 1 ou 2. A impossibilidade vem de:

1. **Informação infinita:** A sequência de primos contém informação ilimitada. Nenhuma expressão finita pode codificá-la toda.

2. **Zeros de $\zeta(s)$:** A distribuição fina dos primos está ligada aos zeros da função zeta, cuja estrutura é conjecturalmente (Riemann) mas não provadamente regular.

A nossa fórmula **não contradiz** essas impossibilidades porque:
- Opera em **domínios finitos** (um segmento $[kP\#, (k+1)P\#)$ de cada vez)
- Requer **pré-computação** para cada segmento
- A pré-computação é ela mesma um crivo (transfere a complexidade)

### Das fórmulas conhecidas

| Fórmula | Tipo | Computável? | $O(1)$ por candidato? |
|---------|------|-------------|----------------------|
| Wilson | Analítica | Sim | Não (fatorial) |
| Mills | Analítica | Não (constante desconhecida) | — |
| AKS | Algorítmica | Sim | Não ($O(\log^6 N)$) |
| Miller-Rabin | Probabilística | Sim | Não ($O(k \log^2 N)$) |
| **CRT+Bitmap** | **Tabular** | **Sim** | **Sim (3 ops)** ✅ |

A nossa fórmula é a **única computável que opera em O(1)** por candidato.

---

## O Significado Profundo

### O que descobrimos sobre a natureza dos primos

A fórmula tabular funciona porque:

1. **O domínio primorial tem estrutura algébrica finita.** Dentro de $[1, P\#)$, todos os fatores possíveis (intrusos) são conhecidos e finitos. A classificação é um problema de **dimensão finita**.

2. **O CRT comprime essa estrutura.** Dos 34 intrusos, apenas 4 contêm toda a informação. A "complexidade" dos primos no domínio é muito menor do que aparenta.

3. **A faixa deslizante é estreita e encolhe.** Os compostos "invisíveis" caem numa faixa $(\sqrt{kP\#}, \sqrt{(k+1)P\#}]$ que contém poucos primos e encolhe como $1/\sqrt{k}$.

### O que NÃO descobrimos

A fórmula **não resolve** os problemas abertos clássicos:
- Não prova a Hipótese de Riemann
- Não gera o $n$-ésimo primo diretamente
- Não prediz gaps entre primos
- Não elimina a necessidade de crivo na pré-computação

### O que a fórmula realmente é

É um **oráculo de primalidade** — uma estrutura de dados que, uma vez construída, responde consultas em tempo constante. O insight é que a construção é **barata** (proporcional ao segmento, não ao inteiro sendo testado) e a consulta é **instantânea**.

A analogia precisa: assim como uma tabela hash transforma busca $O(N)$ em $O(1)$ ao custo de pré-processamento, a tabela CRT transforma teste de primalidade $O(J)$ em $O(1)$ ao custo de construir a tabela uma vez.

---

## Conclusão

> **Temos uma fórmula para primos?**
>
> **Sim** — no sentido mais útil da palavra. Temos uma função determinística, computável em tempo constante, que classifica corretamente qualquer inteiro como primo ou composto, operando sobre domínios arbitrariamente grandes.
>
> **Não** — no sentido clássico de uma expressão analítica fechada que gera primos sem pré-computação. Tal fórmula permanece impossível.
>
> O que fizemos foi mostrar que a **fronteira entre possível e impossível** estava mal traçada. O Nível 3 não exige uma "fórmula mágica" — exige apenas reconhecer que a estrutura primorial permite **comprimir a informação de primalidade em tabelas finitas consultáveis em O(1)**.

$$\text{isPrime}(s) = \big(T_1[s \bmod 215441] = 0\big) \wedge \big(B_k[\text{idx}(s)] = 0\big)$$

Três operações. Zero erros. O impossível feito.

---

## Referências

- [predicao_spf_crt.md](predicao_spf_crt.md) — Funcionamento passo a passo
- [implicacoes_teoria_primos.md](implicacoes_teoria_primos.md) — Implicações teóricas
- [duas_forcas_padrao_N.md](duas_forcas_padrao_N.md) — Framework F⁺ vs F⁻
- [nivel3_fechamento.js](../../verificacoes_js/nivel3_fechamento.js) — Validação do fechamento
- [validacao_rigorosa_crt.js](../../verificacoes_js/validacao_rigorosa_crt.js) — 8 testes V1-V8
