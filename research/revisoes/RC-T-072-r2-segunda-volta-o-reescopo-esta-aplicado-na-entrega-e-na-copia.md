---
id: RC-T-072-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-072
ator: agente-2
severidade: maior
estado: aberta
origem: T-072 / RES-T-072 volta de 2026-10-02 (reescopo), revisao de merito
criado_em: 2026-10-02T14:41:53-03:00
atualizado_em: 2026-10-02T14:41:53-03:00
---

# RC-T-072-r2 — segunda volta: o reescopo esta aplicado na entrega e na copia (sonda: emitir ignora o achado em baixa e renderizar o imprime), mas o comentario da copia afirma sem escopo 'o unico disparo fora da amostra' quando 15 das 32 projecoes gravadas registram disparo

Parecer de **merito** sobre a volta de 2026-10-02 de `RES-T-072` (evento `000020`, executor
`agente-1`). Conformidade e do `revisor-integrador` e nao esta julgada aqui. Os caminhos sao
relativos a raiz do repositorio. Os dois programas usados estao no Apendice, inteiros, porque
foram escritos fora do repositorio (scratchpad do ator) e sem eles os numeros deste parecer nao
se regeneram.

## Contrato e execução

**O que a tarefa promete** (`research/tarefas/T-072/tarefa.md`): aplicar a saida 2 do menor
conserto de `RC-T-072` — retirar a propriedade 2 (complementaridade com `fila-parada`) da
secao 4, reescrever a secao 8 como lote de destravamento e nao taxa, baixar
`gargalo-espera-recente` a severidade `baixa`, fora de `EMITEM`, mantendo-o como registro
impresso; sem mudar janela, limiar, medicao ou valores; mostrar antes/depois e declarar que
nenhuma medicao foi refeita.

**O que a entrega de fato traz, conferido por comando nesta rodada:**

| afirmacao da entrega | comando | saida |
|---|---|---|
| digests dos cinco artefatos (motivo do evento `000020`) | `sha256sum` sobre `outbox/resultado.md`, `outbox/propostas.md`, `outbox/codigo/retrospectiva.js`, `outbox/tabelas/*.txt` | `d01ff82a…`, `1de68a62…`, `193cf91a…`, `5ed244dc…` e `95776ac2…`: os cinco iguais aos declarados (o de `propostas.md` foi tirado antes do meu `propor.js confirmar`, que o altera) |
| os 9 arquivos do bundle batem com `prova-contexto.md` | `find . -type f \| sort \| xargs sha256sum` em `bundle/arquivos/` | os 9 valores iguais a coluna `frozen_sha256` |
| a copia difere da base em 9 linhas | `diff <base> <copia> \| grep -c '^[<>]'` | 9 |
| o diff gravado e o diff regenerado sao o mesmo | `diff -u --label a/… --label b/… <base> <copia> \| sha256sum` | `95776ac2…`, igual ao arquivo |
| a copia e sintaticamente valida | `node --check outbox/codigo/retrospectiva.js` | saiu com 0 |
| o vivo nao foi escrito | `sha256sum research/ferramentas/retrospectiva.js`; `grep -n 'chave: "gargalo-espera-recente"\|EMITEM'` | `aa593055…`, igual a base; linha 718 com `severidade: "media"`, linha 788 com `new Set(["alta", "media"])` |
| a propriedade 2 saiu da secao 4 e a secao 8 foi reescrita | leitura de `outbox/resultado.md` linhas 129-149 e 261-330 e de `outbox/tabelas/resultado-diff.txt` | lido: a lista da secao 4 tem um item, com a nota datada; a secao 8 chama o disparo de lote e retira as duas frases de apoio |

