---
id: OP-240
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-075 (montagem, agente-2)
papel_alvo: montador-contexto
criado_em: 2026-08-20
atualizado_em: 2026-08-24
---

# OP-240 — duas fontes legadas enunciam c4(P_p) e discordam: a do preprint reproduz a contagem direta de 4-cliques em 11 de 11 primos e a tabela de FORMULA_C5_FROBENIUS.md linha 169 devolve valor nao inteiro em 10 dos 11, e nada no legado marca qual e a autoritativa

## Oportunidade

`C-074` esta registrado como CONFIRMADO em `legacy/brain/REGISTRY.md:123` — *"Formula
fechada c4(P_p) via Somas de Jacobi: polinomial em (p, u) onde p=a^2+b^2"* — mas o REGISTRY
nao carrega a formula. Ela vive em dois documentos legados que **nao dizem a mesma coisa**, e
nenhum dos dois se declara subordinado ao outro:

| fonte | enunciado |
|---|---|
| `legacy/artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex:351` (Teorema, Evans-Pulham-Sheehan 1981) | `c_4(P_p) = p(p-1)/1536 * [(p-9)^2 - 4b^2] = p(p-1)/1536 * [p^2 - 20p + 81 + 2u]` |
| `legacy/labs_archive/ramsey_paley_clique/docs/FORMULA_C5_FROBENIUS.md:169` (tabela "Formulas Anteriores (contexto)") | `c_4 = p(p-1)/384 * [(p-5)(p-9) + 12u]` |

As duas usam a mesma convencao (`p = a^2 + b^2`, `a` impar, `b` par, `u = a^2 - b^2`), logo a
divergencia nao e de notacao.

**A medicao, com o comando.** Script proprio em Node, 2026-08-20: contagem direta de
4-cliques em `P_p` por forca bruta `O(p^4)` sobre os residuos quadraticos, comparada com as
duas formulas, para `p` em `13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101`.

| p | u | preprint | FORMULA_C5 linha 169 | contagem direta |
|--:|--:|--:|--:|--:|
| 13 | 5 | 0 | 37,375 | 0 |
| 17 | -15 | 0 | -59,5 | 0 |
| 29 | 21 | 203 | 1547,875 | 203 |
| 41 | 9 | 1025 | 5381,25 | 1025 |
| 97 | 65 | 46560 | 215243 | 46560 |
| 101 | -99 | 53025 | 201053,125 | 53025 |

Nos 11 primos: preprint **11/11**; tabela do `FORMULA_C5_FROBENIUS.md` **0/11**, e nao
inteira em 10 dos 11. `legacy/labs_archive/ramsey_paley_clique/src/c4_corrected.js` e uma
terceira grafia — `c4 = p * [(p-1)(p^2-20p+81) + S4] / 1536` — e concorda com o preprint; o
proprio comentario de cabecalho dele registra que uma simplificacao anterior trocara
`p^2-20p+81` por `(p-9)^2`, o que sugere que a linha 169 e residuo dessa mesma correcao que
nunca foi propagada.

## Por que vale

**O defeito e de montagem, e por isso o `papel_alvo` e o montador.** Quem monta uma tarefa
que toque `c4(P_p)` escolhe qual documento congelar. `FORMULA_C5_FROBENIUS.md` e a escolha
natural: e o unico `.md` do lab que se apresenta como documentacao da formula, e o `REGISTRY`
aponta para `c5_frobenius_verify.js`, que vive na mesma pasta. O preprint esta em
`legacy/artigos/`, que nenhuma varredura por lab alcanca. Um bundle que congele so o primeiro
entrega ao executor um `c4(P_p)` que nao conta 4-cliques, e o executor nao tem como saber:
dentro do bundle a formula nao contradiz nada.

**Nao e hipotetico.** A montagem de T-075 encontrou os dois e teve de declarar o conflito em
`instrucoes.md` (conflito 1), medindo as duas contra forca bruta para poder aplicar a regra de
leitura conservadora da secao 2 do papel do montador. Sem essa medicao, a tarefa cujo criterio
de morte e *"existe transformacao explicita levando uma forma na outra"* teria sido decidida
contra a forma errada — e o veredito, `falha` ou `passa`, seria artefato de qual `.md` o
montador abriu primeiro.

**O que se perde ao nao fazer.** O achado morre nesta pasta. A proxima montagem que tocar
`c4` refaz a medicao, ou nao a faz.

## Custo estimado

Baixo para o registro, e a decisao e que e cara. Anotar a divergencia num documento de
`research/` que qualquer montagem futura alcance custa uma edicao. Corrigir a linha 169 do
`FORMULA_C5_FROBENIUS.md` custa mais do que parece: e escrita em `legacy/`, que nenhum papel
autoriza (o legado carrega 461 hashes registrados e 374 entidades certificadas contra eles), e
tocar o arquivo muda o hash de uma fonte ja congelada em bundles anteriores. A saida provavel
nao e editar o legado, e sim registrar a divergencia do lado `research/` — mas essa e decisao
de quem tem a autoridade, nao minha.

## Critério de morte

Falha se a recontagem por um segundo ator, com contagem direta de 4-cliques em `P_p` para os
mesmos 11 primos, devolver concordancia da tabela da linha 169 — porque entao o erro e do meu
script e nao da fonte. Falha tambem se `FORMULA_C5_FROBENIUS.md` linha 169 usar convencao de
`u` distinta da declarada no preprint e a divergencia se dissolver por mudanca de variavel,
porque entao nao ha duas formulas e sim uma mal lida por mim.

## Busca de duplicata

Busquei `(p-5)(p-9)`, `(p - 5)(p - 9)` e `\cdot(p-9)` no repositorio inteiro (fora de
`node_modules`): 6 ocorrencias, das quais 5 sao a formula de `T_0` do `c6_paley_modular_report`
— objeto diferente — e 1 e a linha 169 em questao. Busquei `c4(P_p)` e suas grafias unicode e
LaTeX em `research/oportunidades/`: nenhuma oportunidade aberta cita `c4(P_p)`. `OP-137`, que
mede divergencia entre duas copias de um ledger legado, e a duplicata mais proxima em
anatomia — duas copias da mesma coisa que discordam e ninguem comparou — e nao em objeto.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. `T-075` fez a verificação independente prevista: o preprint concorda em 11/11 e a fórmula de `FORMULA_C5_FROBENIUS.md` em 0/11. O registro resolvente está em `research/tarefas/T-075/outbox/resultado.md`; o legado permaneceu intacto.**
