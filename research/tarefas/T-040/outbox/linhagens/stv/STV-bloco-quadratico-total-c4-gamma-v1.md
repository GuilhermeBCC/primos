---
id: STV-bloco-quadratico-total-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/bloco_quadratico_total_c4_gamma_v1.md`
> - **digest da origem:** `70b5f67985a1bde1…`
> - **o original declara:** *"Status: Proposicao local para o grau 2 de `M4`."* · *"Nivel de Rigor: R2 computacional/formal local."*

---
# Bloco Quadratico Total de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Proposicao local para o grau 2 de `M4`.

## Nivel de Rigor

R2 computacional/formal local.

## Objetivo

Consolidar a contribuicao de todos os `binom(14,2)=91` termos quadraticos da
expansao:

```txt
M4(p)=24*2^14*c_4(Gamma_e)
     = sum_{D4} prod_f (1+chi(f)).
```

Esta nota usa apenas as classes Q1..Q7 ja derivadas em S1-242/S1-243. Nao usa
`W_3`, `3F2`, newforms, regressao ou orbitas `X_k`.

## Hipotese

Se as formulas de Q1..Q7 e suas multiplicidades estao corretas, entao o bloco
quadratico total e:

```txt
B2(p)=4Q1+12Q2+12Q3+24Q4+24Q5+12Q6+3Q7
     =(p-4)(p-5)(234-52p).
```

## Predicao

A soma direta dos 91 termos quadraticos em `D4` deve coincidir exatamente com
`B2(p)` em primos `p == 1 mod 4` testados.

## Derivacao

Das etapas anteriores:

```txt
Q1=Q2=Q4=Q6=-(p-3)(p-4)(p-5),
Q3=Q5=Q7=2(p-4)(p-5).
```

As multiplicidades sao:

```txt
Q1: 4
Q2: 12
Q3: 12
Q4: 24
Q5: 24
Q6: 12
Q7: 3
```

Logo:

```txt
negativos = 4+12+24+12 = 52,
positivos = 12+24+3 = 39.
```

Portanto:

```txt
B2 = -52(p-3)(p-4)(p-5) + 39*2(p-4)(p-5)
   = (p-4)(p-5)(-52(p-3)+78)
   = (p-4)(p-5)(234-52p).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_bloco_quadratico_total_c4_gamma.py`
- Resultado: `resultados/auditoria_bloco_quadratico_total_c4_gamma.txt`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** multiplicidade errada de alguma classe Q1..Q7.

**Risco de artefato:** medio se a consolidacao reutilizar apenas os resultados
por classe; por isso a auditoria tambem soma diretamente os 91 pares em `D4`.

**Metrica mede o avanco real?** Sim para fechar o grau 2 de `M4`; nao para
`W_3`.

**Explicacao alternativa:** `B2` ser polinomial indica que a camada quadratica
e borda/combinatoria. Isso nao prova que graus superiores tambem sejam
polinomiais.

**Conclusao:** o grau 2 de `M4` pode ser tratado como bloco polinomial fechado
antes de investigar termos de grau 3 ou maior.

## Limitacoes

1. Nao cobre graus `>=3`.
2. Nao compara `C0+L+B2` com `M4` completo.
3. Nao valida `W_3`.
4. Nao mapeia para `X_k`.

## Proximo Passo

Comparar o prefixo polinomial:

```txt
C0 + L_total + B2
```

com os valores brutos de `M4` da tabela S1-238 para medir o residuo restante
antes de atacar grau 3.
