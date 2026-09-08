---
id: OP-675
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: RC-T-173, notado pelo revisor-critico ao testar os vereditos presente do censo de T-173, em 2026-09-08
papel_alvo: diretor
criado_em: 2026-09-08
atualizado_em: 2026-09-08
---

# OP-675 — C-074 enuncia formula de c4 via somas de Jacobi e cita c5_frobenius_verify.js, cujo cabecalho declara c5

## Oportunidade

**Esta oportunidade e duplicata e deve ser encerrada como tal.** Abri antes de completar a
busca de duplicata; a busca, feita em seguida, encontrou o objeto ja registrado.

O que eu notei: `fontes-legadas/brain/REGISTRY.md:123` traz `C-074` com o enunciado
*"Formula fechada c₄(P_p) via Somas de Jacobi"* e cita como evidencia
`c5_frobenius_verify.js`, cujo cabecalho, lido em `2026-09-08 12:58:36` UTC, declara
`c₅: VERIFY T₅ = Σ_{x ∈ F_p\{0,1}} χ(x) × a_x² + (p-3)`.

## Por que vale

Nao vale como registro novo: `OP-240` ja registra exatamente este ponteiro, com mais medicao
do que eu tenho aqui, e ja esta `encerrada`.

## Custo estimado

Zero — encerrar.

## Critério de morte

Nao se aplica: o registro nao tem objeto proprio.

## Busca de duplicata

`node research/ferramentas/busca-literal.js buscar --termo "c5_frobenius_verify" --em research/oportunidades`
(`2026-09-08 13:09:21` UTC) devolveu
`research/oportunidades/OP-240-duas-fontes-legadas-enunciam-c4-p-p-e-discordam-a-do-preprin.md`
linha 57. Lida em `13:09:26` UTC, `OP-240` (`estado: encerrada`, `classe_defeito:
divergencia-nao-comparada`) ja registra que o `REGISTRY` aponta `C-074` para
`c5_frobenius_verify.js` e que a grafia autoritativa de `c4(P_p)` esta em outro lugar. O
objeto e o mesmo.

## Decisão

Encerrada pelo proprio autor como duplicata de `OP-240`, no mesmo turno da criacao.
