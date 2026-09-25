---
id: T-197.resultado
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-197
gerado_por: agente-cientifico
ator: agente-2
criado_em: 2026-09-25
atualizado_em: 2026-09-25
---

# T-197 — resultado: DEC-008 passa a citar o verbatim do dono (OP-682)

**Estado de execução: `passou`** (a medição de `Z-067` reproduziu; a troca foi feita; o diff
mostra só o trecho). `passou` é estado de execução, não promove nada. Rigor: R2 —
conferência por comando contra o transcript pinado por `sha256`; nenhuma prova formal está em
jogo.

## 0. Passo 0 — a medição de Z-067 reproduz

Os scripts estão no scratchpad do executor
(`<scratchpad>/agente-2-T-197/m1.js`, `m2.js`, `m3.js`, `c1.js`); `m1` e `m2` são os dois
comandos `node -e` de `Z-067`, sem alteração além de sair de `-e` para arquivo (a memória do
projeto registra que o bash colapsa barras dentro de `node -e`). O código de cada um está
reproduzido abaixo, para que a entrega não dependa do scratchpad.

Pino do transcript, conferido antes de ler (`sha256sum`, 2026-09-24T21:15:27Z em UTC por
`date -u`), igual ao pino gravado na montagem (`Exclusoes` do manifesto):

```
173c9c0b229cf2d7244be373d6e16728d51c25b48098dec252d33a40fdc5cb58  c262a384-2ab0-4673-9556-b6a368101409.jsonl
```

`m1.js` (comando 1 de Z-067) — toda linha que contém `Adotar o piloto delimitado`:

```js
require('fs').readFileSync(process.env.T,'utf8').split('\n').filter(l=>l.includes('Adotar o piloto delimitado')).map(JSON.parse).forEach(o=>console.log(o.timestamp,o.message.role,JSON.stringify((o.message.content||[]).map(c=>c.type+(c.name?':'+c.name:'')))))
```
```
2026-09-08T13:28:16.761Z assistant ["tool_use:Write"]
2026-09-08T13:28:17.155Z user ["tool_result"]
2026-09-08T13:36:22.082Z user ["tool_result"]
```

As duas linhas `user` são `tool_result` (retorno de ferramenta ao assistente), não fala do dono.

`m2.js` (comando 2 de Z-067) — entrada `role: user`, não-meta, de texto, com `escreva a decis`:

```js
require('fs').readFileSync(process.env.T,'utf8').split('\n').filter(Boolean).map(JSON.parse).filter(o=>o.message&&o.message.role==='user'&&!o.isMeta&&typeof o.message.content==='string'&&o.message.content.includes('escreva a decis')).forEach(o=>console.log(o.timestamp,JSON.stringify(o.message.content)))
```
```
2026-09-08T13:24:28.503Z "escreva a decisão do piloto nas normas"
```

`m3.js` — tentativa de refutar o critério 4 fora do instrumento de Z-067: o comando 1 é
sensível a caixa e o comando 2 só olha conteúdo `string`. Aqui o texto de toda entrada
`role: user` (string **ou** blocos `text`, com ou sem `isMeta`) é normalizado NFC e posto em
minúsculas antes da busca:

```js
const L=require('fs').readFileSync(process.env.T,'utf8').split('\n').filter(Boolean).map(JSON.parse);
const txt=o=>{const c=o.message&&o.message.content;if(typeof c==='string')return c;if(Array.isArray(c))return c.filter(b=>b.type==='text').map(b=>b.text).join('\n');return ''};
const users=L.filter(o=>o.message&&o.message.role==='user');
const norm=s=>s.normalize('NFC').toLowerCase();
const hit=users.filter(o=>norm(txt(o)).includes('adotar o piloto delimitado'));
console.log('entradas_total',L.length,'role_user',users.length,'role_user_texto_com_frase_citada',hit.length);
const ctrl=users.filter(o=>norm(txt(o)).includes('escreva a decis'));
console.log('controle_positivo role_user com "escreva a decis":',ctrl.length);
```
```
entradas_total 815 role_user 154 role_user_texto_com_frase_citada 0
controle_positivo role_user com "escreva a decis": 1
```