**A lacuna que a entrega declara e eu fechei.** A secao 14.5 itens 1 e 2 diz que nenhum teste
de comportamento foi possivel e que "registro impresso" era leitura de duas linhas. Montei
duas arvores descartaveis com os `.js` de `research/ferramentas/` (uma com a base congelada,
outra com a copia da outbox) e rodei `sonda.js` (Apendice A), que chama `achados()`, `emitir()`
com `criar` e `listar` injetados, e `renderizar()`, sobre um `m` cujo gargalo tem os numeros do
disparo de 24/ago (19,5h cumulativa, 53h recente, 14 fechamentos). Saida de `node sonda.js`:

| variante | achado produzido | `criar` chamado por `emitir` | `ignoradas` | texto em `renderizar` |
|---|---|---|---|---|
| base (`aa593055`) | `gargalo-espera-recente:media` | sim, origem `retrospectiva:gargalo-espera-recente (2026-10-02)` | vazio | presente |
| copia (`193cf91a`) | `gargalo-espera-recente:baixa` | nao | `{chave: gargalo-espera-recente, motivo: "severidade baixa"}` | presente |

Com a copia, o achado continua sendo produzido e impresso e deixa de abrir oportunidade. O que
a entrega escreveu como leitura reproduz como comportamento.

**A lacuna que sobra** e o achado 1: a entrega escopa a frase "unico disparo fora da amostra"
corretamente no texto e sem escopo no comentario do codigo.

## Achados

### 1. `maior` — o comentario que a copia leva ao fonte afirma "o unico disparo fora da amostra era um lote de destravamento" sem dizer de qual amostra, e o registro do repositorio tem 15 projecoes com disparo depois dela

A secao 8 de `outbox/resultado.md` diz "o **unico disparo fora da amostra** que esta entrega
tem", e a secao 12 diz "a entrega nao tem evidencia fora da amostra de que o gatilho acende
sobre taxa". As duas estao escopadas a entrega (seis instantes ate 24/ago) e sobrevivem.

O comentario acrescentado em `outbox/codigo/retrospectiva.js`, linhas 712 a 716
(`grep -n 'Severidade .baixa., FORA de EMITEM'` devolve a 712), diz outra coisa: *"o unico
disparo fora da amostra era um lote de destravamento e nao uma taxa"*. Nao ha "desta entrega"
nem data. Aplicado ao vivo, e fato do repositorio escrito dentro da ferramenta, e ele nao se
sustenta:

- `ls research/projecoes | grep -c '^retrospectiva-.*[0-9]\.md$'` devolve 32;
- `grep -l "espera recente em '" research/projecoes/retrospectiva-*.md` (sem `.log.md`)
  devolve 15 arquivos, de `retrospectiva-2026-08-25.md` a `retrospectiva-2026-09-07-8.md`, em
  seis datas (25, 26 e 31/ago; 1, 3 e 7/set). Todos sao posteriores aos seis instantes da
  secao 8;
- `grep -ho "A espera recente em '[a-z_]*' esta [0-9.]*x …" | sort | uniq -c` mostra dois
  estados: `contexto_pendente` em 2 projecoes (2,8x com 43 fechamentos; 2,23x com 55) e
  `bloqueada` em 13 (de 2,07x a 3,1x, com 5 ou 6 fechamentos).

A serie de projecoes foi excluida do bundle em bloco (`bundle/prova-contexto.md`, tabela de
exclusoes: "o reescopo proibe medicao nova e nenhuma projecao e lida"). O motivo e legitimo
para a medicao, e e a pergunta 10 do papel: a fonte excluida contem exatamente a contagem de
disparos fora da amostra que a frase do comentario generaliza. Com ela dentro, o texto da
entrega nao mudaria; o comentario sim.

E a forma desses disparos nao e uniformemente a do lote de 24/ago. Rodei `replay.js`
(Apendice B) nas janelas de `bloqueada`, com `T` tomado da data do commit que acrescentou cada
projecao (`git log -1 --format=%cI --diff-filter=A`); media e `n` batem com o texto impresso
na projecao, que e o ground truth da sonda:

