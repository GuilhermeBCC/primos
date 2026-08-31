---
id: PSQ-zeros-le-hipotese
tipo_documento: investigacao.hipoteses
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
> - **origem legada:** `obsidian/brain/pesquisas/primos_curva_eliptica/zeros_LE_hipotese.md`
> - **digest da origem:** `3cc961fec1f8b28d…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `hipotese_experimental`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Zeros de L(E,s) para y²=x³+3x+5 — Hipótese e Plano

## Autor
Guilherme Farias Lima

## Status
Hipótese

## Nível de Rigor
R1 — Teste exploratório

## Hipótese

Se calcularmos os zeros não-triviais de L(E,s) para a curva genérica y²=x³+3x+5
usando a equação funcional aproximada (AFE) e os 41.536 coeficientes a_p já
computados, então todos os zeros encontrados na faixa Im(s) ∈ [0, 50] terão
Re(s) = 1 (±tolerância numérica), consistente com a Hipótese de Riemann
Generalizada para L(E,s).

## Predição

Ao computar Z(t) = e^{iθ(t)} · L(E, 1+it) na linha Re(s)=1 e detectar mudanças
de sinal, esperamos encontrar ~20-30 zeros na faixa t ∈ [0, 50], todos com
Re(ρ) = 1.000 ± 0.001.

## Critério de Sucesso

A hipótese será apoiada se:
1. Pelo menos 10 zeros forem localizados com |L(E, 1+iγ)| < 0.01
2. Para todos os zeros, Re(ρ) = 1.000 ± 0.001
3. A função Z(t) mostrar sign changes regulares (consistente com distribuição GUE)

## Critério de Morte

A hipótese será enfraquecida se:
- Re(ρ) ≠ 1 para algum zero (o que violaria GRH — extremamente improvável)
- A AFE não convergir com 41.536 termos (precisaríamos de mais dados)
- Os zeros não puderem ser distinguidos de artefatos numéricos

## Background Matemático

### L-function para curvas elípticas
$$L(E, s) = \prod_{p \text{ bom}} \frac{1}{1 - a_p p^{-s} + p^{1-2s}}$$

### Equação funcional
$$\Lambda(E,s) = N^{s/2} (2\pi)^{-s} \Gamma(s) L(E,s) = \varepsilon \Lambda(E, 2-s)$$

onde:
- N = condutor da curva (a determinar para y²=x³+3x+5)
- ε = ±1 (sinal da equação funcional)
- Γ(s) = função Gamma

### Linha crítica
Para L(E,s), a linha crítica é **Re(s) = 1** (não 1/2 como ζ(s)).
A equação funcional liga s ↔ 2-s, com centro em s=1.

### Equação Funcional Aproximada (AFE)
$$L(E,s) \approx \sum_{n=1}^{N_0} \frac{a_n}{n^s} + \varepsilon X(s) \sum_{n=1}^{N_0} \frac{a_n}{n^{2-s}}$$

onde $N_0 \approx \sqrt{N/(2\pi)}$ e X(s) vem da equação funcional.

### Passos de Implementação

1. **Calcular o condutor N** de y²=x³+3x+5
2. **Determinar ε** (sinal da equação funcional)
3. **Expandir a_n para compostos** (a_{p^k} via fórmulas recursivas)
4. **Implementar Γ(s) complexa** (via Stirling ou Lanczos)
5. **Avaliar L(E, 1+it)** na linha crítica
6. **Detectar sign changes** de Z(t) para localizar zeros
7. **Refinar zeros** com bisseção

## Red Team (pré-implementação)

- **Contraexemplo simples:** Não existe — GRH é universalmente aceita como verdadeira.
- **Risco de artefato:** Alto — a AFE com poucos termos pode produzir "zeros fantasma".
  Mitigação: verificar com LMFDB/SageMath para zeros conhecidos.
- **Explicação alternativa:** N/A — estamos verificando, não propondo.
- **Conclusão:** Prosseguir com R1.

## Validação com Ground Truth

A curva y²=x³+3x+5 pode ter dados tabelados no LMFDB.
**Obrigatório:** Antes de interpretar qualquer zero, cross-check com LMFDB.

## Limitações

- 41.536 termos pode ser insuficiente para a AFE convergir em t > 30
- O condutor precisa ser calculado corretamente (bad reduction primes)
- Precisão numérica de double (64-bit) pode ser insuficiente para t > 100

## Próximos Testes

1. Consultar LMFDB para y²=x³+3x+5 (condutor, zeros conhecidos)
2. Implementar AFE em C++
3. Ground truth: verificar L(E,1) contra o Euler product parcial que já temos
4. Computar Z(t) e localizar zeros
