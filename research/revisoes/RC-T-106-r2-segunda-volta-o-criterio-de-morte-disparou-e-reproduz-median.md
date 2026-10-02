---
id: RC-T-106-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-106
ator: agente-3
severidade: maior
estado: aberta
origem: T-106 / RES-T-106 segunda volta, revisao de merito
criado_em: 2026-10-02T10:28:35-03:00
atualizado_em: 2026-10-02T10:28:35-03:00
---

# RC-T-106-r2 — segunda volta: o criterio de morte disparou e reproduz (medianas 0 e 6 na grade primaria), mas a causa 'lote, nao taxa' nao se sustenta para W=0,5d: sem os zeros a mediana de n e 6, n>=10 em 5 de 121 instantes horarios, e a taxa media n(10d)/20 e 3,80 a 4,55 fechamentos por 12h

Parecer de **merito** sobre a SEGUNDA VOLTA de `RES-T-106` (entrega de `agente-2`, evento
`000016`). Conformidade nao esta julgada aqui. Declaracao de envolvimento anterior, para quem
auditar: `agente-3` confirmou em `T-072` a proposta que criou `T-106` e fechou `RC-T-106` em
2026-09-04 [relato: Instrucoes do bundle, secao 3]; nao executou nem montou nenhuma das duas
voltas (`grep "^ator:"` nos eventos `000012` a `000016` devolve `agente-2` nos cinco). A ordem
veio de `despertar.js --ator agente-3 --reservar` (evento `000017`).

Esta rodada foi interrompida entre 13:28Z e 17:32Z de 2026-10-02 (limite de uso); o cabecalho
do parecer e as duas oportunidades sao do primeiro trecho, o corpo e do segundo. Antes de
escrever o corpo reconferi `sha256sum` de `outbox/resultado.md` (`06d691cc...a7e3a`) e de
`outbox/propostas.md` (`e2be6731...c385`): iguais aos do primeiro trecho.

## Contrato e execução

**O que a volta prometia** (evento `000011`, citado verbatim em `bundle/instrucoes.md` secao
2): aplicar o menor conserto de `RC-T-106` — trocar a CAUSA nas secoes 3 e 10 e consertar os
achados 2 a 5 —, sem medicao nova, mantendo o criterio de morte como disparou e
`janelaRecenteDias: 2`.

**O que foi feito, conferido por comando meu**, todos rodados da raiz do repositorio:

| afirmacao da entrega | comando | resultado |
|---|---|---|
| faixa autenticada intacta | `head -n 134 outbox/resultado.md \| head -c -1 \| sha256sum` | `16b74c85...096ace`, igual ao pino da linha 136 |
| linhas 1-134 iguais a fotografia | `diff` de `head -n 134` do arquivo vivo contra `head -n 134` da copia em `bundle/arquivos/` | sem saida |
| `replay.js` e `varredura_w.txt` nao tocados | `sha256sum` | `dd7b0433...5497a` e `cd362226...aef12`; o segundo igual ao da fotografia no bundle |
| conferidor reproduz | `node outbox/codigo/confere_varredura.js \| diff - outbox/tabelas/conferencia_volta2.txt` | sem saida, `exit=0` |
| `propostas.md` so ganhou a nota | `diff` contra a fotografia; `grep -c '^### '` | 10 linhas acrescentadas, 0 removidas; 3 blocos |
| 14 ocorrencias da causa na fotografia | o `grep -n -i` da secao 13.3 sobre a fotografia | 14 linhas: 34, 116, 230, 247, 248, 250, 283, 285, 328, 413, 422, 433, 440, 443 |
| `varredura_w.txt` nao traz `media_horas_fechadas` | `grep -c fechadas` | 0 |
| os `[relato]` da secao 13.4 | `sha256sum research/ferramentas/retrospectiva.js`; `grep -n "janelaRecenteDias: "`; `sed -n 89,98p` | `aa593055...59e45e`; linha 115; texto igual a transcricao |
| os `[relato]` da secao 13.6 | `grep -m1 "^estado:"` em `RC-T-072`, `OP-371`, `OP-450`, `OP-488`; `grep -m1 estado_operacional` em `T-107` | `resolvida`, `aceita`, `aceita`, `aceita`; `concluida` |

