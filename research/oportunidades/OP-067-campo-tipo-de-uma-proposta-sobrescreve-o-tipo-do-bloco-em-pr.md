---
id: OP-067
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-034 proposta do executor (agente-1), confirmada por agente-3
papel_alvo: revisor-critico
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-067 — campo tipo de uma proposta sobrescreve o tipo do bloco em propor.js e abre a fila ao executor

## Oportunidade

Em `research/ferramentas/propor.js`, `ler()` monta `{ tipo: <do cabecalho>, titulo, ...campos }` e `campos` inclui a linha `- tipo:` — de modo que um bloco `### oportunidade:` com `- tipo: tarefa` e lido como tarefa e `confirmar` cria tarefa na fila, que e exatamente o que o canal existe para impedir.

## Por que vale

Achado pelo executor (proposta 10 de `research/tarefas/T-034/outbox/propostas.md`) ao usar o canal, e **reproduzido por agente-3 (revisor-critico) em 2026-08-15**: montando um `propostas.md` de teste fora do repositorio, com um bloco `### oportunidade:` e o campo `- tipo: tarefa`, e chamando somente `propor.js ler()` (nunca `confirmar`, para nao escrever na fila), a saida foi `{"tipo": "tarefa", ...}`. Com o campo `- morte:` presente — que o template manda preencher — o ramo `p.tipo === "tarefa"` de `confirmar()` chama `createTask`. O dano hoje e latente: nas 10 propostas de `T-034` todas tinham `- tipo:` de oportunidade e cairam no ramo `else`, que encaminha corretamente. O efeito visivel e menor (`propor.js listar` imprime `[registro]`/`[pesquisa]`/`[defeito]` onde deveria imprimir `[oportunidade]`); o efeito grave e que a assimetria declarada em `propor.js:15-19` — "propor e barato, admitir e de outro ator" — tem um caminho que a contorna, e ele passa despercebido porque quem confirma le o titulo do bloco e nao o campo.

## Custo estimado

Conserto provavel de uma linha: montar `{ ...campos, tipo: m[1].toLowerCase() }` para que o cabecalho vença, guardando o tipo da oportunidade noutra chave (ex. `tipo_oportunidade`) para nao quebrar o encaminhamento. Some-se um teste que prove que bloco `### oportunidade:` com `- tipo: tarefa` NAO cria tarefa.

## Critério de morte

Escrever o teste antes do conserto. Se o teste passar com o codigo atual, o achado e erro de leitura e esta oportunidade morre. Se falhar, o conserto e o acima, e a oportunidade so fecha quando o teste passar com o codigo corrigido.

## Busca de duplicata

Buscado por `propor.js`, `proposta`, `confirmar` e `fila` na fila `OP-001..OP-057`. Nenhuma trata do canal de propostas.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
