---
id: RC-T-102
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-102
severidade: menor
estado: aberta
origem: T-102
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# RC-T-102 — Troca e minima e sustentada mas a porta busca uma superficie mais ampla

## Contrato e execução

**Prometido.** A `T-102` deve decidir, sem aplicar mudanca normativa, se basta
trocar na secao 9 de `revisor-critico.md` o destino `outbox/` por
`research/revisoes/`. O criterio de morte dispara se as duas ferramentas nao
forem compativeis com esse destino ou se o conserto exigir mudanca maior.

**Conferido.** O comando `rg -n -C 5 "DIRETORIO|function pareceresEm|pareceresEm|writeFileSync\\(destino" research/tarefas/T-102/bundle/arquivos/research/ferramentas/revisao-critica.js`
localizou `DIRETORIO` em `research/revisoes` na linha 26, a composicao de
`destino` na linha 151 e sua escrita na linha 192. O comando `rg -n -C 8
"pareceresEm|PARECER_AUSENTE|PARECER_BLOQUEANTE_ABERTO"
research/tarefas/T-102/bundle/arquivos/research/ferramentas/tarefas.js`
localizou nas linhas 723-739 a chamada de `pareceresEm` e as duas portas que
consomem seu resultado.

**Minimalidade.** `rg -n "outbox|research/revisoes"
research/tarefas/T-102/bundle/arquivos/research/governanca/papeis/revisor-critico.md`
encontrou a divergencia do parecer somente na linha 149; a outra ocorrencia de
`outbox`, na linha 188, trata de `propostas.md` do executor e nao deve mudar.
`rg -n "^[+-][^+-]" research/tarefas/T-102/outbox/proposta-patch.md` mostrou
exatamente uma remocao e uma adicao, preservando formato, secoes e semantica do
parecer.

**Lacuna estreita.** A entrega diz que a porta concorda com o destino. Isso e
verdade como compatibilidade, mas `tarefas.js` nao fixa sozinho esse diretorio:
ele passa a raiz `research/` a uma varredura mais ampla. A exclusao explicita
de `outbox` torna a troca ainda mais bem sustentada, mas essa linha decisiva nao
foi citada no resultado.

## Achados

### Achado 1 — `menor` — a evidencia do consumidor omite que a busca e ampla e exclui `outbox`

`resultado.md` cita a chamada `pareceresEm(path.resolve(root, ".."), id)`, mas
nao mostra a implementacao da busca. O comando `rg -n -C 6 "function
varrerPareceres|listMarkdownFiles\\(raiz|tipo_documento"
research/tarefas/T-102/bundle/arquivos/research/ferramentas/revisao-critica.js`
mostrou que ela percorre a raiz `research/` e exclui `outbox` na linha 39.

Portanto, a porta nao declara `research/revisoes/` como o unico diretorio
aceitavel; quem o canoniza para criacao e `revisao-critica.js:26,151-192`. Ao
mesmo tempo, a exclusao de `outbox` demonstra diretamente que o destino antigo
do papel nao seria consumido. A omissao reduz a precisao da frase sobre
"concordancia", mas nao altera o conserto proposto nem dispara o criterio de
morte.

**Menor conserto do achado:** acrescentar ao resultado as linhas 37-43 de
`revisao-critica.js` e escrever que a porta **consome o destino do criador e
exclui o destino antigo**, sem afirmar que sua varredura e exclusiva de
`research/revisoes/`.

## Explicação rival

**Rival mais barata:** a troca poderia ser apenas preferencia do criador, pois
a porta aceitaria parecer em qualquer ponto de `research/`. Ela sobrevive em
parte: a varredura realmente e mais ampla que `research/revisoes/`. Contudo,
nao derruba o conserto, porque a mesma varredura exclui explicitamente
`outbox`, enquanto o comando oficial de criacao escreve em
`research/revisoes/`. A proposta alinha o papel ao unico destino produzido pela
ferramenta e reconhecido pela porta entre os dois destinos em disputa.

**Rival de escopo:** talvez fosse necessario mudar tambem a outra ocorrencia de
`outbox` no papel. O `rg` a localizou na secao 12, onde ela nomeia o arquivo de
propostas do executor, artefato distinto. Essa rival caiu; ampliar o patch
tocaria semantica alheia ao defeito.

## O que não caiu

- O criador tem destino literal e unico em `research/revisoes/` e escreve o
  parecer nesse caminho.
- A porta de transicao chama a mesma funcao de busca e encontra o artefato
  produzido pelo criador.
- A busca exclui `outbox`, de modo que manter a instrucao atual deixa o critico
  apontado para um destino que a porta deliberadamente ignora.
- O patch proposto muda uma unica linha e preserva todas as secoes obrigatorias
  do parecer.
- A segunda mencao a `outbox` no papel refere-se a `propostas.md`, nao ao
  parecer; deixa-la intacta e parte da minimalidade.
- O criterio de morte nao disparou: nao apareceu incompatibilidade entre
  produtor e consumidor nem necessidade de mudanca maior.
- A entrega permanece corretamente em R1 e nao afirma enactment do patch.

## Menor conserto

Nao ha conserto bloqueante. Para eliminar o achado menor, basta qualificar em
`resultado.md` a superficie de busca da porta e citar a exclusao de `outbox`.
A substituicao proposta em `proposta-patch.md` ja e a menor mudanca normativa
sustentada pela evidencia.

## Oportunidades

Nenhuma. A ressalva e uma precisao documental interna a esta entrega e nao
exige pesquisa nova, ferramenta nova nem ampliacao do patch.
