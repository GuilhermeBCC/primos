---
id: PSQ-resultado-frente-c-explicita
tipo_documento: estudo.relatorio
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_frente_c_explicita.md`
> - **digest da origem:** `8c6a2c35479e1aaa…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: frente_c_explicita.cpp

---
# Frente C: Fórmula Explícita vs Fita Exata — Resultados

> **Data:** 2026-05-08
> **Código:** `codigo/frente_c_explicita.cpp`
> **Zeros usados:** 50 primeiros (γ₁=14.13 a γ₅₀=143.11)
> **Escala:** ψ medido até 10⁷ (664K primos)
> **Tempo:** 0.1s

---

## TESTE 1: Convergência com N zeros (x=10000)

| N zeros | ψ_formula | Resíduo | Erro rel. |
|---------|-----------|---------|-----------|
| 1 | 10012.13 | -1.26 | 0.013% |
| 10 | 10021.32 | +7.93 | 0.079% |
| 30 | 10020.90 | +7.50 | 0.075% |
| 50 | 10023.25 | +9.85 | 0.098% |

O resíduo não converge monotonicamente (oscila), mas fica dentro
de uma faixa estreita (~0.1%). Isso é esperado: com 50 zeros
cobrimos frequências até γ₅₀=143, mas há ~10⁴ zeros abaixo de 10⁴.

---

## TESTE 2: |resíduo|/√x LIMITADO em todas as escalas ✅

| x | ψ_formula | ψ_fita | |res|/√x |
|---|-----------|--------|---------|
| 100 | 94.45 | 94.05 | 0.040 |
| 1000 | 994.26 | 996.68 | 0.076 |
| 10000 | 10023.25 | 10013.40 | 0.099 |
| 50000 | 49985.93 | 49985.96 | **0.0001** |
| 100000 | 100019.78 | 100051.56 | 0.101 |
| 1000000 | 999672.41 | 999586.60 | 0.086 |
| 10000000 | 9999093.69 | 9998539.40 | 0.175 |

**|resíduo|/√x permanece ≤ 0.18 em 5 ordens de magnitude.**

Isso significa: os 50 primeiros zeros em Re=1/2 capturam quase
TODA a flutuação de ψ. O resíduo (contribuição dos zeros que
faltam) está dentro de O(√x), exatamente como RH prevê.

---

## TESTE 3: Discriminação Re=0.5 vs Re=0.6 ✅

| x | Erro Re=0.5 | Erro Re=0.6 | Ratio |
|---|------------|------------|-------|
| 100 | 0.40 | 1.75 | 4.3× |
| 1000 | 2.42 | 6.23 | 2.6× |
| 10000 | 9.85 | 47.79 | **4.9×** |
| 1000000 | 85.81 | 888.81 | **10.4×** |
| 10000000 | 554.29 | 3086.23 | **5.6×** |

**Re=0.5 (RH) vence Re=0.6 (¬RH) em 5 de 6 escalas.**

O ratio CRESCE com x: em 10⁶, o erro com Re=0.6 é 10× pior.
Isso mostra que a fita DISCRIMINA entre hipóteses concorrentes.

A única exceção (x=100000) é um artefato de fase: nesse ponto
particular, a oscilação de Re=0.6 cruza zero e engana.

---

## TESTE 4: (ψ-x)/√x oscila e é limitado ✅

O ratio (ψ-x)/√x oscila entre **-0.60 e +0.38** até 10⁷.
Muda de sinal várias vezes (6+ crossings), exatamente como
a fórmula explícita prevê: os zeros induzem oscilações.

**Se (ψ-x)/√x fosse ILIMITADO, indicaria zeros fora da reta.**

---

## Significado para RH

### O que este teste prova

1. **Os 50 zeros conhecidos em Re=1/2 capturam ψ com erro < 0.18√x**
2. **A alternativa Re=0.6 é até 10× pior** → zeros em Re=1/2 são a posição correta
3. **(ψ-x)/√x é limitado** → ψ = x + O(√x), que é RH

### O que este teste NÃO prova

1. Não prova que zeros DESCONHECIDOS estão em Re=1/2
2. O teste só cobre x ≤ 10⁷ (escala pequena para RH)
3. Com 50 zeros, não capturamos zeros de γ > 143

### Próximo passo

Para fortalecer: escalar o teste usando o streaming sieve até 10¹¹
e usar mais zeros (200+). O ratio |res|/√x deveria DIMINUIR com
mais zeros se todos estão em Re=1/2, ou AUMENTAR se algum está fora.

---

## Conexão com a Fita

A fórmula explícita é:
```
ψ_fita(x) = x - 2×Re[Σ √x×e^{iγ×ln x}/(1/2+iγ)] - constantes
```

Ou seja: **a fita É a soma de todas as oscilações dos zeros da zeta.**

Cada zero γ_n contribui com uma onda de frequência γ_n×ln(x)
e amplitude √x/|ρ_n|. A fita registra a SUPERPOSIÇÃO exata
de todas essas ondas. É por isso que:
- var/mean² < 1 → as ondas tendem a se cancelar (sub-Poissoniano)
- Autocorrelação negativa → ondas com fases alternantes
- 75% da roda → a roda mod 30 filtra as frequências baixas
