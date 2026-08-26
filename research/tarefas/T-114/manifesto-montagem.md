---
id: montagem:T-114:d1c70658-5848-4023-826e-4e2cc6ba4b90
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-26
atualizado_em: 2026-08-26
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-114
papel: agente-cientifico
tarefa_sha256: b2e2e4801db5ba9e7396534658c3431f3b5657f29e971fa3f0c57d42d9c1539f
tarefa_contrato_sha256: 5d7a8da4db5217b56769c6b69d15d18d39155d9f7eb478094199994ecda96f08
outbox: [resultado.md]
outbox_opcional: [propostas.md, codigo/*.js, tabelas/*.txt, tabelas/*.csv, tabelas/*.json]
---

# Plano de contexto minimo — T-114

## Instrucoes

Proposta pelo executor de T-113, confirmada por agente-1. O titulo, o `objetivo` e o
`criterio de morte` de `tarefa.md` sao **identicos por igualdade de string** ao bloco
`### tarefa: medir se C2 chega a mudar a SELECAO de Q...` de `PROP-T-113`, e o `porque`
integral (1.296 B) esta contido nas Instrucoes: conferido nesta montagem, sem truncamento
(`OP-138`). A `classe: plataforma` foi carregada da proposta (`OP-443`).

ESTA TAREFA EXIGE REPLAY, e o replay e a razao de ela existir. `RES-T-113` mediu `C2` contra
`Q` **so** nas duas grades contra as quais `A` e `Q` foram definidas, e `RC-T-113` achado 2
mede a explicacao rival: `C2` corta sempre uma **cauda de `W` grande** (a cobertura e
nao-decrescente em `W`, logo o conjunto admissivel e um **prefixo** — `RES-T-113` secao 1.2,
propriedade 2), e `Q` teve argmax em `W` **pequeno** nas tres grades ja medidas. Duas
monotonias em sentidos opostos sobre o mesmo eixo explicam `L3 = identica` sem que nenhuma
arquitetura precise ser invocada. **A tarefa so tem objeto se conseguir procurar uma grade em
que o argmax de `Q` caia ACIMA do corte de cobertura**, e por isso o bundle pre-registra
grades novas, um controle de estrutura e um modelo nulo com poder medido — nao so mais
instantes.

O QUE ESTA CONGELADO E O QUE FOI PRECISO TRANSCREVER. `replay.js` e `varredura_w.txt` sao
artefatos da outbox de `T-106`, que esta `bloqueada`, e o portao `artefatoOutboxConcluida` de
`montar-contexto.js` so aceita outbox de tarefa `concluida`: `OP-445` mede exatamente estes
dois arquivos, `OP-448` mede o portao para `bloqueada` e `em_revisao`, e `OP-458` acrescenta
`em_conformidade`. Nao contornei o portao — transcrevi, com `sha256` da fonte viva, e declarei
a exclusao. O que os `.md` de outbox de tarefa NAO concluida atravessam e outro portao
(`researchFrameworkSource`, que aceita qualquer `research/*.md` cujo `id` do front matter case
com a entidade declarada): e assim que `RES-T-113`, `RES-T-107`, `RES-T-106` e `RES-T-072`
entram, e `OP-336` mede que isso passa sem conferir `estado_operacional`. Declaro em vez de
me servir do silencio.

1. CONTEXTO: use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao
   use rede, nao leia `research/tarefas/T-106/outbox/` nem `research/tarefas/T-113/outbox/`
   fora do que esta congelado ou transcrito aqui. **Nao leia a cadeia de eventos viva**: ela
   esta congelada em "Dados transcritos 2" e e a unica entrada autorizada do replay. Se faltar
   fonte, devolva com ponto-alvo (papel, secao 9) — a falta e falha desta montagem, nao sua.
2. EDICAO AUTORIZADA: NENHUMA fora da `outbox/`. Esta tarefa **mede**; ela nao troca
   constante, nao edita `research/ferramentas/retrospectiva.js` (nem comentario), nao toca
   `research/governanca/`, nao altera oportunidade nem parecer preexistente.
   `janelaRecenteDias` fica como esta. Embutir `C2` em `Q`, remover `C2` ou trocar `C3` e
   **implementacao**, de outra tarefa e de outro papel.
3. EXECUCAO: nao rode `research/ferramentas/retrospectiva.js`, com ou sem `--json` — ele grava
   `research/projecoes/retrospectiva-<data>.md` no fim de `main()`, e uma projecao nova seria
   efeito colateral fora da outbox; alem disso `OP-394` mede que o congelamento nao fecha os
   `require` relativos dele, e os cinco nao estao aqui. Ele entra como LEITURA, para dizer o
   que `media_recente_horas`, `passagens` e `vazao.gargalo` significam no codigo vivo que
   herdaria esta decisao. **Nao rode `replay.js` como programa**: o `main()` dele chama
   `carregarCadeias`, que faz `require` de `research/ferramentas/tarefas.js` e varre
   `research/tarefas/` VIVO — isso e leitura fora do bundle. Use apenas `vazaoAsOf`,
   reimplementado ou copiado verbatim de "Dados transcritos 1", alimentado pela cadeia
   congelada de "Dados transcritos 2".
4. SAIDA: `outbox/resultado.md` (obrigatoria); `outbox/propostas.md`, `outbox/codigo/*.js` e
   `outbox/tabelas/*.txt`, `*.csv`, `*.json` (opcionais e autorizadas). O caminho valido da
   entrega e `research/tarefas/T-114/outbox/`, e NAO `bundle/outbox/`, que contem apenas o
   `MANIFESTO.md` da allowlist — `OP-179` mede que as duas ferramentas do fluxo ensinam
   caminhos diferentes, e o executor de T-072 caiu nisso.
5. FONTES MUTAVEIS, DECLARADAS (`OP-336`): `RES-T-113` e `PROP-T-113` sao de `T-113`,
   `em_conformidade` e nao concluida, sob `RC-T-113` `maior` e **aberto**; `RES-T-107` e de
   `T-107`, `em_conformidade`, sob `RC-T-107` `maior` e **aberto**; `RES-T-106` e de `T-106`,
   `bloqueada` sob `RC-T-106` **bloqueante** e aberto; `RES-T-072` e de `T-072`, `bloqueada`
   sob `RC-T-072` **bloqueante** e aberto. So `RES-T-047` vem de tarefa `concluida`. CITE
   SECAO E VALOR em todo numero que vier delas. Nao ha parecer bloqueante aberto contra
   **T-114**; os dois bloqueantes sao contra ancestrais, e a secao 1 da entrega tem de dizer o
   que isso custa.
6. NUNCA: escrever em `legacy/` ou `obsidian/`; promover claim; integrar a propria entrega;
   confirmar as proprias propostas; criar tarefa ou oportunidade direto (voce PROPOE, papel
   secao 9.5).
7. LEASE: a claim lease e de 300 s e `OP-446` mede que ela expira no meio de tarefa longa, com
   a expiracao aparecendo so na transicao. Renove pela ferramenta de fluxo antes de escrever a
   entrega; a expiracao nao invalida a medicao, mas invalida a transicao.

PRE-REGISTRO OBRIGATORIO, E ELE E DE VOCE. O bundle fixa as GRADES, os CONTROLES e o GROUND
TRUTH abaixo. O que ainda e seu, e que tem de estar escrito e congelado por `sha256` ANTES do
primeiro numero: a hipotese na forma do papel secao 2, a predicao, o criterio de sucesso, o
rigor pretendido, e — o mais importante — **a definicao operacional de "o argmax de `Q` e
admissivel por `C2`" e de "o segundo colocado tambem"**, incluindo a regra de desempate. Use
a regra ja publicada e nao invente outra: empate em `Q` resolve pelo `W` MENOR (`RES-T-113`
secao 4, herdado de `C3` em `RES-T-106` secao 1.4). Declare tambem, antes de olhar, o que
voce fara se `C2` reprovar TODOS os `W` de alguma grade, e o que fara se a guarda de
`RES-T-106` secao 1.4 (menos de 3 instantes com `n >= 1`) reprovar o argmax.

AS GRADES, PRE-REGISTRADAS AQUI E FECHADAS. "Todas as grades medidas", no criterio de morte,
significa exatamente estas 25 e nenhuma outra. Voce nao acrescenta grade depois de ver
numero, e nao remove nenhuma.

O conjunto DEFINIDOR — os instantes que participaram da definicao de `A` ou de `Q`, e que por
isso estao PROIBIDOS aqui — e a uniao de: os oito pontos de `RES-T-047` secao 4 (12, 13, 14,
15, 16, 18 e 19/ago, mais o ponto vivo de 19/ago); a grade primaria de `RES-T-106` secao 1.3.2
(`12:00Z` de 20 a 24/ago); e a grade secundaria de `RES-T-106` secao 1.3.3 (de 6 em 6 h, de
`2026-08-20T00:00Z` a `2026-08-25T00:00Z`, 21 instantes). Conferi nesta montagem, por
comparacao de conjuntos, que **nenhum** instante de G1, G2 ou G3 pertence a esse conjunto: a
intersecao e vazia nos tres casos.

- **G1 — extensao temporal (fora da amostra em TEMPO), 6 instantes.** `2026-08-25T06:00:00Z`,
  `2026-08-25T12:00:00Z`, `2026-08-25T18:00:00Z`, `2026-08-26T00:00:00Z`,
  `2026-08-26T06:00:00Z`, `2026-08-26T12:00:00Z`. Principio: continua a cadencia de 6 h da
  grade secundaria a partir do primeiro passo DEPOIS do ultimo instante dela
  (`2026-08-25T00:00Z`), e para no ultimo passo de 6 h inteiro antes do fim do dado
  (`2026-08-26T14:05:36.457Z`, o evento mais recente da cadeia congelada). Nenhum instante foi
  escolhido pelo valor que produz;
- **G2 — fase deslocada (mesmo regime, instante nunca visitado), 5 instantes.**
  `2026-08-20T15:00:00Z`, `2026-08-21T15:00:00Z`, `2026-08-22T15:00:00Z`,
  `2026-08-23T15:00:00Z`, `2026-08-24T15:00:00Z`. Principio: os MESMOS dias e o MESMO passo de
  24 h da grade primaria, com a fase deslocada em +3 h — fora da rede de 6 h (`00/06/12/18`) em
  que a grade secundaria vive, logo nunca avaliada. G2 isola o efeito do INSTANTE do efeito do
  REGIME: se o veredito de G2 diferir do da primaria, a diferenca e da fase e nao do periodo;
- **G3 — varredura densa em fase nao-visitada, 26 instantes.** `03:00Z`, `09:00Z`, `15:00Z` e
  `21:00Z` de cada dia, de `2026-08-20T03:00:00Z` a `2026-08-26T09:00:00Z`. Principio: e o
  conjunto MAXIMO sobre a rede de 6 h deslocada de +3 h que cabe dentro do dado e nao toca
  nenhum instante definidor. **G2 esta contido em G3** — declaro em vez de apresentar duas
  grades como se fossem independentes, que e o defeito que `RC-T-107` achado 1 mede contra o
  par (oito pontos, grade primaria);
- **S1 a S22 — familia deslizante, 22 grades de 5 instantes cada.** `S_k` = os instantes de
  indice `k` a `k+4` de G3, na ordem cronologica acima, para `k` de 1 a 22. Principio: 5
  instantes e exatamente a cardinalidade da grade primaria, contra a qual `Q` foi definida,
  entao cada `S_k` e comparavel a ela celula a celula. **As 22 janelas se sobrepoem e NAO sao
  independentes** — 4 dos 5 instantes sao comuns a janelas vizinhas. Elas existem para dar
  massa a busca por uma grade em que o argmax caia acima do corte, e nao para produzir um
  "22 de 22" que soe como replicacao. Reporte-as como uma familia, com o numero de janelas
  DISTINTAS em que o argmax mudou, e nunca como 22 medicoes independentes.

Para cada grade: `s = media_recente_horas` sobre o estado que e `vazao.gargalo` NAQUELE
instante (leitura "top-1 movel" de `RES-T-106` secao 1.6, que e a que o codigo publicado le);
`Q(W) = P75/P25` por interpolacao linear tipo 7 (`RES-T-107` secao 1.3, formula fechada
integral la), sobre os instantes com `n >= 1`; `C2` admite `W` se
`mediana_t [n(W,t) / passagens(W,t)] <= 0,50` (`RES-T-106` secao 1.4). Reporte tambem, em
cada grade, quais `W` a guarda de `RES-T-106` secao 1.4 reprova, e marque `W = 0,5d` em toda
tabela em que ele aparecer, como `RC-T-106` achado 3 obriga.

GROUND TRUTH, OBRIGATORIO E NO OUTPUT (papel, secao 3). Seu programa **comeca** reproduzindo,
a partir da cadeia congelada de "Dados transcritos 2" e de mais nada, a grade primaria ja
publicada, e imprime a comparacao celula a celula:

- de `RES-T-106` secao 4 e de "Dados transcritos 3": a sequencia de estados
  `criada / criada / criada / contexto_pendente / contexto_pendente`; `n` por instante nos sete
  `W`; a coluna `cobertura mediana` `0,000 / 0,059 / 0,198 / 0,287 / 0,450 / 0,554 / 0,871`; e
  `A(W)` `3,2 / 2,7 / 8,2 / 9,1 / 1,8 / 2,0 / 2,5`;
- de `RES-T-107` secao 3.2: `Q(W)` `1,71 / 1,74 / 3,75 / 3,13 / 1,07 / 1,60 / 2,15` e `m`
  `2 / 3 / 4 / 5 / 5 / 5 / 5`.

**Declaro, para que voce nao interprete um sucesso como confirmacao independente:** eu ja rodei
esta verificacao na montagem, sobre a grade primaria e so sobre ela, e ela passa — ver a secao
"Verificacao de integridade da montagem". Se a SUA reproducao falhar, o defeito esta na sua
reimplementacao, nao na cadeia congelada; se falhar de um jeito que voce nao consiga atribuir,
isso e anomalia do papel secao 7 e vem ANTES de qualquer resultado. Falhou a verificacao,
nenhum resultado do programa vale.

OS CONTROLES, PRE-REGISTRADOS. Sem eles a tarefa nao decide nada, porque `RC-T-113` achado 2 ja
tem uma explicacao mais barata do que qualquer coisa que ela possa achar.

- **N0 — controle de estrutura, dedutivo e sem seed.** Em cada uma das 25 grades, reporte duas
  posicoes no eixo `W` ordenado `0,5 < 1 < 2 < 3 < 5 < 7 < 10`: o indice do argmax de `Q`, e o
  indice do CORTE de `C2` (o maior `W` admissivel, dado que a monotonia da cobertura em `W`
  forca o admissivel a ser um prefixo). Se em toda grade o corte estiver a direita do argmax,
  `L3 = identica` e **consequencia deduzida**, e nao achado empirico. Reporte tambem se a
  monotonia da cobertura em `W` de fato vale em cada grade medida, em vez de supo-la: se
  falhar em alguma, isso e anomalia e vale mais que o resto da tarefa;
- **N1 — modelo nulo por permutacao de rotulo, com PODER medido (papel, secao 4; `OP-118`).**
  Em cada grade, embaralhe os sete valores `s(W,t)` ENTRE os `W`, dentro de cada instante `t`
  separadamente — o que preserva a marginal por instante e destroi so a associacao entre `W` e
  a grandeza. Mantenha `C2` calculado sobre a cobertura REAL, nao permutada: e a estrutura de
  `C2` que esta sob teste. Recompute `Q` e o argmax. **20 seeds no minimo**, reportando
  `<theta> +/- sigma` mais min e max, com `theta` = fracao de seeds em que o argmax cai num `W`
  que `C2` reprova. Essa fracao E O PODER do teste: se sob o nulo o argmax quase nunca cai
  acima do corte, entao "nunca cai" no dado real NAO e evidencia de nada, e a tarefa tem de
  dizer isso na classificacao. Declare antes de rodar qual valor de `theta` voce considera
  poder suficiente. O piso de 20 seeds resolve no maximo o percentil 95 (papel, secao 4): se o
  seu limiar de poder exigir p99, 20 seeds nao bastam e voce tem de subir o numero ANTES de
  rodar, nao depois;
- **os controles de dependencia do papel secao 4** (shuffle, jitter, sensibilidade a binning)
  **nao se aplicam**: nao ha medicao de dependencia aqui — nem correlacao, nem informacao
  mutua, nem R2, nem qui-quadrado. Diga isso na entrega em vez de omitir.

O QUE JA E SABIDO, E QUE VOCE NAO PODE APRESENTAR COMO ACHADO NOVO. Em tres grades ja medidas o
argmax de `Q` e admissivel por `C2`: primaria (`2d`, `RES-T-113` secao 4.1), oito pontos (`1d`,
secao 4.2, nos tres casos do bracket) e secundaria (`2d`, `RC-T-113` achado 3, que corrige
`RES-T-113` e mede que a cobertura mediana da secundaria ESTA publicada em `varredura_w.txt` —
"Dados transcritos 3" desta montagem — como
`0.030 / 0.059 / 0.198 / 0.287 / 0.450 / 0.554 / 0.871`, admitindo `0,5; 1; 2; 3; 5`). Essas
tres nao contam entre as 25: elas sao o ponto de partida, e o criterio de morte pergunta se
existe ALGUMA grade nova em que o argmax deixe de ser admissivel.

O QUE O REGISTRO LEGADO OBRIGA VOCE A TRATAR. O portao de precedencia (secao propria abaixo)
nao achou colisao de objeto, mas achou quatro licoes de metodo registradas contra o metodo
desta tarefa em particular, e as quatro sao vinculantes:

- **`R-13`, retratado em 06/jun** — uma formula "sobreviveu a 5 predicoes cegas out-of-sample
  com erro zero" e ainda assim era identidade formal vazia: *"nenhum controle estatistico pega
  erro semantico"*. T-114 e inteiramente um argumento out-of-sample. Concordancia fora da
  amostra NAO e evidencia contra a explicacao estrutural de `RC-T-113` achado 2, e a entrega
  tem de dizer isso explicitamente na classificacao;
- **`C-043`, confirmado, com `RC-C-043` achado 3 aberto** — o registro anota que *"a extensao de
  x = 10^9 decide o sinal e nao foi declarada como criterio previo"*. Aqui a extensao para
  novos instantes e exatamente o instrumento; por isso as grades estao fechadas ACIMA, antes de
  qualquer numero, e por isso acrescentar grade depois seria o mesmo defeito;
- **`R-08`, retratado em 16/mai** — *"Drift ln(x) + confirmation bias"*: a medida de dispersao
  foi escolhida por confirmar a hipotese de quem a escolheu. Aqui as leituras e o desempate
  estao fixados antes;
- **`R-01`, retratado em mai** — *"delta > 0 e vies de selecao"* era, medido, `delta_selecao = 0`
  exato: o efeito aparente de selecao era artefato de `floor()` e de `p` impar. E a mesma forma
  da explicacao rival de `RC-T-113` achado 2, e o registro ja pagou por ela uma vez.

ANOMALIA CONHECIDA, A TRATAR E NAO A REDESCOBRIR (`OP-450`, aberta). `C2` da a nota MAXIMA a
janela vazia: na grade primaria, `W = 0,5d` recebe `cobertura mediana 0,000` porque `n = 0` em
tres dos cinco instantes, e a guarda da mesma secao 1.4 de `RES-T-106` reprova esse mesmo `W`
por `m = 2`. `C2` so tem teto, nao tem piso. Nas grades novas isso pode se repetir e pode
inclusive PRODUZIR um argmax admissivel por vacuidade. Marque toda vez que um `W` for admitido
por `C2` com `n = 0` em algum instante, e **nao proponha o conserto** (um `C2` de duas caudas):
a decisao e de outra tarefa, e `OP-450` ja esta na fila.

SE O CRITERIO DE MORTE DISPARAR, o papel secao 8 e o rito valem: entregue em
`resultado_entregue`, declare que a medicao disparou, e deixe o `revisor-critico` praticar a
transicao terminal com `--por-criterio-de-morte`. O proprio enunciado da tarefa diz que o
registro da falha e o argumento a favor de embutir a admissibilidade em `Q`; **nao tire essa
conclusao**, porque promove decisao de arquitetura e isso e de outro papel. Registre a
medicao e pare ali.

### Dados transcritos 1 — `replay.js` de T-106, integral e verbatim

Fonte: `research/tarefas/T-106/outbox/codigo/replay.js`, `sha256 dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a`, 7.260 B, lido nesta montagem em 2026-08-26. Verbatim, byte a byte: nenhuma linha do arquivo comeca por `## ` (conferido). **Use apenas `vazaoAsOf`, `mediana`, `horas` e `GRADE_W`.** `carregarCadeias`, `grade` e `main` leem o repositorio VIVO e estao fora do escopo da etapa 1 — as grades desta tarefa nao sao as de `grade()`, e a entrada e a cadeia congelada abaixo.

```js
#!/usr/bin/env node
"use strict";
// Replay as-of da vazao — T-106.
//
// Por que existe: RC-T-072 achado 3 mediu que o replay que produziu RES-T-072 secoes 4 a 9
// "nao esta no repositorio nem na entrega", e que reimplementa-lo custou ~40 linhas. Este
// arquivo e a resposta: a allowlist da outbox de T-106 foi ampliada para receber
// `codigo/replay.js` para que o proximo a medir nao reimplemente o instrumento de novo.
//
// O que faz: para um instante T, descarta todo evento com `ocorrido_em > T`, deriva o status
// de cada tarefa do ultimo evento sobrevivente, e reproduz o laco de `medirVazao`
// (research/ferramentas/retrospectiva.js:97-160) com `agora = T`. Le a cadeia de eventos pela
// funcao `readEvents` da propria `research/ferramentas/tarefas.js`, que e a mesma entrada de
// `medirVazao`. Nao le documento nenhum, nao escreve nada, nao usa rede.
//
// Diferencas deliberadas em relacao a `medirVazao`, todas ADITIVAS (nenhuma altera as
// grandezas publicadas):
//   - varre varios `W` na mesma passada, em vez do unico `JANELA_RECENTE_MS`;
//   - guarda o VETOR dos `dt` da janela, e nao so a soma, para poder devolver mediana e
//     maximo (a forma que RC-T-072 achado 1 propoe como menor conserto);
//   - separa `aberto_ms` / `abertas` dentro da soma cumulativa, para poder devolver tambem a
//     razao simetrica que RC-T-072 achado 2 propoe (denominador so de passagens fechadas).
//
// Uso:
//   node replay.js --root research/tarefas --em 2026-08-20T12:00:00Z [--json]
//   node replay.js --root research/tarefas --grade primaria|secundaria [--json]

const path = require("path");

const HORA = 3_600_000;
const DIA = 24 * HORA;
const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);
// Mesmo arredondamento de retrospectiva.js:82, para que a comparacao case a case seja possivel.
const horas = (ms) => Math.round((ms / HORA) * 10) / 10;

function mediana(v) {
  if (!v.length) return null;
  const s = [...v].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

// Grade de W pre-registrada em RES-T-106 secao 1.3.1 (identica a de RES-T-072 secao 5).
const GRADE_W = [0.5, 1, 2, 3, 5, 7, 10];

function grade(nome) {
  if (nome === "primaria") {
    // RES-T-106 secao 1.3.2 — 12:00Z de 20 a 24/ago, passo 1d. Mesma grade de RES-T-072 sec. 8.
    return ["2026-08-20", "2026-08-21", "2026-08-22", "2026-08-23", "2026-08-24"]
      .map((d) => `${d}T12:00:00Z`);
  }
  if (nome === "secundaria") {
    // RES-T-106 secao 1.3.3 — de 6 em 6h, 20/ago 00:00Z a 25/ago 00:00Z. So sensibilidade.
    const saida = [];
    for (let t = Date.parse("2026-08-20T00:00:00Z"); t <= Date.parse("2026-08-25T00:00:00Z"); t += 6 * HORA) {
      saida.push(new Date(t).toISOString().replace(".000Z", "Z"));
    }
    return saida;
  }
  throw new Error(`grade desconhecida: ${nome}`);
}

// Carrega a cadeia de eventos uma unica vez. `readEvents` e exportada por tarefas.js.
function carregarCadeias(root, ferramentas) {
  const { listTasks, readEvents } = require(path.resolve(ferramentas, "tarefas.js"));
  const cadeias = [];
  for (const t of listTasks(root)) {
    let ev = [];
    try { ev = readEvents(path.join(path.resolve(root), t.id)); } catch { ev = []; }
    if (!ev.length) continue;
    cadeias.push({
      id: t.id,
      eventos: ev.map((e) => ({ at: Date.parse(e.at), destino: e.payload?.estado_destino || null })),
    });
  }
  return cadeias;
}

// O laco de medirVazao, com `agora = T` e todo evento posterior a T descartado.
function vazaoAsOf(cadeias, T, gradeW = GRADE_W) {
  const janelas = gradeW.map((w) => ({ w, ms: w * DIA }));
  const porEstado = new Map();
  const paradas = [];
  const acc = (estado) => {
    let a = porEstado.get(estado);
    if (!a) {
      a = { estado, total_ms: 0, passagens: 0, aberto_ms: 0, abertas: 0, rec: new Map() };
      for (const j of janelas) a.rec.set(j.w, []);
      porEstado.set(estado, a);
    }
    return a;
  };

  for (const c of cadeias) {
    const ev = c.eventos.filter((e) => Number.isFinite(e.at) && e.at <= T);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      // retrospectiva.js:104 — o intervalo que sai do evento de criacao e atribuido a "criada".
      const estado = i === 0 ? "criada" : ev[i].destino;
      const dt = ev[i + 1].at - ev[i].at;
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const a = acc(estado);
      a.total_ms += dt; a.passagens += 1;
      // retrospectiva.js:117 — janela pelo instante de FECHAMENTO.
      const fim = ev[i + 1].at;
      for (const j of janelas) if (fim > T - j.ms && fim <= T) a.rec.get(j.w).push(dt);
    }
    // Status as-of: o destino do ultimo evento sobrevivente; so o evento de criacao => "criada".
    const status = ev.length === 1 ? "criada" : ev.at(-1).destino;
    const ultimo = ev.at(-1).at;
    if (!status) continue;
    if (!TERMINAIS.has(status)) {
      // retrospectiva.js:127-133 — o intervalo AINDA ABERTO entra na soma cumulativa.
      const aberto = Math.max(0, T - ultimo);
      const a = acc(status);
      a.total_ms += aberto; a.passagens += 1; a.aberto_ms += aberto; a.abertas += 1;
      paradas.push({ id: c.id, estado: status, horas: horas(aberto) });
    }
  }

  paradas.sort((a, b) => b.horas - a.horas);
  const espera = [...porEstado.values()].map((x) => {
    const fechadas = x.passagens - x.abertas;
    const linha = {
      estado: x.estado,
      horas: horas(x.total_ms),
      passagens: x.passagens,
      media_horas: horas(x.total_ms / x.passagens),
      abertas: x.abertas,
      aberto_horas: horas(x.aberto_ms),
      // RC-T-072 achado 2: denominador simetrico, so passagens fechadas.
      media_horas_fechadas: fechadas > 0 ? horas((x.total_ms - x.aberto_ms) / fechadas) : null,
      janela: {},
    };
    for (const j of janelas) {
      const v = x.rec.get(j.w);
      linha.janela[j.w] = {
        n: v.length,
        cobertura: x.passagens ? v.length / x.passagens : null,
        media_recente_horas: v.length ? horas(v.reduce((s, d) => s + d, 0) / v.length) : null,
        // RC-T-072 achado 1, menor conserto: a forma da janela junto com a media.
        mediana_recente_horas: v.length ? horas(mediana(v)) : null,
        max_recente_horas: v.length ? horas(Math.max(...v)) : null,
      };
    }
    return linha;
  }).sort((a, b) => b.horas - a.horas);

  return { em: new Date(T).toISOString(), espera_por_estado: espera, gargalo: espera[0] || null, paradas };
}

function main(argv) {
  const arg = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d; };
  const root = arg("--root", path.join("research", "tarefas"));
  const ferramentas = arg("--ferramentas", path.join("research", "ferramentas"));
  const cadeias = carregarCadeias(root, ferramentas);
  const instantes = argv.includes("--em")
    ? [arg("--em")]
    : grade(arg("--grade", "primaria"));
  const saida = instantes.map((s) => vazaoAsOf(cadeias, Date.parse(s)));
  process.stdout.write(`${JSON.stringify({ tarefas: cadeias.length, instantes: saida }, null, 2)}\n`);
}

if (require.main === module) main(process.argv.slice(2));
module.exports = { GRADE_W, carregarCadeias, grade, horas, mediana, vazaoAsOf };
```

### Dados transcritos 2 — cadeia de eventos congelada, a UNICA entrada do replay

Projecao `(tarefa, ocorrido_em, estado_destino)` de `research/tarefas/*/eventos/*.md`, tomada em 2026-08-26 pelo script de "Dados transcritos 4". `sha256 af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 57.505 B, **1.296 linhas, 114 tarefas**, de `2026-08-11T20:57:50.063Z` a `2026-08-26T14:05:36.457Z`. Uma linha por evento, sem cabecalho, tres campos separados por virgula; o terceiro e vazio no evento de criacao, e `vazaoAsOf` ja trata esse caso (`ev.length === 1` implica `criada`, e o intervalo que sai do evento 0 e atribuido a `criada`). Ordem: por tarefa, e dentro da tarefa por sequencia do evento. Para reconstruir a estrutura que `vazaoAsOf` espera, agrupe por tarefa e mapeie cada linha para `{ at: Date.parse(campo2), destino: campo3 || null }`. **Nenhuma grandeza derivada esta aqui**: e entrada bruta.

```csv
T-001,2026-08-11T20:57:50.063Z,
T-001,2026-08-12T05:01:16.971Z,contexto_pendente
T-001,2026-08-12T05:10:34.102Z,montando_contexto
T-001,2026-08-12T13:50:36.652Z,bloqueada
T-001,2026-08-12T13:55:36.778Z,cancelada
T-002,2026-08-11T20:57:50.148Z,
T-002,2026-08-12T15:05:44.415Z,contexto_pendente
T-002,2026-08-12T15:15:03.125Z,montando_contexto
T-002,2026-08-12T15:15:46.502Z,bloqueada
T-002,2026-08-12T22:28:07.632Z,cancelada
T-003,2026-08-11T20:57:50.232Z,
T-003,2026-08-12T15:25:22.924Z,contexto_pendente
T-003,2026-08-12T15:29:30.514Z,montando_contexto
T-003,2026-08-12T15:29:38.438Z,bloqueada
T-003,2026-08-12T22:28:07.671Z,cancelada
T-004,2026-08-11T20:57:50.322Z,
T-004,2026-08-12T22:28:07.727Z,contexto_pendente
T-004,2026-08-12T22:28:07.754Z,montando_contexto
T-004,2026-08-12T22:28:07.782Z,bloqueada
T-004,2026-08-12T22:28:07.809Z,cancelada
T-005,2026-08-11T20:57:50.406Z,
T-005,2026-08-12T22:28:07.862Z,contexto_pendente
T-005,2026-08-12T22:28:07.874Z,montando_contexto
T-005,2026-08-12T22:28:07.900Z,bloqueada
T-005,2026-08-12T22:28:07.918Z,cancelada
T-006,2026-08-11T20:57:50.492Z,
T-006,2026-08-12T22:28:07.972Z,contexto_pendente
T-006,2026-08-12T22:28:07.998Z,montando_contexto
T-006,2026-08-12T22:28:08.021Z,bloqueada
T-006,2026-08-12T22:28:08.050Z,cancelada
T-007,2026-08-11T20:57:50.569Z,
T-007,2026-08-12T22:28:08.095Z,contexto_pendente
T-007,2026-08-12T22:28:08.122Z,montando_contexto
T-007,2026-08-12T22:28:08.147Z,bloqueada
T-007,2026-08-12T22:28:08.178Z,cancelada
T-008,2026-08-12T03:18:31.581Z,
T-008,2026-08-12T03:44:14.772Z,contexto_pendente
T-008,2026-08-12T03:44:38.360Z,montando_contexto
T-008,2026-08-12T03:46:12.887Z,contexto_pronto
T-008,2026-08-12T03:46:12.906Z,reivindicada
T-008,2026-08-12T03:46:12.925Z,executando
T-008,2026-08-12T03:46:24.420Z,resultado_entregue
T-008,2026-08-12T03:55:59.527Z,em_revisao
T-008,2026-08-12T03:55:59.575Z,concluida
T-009,2026-08-12T03:18:31.609Z,
T-009,2026-08-12T03:44:38.415Z,contexto_pendente
T-009,2026-08-12T03:44:38.448Z,montando_contexto
T-009,2026-08-12T03:46:24.797Z,contexto_pronto
T-009,2026-08-12T03:46:24.813Z,reivindicada
T-009,2026-08-12T03:46:24.831Z,executando
T-009,2026-08-12T03:46:24.845Z,resultado_entregue
T-009,2026-08-12T03:55:59.614Z,em_revisao
T-009,2026-08-12T03:55:59.642Z,concluida
T-010,2026-08-12T03:18:31.638Z,
T-010,2026-08-12T03:44:38.503Z,contexto_pendente
T-010,2026-08-12T03:44:38.532Z,montando_contexto
T-010,2026-08-12T03:45:16.735Z,contexto_pronto
T-010,2026-08-12T03:45:16.755Z,reivindicada
T-010,2026-08-12T03:46:24.859Z,executando
T-010,2026-08-12T03:46:24.873Z,resultado_entregue
T-010,2026-08-12T03:55:59.673Z,em_revisao
T-010,2026-08-12T03:55:59.711Z,concluida
T-011,2026-08-12T03:18:31.709Z,
T-011,2026-08-12T03:44:38.593Z,contexto_pendente
T-011,2026-08-12T03:44:38.617Z,montando_contexto
T-011,2026-08-12T03:45:17.055Z,contexto_pronto
T-011,2026-08-12T03:45:17.069Z,reivindicada
T-011,2026-08-12T03:46:24.891Z,executando
T-011,2026-08-12T03:46:24.905Z,resultado_entregue
T-011,2026-08-12T03:55:59.737Z,em_revisao
T-011,2026-08-12T03:55:59.769Z,concluida
T-012,2026-08-12T03:18:31.728Z,
T-012,2026-08-12T03:44:38.672Z,contexto_pendente
T-012,2026-08-12T03:44:38.709Z,montando_contexto
T-012,2026-08-12T03:45:17.430Z,contexto_pronto
T-012,2026-08-12T03:45:17.449Z,reivindicada
T-012,2026-08-12T03:46:24.932Z,executando
T-012,2026-08-12T03:46:24.944Z,resultado_entregue
T-012,2026-08-12T03:55:59.804Z,em_revisao
T-012,2026-08-12T03:55:59.830Z,concluida
T-013,2026-08-12T03:18:31.757Z,
T-013,2026-08-12T03:44:38.757Z,contexto_pendente
T-013,2026-08-12T03:44:38.784Z,montando_contexto
T-013,2026-08-12T03:45:17.780Z,contexto_pronto
T-013,2026-08-12T03:45:17.793Z,reivindicada
T-013,2026-08-12T03:46:24.959Z,executando
T-013,2026-08-12T03:46:24.971Z,resultado_entregue
T-013,2026-08-12T03:55:59.855Z,em_revisao
T-013,2026-08-12T03:55:59.896Z,concluida
T-014,2026-08-12T03:18:31.790Z,
T-014,2026-08-12T03:44:38.838Z,contexto_pendente
T-014,2026-08-12T03:44:38.863Z,montando_contexto
T-014,2026-08-12T03:45:18.105Z,contexto_pronto
T-014,2026-08-12T03:45:18.118Z,reivindicada
T-014,2026-08-12T03:46:24.989Z,executando
T-014,2026-08-12T03:46:25.002Z,resultado_entregue
T-014,2026-08-12T03:55:59.932Z,em_revisao
T-014,2026-08-12T03:55:59.957Z,concluida
T-015,2026-08-12T03:18:31.818Z,
T-015,2026-08-12T03:44:38.917Z,contexto_pendente
T-015,2026-08-12T03:44:38.948Z,montando_contexto
T-015,2026-08-12T03:45:18.402Z,contexto_pronto
T-015,2026-08-12T03:45:18.414Z,reivindicada
T-015,2026-08-12T03:46:25.016Z,executando
T-015,2026-08-12T03:46:25.028Z,resultado_entregue
T-015,2026-08-12T03:55:59.990Z,em_revisao
T-015,2026-08-12T03:56:00.018Z,concluida
T-016,2026-08-12T13:54:51.127Z,
T-016,2026-08-12T22:28:08.227Z,contexto_pendente
T-016,2026-08-12T22:28:08.250Z,montando_contexto
T-016,2026-08-12T22:28:08.279Z,bloqueada
T-016,2026-08-12T22:28:08.301Z,cancelada
T-017,2026-08-12T13:55:08.845Z,
T-017,2026-08-12T22:28:08.355Z,contexto_pendente
T-017,2026-08-12T22:28:08.388Z,montando_contexto
T-017,2026-08-12T22:28:08.411Z,bloqueada
T-017,2026-08-12T22:28:08.440Z,cancelada
T-018,2026-08-12T13:55:08.964Z,
T-018,2026-08-12T22:28:08.494Z,contexto_pendente
T-018,2026-08-12T22:28:08.528Z,montando_contexto
T-018,2026-08-12T22:28:08.550Z,bloqueada
T-018,2026-08-12T22:28:08.583Z,cancelada
T-019,2026-08-12T13:55:28.441Z,
T-019,2026-08-12T22:28:08.634Z,contexto_pendente
T-019,2026-08-12T22:28:08.659Z,montando_contexto
T-019,2026-08-12T22:28:08.684Z,bloqueada
T-019,2026-08-12T22:28:08.709Z,cancelada
T-020,2026-08-12T13:55:28.561Z,
T-020,2026-08-12T22:28:08.757Z,contexto_pendente
T-020,2026-08-12T22:28:08.774Z,montando_contexto
T-020,2026-08-12T22:28:08.799Z,bloqueada
T-020,2026-08-12T22:28:08.824Z,cancelada
T-021,2026-08-12T22:28:07.649Z,
T-021,2026-08-14T13:05:31.977Z,contexto_pendente
T-021,2026-08-14T13:08:40.024Z,montando_contexto
T-021,2026-08-14T13:13:06.388Z,contexto_pronto
T-021,2026-08-14T13:25:22.458Z,reivindicada
T-021,2026-08-14T13:30:08.090Z,executando
T-021,2026-08-14T13:30:15.499Z,resultado_entregue
T-021,2026-08-14T13:48:52.969Z,em_revisao
T-021,2026-08-14T13:58:58.993Z,em_conformidade
T-021,2026-08-14T15:05:33.251Z,concluida
T-022,2026-08-12T22:28:07.706Z,
T-022,2026-08-14T15:25:24.535Z,contexto_pendente
T-022,2026-08-14T15:30:06.951Z,montando_contexto
T-022,2026-08-14T15:34:46.333Z,contexto_pronto
T-022,2026-08-14T15:48:50.864Z,reivindicada
T-022,2026-08-14T15:52:05.989Z,executando
T-022,2026-08-14T15:56:25.929Z,resultado_entregue
T-022,2026-08-14T17:05:40.898Z,em_revisao
T-022,2026-08-14T17:20:22.813Z,em_conformidade
T-022,2026-08-14T17:25:25.490Z,concluida
T-023,2026-08-12T22:28:07.839Z,
T-023,2026-08-14T17:48:53.559Z,contexto_pendente
T-023,2026-08-14T17:53:36.593Z,montando_contexto
T-023,2026-08-14T17:58:31.095Z,contexto_pronto
T-023,2026-08-14T19:05:35.251Z,reivindicada
T-023,2026-08-14T19:06:51.915Z,executando
T-023,2026-08-14T19:11:58.625Z,resultado_entregue
T-023,2026-08-14T19:25:25.060Z,em_revisao
T-023,2026-08-14T19:34:11.351Z,em_conformidade
T-023,2026-08-14T19:48:53.796Z,concluida
T-024,2026-08-12T22:28:07.946Z,
T-024,2026-08-14T21:05:34.351Z,contexto_pendente
T-024,2026-08-14T21:10:29.735Z,montando_contexto
T-024,2026-08-14T21:16:56.264Z,contexto_pronto
T-024,2026-08-14T21:25:27.522Z,reivindicada
T-024,2026-08-14T21:30:15.175Z,executando
T-024,2026-08-14T21:30:25.091Z,resultado_entregue
T-024,2026-08-14T21:48:54.967Z,em_revisao
T-024,2026-08-14T21:57:48.205Z,em_conformidade
T-024,2026-08-14T23:05:36.282Z,concluida
T-025,2026-08-12T22:28:08.073Z,
T-025,2026-08-14T22:51:58.272Z,contexto_pendente
T-025,2026-08-14T22:51:58.290Z,montando_contexto
T-025,2026-08-14T22:51:58.312Z,bloqueada
T-025,2026-08-14T22:51:58.338Z,cancelada
T-026,2026-08-12T22:28:08.201Z,
T-026,2026-08-14T22:51:58.390Z,contexto_pendente
T-026,2026-08-14T22:51:58.412Z,montando_contexto
T-026,2026-08-14T22:51:58.431Z,bloqueada
T-026,2026-08-14T22:51:58.449Z,cancelada
T-027,2026-08-12T22:28:08.331Z,
T-027,2026-08-14T22:51:58.490Z,contexto_pendente
T-027,2026-08-14T22:51:58.508Z,montando_contexto
T-027,2026-08-14T22:51:58.536Z,bloqueada
T-027,2026-08-14T22:51:58.553Z,cancelada
T-028,2026-08-12T22:28:08.472Z,
T-028,2026-08-14T22:51:58.585Z,contexto_pendente
T-028,2026-08-14T22:51:58.604Z,montando_contexto
T-028,2026-08-14T22:51:58.622Z,bloqueada
T-028,2026-08-14T22:51:58.641Z,cancelada
T-029,2026-08-12T22:28:08.611Z,
T-029,2026-08-14T22:51:58.684Z,contexto_pendente
T-029,2026-08-14T22:51:58.720Z,montando_contexto
T-029,2026-08-14T22:51:58.745Z,bloqueada
T-029,2026-08-14T22:51:58.763Z,cancelada
T-030,2026-08-12T22:28:08.735Z,
T-030,2026-08-14T22:51:58.797Z,contexto_pendente
T-030,2026-08-14T22:51:58.820Z,montando_contexto
T-030,2026-08-14T22:51:58.842Z,bloqueada
T-030,2026-08-14T22:51:58.868Z,cancelada
T-031,2026-08-12T22:28:08.850Z,
T-031,2026-08-14T22:51:58.916Z,contexto_pendente
T-031,2026-08-14T22:51:58.933Z,montando_contexto
T-031,2026-08-14T22:51:58.959Z,bloqueada
T-031,2026-08-14T22:51:58.978Z,cancelada
T-032,2026-08-12T22:30:43.820Z,
T-032,2026-08-13T01:02:19.840Z,contexto_pendente
T-032,2026-08-13T01:03:14.537Z,montando_contexto
T-032,2026-08-13T01:04:45.894Z,bloqueada
T-032,2026-08-13T01:16:49.687Z,contexto_pendente
T-032,2026-08-13T01:16:49.796Z,montando_contexto
T-032,2026-08-13T01:16:50.308Z,contexto_pronto
T-032,2026-08-13T01:21:01.905Z,reivindicada
T-032,2026-08-13T01:25:10.321Z,executando
T-032,2026-08-13T01:29:31.176Z,resultado_entregue
T-032,2026-08-13T22:38:18.868Z,em_revisao
T-032,2026-08-13T22:49:46.809Z,falhou
T-033,2026-08-12T22:30:43.860Z,
T-033,2026-08-14T00:30:54.840Z,contexto_pendente
T-033,2026-08-14T00:36:53.848Z,montando_contexto
T-033,2026-08-14T00:41:05.950Z,contexto_pronto
T-033,2026-08-14T01:29:56.215Z,reivindicada
T-033,2026-08-14T03:23:42.596Z,executando
T-033,2026-08-14T03:34:14.476Z,resultado_entregue
T-033,2026-08-14T12:37:53.357Z,em_revisao
T-033,2026-08-14T12:37:55.903Z,em_conformidade
T-033,2026-08-14T12:37:56.274Z,concluida
T-034,2026-08-12T22:30:43.907Z,
T-034,2026-08-14T23:25:26.789Z,contexto_pendente
T-034,2026-08-14T23:39:53.940Z,montando_contexto
T-034,2026-08-14T23:40:45.940Z,contexto_pronto
T-034,2026-08-14T23:48:43.536Z,reivindicada
T-034,2026-08-14T23:49:42.288Z,executando
T-034,2026-08-15T00:07:00.282Z,resultado_entregue
T-034,2026-08-15T03:53:05.751Z,em_revisao
T-034,2026-08-16T13:31:23.087Z,em_conformidade
T-034,2026-08-17T00:51:01.194Z,concluida
T-035,2026-08-14T22:51:58.368Z,
T-035,2026-08-14T23:48:57.027Z,contexto_pendente
T-035,2026-08-14T23:58:03.686Z,montando_contexto
T-035,2026-08-14T23:58:34.685Z,contexto_pronto
T-035,2026-08-15T05:05:38.587Z,reivindicada
T-035,2026-08-15T05:12:02.159Z,executando
T-035,2026-08-15T05:12:12.533Z,resultado_entregue
T-035,2026-08-15T05:25:29.893Z,em_revisao
T-035,2026-08-15T05:32:59.072Z,em_conformidade
T-035,2026-08-15T05:52:46.128Z,concluida
T-036,2026-08-14T22:51:58.472Z,
T-036,2026-08-15T00:53:09.315Z,contexto_pendente
T-036,2026-08-15T00:53:09.424Z,montando_contexto
T-036,2026-08-15T03:55:21.975Z,contexto_pronto
T-036,2026-08-15T07:05:39.026Z,reivindicada
T-036,2026-08-15T07:06:50.407Z,executando
T-036,2026-08-15T07:09:58.732Z,resultado_entregue
T-036,2026-08-15T07:25:30.770Z,em_revisao
T-036,2026-08-15T07:34:18.767Z,em_conformidade
T-036,2026-08-15T07:54:30.416Z,concluida
T-037,2026-08-14T22:51:58.571Z,
T-037,2026-08-15T03:59:15.999Z,contexto_pendente
T-037,2026-08-15T03:59:16.109Z,montando_contexto
T-037,2026-08-15T04:01:29.646Z,contexto_pronto
T-037,2026-08-15T09:05:40.669Z,reivindicada
T-037,2026-08-15T09:07:35.268Z,executando
T-037,2026-08-15T09:12:21.566Z,resultado_entregue
T-037,2026-08-15T09:25:33.801Z,em_revisao
T-037,2026-08-15T09:38:05.879Z,em_conformidade
T-037,2026-08-15T11:53:11.007Z,concluida
T-038,2026-08-14T22:51:58.672Z,
T-038,2026-08-15T04:05:27.003Z,contexto_pendente
T-038,2026-08-15T04:05:27.109Z,montando_contexto
T-038,2026-08-15T04:07:12.177Z,contexto_pronto
T-038,2026-08-15T11:05:59.282Z,reivindicada
T-038,2026-08-15T11:08:53.480Z,executando
T-038,2026-08-15T11:17:57.188Z,resultado_entregue
T-038,2026-08-15T11:25:33.594Z,em_revisao
T-038,2026-08-15T21:54:27.191Z,cancelada
T-039,2026-08-14T22:51:58.785Z,
T-039,2026-08-15T04:08:49.330Z,contexto_pendente
T-039,2026-08-15T04:08:49.451Z,montando_contexto
T-039,2026-08-15T04:10:33.933Z,contexto_pronto
T-039,2026-08-15T13:05:44.782Z,reivindicada
T-039,2026-08-15T13:07:34.647Z,executando
T-039,2026-08-15T13:17:02.069Z,resultado_entregue
T-039,2026-08-15T13:25:34.993Z,em_revisao
T-039,2026-08-15T13:33:50.134Z,em_conformidade
T-039,2026-08-15T13:52:37.648Z,concluida
T-040,2026-08-14T22:51:58.899Z,
T-040,2026-08-15T04:11:20.497Z,contexto_pendente
T-040,2026-08-15T04:11:20.620Z,montando_contexto
T-040,2026-08-15T04:13:23.616Z,contexto_pronto
T-040,2026-08-15T15:05:46.377Z,reivindicada
T-040,2026-08-15T15:11:22.892Z,executando
T-040,2026-08-15T15:14:53.700Z,resultado_entregue
T-040,2026-08-15T15:25:34.881Z,em_revisao
T-040,2026-08-16T01:41:52.225Z,em_conformidade
T-040,2026-08-16T01:50:17.367Z,resultado_entregue
T-040,2026-08-16T13:27:24.652Z,em_revisao
T-040,2026-08-16T13:32:13.355Z,bloqueada
T-040,2026-08-19T12:10:00.155Z,contexto_pendente
T-040,2026-08-24T18:24:06.844Z,montando_contexto
T-040,2026-08-24T18:25:55.811Z,bloqueada
T-040,2026-08-25T04:00:31.389Z,contexto_pendente
T-040,2026-08-25T04:00:44.463Z,montando_contexto
T-040,2026-08-25T04:02:40.775Z,contexto_pronto
T-040,2026-08-25T21:42:44.586Z,reivindicada
T-040,2026-08-25T21:47:51.240Z,executando
T-040,2026-08-25T21:48:17.319Z,resultado_entregue
T-040,2026-08-26T04:33:06.651Z,em_revisao
T-040,2026-08-26T04:39:42.197Z,em_conformidade
T-041,2026-08-14T22:51:59.003Z,
T-041,2026-08-15T04:15:17.253Z,contexto_pendente
T-041,2026-08-15T04:15:17.363Z,montando_contexto
T-041,2026-08-15T04:17:28.858Z,contexto_pronto
T-041,2026-08-15T17:05:46.869Z,reivindicada
T-041,2026-08-15T17:07:33.637Z,executando
T-041,2026-08-15T17:17:46.394Z,resultado_entregue
T-041,2026-08-15T17:25:36.675Z,em_revisao
T-041,2026-08-15T17:38:53.910Z,em_conformidade
T-041,2026-08-15T17:55:31.333Z,concluida
T-042,2026-08-15T16:38:07.459Z,
T-042,2026-08-16T01:05:33.084Z,contexto_pendente
T-042,2026-08-16T01:13:18.617Z,montando_contexto
T-042,2026-08-16T01:13:55.281Z,contexto_pronto
T-042,2026-08-16T19:19:35.029Z,reivindicada
T-042,2026-08-16T19:27:09.422Z,executando
T-042,2026-08-16T19:27:16.793Z,resultado_entregue
T-042,2026-08-16T21:08:25.524Z,em_revisao
T-042,2026-08-16T21:18:23.365Z,em_conformidade
T-042,2026-08-17T00:42:12.535Z,concluida
T-043,2026-08-15T16:38:07.495Z,
T-043,2026-08-16T03:05:12.306Z,contexto_pendente
T-043,2026-08-16T03:09:07.824Z,montando_contexto
T-043,2026-08-16T03:19:19.560Z,contexto_pronto
T-043,2026-08-16T19:48:08.613Z,reivindicada
T-043,2026-08-16T20:07:59.483Z,executando
T-043,2026-08-16T20:08:08.428Z,resultado_entregue
T-043,2026-08-16T21:25:41.733Z,em_revisao
T-043,2026-08-16T21:40:55.604Z,em_conformidade
T-043,2026-08-17T00:47:21.194Z,concluida
T-044,2026-08-15T16:38:07.540Z,
T-044,2026-08-16T13:27:21.667Z,contexto_pendente
T-044,2026-08-16T13:38:39.832Z,montando_contexto
T-044,2026-08-16T13:47:34.435Z,contexto_pronto
T-044,2026-08-16T21:48:10.242Z,reivindicada
T-044,2026-08-16T22:00:29.970Z,executando
T-044,2026-08-16T22:00:37.433Z,resultado_entregue
T-044,2026-08-16T23:29:26.433Z,em_revisao
T-044,2026-08-16T23:43:05.975Z,em_conformidade
T-044,2026-08-17T00:48:43.522Z,concluida
T-045,2026-08-15T16:38:07.582Z,
T-045,2026-08-16T19:01:42.379Z,contexto_pendente
T-045,2026-08-16T19:07:26.994Z,montando_contexto
T-045,2026-08-16T19:11:38.509Z,contexto_pronto
T-045,2026-08-16T23:48:15.830Z,reivindicada
T-045,2026-08-16T23:59:18.092Z,executando
T-045,2026-08-16T23:59:29.702Z,resultado_entregue
T-045,2026-08-17T00:32:38.173Z,em_revisao
T-045,2026-08-17T01:06:35.143Z,em_conformidade
T-045,2026-08-17T01:28:13.955Z,resultado_entregue
T-045,2026-08-17T03:04:58.365Z,em_revisao
T-045,2026-08-17T03:07:11.098Z,bloqueada
T-045,2026-08-19T12:10:00.195Z,contexto_pendente
T-045,2026-08-20T03:48:52.596Z,montando_contexto
T-045,2026-08-20T04:15:13.285Z,contexto_pronto
T-045,2026-08-20T04:25:24.103Z,reivindicada
T-045,2026-08-20T04:33:39.769Z,executando
T-045,2026-08-20T04:33:49.290Z,resultado_entregue
T-045,2026-08-20T04:52:44.440Z,em_revisao
T-045,2026-08-20T04:54:27.337Z,em_conformidade
T-045,2026-08-25T03:54:05.021Z,concluida
T-046,2026-08-15T16:38:07.613Z,
T-046,2026-08-17T01:48:36.059Z,contexto_pendente
T-046,2026-08-19T01:25:12.478Z,montando_contexto
T-046,2026-08-19T01:32:50.980Z,contexto_pronto
T-046,2026-08-19T01:48:38.858Z,reivindicada
T-046,2026-08-19T01:56:01.431Z,executando
T-046,2026-08-19T01:56:09.621Z,resultado_entregue
T-046,2026-08-19T03:06:49.194Z,em_revisao
T-046,2026-08-19T03:15:03.491Z,em_conformidade
T-046,2026-08-19T13:28:02.747Z,resultado_entregue
T-046,2026-08-19T15:25:18.197Z,em_revisao
T-046,2026-08-19T15:31:18.771Z,bloqueada
T-046,2026-08-19T23:21:55.120Z,contexto_pendente
T-046,2026-08-20T05:25:27.320Z,montando_contexto
T-046,2026-08-20T05:33:35.528Z,contexto_pronto
T-046,2026-08-20T06:05:35.028Z,reivindicada
T-046,2026-08-20T06:09:35.129Z,executando
T-046,2026-08-20T06:09:48.086Z,resultado_entregue
T-046,2026-08-20T06:25:25.762Z,em_revisao
T-046,2026-08-20T06:58:30.795Z,em_conformidade
T-046,2026-08-24T16:42:11.146Z,concluida
T-047,2026-08-15T16:38:07.648Z,
T-047,2026-08-17T01:49:02.901Z,contexto_pendente
T-047,2026-08-17T01:51:18.365Z,montando_contexto
T-047,2026-08-17T01:55:26.790Z,bloqueada
T-047,2026-08-18T15:29:31.533Z,contexto_pendente
T-047,2026-08-19T23:48:51.025Z,montando_contexto
T-047,2026-08-19T23:54:16.515Z,contexto_pronto
T-047,2026-08-20T01:01:15.458Z,reivindicada
T-047,2026-08-20T01:10:13.169Z,executando
T-047,2026-08-20T01:10:22.820Z,resultado_entregue
T-047,2026-08-20T01:32:15.993Z,em_revisao
T-047,2026-08-20T01:39:44.756Z,em_conformidade
T-047,2026-08-20T01:52:50.166Z,concluida
T-048,2026-08-15T16:38:07.678Z,
T-048,2026-08-17T03:24:45.433Z,contexto_pendente
T-048,2026-08-17T03:27:06.576Z,montando_contexto
T-048,2026-08-17T21:53:47.599Z,bloqueada
T-048,2026-08-18T15:29:31.650Z,contexto_pendente
T-048,2026-08-20T01:01:55.815Z,montando_contexto
T-048,2026-08-25T03:59:53.035Z,contexto_pronto
T-048,2026-08-25T10:05:13.011Z,reivindicada
T-048,2026-08-25T10:15:47.381Z,executando
T-048,2026-08-25T10:15:57.682Z,resultado_entregue
T-048,2026-08-25T10:30:57.310Z,em_revisao
T-048,2026-08-25T11:25:50.178Z,em_conformidade
T-048,2026-08-25T17:51:47.738Z,devolvida
T-048,2026-08-25T18:05:19.067Z,reivindicada
T-048,2026-08-25T18:09:36.484Z,executando
T-048,2026-08-25T18:09:51.994Z,resultado_entregue
T-048,2026-08-25T18:25:08.058Z,em_revisao
T-048,2026-08-25T18:31:06.002Z,em_conformidade
T-048,2026-08-25T18:50:41.660Z,concluida
T-049,2026-08-15T16:38:07.710Z,
T-049,2026-08-17T21:50:47.403Z,contexto_pendente
T-049,2026-08-19T03:49:23.459Z,montando_contexto
T-049,2026-08-19T04:03:19.005Z,contexto_pronto
T-049,2026-08-19T11:39:09.517Z,reivindicada
T-049,2026-08-19T11:49:00.781Z,executando
T-049,2026-08-19T11:49:08.658Z,resultado_entregue
T-049,2026-08-19T12:05:15.286Z,em_revisao
T-049,2026-08-19T12:13:22.382Z,bloqueada
T-049,2026-08-21T03:13:16.941Z,contexto_pendente
T-049,2026-08-25T03:28:27.909Z,montando_contexto
T-049,2026-08-25T03:29:28.697Z,contexto_pronto
T-049,2026-08-25T09:25:02.199Z,reivindicada
T-049,2026-08-25T09:29:34.638Z,bloqueada
T-050,2026-08-15T16:40:11.655Z,
T-050,2026-08-15T21:05:11.837Z,contexto_pendente
T-050,2026-08-15T21:22:28.934Z,montando_contexto
T-050,2026-08-15T21:22:59.627Z,contexto_pronto
T-050,2026-08-16T13:49:07.217Z,reivindicada
T-050,2026-08-16T14:02:49.078Z,executando
T-050,2026-08-16T14:03:00.556Z,resultado_entregue
T-050,2026-08-16T15:08:26.111Z,em_revisao
T-050,2026-08-16T15:21:25.843Z,em_conformidade
T-050,2026-08-16T19:17:01.955Z,resultado_entregue
T-050,2026-08-16T19:24:42.206Z,em_revisao
T-050,2026-08-16T19:27:08.111Z,bloqueada
T-050,2026-08-19T12:10:00.231Z,contexto_pendente
T-050,2026-08-20T01:02:27.589Z,montando_contexto
T-050,2026-08-20T01:08:13.661Z,bloqueada
T-050,2026-08-21T18:18:50.540Z,contexto_pendente
T-050,2026-08-25T03:37:39.456Z,montando_contexto
T-050,2026-08-25T03:40:08.552Z,contexto_pronto
T-050,2026-08-25T05:24:59.838Z,reivindicada
T-050,2026-08-25T05:33:46.059Z,executando
T-050,2026-08-25T05:33:53.445Z,resultado_entregue
T-050,2026-08-25T05:48:28.334Z,em_revisao
T-050,2026-08-25T06:17:02.581Z,em_conformidade
T-051,2026-08-15T21:54:11.831Z,
T-051,2026-08-18T07:25:01.749Z,contexto_pendente
T-051,2026-08-18T07:37:45.278Z,montando_contexto
T-051,2026-08-18T07:40:15.987Z,contexto_pronto
T-051,2026-08-18T07:48:29.074Z,reivindicada
T-051,2026-08-18T07:50:15.902Z,executando
T-051,2026-08-18T07:57:34.385Z,resultado_entregue
T-051,2026-08-18T09:05:11.150Z,em_revisao
T-051,2026-08-18T09:16:20.252Z,em_conformidade
T-051,2026-08-18T09:29:46.657Z,concluida
T-052,2026-08-16T13:35:58.566Z,
T-052,2026-08-17T22:39:27.595Z,contexto_pendente
T-052,2026-08-19T11:48:45.195Z,montando_contexto
T-052,2026-08-19T11:54:33.255Z,bloqueada
T-052,2026-08-19T12:09:11.644Z,contexto_pendente
T-052,2026-08-19T13:05:26.108Z,montando_contexto
T-052,2026-08-19T13:18:15.574Z,contexto_pronto
T-052,2026-08-19T13:48:46.596Z,reivindicada
T-052,2026-08-19T13:59:13.859Z,executando
T-052,2026-08-19T13:59:26.314Z,resultado_entregue
T-052,2026-08-19T15:06:25.313Z,em_revisao
T-052,2026-08-19T15:20:21.913Z,bloqueada
T-052,2026-08-21T03:13:43.701Z,contexto_pendente
T-052,2026-08-21T10:58:26.309Z,montando_contexto
T-052,2026-08-21T11:26:09.497Z,contexto_pronto
T-052,2026-08-21T12:25:29.848Z,reivindicada
T-052,2026-08-21T12:36:54.243Z,executando
T-052,2026-08-21T12:37:13.204Z,resultado_entregue
T-052,2026-08-21T12:57:14.826Z,em_revisao
T-052,2026-08-21T13:02:12.981Z,bloqueada
T-052,2026-08-25T04:03:30.148Z,contexto_pendente
T-052,2026-08-25T04:03:45.830Z,montando_contexto
T-052,2026-08-25T04:04:34.990Z,contexto_pronto
T-052,2026-08-25T07:05:10.957Z,reivindicada
T-052,2026-08-25T07:07:39.707Z,executando
T-052,2026-08-25T07:07:47.608Z,resultado_entregue
T-052,2026-08-25T07:25:02.583Z,em_revisao
T-052,2026-08-25T07:34:35.472Z,em_conformidade
T-052,2026-08-25T13:55:32.976Z,devolvida
T-052,2026-08-25T14:05:13.901Z,reivindicada
T-052,2026-08-25T14:11:26.982Z,executando
T-052,2026-08-25T14:11:51.825Z,resultado_entregue
T-052,2026-08-25T14:30:11.221Z,em_revisao
T-052,2026-08-25T14:31:01.498Z,em_conformidade
T-052,2026-08-25T16:52:30.522Z,concluida
T-053,2026-08-16T15:06:36.122Z,
T-053,2026-08-17T23:49:03.967Z,contexto_pendente
T-053,2026-08-20T03:15:03.762Z,montando_contexto
T-053,2026-08-20T03:33:34.655Z,contexto_pronto
T-053,2026-08-20T03:34:15.480Z,reivindicada
T-053,2026-08-20T04:18:35.817Z,executando
T-053,2026-08-20T04:18:52.014Z,resultado_entregue
T-053,2026-08-20T04:29:35.949Z,em_revisao
T-053,2026-08-20T05:07:23.123Z,em_conformidade
T-053,2026-08-25T03:54:43.345Z,devolvida
T-053,2026-08-25T04:24:59.811Z,reivindicada
T-053,2026-08-25T04:30:09.931Z,executando
T-053,2026-08-25T04:30:24.241Z,resultado_entregue
T-053,2026-08-25T04:50:27.417Z,em_revisao
T-053,2026-08-25T04:50:52.931Z,em_conformidade
T-054,2026-08-16T19:32:14.013Z,
T-054,2026-08-17T22:39:51.457Z,contexto_pendente
T-054,2026-08-17T22:48:14.420Z,montando_contexto
T-054,2026-08-17T22:54:50.573Z,contexto_pronto
T-054,2026-08-17T23:05:54.416Z,reivindicada
T-054,2026-08-18T01:07:09.704Z,executando
T-054,2026-08-18T01:33:20.958Z,resultado_entregue
T-054,2026-08-18T01:58:50.907Z,em_revisao
T-054,2026-08-18T03:27:18.437Z,em_conformidade
T-054,2026-08-18T05:29:34.147Z,concluida
T-055,2026-08-16T19:32:14.045Z,
T-055,2026-08-18T21:25:35.885Z,contexto_pendente
T-055,2026-08-18T21:26:58.468Z,montando_contexto
T-055,2026-08-18T21:33:47.771Z,contexto_pronto
T-055,2026-08-18T21:49:04.109Z,reivindicada
T-055,2026-08-18T21:59:51.071Z,executando
T-055,2026-08-18T21:59:59.106Z,resultado_entregue
T-055,2026-08-18T22:20:59.870Z,em_revisao
T-055,2026-08-18T23:08:55.284Z,bloqueada
T-055,2026-08-19T12:10:00.265Z,contexto_pendente
T-055,2026-08-25T03:41:13.193Z,montando_contexto
T-055,2026-08-25T03:42:14.326Z,contexto_pronto
T-055,2026-08-25T22:25:09.134Z,reivindicada
T-055,2026-08-25T22:40:56.284Z,executando
T-055,2026-08-25T22:41:19.070Z,resultado_entregue
T-055,2026-08-26T04:05:27.130Z,em_revisao
T-055,2026-08-26T05:13:11.506Z,em_conformidade
T-056,2026-08-16T21:25:36.162Z,
T-056,2026-08-17T23:49:36.093Z,contexto_pendente
T-056,2026-08-17T23:55:25.772Z,montando_contexto
T-056,2026-08-18T00:04:09.919Z,contexto_pronto
T-056,2026-08-18T01:25:37.330Z,reivindicada
T-056,2026-08-18T01:33:45.518Z,executando
T-056,2026-08-18T01:33:53.193Z,resultado_entregue
T-056,2026-08-18T03:07:46.677Z,em_revisao
T-056,2026-08-18T03:17:56.701Z,em_conformidade
T-056,2026-08-18T03:52:57.121Z,resultado_entregue
T-056,2026-08-18T05:05:10.063Z,em_revisao
T-056,2026-08-18T05:06:28.706Z,em_conformidade
T-056,2026-08-18T05:55:19.836Z,resultado_entregue
T-056,2026-08-18T05:55:36.515Z,bloqueada
T-056,2026-08-19T12:10:00.299Z,contexto_pendente
T-056,2026-08-24T19:40:48.765Z,montando_contexto
T-056,2026-08-24T19:54:23.675Z,contexto_pronto
T-056,2026-08-24T19:55:09.745Z,reivindicada
T-056,2026-08-24T19:56:00.949Z,executando
T-056,2026-08-24T19:57:56.371Z,resultado_entregue
T-056,2026-08-24T19:58:29.331Z,em_revisao
T-056,2026-08-24T19:59:54.241Z,em_conformidade
T-056,2026-08-24T20:01:43.233Z,concluida
T-057,2026-08-17T00:19:34.417Z,
T-057,2026-08-17T23:25:39.397Z,contexto_pendente
T-057,2026-08-17T23:28:36.657Z,montando_contexto
T-057,2026-08-17T23:31:33.323Z,bloqueada
T-057,2026-08-18T15:29:31.377Z,contexto_pendente
T-057,2026-08-19T15:48:45.371Z,montando_contexto
T-057,2026-08-19T15:52:26.963Z,contexto_pronto
T-057,2026-08-19T17:05:50.422Z,reivindicada
T-057,2026-08-19T17:15:05.213Z,executando
T-057,2026-08-19T17:15:30.719Z,resultado_entregue
T-057,2026-08-19T17:30:38.284Z,em_revisao
T-057,2026-08-19T17:37:33.859Z,em_conformidade
T-057,2026-08-19T17:54:26.609Z,concluida
T-058,2026-08-17T00:26:15.375Z,
T-058,2026-08-18T07:05:10.135Z,contexto_pendente
T-058,2026-08-18T07:10:50.247Z,montando_contexto
T-058,2026-08-18T07:12:01.918Z,bloqueada
T-058,2026-08-19T12:10:29.650Z,cancelada
T-059,2026-08-18T01:58:30.162Z,
T-059,2026-08-18T09:48:33.687Z,contexto_pendente
T-059,2026-08-20T08:49:29.211Z,montando_contexto
T-059,2026-08-20T09:06:31.339Z,contexto_pronto
T-059,2026-08-20T11:25:28.444Z,reivindicada
T-059,2026-08-20T11:37:50.911Z,executando
T-059,2026-08-20T11:38:10.592Z,resultado_entregue
T-059,2026-08-20T12:00:44.781Z,em_revisao
T-059,2026-08-20T12:06:39.113Z,em_conformidade
T-059,2026-08-24T16:49:19.811Z,devolvida
T-059,2026-08-24T16:49:58.231Z,reivindicada
T-059,2026-08-24T16:52:13.711Z,executando
T-059,2026-08-24T16:54:11.138Z,resultado_entregue
T-059,2026-08-24T16:54:48.074Z,em_revisao
T-059,2026-08-24T16:55:34.361Z,em_conformidade
T-059,2026-08-25T03:55:39.954Z,devolvida
T-059,2026-08-25T04:48:26.966Z,reivindicada
T-059,2026-08-25T06:28:19.007Z,executando
T-059,2026-08-25T06:28:32.485Z,resultado_entregue
T-059,2026-08-25T06:48:28.563Z,em_revisao
T-059,2026-08-25T06:51:46.194Z,em_conformidade
T-060,2026-08-18T01:58:30.189Z,
T-060,2026-08-18T09:48:58.461Z,contexto_pendente
T-060,2026-08-18T09:58:54.202Z,montando_contexto
T-060,2026-08-18T10:00:04.617Z,contexto_pronto
T-060,2026-08-18T11:05:10.167Z,reivindicada
T-060,2026-08-18T11:14:57.018Z,executando
T-060,2026-08-18T11:15:07.420Z,resultado_entregue
T-060,2026-08-18T11:29:47.405Z,em_revisao
T-060,2026-08-18T11:39:09.717Z,em_conformidade
T-060,2026-08-18T11:51:54.654Z,concluida
T-061,2026-08-18T03:06:38.106Z,
T-061,2026-08-18T13:05:15.168Z,contexto_pendente
T-061,2026-08-20T14:48:58.828Z,montando_contexto
T-061,2026-08-20T14:57:17.102Z,contexto_pronto
T-061,2026-08-20T16:05:40.274Z,reivindicada
T-061,2026-08-20T18:23:02.907Z,executando
T-061,2026-08-20T18:23:15.808Z,resultado_entregue
T-061,2026-08-20T18:36:19.106Z,em_revisao
T-061,2026-08-20T18:52:12.924Z,em_conformidade
T-061,2026-08-24T17:03:43.176Z,falhou
T-062,2026-08-18T11:29:35.344Z,
T-062,2026-08-18T13:05:52.431Z,contexto_pendente
T-062,2026-08-18T13:09:25.622Z,montando_contexto
T-062,2026-08-18T13:13:38.410Z,contexto_pronto
T-062,2026-08-18T13:25:06.553Z,reivindicada
T-062,2026-08-18T13:33:45.753Z,executando
T-062,2026-08-18T13:33:53.806Z,resultado_entregue
T-062,2026-08-18T13:50:37.159Z,em_revisao
T-062,2026-08-18T14:01:24.482Z,em_conformidade
T-062,2026-08-18T15:08:53.785Z,resultado_entregue
T-062,2026-08-18T15:15:08.293Z,em_revisao
T-062,2026-08-18T15:21:23.886Z,bloqueada
T-062,2026-08-19T12:10:00.335Z,contexto_pendente
T-062,2026-08-24T20:02:43.693Z,montando_contexto
T-062,2026-08-24T20:06:35.746Z,contexto_pronto
T-062,2026-08-24T20:07:08.548Z,reivindicada
T-062,2026-08-24T20:08:05.271Z,executando
T-062,2026-08-24T20:10:00.889Z,resultado_entregue
T-062,2026-08-24T20:10:32.750Z,em_revisao
T-062,2026-08-24T20:11:34.755Z,em_conformidade
T-062,2026-08-24T20:14:03.539Z,concluida
T-063,2026-08-18T11:29:35.365Z,
T-063,2026-08-18T15:25:06.434Z,contexto_pendente
T-063,2026-08-18T15:32:45.424Z,montando_contexto
T-063,2026-08-18T15:38:41.976Z,contexto_pronto
T-063,2026-08-18T15:48:39.987Z,reivindicada
T-063,2026-08-18T18:24:11.519Z,executando
T-063,2026-08-18T18:24:19.644Z,resultado_entregue
T-063,2026-08-18T19:10:31.354Z,em_revisao
T-063,2026-08-18T19:17:48.255Z,em_conformidade
T-063,2026-08-18T19:32:21.063Z,concluida
T-064,2026-08-18T13:50:32.339Z,
T-064,2026-08-18T19:49:05.659Z,contexto_pendente
T-064,2026-08-20T16:49:21.592Z,montando_contexto
T-064,2026-08-20T17:04:09.138Z,contexto_pronto
T-064,2026-08-20T17:05:39.227Z,reivindicada
T-064,2026-08-20T17:18:04.978Z,executando
T-064,2026-08-20T17:18:14.637Z,resultado_entregue
T-064,2026-08-20T17:37:46.548Z,em_revisao
T-064,2026-08-20T17:50:10.362Z,em_conformidade
T-064,2026-08-24T16:58:09.537Z,devolvida
T-064,2026-08-24T16:58:51.319Z,reivindicada
T-064,2026-08-24T16:59:14.882Z,executando
T-064,2026-08-24T17:00:02.858Z,resultado_entregue
T-064,2026-08-24T17:00:42.297Z,em_revisao
T-064,2026-08-24T17:01:41.984Z,em_conformidade
T-064,2026-08-24T17:40:54.254Z,concluida
T-065,2026-08-18T19:07:01.455Z,
T-065,2026-08-18T19:49:35.655Z,contexto_pendente
T-065,2026-08-18T19:56:59.231Z,montando_contexto
T-065,2026-08-18T20:09:52.427Z,contexto_pronto
T-065,2026-08-18T21:05:45.051Z,reivindicada
T-065,2026-08-18T21:52:30.368Z,executando
T-065,2026-08-18T21:52:37.960Z,resultado_entregue
T-065,2026-08-18T22:53:01.748Z,em_revisao
T-065,2026-08-18T23:00:49.328Z,em_conformidade
T-065,2026-08-19T00:02:34.291Z,concluida
T-066,2026-08-18T22:20:29.352Z,
T-066,2026-08-18T23:25:40.584Z,contexto_pendente
T-066,2026-08-20T22:06:19.606Z,montando_contexto
T-066,2026-08-20T22:24:52.547Z,contexto_pronto
T-066,2026-08-20T22:38:05.731Z,reivindicada
T-066,2026-08-20T22:46:55.450Z,executando
T-066,2026-08-20T22:53:26.772Z,resultado_entregue
T-066,2026-08-20T23:14:40.053Z,em_revisao
T-066,2026-08-21T00:52:11.028Z,bloqueada
T-066,2026-08-21T03:13:43.869Z,contexto_pendente
T-066,2026-08-25T03:35:14.379Z,montando_contexto
T-066,2026-08-25T03:36:14.306Z,contexto_pronto
T-066,2026-08-25T15:05:14.733Z,reivindicada
T-066,2026-08-25T15:16:42.149Z,executando
T-066,2026-08-25T15:16:51.077Z,resultado_entregue
T-066,2026-08-25T15:25:06.559Z,em_revisao
T-066,2026-08-25T15:32:24.670Z,bloqueada
T-067,2026-08-18T22:50:18.243Z,
T-067,2026-08-18T23:26:04.436Z,contexto_pendente
T-067,2026-08-18T23:29:46.318Z,montando_contexto
T-067,2026-08-18T23:39:33.873Z,contexto_pronto
T-067,2026-08-19T01:05:36.978Z,reivindicada
T-067,2026-08-19T03:08:14.832Z,executando
T-067,2026-08-19T03:08:24.054Z,resultado_entregue
T-067,2026-08-19T03:28:44.400Z,em_revisao
T-067,2026-08-19T03:41:56.624Z,bloqueada
T-067,2026-08-19T12:10:00.379Z,contexto_pendente
T-067,2026-08-24T20:14:52.277Z,montando_contexto
T-067,2026-08-24T20:16:35.142Z,contexto_pronto
T-067,2026-08-24T20:17:08.333Z,reivindicada
T-067,2026-08-24T20:19:12.183Z,executando
T-067,2026-08-24T20:20:25.269Z,resultado_entregue
T-067,2026-08-24T20:20:58.395Z,em_revisao
T-067,2026-08-24T20:24:49.036Z,bloqueada
T-067,2026-08-24T20:55:20.236Z,contexto_pendente
T-067,2026-08-24T20:56:22.768Z,montando_contexto
T-067,2026-08-24T20:57:52.938Z,contexto_pronto
T-067,2026-08-24T20:59:19.983Z,reivindicada
T-067,2026-08-24T20:59:27.119Z,executando
T-067,2026-08-24T21:00:35.262Z,resultado_entregue
T-067,2026-08-24T21:03:12.454Z,em_revisao
T-067,2026-08-24T21:04:20.891Z,em_conformidade
T-067,2026-08-24T21:08:54.273Z,concluida
T-068,2026-08-19T03:26:38.600Z,
T-068,2026-08-19T03:48:40.337Z,contexto_pendente
T-068,2026-08-21T14:25:58.868Z,montando_contexto
T-068,2026-08-21T14:51:23.789Z,contexto_pronto
T-068,2026-08-21T18:05:43.103Z,reivindicada
T-068,2026-08-21T22:08:12.601Z,executando
T-068,2026-08-21T22:08:23.125Z,resultado_entregue
T-068,2026-08-21T22:35:42.340Z,em_revisao
T-068,2026-08-21T22:49:56.118Z,em_conformidade
T-068,2026-08-24T17:25:54.569Z,devolvida
T-068,2026-08-24T17:26:37.161Z,reivindicada
T-068,2026-08-24T17:27:13.002Z,executando
T-068,2026-08-24T17:27:13.891Z,resultado_entregue
T-068,2026-08-24T17:27:50.236Z,em_revisao
T-068,2026-08-24T17:28:16.953Z,em_conformidade
T-068,2026-08-24T17:35:10.754Z,devolvida
T-068,2026-08-24T17:36:00.416Z,reivindicada
T-068,2026-08-24T17:36:48.169Z,executando
T-068,2026-08-24T17:36:48.969Z,resultado_entregue
T-068,2026-08-24T17:37:22.496Z,em_revisao
T-068,2026-08-24T17:38:06.869Z,em_conformidade
T-068,2026-08-25T03:56:00.444Z,concluida
T-069,2026-08-19T17:29:57.774Z,
T-069,2026-08-19T19:05:28.227Z,contexto_pendente
T-069,2026-08-19T19:07:36.000Z,montando_contexto
T-069,2026-08-19T19:15:51.790Z,contexto_pronto
T-069,2026-08-19T19:25:23.026Z,reivindicada
T-069,2026-08-19T19:38:29.046Z,executando
T-069,2026-08-19T19:38:39.145Z,resultado_entregue
T-069,2026-08-19T19:57:20.504Z,em_revisao
T-069,2026-08-19T21:07:36.674Z,em_conformidade
T-069,2026-08-19T23:16:24.653Z,concluida
T-070,2026-08-19T17:29:57.787Z,
T-070,2026-08-19T21:25:19.330Z,contexto_pendente
T-070,2026-08-19T21:31:14.453Z,montando_contexto
T-070,2026-08-19T21:31:46.816Z,contexto_pronto
T-070,2026-08-19T21:48:48.286Z,reivindicada
T-070,2026-08-19T22:03:04.134Z,executando
T-070,2026-08-19T22:03:10.454Z,resultado_entregue
T-070,2026-08-19T22:56:13.275Z,em_revisao
T-070,2026-08-19T23:09:04.852Z,em_conformidade
T-070,2026-08-19T23:32:03.206Z,concluida
T-071,2026-08-19T22:55:14.036Z,
T-071,2026-08-19T23:21:11.625Z,contexto_pendente
T-071,2026-08-24T20:24:59.630Z,montando_contexto
T-071,2026-08-24T20:36:13.514Z,contexto_pronto
T-071,2026-08-24T20:48:25.805Z,reivindicada
T-071,2026-08-24T20:51:29.047Z,executando
T-071,2026-08-24T20:55:32.913Z,resultado_entregue
T-071,2026-08-24T21:27:13.787Z,em_revisao
T-071,2026-08-24T21:35:09.035Z,falhou
T-072,2026-08-20T01:32:09.409Z,
T-072,2026-08-20T02:05:35.280Z,contexto_pendente
T-072,2026-08-24T21:48:27.242Z,montando_contexto
T-072,2026-08-24T21:55:31.847Z,contexto_pronto
T-072,2026-08-24T22:05:07.877Z,reivindicada
T-072,2026-08-24T22:22:13.320Z,executando
T-072,2026-08-24T22:22:23.421Z,resultado_entregue
T-072,2026-08-24T22:53:33.989Z,em_revisao
T-072,2026-08-25T00:27:41.965Z,bloqueada
T-072,2026-08-25T04:06:01.346Z,contexto_pendente
T-072,2026-08-25T04:06:22.141Z,montando_contexto
T-072,2026-08-25T04:08:27.367Z,contexto_pronto
T-072,2026-08-25T17:07:03.305Z,reivindicada
T-072,2026-08-25T17:11:57.231Z,bloqueada
T-073,2026-08-20T01:32:09.458Z,
T-073,2026-08-20T02:06:12.217Z,contexto_pendente
T-073,2026-08-20T02:08:04.950Z,montando_contexto
T-073,2026-08-20T02:20:27.227Z,contexto_pronto
T-073,2026-08-20T02:25:26.252Z,reivindicada
T-073,2026-08-20T02:38:00.305Z,executando
T-073,2026-08-20T02:38:10.295Z,resultado_entregue
T-073,2026-08-20T02:55:46.649Z,em_revisao
T-073,2026-08-20T03:07:59.273Z,em_conformidade
T-073,2026-08-24T16:33:28.637Z,concluida
T-074,2026-08-20T04:25:47.996Z,
T-074,2026-08-20T04:43:10.282Z,contexto_pendente
T-074,2026-08-25T01:05:07.144Z,montando_contexto
T-074,2026-08-25T01:10:58.254Z,bloqueada
T-074,2026-08-25T04:09:01.402Z,contexto_pendente
T-074,2026-08-25T04:09:01.504Z,montando_contexto
T-074,2026-08-25T04:09:01.600Z,bloqueada
T-074,2026-08-25T16:34:17.676Z,contexto_pendente
T-074,2026-08-25T22:05:18.350Z,montando_contexto
T-074,2026-08-25T22:10:03.883Z,bloqueada
T-074,2026-08-25T22:33:00.322Z,contexto_pendente
T-074,2026-08-26T13:05:47.556Z,montando_contexto
T-074,2026-08-26T13:14:12.908Z,contexto_pronto
T-074,2026-08-26T13:14:22.173Z,reivindicada
T-074,2026-08-26T13:26:52.503Z,executando
T-074,2026-08-26T13:27:06.310Z,resultado_entregue
T-074,2026-08-26T13:53:38.640Z,em_revisao
T-075,2026-08-20T04:25:48.019Z,
T-075,2026-08-20T04:43:34.718Z,contexto_pendente
T-075,2026-08-20T04:52:45.237Z,montando_contexto
T-075,2026-08-20T05:02:12.985Z,contexto_pronto
T-075,2026-08-20T07:05:33.359Z,reivindicada
T-075,2026-08-20T07:15:55.297Z,executando
T-075,2026-08-20T07:16:08.603Z,resultado_entregue
T-075,2026-08-20T07:33:18.071Z,em_revisao
T-075,2026-08-20T07:40:25.036Z,em_conformidade
T-075,2026-08-20T07:55:30.640Z,concluida
T-076,2026-08-20T07:31:29.631Z,
T-076,2026-08-20T08:05:35.712Z,contexto_pendente
T-076,2026-08-20T08:11:44.603Z,montando_contexto
T-076,2026-08-20T08:19:33.420Z,contexto_pronto
T-076,2026-08-20T08:25:26.600Z,reivindicada
T-076,2026-08-20T09:32:04.721Z,executando
T-076,2026-08-20T09:36:14.318Z,resultado_entregue
T-076,2026-08-20T09:55:58.731Z,em_revisao
T-076,2026-08-20T10:08:10.409Z,bloqueada
T-076,2026-08-21T03:12:58.494Z,contexto_pendente
T-076,2026-08-25T03:27:54.580Z,montando_contexto
T-076,2026-08-25T03:27:54.685Z,bloqueada
T-076,2026-08-25T16:34:17.859Z,contexto_pendente
T-076,2026-08-26T02:25:45.796Z,montando_contexto
T-076,2026-08-26T02:35:41.021Z,bloqueada
T-077,2026-08-20T07:31:29.653Z,
T-077,2026-08-20T08:25:55.577Z,contexto_pendente
T-077,2026-08-20T08:32:01.221Z,montando_contexto
T-077,2026-08-20T08:42:35.531Z,contexto_pronto
T-077,2026-08-20T08:48:55.094Z,reivindicada
T-077,2026-08-20T10:42:37.646Z,executando
T-077,2026-08-20T10:42:46.904Z,resultado_entregue
T-077,2026-08-20T11:01:16.713Z,em_revisao
T-077,2026-08-20T11:07:27.303Z,em_conformidade
T-077,2026-08-25T03:55:05.158Z,devolvida
T-077,2026-08-25T05:05:09.200Z,reivindicada
T-077,2026-08-25T05:11:31.069Z,bloqueada
T-078,2026-08-20T10:56:22.866Z,
T-078,2026-08-20T12:25:30.184Z,contexto_pendente
T-078,2026-08-25T03:05:32.252Z,montando_contexto
T-078,2026-08-25T03:20:28.610Z,contexto_pronto
T-078,2026-08-25T03:27:31.566Z,bloqueada
T-078,2026-08-25T16:34:18.009Z,contexto_pendente
T-078,2026-08-25T22:48:40.727Z,montando_contexto
T-079,2026-08-20T11:57:28.050Z,
T-079,2026-08-20T12:25:50.618Z,contexto_pendente
T-079,2026-08-20T12:29:47.279Z,montando_contexto
T-079,2026-08-20T12:40:07.178Z,contexto_pronto
T-079,2026-08-20T12:48:55.859Z,reivindicada
T-079,2026-08-20T14:02:31.525Z,executando
T-079,2026-08-20T14:02:43.177Z,resultado_entregue
T-079,2026-08-20T14:09:39.093Z,em_revisao
T-079,2026-08-20T14:20:22.641Z,em_conformidade
T-079,2026-08-20T14:31:12.731Z,concluida
T-080,2026-08-20T11:57:28.081Z,
T-080,2026-08-20T12:49:30.107Z,contexto_pendente
T-080,2026-08-20T12:59:57.791Z,montando_contexto
T-080,2026-08-20T13:06:46.274Z,contexto_pronto
T-080,2026-08-20T15:05:40.062Z,reivindicada
T-080,2026-08-20T15:21:44.216Z,executando
T-080,2026-08-20T15:21:57.242Z,resultado_entregue
T-080,2026-08-20T15:28:25.079Z,em_revisao
T-080,2026-08-20T15:51:13.392Z,bloqueada
T-080,2026-08-21T03:13:17.080Z,contexto_pendente
T-080,2026-08-25T03:31:26.816Z,montando_contexto
T-080,2026-08-25T03:33:13.064Z,contexto_pronto
T-080,2026-08-25T12:25:03.820Z,reivindicada
T-080,2026-08-25T12:28:45.605Z,executando
T-080,2026-08-25T12:28:56.870Z,resultado_entregue
T-080,2026-08-25T12:48:33.330Z,em_revisao
T-080,2026-08-25T12:58:40.528Z,bloqueada
T-081,2026-08-20T15:27:01.654Z,
T-081,2026-08-20T16:06:29.275Z,contexto_pendente
T-081,2026-08-20T16:09:05.313Z,montando_contexto
T-081,2026-08-20T16:19:50.786Z,contexto_pronto
T-081,2026-08-20T16:25:30.793Z,reivindicada
T-081,2026-08-25T03:57:25.177Z,bloqueada
T-081,2026-08-25T16:34:18.202Z,contexto_pendente
T-081,2026-08-26T02:48:45.445Z,montando_contexto
T-081,2026-08-26T02:57:05.342Z,contexto_pronto
T-081,2026-08-26T02:57:45.950Z,reivindicada
T-081,2026-08-26T03:06:26.379Z,executando
T-081,2026-08-26T03:06:56.966Z,resultado_entregue
T-081,2026-08-26T03:26:37.374Z,em_revisao
T-081,2026-08-26T03:42:02.726Z,em_conformidade
T-081,2026-08-26T04:10:11.804Z,concluida
T-082,2026-08-20T15:27:01.683Z,
T-082,2026-08-20T16:26:01.099Z,contexto_pendente
T-082,2026-08-20T16:33:42.053Z,montando_contexto
T-082,2026-08-20T16:35:45.422Z,bloqueada
T-082,2026-08-25T04:10:47.365Z,contexto_pendente
T-082,2026-08-25T04:10:47.500Z,montando_contexto
T-082,2026-08-25T04:10:47.590Z,bloqueada
T-082,2026-08-25T16:34:18.400Z,contexto_pendente
T-082,2026-08-26T03:05:25.455Z,montando_contexto
T-082,2026-08-26T03:13:05.466Z,bloqueada
T-083,2026-08-20T17:37:25.834Z,
T-083,2026-08-20T19:25:55.699Z,contexto_pendente
T-083,2026-08-20T19:36:03.653Z,montando_contexto
T-083,2026-08-20T19:46:54.030Z,contexto_pronto
T-083,2026-08-20T19:49:02.062Z,reivindicada
T-083,2026-08-20T21:39:27.712Z,executando
T-083,2026-08-20T22:36:23.007Z,resultado_entregue
T-083,2026-08-20T22:56:14.761Z,em_revisao
T-083,2026-08-20T22:59:33.547Z,em_conformidade
T-083,2026-08-21T00:08:03.219Z,devolvida
T-083,2026-08-21T03:32:33.030Z,bloqueada
T-083,2026-08-25T04:13:07.209Z,contexto_pendente
T-083,2026-08-25T04:13:07.363Z,montando_contexto
T-083,2026-08-25T04:13:52.388Z,contexto_pronto
T-083,2026-08-25T04:14:11.020Z,bloqueada
T-083,2026-08-25T04:14:11.138Z,contexto_pendente
T-083,2026-08-25T04:14:11.280Z,montando_contexto
T-083,2026-08-25T04:14:37.631Z,contexto_pronto
T-083,2026-08-25T19:25:10.462Z,reivindicada
T-083,2026-08-25T20:26:56.196Z,executando
T-083,2026-08-25T20:31:30.022Z,resultado_entregue
T-083,2026-08-25T20:48:36.683Z,em_revisao
T-083,2026-08-25T20:51:34.356Z,em_conformidade
T-083,2026-08-25T21:08:53.073Z,concluida
T-084,2026-08-20T18:30:28.733Z,
T-084,2026-08-20T19:49:28.780Z,contexto_pendente
T-084,2026-08-20T19:57:55.832Z,montando_contexto
T-084,2026-08-20T20:23:02.265Z,contexto_pronto
T-084,2026-08-20T20:25:32.060Z,reivindicada
T-084,2026-08-20T20:42:02.409Z,executando
T-084,2026-08-20T20:42:13.219Z,resultado_entregue
T-084,2026-08-20T20:55:45.414Z,em_revisao
T-084,2026-08-20T21:07:16.103Z,em_conformidade
T-084,2026-08-24T17:05:25.377Z,devolvida
T-084,2026-08-24T17:05:56.482Z,reivindicada
T-084,2026-08-24T17:06:16.496Z,executando
T-084,2026-08-24T17:06:40.218Z,resultado_entregue
T-084,2026-08-24T17:07:08.045Z,em_revisao
T-084,2026-08-24T17:08:13.442Z,em_conformidade
T-084,2026-08-24T17:42:08.370Z,devolvida
T-084,2026-08-24T17:43:13.532Z,reivindicada
T-084,2026-08-24T17:43:53.622Z,executando
T-084,2026-08-24T17:45:02.442Z,resultado_entregue
T-084,2026-08-24T17:45:37.808Z,em_revisao
T-084,2026-08-24T17:46:24.319Z,em_conformidade
T-084,2026-08-24T17:55:57.290Z,devolvida
T-084,2026-08-24T17:56:38.840Z,reivindicada
T-084,2026-08-24T17:57:45.179Z,executando
T-084,2026-08-24T17:57:52.552Z,resultado_entregue
T-084,2026-08-24T17:58:30.294Z,em_revisao
T-084,2026-08-24T17:59:08.294Z,em_conformidade
T-084,2026-08-25T03:57:02.736Z,concluida
T-085,2026-08-20T20:55:34.020Z,
T-085,2026-08-20T21:49:14.969Z,contexto_pendente
T-085,2026-08-20T21:50:42.437Z,montando_contexto
T-085,2026-08-20T22:01:06.822Z,contexto_pronto
T-085,2026-08-20T22:05:42.623Z,reivindicada
T-085,2026-08-20T23:28:58.133Z,executando
T-085,2026-08-20T23:37:16.870Z,resultado_entregue
T-085,2026-08-20T23:54:30.827Z,em_revisao
T-085,2026-08-21T01:08:09.609Z,bloqueada
T-085,2026-08-21T03:13:17.299Z,contexto_pendente
T-085,2026-08-25T03:33:38.036Z,montando_contexto
T-085,2026-08-25T03:34:47.045Z,contexto_pronto
T-085,2026-08-25T13:05:14.397Z,reivindicada
T-085,2026-08-25T13:16:16.194Z,executando
T-085,2026-08-25T13:16:30.498Z,resultado_entregue
T-085,2026-08-25T13:52:14.268Z,em_revisao
T-085,2026-08-25T13:59:07.716Z,em_conformidade
T-086,2026-08-20T22:54:23.669Z,
T-086,2026-08-21T01:35:55.066Z,contexto_pendente
T-086,2026-08-25T03:13:21.995Z,montando_contexto
T-086,2026-08-25T03:16:46.030Z,contexto_pronto
T-086,2026-08-25T03:25:00.571Z,reivindicada
T-086,2026-08-25T03:41:38.565Z,executando
T-086,2026-08-25T03:41:48.797Z,resultado_entregue
T-086,2026-08-25T03:45:00.103Z,em_revisao
T-086,2026-08-25T03:52:29.623Z,em_conformidade
T-086,2026-08-25T05:51:14.946Z,devolvida
T-086,2026-08-25T06:25:01.357Z,reivindicada
T-086,2026-08-25T08:26:40.307Z,executando
T-086,2026-08-25T08:36:48.393Z,resultado_entregue
T-086,2026-08-25T09:08:34.143Z,em_revisao
T-086,2026-08-25T09:12:29.729Z,em_conformidade
T-086,2026-08-26T03:53:45.303Z,concluida
T-087,2026-08-20T23:10:13.178Z,
T-087,2026-08-21T01:36:22.086Z,contexto_pendente
T-087,2026-08-21T01:39:11.696Z,montando_contexto
T-087,2026-08-21T01:47:31.696Z,contexto_pronto
T-087,2026-08-21T01:49:03.480Z,reivindicada
T-087,2026-08-21T02:45:02.781Z,executando
T-087,2026-08-21T02:45:13.446Z,resultado_entregue
T-087,2026-08-21T03:15:56.281Z,em_revisao
T-087,2026-08-21T04:11:34.922Z,em_conformidade
T-087,2026-08-21T04:30:37.435Z,concluida
T-088,2026-08-20T23:52:48.609Z,
T-088,2026-08-21T02:05:43.898Z,contexto_pendente
T-088,2026-08-21T02:07:31.179Z,montando_contexto
T-088,2026-08-21T02:16:12.442Z,contexto_pronto
T-088,2026-08-21T02:46:08.456Z,reivindicada
T-088,2026-08-21T02:58:43.320Z,executando
T-088,2026-08-21T02:59:00.250Z,resultado_entregue
T-088,2026-08-21T04:09:45.264Z,em_revisao
T-088,2026-08-21T05:14:53.138Z,em_conformidade
T-088,2026-08-21T05:29:50.045Z,concluida
T-089,2026-08-21T03:11:30.826Z,
T-089,2026-08-21T03:49:11.113Z,contexto_pendente
T-089,2026-08-25T03:36:38.138Z,montando_contexto
T-089,2026-08-25T03:36:38.246Z,bloqueada
T-089,2026-08-25T16:34:18.622Z,contexto_pendente
T-089,2026-08-26T04:48:45.354Z,montando_contexto
T-089,2026-08-26T04:57:19.582Z,bloqueada
T-090,2026-08-21T03:11:30.855Z,
T-090,2026-08-21T03:49:38.841Z,contexto_pendente
T-090,2026-08-21T04:03:11.867Z,montando_contexto
T-090,2026-08-21T04:04:13.610Z,contexto_pronto
T-090,2026-08-21T10:58:26.311Z,reivindicada
T-090,2026-08-21T11:56:55.917Z,executando
T-090,2026-08-21T11:57:03.830Z,resultado_entregue
T-090,2026-08-21T12:14:32.150Z,em_revisao
T-090,2026-08-21T13:06:47.627Z,em_conformidade
T-090,2026-08-21T13:52:20.856Z,devolvida
T-090,2026-08-21T14:25:31.697Z,reivindicada
T-090,2026-08-21T16:19:25.681Z,executando
T-090,2026-08-21T16:19:47.597Z,resultado_entregue
T-090,2026-08-21T17:05:43.395Z,em_revisao
T-090,2026-08-21T17:08:47.114Z,em_conformidade
T-090,2026-08-21T17:52:51.206Z,concluida
T-091,2026-08-21T04:07:16.676Z,
T-091,2026-08-21T04:49:03.952Z,contexto_pendente
T-091,2026-08-21T04:51:11.665Z,montando_contexto
T-091,2026-08-21T04:58:37.060Z,contexto_pronto
T-091,2026-08-21T10:59:01.144Z,reivindicada
T-091,2026-08-21T11:15:06.866Z,executando
T-091,2026-08-21T11:15:17.296Z,resultado_entregue
T-091,2026-08-21T11:27:07.924Z,em_revisao
T-091,2026-08-21T11:50:10.990Z,em_conformidade
T-091,2026-08-24T17:09:27.685Z,concluida
T-092,2026-08-21T11:27:01.755Z,
T-092,2026-08-21T13:25:30.001Z,contexto_pendente
T-092,2026-08-25T03:37:01.685Z,montando_contexto
T-092,2026-08-25T03:37:01.833Z,bloqueada
T-092,2026-08-25T16:34:18.822Z,contexto_pendente
T-092,2026-08-26T05:25:16.946Z,montando_contexto
T-092,2026-08-26T05:37:21.940Z,contexto_pronto
T-092,2026-08-26T05:48:48.623Z,reivindicada
T-092,2026-08-26T07:30:55.121Z,executando
T-092,2026-08-26T07:31:12.292Z,resultado_entregue
T-092,2026-08-26T08:00:13.923Z,em_revisao
T-092,2026-08-26T08:17:06.543Z,em_conformidade
T-092,2026-08-26T08:53:46.203Z,bloqueada
T-093,2026-08-21T12:12:33.539Z,
T-093,2026-08-21T13:25:59.708Z,contexto_pendente
T-093,2026-08-21T13:28:21.025Z,montando_contexto
T-093,2026-08-21T13:39:56.973Z,contexto_pronto
T-093,2026-08-21T14:05:42.241Z,reivindicada
T-093,2026-08-21T16:20:15.959Z,executando
T-093,2026-08-21T16:20:24.914Z,resultado_entregue
T-093,2026-08-21T16:37:32.048Z,em_revisao
T-093,2026-08-21T16:50:19.242Z,em_conformidade
T-093,2026-08-24T17:10:47.865Z,devolvida
T-093,2026-08-24T17:11:22.648Z,reivindicada
T-093,2026-08-24T17:11:46.526Z,executando
T-093,2026-08-24T17:15:38.152Z,resultado_entregue
T-093,2026-08-24T17:16:13.487Z,em_revisao
T-093,2026-08-24T17:16:53.248Z,em_conformidade
T-093,2026-08-24T17:48:16.616Z,devolvida
T-093,2026-08-24T17:48:49.807Z,reivindicada
T-093,2026-08-24T17:50:48.338Z,executando
T-093,2026-08-24T17:50:55.845Z,resultado_entregue
T-093,2026-08-24T17:51:32.867Z,em_revisao
T-093,2026-08-24T17:52:01.111Z,em_conformidade
T-093,2026-08-25T03:56:27.457Z,concluida
T-094,2026-08-21T16:35:33.790Z,
T-094,2026-08-21T17:25:34.720Z,contexto_pendente
T-094,2026-08-21T17:28:22.516Z,montando_contexto
T-094,2026-08-21T17:42:33.481Z,contexto_pronto
T-094,2026-08-21T18:06:32.271Z,reivindicada
T-094,2026-08-21T18:13:39.592Z,executando
T-094,2026-08-21T18:25:02.194Z,resultado_entregue
T-094,2026-08-21T18:33:54.385Z,em_revisao
T-094,2026-08-21T21:29:18.463Z,bloqueada
T-094,2026-08-25T04:15:22.641Z,contexto_pendente
T-094,2026-08-25T04:15:22.728Z,montando_contexto
T-094,2026-08-25T04:15:58.036Z,contexto_pronto
T-094,2026-08-25T19:26:05.250Z,reivindicada
T-094,2026-08-25T21:28:07.234Z,executando
T-094,2026-08-25T21:32:30.007Z,resultado_entregue
T-094,2026-08-25T21:48:38.125Z,em_revisao
T-094,2026-08-25T21:51:01.976Z,em_conformidade
T-095,2026-08-21T18:18:19.837Z,
T-095,2026-08-21T21:49:23.759Z,contexto_pendente
T-095,2026-08-21T21:52:03.560Z,montando_contexto
T-095,2026-08-21T22:04:40.212Z,contexto_pronto
T-095,2026-08-21T22:05:44.242Z,reivindicada
T-095,2026-08-21T23:26:22.741Z,executando
T-095,2026-08-21T23:26:31.691Z,resultado_entregue
T-095,2026-08-22T00:02:47.414Z,em_revisao
T-095,2026-08-22T00:26:33.907Z,em_conformidade
T-095,2026-08-24T17:18:13.172Z,devolvida
T-095,2026-08-24T17:18:53.757Z,reivindicada
T-095,2026-08-24T17:20:31.595Z,executando
T-095,2026-08-24T17:20:32.385Z,resultado_entregue
T-095,2026-08-24T17:21:14.521Z,em_revisao
T-095,2026-08-24T17:21:49.494Z,em_conformidade
T-095,2026-08-24T17:24:41.527Z,concluida
T-096,2026-08-21T18:33:18.472Z,
T-096,2026-08-21T22:06:23.953Z,contexto_pendente
T-096,2026-08-21T22:13:27.419Z,montando_contexto
T-096,2026-08-21T22:30:53.379Z,contexto_pronto
T-096,2026-08-21T23:25:42.330Z,reivindicada
T-096,2026-08-24T21:51:58.970Z,executando
T-096,2026-08-24T21:52:08.157Z,resultado_entregue
T-096,2026-08-24T22:27:07.541Z,em_revisao
T-096,2026-08-24T23:25:59.087Z,em_conformidade
T-096,2026-08-24T23:55:09.863Z,concluida
T-097,2026-08-21T18:33:18.493Z,
T-097,2026-08-21T23:26:25.372Z,contexto_pendente
T-097,2026-08-21T23:33:49.342Z,montando_contexto
T-097,2026-08-21T23:46:01.246Z,contexto_pronto
T-097,2026-08-22T00:05:44.472Z,reivindicada
T-097,2026-08-22T00:27:39.666Z,executando
T-097,2026-08-22T00:27:46.386Z,resultado_entregue
T-097,2026-08-24T16:30:10.873Z,em_revisao
T-097,2026-08-24T16:33:49.623Z,em_conformidade
T-097,2026-08-24T17:30:48.378Z,devolvida
T-097,2026-08-24T17:31:24.483Z,reivindicada
T-097,2026-08-24T17:32:16.496Z,executando
T-097,2026-08-24T17:32:23.357Z,resultado_entregue
T-097,2026-08-24T17:33:00.607Z,em_revisao
T-097,2026-08-24T17:33:38.079Z,em_conformidade
T-097,2026-08-24T17:54:17.988Z,concluida
T-098,2026-08-21T18:37:46.168Z,
T-098,2026-08-24T17:59:40.847Z,contexto_pendente
T-098,2026-08-24T18:00:08.386Z,montando_contexto
T-098,2026-08-24T18:01:54.189Z,bloqueada
T-098,2026-08-25T04:16:12.353Z,cancelada
T-099,2026-08-21T18:37:46.192Z,
T-099,2026-08-24T18:02:34.762Z,contexto_pendente
T-099,2026-08-24T18:03:46.713Z,montando_contexto
T-099,2026-08-24T18:03:46.824Z,bloqueada
T-099,2026-08-25T04:16:24.130Z,cancelada
T-100,2026-08-21T22:33:39.785Z,
T-100,2026-08-24T18:04:18.404Z,contexto_pendente
T-100,2026-08-24T18:05:12.845Z,montando_contexto
T-100,2026-08-24T18:07:13.441Z,bloqueada
T-100,2026-08-25T04:16:41.164Z,contexto_pendente
T-100,2026-08-25T04:16:41.292Z,montando_contexto
T-100,2026-08-25T04:16:41.404Z,bloqueada
T-100,2026-08-25T16:34:18.945Z,contexto_pendente
T-100,2026-08-26T05:49:26.070Z,montando_contexto
T-100,2026-08-26T05:54:35.870Z,contexto_pronto
T-100,2026-08-26T06:05:28.513Z,reivindicada
T-100,2026-08-26T07:57:00.005Z,executando
T-100,2026-08-26T07:57:11.861Z,resultado_entregue
T-100,2026-08-26T08:34:18.602Z,em_revisao
T-100,2026-08-26T09:28:34.770Z,bloqueada
T-101,2026-08-22T00:01:23.801Z,
T-101,2026-08-24T18:07:49.980Z,contexto_pendente
T-101,2026-08-24T18:09:01.049Z,montando_contexto
T-101,2026-08-24T18:11:57.832Z,contexto_pronto
T-101,2026-08-24T18:12:37.453Z,reivindicada
T-101,2026-08-24T18:14:27.393Z,executando
T-101,2026-08-24T18:18:14.215Z,resultado_entregue
T-101,2026-08-24T18:18:58.375Z,em_revisao
T-101,2026-08-24T18:23:28.278Z,bloqueada
T-101,2026-08-25T04:17:33.888Z,contexto_pendente
T-101,2026-08-25T04:17:34.019Z,montando_contexto
T-101,2026-08-25T04:18:24.969Z,contexto_pronto
T-101,2026-08-25T19:26:13.249Z,reivindicada
T-101,2026-08-25T19:33:31.054Z,executando
T-101,2026-08-25T19:33:42.152Z,resultado_entregue
T-101,2026-08-25T19:48:35.805Z,em_revisao
T-101,2026-08-25T19:56:54.518Z,em_conformidade
T-101,2026-08-25T20:07:25.995Z,concluida
T-102,2026-08-24T19:18:40.407Z,
T-102,2026-08-24T19:19:09.277Z,contexto_pendente
T-102,2026-08-24T19:20:05.931Z,montando_contexto
T-102,2026-08-24T19:21:56.394Z,contexto_pronto
T-102,2026-08-24T19:22:37.302Z,reivindicada
T-102,2026-08-24T19:23:10.019Z,executando
T-102,2026-08-24T19:24:02.723Z,resultado_entregue
T-102,2026-08-24T19:24:39.841Z,em_revisao
T-102,2026-08-24T19:27:04.780Z,em_conformidade
T-102,2026-08-24T19:30:25.467Z,concluida
T-103,2026-08-24T19:35:42.194Z,
T-103,2026-08-24T19:35:59.879Z,contexto_pendente
T-103,2026-08-24T19:36:40.559Z,montando_contexto
T-103,2026-08-24T19:38:13.214Z,contexto_pronto
T-103,2026-08-24T19:39:00.634Z,reivindicada
T-103,2026-08-24T19:43:12.853Z,executando
T-103,2026-08-24T19:46:17.225Z,resultado_entregue
T-103,2026-08-24T19:46:54.491Z,em_revisao
T-103,2026-08-24T19:50:47.103Z,bloqueada
T-103,2026-08-24T20:54:46.660Z,contexto_pendente
T-103,2026-08-24T20:58:43.632Z,montando_contexto
T-103,2026-08-24T21:01:58.439Z,contexto_pronto
T-103,2026-08-24T21:04:47.446Z,reivindicada
T-103,2026-08-24T21:04:54.265Z,executando
T-103,2026-08-24T21:07:20.693Z,resultado_entregue
T-103,2026-08-24T21:10:21.000Z,em_revisao
T-103,2026-08-24T21:11:03.924Z,em_conformidade
T-103,2026-08-24T21:14:27.502Z,concluida
T-104,2026-08-24T22:26:10.509Z,
T-104,2026-08-24T23:05:06.661Z,contexto_pendente
T-104,2026-08-24T23:06:53.872Z,montando_contexto
T-104,2026-08-24T23:21:22.520Z,contexto_pronto
T-104,2026-08-25T00:48:25.610Z,reivindicada
T-104,2026-08-25T03:06:56.164Z,bloqueada
T-104,2026-08-25T04:18:58.017Z,contexto_pendente
T-104,2026-08-25T04:18:58.116Z,montando_contexto
T-104,2026-08-25T04:18:58.219Z,bloqueada
T-104,2026-08-25T16:34:19.115Z,contexto_pendente
T-104,2026-08-26T06:25:19.634Z,montando_contexto
T-104,2026-08-26T06:32:00.626Z,bloqueada
T-105,2026-08-24T22:53:08.604Z,
T-105,2026-08-25T00:05:06.958Z,contexto_pendente
T-105,2026-08-25T03:52:50.816Z,montando_contexto
T-105,2026-08-25T03:52:59.816Z,bloqueada
T-105,2026-08-25T16:34:19.270Z,contexto_pendente
T-105,2026-08-26T09:05:29.596Z,montando_contexto
T-105,2026-08-26T09:14:00.697Z,bloqueada
T-106,2026-08-24T22:53:08.629Z,
T-106,2026-08-25T00:05:34.811Z,contexto_pendente
T-106,2026-08-25T00:10:11.278Z,montando_contexto
T-106,2026-08-25T00:18:21.370Z,contexto_pronto
T-106,2026-08-25T01:24:58.264Z,reivindicada
T-106,2026-08-25T01:40:00.994Z,executando
T-106,2026-08-25T01:40:09.105Z,resultado_entregue
T-106,2026-08-25T02:11:30.725Z,em_revisao
T-106,2026-08-25T02:26:31.303Z,bloqueada
T-107,2026-08-25T02:11:12.134Z,
T-107,2026-08-25T03:05:10.866Z,contexto_pendente
T-107,2026-08-25T03:53:16.329Z,montando_contexto
T-107,2026-08-25T03:53:17.827Z,bloqueada
T-107,2026-08-25T16:34:19.439Z,contexto_pendente
T-107,2026-08-26T09:48:47.766Z,montando_contexto
T-107,2026-08-26T10:02:32.759Z,contexto_pronto
T-107,2026-08-26T10:03:24.981Z,reivindicada
T-107,2026-08-26T10:03:42.168Z,executando
T-107,2026-08-26T10:16:27.326Z,resultado_entregue
T-107,2026-08-26T10:27:43.659Z,em_revisao
T-107,2026-08-26T11:07:13.270Z,em_conformidade
T-108,2026-08-25T03:44:38.501Z,
T-108,2026-08-25T03:44:54.492Z,contexto_pendente
T-108,2026-08-25T03:44:54.567Z,montando_contexto
T-108,2026-08-25T03:44:54.652Z,bloqueada
T-108,2026-08-25T16:34:19.626Z,contexto_pendente
T-108,2026-08-26T10:05:31.959Z,montando_contexto
T-108,2026-08-26T10:07:49.133Z,bloqueada
T-109,2026-08-25T03:44:38.527Z,
T-109,2026-08-25T03:44:54.742Z,contexto_pendente
T-109,2026-08-25T03:44:54.826Z,montando_contexto
T-109,2026-08-25T03:44:54.898Z,bloqueada
T-109,2026-08-25T16:34:19.845Z,contexto_pendente
T-109,2026-08-26T12:25:54.744Z,montando_contexto
T-109,2026-08-26T12:30:03.738Z,bloqueada
T-110,2026-08-25T10:30:47.413Z,
T-110,2026-08-25T16:25:09.780Z,cancelada
T-111,2026-08-25T10:30:47.440Z,
T-111,2026-08-25T16:25:08.776Z,cancelada
T-112,2026-08-26T10:26:25.174Z,
T-112,2026-08-26T10:48:49.536Z,contexto_pendente
T-112,2026-08-26T10:49:55.245Z,montando_contexto
T-112,2026-08-26T10:54:46.571Z,bloqueada
T-113,2026-08-26T10:26:25.214Z,
T-113,2026-08-26T11:25:22.602Z,contexto_pendente
T-113,2026-08-26T11:28:00.952Z,montando_contexto
T-113,2026-08-26T11:40:41.518Z,contexto_pronto
T-113,2026-08-26T11:41:41.092Z,reivindicada
T-113,2026-08-26T11:41:47.701Z,executando
T-113,2026-08-26T11:53:05.339Z,resultado_entregue
T-113,2026-08-26T12:15:51.092Z,em_revisao
T-113,2026-08-26T12:51:07.663Z,em_conformidade
T-114,2026-08-26T12:13:46.746Z,
T-114,2026-08-26T12:25:23.427Z,contexto_pendente
T-114,2026-08-26T14:05:36.457Z,montando_contexto
```

### Dados transcritos 3 — `varredura_w.txt` de T-106, integral, INDENTADO em 4 espacos

Fonte: `research/tarefas/T-106/outbox/tabelas/varredura_w.txt`, `sha256 cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12`, 5.256 B, lido nesta montagem. **Transformacao declarada e reversivel:** cada linha nao vazia recebeu exatamente 4 espacos a esquerda; linhas vazias ficaram vazias. Para reconstruir o original, remova 4 espacos do inicio de toda linha nao vazia. Foi preciso porque o arquivo tem duas linhas iniciadas por `## ` e elas cortariam esta secao — ver "Defeito herdado". E a fonte primeira das colunas `n`, `mediana n`, `cobertura mediana`, `media_recente_horas` e `A(W)` das tres grades ja medidas, e e onde a cobertura mediana da grade SECUNDARIA esta publicada (`RC-T-113` achado 3, `OP-451`).

```text
    # T-106 — varredura de W fora da amostra

    Gerado por outbox/codigo/replay.js. Grades pre-registradas em RES-T-106 secao 1.3.

    ## Grade primaria (12:00Z, 20 a 24/ago, 5 instantes) — a que da o veredito

    ### primario — top-1 movel (vazao.gargalo)

    estados por instante: criada / criada / criada / contexto_pendente / contexto_pendente

    | W (d) | n por instante | mediana n | cobertura mediana | media_recente_horas por instante | amplitude A(W) | n>=1 |
    |--:|---|--:|--:|---|--:|--:|
    | 0.5 | 6 / 6 / 0 / 0 / 0 | 0 | 0.000 | 0.5 / 1.6 / — / — / — | 3.2x | 2 |
    | 1 | 9 / 14 / 6 / 0 / 0 | 6 | 0.059 | 1 / 1.3 / 2.7 / — / — | 2.7x | 3 |
    | 2 | 18 / 23 / 20 / 6 / 0 | 18 | 0.198 | 4.6 / 1.2 / 1.7 / 9.8 / — | 8.2x | 4 |
    | 3 | 28 / 32 / 29 / 21 / 6 | 28 | 0.287 | 13.7 / 3.2 / 1.5 / 10 / 9.8 | 9.1x | 5 |
    | 5 | 36 / 47 / 48 / 44 / 36 | 44 | 0.450 | 15.4 / 11.7 / 8.7 / 12.5 / 12.1 | 1.8x | 5 |
    | 7 | 56 / 69 / 56 / 54 / 50 | 56 | 0.554 | 20.8 / 16.8 / 10.5 / 10.2 / 11 | 2x | 5 |
    | 10 | 77 / 91 / 88 / 77 / 76 | 77 | 0.871 | 17.7 / 15.2 / 15.7 / 7.2 / 7.3 | 2.5x | 5 |

    ### trecho A — estado fixo `criada`

    estados por instante: criada / criada / criada / criada / criada

    | W (d) | n por instante | mediana n | cobertura mediana | media_recente_horas por instante | amplitude A(W) | n>=1 |
    |--:|---|--:|--:|---|--:|--:|
    | 0.5 | 6 / 6 / 0 / 0 / 0 | 0 | 0.000 | 0.5 / 1.6 / — / — / — | 3.2x | 2 |
    | 1 | 9 / 14 / 6 / 0 / 0 | 6 | 0.059 | 1 / 1.3 / 2.7 / — / — | 2.7x | 3 |
    | 2 | 18 / 23 / 20 / 6 / 0 | 18 | 0.198 | 4.6 / 1.2 / 1.7 / 2.7 / — | 3.8x | 4 |
    | 3 | 28 / 32 / 29 / 20 / 6 | 28 | 0.287 | 13.7 / 3.2 / 1.5 / 1.7 / 2.7 | 9.1x | 5 |
    | 5 | 36 / 47 / 48 / 38 / 29 | 38 | 0.450 | 15.4 / 11.7 / 8.7 / 3.1 / 1.5 | 10.3x | 5 |
    | 7 | 56 / 69 / 56 / 53 / 48 | 56 | 0.554 | 20.8 / 16.8 / 10.5 / 10.7 / 8.7 | 2.4x | 5 |
    | 10 | 77 / 91 / 88 / 76 / 75 | 77 | 0.871 | 17.7 / 15.2 / 15.7 / 15.8 / 15.7 | 1.2x | 5 |

    ### trecho B — estado fixo `contexto_pendente`

    estados por instante: contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

    | W (d) | n por instante | mediana n | cobertura mediana | media_recente_horas por instante | amplitude A(W) | n>=1 |
    |--:|---|--:|--:|---|--:|--:|
    | 0.5 | 10 / 5 / 0 / 0 / 0 | 0 | 0.000 | 16.7 / 1.6 / — / — / — | 10.4x | 2 |
    | 1 | 15 / 15 / 6 / 0 / 0 | 6 | 0.051 | 15 / 10 / 9.8 / — / — | 1.5x | 3 |
    | 2 | 23 / 30 / 21 / 6 / 0 | 21 | 0.179 | 14.8 / 12.5 / 10 / 9.8 / — | 1.5x | 4 |
    | 3 | 29 / 38 / 36 / 21 / 6 | 29 | 0.308 | 11.7 / 12.9 / 12.1 / 10 / 9.8 | 1.3x | 5 |
    | 5 | 36 / 48 / 50 / 44 / 36 | 44 | 0.400 | 9.5 / 10.2 / 11 / 12.5 / 12.1 | 1.3x | 5 |
    | 7 | 56 / 70 / 57 / 54 / 50 | 56 | 0.487 | 6.1 / 7 / 9.7 / 10.2 / 11 | 1.8x | 5 |
    | 10 | 78 / 93 / 90 / 77 / 76 | 78 | 0.769 | 4.4 / 5.3 / 6.1 / 7.2 / 7.3 | 1.7x | 5 |

    ## Grade secundaria (6 em 6h, 20/ago 00:00Z a 25/ago 00:00Z, 21 instantes) — so sensibilidade

    ### secundaria — top-1 movel

    estados por instante: criada / criada / criada / criada / criada / criada / criada / criada / criada / criada / criada / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente / contexto_pendente

    | W (d) | n por instante | mediana n | cobertura mediana | media_recente_horas por instante | amplitude A(W) | n>=1 |
    |--:|---|--:|--:|---|--:|--:|
    | 0.5 | 3 / 7 / 6 / 7 / 8 / 9 / 6 / 3 / 6 / 3 / 0 / 0 / 0 / 0 / 0 / 0 / 0 / 0 / 0 / 0 / 15 | 3 | 0.030 | 2 / 1.1 / 0.5 / 0.8 / 1.1 / 1.5 / 1.6 / 1.3 / 2.7 / 4 / — / — / — / — / — / — / — / — / — / — / 49.5 | 99x | 11 |
    | 1 | 4 / 7 / 9 / 14 / 14 / 16 / 14 / 12 / 12 / 6 / 6 / 3 / 0 / 0 / 0 / 0 / 0 / 0 / 0 / 0 / 15 | 6 | 0.059 | 1.6 / 1.1 / 1 / 1 / 0.8 / 1.2 / 1.3 / 1.4 / 2.1 / 2.7 / 2.7 / 0.1 / — / — / — / — / — / — / — / — / 49.5 | 495x | 13 |
    | 2 | 16 / 20 / 18 / 20 / 18 / 23 / 23 / 26 / 26 / 22 / 20 / 15 / 11 / 7 / 6 / 3 / 0 / 0 / 0 / 0 / 15 | 16 | 0.198 | 11.5 / 9.3 / 4.6 / 3.6 / 1 / 1.2 / 1.2 / 1.2 / 1.4 / 1.6 / 1.7 / 7.6 / 6.1 / 9.5 / 9.8 / 0.1 / — / — / — / — / 49.5 | 495x | 17 |
    | 3 | 25 / 26 / 28 / 33 / 30 / 36 / 32 / 32 / 30 / 29 / 29 / 34 / 31 / 24 / 21 / 15 / 11 / 7 / 6 / 3 / 15 | 28 | 0.287 | 19.2 / 14.7 / 13.7 / 11.7 / 6.5 / 5.7 / 3.2 / 2.8 / 1.4 / 1.5 / 1.5 / 12 / 12.1 / 10.7 / 10 / 7.6 / 6.1 / 9.5 / 9.8 / 0.1 / 49.5 | 495x | 21 |
    | 5 | 36 / 34 / 36 / 41 / 43 / 47 / 47 / 49 / 51 / 48 / 48 / 50 / 47 / 47 / 44 / 42 / 39 / 37 / 36 / 34 / 46 | 44 | 0.450 | 16.1 / 16.3 / 15.4 / 13.6 / 13 / 11.7 / 11.7 / 10.9 / 10.1 / 8.7 / 8.7 / 11 / 11.7 / 11.7 / 12.5 / 13.1 / 14.1 / 12.7 / 12.1 / 12 / 24.3 | 2.8x | 21 |
    | 7 | 51 / 54 / 56 / 61 / 64 / 69 / 69 / 69 / 62 / 56 / 56 / 57 / 56 / 54 / 54 / 53 / 52 / 50 / 50 / 50 / 62 | 56 | 0.554 | 22.9 / 21.6 / 20.8 / 19.2 / 18.4 / 16.8 / 16.8 / 15.1 / 9.9 / 10.5 / 10.5 / 9.7 / 9.8 / 10.2 / 10.2 / 10.4 / 10.6 / 11 / 11 / 11 / 20.8 | 2.4x | 21 |
    | 10 | 71 / 75 / 77 / 82 / 85 / 91 / 91 / 94 / 97 / 88 / 88 / 88 / 79 / 77 / 77 / 77 / 77 / 76 / 76 / 73 / 78 | 78 | 0.871 | 19.1 / 18.1 / 17.7 / 16.7 / 16.1 / 15.2 / 15.2 / 14.7 / 14.4 / 15.7 / 15.7 / 6.3 / 7 / 7.2 / 7.2 / 7.2 / 7.2 / 7.3 / 7.3 / 7.5 / 16.6 | 3x | 21 |
```

### Dados transcritos 4 — `extrair-cadeias.js`, proveniencia dos Dados 2

Escrito nesta montagem, `sha256 f9e7bb524cd22a727d6a5c8c92401329291e3264bab4df92da4db87ccce375f7`, 1.155 B. Roda na raiz do projeto e le a cadeia pela mesma funcao `readEvents` de `research/ferramentas/tarefas.js` que `carregarCadeias` usa, o que faz a integridade da cadeia de hashes ser conferida no ato da extracao. Nao entra no bundle como arquivo porque **nao roda na etapa 1**: ele le o repositorio vivo. Esta aqui para que os Dados 2 sejam regeneraveis e conferiveis (papel, secao 6).

```js
#!/usr/bin/env node
// Extrai a MESMA estrutura que `carregarCadeias` de replay.js produz — nada mais.
// Saida: uma linha por evento, `T-NNN,<ocorrido_em ISO>,<estado_destino>`, sem
// nenhuma grandeza derivada. E entrada bruta congelada, nao medicao.
"use strict";
const path = require("node:path");
const crypto = require("node:crypto");
const root = path.resolve("research/tarefas");
const { listTasks, readEvents } = require(path.resolve("research/ferramentas/tarefas.js"));
const linhas = [];
let cadeias = 0;
for (const t of listTasks(root)) {
  let ev = [];
  try { ev = readEvents(path.join(root, t.id)); } catch { ev = []; }
  if (!ev.length) continue;
  cadeias += 1;
  for (const e of ev) linhas.push(`${t.id},${e.at},${e.payload?.estado_destino || ""}`);
}
const corpo = `${linhas.join("\n")}\n`;
process.stderr.write(JSON.stringify({
  cadeias, eventos: linhas.length, bytes: Buffer.byteLength(corpo),
  sha256: crypto.createHash("sha256").update(corpo).digest("hex"),
  primeiro: linhas[0], ultimo: linhas[linhas.length - 1],
  maior_at: linhas.map((l) => l.split(",")[1]).sort().at(-1),
}, null, 2) + "\n");
process.stdout.write(corpo);
```

### Dados transcritos 5 — `precedencia.js`, proveniencia do portao

Escrito nesta montagem, `sha256 5121dab86f0135c90c069ec9494c22f050700fdc55240c9f11b3f9df1c1e6f6f`, 2.696 B. Busca literal por `indexOf`, sem regex e sem escape, com os termos LaTeX escritos como `String.raw` — ver a secao "Portao de precedencia" e a nota sobre o falso positivo de `\max` que a primeira tentativa produziu.

```js
#!/usr/bin/env node
// Portao de precedencia de T-114 — busca LITERAL por termo exato, sem regex e sem
// interpretacao de escape. Cada termo e comparado byte a byte, em minusculas, com
// indexOf, para que nenhum `\` seja consumido por camada de escape (OP-093).
"use strict";
const fs = require("node:fs");
const alvos = [
  ["REGISTRY", "legacy/brain/REGISTRY.md"],
  ["RETRACTIONS", "legacy/brain/.research/RETRACTIONS.md"],
];
const termos = [
  // objeto desta tarefa
  "cobertura", "admissibilidade", "criterio de admissibilidade", "filtro de admissibilidade",
  "nao-redundancia", "redundancia", "janela cumulativa", "cumulativa", "selecao de janela",
  "janela deslizante", "estatistica de selecao", "janelarecentedias", "media_recente_horas",
  "vazao", "gargalo", "instante", "grade", "prefixo",
  // as grandezas
  "q(w)", "a(w)", "c2", "c3", "p75", "p25", "iqr", "interquartil", "quartil", "percentil",
  "razao interquartil", "mediana", "dispersao", "amplitude", "monotonia", "monotonic",
  "nao-decrescente", "kendall", "spearman", "argmax", "arg max",
  // o metodo desta tarefa
  "fora da amostra", "out-of-sample", "out of sample", "validacao cruzada", "cross-validation",
  "holdout", "replay", "as-of", "deslocamento de fase", "fase", "modelo nulo", "hipotese nula",
  "poder estatistico", "shuffle", "permutacao", "bootstrap", "monte carlo", "seed",
  // grafias LaTeX e simbolicas (OP-093), escritas como literais e nao como escape
  String.raw`\max`, String.raw`\arg`, String.raw`\operatorname{argmax}`, String.raw`\mathrm{IQR}`,
  String.raw`\text{IQR}`, String.raw`\widetilde`, String.raw`\mathrm{med}`, String.raw`C_2`,
  String.raw`C_{2}`, String.raw`Q_{`, String.raw`Q(W)`, String.raw`P_{75}`, String.raw`P_{25}`,
  String.raw`W_{`, String.raw`\theta_W`, String.raw`\lfloor`,
];
const conta = (texto, termo) => {
  let n = 0, i = 0;
  for (;;) { i = texto.indexOf(termo, i); if (i < 0) break; n += 1; i += termo.length; }
  return n;
};
const corpora = alvos.map(([nome, caminho]) => {
  const bruto = fs.readFileSync(caminho, "utf8");
  return { nome, caminho, bytes: fs.statSync(caminho).size, chars: bruto.length, baixo: bruto.toLowerCase() };
});
const linhas = [];
for (const termo of termos) {
  const baixo = termo.toLowerCase();
  const c = corpora.map((x) => conta(x.baixo, baixo));
  linhas.push({ termo, contagens: c, positivo: c.some((n) => n > 0) });
}
process.stdout.write(JSON.stringify({
  corpora: corpora.map((x) => ({ nome: x.nome, caminho: x.caminho, bytes: x.bytes, chars: x.chars })),
  termos: termos.length,
  positivos: linhas.filter((l) => l.positivo),
  zerados: linhas.filter((l) => !l.positivo).map((l) => l.termo),
}, null, 2) + "\n");
```

### Dados transcritos 6 — `verificar-gt.js`, proveniencia da verificacao de integridade

Escrito nesta montagem, `sha256 53ee5b5936c2f9d4f6d405c72aa6272c48576bf36c963f0c20615f9e195df121`, 1.811 B. Le a cadeia congelada, carrega `vazaoAsOf` do `replay.js` vivo e imprime a grade primaria. **Roda so sobre os cinco instantes ja publicados.** Serve de esqueleto para o programa da etapa 1, que tem de substituir o `require` do `replay.js` vivo por `vazaoAsOf` reimplementado ou copiado dos Dados 1.

```js
"use strict";
// Verificacao de INTEGRIDADE DA MONTAGEM: as cadeias congeladas reproduzem a grade
// PRIMARIA ja publicada (RES-T-106 sec. 4)? So instantes ja publicados. Nada novo.
const fs = require("node:fs");
const { vazaoAsOf } = require("C:/Users/guilh/projects/javascript/primos/research/tarefas/T-106/outbox/codigo/replay.js");
const dir = "C:/Users/guilh/AppData/Local/Temp/claude/C--Users-guilh/a7f59f67-8edc-4dee-9d20-48c6fa0c1292/scratchpad";
const linhas = fs.readFileSync(`${dir}/cadeias.csv`, "utf8").trim().split(/\n/);
const porId = new Map();
for (const l of linhas) {
  const [id, at, destino] = l.split(",");
  if (!porId.has(id)) porId.set(id, { id, eventos: [] });
  porId.get(id).eventos.push({ at: Date.parse(at), destino: destino || null });
}
const cadeias = [...porId.values()];
const GRADE = ["2026-08-20", "2026-08-21", "2026-08-22", "2026-08-23", "2026-08-24"].map((d) => `${d}T12:00:00Z`);
const W = [0.5, 1, 2, 3, 5, 7, 10];
const mediana = (v) => { if (!v.length) return null; const s = [...v].sort((a, b) => a - b); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const saidas = GRADE.map((s) => vazaoAsOf(cadeias, Date.parse(s)));
console.log("gargalo por instante:", saidas.map((x) => x.gargalo.estado).join(" / "));
console.log("| W | n por instante | cobertura mediana | A(W) = max/min |");
for (const w of W) {
  const j = saidas.map((x) => x.gargalo.janela[w]);
  const cov = mediana(j.map((x) => x.cobertura));
  const s = j.map((x) => x.media_recente_horas).filter((x) => x !== null && x > 0);
  const A = s.length ? Math.max(...s) / Math.min(...s) : null;
  console.log(`| ${w} | ${j.map((x) => x.n).join("/")} | ${cov === null ? "-" : cov.toFixed(3)} | ${A === null ? "-" : (Math.round(A * 10) / 10)} (m=${s.length}) |`);
}
```

### Fim das instrucoes

Sentinela de nao-truncamento: se esta linha nao aparecer em `bundle/instrucoes.md`, a secao `Instrucoes` foi cortada por um cabecalho de nivel 2 dentro do corpo e o bundle e invalido. `SENTINELA-T-114-INSTRUCOES-COMPLETAS`.

## Portao de precedencia

Busca por **constante e termo tecnico exato**, e nao por tema, sobre `legacy/brain/REGISTRY.md`
(35.690 B, 34.058 caracteres) e `legacy/brain/.research/RETRACTIONS.md` (2.593 B, 2.432
caracteres), em 2026-08-26. A busca e literal, por `indexOf` byte a byte em minusculas, sem
regex e sem interpretacao de escape — o script integral esta em "Dados transcritos 5"
(`sha256 5121dab86f0135c90c069ec9494c22f050700fdc55240c9f11b3f9df1c1e6f6f`, 2.696 B), e ele
existe porque a primeira tentativa desta varredura, feita por `node -e` em linha de comando,
mediu `\max` como `max`: a camada de escape do shell consumiu a barra e o resultado
"3 ocorrencias de `\max`" era falso. `OP-093` mede exatamente esta classe de defeito, e ela
reapareceu aqui — declaro em vez de publicar o numero errado.

73 termos, dos quais 57 em prosa e 16 em grafia LaTeX/simbolica (`OP-093`). **7 positivos**,
todos abertos, nenhum com colisao de objeto:

| termo | REGISTRY | RETRACTIONS | o que e |
|---|--:|--:|---|
| `p25` | 9 | 0 | **artefato de substring**: as nove estao dentro de `secp256k1`, nas linhas 23, 105, 107, 108, 184, 185, 186 e 267 de `REGISTRY.md` (a linha 107 tem duas). Nenhuma e o percentil 25 |
| `dispersao` | 2 | 1 | o nome de arquivo `dispersao_v2.cpp`, em `C-032`, em `R-08` (REGISTRY linha 228) e em `R-08` (RETRACTIONS) |
| `monotonic` | 2 | 0 | `C-032` ("Dispersão decresce monotonicamente com H", confirmado) e `C-043` (residuo do crivo crescendo monotonicamente, confirmado com `RC-C-043` achado 3 aberto) |
| `out-of-sample` | 1 | 1 | as duas copias de `R-13` — REGISTRY linha 233 e RETRACTIONS ultima linha. **Retratado** |
| `fase` | 1 | 0 | `C-084`, "Cancelamento de Fase Aleatória (RPC) em somas de Legendre". Confirmado, objeto aritmetico |
| `shuffle` | 1 | 0 | `C-108`, invariancia a ordem confirmada por shuffle em somas de Sato-Tate. Confirmado |
| `\max` | 2 | 0 | ambas na linha 157 de `REGISTRY.md`, dentro de uma cota de `psi(x, chi)` sobre caracteres de Dirichlet |

Complementei com uma segunda passada **normalizada por acento** (NFD, remocao de diacriticos),
porque a passada literal nao casa `Dispersão` com `dispersao` — a mesma cegueira de lista que
`OP-147` mede para grafias e `OP-093` para LaTeX. A passada normalizada acrescenta:
`selecao` 2 e 2 (as duas copias de `R-01`, "viés de seleção", **retratado**), `dispersao` sobe a
4 e 1 (acrescenta `C-030` e `C-032` com o acento), `monotonic` sobe a 3 (acrescenta a linha 205,
"12 escalas monotônicas") e `criterio` 1 e 0 (`C-043`, "não foi declarada como critério
prévio"). Nenhum acrescenta colisao de objeto.

**O objeto de T-114 nao aparece em nenhuma das duas fontes**, em nenhuma das duas passadas:
`cobertura`, `admissibilidade`, `redundancia`, `janela`, `grade`, `instante`, `vazao`,
`gargalo`, `prefixo`, `quartil`, `percentil`, `mediana`, `amplitude`, `argmax`, `replay`,
`as-of`, `nulo`, `poder`, `permutacao`, `bootstrap`, `Q(W)`, `A(W)`, `C_2`, `P_{75}` e
`P_{25}` dao zero. **Nao ha precedencia a respeitar como objeto**: os cinco enunciados
positivos sao aritmeticos — distribuicao de primos, `secp256k1`, somas de Legendre — e T-114 e
uma medicao sobre o criterio de admissibilidade de um parametro de alarme de fluxo,
`classe: plataforma`. A tarefa nao afirma novidade cientifica e nao pede promocao de claim.

O resultado negativo dos outros 66 termos **e artefato da lista** (`OP-074`, `OP-093`,
`OP-253`, `OP-377`): a lista foi montada a partir do objetivo, do criterio de morte e dos nomes
que um criterio de admissibilidade e um argumento fora da amostra plausivelmente usariam.
Ausencia de precedente **nao** prova originalidade. `OP-247` mede que este portao compara
SIMBOLO enquanto a colisao pode ser de FORMA: aqui a forma sob risco e "um portao enunciado
sobre um objeto invariante a manipulacao que ele testa", e ela nao esta no REGISTRY — esta em
`RC-T-113` achado 1 e em `RES-T-113` secao 5, os dois congelados neste bundle. `OP-266` mede
que a varredura externa nao tem lista canonica de repositorios: **nao fiz varredura externa**,
nao usei rede, e nao declaro nada sobre precedencia fora deste repositorio.

O que o registro carrega e **metodologico**, vale aqui, e esta nas Instrucoes como obrigacao do
executor: `R-13` (out-of-sample nao pega erro semantico), `C-043` (a extensao do dominio decide
o sinal e nao foi criterio previo), `R-08` (a medida escolhida por confirmar) e `R-01` (efeito
de selecao que era artefato de construcao).

## Verificacao de integridade da montagem

A cadeia de eventos congelada e a UNICA entrada do replay na etapa 1, e um bundle que a
entregasse sem conferir que ela basta seria um bundle truncado que parece completo. Conferi,
**so sobre a grade primaria ja publicada**, que ela reproduz o que `RES-T-106` secao 4 e
`RES-T-107` secao 3.2 publicam. O script esta em "Dados transcritos 6"
(`sha256 53ee5b5936c2f9d4f6d405c72aa6272c48576bf36c963f0c20615f9e195df121`, 1.811 B); ele
carrega `vazaoAsOf` do proprio `replay.js` vivo e alimenta com a cadeia congelada — nunca com o
repositorio.

Sequencia de estados `vazao.gargalo` obtida:
`criada / criada / criada / contexto_pendente / contexto_pendente`. **Bate** com
`RES-T-106` secao 4 e com "Dados transcritos 3".

| `W` (d) | `n` por instante, obtido | `n` publicado (Dados 3) | cobertura mediana obtida | publicada (`RES-T-106` sec. 4) | `A(W)` obtido | publicado |
|--:|---|---|--:|--:|--:|--:|
| 0,5 | 6/6/0/0/0 | 6 / 6 / 0 / 0 / 0 | 0,000 | 0,000 | 3,2 (m=2) | 3,2x |
| 1 | 9/14/6/0/0 | 9 / 14 / 6 / 0 / 0 | 0,059 | 0,059 | 2,7 (m=3) | 2,7x |
| 2 | 18/23/20/6/0 | 18 / 23 / 20 / 6 / 0 | 0,198 | 0,198 | 8,2 (m=4) | 8,2x |
| 3 | 28/32/29/21/6 | 28 / 32 / 29 / 21 / 6 | 0,287 | 0,287 | 9,1 (m=5) | 9,1x |
| 5 | 36/47/48/44/36 | 36 / 47 / 48 / 44 / 36 | 0,450 | 0,450 | 1,8 (m=5) | 1,8x |
| 7 | 56/69/56/54/50 | 56 / 69 / 56 / 54 / 50 | 0,554 | 0,554 | 2 (m=5) | 2x |
| 10 | 77/91/88/77/76 | 77 / 91 / 88 / 77 / 76 | 0,871 | 0,871 | 2,5 (m=5) | 2,5x |

**56 celulas conferidas, 0 divergencias**: 35 de `n` (7 `W` x 5 instantes), 7 de cobertura
mediana, 7 de `A(W)`, 5 de estado e 2 de `m` de fronteira. A cadeia congelada tem 1.296 eventos
em 114 tarefas e cobre `2026-08-11T20:57:50.063Z` a `2026-08-26T14:05:36.457Z`; ela e maior que
a que `T-106` leu em 25/ago, e a reproducao exata mostra que o descarte `e.at <= T` de
`vazaoAsOf` de fato isola o passado — os eventos posteriores a 24/ago nao contaminam a grade
primaria.

**Nao rodei `vazaoAsOf` em nenhum instante de G1, G2, G3 nem de S1..S22.** Nao conheco `Q`,
nem cobertura, nem argmax em instante nenhum fora dos ja publicados.

## Contaminacao desta montagem, declarada e nao escondida

A etapa 0 e do mesmo ator que vai executar (`PAPEIS.md` §8, papel §0). Declaro, para que a
pergunta 10 do `revisor-critico` tenha o que auditar, exatamente o que eu vi:

1. **Li integralmente** `RES-T-113` secoes 3, 4, 7 e 8, `RC-T-113` achados 1 a 3, `RES-T-107`
   secoes 1.3, 1.4 e 3, e `RES-T-106` secoes 1.3, 1.4 e 4. Portanto ja sei quais `W` a `C2`
   reprova nas **tres grades ja medidas**, e ja sei que `L3 = identica` nas tres. Isso e
   publico e esta congelado no bundle;
2. **Rodei `vazaoAsOf` sobre a grade primaria**, e so sobre ela — ver a secao acima. Os sete
   valores que vi ja estavam publicados em `RES-T-106` secao 4;
3. **Nao rodei nada em instante novo.** Escolhi G1, G2, G3 e a familia S por principio
   declarado — cadencia continuada, fase deslocada, conjunto maximo fora da rede visitada,
   cardinalidade igual a da grade primaria — e **antes** de qualquer numero fora da amostra
   existir. Nenhuma grade foi escolhida pelo valor que produz, porque no momento em que
   escolhi eu nao podia saber que valor produziriam;
4. **A contaminacao que resta e de expectativa, e ela e forte:** `RC-T-113` achado 2 e meu
   proprio parecer contra a entrega-mae, e ele diz que `L3 = identica` e quase estrutural. Eu
   entro na etapa 1 esperando que o criterio de morte dispare. A mitigacao esta escrita nas
   Instrucoes e nao na minha boa-fe: as grades estao fechadas, o desempate esta fixado, o
   controle `N0` obriga a reportar a posicao do corte contra a posicao do argmax mesmo quando
   o resultado for o esperado, e `N1` obriga a medir o **poder** — que e a unica coisa capaz
   de distinguir "o filtro nunca se exerce" de "o teste nunca poderia te-lo detectado".

## Defeito herdado, encontrado nesta montagem e nao silenciado

`research/tarefas/T-113/manifesto-montagem.md` linhas 50-54 abre a secao
`### Dados transcritos 1 — ordenacoes.txt de T-107, integral`, declara a fonte e o `sha256`,
abre uma cerca de codigo na linha 54 — e a linha 55 e `## Ground truth`, um cabecalho de nivel
2. Como `section()` de `montar-contexto.js` (linha 91-94) corta a secao `Instrucoes` no
primeiro `\n## `, o que chegou ao `bundle/instrucoes.md` de T-113 foi a cerca **vazia e nao
fechada**: a transcricao declarada "integral" transcreveu zero bytes. Conferido no arquivo
entregue, `research/tarefas/T-113/bundle/instrucoes.md`, cujas ultimas linhas sao o cabecalho,
o paragrafo de proveniencia e uma cerca sem conteudo.

Isso e um defeito **da montagem de T-113**, nao desta, e nao muda o veredito de `RES-T-113`
(que leu `ordenacoes.txt` como transcricao no manifesto, nao no bundle). Registro porque
`OP-451` ja mede outra falha de exclusao da mesma montagem e porque, sem registro, o proximo
montador repete: e o mesmo mecanismo, e ele nao tem guarda no codigo. **Esta montagem se
protege dele por construcao** — nenhuma linha das transcricoes comeca com `## ` (conferido por
`grep -c "^## "` em `replay.js`, na cadeia congelada e nos tres scripts: zero em todos),
`varredura_w.txt`, que tem duas, vai indentada em 4 espacos com a regra de reconstrucao
declarada, e a secao `Instrucoes` termina num sentinela verificavel. Nao abro oportunidade
daqui: o papel §9.5 manda propor por `outbox/propostas.md`, e a outbox so existe depois deste
bundle. Fica registrado aqui e vai para a fila na etapa 1.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| RES-T-113 | research/tarefas/T-113/outbox/resultado.md | 9fbb2388621c3207d8dfb1938646b814982702140b300ce40fcd73bc8539961a | a entrega-mae. Secao 1.2 prova que a cobertura e nao-decrescente em `W` e que o admissivel e um prefixo; secao 1.3 define `L1`, `L2` e `L3`; secao 3.1 traz a cobertura mediana da grade primaria; secao 4 traz o resultado nas duas grades; 7.2 e a anomalia que criou T-114; secao 8 diz o que a medicao NAO autoriza. MUTAVEL — T-113 esta em_conformidade, sob RC-T-113 aberto |
| RC-T-113 | research/revisoes/RC-T-113-a-unica-conclusao-positiva-contra-o-objetivo-secao-8-1-e-ofe.md | 750e787d4081c78466cbb36a0e1014b8fc4fcf6cd323f6a55e3c2510a5f3a2fb | parecer `maior` ABERTO contra a entrega-mae, e o insumo mais importante deste bundle. Achado 1 mede que filtrar-e-maximizar e maximizar-no-restrito sao a MESMA operacao para regra binaria; achado 2 e a explicacao rival estrutural que T-114 tem de controlar; achado 3 mede que a cobertura da grade secundaria ESTA publicada e da a terceira grade com `L3 = identica` |
| PROP-T-113 | research/tarefas/T-113/outbox/propostas.md | a8132061297f4a2bc2565d069277a5242ac0469f24db8158b58f419bf557d994 | o texto integral da proposta que virou T-114, contra o qual conferi por igualdade de string que `tarefa.md` NAO esta truncada (`OP-138`) e que a classe `plataforma` foi carregada (`OP-443`); e a decisao de agente-1 que a confirmou |
| RES-T-107 | research/tarefas/T-107/outbox/resultado.md | 07a541baa778c26c5b17b2530344b72442d6a710fe509bc2c92021c8b7c1f4c0 | secao 1.3 e a FONTE NORMATIVA de `Q = P75/P25` e do quantil tipo 7, com a formula fechada — o executor reimplementa dela; secao 3.2 publica `Q`, `m` e os postos da grade primaria, que sao ground truth; secao 7.1 e a premissa que T-113 enfraqueceu. MUTAVEL — T-107 em_conformidade, sob RC-T-107 aberto |
| RC-T-107 | research/revisoes/RC-T-107-a-diferenca-de-ordenacao-da-grade-primaria-vem-inteira-do-re.md | ef6d7d246fc7de16a4260b3c50406e68ec2a4976f8f6c8cac401c9a44b32e50b | parecer `maior` ABERTO. Achado 1 mede que a grade primaria nao e corroboracao independente dos oito pontos no regime `m >= 5` — e a razao pela qual a nao-independencia de G2 dentro de G3 e das 22 janelas deslizantes tem de ir declarada e nao contada como replicacao |
| RES-T-106 | research/tarefas/T-106/outbox/resultado.md | 02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30 | secao 1.4 e a FONTE NORMATIVA de `C1`, `C2`, `C3` e da guarda de 3 instantes; 1.3.1 a 1.3.3 definem a grade de `W` e as duas grades de instantes que compoem o conjunto definidor; 1.6 define a leitura top-1 movel; secao 4 publica a cobertura mediana e `A(W)` da grade primaria, o ground truth. MUTAVEL — T-106 bloqueada sob RC-T-106 bloqueante e aberto |
| RC-T-106 | research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md | ba799723c655f8656dc1ed2dab68b97647c8f595c676adf03d3e2cce172cdde4 | parecer BLOQUEANTE e ABERTO contra a fonte normativa de `C2`. Achado 5 mede que `C1` e inalcancavel por construcao — a analogia que a proposta de T-114 invoca; achado 3 obriga a marca da guarda em `W = 0,5d` em toda tabela |
| RES-T-072 | research/tarefas/T-072/outbox/resultado.md | 3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f | secao 5 e a UNICA fonte de `n` e de `passagens` nos oito pontos, e a serie de `media_recente_horas` por `W` la; secao 9.1 data a troca de gargalo em 2026-08-22T16:00Z, que atravessa G2 e G3 e tem de ser tratada como `RES-T-106` secao 1.6 trata. MUTAVEL — T-072 bloqueada sob RC-T-072 bloqueante e aberto |
| RC-T-072 | research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md | bfb7da09fbbb1de04a2635dcb480d6f082b739030121d075dac5cb96edcd7ddf | parecer BLOQUEANTE e ABERTO contra `RES-T-072`. Entra porque omitir bloqueante aberto contra fonte usada seria a omissao que `OP-367` mediu. NAO e o objeto de T-114: a forma mediana que ele propoe e a proposta IRMA de `PROP-T-107`, que varia a GRANDEZA `s` enquanto esta varia os INSTANTES |
| RES-T-047 | research/tarefas/T-047/outbox/resultado.md | 80399416c8c55347f70d5fd7ced6811af276c1385d3b370ec1f8e5b411921155 | secao 4 define, com fonte e linha por valor, os oito pontos que compoem a primeira parte do conjunto definidor, e publica a coluna `passagens` (34/34/41/41/52/64/68/71). Unica fonte deste bundle vinda de tarefa `concluida` |
| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | 5a7696111a43f2531a65bfa434fe5aa2a24c564095711bae9c216315c068ca90 | LEITURA, nao alvo e nao programa: `LIMIARES`, `medirVazao`, `janelaRecenteDias` e o gatilho publicado — o que `media_recente_horas`, `passagens` e `vazao.gargalo` significam no codigo vivo que herdaria esta decisao, e a referencia de linha que `replay.js` cita (`:82`, `:97-160`, `:104`, `:117`, `:127-133`, `:487`). NAO carregavel: `OP-394`, os cinco `require` relativos estao fora do bundle. NAO executar (grava projecao) |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 3e7aa07685b9de1f791253e7af6d38dde40dc666c552691bf5dbb7d77562a403 | papel integral do executor, porque `bundle/papel.md` e apenas ponteiro (`OP-143`) |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-106/outbox/codigo/replay.js | irresoluvel pela ferramenta: sem front matter, `researchFrameworkSource` recusa, e `artefatoOutboxConcluida` exige `concluida` enquanto T-106 esta `bloqueada` (`OP-445`, que nomeia este arquivo). SUPRIDO por transcricao integral verbatim em "Dados transcritos 1", com `sha256 dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a`, 7.260 B. Nao ha perda: o arquivo e o instrumento que a tarefa EXIGE |
| research/tarefas/T-106/outbox/tabelas/varredura_w.txt | mesma causa e mesma `OP-445`. SUPRIDO por transcricao integral INDENTADA em "Dados transcritos 3", `sha256 cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12`, 5.256 B. Indentado porque tem duas linhas iniciadas por `## ` que cortariam a secao `Instrucoes` — ver "Defeito herdado" |
| research/tarefas/T-113/outbox/codigo/reconciliacao.js e tabelas/ordenacoes_c2.txt | mesma irresolubilidade (T-113 em `em_conformidade`, `OP-458`), e excluidos POR ESCOLHA e nao por impedimento: `reconciliacao.js` implementa `L1`, `L2`, `L3` e o quantil tipo 7, e as definicoes estao em `RES-T-113` secao 1.3 e `RES-T-107` secao 1.3, que ESTAO congeladas. Reimplementar da definicao e reproduzir o ground truth e controle mais forte que copiar o codigo — o mesmo criterio que a montagem de T-113 aplicou a `estatistica.js` |
| research/tarefas/*/eventos/*.md (1.297 arquivos) | a cadeia viva de eventos. Nao congelavel como entidade: cada arquivo tem `id` de UUID, e declarar 1.297 entidades para entregar 57 KB de conteudo util seria absurdo antes de ser caro. SUPRIDA pela projecao `(tarefa, instante, estado_destino)` em "Dados transcritos 2", que e exatamente a estrutura que `carregarCadeias` de `replay.js` produz, com `sha256 af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 57.505 B, 1.296 linhas, 114 tarefas. A projecao descarta payload, hash de cadeia, ator e motivo — nada disso entra em `vazaoAsOf` |
| research/ferramentas/tarefas.js, metadata.js, lease.js, papeis.js, propor.js, revisao-critica.js, labs.js, oportunidades.js | os `require` relativos de `retrospectiva.js` e a dependencia de `carregarCadeias`. `retrospectiva.js` entra como LEITURA e nao como programa; fechar a transitividade (`OP-394`) custaria a cadeia inteira de ferramentas para arquivos que ninguem vai executar. `carregarCadeias` nao e usado na etapa 1 — a entrada e a cadeia congelada |
| research/projecoes/ (retrospectivas publicadas) | nenhuma tem coluna `media_recente_horas` — medido em `RES-T-106`, reconferido em `RC-T-106`, zero ocorrencias em nove arquivos — entao nao acrescentam a grandeza que `Q` ordena nem o `n` por `W`. Excluidas por redundancia declarada e nao por esquecimento: foi a omissao SILENCIOSA de projecao que `OP-367` mediu contra a montagem de T-072 |
| research/oportunidades/OP-074, OP-093, OP-118, OP-138, OP-143, OP-147, OP-179, OP-247, OP-253, OP-266, OP-336, OP-367, OP-377, OP-394, OP-443, OP-445, OP-446, OP-448, OP-450, OP-451, OP-458 | achados de processo, todos resumidos nas Instrucoes ou nesta secao com o numero que os sustenta e com o que o executor deve fazer a respeito — que e, em quase todos, nao abrir duplicata. Congelar 21 integrais convidaria a reconciliar defeito de fluxo alheio, que nao e esta tarefa |
| research/tarefas/T-107/bundle/, T-106/bundle/ e T-113/bundle/ | copias congeladas mais antigas das mesmas fontes. Usar as vivas evita servir dois `sha256` do mesmo arquivo no mesmo bundle |
| research/migracao/propriedade.md | nenhuma das doze entidades deste bundle aparece no manifesto de propriedade, conferido por busca literal por `RES-T-113`, `RC-T-113`, `PROP-T-113`, `RES-T-107`, `RC-T-107`, `RES-T-106`, `RC-T-106`, `RES-T-072`, `RC-T-072`, `RES-T-047`, `retrospectiva`, `agente-cientifico` e `T-114` — zero linhas em 691. Ele e lido para VALIDAR a montagem, e o `sha256` dele fica no `prova-contexto.md`; nao e fonte desta tarefa |
| research/tarefas/T-112, T-105 e demais tarefas irmas vivas | nenhuma toca `C2`, `Q` nem a selecao de `W`. Os eventos delas ESTAO na cadeia congelada, porque a vazao e medida sobre a fila inteira — o que esta excluido e o conteudo documental delas, nao a existencia delas no denominador |
| legacy/ (todo o corpus, exceto as duas fontes do portao) | o objeto e o criterio de admissibilidade de um parametro de alarme de fluxo, nao corpus aritmetico. `REGISTRY.md` e `RETRACTIONS.md` foram LIDOS para o portao de precedencia, e o resultado esta na secao propria; nenhum dos dois entra no bundle, porque o que T-114 precisa deles sao quatro licoes de metodo, ja transcritas nas Instrucoes com o ID que as sustenta |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| serie de `media_recente_horas` e `n` em qualquer instante posterior a 2026-08-26T14:05:36.457Z | e o fim do dado: o evento mais recente da cadeia congelada. G1 para em `2026-08-26T12:00Z` e G3 em `2026-08-26T09:00Z` justamente por isso. NAO SUPRIDA e nao suprivel: instante futuro nao existe. Consequencia declarada — a extensao temporal fora da amostra tem 6 instantes e nao mais, e nenhuma janela de 5 alcanca 26/ago inteiro |
| `n(W, t)` nos oito pontos para `W` = 0,5d, 1d, 3d, 5d e 10d | herdada de T-113. `RES-T-072` secao 5 publica `n` so para `2d` e `7d`, e o bracket de `RES-T-113` secao 3.2 e o que existe. NAO alcanca T-114: os oito pontos sao conjunto DEFINIDOR e estao proibidos como grade aqui. Entra so como contexto do que ja foi medido |
| cobertura por instante da grade secundaria de 21 instantes | nao publicada. A MEDIANA esta, em `varredura_w.txt` — que este bundle transcreve integralmente —, e `RC-T-113` achado 3 mede que `RES-T-113` errou ao declara-la indisponivel (`OP-451`). Nao prejudica: a grade secundaria e definidora e nao entra nas 25 |
| serie de `vazao.paradas` filtrada por estado ao longo do tempo | herdada de `RES-T-047` secao 5, `RES-T-072` secao 12 item 5, `RES-T-106` limitacao 4, `RES-T-107` limitacao 2 e `RES-T-113`. Continua nao resolvida em toda a linhagem, e nao alcanca o objeto de T-114 |
| o instrumento que produziu as colunas de `RES-T-072` secao 5 | `RC-T-072` achado 3 mede que "nao esta no repositorio nem na entrega". `replay.js` de T-106 e a reimplementacao dele e esta transcrita aqui, mas ela NAO reproduz os oito pontos — reproduz a grade primaria, que e o que a secao "Verificacao de integridade da montagem" confere. Os oito pontos entram por transcricao publicada, nunca por recomputacao |
