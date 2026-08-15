---
id: STV-transformacao-linear-kovacikova-paley-v1-beta
tipo_documento: formal.derivacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/transformacao_linear_kovacikova_paley_v1_beta.md`
> - **digest da origem:** `90bbfcbd59ec61af…`
> - **o original declara:** *"Status: Resultado experimental promissor."* · *"Nivel de Rigor: R2."* · *"Status: `PASSOU`"*

---
# Transformacao Linear dos Parametros de Kovacikova em Paley - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R2.

## Resumo

A validacao anterior mostrou que os tres parametros livres de ordem 5 de Kovacikova, especializados a grafos de Paley, nao fecham individualmente na base aritmetica `p,u,T5`. Contudo, os residuos dos ajustes individuais foram proporcionais, indicando que ha uma direcao livre nao capturada e um plano de combinacoes capturadas por `p,u,T5`.

Esta nota registra duas coordenadas lineares desse plano que separam exatamente `u` e `T5`, apos a subtracao de uma parte polinomial em `p`.

## Definicoes

Sejam:

```txt
A = K14 = numero de copias induzidas de K1,4 em P_p
E = K14_plus_edge = numero de copias induzidas de K1,4 com uma aresta extra entre folhas
B = K23 = numero de copias induzidas de K2,3
```

As combinacoes independentes encontradas anteriormente foram:

```txt
C1 = E - 6A
C2 = B + 2A
```

A terceira combinacao registrada era dependente:

```txt
E + 3B = C1 + 3C2.
```

## Transformacao Linear

As duas coordenadas que isolam os invariantes de Paley sao:

```txt
U_linear = C1 + 8C2 = E + 10A + 8B
T5_linear = C1 + 4C2 = E + 2A + 4B
```

Com:

```txt
P_U(p) = 33p/256 - 103p^2/384 + p^3/6 - 11p^4/384 + p^5/768
P_T(p) = 13p/512 - 113p^2/1536 + 23p^3/384 - 19p^4/1536 + p^5/1536
```

as coordenadas normalizadas sao:

```txt
u = 64*(U_linear - P_U(p))/(p*(p-1))
T5 = 512*(T5_linear - P_T(p))/(p*(p-1))
```

## Hipotese Testada

Se a linguagem de Kovacikova captura os graus livres de ordem 5 que aparecem em Paley, entao uma mudanca linear de coordenadas deve separar os invariantes aritmeticos `u` e `T5`.

## Validacao Computacional

- Arquivo: `validacoes/validacao_transformacao_linear_kovacikova_paley.py`
- Resultado: `resultados/validacao_transformacao_linear_kovacikova_paley.txt`
- Entrada: 23 primos `p == 1 mod 4`, de `13` a `241`
- Resultado: `U_coord=u` e `T5_coord=T5` exatamente para todos os primos testados.
- Status: `PASSOU`

## Red Team

**Risco de overfitting:** medio. A transformacao foi derivada a partir das formulas ajustadas na validacao anterior. O teste confirma consistencia exata finita, mas ainda nao substitui uma derivacao teorica.

**Risco de interpretacao forte demais:** alto se isto for descrito como teorema. A evidencia atual mostra uma coordenatizacao experimental robusta nos primos testados.

**Risco de escolha nao unica:** medio. Qualquer combinacao linear invertivel dentro do plano capturado pode gerar coordenadas equivalentes. A escolha acima e natural porque zera separadamente os coeficientes de `T5` e de `u`.

**Conclusao:** manter como nota beta R2. O proximo teste deve derivar as duas coordenadas por dupla contagem ou por identidades de numeros ciclotomicos, sem regressao.

## Limitacoes

1. A direcao transversal aos pares `(C1,C2)` ainda nao foi identificada.
2. A validacao cobre apenas `p <= 241`.
3. A prova formal da transformacao ainda nao foi escrita.
4. A relacao direta com `c_3(Gamma)` e `K_5(P_p)` ainda precisa ser explicitada.

## Proximo Passo

1. Identificar a direcao nao capturada, cujo vetor residual observado e proporcional a `(1,6,-2)` nos parametros `(A,E,B)`.
2. Procurar uma dupla contagem que explique os coeficientes `E+10A+8B` e `E+2A+4B`.
3. Comparar `T5_linear` com a formula normalizada de `S_512` para verificar se ambas sao sombras globais do mesmo invariante de ordem 5.
