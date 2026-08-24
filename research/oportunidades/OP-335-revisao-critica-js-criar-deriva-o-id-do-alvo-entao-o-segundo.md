---
id: OP-335
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: T-052 rodada 2, medido por agente-3 em 2026-08-21
papel_alvo: revisor-critico
criado_em: 2026-08-21
atualizado_em: 2026-08-24
---

# OP-335 — revisao-critica.js criar deriva o id do alvo, entao o segundo parecer da mesma tarefa nasce com id duplicado e derruba o preflight

## Oportunidade

`node research/ferramentas/revisao-critica.js criar --alvo T-052 ...` grava
`id: RC-T-052` no frontmatter, derivado do alvo e nao do documento. Quando a mesma tarefa
recebe um **segundo** parecer — o caso normal depois de uma devolucao ou de um reescope —
o novo arquivo nasce com o mesmo `id` do anterior e `validar.js` falha:

```
[RESEARCH] FALHOU (1 erro(s))
- research/revisoes/RC-T-052-o-texto-proposto-...md: id duplicado com
  research/revisoes/RC-T-052-a-perna-que-derruba-...md
```

## Por que vale

O caso nao e raro: e exatamente o ciclo que `T-052` percorreu — parecer bloqueante na
rodada 1, reescope do dono, nova entrega, novo parecer. Ate 21/ago nenhuma tarefa tinha
recebido dois pareceres (`grep '^id:' research/revisoes/*.md` mostrava um unico `id`
repetido, o meu), entao o defeito so aparece agora, e vai aparecer em toda tarefa que
rodar duas voltas.

O custo imediato e que o preflight quebra **depois** de o parecer estar escrito e de a
transicao ja poder ter acontecido — e quem tropeca nele e o proximo ator, que le "FALHOU"
sem saber que a causa e a ferramenta e nao o conteudo. Consertei a mao renomeando para
`RC-T-052-r2` e registrando o motivo no historico, o que resolve o sintoma e nao a causa.

## Custo estimado

Barato: sufixar o `id` quando ja existir parecer para o mesmo alvo (`-r2`, `-r3`) ou
deriva-lo do nome do arquivo, que ja e unico por construcao. Uma funcao em
`research/ferramentas/revisao-critica.js`.

## Criterio de morte

Morre se `revisao-critica.js criar --alvo <T-NNN>` rodado duas vezes sobre o mesmo alvo
produzir dois documentos com `id` distintos e o preflight passar sem edicao manual.
Medido em 21/ago: produz `id` identico e o preflight falha.

## Busca de duplicata

`grep -rl "id duplicado" research/oportunidades/` nao devolve nada sobre
`revisao-critica.js`. `OP-100` mede outra coisa no mesmo eixo — parecer de rodada anterior
que segue aberto depois de a causa ser consertada — e as duas se encontram na mesma
situacao (tarefa em segunda volta) sem se cobrirem.

## Decisão

**Recusada em 2026-08-24 pelo planejador, por duplicata de `OP-245`.** Os dois documentos
medem que `revisao-critica.js criar` deriva `id: RC-<alvo>` e, no segundo parecer do mesmo
alvo, grava ID duplicado e derruba o preflight. `OP-245` e anterior e ainda inclui a ausencia
de modo de conferencia.