Leitura: zero entradas `role: user` com a frase citada, em 154, com o controle positivo
reencontrando a fala do dono (1). O critério de morte 4 **não** disparou; a tarefa segue para a
edição.

## 1. A troca

Arquivos editados fora da outbox, como a tarefa manda e como a montagem declarou:
`research/governanca/DEC-008-piloto-de-frente-cientifica.md` e o `.log.md` dele.

Diff contra a fotografia congelada no bundle
(`diff bundle/arquivos/.../DEC-008-piloto-de-frente-cientifica.md research/governanca/DEC-008-piloto-de-frente-cientifica.md`,
exit 1, saída integral):

```
20c20,27
< > **Adotar o piloto delimitado da proposta, e escrever a decisão nas normas.**
---
> > **escreva a decisão do piloto nas normas**
>
> Esta é a fala do dono no transcript da sessão que escreveu esta decisão, às
> `2026-09-08T13:24:28.503Z`. Até 2026-09-24 o bloco acima exibia *"Adotar o piloto delimitado da
> proposta, e escrever a decisão nas normas."*, que era paráfrase do assistente — aparece pela
> primeira vez num `tool_use:Write` dele, às `2026-09-08T13:28:16.761Z` —, e não fala do dono
> (`OP-682`, `T-197`). Que a proposta adotada é a `proposta-final.md` citada acima é leitura do
> fluxo sobre o que estava na mesa, não palavra do dono. Nenhum item decidido mudou com a troca.
```

Um único bloco de diff (`20c20,27`): a linha do bloco de citação foi trocada, e o parágrafo de
prosa novo entrou logo abaixo dela. Nenhuma outra linha mudou — o front matter
(`atualizado_em: 2026-09-08`), o parágrafo *"Esta é a fonte da decisão, e é a única"*, os
parâmetros do piloto e a §8 ficaram como estavam. `git diff --stat research/governanca/` →
`DEC-008...md | 9 ++++++++-`, `DEC-008...log.md | 1 +`.

Escolha declarada: mantive o negrito do bloco para não mexer na formatação além do texto, e
**não** atualizei `atualizado_em` do front matter, porque o critério 2 proíbe mudar qualquer
byte fora do trecho. Se o validador ou o integrador exigirem a data, é uma linha, e cabe a quem
julga dizer se ela conta como violação do critério 2.

## 2. Registro no histórico

`node research/ferramentas/historico.js registrar research/governanca/DEC-008-piloto-de-frente-cientifica.md --tipo correcao --papel agente-cientifico --origem "T-197 (OP-682, Z-067), ..." --motivo "..."`
→ `entrada 7 em research/governanca/DEC-008-piloto-de-frente-cientifica.log.md`. O diff do
`.log.md` contra a fotografia do bundle é só a linha 7 acrescentada (`24a25`); o motivo traz a
frase antiga, o horário e o autor dela, a contagem de `m3` e o verbatim com horário.

## 3. Critério de morte, um por um

| # | critério | medido | disparou? |
|---|---|---|---|
| 1 | o bloco de citação exibe texto que não é `role: user` no transcript | `c1.js` (abaixo): o único bloco de citação entre *"O dono decidiu"* e *"Esta é a fonte"* é igual, depois de tirar `>` e `**`, ao texto de 1 entrada `role: user` não-meta, a de `2026-09-08T13:24:28.503Z` | não |
| 2 | byte fora da citação e do parágrafo que a enquadra mudou | `diff` da §1: um único bloco, `20c20,27` | não |
| 3 | a troca não foi registrada no `.log.md` com motivo e medição | entrada 7, §2 | não |
| 4 | a medição de Z-067 não reproduz | §0: zero de 154, controle 1 | não |

`c1.js` e a saída dele:

