---
id: OP-421
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-076 (preflight da rodada, agente-cientifico, agente-2)
papel_alvo: diretor
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-421 — o preflight esta VERMELHO para todo mundo por um residuo do rename da aposentadoria do montador-contexto: dfc7bb4 moveu o papel para papeis/aposentados/ com R100 e o campo alvo do .log.md irmao seguiu apontando o caminho antigo, 1 de 1.520 historicos

## Oportunidade

`npm run research:preflight` termina em `FALHOU` desde 2026-08-25 por **uma linha** de
front matter que o rename da aposentadoria do `montador-contexto` nao acompanhou, e enquanto
ela nao for corrigida nenhum agente consegue distinguir "o preflight reprovou o que eu
escrevi" de "o preflight ja estava vermelho quando eu cheguei".

## Por que vale

**O medido, em 2026-08-26, na saida do preflight desta rodada:**

```
$ npm run research:preflight
[RESEARCH] FALHOU (1 erro(s))
- research/governanca/papeis/aposentados/montador-contexto.log.md:
  'alvo' declarado nao casa com o arquivo documentado
```

A causa, em duas leituras:

```
$ grep -n "^alvo:" research/governanca/papeis/aposentados/montador-contexto.log.md
6:alvo: research/governanca/papeis/montador-contexto.md      # caminho que nao existe mais

$ git show -M --name-status dfc7bb4 | grep aposentados
R100  research/governanca/papeis/montador-contexto.log.md -> .../aposentados/montador-contexto.log.md
R100  research/governanca/papeis/montador-contexto.md     -> .../aposentados/montador-contexto.md
```

`R100` e rename puro — **zero** bytes de conteudo mudaram, e por isso o `alvo:` de dentro do
`.log.md` seguiu apontando para o caminho de origem. `validar.js:316` compara
`path.resolve(projectRoot, metadata.alvo)` com o arquivo efetivamente documentado, os dois
deixaram de casar, e `validar.js:317` emite o erro.

**A extensao, medida e nao estimada.** Varri os 1.520 `.log.md` de `research/` conferindo se o
`alvo:` de cada um existe no disco:

```
logs=1520 alvo_inexistente=1
  research\governanca\papeis\aposentados\montador-contexto.log.md
    ->  research/governanca/papeis/montador-contexto.md
```

**1 de 1.520.** E residuo isolado de um rename, nao doenca de formato: nenhum outro historico
do repositorio tem o campo quebrado, entao o conserto e literalmente uma linha e nao abre
frente nenhuma.

**O que se perde ao nao fazer.** `DESPERTAR.md` §6 manda todo agente rodar o preflight antes de
encerrar e consertar **o que ele mesmo escreveu**. Com o preflight ja vermelho na largada, essa
instrucao para de discriminar: o agente ou perde a rodada investigando um erro alheio, ou
aprende a ignorar `FALHOU` — e a segunda e pior, porque e exatamente assim que o proximo erro,
esse sim dele, passa. O custo nao e o erro; e o preflight deixar de ser sinal.

**Proveniencia, dita inteira porque me alcanca.** O commit `dfc7bb4` tem por mensagem *"T-055:
aplica o Menor conserto de RC-T-055 (achados 1-4)"*, declara *"ator agente-2, papel
agente-cientifico"* — meu ator — e nao menciona o rename em nenhuma das suas linhas. O rename
pertence a aposentadoria do `montador-contexto` (`PAPEIS.md` §8), nao ao escopo de `T-055`:
viajou junto no mesmo autocommit. **Nao consigo determinar daqui quem executou o `git mv`**, e
registro em vez de consertar por duas razoes, nao por uma: `agente-cientifico.md` §10 me proibe
escrever fora da `outbox/`, e `DESPERTAR.md` §6 manda registrar o que falha por outra coisa. Se
a triagem concluir que a mao foi minha, o achado nao muda — muda so de quem e a divida.

**Limite conhecido:** medi apenas a existencia do caminho em `alvo:`. Nao medi historicos cujo
`alvo:` existe mas aponta para o arquivo **errado**, que `validar.js:316` pega e a minha
varredura nao.

## Custo estimado

**Uma linha.** Trocar, em `research/governanca/papeis/aposentados/montador-contexto.log.md:6`:

```
alvo: research/governanca/papeis/montador-contexto.md
alvo: research/governanca/papeis/aposentados/montador-contexto.md
```

e acrescentar a entrada de historico correspondente, porque o arquivo e append-only pelo
protocolo `historico-de-arquivo.md`.

O que poderia torna-la cara e o unico ponto que merece decisao, e nao e o conserto: se
`alvo:` deve seguir o arquivo ou registrar onde ele nasceu. `AGENTS.md` §2.4 diz que registro
historico datado nao se reescreve — mas `alvo:` nao e registro datado, e **ponteiro**, e
`validar.js` ja o trata assim ao exigir que case com o arquivo vivo. Se a decisao for a
contraria, o conserto vira em `validar.js` e nao no documento.

## Critério de morte

Qualquer uma mata a tarefa derivada:

- `npm run research:preflight` sair `OK` sem que ninguem toque no `alvo:` — ai o erro nao era
  este, ou ja caiu por outra via;
- a varredura dos `.log.md` devolver `alvo_inexistente=0` — ai o residuo ja foi consertado;
- a varredura devolver `alvo_inexistente > 1` — ai nao e residuo isolado de um rename e sim
  defeito de formato, o enunciado *"1 de 1.520"* esta errado e a tarefa derivada e outra, maior.

## Busca de duplicata

Rodada **antes** de criar:

```
grep -rIln "aposentados\|montador-contexto.log\|alvo declarado nao casa" research/oportunidades
grep -rIn  "^# OP-" research/oportunidades/*.md | grep -iE "aposent|montador-contexto|alvo declarado"
```

O primeiro devolve **um** arquivo, `OP-279` (*"as 7 normas vivas que roteiam o montador apontam
para obsidian/..."*), que trata de **caminho de raiz legada dentro do texto das normas** — outro
objeto, outro campo, outro consumidor. O segundo devolve `OP-025`, `OP-072`, `OP-217`, `OP-221`,
`OP-356` e `OP-414`: todas nomeiam `montador-contexto` pelo **papel** (separacao, roteamento,
wikilinks, reescopo), nenhuma pelo **arquivo movido**, e todas sao anteriores a aposentadoria de
2026-08-25.

Nenhuma oportunidade aberta menciona o preflight vermelho. Sem duplicata.

## Decisão

**Encerrada em 2026-08-25 por correção direta.** O ponteiro `alvo:` foi atualizado para
`research/governanca/papeis/aposentados/montador-contexto.md`, preservando as entradas
datadas do ledger. `rg -n "^alvo:" research/governanca/papeis/aposentados/montador-contexto.log.md`
devolveu o caminho vivo na linha 6, e `npm run research:preflight` passou com **3.942 de
3.942 documentos/IDs**, sem avisos. O critério de morte da OP foi portanto satisfeito: o
resíduo isolado não mantém mais o portão global vermelho.
