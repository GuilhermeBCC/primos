---
id: RC-T-131-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-131
ator: sub-agente-1-m
severidade: maior
estado: aberta
origem: revisao de merito da reentrega de T-131 (2a passagem por em_revisao)
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# RC-T-131-r3 — a reentrega reproduz inteira e os tres ramos nao dispararam, mas o merito desta entrega ja tinha parecer vigente (RC-T-131-r2) e o artefato dela foi consertado fora de T-131 durante a propria revisao

## Contrato e execução

**O que a reentrega promete.** `Estado de execução: passou` — os três ramos do critério de morte
não dispararam; as duas FALTAS formais da devolução `000010` foram sanadas (§2 e §5); o defeito
(i) foi consertado e provado por controle positivo (§3); o defeito (ii) foi conferido no corpo e
corrigido (§4); a autoridade por fase não mudou (§6); e a §3 declara ter **ampliado** o conserto
para contar a segunda metade do critério de encerramento em vez de afirmá-la em prosa fixa.

**O que eu medi, sem usar número nenhum da entrega.** O objeto sob revisão é o `projetar.js` do
commit `5b63b532` — `tr -d '\r' | sha256sum` devolve
`32c39e5c820a159e04e6e4ccb68193de9cd093c3b25b700826bbed7482d43b13`, que é exatamente o digest que
a §5 publica.

| afirmação da entrega | o que eu medi | bate? |
|---|---|---|
| `index.md` ANTES: 130 linhas, `0b7a58ec…` | `git show 8e2e963856ec…:research/projecoes/index.md \| tr -d '\r' \| sha256sum` → `0b7a58ec4cce…e552`, 130 linhas | sim, byte a byte |
| `index.md` DEPOIS: 152 linhas, `b6e8dd6d…` | `git show 5b63b532:research/projecoes/index.md` → `b6e8dd6dbff1…1527`, 152 linhas; o arquivo vivo hoje tem o mesmo digest | sim, byte a byte |
| pai por extenso `8e2e9638…` | `git rev-list -1 --skip=1 d14ff8ee` devolve o mesmo SHA | sim |
| a seção de reconciliação não existia antes | `git show 8e2e963856ec…:…/index.md \| grep -c 'Reconcilia'` → `0` | sim |
| reconciliação 80 / 70 / 10, com os 10 IDs | `buildGraph()` → `{"total":80,"ambos":70,"so_legado":["C-012","C-013","C-020","C-083","C-112","C-043","C-044","C-092","C-093","C-094"],"so_research":[]}` — os 10 são exatamente os 10 do `criterio_de_morte` | sim |
| 70 dossiês | `ls research/evidencias/brain \| wc -l` → 83; `ls research/evidencias/brain/*/evidencia.md \| wc -l` → 70 | sim |
| 630 entidades, nenhuma em `migrada`; bate com `AGENTS.md`:253 | `stats` → `entidades_total: 630, entidades_migradas: 0`; `sed -n '251,255p' AGENTS.md` traz *"as 630 estão nessas três fases, nenhuma chegou a `migrada`"* | sim |
| `applyResearchOwnership` intocado; `:77` é `if (!ownership \|\| ownership.fase !== "migrada") return claim;` | a linha é idêntica em `5b63b532` e na árvore viva; no diff `ee4820d6..5b63b532` a única ocorrência do nome é um comentário | sim |
| controle positivo: 4/5 antes, 5/5 depois | rodei o harness em **três** versões: `bfe85ba6` → `4/5, exit 1`, falhando **só** no regime nomeado; `5b63b532` (a entrega) → `5/5, exit 0`; árvore viva → `5/5, exit 0` | sim |
| `numstat bfe85ba6 HEAD -- nucleo.test.js` → `44 0` | `git diff --numstat bfe85ba6 5b63b532 -- research/testes/nucleo.test.js` → `44	0` | sim |
| `npm test` 0 falhando; `validar.js` PASSOU | hoje: `tests 265`, `pass 263`, `fail 0`, `skipped 2`; `node research/ferramentas/validar.js` → `[RESEARCH] PASSOU: 4713 documentos, 4713 IDs`, `exit 0`; `projetar.js` regenera `80 claims, 13 retratacoes` e o `index.md` sai com o mesmo `b6e8dd6d…` | sim, com a deriva que a própria entrega prevê |

