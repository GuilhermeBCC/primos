---
id: PSQ-resultados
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
> - **origem legada:** `obsidian/brain/pesquisas/primos_curva_eliptica/RESULTADOS.md`
> - **digest da origem:** `faeb7f914b21deb8…`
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
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Resultados V3: O Filtro Primorial é CM, Não x³

## Resultado Definitivo do Teste 4 (A Pergunta Central)

**"O filtro que amplifica primos q≡1(mod 3) e suprime q≡2(mod 3) persiste quando A≠0?"**

| Curva | Tipo | Excesso médio q≡1(3) | Excesso médio q≡2(3) | **Ratio** |
|-------|------|---------------------|---------------------|-----------|
| y²=x³+7 (secp256k1) | CM por Z[ω] | 1.597 | 0.548 | **2.91** |
| y²=x³+1 | CM por Z[ω] | 1.607 | 0.512 | **3.14** |
| y²=x³+x | CM por Z[i] | 0.937 | 1.305 | **0.72** |
| y²=x³-x | CM por Z[i] | 0.924 | 1.249 | **0.74** |
| y²=x³+x+1 | Genérica | 0.922 | 1.190 | **0.77** |
| y²=x³-x+1 | Genérica | 0.856 | 1.059 | **0.81** |
| y²=x³+2x+3 | Genérica | 1.075 | 1.069 | **1.01** |
| y²=x³-7x+10 | Genérica | 1.109 | 1.154 | **0.96** |
| y²=x³+3x+5 | Genérica | 1.120 | 1.086 | **1.03** |

## As 3 Famílias de Curvas São 3 Filtros Primorial Diferentes

### Família 1: CM por Z[ω] (discriminante -3) — A=0
**Ratio ≈ 3.0** → Amplifica q≡1(mod 3), suprime q≡2(mod 3)
- a_p = 0 para 100% dos primos p ≡ 2 (mod 3) ← silêncio absoluto
- Primos 7, 13, 19 amplificados (~1.6×)
- Primos 5, 11, 17 suprimidos (~0.5×)
- **Filtro: mod 3**

### Família 2: CM por Z[i] (discriminante -4) — B=0
**Ratio ≈ 0.73** → Inverte! Amplifica q≡2(mod 3), suprime q≡1(mod 3)
- a_p = 0 para ~50% dos primos (AMBAS classes mod 3)
- Primos 5, 17 amplificados (~1.6×)
- Primos 7, 19 suprimidos (~0.6×)
- **Filtro: mod 4** (porque Z[i] opera com discriminante -4)

### Família 3: Genéricas (sem CM) — A≠0, B≠0
**Ratio ≈ 1.0** → Nenhum filtro! Distribuição uniforme
- a_p = 0 para ~2-3% dos primos (raro, como esperado)
- Todos os primos q aparecem com frequência próxima de 1/q
- **Sem filtro primorial**

## Conclusão

O filtro primorial NÃO é propriedade do expoente cúbico x³.
É propriedade exclusiva da **Multiplicação Complexa (CM)**.

Cada tipo de CM cria um filtro diferente:
- **Z[ω]** (anel de Eisenstein, disc. -3) → filtro mod 3
- **Z[i]** (inteiros de Gauss, disc. -4) → filtro mod 4

Curvas genéricas (sem CM) não possuem filtro primorial nenhum.
A distribuição de N_p por primos pequenos é essencialmente aleatória.

## Implicações para a Pesquisa Primorial

1. **secp256k1 NÃO é uma curva genérica.** Ela é CM por Z[ω].
   Isso explica por que o Bitcoin funciona tão bem para criptografia:
   a estrutura algébrica é extremamente rígida.

2. **O filtro CM é a ponte curva→primo.** A CM conecta a geometria
   da curva a um anel de inteiros algébricos (Z[ω] ou Z[i]),
   e esse anel impõe suas regras de congruência na distribuição
   de pontos da curva.

3. **Sem CM, não há tradução direta.** Para curvas genéricas,
   a distribuição de a_p segue Sato-Tate (semicircular),
   sem viés primorial detectável.
