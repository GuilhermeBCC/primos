# Teste Espectral do Resíduo da Margem de Nicolas — RESULTADO

> **Data:** 2026-07-17 · **Código:** `exp03_spectral_residual.js` · **Escala:** primos ≤ 2×10⁷.
> **Papel:** a peça mais forte da §4 — transforma o termômetro de Nicolas num **teste espectral** e o conecta
> aos zeros de ζ (C-042). Extensão que o Guilherme apontou "antes de congelar a §4".

## Ideia

A margem $X_n \approx 2e^\gamma/\sqrt{\ln N}$ (lei suave). O **resíduo** em torno dela carrega as flutuações de
primos, que pela **fórmula explícita** são $\theta(x)-x = -\sum_\rho x^\rho/\rho$ — oscilações de frequência $\gamma$
(a parte imaginária dos zeros) na variável $u=\ln x$. **Teste:** o espectro de potência do resíduo (em $u$) tem
picos nas frequências dos zeros?

## Método

- Resíduo: $c(u)=X_n\sqrt{\ln N}/e^\gamma$ (→2); reamostrado em grade uniforme de $u$ (131072 pts); high-pass
  por média móvel (janela $\Delta u=2$) para remover a tendência suave, mantendo as oscilações (período $2\pi/\gamma_1\approx0.45$).
- Potência DFT $P(f)=|\sum O(u)e^{-ifu}|^2/N$ num grid $f\in[8,52]$; fundo = mediana do grid.
- **Controle §27:** embaralhar $O(u)$ (destrói a ordem/zeros) e recomputar.

## Resultado

**Picos nos zeros de ζ (P/fundo):**

| zero | γ | P/fundo | |
|---|:---:|:---:|---|
| γ₁ | 14.135 | **75.2×** | ◄ pico |
| γ₂ | 21.022 | **23.6×** | ◄ pico |
| γ₃ | 25.011 | **12.0×** | ◄ pico |
| γ₅ | 32.935 | 3.9× | ◄ pico |

Os **dois maiores picos de todo o espectro** caem em γ₁ (f=14.15, Δ=0.02) e γ₂ (f=21.05, Δ=0.03). A potência
**decai com γ** (75→24→12), como a amplitude $\sim 1/|\rho|$ da fórmula explícita prevê.

**Controle §27 (embaralhamento) — os picos COLAPSAM:**

| zero | real | embaralhado |
|---|:---:|:---:|
| γ₁ | 75.2× | **2.1×** |
| γ₂ | 23.6× | **0.3×** |
| γ₃ | 12.0× | **2.8×** |

O embaralhamento (que destrói a estrutura sequencial, i.e., os zeros) achata os picos para ~fundo. **Logo o
sinal é real** — vem da ordem dos primos (os zeros), não de artefato do detrend (que sobreviveria ao shuffle).

## Interpretação (honesta — §17)

- **É um teste espectral genuíno:** o resíduo da margem de Nicolas **encoda os zeros de ζ**. O termômetro deixa de
  ser só "taxa de decaimento ½" e passa a ser **espectral** — conecta a §4 diretamente ao C-042 (100K zeros).
- **É verificação da fórmula explícita** (Riemann–von Mangoldt), não teorema novo — como C-042/C-090. A novidade
  é o *objeto* (a margem de Nicolas exibe os zeros), não a existência dos zeros nas flutuações de primos.
- **Conteúdo-RH:** os picos estão em frequências $\gamma$ **reais** e a amplitude decai $\sim 1/\gamma$ (compatível
  com $\mathrm{Re}(\rho)=1/2$). Um zero em $\sigma>1/2$ distorceria o decaimento/colchão do resíduo. Consistente com RH.

## Fechamento da §4

Com esta peça, a evidência da §4 é a mais forte possível **sem provar RH**:
(1) 0 violações de Nicolas; (2) lei $2e^\gamma/\sqrt{\ln N}$ (determinística, conhecida — Nicolas); (3) **o resíduo
é os zeros** (espectral, blindado por §27). A §4 pode ser congelada.

## Limitação
Escala $2\times10^7$ (u-range 15.2); resolução de frequência $\approx 0.42$ → só os primeiros ~5 zeros se
destacam. Escalas maiores resolveriam mais zeros, mas os 3 primeiros a 75/24/12× + controle já são conclusivos.