| projecao | `T` usado | `n` | media (replay / projecao) | mediana (replay) | passagens `<= 0,1h` |
|---|---|--:|--:|--:|--:|
| `retrospectiva-2026-08-31.md` | `2026-08-31T19:29Z` | 5 | 118,58h / 118.6h | 112,4h | 0 |
| `retrospectiva-2026-09-03.md` | `2026-09-03T22:43Z` | 6 | 126,82h / 126.8h | 163,5h | 0 |
| `retrospectiva-2026-09-07-8.md` | `2026-09-07T11:01Z` | 6 | 122,85h / 122.8h | 120,6h | 0 |

Nas tres a mediana acompanha a media, o oposto do bimodal de 24/ago (mediana 0,043h contra
media 53,05h, pelo mesmo `replay.js`; item 1 de "O que nao caiu"). **Limite declarado:** nao reproduzi as duas janelas de `contexto_pendente` —
com `T` do commit o replay da 17 e 48 fechamentos contra 43 e 55 impressos, entao o instante
dessas duas projecoes nao foi recuperado e nada afirmo sobre a forma delas. E "mediana
acompanha a media" em `bloqueada` e so forma: todo fechamento de `bloqueada` e um destravamento
por definicao do estado, e se isso e taxa ou represa e pergunta que este parecer nao decide.
Vai como `OP-811`.

**O que isto invalida:** nada na decisao do reescopo. O rebaixamento e do diretor (evento
`000010`), esta aplicado, e o motivo dele — o gatilho nao mede a forma da janela — continua
verdadeiro com 1 ou com 16 disparos. Invalida uma frase de cinco linhas de comentario, que
declara escopo maior que a evidencia.

**Menor conserto:** no comentario, trocar "o unico disparo fora da amostra era" por "o unico
disparo fora da amostra **de RES-T-072 (seis instantes, ate 2026-08-24)** era". A copia ainda
nao esta no vivo; o conserto cabe no ato de aplicacao, e foi anexado a `Z-090`, que e por onde
a aplicacao pendente passa.

### 2. `menor` — o comando citado na proposta 6 devolve dois hunks, nao "UMA linha"

`outbox/propostas.md` (proposta 6) e `bundle/instrucoes.md` item A dizem que
`diff <(sed -n '496,510p' congelado-antigo) <(sed -n '712,726p' vivo)` "acusa UMA linha".
Recuperei o congelado antigo por `git show 139eb3a3:research/tarefas/T-072/bundle/arquivos/research/ferramentas/retrospectiva.js`
(`sha256sum` devolve `f565a7a6…`, 694 linhas por `wc -l`) e rodei o comando: saem dois hunks,
`7c7` (a linha da definicao, com `papel_alvo: "planejador"` a mais no vivo) e `11,15c11,15`.
O segundo esta **depois** do fim do bloco do achado — no antigo e o achado `op-para-lab`, no
vivo e o comentario da troca de identidade do top-1 —, porque o intervalo de 15 linhas passa
do bloco. A substancia que a proposta leva ao curador se mantem: dentro da definicao de
`gargalo-espera-recente` o diff toca uma linha, e `diff <(grep 'const EMITEM' antigo)
<(grep 'const EMITEM' vivo)` sai vazio. `git log -S'papel_alvo: "planejador", dono: "quem cria
a tarefa'` devolve `1c3e62a8` de 2026-09-02, como declarado.

**Menor conserto:** nenhum na entrega; `OP-810` foi criada ja com a contagem correta.

## Explicação rival

Tres foram construidas contra a entrega, e as tres foram excluidas por medicao.

1. **"O rebaixamento nao cala a emissao: outro caminho abre oportunidade a partir do achado."**
   `grep -n 'require("./retrospectiva'` em `research/ferramentas/*.js` devolve so
   `planejar.js:290`, que importa `regraDoVazio`; e na copia `grep -n severidade` fora das
   definicoes devolve tres linhas — o filtro de `emitir` (817) e as duas impressoes (1198,
   1289). A sonda confirma por execucao: `criar` nao e chamado. Excluida.