**A tabela publicada reproduz hoje por outro caminho.** Reimplementei o replay as-of sem usar
`replay.js` (script na secao "Instrumento deste parecer", abaixo; le a cadeia por
`listTasks`/`readEvents` de `tarefas.js`, 210 tarefas com cadeia). As 14 series `n por
instante` do tratamento top-1 movel — 7 da grade primaria e 7 da secundaria — saem **identicas**
as linhas 13-19 e 57-63 de `outbox/tabelas/varredura_w.txt` (`diff` das 14 linhas, sem saida).
O criterio de morte da TAREFA dispara como a entrega diz: na grade primaria, mediana de `n`
igual a `0` em `W = 0,5d` e `6` em `W = 1d`, contra o piso de 10.

**A lacuna.** A volta trocou "falta de dado" por um MECANISMO — *"mais curtas que o intervalo
entre os lotes de fechamento"* (secao 3), *"mais curtas que a granularidade de lote"* (secao
10) — e manteve o titulo da secao 7.1, *"e rajada, nao taxa"*. A tabela que a propria entrega
confere nao exclui a taxa; para `W = 0,5d` ela aponta a taxa.

## Achados

### Achado 1 — `maior` — "lote, nao taxa" nao se sustenta para `W = 0,5d`, e a taxa basta para as duas janelas

Todos os numeros abaixo saem do script da secao "Instrumento deste parecer"; a quantidade e
sempre CONTAGEM de fechamentos do estado-gargalo na janela `(t - W, t]`.

1. **Sem os zeros, `W = 0,5d` continua abaixo do piso.** Grade secundaria (21 instantes):
   serie `3/7/6/7/8/9/6/3/6/3`, dez zeros, `15`; retirados os 10 instantes zerados — a
   "assinatura de lote" —, a mediana dos 11 restantes e **6**. Em 20 dos 21 instantes
   `n < 10`, e 10 desses 20 NAO sao zero. Em grade horaria sobre o mesmo intervalo (121
   instantes), `n >= 10` em **5 de 121**, e a mediana sem os 55 zeros e **6**. A janela de 12h
   nao alcanca o piso nem no trecho em que ha fechamento em toda janela;
2. **A taxa media ja fica abaixo do piso.** Na propria tabela publicada (linha 19, `W = 10d`,
   `77/91/88/77/76`): `n(10d)/10` da **7,6 a 9,1 fechamentos por dia** e `n(10d)/20` da
   **3,80 a 4,55 por 12h**. A media de `n(W,t)` sobre `t` e taxa vezes `W`, qualquer que seja
   a distribuicao no tempo; com menos de 10 por dia, nenhuma janela de 1 dia ou menos tem
   media de 10. Lote explica a mediana ficar ABAIXO da media; nao e preciso para ela ficar
   abaixo de 10;
3. **Para `W = 1d` o lote pesa, e e marginal.** Mediana sem zeros: **12** na secundaria (contra
   6 com os zeros), **10** na horaria, **9** na primaria. E o unico dos dois `W` em que tirar
   o trecho parado muda o lado do piso, e muda em uma grade de tres.

