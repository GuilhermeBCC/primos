# Verificacao dos Resultados C7 - 2026-06-01

## Autor

Guilherme Farias Lima

## Status

Auditoria tecnica / Red Team

## Nivel de Rigor

R1

## Resultado da Verificacao

Os resultados colados foram parcialmente reproduzidos, mas as conclusoes fortes
nao devem ser promovidas.

## Pontos Reproduzidos

1. O arquivo `c7_extract_residual.py` existe e executa.
2. O arquivo `c7_w5_residual.json` existe e foi regenerado com 134 primos.
3. O modelo de 23 termos reproduz:

```txt
Max Residual on c7: 198234.3501
Residual Growth Rate: p^0.3264
```

4. O arquivo residual contem 134 linhas, de `p=113` a `p=1997`.
5. As anomalias locais `c7 mod 7 = 6` aparecem em:

```txt
p = 701, 1093, 1289, 1373
```

## Pontos Nao Reproduzidos ou Fracos

### 1. LLL nao foi reproduzido neste ambiente

`c7_lll_analysis.py` falhou no runtime empacotado:

```txt
ModuleNotFoundError: No module named 'sympy'
```

Logo, qualquer afirmacao sobre relacao LLL encontrada permanece nao verificada
nesta auditoria.

### 2. O proprio script de LLL esta inconsistente

O codigo usa:

```py
D = 5040
```

mas comentarios e saida ainda dizem:

```txt
Denominator D = 3072
Exact Integers for 3072 * c_5(Gamma)
```

Isso indica edicao incompleta do artefato. A conclusao sobre denominador nao
esta documentada de forma limpa.

### 3. A chave `c7` do JSON nao e a contagem global `c7(P_p)`

Pelos scripts de geracao, `c7` e a contagem local de 5-cliques no eligible set,
isto e `c5(Gamma)`. A contagem global satisfaz:

```txt
c7(P_p) = p(p-1)/42 * c5(Gamma)
```

Portanto, justificar `D = 5040 = 7!` como denominador natural da contagem global
nao se aplica diretamente aos ajustes feitos, pois os scripts ajustam a coluna
local `c7` do JSON.

### 4. Coeficientes em escala 5040 nao sao inteiros

No modelo de 23 termos, multiplicando os coeficientes de minimos quadrados por
`5040`, varios ficam longe de inteiros:

```txt
p^3:       74.4756   dist=0.476
P1_sq*u:   -1.55407  dist=0.446
c5*p:     172.421    dist=0.421
p:        723.605    dist=0.395
invH*u:    18.6174   dist=0.383
```

No modelo de 34 termos:

```txt
p^3:       -0.444989 dist=0.445
invC:      -1.58012  dist=0.420
p^2*u:      0.676481 dist=0.324
c5*p^2:     3.16298  dist=0.163
```

Isso enfraquece a hipotese de que `5040` ja revela coeficientes inteiros
estaveis.

### 5. O modelo de 34 termos e numericamente degenerado

A matriz de design do modelo de 34 termos tem:

```txt
rank numerico = 22
condicao ~= 2.06e20
```

Logo, os coeficientes individuais desse modelo nao sao confiaveis como objetos
aritmeticos. Eles podem mudar muito com pequenas mudancas de base ou escala.

### 6. A busca hibrida confirma que arredondar coeficientes inteiros falha

`c7_hybrid_search.py` executou e encontrou a melhor relacao inteira testada com:

```txt
Max Residual on c7: 5760634168.3127
RMS Residual on c7: 1727086421.5239
Growth Exponent alpha: 5.1080
```

Isso nao e uma formula aproximada aceitavel. E evidencia contra forcar LLL/CVP
em um modelo incompleto.

## Avaliacao Critica

**O que funciona:** a extracao do residuo do modelo de 23 termos e reproduzivel
e util como dataset exploratorio.

**Ponto fragil:** chamar esse residuo de "sinal Hecke puro de peso 4" e forte
demais. Ele e apenas o residuo de uma regressao real em uma base incompleta e
mal condicionada.

**Evidencia do problema:** coeficientes em escala `5040` nao sao inteiros; LLL
nao foi reproduzido; CVP/inteiros geram residuo de ordem `1e9`; modelo 34 tem
rank 22 apesar de 34 colunas.

**Isso invalida tudo?** Nao. Invalida a promocao para formula exata ou
denominador confirmado. Mantem a extracao residual como R1.

**Correcao possivel:** tratar `c7_w5_residual.json` como residual exploratorio,
nao como objeto canonico. A proxima etapa deve classificar orbitas residuais e
validar candidatos com holdout antes de qualquer LLL.

## Status Final

```txt
[VALIDACAO]
hipotese: Os resultados colados estabelecem um denominador D=5040 e um residuo puro W5 pronto para formula exata.
arquivo_teorico: Texto colado pelo usuario
arquivo_teste: c7_extract_residual.py, c7_hybrid_search.py, coeficientes LS em escala 5040
entrada: c7_full_analysis.json, 134 primos p=113..1997
resultado_esperado: coeficientes racionais estaveis e/ou LLL reproduzivel
resultado_obtido: residual 23 termos reproduzido; LLL nao reproduzido; coeficientes nao inteiros; busca inteira falha com residuo ~5.76e9
status: INCONCLUSIVO
nivel_rigor: R1
observacoes: resultado util como exploracao, mas nao como avanco R2/R3.
```

## Proximo Passo

Priorizar uma auditoria orbital:

1. decodificar as top orbitas residuais de `exp16_wht5_results.json`;
2. classificar por assinatura geometrica;
3. ampliar a matriz orbital para 40+ primos;
4. so depois testar denominadores e LLL.