```js
const fs=require('fs');
const dec=fs.readFileSync('research/governanca/DEC-008-piloto-de-frente-cientifica.md','utf8');
const ini=dec.indexOf('O dono decidiu'), fim=dec.indexOf('**Esta é a fonte da decisão');
const quotes=dec.slice(ini,fim).split('\n').filter(l=>l.startsWith('>')).map(l=>l.replace(/^>\s*/,'').replace(/\*\*/g,'').trim());
const L=fs.readFileSync(process.env.T,'utf8').split('\n').filter(Boolean).map(JSON.parse);
const txt=o=>{const c=o.message&&o.message.content;if(typeof c==='string')return c;if(Array.isArray(c))return c.filter(b=>b.type==='text').map(b=>b.text).join('\n');return ''};
const users=L.filter(o=>o.message&&o.message.role==='user'&&!o.isMeta);
for(const q of quotes){const h=users.filter(o=>txt(o).trim()===q);console.log(JSON.stringify(q),'-> role_user_igual:',h.length,h.map(o=>o.timestamp).join(','));}
console.log('blocos_de_citacao_no_trecho',quotes.length);
```
```
"escreva a decisão do piloto nas normas" -> role_user_igual: 1 2026-09-08T13:24:28.503Z
blocos_de_citacao_no_trecho 1
```

## 4. O que não medi, e o limite do que afirmo

- Olhei só o transcript `c262a384-...jsonl`, o que a tarefa nomeia. Se o dono tiver dito a frase
  antiga em **outra** sessão, este teste não vê isso. A afirmação é: *nesta sessão*, a frase não
  aparece como fala do dono, e o que o dono disse aqui foi o verbatim novo.
- Não interpretei o que o dono quis dizer. A frase de prosa sobre a `proposta-final.md` foi
  rotulada como leitura do fluxo; ela vem do próprio parágrafo de enquadramento de `DEC-008`
  (linhas 12–18), não de medição nova.
- Não mexi na linha 26 de `DEC-008` (*"governança protegida pelo item 1 da lista fechada"*),
  que `DEC-009` §4 tornou desatualizada segundo `OP-682`. Ela está fora do trecho que a tarefa
  autoriza, e `OP-681`/`OP-682` já a registram.
- Não conferi se há tarefa viva citando a linha 20 como palavra do dono. Na montagem vi que
  T-174 e T-175 estão `concluida` (lendo o `estado_operacional` do `tarefa.md` delas).
- Do transcript só estão aqui as duas falas que a tarefa permite e os carimbos de hora/papel.

## 5. Nota de execução

A rodada foi interrompida por limite de uso da API entre a edição e esta entrega. A claim lease
(`b5773ba9...`) expirou (`grep expira_em lease/lease.md` → `2026-09-25T01:15:15.546Z`, e `lease.js
renew` → `[LEASE_EXPIRED]`). Na retomada (`date -u` → `2026-09-25T01:41:52Z`) o estado continuava
`executando`, ainda com `agente-2` como dono, e sem eventos novos (`ls eventos/` → seis arquivos,
de `000001-tarefa-criada.md` a `000006-tarefa-transicao.md`). Readquiri
pelo rito (`lease.js acquire --owner agente-2`, token `ca9456d3...`). A edição e a entrada 7
estavam intactas (`git diff --stat` igual ao de antes da interrupção).

## 6. A estrutura se aplica a outra frente?

**Sim.** A estrutura abstrata é: *um texto exibido como verbatim de uma pessoa, conferido contra
a fonte primária por papel do autor e carimbo de hora*. Onde mais cabe: outras `DEC-*` e pareceres
que citam *"ordem direta do dono"* em bloco de citação. Custo: um script parecido com `c1.js` por
documento, desde que o transcript da sessão esteja identificado. Risco de falsa analogia: muitas
dessas citações não se dizem verbatim, e o transcript de origem pode não estar no disco. Isso gera
hipótese, não prova. Vai como proposta de oportunidade só se o revisor julgar que vale. Não
escrevi `propostas.md`.