2. **"O disparo de 24/ago era taxa, e a secao 8 reescrita troca uma leitura errada por outra."**
   E a mesma duvida que `OP-809` levanta contra `RES-T-106` ("lote, nao taxa" sem medicao que
   exclua a taxa). Aqui a medicao existe e regenera: 14 passagens, nenhuma entre 0,1h e 115,7h,
   quatro das seis longas entradas no mesmo segundo, as seis saindo entre 18:24 e 21:48Z. Uma
   taxa nao produz distribuicao sem valores intermediarios. Excluida para esta janela, e so
   para ela.
3. **"A copia quebra a suite."** `grep -n "espera recente\|espera-recente\|media_recente\|passagens_recentes\|gargalo-" research/testes/*.js`
   devolve zero linhas, e os unicos `severidade: "media"` de `operacao.test.js` ligados a
   retrospectiva (linhas 2078 e 2079) sao fixtures passadas direto a `emitir`, nao o achado.
   **Nao excluida por execucao:** tentei rodar `node --test --test-name-pattern` contra a arvore
   descartavel e o arquivo de teste falhou em `MODULE_NOT_FOUND` na linha 21, porque a arvore
   nao tem o repositorio inteiro. A suite contra a copia continua nao rodada; fica com quem
   aplicar (`Z-090`).

## O que não caiu

1. **A medicao que sustenta a secao 8 reescrita regenera.** O replay de `RC-T-072` nao esta no
   repositorio, entao refiz: `node replay.js research/tarefas contexto_pendente
   2026-08-24T22:00:00Z 2` devolve 14 passagens, media 53,05h, mediana 0,043h, 8 passagens
   `<= 0,1h`, 6 `>= 115,7h` e zero entre as duas faixas, com os mesmos instantes da tabela do
   parecer anterior (quatro entradas em `2026-08-19T12:10:00.155/.299/.335/.379Z`). A entrega
   transcreve "mediana 0,05h" e `r_mediana = 0,003` [relato: RC-T-072, linhas 85 e 116 da copia congelada];
   as duas passagens centrais saem 0.02 e 0.07 no replay, e a diferenca para 0,043 e de
   arredondamento. Com 0,043h a razao sobre 19,6h da 0.002. Nao e achado: a distancia ao
   limiar de 1,5 e de tres ordens de grandeza nos dois valores.
2. **A aplicacao do reescopo no texto.** Propriedade 2 retirada com nota datada e ponteiro para
   o texto antigo; secao 8 com a tabela e a saida de 24/ago intactas e a leitura trocada; as
   duas frases de apoio retiradas nominalmente; ressalvas datadas nas secoes 10 e 12 em vez de
   apagamento. Os numeros acrescentados conferem com `RC-T-072` congelado (linhas 53-54, 85-89,
   116, 134, 138).
3. **A copia do fonte.** Nove linhas, dois hunks, nenhuma fora do autorizado; `EMITEM`,
   `LIMIARES`, condicao e texto do achado intactos; comportamento conferido pela sonda.
4. **A honestidade sobre o que nao foi feito.** A secao 14.4 diz sem atenuar que o alarme no ar
   e o mesmo de antes, e isso reproduz (`sha256sum` do vivo igual a base). A pendencia nao
   morreu na pasta: virou `Z-090`.
5. **O criterio de morte de `tarefa.md`.** Nao disparou: as tres condicoes estavam nao
   satisfeitas no bundle (`grep -n 'complementar'` devolve a linha 130 da entrega congelada;
   linha 718 com `media` no fonte congelado).
6. **`rigor_alcancado: R2`**, que a secao 14.7 deixa para este parecer. Mantem-se como teto e
   com objeto estreito: vale para a medicao dentro da amostra (3 de 8, reproduzida de forma
   independente em `RC-T-072`, com `W = 2d` pos-hoc declarado). Nao se estende a "o alarme
   funciona fora da amostra": esse apoio foi retirado pela propria entrega.
7. **Pergunta 9.** A entrega nao afirma ausencia ou ineditismo sobre fonte externa. As
   afirmacoes de ausencia internas ("zero linhas para estes literais") trazem o comando e o
   denominador.
