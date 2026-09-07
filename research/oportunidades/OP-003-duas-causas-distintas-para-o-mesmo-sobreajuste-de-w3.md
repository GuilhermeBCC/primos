---
id: OP-003
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: sem_desfecho
origem: inventario sato_tate, 05/ago
criado_em: 2026-08-10
atualizado_em: 2026-09-07
---

# OP-003 — duas causas distintas para o mesmo sobreajuste de W3

## Oportunidade

Dois documentos atribuem **causas materialmente diferentes** ao mesmo fato — a fórmula `W₃`
via ₃F₂/newforms ter sido sobreajuste.

| documento | causa declarada |
|---|---|
| `labs/sato_tate_vertical_cliques/DOSSIE_C6.md` §2 | overfitting estatístico: 34 features para 34 pontos, resíduo ≈ 0 "é álgebra linear", sem holdout nem LOOCV |
| `.../w3_langlands/hipoteses/H-002_genus2_a1_sum_governs_W3.md` | erro de grau polinomial (pool restrito a grau ≤3 para termo de ordem `O(p⁴)`) **e** espaço de Hecke multidimensional, via fórmula do traço de Arthur–Selberg |

O segundo é justamente o arquivo que o primeiro cita como registro do sobreajuste.

## Por que vale

As duas explicações não são equivalentes e implicam correções diferentes: uma manda mudar o
**protocolo de validação** (holdout, LOOCV, razão features/pontos); a outra manda mudar o
**espaço de busca** (grau do pool, dimensão de Hecke). Adotar a errada não conserta o
defeito e dá falsa sensação de conserto.

O piso de rigor para retratações é explícito: *uma retratação declara UMA causa*, e duas
causas materialmente distintas para o mesmo fato é defeito documental que se resolve
**antes** de a retratação contar como confirmada.

Custo real já pago por defeito idêntico: `R-06` tem `RETRACTIONS.md` dizendo "Fabricado"
(má conduta) e `brain/README.md` dizendo "contagem inválida por sobreposição CRT" (erro
honesto de código). Um acusa o autor, o outro acusa o código.

## Custo estimado

Baixo em execução, mas exige **decisão de mérito**: alguém com o contexto precisa dizer qual
causa é a real, ou se ambas operam e em que ordem. Não é conserto redacional.

## Busca de duplicata

Buscado por `W3`, `sobreajuste` e `overfitting` em `research/`: nenhuma ocorrência prévia.
`OP-002` trata de referência morta na mesma família de documentos, mas é outro defeito.

## Decisão

**Decidida em 11/ago pelo arquiteto, por delegação explícita do dono.**

Não decido qual causa é a real — não tenho como, e inventar uma seria pior que deixar em
aberto. O que decido é **como se decide**: as duas causas se separam por experimento, porque
implicam manipulações diferentes (reduzir features com os mesmos pontos × mudar o grau com
as mesmas features).

Encaminhada para **`T-012`**, com critério de morte declarado: se nenhuma das manipulações
alterar o sobreajuste de forma distinguível do nulo, as duas causas estão erradas — e esse é
o achado.
