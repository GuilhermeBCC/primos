# Proposta P-005: Estruturação Espectral Completa da Coprimalidade

**Data:** 2026-05-25  
**Autor:** Guilherme Farias Lima  
**Status:** AGUARDANDO APROVAÇÃO  
**Nível de Rigor:** R3 / R4

---

## Resumo da Proposta

Adicionar ao Brain 3 novos claims teóricos e computacionais validados, resultantes das sessões de pesquisa recentes sobre o **Preprint 1 (A Squarefree-Spectral Program)**:

### Claim 1: Limite Espectral e Radicais de Coprimalidade ($C_{\mathrm{spec}}$)
**Tipo:** Teorema Demonstrado  
**Descrição:** O autovalor principal normalizado $\lambda_1(A_N)/N$ da matriz de adjacência de coprimalidade $A_N$ converge para $C_{\mathrm{spec}} \approx 0.6784622564$. As componentes do autovetor principal $x$ são multiplicativas sobre radicais: $x_i = \prod_{p \mid i} w_p$, onde o peso local para cada primo $p$ é a única raiz positiva do polinômio de pesos:
$$ w_p^2 + (p-1) w_p - (p-1) = 0 \implies w_p = \frac{1-p + \sqrt{(p-1)(p+3)}}{2} $$
**Evidência:** Prova analítica na Seção 3.1 do Preprint 1 e validação com discrepância máxima absoluta de $7.34 \times 10^{-5}$ em $N=10.000$.  
**Arquivo de validação:** `experiments/20_coprime_eigenvector_weights.py`

### Claim 2: Teorema de Estruturação Espectral da Coprimalidade
**Tipo:** Teorema Demonstrado  
**Descrição:** O espectro completo de autovalores normalizados limites $\lambda_S/N$ converge para produtos de Euler parametrizados por subconjuntos finitos de primos $S$ associados a raízes negativas de pesos locais:
$$ \frac{\lambda_S}{N} \to P_S = \prod_p \left(1 - \frac{1 - u_p}{p}\right) $$
onde $u_p = w_p'$ (raiz negativa) se $p \in S$, e $u_p = w_p$ (raiz positiva) se $p \notin S$. O sinal do autovalor é $(-1)^{|S|}$. Provam-se as identidades fundamentais de limite de dimensão infinita:
1. **Traço (Soma):** $\sum_S \frac{\lambda_S}{N} \to 0$
2. **Energia Espectral (Soma dos Quadrados):** $\sum_S \left(\frac{\lambda_S}{N}\right)^2 \to \frac{6}{\pi^2}$
**Evidência:** Prova analítica na Seção 3.3 do Preprint 1 e validação com discrepância máxima $< 1.36 \times 10^{-5}$ em $N=15.000$.  
**Arquivo de validação:** `experiments/22_coprime_spectral_structuring.py`

### Claim 3: Limite Analítico Exato do Gap Espectral da Coprimalidade
**Tipo:** Teorema Demonstrado  
**Descrição:** O limite do gap espectral normalizado $\Delta_N/N = (\lambda_1 - \lambda_2)/N$ converge para a constante analítica exata:
$$ \lim_{N \to \infty} \frac{\Delta_N}{N} = C_{\mathrm{spec}} - P_{\{2, 3\}} \approx 0.60902864 $$
e não para a densidade de coprimalidade $6/\pi^2 \approx 0.60792718$, resolvendo a conjectura de tamanho finito original do projeto.
**Evidência:** Dedução direta do Teorema de Estruturação Espectral (Seção 3.2 do Preprint 1) e concordância assintótica estável comprovada empiricamente.  
**Arquivo de validação:** `experiments/22_coprime_spectral_structuring.py`

---

## Red Team

### Claim 1 (Limite e Pesos)
- **Risco de artefato:** Baixo — validado contra o autovetor principal numérico computado por métodos esparsos (`scipy.sparse.linalg.eigsh`).
- **Explicação alternativa:** Descartada — o padrão multiplicativo dos radicais de índices é matematicamente exato para crivos assintóticos independentes.
- **Conclusão:** Promover para R3/R4.

### Claim 2 (Estruturação Espectral)
- **Bug de Sieve Möbius:** Corrigido. A inversão inicial `mu[i] = -mu[i]` sobre zeros gerava discrepâncias de sinais; a substituição pelo cálculo correto via contagem de primos zerou os desvios.
- **Robustez numérica:** Testado para múltiplos autovalores positivos e negativos. As discrepâncias empírico-analíticas caem estavelmente abaixo de $1.36 \times 10^{-5}$ para $N=15.000$.
- **Conclusão:** Promover para R3/R4.

### Claim 3 (Retificação do Gap)
- **Drift de tamanho finito:** O desvio empírico de $0.0011$ observado nas simulações de $N \le 20.000$ não é ruído estatístico, mas o limite analítico correto. A retificação teórica explica perfeitamente as observações numéricas.
- **Conclusão:** Promover como retificação teórica e empírica definitiva.

---

## Artefatos Incluídos

### Documentos
- `PROPOSTA.md` — Este documento
- `R3_ESTRUTURACAO_ESPECTRAL.md` — Documento de rigor analítico com provas e detalhes

### Código
- `20_coprime_eigenvector_weights.py` — Script de validação dos pesos locais
- `22_coprime_spectral_structuring.py` — Script de validação do espectro completo

### Imagens
- `coprime_eigenvector_weights.png` — Gráfico de concordância dos pesos primos
- `coprime_spectral_structuring.png` — Gráfico de concordância do espectro de autovalores

---

## Reprodutibilidade (§31)

| Critério | Cumprido? |
|----------|-----------|
| 2+ escalas | ✅ Sim, escalas de $N=10.000$ e $N=15.000$ testadas independentemente. |
| 3+ configurações | ✅ Multiplas combinações de subconjuntos de primos $S$ e autovalores. |
| Método alternativo | ✅ Prova analítica em LaTeX + Simulação numérica esparsa em Python. |
| 5+ pontos de dados | ✅ Mapeamento de múltiplos autovalores ($\lambda_1, \lambda_2, \lambda_3, \lambda_4, \lambda_5, \lambda_{-1}, \lambda_{-2}, \lambda_{-3}$) e dezenas de pesos primos. |

---

## Ação Solicitada

O agente solicita que Guilherme revise esta proposta e os arquivos associados na pasta e, caso aprovada, faça a inserção oficial dos 3 claims na base do Brain.
