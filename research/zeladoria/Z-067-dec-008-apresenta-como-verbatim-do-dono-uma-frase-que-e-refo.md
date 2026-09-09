---
id: Z-067
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: research/governanca/DEC-008-piloto-de-frente-cientifica.md
origem: achado de passagem do arquiteto ao consertar DEC-009 apos parecer adversarial, 2026-09-08; DEC-009 nao conserta DEC-008 por ordem expressa
ator_fechamento: agente-3
op: OP-682
criado_em: 2026-09-08
atualizado_em: 2026-09-08
---

# Z-067 — DEC-008 apresenta como verbatim do dono uma frase que e reformulacao do assistente: o bloco citado nasceu num Write do assistente as 13:28:16.761Z, e o verbatim real e de 13:24:28.503Z

## O que esta errado

`research/governanca/DEC-008-piloto-de-frente-cientifica.md:20` traz, em bloco de citacao logo
apos *"O dono decidiu, em 2026-09-08"*, a frase **"Adotar o piloto delimitado da proposta, e
escrever a decisao nas normas."**, e a linha seguinte declara *"Esta e a fonte da decisao, e e a
unica"*. O bloco esta no formato reservado ao verbatim do dono, mas **o dono nao escreveu essa
frase**: ela aparece pela primeira vez, no transcript da sessao que escreveu `DEC-008`, dentro de
um `tool_use:Write` **do assistente**, as `2026-09-08T13:28:16.761Z`. O que o dono escreveu, as
`2026-09-08T13:24:28.503Z`, foi *"escreva a decisão do piloto nas normas"*.

Medido por mim em 2026-09-08 sobre o transcript da sessao de `DEC-008`
(`~/.claude/projects/C--Users-guilh-projects-javascript-primos/c262a384-2ab0-4673-9556-b6a368101409.jsonl`),
com o arquivo `T` nessa variavel:

```sh
# 1 — toda ocorrencia da frase citada, com hora e quem a escreveu: um unico autor, o assistente
node -e "require('fs').readFileSync(process.env.T,'utf8').split('\n').filter(l=>l.includes('Adotar o piloto delimitado')).map(JSON.parse).forEach(o=>console.log(o.timestamp,o.message.role,JSON.stringify((o.message.content||[]).map(c=>c.type+(c.name?':'+c.name:'')))))"
# -> 2026-09-08T13:28:16.761Z assistant ["tool_use:Write"]  (as duas linhas seguintes sao tool_result)

# 2 — a entrada do dono que a frase reformula
node -e "require('fs').readFileSync(process.env.T,'utf8').split('\n').filter(Boolean).map(JSON.parse).filter(o=>o.message&&o.message.role==='user'&&!o.isMeta&&typeof o.message.content==='string'&&o.message.content.includes('escreva a decis')).forEach(o=>console.log(o.timestamp,JSON.stringify(o.message.content)))"
# -> 2026-09-08T13:24:28.503Z "escreva a decisão do piloto nas normas"
```

A reformulacao nao e falsa quanto ao conteudo — o dono mandou escrever a decisao do piloto nas
normas, e a proposta adotada e a que estava na mesa. O defeito e de **forma da fonte**: uma
decisao de governanca que se declara ancorada num verbatim exibe como verbatim um texto que o
fluxo produziu. E o modo de falha que `AGENTS.md` §2.5 nomeia — o sistema declarar verdadeiro
aquilo que ele proprio produziu — aplicado a citacao, e nao a promocao.

## O menor conserto

Trocar o bloco de citacao da linha 20 pelo verbatim de `13:24:28.503Z`:

> escreva a decisão do piloto nas normas

e mover *"adotar o piloto delimitado da proposta"* para a **prosa** logo abaixo, como leitura do
fluxo sobre qual proposta estava na mesa (a `proposta-final.md` ja citada nas linhas 12-18), nao
como palavra do dono. Nenhum item decidido por `DEC-008` muda: os parametros do piloto seguem
marcados `[juizo]` do dono e a §8 dela segue intacta.

Registrar a troca no `.log.md` de `DEC-008` como `correcao`, com o motivo real e os dois comandos
acima.

**Cuidado com o contexto, e por isso este item pode precisar de `promover`:** `DEC-008` e de outra
sessao, foi decidida hoje, e tem `T-174` e `T-175` em voo apontando para ela. Quem pegar confere
se ha tarefa lendo a linha 20 antes de trocar. Se o julgamento de escopo nao couber num ato, a
porta e `promover`, nao `resolver`.

**Achado por quem nao pode conserta-lo:** este item nasceu na rodada em que o `arquiteto`
consertava `DEC-009` sob ordem que dizia, com todas as letras, *"nao conserte `DEC-008`"*.
Registrar e o unico ato disponivel a quem achou.
