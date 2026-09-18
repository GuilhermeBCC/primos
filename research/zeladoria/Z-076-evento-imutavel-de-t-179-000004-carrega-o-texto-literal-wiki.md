---
id: Z-076
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: validar.js
origem: T-179 (montagem por agente-1)
ator_fechamento: agente-3
op: OP-755
criado_em: 2026-09-17
atualizado_em: 2026-09-17
---

# Z-076 — evento imutavel de T-179 (000004) carrega o texto literal `[[wikilink]]` em prosa e falha para sempre em validar.js, sem canal de correcao para evento ja escrito

## O que esta errado

`research/tarefas/T-179/eventos/000004-tarefa-transicao.md:18` (campo `motivo`) contem o texto
literal `[[wikilink]]` dentro de prosa (citando a sintaxe de wikilink como exemplo, nao como
link real). `validar.js:531-535` casa qualquer `[[...]]` no corpo e falha se o alvo nao existir
no disco — `wikilink` nao e caminho de arquivo, entao `node research/ferramentas/validar.js`
agora reporta `Wikilink nao resolvido '[[wikilink]]'` sobre este evento, permanentemente:
eventos sao isentos de `.log.md` por serem eles mesmos o registro historico
(`research/governanca/protocolos/historico-de-arquivo.md` §1), e uma entrada de evento ja
escrita nao se reescreve (o `hash` gravado no proprio arquivo cobre o `motivo`; editar o texto
invalidaria esse hash sem religar a cadeia). Medido rodando `npm run research:preflight` depois
da montagem de T-179 em 2026-09-17.

## O menor conserto

Nao ha ato de arquivo que resolva sem reescrever um evento imutavel, e reescrever quebraria o
hash gravado no proprio evento — por isso nao tento aqui. Duas rotas possiveis, e nenhuma cabe
num unico ato de zeladoria: (a) `validar.js` passa a isentar `research/tarefas/*/eventos/**` da
varredura de wikilink, ja que evento e prosa historica congelada e nunca teve por que carregar
link navegavel; (b) o projeto aceita este falso-positivo como erro conhecido e permanente,
citavel por quem ler a saida do validador dali em diante. Como as duas exigem decisao de norma
(mudar o escopo de `validar.js` ou registrar excecao permanente), promovo para oportunidade de
`defeito` em vez de resolver aqui.
