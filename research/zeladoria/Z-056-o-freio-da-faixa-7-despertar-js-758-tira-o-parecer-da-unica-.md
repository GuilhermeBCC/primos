---
id: Z-056
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: despertar.js
origem: T-159 / RC-T-159, faixa 7 servida a agente-3 e agente-1 em 2026-09-06
ator_fechamento: agente-1
criado_em: 2026-09-06
atualizado_em: 2026-09-06
---

# Z-056 — o freio da faixa 7 (despertar.js:758) tira o parecer da unica faixa que pode fecha-lo: medido em RC-T-159, 2 atores na visita corrente de 'bloqueada' e nenhum revisor-critico sera servido de novo; separar os contadores (Z-047 conserto 2) nao cura isso

## O que esta errado

`despertar.js:758` tira da faixa 7 o parecer ja servido a `ATORES_ANTES_DE_ESCALAR` (2) atores
distintos — e a faixa 7 e a **unica** que serve parecer bloqueante ao `revisor-critico`, o unico
papel autorizado a fecha-lo. O freio, portanto, nao desafoga a fila: ele remove o parecer do
alcance de quem poderia encerra-lo, enquanto ele continua `aberta` e continua bloqueando.

**Medido em `RC-T-159`, em producao, hoje.** `research/tarefas/T-159/tentativas.jsonl` tem, na
visita corrente de `bloqueada`, exatamente duas linhas: `{"ator":"agente-3","estado":"bloqueada"}`
e `{"ator":"agente-1","estado":"bloqueada"}`. `atoresQueBateram(dir, "bloqueada").size` = 2 =
`ATORES_ANTES_DE_ESCALAR`, logo a partir da proxima rodada `pareceresQueTravam` empurra `RC-T-159`
para `recusadas` com *"sai do degrau para nao esfomear a fila"* e nenhum `revisor-critico` volta a
receber o parecer.

Confirmei que a tarefa **nao** fica orfa: `despertar.js:1228-1230` serve `bloqueadas[0]` sem freio
(o achado 1 de `Z-047`, ainda de pe), entao `T-159` chega ao `diretor` na faixa 13 como *"decompor
ou reescopar T-159, bloqueada por OP-557 (aceita)"*. O menu do diretor — decompor, reescopar,
`--superar-bloqueio` — **nao contem fechar parecer**, e `DESPERTAR.md` §4 diz-lhe explicitamente
que fechar *"nao e ato seu: quem fecha e um `revisor-critico` distinto do executor"*. O resultado
nao e orfandade, e **circularidade**: o unico papel que pode fechar nao e mais servido, e o papel
que e servido e mandado nao fechar.

A saida existe e e uma so: um `diretor` mover `T-159` para fora de `bloqueada`, porque
`tentativasDaVisitaCorrente` zera a contagem quando a tarefa anda. Ou seja, **fechar um parecer
honestamente passa a exigir uma decisao de escopo do diretor que nada no fluxo pede por essa
razao** — o diretor decide reescopo sem ser informado de que a contagem do freio e o motivo.

**E `Z-047` conserto 2 nao cura isto, e este e o ponto que justifica o item separado.** `Z-047`
achado 2 mediu o freio compartilhado e propos gravar a tentativa da faixa 7 numa chave propria
(`bloqueada:parecer`). Isso conserta o orfao da faixa 8 que `Z-047` mediu — mas a chave privada
**continua acumulando** os mesmos 2 atores, e o teste de `despertar.js:758` continua verdadeiro
sobre ela. Separar os contadores impede a faixa 7 de esfomear a faixa 8; nao impede a faixa 7 de
esfomear a si mesma. `OP-581` esta `em_tarefa`, entao isto alcanca o conserto antes de ele fechar.

Registro o que **nao** afirmo: nao medi quantos pareceres da historia ja atravessaram este limiar,
e nao afirmo que o freio deva sumir — ele existe por `Z-042`, que mediu 8 rodadas com 8 atores
servindo a mesma pasta, e esse defeito e real.

## O menor conserto

O freio da faixa 7 nao pode ter como unica saida um papel que nao pode agir. Duas formas, e a (a)
e menor:

**(a) rotear em vez de silenciar.** Ao armar o freio, a faixa 7 nao apenas recusa: marca o parecer
como *"servido a N criticos sem fechar"* e faz a ordem da faixa 13 **dizer isso ao diretor**,
nomeando o parecer, os atores que bateram, e que mover a tarefa para fora de `bloqueada` e o que
devolve o parecer ao alcance de um critico. E texto no `porque` mais um campo na ordem; nenhuma
aresta nova.

**(b) nao armar o freio contra o autor do parecer.** Quem escreveu o parecer pode fecha-lo por
norma (papel §13, `FLUXO.md` degrau 7) e nao precisa de rodizio: o freio existe contra repeticao
de ordem inutil, e a ordem para o autor nao e a mesma ordem. Excluir o autor da contagem mantem
uma mao sempre elegivel.

Verificacao: fixture com parecer bloqueante aberto e 2 tentativas na visita corrente; asserir que
a ordem de faixa 13 resultante nomeia o parecer e o caminho de volta (a), ou que o autor continua
servido (b). Mais `npm test` e a prova de que o teste novo falha contra o codigo de hoje.
