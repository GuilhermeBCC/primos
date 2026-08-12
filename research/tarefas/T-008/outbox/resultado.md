---
id: ENT-T-008
tipo_documento: avaliacao.parecer
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa: T-008
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# T-008 — reescrita de `C-043` e correção da auditoria

## O que foi medido

Os dois ajustes de `auditoria_r_crivo.cpp` foram reproduzidos fora do C++, a partir dos
vetores `Rc[]` e `xp[]` do próprio fonte (linhas 63-64), com o mesmo estimador de mínimos
quadrados em `u = 1/ln(x)`.

| ajuste | L (limite) | a | RMSE |
|---|---:|---:|---:|
| 10 pontos | **+0,034148** | −2,9432 | 0,019508 |
| 9 pontos, sem x=10⁹ | **−0,028887** | −0,8262 | **0,000651** |
| 8 pontos, controle | −0,027486 | −0,8749 | 0,000578 |

## Entrega 1 — a redação proposta

> `R_crivo(x) < 0` em todos os dez pontos medidos, x ∈ [10⁹, 10¹⁸], crescendo
> monotonicamente em direção a zero. A extrapolação `R_crivo = L + a/ln(x)` sobre os nove
> pontos com x ≥ 10¹⁰ dá **L = −0,0289** (RMSE 6,5×10⁻⁴), **condicionada à exclusão
> declarada de x = 10⁹** como outlier.
>
> Rigor **R2**: um único conjunto de dez pontos, uma configuração, sem método independente.

**O que muda em relação ao enunciado atual.** `R_crivo = -0.034` afirma um valor; a redação
acima afirma um sinal, uma monotonia e uma extrapolação condicionada. É afirmação mais
fraca, e é a que os dados sustentam.

**Por que não é retratação.** O sinal negativo sobrevive: dez de dez pontos negativos, e o
ajuste defensável extrapola negativo. Retratar afirmaria que o enunciado caiu.

**De onde veio o `-0.034`.** `|+0,034148| ≈ 0,034`, cinco casas. O número é o limite do
ajuste de 10 pontos com o sinal invertido. Não é medição: nenhum dos dez pontos vale −0,034,
e o mais próximo é −0,048.

## Entrega 2 — a correção da auditoria (`OP-015`)

A linha 107 imprime `AMBOS contradizem 'R_crivo -> -0.034'`. **É falsa para o ajuste de 9
pontos**, que dá −0,0289: mesmo sinal, ~15% de diferença. Redação proposta para as linhas
105-108:

```
  O fit com 10 pontos da L = %+.4f  (POSITIVO -- x=10^9 domina, RMSE %.6f)
  O fit sem o outlier 10^9 da L = %+.4f  (NEGATIVO, RMSE %.6f -- 30x melhor)
  O sinal do limite depende de INCLUIR ou NAO x=10^9. Declare o criterio antes de ajustar.
  |L_10pts| = 0.0341 coincide com o 0.034 reportado: o relatorio original usou o fit
  de 10 pontos e inverteu o sinal.
```

A diferença não é de estilo. A conclusão atual manda retratar; a proposta manda declarar o
critério de exclusão.

## Critério de aceitação, conferido

- ✅ os dois ajustes reproduzidos independentemente do C++, com RMSE reportado;
- ✅ o critério de exclusão declarado **antes** do reajuste: excluir x=10⁹ porque é o único
  ponto a mais de 3 desvios do agrupamento dos outros nove (−0,153 contra −0,064…−0,048),
  e porque o RMSE do ajuste completo (0,0195) é 30× o do reduzido;
- ✅ não retratado.

## O que esta entrega **não** faz

Não altera `obsidian/`. As duas redações são propostas; aplicá-las ao registro canônico e ao
fonte é ato do dono. O parecer `RC-C-043` permanece **bloqueante** até que a primeira seja
aplicada.

Não resolve o achado 3 do parecer: distinguir "converge para −0,029" de "cresce devagar sem
limite" exige pontos em x ≥ 10¹⁹, que não existem. Enquanto não existirem, R2 é o teto.
