---
id: OP-114
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: rodada do pulso de 2026-08-16, T-042..T-049 nascidas de OPs defeito com classe pesquisa
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# OP-114 — planejar.js carimba classe pesquisa em toda tarefa criada e conserto de defeito vai contar como hipotese testada no pulso

## Oportunidade

`planejar.js criar()` grava `classe: "pesquisa"` fixo em toda tarefa que cria, ignorando o
`tipo` da oportunidade de origem — T-042..T-049 nasceram de OPs `tipo: defeito` e carregam
`classe: pesquisa` no `tarefa.md`. O pulso da pesquisa conta hipótese testada por
`classe === "pesquisa"` terminal: quando esses consertos concluírem, **conserto de
ferramenta vai contar como ciência**, inflando o número exato que a regra do vazio lê —
hoje em vigor por dois pulsos zero.

## Por que vale

A regra do vazio disparou em 2026-08-16 e decide prioridade de fila com base em
`hipoteses_testadas`. Se T-042..T-049 concluírem contando como testadas, o alarme desarma
com ciência ainda parada — o pulso vira exatamente o teatro que ele existe para impedir.
O leitor (`retrospectiva.js`) está certo; o escritor (`planejar.js:176`) é que carimba
classe fixa. Nada compara o `tipo` da OP com a `classe` da tarefa criada.

## Custo estimado

Pequeno: `classe: op.tipo === "pesquisa" ? "pesquisa" : "conserto"` (ou mapa declarado
tipo→classe) em `criar()`; e uma decisão sobre as 8 tarefas já criadas com classe errada —
tarefa.md é projeção de eventos, então o conserto das existentes provavelmente é evento de
correção, não edição direta.

## Critério de morte

Criar tarefa a partir de OP `tipo: defeito` e o `tarefa.md` sair com `classe: pesquisa`;
ou T-042..T-049 concluírem e o pulso seguinte contá-las como hipóteses testadas.

## Busca de duplicata

Buscado "classe", "pesquisa", "carimba" em `research/oportunidades/`: OP-091 (regra do
vazio não implementada no planejar) é o irmão desta — mesma ferramenta, defeito distinto:
lá é ordenação, aqui é rotulagem que corrompe a medida. Nenhuma OP trata da classe fixa.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
