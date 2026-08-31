---
id: CCL-resultado-f7-controle-curtose
tipo_documento: avaliacao.veredito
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
> - **origem legada:** `obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_f7_controle_curtose.md`
> - **digest da origem:** `4ddf2d56eae0ba43…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Resultado F7-Controle: Decomposição da Curtose Mesoscala
## Pesquisa de Guilherme Farias Lima
## Data: 2026-05-11 | Escala: 10⁶ → 10⁸ | 5 populações de controle

---

## Veredicto

> [!IMPORTANT]
> A curtose mesoscala é **parcialmente explicada** pela roda e pela variação de densidade,
> mas **NÃO completamente**. Os primos reais têm curtose residual que
> nenhum controle aleatório reproduz sozinho.

---

## Tabela Resumo (Escala 10⁸ — mais dados, mais confiável)

| População | V/M | Curtose | Corr L1 | χ²/df |
|-----------|-----|---------|---------|-------|
| **PRIMOS REAIS** | **0.668** | **+0.354** | **+0.070** | **529.6** |
| Poisson puro | 0.940 | +0.016 | -0.002 | 15.2 |
| Roda mod 30 | 0.786 | **-0.019** | -0.003 | 198.2 |
| Roda + 1/ln(x) | 0.869 | +0.278 | +0.099 | 80.9 |
| Crivo p≤7 + aleatório | 0.838 | +0.306 | +0.106 | 119.8 |
| **Embaralhados (=contagem real)** | **0.668** | **+0.354** | **+0.070** | **529.6** |

---

## Decomposição por Fonte

### Fonte 1: A RODA mod 30

| Métrica | Poisson | + Roda mod 30 | Contribuição da roda |
|---------|---------|---------------|---------------------|
| V/M | 0.940 | 0.786 | -0.154 (47% do efeito total) |
| Curtose | +0.016 | -0.019 | -0.035 (roda REDUZ curtose!) |
| χ²/df | 15.2 | 198.2 | +183 |

A roda mod 30 reduz V/M (torna mais regular) mas **NÃO gera curtose em excesso**. Pelo contrário, a roda *reduz* a curtose. Isso elimina a roda como fonte da curtose.

### Fonte 2: Variação de Densidade 1/ln(x)

| Métrica | + Roda | + Roda + 1/ln(x) | Contribuição da variação |
|---------|--------|-------------------|-------------------------|
| V/M | 0.786 | 0.869 | +0.083 (AUMENTA variância!) |
| Curtose | -0.019 | +0.278 | **+0.297 (gera curtose!)** |
| Corr L1 | -0.003 | +0.099 | +0.102 (gera correlação!) |

A variação de densidade 1/ln(x) é a **principal fonte de curtose**. Blocos em regiões de alta densidade têm mais primos, e vice-versa. Isso cria "surtos" que inflam as caudas da distribuição.

### Fonte 3: Resíduo (Primos Reais - Controle C)

| Métrica | Ctrl C (roda+1/ln) | PRIMOS REAIS | Resíduo |
|---------|-------------------|-------------|---------|
| V/M | 0.869 | **0.668** | **-0.201** |
| Curtose | +0.278 | **+0.354** | **+0.076** |
| Corr L1 | +0.099 | +0.070 | -0.029 |
| χ²/df | 80.9 | **529.6** | **+448.7** |

> [!CAUTION]
> O resíduo é ENORME em V/M e χ²/df, mas MODESTO em curtose (+0.076).

### Interpretação do Resíduo

Os primos reais são MUITO mais regulares (V/M = 0.668) que qualquer controle baseado em roda + densidade (0.838-0.869). Esse gap de regularidade é o efeito do **CRIVO COMPLETO** — todos os primos bombardeiam os compostos, não apenas 2,3,5,7.

Mas a curtose adicional (+0.076 vs 0.278) é relativamente pequena. A maioria da curtose (0.278/0.354 = **79%**) vem da variação de densidade 1/ln(x), não de um padrão fino dos primos.

---

## O Controle E (Embaralhados) Confirma Circularidade

O Ctrl E reproduz EXATAMENTE V/M, curtose, correlação e χ² dos primos reais, porque preserva a contagem por bloco. Isso confirma que TODAS as métricas mesoscala dependem apenas de QUANTOS primos cada bloco tem, não de ONDE estão dentro do bloco.

Portanto, a curtose e o χ² são propriedades da **distribuição de π(x,x+W)**, não do posicionamento fino dos primos.

---

## Avaliação Final da Hipótese H4

| Componente | Fonte | % da curtose |
|------------|-------|-------------|
| Roda mod 30 | Estrutural | 0% (reduz curtose) |
| Variação 1/ln(x) | Densidade local | **79%** |
| Crivo completo | Todos os primos | **21%** |
| Padrão fino novo | ??? | **0%** até agora |

**Conclusão: H4 PARCIALMENTE refutada.**

A curtose mesoscala é REAL, mas é explicada por:
1. Variação da densidade local (79%)
2. Regularidade do crivo completo (21%)

O χ² = 529 é real, mas vem da regularidade sub-Poissoniana já conhecida, não de um padrão NOVO.

---

## Status Global da Pesquisa `padroes_nao_lineares`

| # | Perspectiva | Status | O que era |
|---|------------|--------|-----------|
| 1 | I.M. entre gaps | ❌ | Lemke-Oliver |
| 2 | I.M. não-linear | ❌ | Lemke-Oliver |
| 3 | Coordenadas multiplicativas | ⚠️ | Artefato de coordenada |
| 4 | Tomografia CRT | ❌ | Artefato de contagem |
| 5 | Função SPF | — | Não testada profundamente |
| 6 | Mesoscala curtose | ⚠️ | 79% variação 1/ln(x) + 21% crivo |

**Nenhum padrão fino NOVO encontrado nas 6 perspectivas testadas.**

### O que isso significa

O padrão fino dos primos pode genuinamente NÃO existir na forma que estávamos procurando. Os primos podem ser "tão aleatórios quanto possível" dado:
1. A roda primorial (sub-Poisson)
2. A variação de densidade 1/ln(x)
3. O crivo completo (regularidade adicional)

Após remover essas 3 fontes, o resíduo parece ser **ruído genuíno** — sem estrutura detectável.

---

## Nível de rigor: R2 (controle experimental, 5 populações)