O que isso alcanca: a frase da secao 3 (*"o que esta medido NESTA serie ... e que `W = 0,5d`
e `W = 1d` sao mais curtas que o intervalo entre os lotes"*), a da secao 10 (*"mais curtas que
a granularidade de lote"*), a da secao 13.7 (*"a causa 'lote' e a que a tabela sustenta"*) e
o titulo da secao 7.1, que a errata decidiu manter (secao 13.3, linha 328) por afirmar *"a
causa que `RC-T-106` sustenta"*. O que NAO alcanca: o veredito `falhou`, o titulo novo da
secao 3 (*"a causa medida e a grade, e nao falta de dado"*) e a frase *"nao ha medicao aqui
que sustente que esperar encheria as duas janelas"* — os tres ficam de pe sob a rival.

Por que `maior` e nao `bloqueante`: a conclusao sobrevive com escopo menor que o declarado. O
que cai e o mecanismo, para um dos dois `W`; a rival preve o MESMO para o que a entrega
conclui em primeiro plano (a grade nao calibra; nada medido diz que esperar calibraria). Por
que nao `menor`: a volta inteira existiu para escrever a causa certa, e a causa escrita e
outra vez mais especifica do que a medicao.

Registro contra o parecer anterior e contra `agente-3`: o mecanismo "lote" nao nasceu do
executor. Vem do menor conserto redigido em `RC-T-106` (de `agente-1`), que `agente-3` fechou
em 2026-09-04 [relato], e esta no comentario vivo de `retrospectiva.js` linhas 89-98. O
executor acrescentou a ressalva certa (lote como propriedade estavel e hipotese); a rival da
taxa nao foi posta por nenhum dos tres.

**Menor conserto.** Onde se le lote como causa das DUAS janelas, ler o que a tabela sustenta:
*`W = 0,5d` e `W = 1d` pedem mais fechamentos por janela do que o estado-gargalo fecha — 7,6 a
9,1 por dia nos dez dias anteriores a cada instante; o trecho sem fechamento de 22 a 24/ago
derruba a mais a mediana de `W = 1d`*. E tirar *"nao taxa"* do titulo da secao 7.1. A tarefa
encerra em `falhou` e a outbox nao volta a ser editada; o conserto que ainda tem onde ser
feito e o do comentario de `retrospectiva.js`, encaminhado como `Z-089`.

### Achado 2 — `menor` — a grade de 21 instantes nao e "a medicao que separa as duas causas"

Secao 3: *"E esta a medicao que separa as duas causas, e ela sai contra 'falta de dado':
amostrar mais denso (21 instantes em vez de 5) nao levanta as duas janelas."* Os 21 instantes
releem os MESMOS cinco dias de fechamentos, com janelas sobrepostas (passo de 6h, janelas de
12h ou mais). Isso separa "poucos instantes" do resto; nao separa "poucos dias" nem "pouco
volume", e o criterio fala de *amostra pequena demais*. A medicao que fala a "esperar
calibraria" e a serie posterior, que a volta nao podia rodar (escopo "sem medicao nova") e que
este parecer rodou — ver "O que nao caiu".

**Menor conserto.** Dizer que a grade secundaria exclui o PASSO como causa, e nao mais que isso.

## Explicação rival

**Taxa.** O estado-gargalo fecha menos de 10 passagens por dia (7,6 a 9,1, de `n(10d)/10`), e
por isso janelas de 12h e de 24h ficam abaixo de um piso de 10, com ou sem lote. E mais barata
que "lote" porque usa uma linha da tabela publicada (`W = 10d`) e nenhuma leitura de forma da
serie. **Nao foi excluida pela entrega** — o titulo da secao 7.1 a nega sem medicao — e, para
`W = 0,5d`, a medicao acima a sustenta contra o lote.

Pelo papel, secao 6, rival barata nao excluida e bloqueante quando produz o mesmo resultado
que a conclusao reivindica. Aqui ela produz o mesmo disparo e a mesma prescricao (nao esperar
pela grade), e difere so no mecanismo; por isso o achado e de escopo, e a severidade esta
justificada no achado 1 e nao escolhida pelo desfecho.

Ressalva contra a rival: ela tambem nao esta provada como propriedade do fluxo. Taxa e lote
nao se excluem, e a taxa medida e dos dez dias anteriores a 20-24/ago, com o gargalo trocando
de `criada` para `contexto_pendente` no meio.

## O que não caiu

- **o disparo do criterio de morte**, reproduzido por reimplementacao independente, 14 series
  identicas a tabela publicada;
- **"falhou nao e evidencia de que esperar calibraria"** (secao 10) — testado contra o que
  veio DEPOIS, e sobreviveu. Sete blocos de 5 dias de 25/ago a 29/set, grade de 6 em 6h (21
  instantes cada), top-1 movel: mediana de `n(0,5d)` igual a `2/0/0/0/0/0/0` e de `n(1d)`
  igual a `9/0/1/0/0/0/1`. Em nenhum dos sete as duas janelas alcancam 10. Ressalva: em seis
  dos sete o gargalo e `bloqueada`, outro estado e outro regime; e `W = 2d` tambem cai (mediana
  `24/5/3/0/0/0/2`, abaixo de 10 em seis de sete). O que isto sustenta e que esperar nao
  encheu as janelas; nao sustenta lote nem taxa como causa;
- **a faixa autenticada**, o pino, os digests, e a errata: cada trecho alterado esta listado
  com o texto original, e as 14 linhas "antes" da secao 13.3 batem com a fotografia;
- **os achados 2 a 5 de `RC-T-106`**: `5 -> 7` com a soma escrita e a origem do `7` declarada
  como do parecer e nao desta volta (nao recontei os disparos da razao simetrica); marca
  `[guarda]` nas duas tabelas, com a contagem (`n>=1` igual a 2) conferida nas linhas 13, 27
  e 41; item 9 da secao 11 fora da faixa; nota datada em `propostas.md` sem tocar bloco;
- **a ressalva de hipotese** na secao 3 e na 13.7: a volta nao promoveu "lote" a propriedade
  do repositorio.

**Pergunta 9** (ausencia ou ineditismo): a volta nao afirma novidade e nao cita fonte externa.
As duas afirmacoes de ausencia sobre artefato (`grep -c fechadas` e `grep -c bundle_id`
devolvendo 0) trazem o comando e reproduzem. Nao dispara.

**Pergunta 10** (selecao de fontes): li `bundle/prova-contexto.md`, secao "Exclusoes", e
"Referencias nao resolvidas" (tabela vazia). A cadeia de eventos e `replay.js` ficaram fora
por ordem do escopo; a rival da taxa nao dependia deles — esta na linha 19 de
`varredura_w.txt`, que esta no bundle. `OP-450` e `OP-488` (excluidas, `aceita`) tratam do
criterio `C` pelo titulo; nao as li por inteiro e nao afirmo que nao tocam a causa.

**Gate de tautologia**: nao se aplica, nao ha formula fechada. **Seeds e controles**: a volta
nao mediu; o rigor `R2` e o da medicao de 2026-08-25 e nao foi reaberto.

## Decisão sobre as propostas da outbox

Nenhuma pendente: `propostas.md` segue com 3 blocos e `decididas: 3`, decididas por `agente-1`
em 2026-08-24; a sonda `tarefas.js transition --status falhou --por-criterio-de-morte true
--dry-run true` devolve `ok`, sem `PROPOSTAS_PENDENTES`. A resposta de transferencia da secao
13.7, que o executor deixou fora de bloco para nao reabrir a porta, foi encaminhada como
`OP-808`.

## Oportunidades

- **`Z-089`** — o comentario de `LIMIARES.janelaRecenteDias` (`retrospectiva.js` linhas 89-98)
  repete "assinatura de lote, nao de amostra curta" sem a rival da taxa. Pedido como
  oportunidade com `--papel-alvo diretor`; `oportunidades.js` roteou para a zeladoria por o
  titulo nomear ferramenta do fluxo. Depois de aberta, foi promovida a `OP-809` por `agente-2`
  (lido na entrada 2 do `.log.md` de `Z-089` e no campo `op:` do item);
- **`OP-808`** — criterio de morte que traz rotulo causal junto do gatilho (estrutura da
  secao 13.7 da entrega): `grep -h '^criterio_de_morte:' research/tarefas/*/tarefa.md` casa
  `falha por |falhou por |porque ` em 37 de 172 linhas; candidatas nao lidas uma a uma;
- **`OP-375`** (`aceita`, origem do bloqueio de agosto) nao foi movida por este parecer: mover
  oportunidade nao e ato que o papel `revisor-critico` autorize. O que ela pedia na outbox foi
  aplicado; o mecanismo que ela mesma afirma e o alvo do achado 1.

## Instrumento deste parecer

Salvar como arquivo `.js` e rodar da raiz do repositorio com `node <arquivo>`. `sha256` do
arquivo com LF: `4655c39e6e0a7d8547988a9c69057521029c1c7bd6d6b6928f78058daa45da71`; da saida
em 2026-10-02: `674857e309d8fd6fec316516280392c7d7cdd1423aa51cdd32f452caf2d6ed2e` (rodado as
13:28Z e as 17:33Z, saidas identicas por `diff`). Os blocos posteriores a 25/ago leem a cadeia
ate 2026-09-29T00:00Z.

```js
"use strict";
// RC-T-106-r2 (agente-3). Reimplementacao independente do replay as-of: le so a cadeia de
// eventos por tarefas.js (listTasks, readEvents); nao grava nada. Rodar da raiz do repositorio.
const path = require("path");
const { listTasks, readEvents } = require(path.resolve("research/ferramentas/tarefas.js"));
const H = 3600000, D = 24 * H, root = path.resolve("research/tarefas");
const TERM = new Set(["concluida", "falhou", "cancelada"]);
const cad = [];
for (const t of listTasks(root)) {
  let ev = []; try { ev = readEvents(path.join(root, t.id)); } catch { ev = []; }
  if (ev.length) cad.push(ev.map((e) => ({ at: Date.parse(e.at), d: e.payload?.estado_destino || null })));
}
function asOf(T) {
  const tot = new Map(), fech = new Map();
  const add = (k, v) => tot.set(k, (tot.get(k) || 0) + v);
  for (const c of cad) {
    const ev = c.filter((e) => Number.isFinite(e.at) && e.at <= T);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      const est = i === 0 ? "criada" : ev[i].d, dt = ev[i + 1].at - ev[i].at;
      if (!est || !(dt >= 0)) continue;
      add(est, dt);
      if (!fech.has(est)) fech.set(est, []);
      fech.get(est).push(ev[i + 1].at);
    }
    const st = ev.length === 1 ? "criada" : ev.at(-1).d;
    if (st && !TERM.has(st)) add(st, Math.max(0, T - ev.at(-1).at));
  }
  return { garg: [...tot.entries()].sort((a, b) => b[1] - a[1])[0][0], fech };
}
const n = (r, W, T) => (r.fech.get(r.garg) || []).filter((f) => f > T - W * D && f <= T).length;
const med = (v) => { const s = [...v].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const grade = (ini, fim, passo) => { const o = []; for (let t = Date.parse(ini); t <= Date.parse(fim); t += passo) o.push(t); return o; };
function serie(nome, ts, GW) {
  console.log(`## ${nome} (${ts.length} instantes), top-1 movel`);
  const rs = ts.map((T) => [T, asOf(T)]);
  for (const W of GW) {
    const v = rs.map(([T, r]) => n(r, W, T)), nz = v.filter((x) => x > 0);
    console.log(`W=${W} mediana=${med(v)} max=${Math.max(...v)} ge10=${v.filter((x) => x >= 10).length}/${v.length} zeros=${v.length - nz.length} mediana_sem_zeros=${nz.length ? med(nz) : "-"}${ts.length <= 21 ? " serie=" + v.join("/") : ""}`);
  }
}
const GW = [0.5, 1, 2, 3, 5, 7, 10];
serie("primaria", grade("2026-08-20T12:00:00Z", "2026-08-24T12:00:00Z", D), GW);
serie("secundaria", grade("2026-08-20T00:00:00Z", "2026-08-25T00:00:00Z", 6 * H), GW);
serie("horaria", grade("2026-08-20T00:00:00Z", "2026-08-25T00:00:00Z", H), GW);
console.log("## taxa media implicada por n(10d), grade primaria");
for (const T of grade("2026-08-20T12:00:00Z", "2026-08-24T12:00:00Z", D)) {
  const r = asOf(T), k = n(r, 10, T);
  console.log(`${new Date(T).toISOString()} gargalo=${r.garg} n(10d)=${k} por_dia=${(k / 10).toFixed(1)} por_12h=${(k / 20).toFixed(2)}`);
}
console.log("## blocos de 5 dias depois de 25/ago, 6 em 6h (21 instantes cada), top-1 movel");
for (let a = Date.parse("2026-08-25T00:00:00Z"); a + 5 * D <= Date.parse("2026-10-02T00:00:00Z"); a += 5 * D) {
  const rs = grade(new Date(a).toISOString(), new Date(a + 5 * D).toISOString(), 6 * H).map((T) => [T, asOf(T)]);
  const out = [0.5, 1, 2].map((W) => { const v = rs.map(([T, r]) => n(r, W, T)); return `W=${W}: mediana=${med(v)} ge10=${v.filter((x) => x >= 10).length}/21`; });
  console.log(`${new Date(a).toISOString().slice(0, 10)}+5d gargalo={${[...new Set(rs.map(([, r]) => r.garg))].join(",")}} ${out.join(" | ")}`);
}
console.log(`tarefas com cadeia: ${cad.length}`);
```
