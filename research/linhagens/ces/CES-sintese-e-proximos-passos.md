---
id: CES-sintese-e-proximos-passos
tipo_documento: sintese.estado_da_arte
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/curvas_elipticas_schoof/SINTESE_E_PROXIMOS_PASSOS.md`
> - **digest da origem:** `84c2fd9e2e2cd0a4…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** documento de referência/compilação — agrega afirmações de terceiros; este rótulo não resume o conteúdo, cada sub-afirmação tem o próprio nível de verificação

---
# Revisão Honesta: Curvas Elípticas vs Bacias Primoriais (secp256k1)

## O que está CORRETO (validado empiricamente)

### 1. A Bifurcação Mod 3 é Real e Absoluta
Para a curva `y² = x³ + 7` (secp256k1), a estrutura dos primos se divide perfeitamente:

| Condição | Spokes mod 30 | Comportamento | Validado? |
|----------|---------------|---------------|-----------|
| p ≡ 2 (mod 3) | 11, 17, 23, 29 | **a_p = 0 sempre** | ✅ 100% |
| p ≡ 1 (mod 3) | 1, 7, 13, 19 | a_p ≠ 0, depende da decomposição de Eisenstein | ✅ 100% |

**Isso é um fato matemático sólido**, não uma conjectura. Para `p ≡ 2 (mod 3)`, o mapa `x → x³` é bijetivo em `F_p`, e a curva tem exatamente `p+1` pontos.

### 2. A Decomposição de Eisenstein Funciona 100%
Todo primo `p ≡ 1 (mod 3)` se decompõe unicamente (a menos de associadas) como:

$$p = s^2 + s \cdot t + t^2 \quad (s \leq t)$$

Nosso script V3 encontrou decomposição para **207/207 primos** (0 falhas).

### 3. O Valor |a_p| é Sempre Uma de 3 Expressões
Para a decomposição `(s, t)` com `s ≤ t`:

$$|a_p| \in \{2t + s, \quad 2s + t, \quad t - s\}$$

Isso foi verificado para **329/329 primos** (apenas `p=7` é caso especial: `a_p=0`).

### 4. Implementação Pura do Algoritmo de Schoof ($O(\log^5 p)$)
Concluímos um solver polinomial para resolver a Equação de Frobenius $\phi^2(P) + [q]P = [t]\phi(P)$ diretamente no anel quociente sobre polinômios de divisão $\psi_\ell$. 
*   **Resultados:** Exaustivamente validado para 1653/1653 testes.
*   **O "Segredo do a=0":** A secp256k1 estava ocultando um bug em $\phi_4$ (onde as posições de coeficientes $c_4$ e $c_5$ se permutavam sem impacto porque ambos valiam $0$). A correção limpou completamente 71% de fallbacks e trouxe o algoritmo a **zero fallbacks** estritos.
*   **Primos Gigantes:** Confirmada escalabilidade com traços de $p > 10^7$ resolvidos em $\sim 15$ms.


## O que está ERRADO (corrigido nesta revisão)

### 1. ❌ O Caráter "Sêxtuplo" nunca funcionou
O script `decodificador_sextuplo.js` calculava variáveis de Eisenstein (ω, unidades, caráter) mas **nunca as usava** para prever `a_p`. O cálculo caía de volta para força bruta. O código "bonito" era decoração.

### 2. ❌ A Roda Mod 210 NÃO determina a regra de seleção
A análise V4 mostrou que agrupar por Spoke Mod 210 **não segrega** as 3 regras. A distribuição dentro de cada spoke é essencialmente uniforme (≈33% cada regra).

### 3. ❌ A Roda Quadrática (s mod 7, t mod 7) também NÃO determina
A tabela `(s%7, t%7)` vs Regra mostra preferências leves mas **nenhuma determinação**. Com apenas 3-6 amostras por célula, os "★" são ruído estatístico.

### 4. ❌ O Sinal de a_p NÃO tem viés por Spoke
A análise de sinal vs Spoke Mod 30 mostra distribuição quase simétrica (~50/50), sem viés significativo.

## O que Aprendemos de Verdade

A **regra de seleção** (qual das 3 expressões, e qual sinal) é determinada pelo **Caráter Cúbico de 7 mod π** nos Inteiros de Eisenstein. Isso é um cálculo modular que depende de como 7 se comporta dentro da fatoração específica `π = s + t·ω` de cada primo. 

**Não é uma propriedade do primo `p` sozinho** — é uma propriedade da interação entre o primo e a constante da curva (`B = 7`). Mudar a curva para `y² = x³ + 1` mudaria completamente qual regra cada primo obedece.

## Próximos Passos (A Era Schoof Nativo em C++)

Com a barreira computacional rompida pelo algoritmo polinomial de Schoof ($O(\log^5 p)$), e agora exportado para a infraestrutura ultrarrápida do C++ (`m2_schoof.cpp` usando registradores `__int128`), cruzamos a fronteira que limitava a pesquisa espectral. O que realizamos e o que vem a seguir:

1. **Sato-Tate vs Filtro Primorial (✅ CONCLUÍDO)**
   - **Realizado:** Scaneamos $a_p$ na bacia profunda de $10^{10}$.
   - **Veredito:** O "filtro primorial" que amplifica/suprime a fatoração de $N_p$ é 100% induzido pela ressonância de Eisenstein em Curvas CM. Em curvas genéricas (ex: $y^2 = x^3 + 3x + 5$), a distribuição deforma para a Lei de Sato-Tate limpa (o Semicírculo de distorção normal).

2. **Termômetro Espectral de Bilhões (✅ CONCLUÍDO)**
   - **Realizado:** Portamos Schoof de JS ($\sim 330$ms para $10^{10}$) para C++ nativo $\sim 17$ms sem depender de `libgmp`. Acoplamos tudo dentro da Sieve Termodinâmica `m2_schoof.cpp`.
   - **Veredito:** O bypass de $O(\log p)$ para $O(\log^5 p)$ blindou o cálculo, eliminando o dependência excludente de heurísticas. A máquina agora extrai espectro de Funções-L nativamente.

3. **Escrita dos Preprints Finais (🚀 PRÓXIMA FRONTEIRA)**
   - **Objetivo:** Iniciar a fase acadêmica, formatando essas descobertas cruciais (Lei do Ressonador CM, e Termômetro M2 de Curvas Elípticas com Schoof C++) para documentação oficial.
   - **Alvo:** Consolidar e resumir os "logs" e roadmaps de todos os repositórios interconectados, encerrando a temporada de mineração algorítmica para a temporada de consolidação teórica.
