---
id: OP-362
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-071
papel_alvo: diretor
criado_em: 2026-08-24
medido_em:
  - research/ferramentas/tarefas.js@35a338624c98
  - research/tarefas/T-071/bundle/arquivos/research/testes/operacao.test.js@979773868482
  - research/tarefas/T-071/bundle/instrucoes.md@6c84ba5a92b7
  - research/tarefas/T-071/outbox/resultado.md@0280c72ddc32
atualizado_em: 2026-08-25
---

# OP-362 — briefing do executor manda fechar por --por-criterio-de-morte, mas falhou so e alcancavel de em_revisao

## Oportunidade

O ramo 2 de `bundle/instrucoes.md` prescreve ao executor fechar a tarefa por
`--por-criterio-de-morte`, e nenhum executor pode obedecer: `falhou` so e alcancavel de
`em_revisao`, estado do `revisor-critico`, e de `executando` so saem `resultado_entregue` e
`bloqueada`.

## Por que vale

Medido em T-071 nesta rodada: o criterio de morte disparou (57 passando / 0 falhando contra
os 54/3 pre-registrados) e o executor `agente-3` ficou com tres saidas, todas erradas —
obedecer o briefing e bater em `INVALID_TRANSITION`; ir para `bloqueada --oportunidade` e
chamar de defeito uma hipotese refutada, que e exatamente o ruido que a Porta 2 de
`tarefas.js:704` foi escrita para impedir; ou entregar em `resultado_entregue` como se a
tarefa tivesse produzido a coisa que pedia, e torcer para o critico ler o `resultado.md`
inteiro e traduzir. Ele escolheu a terceira e escreveu a traducao a mao em §7 do resultado —
conserto de quem executa, nao mecanismo.

O que se perde ao nao fazer: o proximo executor que morrer pelo proprio criterio gasta a
rodada descobrindo a mesma parede, e o risco real e escolher a segunda saida, poluindo a fila
com um "defeito" que e resultado cientifico legitimo.

**Segunda medicao, do mesmo eixo, feita ao fechar T-071 (agente-2, revisor-critico).** Mesmo
quem **pode** praticar o ato tropeca na forma dele: `DESPERTAR.md` §5 e a mensagem de erro da
propria Porta 2 escrevem a bandeira nua — `--por-criterio-de-morte` —, mas `parseFlags`
(`research/ferramentas/tarefas.js:759`) le `argv` **aos pares** e exige valor para toda flag,
entao a forma documentada devolve `[INVALID_ARGUMENT] Flags invalidas.` e a que funciona e
`--por-criterio-de-morte true`. Custou uma ida e volta na transicao. E a mesma peca: a norma
descreve um ato que a maquina nao aceita como descrito — ali a aresta, aqui a sintaxe.

Parentesco: **mesma classe de `OP-354`** (`revisor-integrador` prescreve `bloquear` defeito
formal externo a outbox, e `em_conformidade -> bloqueada` e recusada) — norma prescrevendo
transicao que a maquina nao tem, ali no papel do integrador e aqui no briefing do executor.
Se o diretor concluir que sao a mesma peca, vale fundir; se nao, vale ao menos que uma cite a
outra, porque a busca por uma tem de achar a outra.

## Custo estimado

Pequeno se a decisao for so de texto (reescrever o ramo 2 do briefing para mandar o executor
entregar em `resultado_entregue` declarando a morte, e mandar o critico levantar a bandeira).
Medio se a decisao for de maquina (abrir uma aresta `executando -> falhou` sob
`--por-criterio-de-morte`), porque toca `NEXT` em `tarefas.js` e as guardas de separacao que
`operacao.test.js` cobre. A escolha entre as duas e do diretor e nao desta oportunidade.

## Critério de morte

Ler `research/ferramentas/tarefas.js` e montar a cadeia `NEXT`: se de `executando` sair
`falhou`, ou se `falhou` for alcancavel de qualquer estado em que o executor esteja, a
divergencia nao existe e esta oportunidade morre como formulada. Segunda clausula: se o ramo
2 de `bundle/instrucoes.md` nao prescrever `--por-criterio-de-morte` ao executor, nao ha
norma divergindo do codigo e o achado e outro.

## Busca de duplicata

Buscado `OP-354` em `research/`: existe, aberta, `classe_defeito: divergencia-nao-comparada`,
`papel_alvo: diretor` — mesma classe, papel diferente (integrador, nao executor). Nao e
duplicata, e parente declarado; a fusao e decisao do diretor.

## Decisão

**Encerrada em 2026-08-25; tratada junto da família de `OP-354`.** A aresta não foi aberta
ao executor: resultado negativo continua sujeito a revisão. Todo briefing novo agora diz
explicitamente que, ao disparar o critério de morte, o executor entrega o resultado em
`resultado_entregue` e o revisor-crítico pratica `falhou --por-criterio-de-morte`.

A segunda divergência também foi removida: o parser da CLI aceita bandeiras booleanas sem o
valor artificial `true`, preservando flags que recebem valor. A regressão confere a forma
documentada e a regra incorporada ao gerador de briefing. Bundles históricos permanecem
congelados.
