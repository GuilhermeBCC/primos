---
id: STV-decomposicao-nucleos-x-par-grande-red-team
tipo_documento: avaliacao.red_team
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/red_team/decomposicao_nucleos_x_par_grande_red_team.md`
> - **digest da origem:** `b6f8d5f93c200a63…`
> - **o original declara:** nada sobre status ou rigor

---
# Red Team da Decomposicao dos Nucleos `x`

## Autor

Guilherme Farias Lima

## Hipotese Avaliada

A estrutura observada nos 15 nucleos:

```txt
6 zero + 8A - 8A
```

poderia ser artefato de poucos primos.

## Teste

Foi executado:

```txt
validacoes/red_team_decomposicao_nucleos_x_par_grande.py
```

em 15 primos `p == 1 mod 4` ate `149`.

## Resultado

Todas as checagens passaram:

- os 6 nucleos zero permaneceram zero;
- os 8 nucleos residuais permaneceram iguais;
- o nucleo excepcional permaneceu `-8A(p)`;
- a soma total recompôs zero.

Checagem auxiliar:

```txt
A(p) = -6u(p) - 12.
```

## Conclusao

O red team nao refutou a decomposicao. Ela deve ser tratada como R2 beta:
forte o suficiente para orientar prova, mas insuficiente para promocao R3 sem
derivacao formal.

