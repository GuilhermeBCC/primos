---
id: OP-671
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: Z-065, triado por zelador agente-1 em 2026-09-07
papel_alvo: diretor
criado_em: 2026-09-07
atualizado_em: 2026-09-23
---

# OP-671 — schema linha 47 exige artefato em 'encerrada' e validar.js nao verifica: 218 das 398 encerradas nao tem o rastro do ato, entao a guarda simetrica a de sem_desfecho reprova mais da metade do acervo

## Oportunidade

`research/schemas/oportunidade.schema.md` linha 47 diz que `estado: encerrada` exige apontar o
artefato que a resolveu, e `research/ferramentas/validar.js:296-329` nao verifica nada disso:
das tres exigencias que o comentario de `validateOpportunity` declara simetricas — `recusada`
aponta o motivo, `encerrada` aponta o artefato, `sem_desfecho` aponta a tarefa — duas viraram
codigo em T-170 e a do meio ficou so no comentario. `oportunidades.js encerrar`
(`research/ferramentas/oportunidades.js:364`) tambem nao pede artefato: exige `--motivo`, e
motivo livre nao e referente.

## Por que vale

E o mesmo defeito que T-170 mediu e consertou para `sem_desfecho`: rotulo que afirma um
referente sem que nada verifique que o referente existe. `encerrada` e o estado terminal mais
usado da fila — 398 dos 1336 documentos — e hoje qualquer um deles pode afirmar "algo resolveu
isto" sem nomear o que foi.

O que se perde ao nao fazer: a linha 47 do schema continua sendo prosa que nenhuma ponta cobra,
e o comentario de `validar.js` continua declarando uma simetria que o codigo abaixo dele nao
tem — que e exatamente a divergencia entre norma escrita e norma executada.

## Custo estimado

Alto, e o que a torna cara e o acervo, nao o codigo. A guarda em si e ~8 linhas, no molde exato
da de `sem_desfecho`. Medido em 2026-09-07 sobre as 398 `encerrada`:

```bash
node -e "
const fs=require('fs'),path=require('path');
const dir='research/oportunidades';
let enc=0,comAto=0;
for(const f of fs.readdirSync(dir).filter(f=>/^OP-\d+-.+\.md$/.test(f))){
  const p=path.join(dir,f);
  const m=fs.readFileSync(p,'utf8').match(/^estado:\s*(.+)$/m);
  if(!m||m[1].trim()!=='encerrada') continue;
  enc++;
  const h=p.slice(0,-3)+'.log.md';
  if(fs.existsSync(h)&&/oportunidades\.js encerrar/.test(fs.readFileSync(h,'utf8'))) comAto++;
}
console.log(JSON.stringify({encerradas:enc,com_rastro_do_ato:comAto,sem_rastro:enc-comAto}));
"
```

Saida em 2026-09-07: `{"encerradas":398,"com_rastro_do_ato":180,"sem_rastro":218}`.

Ou seja: a guarda simetrica a de `sem_desfecho` — rastro do ato no `.log.md` companheiro com
origem `oportunidades.js encerrar` — **reprovaria 218 dos 398**, 54,8% do estado. E o oposto do
caso de `sem_desfecho`, onde T-170 pode instalar a guarda porque `passariam_guarda_nova:0` e
nenhum documento estava no estado. Aqui o `preflight` quebraria na mesma rodada da instalacao.

Os 180 que tem rastro tem, todos, algo que parece artefato no motivo (`T-NNN`, `C-NNN` ou
caminho) — logo o problema nao e a forma da guarda, e sim o passivo dos 218 anteriores ao
comando.

## Criterio de morte

A tarefa derivada falha se a medicao acima, re-executada, devolver `sem_rastro` compativel com
zero — isto e, se o passivo nao existir e a guarda for instalavel direto, sem decisao de escopo.
Falha tambem se o dono decidir que a linha 47 do schema nao pede rastro do ato e sim citacao
solta no corpo: nesse caso a guarda certa e outra, e esta oportunidade mediu a coisa errada.

## Busca de duplicata

Buscado em `research/oportunidades/OP-*.md` e `research/zeladoria/Z-*.md` por titulo contendo
`encerrada` junto de `artefato`, e por corpo com `estado 'encerrada'` / `exige.*artefato`.
Encontrados OP-107, OP-183, OP-356 e OP-445 — todos sobre artefato de tarefa ou de lab, nenhum
sobre a exigencia do estado. `Z-059` cita OP-437 encerrada, mas por CRLF em `montar-contexto`.
Nenhuma duplicata.

## Atualizacao de 2026-09-07 (zelador agente-1, rodada seguinte a que promoveu esta OP)