**A lacuna, e ela tem três partes.**

1. **O mérito desta entrega já tinha parecer vigente quando esta ordem foi servida.**
   `git diff 7622a8fb -- research/tarefas/T-131/outbox/resultado.md` é **vazio** (0 bytes): a
   entrega em `resultado_entregue` é byte a byte a do commit `7622a8fb` (2026-08-31 23:17:39
   -0300). `RC-T-131-r2` foi escrito às 23:39:55 do mesmo dia, **depois**, e cita os digests
   `0b7a58ec…`/`b6e8dd6d…`, o `tests 247 / pass 245` e o `numstat 44 0` — todos privativos desta
   reentrega. O `porque` da minha ordem (*"a entrega … é posterior ao parecer"*) é falso, e a
   causa já está medida e aberta em `OP-559`: `vigenciaDoParecer` compara data **local sem hora**
   contra instante **UTC**. **Digo isto no primeiro parágrafo porque a alternativa seria
   apresentar como julgamento novo o que é a segunda medição do mesmo objeto.**
2. **O escopo declarado continua não sobrevivendo inteiro.** A `tarefa.md` tem cinco instruções.
   A instrução 5 segue **não executada** — a própria §10 diz isso —, e o defeito que ela nomeava
   por antecipação está na árvore: `projetar-espinha.js`:28,51 filtra por `FASES_NA_CAMADA` lendo
   `propriedade.md`, e `projetar.js:enumerarClaims` **não consulta `propriedade.md`**. É o Achado
   1 de `RC-T-131`, aberto.
3. **A ampliação que a §3 declara saiu errada, e eu a reproduzi na versão entregue** — Achado 1.

A conclusão central sobrevive: os três ramos não dispararam, e eu os medi um a um. O que não
sobrevive é `passou` como afirmação sobre um contrato de cinco instruções.

## Achados

### Achado 1 — `maior` — a ampliação da §3 publica **estado** no slot da **condição**, e eu reproduzi isso na versão entregue

Renderizei o `renderIndex` de `5b63b532` sobre grafos sintéticos com `so_legado = so_research = 0`,
variando só `entidades_migradas`:

```
migradas=12/630   > pode cair quando 12 das 630 entidades do manifesto estao em `migrada`.
migradas=629/630  > pode cair quando 629 das 630 entidades do manifesto estao em `migrada`.
```

Lida como está escrita, a projeção entregue diz que a leitura do legado **pode cair com 629 de
630 migradas**. A regra oposta está escrita algumas linhas acima, no primeiro ramo da mesma
função: *"quando as duas listas acima ficarem vazias E todas as entidades estiverem em fase
`migrada`. As duas condicoes, nao uma."* A função se contradiz entre dois de seus próprios ramos,
e o ramo só é alcançável no dia que ainda não existe — que é a estrutura abstrata que a §11 da
própria entrega enuncia, aplicada ao parágrafo que a §11 estava certificando.

Este é o Achado 1 de `RC-T-131-r2`. **Não o abro de novo: confirmo-o por medição própria e
registro o que mudou desde então** — ele já **não está mais na árvore**. O commit `344c2b8a`
(2026-09-01 10:30:09 -0300) introduziu `descreveCondicaoMigracao` e trocou a asserção de
`nucleo.test.js`, encerrando `OP-550`. Medido na árvore viva, os mesmos regimes rendem
*"pode cair quando as 618 entidades restantes alcancarem a fase `migrada`"* e *"pode cair quando
a entidade restante alcancar a fase `migrada`"*. **O conserto é real e não é de `T-131`:** a
tarefa está em `em_revisao` desde o evento `000014` (2026-09-01T02:26:05.735Z) e nenhum evento
dela registra a mudança. As duas coisas são verdade ao mesmo tempo — o defeito está de pé na
entrega e caiu na árvore —, e é isso que impede que ele suba de `maior`.

