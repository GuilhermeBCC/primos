---
id: OP-671
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: Z-065, triado por zelador agente-1 em 2026-09-07
papel_alvo: diretor
criado_em: 2026-09-07
atualizado_em: 2026-09-07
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

## Decisao

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
