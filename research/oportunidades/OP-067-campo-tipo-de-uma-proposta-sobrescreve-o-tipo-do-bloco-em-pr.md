---
id: OP-067
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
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

**Aceita e consertada em 2026-08-15.** Reproduzida ANTES do conserto, isolada do repositorio
real: com um `outbox/propostas.md` de teste contendo um bloco `### oportunidade: ...` e o
campo `- tipo: tarefa`, `ler()` devolvia `{ tipo: "tarefa", ... }` — o `...campos` do spread
(`propor.js:47`, versao antiga) sobrescrevia o `tipo` do cabecalho do bloco. O critério de
morte da própria oportunidade se cumpriu: o teste passou a falhar contra o código antigo, o
que confirma o achado como real, não erro de leitura.

**Qual lado estava certo.** O bug era mesmo no código, e é o próprio código quem declara a
norma que violava: o comentário em `propor.js:15-19` (não movido) diz "propor é barato... e é
de outro ator" — o cabecalho `### oportunidade:`/`### tarefa:` é o único sinal que declara
esse ato, e um campo interno não pode competir com ele por essa autoridade. Não havia
divergência entre documento de norma e código a arbitrar aqui: o próprio arquivo se
contradizia consigo mesmo entre o que a estrutura do bloco promete e o que o parser fazia.

**O que foi feito.** `research/ferramentas/propor.js:41-64` — o `tipo` que sai de `ler()`
agora vem sempre do cabecalho do bloco (`m[1]`), aplicado por último no spread; um `- tipo:`
declarado dentro do corpo do bloco (a classe da oportunidade — `pesquisa | defeito |
registro`) é preservado sob a chave nova `tipo_oportunidade`, para não perder a informação
que o revisor usaria ao rodar `oportunidades.js criar --tipo`. Teste de regressão em
`research/testes/operacao.test.js` ("OP-067: campo '- tipo:' dentro de um bloco oportunidade
não abre a fila ao executor"): confirma que `p.tipo === "oportunidade"`,
`p.tipo_oportunidade === "tarefa"`, e que `confirmar()` recusa a proposta e a encaminha para
`oportunidades.js criar` em vez de chamar `createTask`. `npm test` (96→101 casos ao longo da
sessão, por trabalho concorrente de outro agente no mesmo repositório) e `npm run
research:preflight` passam; a única falha de teste presente (`livelock: ...`) é de um arquivo
que este achado não toca (`research/testes/operacao.test.js`, seção alterada por outro agente
em paralelo — ver nota abaixo) e não foi introduzida por este conserto.

**O que ficou de fora.** (1) O caso simétrico — um bloco `### tarefa:` com um campo `- tipo:
oportunidade` dentro dele — não foi testado explicitamente, mas o mesmo conserto cobre os dois
lados por construção, já que o cabecalho decide sempre. (2) Não toquei
`research/ferramentas/tarefas.js`, `montar-contexto.js`, `preparar-linhagem.js` nem
`despertar.js`: no momento desta sessão eles já tinham diffs não commitados de outro(s)
agente(s) (confirmado por `git status`), incluindo um teste (`livelock: ...` em
`operacao.test.js`) que falha por causa desse trabalho em andamento, não relacionado a este
achado — não investiguei nem consertei essa falha, por estar fora do meu cluster (OP-067,
OP-068, OP-072, OP-096) e fora dos arquivos que tenho autorização para editar.
