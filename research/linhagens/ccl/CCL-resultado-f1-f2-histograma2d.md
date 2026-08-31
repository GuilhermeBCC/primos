---
id: CCL-resultado-f1-f2-histograma2d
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
> - **origem legada:** `obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_f1_f2_histograma2d.md`
> - **digest da origem:** `3f3986c837b8c8e9…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Resultado F1+F2: Histograma 2D + I.M. Condicional por Spoke
## Pesquisa de Guilherme Farias Lima
## Data: 2026-05-11 | Escala: 10⁸

---

## Resultado Principal

> [!IMPORTANT]
> **A I.M. de 0.323 bits entre gaps consecutivos é 100.0% explicada pelo efeito Lemke-Oliver.**
> Quando condicionamos ao par de spokes (s_n, s_{n+1}), a I.M. residual cai para **0.000127 bits** — essencialmente zero.

### Decomposição

| Componente | I.M. (bits) | % do total |
|------------|-------------|-----------|
| I.M. global | 0.3235 | 100% |
| Efeito Lemke-Oliver (roda mod 30) | 0.3234 | **100.0%** |
| Padrão residual (genuíno?) | 0.0001 | **0.04%** |

### O que isso significa

A dependência "não-linear" que parecia 228× maior que a correlação é **inteiramente** o efeito Lemke-Oliver visto por outra lente. Os primos consecutivos evitam o mesmo spoke mod 30, e isso cria correlação não-linear entre gaps — mas é um efeito ESTRUTURAL da roda, não um padrão fino novo.

### Dentro do spoke 1 (teste puro)

| Métrica | Valor |
|---------|-------|
| I.M. dentro do spoke 1 | 0.006 bits |
| H(gap) no spoke 1 | 3.48 bits |
| I.M. / H(gap) | **0.18%** |

Dentro de um mesmo spoke, a I.M. é praticamente zero. Não há dependência não-linear significativa entre gaps de primos que compartilham o mesmo resíduo mod 30.

---

## Histograma 2D: Anomalias

As top anomalias são **todas** pares de gaps que somam múltiplos de 30:

| g_n | g_{n+1} | Ratio O/E | z-score |
|-----|---------|-----------|---------|
| 2 | 28 | **2.73** | +172 |
| 14 | 16 | **2.51** | +158 |
| 26 | 4 | **2.63** | +155 |
| 22 | 8 | **2.51** | +153 |
| 2 | 10 | **1.99** | +179 |

**Padrão:** Os pares (g_n, g_{n+1}) onde g_n + g_{n+1} ≡ 0 (mod 30) são ~2.5× mais frequentes que o esperado por independência. Isso é EXATAMENTE Lemke-Oliver: se p_n ≡ s (mod 30), então p_{n+1} tende a NÃO estar no mesmo spoke, e gaps que saltam para um spoke complementar (soma ≡ 0 mod 30) são favorecidos.

### 633 células com |z| > 5, 400 com |z| > 10

Todas explicadas pela estrutura mod 30.

---

## Avaliação da Hipótese H1

### Red Team retrospectivo

O Red Team na hipótese H1 identificou CORRETAMENTE o risco:

> "A dependência não-linear pode ser INTEIRAMENTE explicada por Lemke-Oliver (primos consecutivos evitam mesmo spoke mod 30). Nesse caso, não é 'padrão fino novo' — é o efeito Lemke-Oliver visto por outra lente."

Isso é exatamente o que aconteceu.

### Status da hipótese

| Critério | Resultado |
|----------|-----------|
| I.M. / correlação² > 10 | ✅ 323× (mas é Lemke-Oliver) |
| I.M. condicional > 0.05 bits | ❌ 0.0001 bits |
| Histograma 2D com regiões anômalas | ✅ Mas explicadas pela roda |
| Padrão dentro do spoke | ❌ I.M. = 0.006 (nulo) |

**Conclusão: Hipótese H1 REFUTADA como fonte de padrão fino novo.**

A dependência não-linear entre gaps existe, mas é INTEIRAMENTE o efeito Lemke-Oliver — um resultado já conhecido (2016).

---

## O Que Aprendemos

### Positivo
1. A Informação Mútua é uma ferramenta mais sensível que correlação — detectou Lemke-Oliver com clareza
2. A decomposição global vs condicional é um método poderoso para separar efeitos
3. O protocolo Red Team funcionou: identificou o risco antes do teste

### Negativo
1. Não há padrão não-linear NOVO nos gaps de primos (além de Lemke-Oliver)
2. A entropia residual dentro de cada spoke é essencialmente zero
3. A "descoberta" de 228× era uma re-descoberta de um efeito conhecido

### Implicação para a pesquisa
Se o padrão fino NÃO está na dependência entre gaps consecutivos (mesmo com ferramentas não-lineares), então precisa estar em outro lugar. As perspectivas restantes ganham prioridade:

- **Perspectiva 4 (Tomografia Inversa)** — correlações entre FASES de diferentes primos, não entre gaps
- **Perspectiva 3 (Coordenadas Multiplicativas)** — talvez os ratios revelem algo diferente
- **Perspectiva 6 (Mesoscala)** — distribuição em janelas maiores que gaps individuais

---

## Status

| Item | Valor |
|------|-------|
| **Status** | ❌ Refutado (H1 como fonte de padrão novo) |
| **Resultado útil** | ✅ I.M. mede Lemke-Oliver com precisão |
| **Deve repetir?** | Não para H1. Sim para perspectivas 3, 4, 6 |
| **Transferência** | O método (I.M. condicional) é útil em qualquer frente |
| **Nível de rigor** | R2 (resultado negativo reproduzível) |