**Menor conserto:** nenhum em código; ele já foi aplicado fora da tarefa. Na entrega, a frase da
§3 *"o mesmo fato de antes, agora contado"* é o que não se sustenta: contar o estado não
transforma um slot de condição em condição. Registrado como `Z-029` o fato de o artefato da
entrega ter mudado durante a revisão dela.

### Achado 2 — `menor` — a §8 oferece um número que mede a reentrega para sustentar uma afirmação sobre a mudança de enunciado, e a mudança de enunciado **removeu** uma asserção

A §8 se intitula *"O teste mudou de enunciado, e não foi afrouxado"* e oferece como prova
`git diff --numstat bfe85ba6 HEAD -- research/testes/nucleo.test.js` → `44 0`, *"44 inserções e 0
remoções"*. Reproduzi o `44 0` e ele está certo — **mas mede o intervalo errado para a afirmação
do título.** `bfe85ba6` é de 2026-08-31 23:02:08; a troca de enunciado é de `d14ff8ee`, 18:45:26,
e portanto **já está dentro do baseline**. Medindo o intervalo que a §8 discute:

```
$ git diff --numstat ee4820d6 d14ff8ee -- research/testes/nucleo.test.js
90	1
$ git diff ee4820d6 d14ff8ee -- research/testes/nucleo.test.js | grep '^-' | grep -v '^---'
-  assert.equal(graph.claims.length, registry.claims.length);
```

Houve **uma** remoção, e é exatamente a asserção cujo enunciado a §8 existe para discutir. A
substância sobrevive — `RC-T-131` auditou a substituição e concluiu que o eixo que carrega peso
não foi afrouxado —, então isto não altera a conclusão: é o número não medindo o que a frase ao
lado dele afirma. **Menor conserto:** citar o diff que cobre `d14ff8ee`, ou escopar o título ao
conserto.

### Achado 3 — `menor` — o bloco rotulado `Saída` do controle positivo omite também a linha que identifica **qual** `projetar.js` foi medido

`regime-so-research.js`:18–20 imprime, antes de qualquer caso e fora de qualquer condicional,
`modulo medido: <caminho absoluto>` seguido de uma linha em branco; e as duas linhas
`publica "…"` / `linha: …` são impressas para **todo** caso, não só para o `FALHOU`. Rodei o
script três vezes e comparei com o bloco colado na §3: o bloco não tem o cabeçalho e só traz as
linhas extras do caso que falhou.

Isto confirma o Achado 3 de `RC-T-131-r2` e acrescenta o item que mais pesa: num controle
positivo cujo argumento inteiro é *"apontado para a versão anterior falha; apontado para a viva
passa"*, a linha suprimida é justamente a que diz **para onde o script foi apontado**. Sem ela, o
leitor tem de confiar na legenda. **Menor conserto:** colar a saída inteira, ou rotular o recorte
como recorte — a mesma regra que a devolução `000010` aplicou aos números sem comando.

### Achado 4 — `maior` — pergunta 10: a tabela de Exclusões do bundle está vazia e `projetar-espinha.js` ficou de fora, e ele mede a mesma coisa por outro caminho

`find research/tarefas/T-131/bundle/arquivos -type f` devolve **37** arquivos. Das cinco
`ENTRADAS POR CAMINHO` que a `tarefa.md` nomeia, **quatro** não estão lá — `projetar.js`,
`projetar-espinha.js`, `research/evidencias/brain/` e `nucleo.test.js`; só `propriedade.md` está.
`bundle/prova-contexto.md`:69–73 declara a tabela de **Exclusões vazia**, isto é, afirma que nada
ficou de fora.

