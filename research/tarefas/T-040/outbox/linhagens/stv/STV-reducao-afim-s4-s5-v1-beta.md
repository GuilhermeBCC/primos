---
id: STV-reducao-afim-s4-s5-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/reducao_afim_s4_s5_v1_beta.md`
> - **digest da origem:** `e20135a1bc3f9d94…`
> - **o original declara:** *"Status: Resultado experimental promissor."* · *"Nivel de Rigor: R2 beta."* · *"Status: `PASSOU`"*

---
# Reducao Afim da Identidade `S4/S5` - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R2 beta.

## Resumo

A identidade que explica o par residual pequeno,

```txt
(p-4)S4_all(p) = 5S5_all(p),
```

foi reduzida por normalizacao afim a:

```txt
R5(p) = (p-4)R4(p).
```

## Definicoes

Com `p == 1 mod 4`, defina:

```txt
R4(p) =
  sum_{u,v distintos de 0,1}
    chi(u*v*(u-1)*(v-1)*(u-v)).
```

e

```txt
R5(p) =
  sum_{u,v,w distintos de 0,1}
    chi(u*v*w*(u-1)*(v-1)*(w-1)*(u-v)*(u-w)*(v-w)).
```

## Normalizacao

Para somas ordenadas completas:

```txt
T4 = 24*S4_all
T5 = 120*S5_all.
```

Fixando os dois primeiros vertices ordenados por uma transformacao afim
`a -> 0`, `b -> 1`, obtemos:

```txt
T4 = p(p-1)R4
T5 = p(p-1)R5.
```

Logo:

```txt
(p-4)S4_all = 5S5_all
```

equivale a:

```txt
R5 = (p-4)R4.
```

## Validacao Computacional

- Arquivo: `validacoes/validacao_reducao_afim_s4_s5.py`
- Resultado: `resultados/validacao_reducao_afim_s4_s5.txt`
- Status: `PASSOU`
- Escala: primos `p == 1 mod 4`, `13 <= p <= 149`

Resultado:

```txt
R5 - (p-4)R4 = 0
```

em todos os primos testados.

## Red Team

- Risco de fator combinatorio: baixo; os fatores `24`, `120` e `p(p-1)` sao
  de ordenacao e normalizacao afim, e a auditoria anterior `S4/S5` ja testou a
  normalizacao por subconjuntos.
- Risco de prova incompleta: medio; ainda falta uma demonstracao formal de
  `R5=(p-4)R4`.
- Risco de precedente: medio; a identidade tem formato de soma de Vandermonde
  / Selberg finita e pode existir em literatura de somas de caracteres.

## Proximo Passo

Provar:

```txt
sum_w chi(w(w-1)(w-u)(w-v)) = p-4
```

em media ponderada por

```txt
chi(u*v*(u-1)*(v-1)*(u-v)).
```

Equivalentemente, demonstrar diretamente:

```txt
R5 - (p-4)R4 = 0.
```

Uma rota candidata e interpretar a soma em `w` como traco de uma curva
quartica e usar simetrias das coordenadas `(u,v)`.
