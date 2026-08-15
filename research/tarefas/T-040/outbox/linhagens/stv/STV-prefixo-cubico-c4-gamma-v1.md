---
id: STV-prefixo-cubico-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/prefixo_cubico_c4_gamma_v1.md`
> - **digest da origem:** `760acf64386cc85e…`
> - **o original declara:** *"Status: Resultado experimental local."* · *"Nivel de Rigor: R2 computacional local."*

---
# Prefixo Cubico de `c_4(Gamma_e)` contra `M4`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local.

## Nivel de Rigor

R2 computacional local.

## Objetivo

Comparar o prefixo polinomial ate grau 3:

```txt
P3 = C0 + L_total + B2 + B3
```

contra a tabela bruta de:

```txt
M4(p)=24*2^14*c_4(Gamma_e).
```

Esta nota nao usa `X_k`, `W_3`, regressao, `3F2` ou formas modulares.

## Hipotese

Como os graus `0`, `1`, `2` e `3` foram fechados como polinomios, o novo
residuo:

```txt
R_ge4 = M4 - P3
```

isola apenas contribuicoes de graus `4+`.

## Componentes

```txt
C0 = (p-2)(p-3)(p-4)(p-5)
L_total = -4(p-4)(p-5)(2p-9)
B2 = (p-4)(p-5)(234-52p)
B3 = -12p^3 + 576p^2 - 5268p + 13440
```

Logo:

```txt
P3 = C0 + L_total + B2 + B3.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_prefixo_cubico_c4_gamma.py`
- Resultado: `resultados/auditoria_prefixo_cubico_c4_gamma.txt`
- CSV: `resultados/prefixo_cubico_c4_gamma.csv`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** uma formula cubica agregada errada poderia parecer
plausivel nos representantes, mas falhar no prefixo agregado.

**Risco de artefato:** medio. A auditoria usa a tabela bruta S1-238 e recalcula
os componentes por formula, salvando `M4`, `P3` e `R_ge4` lado a lado.

**Metrica mede o avanco real?** Sim para isolar o residuo de graus `4+`. Nao
mede modularidade e nao valida `W_3`.

**Explicacao alternativa:** se `R_ge4` ainda nao tiver fator simples, isso nao
prova ausencia de estrutura; apenas mostra que a estrutura nao aparece por
fator de borda universal na tabela atual.

**Conclusao:** usar `R_ge4` como novo objeto de trabalho antes de qualquer
busca modular.

## Limitacoes

1. Graus `4+` continuam abertos.
2. A tabela bruta vai apenas ate `p=401`.
3. Nao ha evidencia positiva para `X_k` ou `W_3`.

## Proximo Passo

Classificar termos quarticos ou testar fatores simples de `R_ge4` em tabela
ampliada antes de qualquer interpretacao modular.