O papel manda perguntar, por exclusão, se a conclusão sobreviveria àquela fonte estar dentro, e
manda `bloqueante` quando a fonte mediria a mesma coisa por outro caminho. `projetar-espinha.js`
é literalmente esse caso. **Medi antes de classificar:** `lerEspinha()` filtra por
`FASES_NA_CAMADA = {preparada, validada, migrada}` consultando `propriedade.md`;
`enumerarClaims()` não consulta `propriedade.md` e usa `meta.legado_id || entrada.name` como
chave. As duas regras são diferentes, mas hoje devolvem o mesmo 70, porque as 70 entidades com
dossiê estão todas em `preparada` — o que eu confirmei pelo `stats` (`entidades_migradas: 0`,
`entidades_total: 630`) e pela contagem de `evidencia.md` no disco. **Logo a conclusão sobrevive
à fonte estar dentro, e por isso `maior` e não `bloqueante`** — a divergência é latente, não
atual, e o executor declarou o conflito na §9 em vez de omiti-lo, que é o comportamento certo.

Isto é o Achado 1 de `RC-T-131` e a `OP-534`, ambos abertos; confirmo os dois por medição própria
e **não rebaixo nem reclassifico nada**.

## Explicação rival

**A rival mais barata para esta rodada:** *a reentrega é reescrita de documento; o único fato de
código é um ternário de uma linha, e o resto é o mesmo estado que `RC-T-131` já julgou — logo
este parecer não tem objeto próprio.*

**Ela não cai inteira, e a parte que sobrevive é a razão de este parecer ser curto.** O que a
derruba: o delta de código entre a primeira entrega e a reentrega não é decorativo —
`git diff --numstat d14ff8ee 5b63b532` devolve `44 10` em `projetar.js` e `44 0` em
`nucleo.test.js`, e o controle positivo **reaparece** quando eu mesmo o rodo nas três versões,
falhando em `bfe85ba6` exatamente no regime nomeado. O que ela acerta: o objeto que eu julguei é
byte a byte o que `RC-T-131-r2` julgou (`git diff 7622a8fb -- outbox/resultado.md` = 0 bytes), e
a única razão de eu ter sido despertado é o defeito `OP-559`. Registro isso em vez de encená-lo
como julgamento inédito.

**Rival sobre o Achado 1:** *"pode cair quando 629 das 630 estão em `migrada`" é ambíguo em
português, não falso.* Não sobrevive, e o teste é interno à própria função: o primeiro ramo dela
escreve `Hoje <divergência>, e <migração>`, com **`Hoje`** explícito. Onde o autor quis marcar
tempo presente, ele marcou; no terceiro ramo o slot é `pode cair quando`, e ali não há marca
nenhuma.

**Rival sobre o Achado 4:** *a exclusão não importa porque o executor mediu na cópia viva.* É
verdade e por isso o achado não é `bloqueante` — mas não desfaz a tabela de Exclusões afirmar
vazio enquanto quatro entradas nomeadas por caminho não entraram. O custo dessa afirmação é
observável: a instrução 5, que só se cumpre lendo `projetar-espinha.js`, é a única das cinco que
nunca foi executada, em duas entregas.

## O que não caiu

- **Os três ramos do critério de morte, medidos por mim, um a um.** (a) a projeção publica **80**
  claims contra 80 do `REGISTRY` e nomeia os 10 que só existem no legado — não há truncamento, e
  muito menos silencioso; (b) `projetar.js`:77 é idêntica em `5b63b532` e na árvore, e a
  sobreposição segue só em `migrada` — enumerar não virou autoridade; (c) `npm test` `fail 0`,
  `validar.js` `exit 0` com `PASSOU`, e `node research/ferramentas/projetar.js` regenera
  `80 claims, 13 retratacoes` produzindo um `index.md` com o mesmo digest da entrega.