8. **Gate de tautologia (papel, secao 3).** Nao se aplica: nenhuma formula fechada sobre
   quantidade aritmetica.

## Oportunidades

- **`OP-811`** (registro, `papel_alvo: diretor`) — o achado disparou em 15 das 32 projecoes
  gravadas, todas depois da amostra de `RES-T-072`; em tres janelas de `bloqueada` a mediana
  acompanha a media. Interessa a quem for decidir a saida 1 de `OP-371` (condicao de forma):
  uma condicao de mediana calaria o lote de 24/ago e nao calaria essas tres.
- **`OP-810`** (registro, `papel_alvo: curador`) — proposta 6 do executor, encaminhada: o fato
  para o criterio de morte de `OP-408`.
- **`Z-090`** (zeladoria) — proposta 7 do executor, encaminhada: aplicar a copia ao vivo. O
  alocador a roteou para a zeladoria porque o titulo nomeia so `retrospectiva.js`. Leva o
  menor conserto do achado 1.

## Decisão sobre as propostas do executor (papel §12)

`node research/ferramentas/propor.js confirmar --task-dir research/tarefas/T-072 --ator agente-2 --aceitar 6,7`:

| # | canal | decisao | motivo |
|--:|---|---|---|
| 6 | oportunidade | **aceita**, encaminhada → `OP-810` | nasce da medicao da montagem, reproduzida aqui (achado 2); sem ela `OP-408` segue `aceita` com criterio de morte ja medido e nao lido |
| 7 | oportunidade | **aceita**, encaminhada → `Z-090` | nasce da secao 14.4; sem ela `T-072` pode fechar com o conserto escrito e o alarme no ar igual |

As propostas 1 a 5 ja estavam decididas por `agente-3` em 2026-08-24 e nao foram tocadas.

## Apêndice A — `sonda.js`

Arvores: `base/research/ferramentas/` e `copia/research/ferramentas/`, cada uma com
`cp research/ferramentas/*.js`, e `retrospectiva.js` trocado por
`bundle/arquivos/research/ferramentas/retrospectiva.js` (base) ou
`outbox/codigo/retrospectiva.js` (copia). `medidasBase` e a fixture de
`research/testes/operacao.test.js` linha 1968, copiada.

```js
"use strict";
const path = require("node:path");
function medidasBase(over = {}) {
  return {
    data: "2026-09-02",
    pulso: { periodo: { inicio: "2026-09-01", fim: "2026-09-02" }, hipoteses_testadas: ["T-001"], contestadas: [], terminais_por_classe: [],
      movimentos_epistemologicos: 0, movimentos_sem_data: 0,
      labs_ativos: { n: 1, total: 1, ids: [], n_qualquer_classe: 1, ids_qualquer_classe: [] },
      oportunidades_pesquisa: { abertas: 3, aceitas: 1, idade_mediana_dias: 1 }, hipoteses_pulso_anterior: 1 },
    tarefas: { total: 0, porEstado: {} },
    falhas: { total: 0, por_criterio: 0, ma_formulacao: 0, nao_absorvidas_pelo_lab: [] },
    vazao: { espera_por_estado: [], gargalo: null, paradas: [], parada_mais_antiga: null, anterior: null,
      terminais: { total: 0, por_desfecho: {}, mediana_horas: null, mediana_eventos: null, concluidas: { total: 0, mediana_horas: null }, por_classe: {} } },
    bloqueios: [], labs: { total: 1, abertos: 1, sem_objeto: 0 },
    oportunidades: { total: 0, abertas: 0, para_lab: 0, por_classe: [] },
    nao_aplicado: { total_marcadas: 0, itens: [] },
    encerrados: { anterior: null, contadores: {}, melhoraram: [], pioraram: [] },
    transicoes_historicas: [], ...over,
  };
}
const g = { estado: "contexto_pendente", horas: 2437.5, passagens: 125, media_horas: 19.5, media_recente_horas: 53, passagens_recentes: 14 };
for (const v of ["base", "copia"]) {
  const mod = require(path.join(__dirname, v, "research", "ferramentas", "retrospectiva.js"));
  const m = medidasBase({ vazao: { ...medidasBase().vazao, gargalo: g, espera_por_estado: [g] } });
  const lista = mod.achados(m);
  const criadasStub = [];
  const r = mod.emitir(lista, "2026-10-02", { criar: (o) => { criadasStub.push(o.origem); return { id: "OP-FIXT", arquivo: "x" }; }, listar: () => [] });
  const txt = mod.renderizar(m, lista);
  console.log(JSON.stringify({ variante: v, chaves: lista.map((a) => `${a.chave}:${a.severidade}`), criar_chamado_para: criadasStub,
    ignoradas: (r.ignoradas || []).filter((i) => i.chave === "gargalo-espera-recente"),
    impresso_em_renderizar: /espera recente em 'contexto_pendente'/.test(txt) }));
}
```

