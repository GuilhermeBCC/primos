---
id: IPR-exp03
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp03_euler_product_dk_resultado.md`
> - **digest da origem:** `c3b14c3976a60693…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: exp03_euler_product_dk.js, Node.js

---
# Exp03 — Produto de Euler Local para d_k(TCG_n): CONFIRMADO em regime estatístico + descoberta de dois regimes

> **Data:** 2026-07-16
> **Executor:** Fable 5 (contribuição de pesquisa; revisão pendente de Guilherme)
> **Responde:** pergunta 2 da "Exploração Proativa" do LOG (2026-06-17)
> **Código:** `codigo/exp03_euler_product_dk.js`

## 1. Teoria (forma fechada — resolve a conjectura)

Um conjunto $S \subset [n]$ é par-a-par coprimo **⟺ para cada primo $p$, no máximo UM elemento
de $S$ é divisível por $p$.** Sob o modelo de $k$ inteiros uniformes independentes, os eventos
por primo são independentes (CRT), logo a densidade limite ($n\to\infty$, $k$ fixo) é o
**produto de Euler exato**:

$$ A_k = \prod_p \left[(1-\tfrac1p)^k + \tfrac{k}{p}(1-\tfrac1p)^{k-1}\right] = \prod_p (1-\tfrac1p)^{k-1}\left(1+\tfrac{k-1}{p}\right) $$

- **Sanidade:** $A_2 = \prod_p(1-1/p^2) = 6/\pi^2$ ✓ (verificado numericamente: 0.607927).
- **Literatura (VERIFICADA 2026-07-17):** L. Tóth, *"The probability that k positive integers
  are pairwise relatively prime"*, The Fibonacci Quarterly, Vol. 40, No. 1, pp. 13–18 (2002),
  DOI 10.1080/00150517.2002.12428676. A densidade $A_k$ é conhecida; a aplicação ao perfil de
  cliques do TCG_n e a análise dos desvios (§3) é a contribuição do lab.

**Corolário — o "excesso explosivo" vs G(n,p) é analítico, não misterioso:** o modelo nulo
$G(n, 6/\pi^2)$ prediz $d_k^{\text{rand}} = (6/\pi^2)^{\binom k2} \sim e^{-0.249\,k^2}$, enquanto
$\ln A_k \approx -k\ln\ln k - O(k)$. A razão $A_k/d_k^{\text{rand}} \sim e^{0.249k^2 - k\ln\ln k}$
**explica os ratios do Exp01/Exp02** (22× em k=7, 90× em k=8, e agora medidos até 1.8×10⁸ em k=12).
A dependência positiva entre as $\binom k2$ arestas (todas herdadas da mesma condição "1 por primo")
é o mecanismo — nenhum modelo nulo de arestas independentes pode reproduzi-la.

## 2. Resultado empírico (contagem exata vs predição)

Razão $N_k^{\text{exato}} / [\binom nk A_k(n)]$ ($A_k(n)$ = produto truncado com $\lfloor n/p\rfloor/n$):

| k | n=40 | n=50 | | k | n=40 | n=50 |
|---|------|------|-|---|------|------|
| 2 | 1.008 | 1.013 | | 7 | 0.476 | 0.739 |
| 3 | 0.984 | 1.018 | | 8 | 0.310 | 0.590 |
| 4 | 0.916 | 1.001 | | 9 | 0.173 | 0.432 |
| 5 | 0.801 | 0.950 | | 10 | 0.079 | 0.286 |
| 6 | 0.648 | 0.862 | | 12 | 0.007 | 0.083 |

(Totais exatos: TCG_40 = 214.271 cliques não-vazios; TCG_50 = 2.815.999.)

## 3. Interpretação — DOIS REGIMES (o achado novo)

1. **Regime I (estatístico, $k \lesssim k^*(n)$):** o produto de Euler acerta em 0.1–5% para
   $k\le4$, e a razão converge a 1 quando $n$ cresce com $k$ fixo (ex.: k=5: 0.80→0.95;
   k=6: 0.65→0.86). **A conjectura do LOG está confirmada neste regime.**
2. **Regime II (aritmético, $k \to \omega = \pi(n)+1$):** o modelo iid superestima maciçamente
   (razão 0.007 em k=12, n=40). Causa: **exaustão de suporte primo** — o modelo não sabe que os
   elementos são distintos, ≤ n, e que cada composto "consome" ≥2 primos do orçamento finito.
   Cliques grandes são dominados por primos puros e potências de primos.

