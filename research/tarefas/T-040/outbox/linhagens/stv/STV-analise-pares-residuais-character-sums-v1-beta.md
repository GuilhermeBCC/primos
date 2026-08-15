---
id: STV-analise-pares-residuais-character-sums-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/analise_pares_residuais_character_sums_v1_beta.md`
> - **digest da origem:** `0d2f31b762a976a8…`
> - **o original declara:** *"Status: Diagnostico experimental."* · *"Nivel de Rigor: R1."* · *"Status: `PASSOU_COMO_COMBINACAO`"*

---
# Analise dos Pares Residuais por Monomios de Caracteres - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Diagnostico experimental.

## Nivel de Rigor

R1.

## Resumo

Os dois cancelamentos residuais de `T5_linear`,

```txt
00b7 + 03ff = 0
00bb + 00ff = 0
```

foram decompostos nos monomios de caracteres que restam apos somar as classes.
O objetivo foi testar se o cancelamento Paley ocorre termo a termo ou apenas
por combinacao linear.

## Resultado

### Par `00b7 + 03ff`

O par reduz a apenas 6 monomios:

```txt
5 monomios de grau 6, todos com coeficiente -1/256
1 monomio completo de grau 10, com coeficiente 5/256
```

Interpretacao:

```txt
00b7 + 03ff =
  (5*K5_monomial - soma_dos_5_K4_monomials) / 256
```

na linguagem de suportes de caracteres em 5 vertices.

Nenhum dos 6 monomios soma zero individualmente nos primos testados, mas a
combinacao total soma zero em Paley para `p=13,17,29,37,41,53`.

### Par `00bb + 00ff`

O par reduz a 90 monomios:

```txt
60 monomios de grau 6, coeficiente 1/256
30 monomios de grau 8, coeficiente -1/128
```

Tambem aqui nenhum monomio zera individualmente em todos os primos testados.
O cancelamento ocorre apenas na combinacao linear completa.

## Validacao Computacional

- Arquivo: `validacoes/analise_monomios_pares_residuais.py`
- Resultado: `resultados/analise_monomios_pares_residuais.txt`
- Status: `PASSOU_COMO_COMBINACAO`
- Escala: `p=13,17,29,37,41,53`

## Red Team

- Cancelamento booleano universal: ja refutado em
  `red_team/cancelamentos_residuais_t5_linear_red_team.md`.
- Cancelamento por SRG geral: ja refutado em
  `red_team/identidades_residuais_srg_red_team.md`.
- Cancelamento termo a termo: refutado por esta analise; todos os monomios
  individuais relevantes sao nao nulos nos primos testados.

## Conclusao

O proximo alvo mais acessivel e o par pequeno:

```txt
00b7 + 03ff.
```

Ele parece equivaler a uma identidade Paley entre a soma do monomio completo
em 5 vertices e a soma dos cinco monomios completos em 4 vertices obtidos ao
remover um vertice.

## Proximo Passo

Formalizar e auditar a identidade:

```txt
5*S_K5 = S_K4_total
```

na normalizacao correta de 5-conjuntos/rotulacoes. Se essa identidade for
provada, o primeiro par residual fica fechado.
