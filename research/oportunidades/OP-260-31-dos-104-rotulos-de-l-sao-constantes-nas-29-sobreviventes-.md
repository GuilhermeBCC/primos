---
id: OP-260
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-077 (revisao critica, agente-3)
papel_alvo: montador-contexto
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# OP-260 — 31 dos 104 rotulos de L sao constantes nas 29 sobreviventes de T-053: as sete tabelas congeladas do bundle de T-077 entregam quatro colunas informativas dentro desse subconjunto

## Oportunidade

31 dos 104 rótulos de `L` em `T-077` têm um único valor nas 29 órbitas sobreviventes e não
induzem partição nenhuma: as sete tabelas congeladas no bundle entregam quatro colunas
informativas dentro desse subconjunto.

## Por que vale

Medido em `T-077/outbox/tabelas/saida_analise.txt` bloco 2: "rotulos constantes nas 29 (nao
induzem particao nenhuma): 31". Entre eles `primos_presentes`, `status_gate`,
`status_incompleto`, `residues_gate`, `veredito` anti-`R-13`, `residuos_fora_do_gate`,
`divisivel_por_p_menos_5`, `anula_em_p5_u2_1`, `tem_modelo`, `depende_de_u`,
`predicoes_exatas`, `depende_de_massa_all_positive`, `classe1`, `classe5` e `quasi_polinomio`.

Isto não é defeito aritmético. É medida de quanto as tabelas de T-053 conseguem discriminar
DENTRO das 29: quase nada, porque foram construídas para discriminar as 29 contra as outras 543
órbitas. Registrar poupa a próxima montagem de congelar sete tabelas para entregar quatro
colunas informativas — e o teto de bundle já é passivo conhecido (`OP-095`).

## Custo estimado

Nenhum para medir: já está medido e reproduzível. O ganho aparece na próxima montagem sobre
este objeto, que pode congelar as quatro colunas informativas e citar esta oportunidade em vez
das sete tabelas.

## Critério de morte

Falha se, listadas as colunas das sete tabelas de T-053, menos de 20 delas forem constantes nas
29 — porque então a economia de contexto não se paga e a montagem deve continuar congelando as
tabelas inteiras.

## Busca de duplicata

Buscado `colunas constantes` e `rotulos constantes` sobre `research/oportunidades/*.md`: zero
arquivos. `OP-095` mede o teto de bundle consumido por `propriedade.md` — mesmo eixo (custo de
contexto), objeto diferente. Não é duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