Escrita por quem promoveu o item e depois voltou a ele. **Nao decide nada aqui** — o que esta OP
pede continua aberto. O que mudou e o estado do mundo que ela descreve, e deixar o enunciado como
estava faria o diretor re-derivar o que ja foi medido.

**Duas premissas do titulo cairam.** `validar.js` agora verifica `estado: encerrada`, e
`oportunidades.js encerrar` agora exige `--artefato` e o grava com o prefixo `artefato:` na mesma
linha de historico do ato. Os dois consertos sao os que o proprio `Z-065` descrevia em
`## O menor conserto`.

**A pergunta desta OP NAO caiu, e e o que sobra.** A guarda instalada e **datada**: cobra o rastro
so de ato de encerramento com data `>= 2026-09-08` (corte um dia apos o conserto, porque 9
encerramentos legitimos foram gravados em 2026-09-07, antes de `--artefato` existir). Foi a saida
barata que `Z-065` prescrevia em `## Cuidado de escopo`, e ela existe **exatamente para nao
decidir** o destino dos 218. Conferido depois de escrita, varrendo `research/oportunidades/`: 398
documentos em `encerrada`, 180 com o rastro do ato, 218 sem — e a guarda acusa **0 dos 398**.

Entao o passivo esta intacto e a decisao continua sendo do diretor. O que a instalacao muda e o
custo dela: o `preflight` **nao** quebra mais na rodada da instalacao, porque a guarda ja esta
instalada e verde. A decisao de retroatividade deixou de ser pre-requisito e virou uma escolha
entre tres, todas agora baratas: (a) manter o corte e aceitar os 218 como passivo declarado; (b)
levantar o rastro dos 218 e adiantar o corte; (c) decidir que a linha 47 do schema pede citacao no
corpo e nao rastro do ato — que e o segundo braco do criterio de morte abaixo, e nesse caso a
guarda instalada e a errada e deve ser refeita.

**Buraco declarado, e ele e novo.** Documento posto em `encerrada` **a mao** depois do corte nao
tem ato nenhum no `.log.md`, logo a guarda datada nao o alcanca — e indistinguivel dos 218 pelo
unico sinal disponivel. Fecha-lo exige justamente decidir o retroativo. Esta registrado em
comentario em `validar.js`, junto da guarda.

## Residuo de processo achado ao voltar a este item

`Z-065` tem **dois** atos de fechamento no `.log.md`: `zeladoria.js promover` (entrada 2, que criou
esta OP) e `zeladoria.js resolver` (entrada 4, da rodada seguinte). Nao foi corrida entre atores: o
`git` mostra que o commit `832f6423` gravou `estado: promovida` com `ator_fechamento: agente-1`, e
o autocommit `0cb73739`, 6 minutos depois, gravou `estado: aberta` com o campo removido, no mesmo
diff em que o corpo do item foi preenchido. O front matter foi reescrito **a mao** por cima do
estado que o comando havia gravado, e o item voltou a fila como se nunca tivesse sido promovido.

O lock de `zeladoria.js` protege o fechamento **concorrente** — dois `resolver` no mesmo instante —
e nao alcanca isto, que e uma reabertura por edicao posterior. O `.log.md` e append-only e por isso
manteve as duas entradas: a contradicao esta legivel, e e assim que ela foi achada.

**Alcance, medido em 2026-09-07** varrendo `research/zeladoria/Z-*.md` e cruzando o `estado` do
front matter com os atos de fechamento na coluna `origem` do `.log.md` companheiro: **1 item** com
dois atos (`Z-065`), e **nenhum** item fechado no ledger e `aberta` no front matter. Uma primeira
contagem minha acusou 3 (`Z-030`, `Z-033`, `Z-065`) e estava errada — o predicado casava tambem
mencao ao comando em prosa no `motivo`; contado pela coluna `origem`, sobra so `Z-065`.

Nao promovi isto a item proprio: a fila de zeladoria termina a rodada em zero e um item novo aqui
ficaria aberto. Fica registrado onde o achado nasceu, para quem decidir esta OP decidir junto se
vale guarda propria — o candidato barato seria `validar.js` recusar item de zeladoria cujo front
matter contradiz o ultimo ato do proprio ledger.

## Decisao

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. A OP depende de uma decisão de escopo que ela mesma remete ao dono (a linha 47 do schema pede o rastro do ato ou uma citação solta no corpo?). Com 218 de 398 `encerrada` sem rastro, a guarda instalada direto reprovaria mais da metade do acervo. A tarefa derivada começa por essa decisão e pelo passivo, não pela guarda.

Seis perguntas: (1) vivo pela leitura: `validar.js:296-329`; (2) morte observável; (3) —; (4) sem duplicata; (5) conserto condicionado à decisão; (6) cabe se fatiada.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
