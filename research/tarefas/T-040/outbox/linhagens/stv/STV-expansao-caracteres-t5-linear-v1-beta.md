---
id: STV-expansao-caracteres-t5-linear-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/expansao_caracteres_t5_linear_v1_beta.md`
> - **digest da origem:** `5e1f671f4c99bd8f…`
> - **o original declara:** *"Status: Resultado experimental/computacional."* · *"Nivel de Rigor: R2 beta."*

---
# Expansao por Caracteres de `T5_linear` - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Resultado experimental/computacional.

## Nivel de Rigor

R2 beta.

## Resumo

A nota anterior reescreveu:

```txt
T5_linear = E + 2A + 4B
```

como soma ponderada por tipos induzidos de 5 vertices. Esta nota valida o proximo passo: o peso `w(P_p[S])` pode ser escrito como polinomio multilinear nos 10 indicadores de aresta do 5-conjunto e, depois, expandido por:

```txt
e_ij = (1 + chi(x_i-x_j))/2.
```

## Hipotese Testada

Se `T5_linear` e uma coordenada aritmetica natural, entao a soma ponderada por tipos deve admitir uma expansao por caracteres que recupere o mesmo valor e, apos subtracao do polinomio `P_T(p)`, recupere `T5`.

## Validacao Computacional

- Arquivo: `validacoes/validacao_expansao_caracteres_t5_linear.py`
- Resultado: `resultados/validacao_expansao_caracteres_t5_linear.txt`
- Entrada: todos os `2^10` padroes de arestas e todos os 5-conjuntos para `p<=53`
- Metodo:
  1. construir a funcao booleana `w` nos 10 bits de aresta;
  2. aplicar transformada de Mobius para obter o polinomio multilinear em indicadores;
  3. substituir cada indicador por `(1+chi)/2`;
  4. comparar a expansao com o peso por tipo em todos os `2^10` padroes de arestas;
  5. somar sobre 5-conjuntos de Paley e recuperar `T5` por `512*(T5_linear-P_T(p))/(p(p-1))`.

## Resultado

A validacao passou nos primos testados. Ela confirma computacionalmente que:

```txt
sum_{|S|=5} w(P_p[S])
```

tem uma expansao finita em monomios de caracteres quadraticos dos 10 pares de `S`, e que essa expansao recupera `T5` apos a subtracao polinomial ja validada.

## Red Team

**Risco de overclaim:** alto se a validacao for tratada como prova formal. Ela demonstra a expansao booleana e a substituicao por caracteres em casos finitos, mas ainda nao avalia simbolicamente as somas de caracteres.

**Risco de performance:** baixo na versao corrigida. A expansao e verificada nos `2^10` padroes de arestas, e a soma Paley usa a classificacao por tipo.

**Risco de tautologia:** medio. Como qualquer funcao booleana em 10 bits tem expansao multilinear, a parte inovadora nao e a existencia da expansao, mas a recuperacao de `T5` apos a soma e a subtracao de `P_T(p)`.

**Conclusao:** manter R2 beta. O proximo passo precisa avaliar ou agrupar os monomios de caracteres, separando quais somas sao polinomiais e quais colapsam no momento `T5`.

## Proximo Passo

1. Agrupar os monomios de caracteres por grafo de suporte nos 5 vertices.
2. Somar cada classe de suporte sobre 5-conjuntos de `F_p`.
3. Identificar quais classes geram apenas polinomios em `p` e quais geram o termo `p(p-1)T5/512`.
