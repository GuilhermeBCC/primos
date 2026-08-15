---
id: STV-identidade-linear-tipos-residuais-paley-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/identidade_linear_tipos_residuais_paley_v1_beta.md`
> - **digest da origem:** `69333b197ac51224…`
> - **o original declara:** *"Status: Resultado experimental exato."* · *"Nivel de Rigor: R1."* · *"Status: `PASSOU`"*

---
# Identidades Lineares de Tipos para os Residuais de `T5_linear` - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Resultado experimental exato.

## Nivel de Rigor

R1.

## Resumo

Os pares residuais da expansao de `T5_linear`:

```txt
00b7 + 03ff
00bb + 00ff
```

nao cancelam como funcoes booleanas universais, mas cancelam sobre a distribuicao de 5-conjuntos de Paley. Esta nota reescreve esse fenomeno como identidades lineares entre contagens induzidas de tipos nao rotulados de grafos em 5 vertices.

## Hipotese Testada

Se o cancelamento residual e aritmetico-Paley, entao a funcao residual, que e constante em cada tipo nao rotulado, deve gerar uma combinacao linear de contagens induzidas de tipos de 5 vertices que soma zero para `P_p`.

## Validacao Computacional

- Arquivo: `validacoes/identidade_linear_tipos_residuais_paley.py`
- Resultado: `resultados/identidade_linear_tipos_residuais_paley.txt`
- Entrada: tipos canonicos de 5 vertices e primos `13,17,29,37,41,53,61,73,89`
- Status: `PASSOU`

## Resultado

A validacao extraiu duas tabelas de coeficientes por tipo canonico:

```txt
L_00b7_03ff: 27 tipos com coeficiente nao nulo
L_00bb_00ff: 23 tipos com coeficiente nao nulo
```

As duas combinacoes lineares somaram zero para:

```txt
p=13,17,29,37,41,53,61,73,89
```

Isso reduz a busca por simetria a um problema mais concreto:

```txt
provar duas identidades lineares entre contagens induzidas de tipos de 5 vertices em Paley.
```

## Red Team

**Risco de overclaim:** medio. A identidade passou em varios primos, mas ainda nao foi derivada formalmente.

**Risco de explicacao incompleta:** medio. A identidade pode ser consequencia de propriedades gerais de grafos fortemente regulares, de auto-complementaridade de Paley, ou de uma relacao ciclotomica especifica.

**Conclusao:** manter R1. Usar a tabela de coeficientes como alvo para derivacao.

## Proximo Passo

1. Testar se as duas identidades lineares valem em qualquer grafo fortemente regular com parametros de Paley pequenos, quando houver exemplos disponiveis.
2. Comparar as identidades com as equacoes de Kovacikova para subgrafos induzidos de ordem 5 em SRG.
3. Se elas forem especificas de Paley, derivar por character sums/cyclotomic numbers.
