---
id: STV-parametros-kovacikova-paley-v1-beta
tipo_documento: estudo.relatorio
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/parametros_kovacikova_paley_v1_beta.md`
> - **digest da origem:** `615a88da0687e513…`
> - **o original declara:** *"Status: Resultado experimental promissor."* · *"Nivel de Rigor: R1."*

---
# Parametros Livres de Kovacikova em Paley - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R1.

## Resumo

Kovacikova 2018 mostra que, para SRG geral, contagens induzidas de ordem 5 dependem de tres parametros livres adicionais, apos conhecidos os subgrafos de ordem 4. Esta nota testa esses tres parametros em grafos de Paley `P_p`:

```txt
K1,4
K1,4 com uma aresta extra
K2,3
```

O teste indica que os tres parametros individuais nao colapsam, na base testada, em uma expressao simples de `p,u,T5`. Contudo, combinacoes lineares naturais entre eles colapsam exatamente fora da amostra.

## Validacao Computacional

- Arquivo: `validacoes/validacao_kovacikova_parametros_paley.py`
- Resultado: `resultados/validacao_kovacikova_parametros_paley.txt`
- Entrada: 23 primos `p == 1 mod 4`, de `13` a `241`
- Metodo: contagem exata de subgrafos induzidos por bitsets; ajuste racional treinado nos 12 primeiros primos e validado nos 11 restantes.

## Hipotese Testada

Se os graus livres de ordem 5 destacados por Kovacikova especializam-se bem em Paley, entao devem aparecer coordenadas expressaveis por uma base aritmetica pequena:

```txt
1, p, p^2, p^3, p^4, p^5,
u, p*u, p^2*u,
T5, p*T5, p^2*T5.
```

## Resultado

Os parametros individuais falharam fora da amostra:

```txt
K14: falhou
K14_plus_edge: falhou
K23: falhou
```

Mas as seguintes combinacoes passaram com residuo zero em todos os 23 primos:

```txt
K14_plus_edge - 6*K14
K23 + 2*K14
K14_plus_edge + 3*K23
```

Isso mostra que a informacao `p,u,T5` captura certas coordenadas lineares do espaco de parametros livres de ordem 5, mas nao os tres parametros brutos na base escolhida.

## Formulas Experimentais das Combinacoes

Na base testada, o ajuste racional encontrou:

```txt
K14_plus_edge - 6*K14
= (-5p)/64 + (31p^2)/256 - (3p^3)/64 + p^4/256
  + (p*u)/64 - (p^2*u)/64
  - (p*T5)/256 + (p^2*T5)/256.
```

```txt
K23 + 2*K14
= (53p)/2048 - (299p^2)/6144 + (41p^3)/1536
  - (25p^4)/6144 + p^5/6144
  - (p*u)/256 + (p^2*u)/256
  + (p*T5)/2048 - (p^2*T5)/2048.
```

```txt
K14_plus_edge + 3*K23
= -p/2048 - (51p^2)/2048 + (17p^3)/512
  - (17p^4)/2048 + p^5/2048
  + (p*u)/256 - (p^2*u)/256
  - (5p*T5)/2048 + (5p^2*T5)/2048.
```

## Red Team

**Risco de overfitting:** medio. A base tem 12 termos e o treino usa 12 pontos. A protecao parcial e a verificacao fora da amostra em 11 primos.

**Risco de base nao-minimal:** alto. As formulas podem simplificar por uma base mais natural, talvez em termos de contagens induzidas complementares ou orbitas de 5 vertices.

**Risco de parametro mal identificado:** medio. Kovacikova usa `P2,P3,P4` como uma escolha de parametros livres; outras escolhas lineares podem ser mais naturais para Paley. O resultado sugere exatamente isso.

**Conclusao:** manter como R1 promissor. Nao promover os parametros individuais. Investigar as combinacoes lineares como coordenadas aritmeticas naturais.

## Interpretacao

O resultado apoia a ideia de que `T5` nao e apenas um artefato da expansao de 512 masks: ele tambem aparece em combinacoes de parametros livres de ordem 5 na linguagem de SRG.

Mas a falha dos parametros individuais indica que a base `K1,4`, `K1,4+edge`, `K2,3` nao e a coordenada Paley correta. A coordenada correta provavelmente e uma transformacao linear desses parametros, ou uma contagem local com aresta fixa.

## Proximo Passo

1. Identificar a transformacao linear que separa uma coordenada puramente polinomial, uma coordenada `u` e uma coordenada `T5`.
2. Comparar essas combinacoes com `K_5(P_p)` e com `c_3(Gamma)` para ver se uma delas e a sombra global da formula local.
3. Repetir o ajuste com base derivada por teoria, nao por regressao.