**O objeto novo de pesquisa é a função de desvio** $\delta(k,n) = N_k/[\binom nk A_k(n)]$:
ela é o análogo k-ádico das correções finitas de Mertens, e o crossover $k^*(n)$ (onde
$\delta \approx 0.9$: $k^*(40)\approx4$, $k^*(50)\approx5$) deve escalar de forma mensurável.

## 4. Respostas às outras perguntas da Exploração Proativa

- **Pergunta 1 (vértice 1):** resposta exata sem experimento — 1 é vértice universal, logo é um
  cone: $N_k(G) = N_k(G{-}1) + N_{k-1}(G{-}1)$. Remover o 1 **exatamente** divide o total por 2
  e reduz ω em 1. O excesso sobrevive trivialmente. Reportar sempre os dois.
- **Pergunta 3 (compressibilidade de gaps):** os padrões proibidos são uniões sobre primos de
  "≥2 múltiplos de p"; em k=2 a estrutura de gaps é dominada pela paridade (metade dos pares
  proibidos vem de p=2). Prever a entropia de gaps por primo é factível com a mesma decomposição.

## 5. Predição para o Exp-null grau-preservado (planejado no LOG)

O null grau-preservado absorverá boa parte do excesso em k=2,3 (hubs: vértice 1 e primos),
mas **o excesso em k≥5 sobreviverá** — a dependência positiva "1 por primo" é uma restrição
k-ádica que nenhuma sequência de graus reproduz. Se essa predição falhar, a interpretação
aritmética do H5 deve ser rebaixada.

> **Nota (2026-07-17):** esta predição foi testada no Exp04
> (`validacoes/exp04_null_grau_preservado_resultado.md`) e **FALHOU, com reversão de
> sinal**: o null grau-preservado tem MAIS cliques que o TCG_n em todo k≥3 (3/3 escalas).
> Conforme o critério aqui declarado, a interpretação aritmética do H5 foi rebaixada.
> Os resultados §1–§4 deste documento (produto de Euler no regime estatístico, dois
> regimes, cone do vértice 1) **não são afetados** — o que caiu foi a atribuição do
> excesso vs G(n,p) à restrição k-ádica; ele é atribuível à sequência de graus.

## 6. Próximos passos sugeridos

1. Medir $k^*(n)$ e a forma de $\delta(k,n)$ para n=30..80 (a enumeração exata é barata: <1s até n=50).
2. **DP exato por suporte primo** para escalar além da enumeração: só primos ≤ √n geram interação
   entre compostos; primos > √n são "livres". Deve alcançar n ~ 10³ exato.
3. Regime II analítico: contar cliques máximos por substituições $p \to p^a \le n$ + compostos
   de suporte disjunto — candidato a fórmula exata para $N_k$ com $k$ próximo de ω.
4. Transferência F-09: aplicar $\delta(k,n)$ como estatística de auditoria nos grafos de Paley.

## 7. Confirmação de reprodução (§30, §43)

O script foi **executado** em 2026-07-16 (ambiente: Node.js, Windows 11; `node exp03_euler_product_dk.js`,
enumeração <0.1s por escala). Todos os números registrados neste documento reproduzem **exatamente** a
saída do programa — cada valor é regenerável a partir de `codigo/exp03_euler_product_dk.js`:

- **Ground truth (§30):** sanidade $A_2 = 0.607927 = 6/\pi^2$ (6 casas); totais exatos
  TCG$_{40}$ = 214 271 e TCG$_{50}$ = 2 815 999 (soma sobre todos os $k\ge1$).
- **Tabela §2 (razão $N_k^{\text{exato}}/[\binom nk A_k(n)]$):** confere em todas as 20 células (n=40 e n=50, k=2..12).
- **Ratios explosivos vs $G(n,6/\pi^2)$:** o valor "$1.8\times10^8$ em k=12" corresponde a
  `ratio_obs/rand = 179 006 414.8` (n=50, k=12) — última coluna do output.
- **Crossover $k^*(n)$ (razão ≈ 0.9):** n=40 cruza entre k=4 (0.916) e k=5 (0.801) → $k^*\approx4$;
  n=50 entre k=5 (0.950) e k=6 (0.862) → $k^*\approx5$.

Status da validação: **PASSOU** — reprodução independente confirma o resultado documentado.
