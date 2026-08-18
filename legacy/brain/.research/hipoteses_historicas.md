# Hipoteses de trabalho

## Hipoteses-base

Estas hipoteses sao o ponto de partida do laboratorio. Algumas sao identidades
exatas e outras sao conjecturas empiricas para investigar.

### H0. Recorrencia exata da sequencia

Definindo `R(p) = 1 - total_inf(p)`, temos

`R(p_k) = R(p_{k-1}) * (1 - 1 / p_k)`.

Status: confirmada por construcao.
Uso: serve como teste de consistencia numerica para todo experimento futuro.

### H1. Escala principal de Mertens

`R(p) * ln(p)` converge para `e^-gamma`.

Status: plausivel e sustentada por teoria classica; manter como baseline.
Uso: medir velocidade de convergencia e tamanho das oscilacoes.

### H2. Escala do incremento

`inf(p) * p * ln(p)` converge para `e^-gamma`.

Justificativa: como `inf(p) = R(p^-) / p`, a mesma constante de primeira ordem
deve reaparecer. Equivalente a H1 por construcao (`inf(p)*p = R(p^-)`).

Status: confirmada empiricamente ate 50M. Ratio = 0.99999140 em 50M (janela 200).
Nota: nao e achado independente de H1 — e consequencia direta da recorrencia H0.

### H3. Correcao local de segunda ordem

O residual

`total_inf(p) - (1 - e^-gamma / ln(p))`

pode ser melhor explicado por um termo adicional do tipo

`c_local / ln(p)^2`

em janelas curtas da cauda.

Status: confirmada em todos os cortes ate 50M. Em 50M, o ansatz reduz o MAE para
menos de 2,5% do baseline em todas as janelas. A eficacia aumenta com a escala.
Achado do ciclo 2026-03-28T16-05: variacao interna de c2 em 50M e apenas 3,5%
(razao 1.034), uma reducao dramatica em relacao aos 35% em 10M.

### H3b. Constante global de segunda ordem

Existe uma constante `c` aproximadamente estavel entre escalas tal que

`total_inf(p) - (1 - e^-gamma / ln(p)) ~ c / ln(p)^2`.

Status: refutada entre `10^5` e `10^7`; a estabilidade global nao apareceu.
Resultado do ciclo 2026-03-28T16-05: com dados ate 50M, a razao max/min de c2
e 22-24x, ainda longe de estabilidade. C2 diminuiu de ~0.000091 (10M) para
~0.000086 (50M), variacao de ~5%. Possivelmente convergindo, mas nao confirmado.
Versao enfraquecida: c2 pode convergir para uma constante no regime p > 10^7.
Teste: comparar c2 em 100M. Se diferir menos de 10% de 50M, reabrir a hipotese
em sua versao fraca (constante assintotica, nao global).

### H4. Influencia das lacunas sobre as oscilacoes

A correlacao de Pearson entre `gap / ln(p)` e `(restante * ln(p) / e^-gamma) - 1`
e baixa nas escalas testadas.

Status: inconclusiva. A correlacao medida foi de 0.000090 (10^5) e 0.000357 (10^6),
proxima de zero. Pode ser necessaria uma janela menor ou uma metrica de correlacao
diferente para detectar sinal.

### H5. Anomalia oscilatoria de c2 entre 1M e 10M (nova — ciclo 2026-03-28T16-05)

O coeficiente c2 nao e monotone entre escalas: em 5M ele e ~0.000333, quase identico
ao valor em 1M (~0.000344), antes de cair abruptamente para ~0.000091 em 10M.

Hipotese: ha uma componente oscilatoria em c2(p) relacionada a interferencia com
zeros da funcao zeta de Riemann (ou de funcoes L semelhantes). Isso explicaria a
nao-monotonicidade observada.

Status: conjectura nova, sem evidencia sistematica. Requer mapeamento mais denso
de c2 entre 1M e 10M.
Teste: executar segunda-ordem em pontos intermediarios (2M, 3M, 5M, 7M, 10M) e
verificar se o perfil c2(p) e oscilatório ou se tem outra estrutura.

### H6. Hierarquia de termos de correc

ao (nova — ciclo 2026-03-28T16-05)

Apos subtrair `c2/ln(p)^2` do residual, existe um termo de terceira ordem:

`residual(p) - c2/ln(p)^2 ~ d3 / ln(p)^3`

com coeficiente `d3` mais estavel entre escalas do que `c2`.

Status: conjectura nova, sem dados. A motivacao e que `c2` pode ser uma media de
um sinal mais fino, e a hierarquia de termos pode ser mais clara no residuo de
segunda ordem.
Teste: implementar script que calcula `d3 = media((residual - c2/ln(p)^2) * ln(p)^3)`
em janelas finais de multiplas escalas e verifica estabilidade.
