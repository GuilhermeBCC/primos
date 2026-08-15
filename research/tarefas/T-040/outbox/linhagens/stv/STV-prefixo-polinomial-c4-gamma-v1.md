---
id: STV-prefixo-polinomial-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/prefixo_polinomial_c4_gamma_v1.md`
> - **digest da origem:** `5ddc179fddaf52a7…`
> - **o original declara:** *"Status: Diagnostico local do prefixo por grau `0+1+2`."* · *"Nivel de Rigor: R2 computacional local."*

---
# Prefixo Polinomial de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Diagnostico local do prefixo por grau `0+1+2`.

## Nivel de Rigor

R2 computacional local.

## Objetivo

Comparar o prefixo polinomial conhecido da expansao de

```txt
M4(p)=24*2^14*c_4(Gamma_e)
```

contra a tabela bruta S1-238. O prefixo inclui:

```txt
C0 + L_total + B2.
```

Esta nota nao usa `W_3`, `3F2`, newforms, regressao ou orbitas `X_k`.

## Componentes

Das etapas S1-239, S1-240 e S1-244:

```txt
C0=(p-2)(p-3)(p-4)(p-5),
L_total=-4(p-4)(p-5)(2p-9),
B2=(p-4)(p-5)(234-52p).
```

Logo:

```txt
P2(p)=C0+L_total+B2
     =(p-4)(p-5)((p-2)(p-3)-4(2p-9)+234-52p)
     =(p-4)(p-5)(p^2-65p+276).
```

O residuo medido e:

```txt
R_ge3(p)=M4(p)-P2(p).
```

## Hipotese

Se graus `0,1,2` sao apenas camada polinomial/borda, entao `R_ge3` deve medir
a contribuicao combinada dos graus `>=3`. A comparacao com a tabela bruta deve
ser aritmeticamente exata, pois `M4=24*2^14*c_4(Gamma_e)`.

## Predicao

A auditoria deve:

1. ler a tabela `resultados/tabela_bruta_c4_gamma_k6.csv`;
2. conferir que `M4` e inteiro em todas as linhas;
3. calcular `P2=(p-4)(p-5)(p^2-65p+276)`;
4. salvar o residuo `R_ge3=M4-P2`.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_prefixo_polinomial_c4_gamma.py`
- Resultado: `resultados/auditoria_prefixo_polinomial_c4_gamma.txt`
- CSV: `resultados/prefixo_polinomial_c4_gamma.csv`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** usar `c_4(Gamma_e)` nao orientado com escala errada.

**Risco de artefato:** medio se `M4` for reconstruido com fator incorreto; por
isso a auditoria confere divisibilidade e reusa explicitamente a escala
`24*2^14`.

**Metrica mede o avanco real?** Sim para medir o saldo apos graus `0,1,2`; nao
para provar estrutura modular.

**Explicacao alternativa:** um residuo grande nao implica modularidade. Ele
apenas mostra que graus superiores carregam o cancelamento restante.

**Conclusao:** usar `R_ge3` como alvo bruto para decidir se o proximo passo deve
ser grau 3 ou uma decomposicao agregada de graus superiores.

## Limitacoes

1. Nao deriva graus `>=3`.
2. Nao separa parte polinomial remanescente em graus superiores.
3. Nao valida `W_3`.
4. Nao mapeia para `X_k`.

## Proximo Passo

Classificar termos cubicos por incidencia ou, antes disso, medir se `R_ge3`
tem padrao divisivel simples por `(p-4)(p-5)` ou por fatores de borda.