## Apêndice B — `replay.js`

Uso: `node replay.js research/tarefas <estado> <T em ISO> <W em dias>`. Le so `ocorrido_em` e
`estado_destino` do front matter dos eventos, descarta evento com `ocorrido_em > T`, e lista as
passagens pelo estado cujo fechamento cai em `(T - W, T]` — o criterio de janela que
`RES-T-072` secao 4 descreve.

```js
"use strict";
const fs = require("node:fs"), path = require("node:path");
const raiz = path.resolve(process.argv[2]);
const estado = process.argv[3], T = Date.parse(process.argv[4]), W = Number(process.argv[5] || 2) * 86400000;
const out = [];
for (const id of fs.readdirSync(raiz)) {
  const dir = path.join(raiz, id, "eventos");
  if (!fs.existsSync(dir)) continue;
  const evs = [];
  for (const f of fs.readdirSync(dir).sort()) {
    if (!/^\d{6}-.*\.md$/.test(f) || f.endsWith(".log.md")) continue;
    const txt = fs.readFileSync(path.join(dir, f), "utf8");
    const fm = txt.split(/^---\s*$/m)[1] || "";
    const g = (k) => { const m = fm.match(new RegExp("^" + k + ":\\s*(.+)$", "m")); return m ? m[1].trim() : null; };
    const t = Date.parse(g("ocorrido_em"));
    if (!Number.isFinite(t) || t > T) continue;
    evs.push({ t, destino: g("estado_destino") || (g("tipo_evento") === "tarefa.criada" ? "criada" : null), iso: g("ocorrido_em") });
  }
  evs.sort((a, b) => a.t - b.t);
  for (let i = 0; i < evs.length - 1; i++) {
    if (evs[i].destino !== estado) continue;
    const fim = evs[i + 1].t;
    if (fim > T - W && fim <= T) out.push({ id, entrou: evs[i].iso, saiu: evs[i + 1].iso, h: (fim - evs[i].t) / 3600000 });
  }
}
out.sort((a, b) => Date.parse(a.saiu) - Date.parse(b.saiu));
const hs = out.map((o) => o.h).sort((a, b) => a - b);
const media = hs.reduce((a, b) => a + b, 0) / (hs.length || 1);
const med = hs.length ? (hs.length % 2 ? hs[(hs.length - 1) / 2] : (hs[hs.length / 2 - 1] + hs[hs.length / 2]) / 2) : null;
for (const o of out) console.log(`${o.id}\t${o.entrou}\t${o.saiu}\t${o.h.toFixed(2)}`);
console.log(JSON.stringify({ estado, T: process.argv[4], n: hs.length, media: +media.toFixed(2), mediana: med == null ? null : +med.toFixed(3),
  max: hs.length ? +hs[hs.length - 1].toFixed(1) : null, le_0_1h: hs.filter((h) => h <= 0.1).length,
  ge_115_7h: hs.filter((h) => h >= 115.65).length, entre: hs.filter((h) => h > 0.1 && h < 115.65).length }));
```