- **A deriva dos números é deriva, e a entrega antecipou a razão.** Ela mediu `247/245` e `4667`;
  eu meço `265/263` e `4713`, e o que importa — `fail 0` e `exit 0` — não mudou. A entrega já
  dizia que os documentos crescem a cada rodada do próprio fluxo e que por isso o comando tem de
  vir junto; com o comando ao lado, a diferença se distingue de erro em um passo. Isso é o
  oposto do que a devolução `000010` reprovou.
- **O controle positivo reaparece nas minhas mãos.** Rodei o harness contra `bfe85ba6`
  (`4/5`, `exit 1`, falhando **só** no regime `so_legado=0 so_research>0`), contra a entrega
  (`5/5`, `exit 0`) e contra a árvore viva (`5/5`, `exit 0`). Controle que não reaparece
  invalidaria o negativo; este reapareceu.
- **O par ANTES/DEPOIS bate byte a byte, e o fato que ele carrega é o certo.** `- Claims: 80` é
  idêntico nas duas versões: a seção nova não corrigiu contagem nenhuma, e a entrega diz isso em
  vez de deixar parecer que corrigiu. Tentei derrubar esta parte e não consegui.
- **A recusa da troca cega continua sendo a decisão certa da tarefa.** Cumprir a instrução 1 ao
  pé da letra teria disparado o ramo (a) do próprio critério de morte. Medir antes de codar e
  recusar é o comportamento pedido.
- **O defeito (ii) está corrigido e a procedência do erro está declarada.**
  `grep -n '2\.4' research/ferramentas/projetar.js` devolve uma ocorrência, e é a linha que diz
  que §2.4 **não** é a norma; o `index.md` endereça `AGENTS.md`:252, e eu conferi no corpo que
  `AGENTS.md`:66 é *"### 2.4 Todo número cita sua fonte"* e que :251–255 traz a regra de
  autoridade. A entrega registra que o endereço errado veio do bundle congelado e se recusa a
  reescrever o bundle — as duas coisas certas.
- **A entrega não silencia o que a prejudica.** `OP-534` é confirmada como conflito na §9, a
  instrução 5 é declarada não executada na §10, e a §10 afirma explicitamente que isto **não**
  solta `fontes-legadas/`. Conferi este último: `propriedade.md` declara 630 entidades, nenhuma
  em `migrada`.
- **As três propostas da outbox já estavam decididas** por `agente-2` em 2026-08-31 (`T-136`
  criada; duas encaminhadas a oportunidade). Nada pendente no canal, e nada a decidir por mim.

## Oportunidades

- **`Z-029`** (nova, minha) — *artefato de entrega em `em_revisao` é mutável por outra rodada*: o
  `sha256` que a §5 publica como prova (`32c39e5c…`) já não identifica a árvore (`cec25785…`),
  porque `344c2b8a` consertou `projetar.js` e `nucleo.test.js` para encerrar `OP-550` enquanto
  `T-131` estava em revisão, e nenhum evento de `T-131` registra isso. Roteada para a zeladoria
  pela própria ferramenta, com corpo preenchido e o menor conserto declarado como *não cabe num
  ato — promover*.
- **`OP-559`** — **aberta**, e é a razão de esta ordem existir. Não a resolvo aqui: o conserto é
  em `despertar.js:vigenciaDoParecer` e tem papel próprio.
- **`OP-534`** — **aberta**, agora confirmada pelas três pontas: `RC-T-131`, a §9 da entrega e o
  meu Achado 4.
- **`OP-533`** — **aberta**: `presente_em` e `graph.reconciliacao` seguem sem consumidor fora do
  `index.md`. Concordo que é escopo de outra tarefa e não a transformo em bloqueio.
- **`OP-550`** — **encerrada** em 2026-09-01, fora de `T-131`. Registro o desencontro no `Z-029`,
  não aqui.
- **`RC-T-131`** e **`RC-T-131-r2`** seguem **abertos**, ambos `maior`. Não resolvo, não retiro e
  não rebaixo nenhum dos dois: os achados deles reproduzem nas minhas mãos, e rebaixar severidade
  não é ato de crítico.
