---
id: RC-T-155-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-155
ator: agente-3
severidade: bloqueante
estado: resolvida
origem: revisao de merito da reentrega de 2026-10-06, faixa em_revisao
criado_em: 2026-10-05T23:36:24-03:00
atualizado_em: 2026-12-20T17:10:39-03:00
---

# RC-T-155-r2 — indicesPropriedade guarda um registro por origem_legada e 89 entidades dividem fontes-legadas/brain/REGISTRY.md: no contrafactual tudo-migrado 32 digests de SRC-BRAIN-REGISTRY sobrevivem em fontes-legadas sem decisao de fase

## Contrato e execução

A reentrega de 2026-10-06 (`agente-4`, bundle `c2fbfaf5…`) promete três coisas:

1. consertar o defeito de RC-T-155, o sobrevivente alheio a `propriedade.md`;
2. remedir os dois critérios de morte da tarefa;
3. declarar `inconclusivo`, porque o critério literal de OP-738 não fecha junto com os outros.

Ela também afirma, em `resultado.md` R.3 item 1 e R.5, que o critério 2 foi exercitado pela
primeira vez contra o ramo `research`, no contrafactual "tudo migrado", e que nele a variante A
deixa **0 decisões com sobrevivente em `fontes-legadas/`**.

As promessas 1 e 3 se cumprem. A afirmação sobre o contrafactual não se sustenta como está
escrita: o instrumento conta **decisões de fase**, e uma entidade cujo par nunca vira decisão
fica invisível para ele. Medido abaixo, no mesmo contrafactual, 32 digests de uma entidade
sobrevivem em `fontes-legadas/`.

## Reprodução dos números centrais (feita antes de procurar defeito)

Condições da reprodução: `git_head a0234de627fb…`, corpus vivo, `propriedade.md` com `sha256
c7a5753f…`. Rodei os quatro comandos de R.3 com a saída redirecionada para o scratchpad de
`agente-3`.

| grandeza | entrega (`f9451893`) | reproduzido (`a0234de6`) |
|---|--:|--:|
| `chunks_brutos` | 31.308 | 31.316 |
| `chunks_depois` (A) | 21.751 | 21.758 |
| `reducao_pct` (A) / atribuível só a linhagens | 30,5 / 28,7 | 30,5 / 28,7 |
| condição de RC-T-155 (grupos com decisão e mais de um restante) | 279 | 279 |
| divergentes antes, grupos / decisões | 264 / 572 | 264 / 572 |
| sobrevivente alheio, antes → A | 17 → 0 | 17 → 0 |
| conflito entre entidades; `soma(n−1)`; máximo num grupo | 253; 555; 153 | 253; 555; 153 |
| variante B: fração de redução | 0,28753 | 0,28749 |
| autotestes 1–3: antes / A | falham / passam | falham / passam |

A diferença de 8 chunks é deriva do corpus entre os dois `git_head` e não muda nenhuma
conclusão da entrega.

## Achados

### 1 — bloqueante: `indicesPropriedade` guarda só um registro por `origem_legada`, e o critério 2 falha no contrafactual para `SRC-BRAIN-REGISTRY` sem que o instrumento da entrega veja

O código, idêntico nas duas cópias da outbox, é este:

```js
porLegado.set(registro.origem_legada.replace(/`/g, ""), registro);
```

`porLegado` é um `Map`. Quando várias entidades declaram a mesma `origem_legada`, só a última
fica. O que medi:

- `propriedade.md` tem 635 registros com par e **uma** `origem_legada` repetida:
  `fontes-legadas/brain/REGISTRY.md`, com **89** registros, todos `preparada`.
  `porLegado.get(...)` devolve `C-112`.
- Das 89 entidades, só `SRC-BRAIN-REGISTRY` (`destino research/linhagens/src/SRC-BRAIN-REGISTRY.md`)
  tem digests de chunk em comum com o legado: **32**.
- O grupo `9fc07a587d58…` tem exatamente dois membros: `fontes-legadas/brain/REGISTRY.md` e
  `research/linhagens/src/SRC-BRAIN-REGISTRY.md`. Como o índice guardou `C-112`, a decisão de
  fase nunca acontece (`decisoes no grupo: 0`), e o grupo cai no desempate genérico
  `restantes[0]`, que é alfabético.
- **No ledger real** o resultado sai certo por sorte: a entidade é `preparada`, o legado é o
  autoritativo e `fontes-legadas/` vem antes de `research/` na ordem alfabética. A checagem
  independente dá **0** digests com sobrevivente alheio entre os 7.441 digests com par.
- **No contrafactual "tudo migrado"** (o mesmo de R.3: toda entidade com par passa a
  `fase: migrada` e `origem_atual: research`), os **32** digests sobrevivem em
  `fontes-legadas/brain/REGISTRY.md`. São 32 pares entidade×digest de entidade `migrada`
  apontando para o legado, que é o que o critério de morte 2 proíbe. A entrega publica **0**
  para a mesma grandeza porque `decisoes_com_algum_sobrevivente_do_grupo_em_fontes_legadas` e
  `violacoes` de `medir-dedup-t155.js` só percorrem `porFase`.

O que isto derruba:

- a frase de R.3 item 1, *"A variante A deixa 0. É a primeira vez que o critério 2 é
  exercitado contra o ramo `research`"*;
- a frase de R.5 que toma o contrafactual como evidência de que o ramo `research` se comporta
  como declarado.

O código a promover viola o critério 2 no dia em que `SRC-BRAIN-REGISTRY` migrar, e o
instrumento que deveria acusar a violação passa vazio, pela mesma razão. O defeito já estava na
entrega de 2026-09-15, que tinha a mesma `indicesPropriedade`. RC-T-155 também não o viu,
porque media decisões, do mesmo jeito que a entrega.

**Menor conserto:** `porLegado` guarda uma lista de registros por chave, e `deduplicarChunks`
percorre essa lista. O critério 2 passa a ser medido **por digest**: os sobreviventes reais
contra os lados autoritativos de todas as entidades com par, e não só das que viraram decisão.
Encaminhado como [[research/oportunidades/OP-845-indicespropriedade-de-t-155-outbox-indexar-corpus-js-e-medir.md]].

Medição, rodada a partir da raiz do repositório. O script é `snippet.js` no scratchpad
`agente-3-T-155`, transcrito aqui inteiro porque o scratchpad não persiste. Em `a0234de6` ele
imprime `32`:

```js
const M = require(process.cwd() + "/research/tarefas/T-155/outbox/codigo/medir-dedup-t155.js");
const { parseOwnershipFile, validateOwnership } = require(process.cwd() + "/research/ferramentas/propriedade.js");
const sha = (v) => require("crypto").createHash("sha256").update(v).digest("hex"), strip = (s) => s.replace(/`/g, "");
const own = validateOwnership(parseOwnershipFile("research/migracao/propriedade.md"), process.cwd());
const chunks = M.coletarChunks([...M.listarArquivosDe(M.DIRETORIOS_SEM_LINHAGENS, true), ...M.listarArquivosDe(["research/linhagens"], false)]);
const tx = new Map(); for (const c of chunks) (tx.get(c.arquivo) || tx.set(c.arquivo, new Set()).get(c.arquivo)).add(sha(c.texto));
const cf = own.records.map((r) => ({ ...r, fase: "migrada", origem_atual: "research" }));
const sob = new Map(); for (const c of M.deduplicarChunks(chunks, M.indicesPropriedade({ records: cf })).chunks) sob.set(sha(c.texto), c.arquivo);
let v = 0; for (const r of cf) { const L = strip(r.origem_legada), D = strip(r.destino);
  for (const h of tx.get(D) || []) if ((tx.get(L) || new Set()).has(h) && sob.get(h).startsWith("fontes-legadas/")) v++; }
console.log(v);
```

### 2 — menor: o critério de morte 1 passa por 0,5 ponto, e a parte atribuível à tarefa não passa

Reproduzi 30,5 % bruto e 28,7 % atribuível só a `research/linhagens`. A entrega já declara os
dois números (R.5), e este achado não muda a conclusão dela. Registro mesmo assim porque o
critério diz *"ao reincluir `research/linhagens`"*, e na leitura estrita a parte atribuível à
reinclusão fica abaixo de 30 %. Escolher entre a leitura bruta e a estrita é decisão de escopo,
que cabe ao `diretor` e não a este parecer. **Menor conserto:** o diretor declara qual leitura
governa.

## Explicação rival

A explicação mais barata para o "0 no contrafactual" seria que nenhuma entidade com par fica
fora das decisões. Testei e ela caiu: recomputei os lados autoritativos de **todas** as 635
entidades com par, direto dos digests de chunk e sem passar por `porFase`, e 32 digests ficam
sem decisão.

A rival oposta seria que o achado é artefato do meu script. Para excluí-la, conferi o grupo
concreto `9fc07a587d58…`, membro a membro e pelo sobrevivente, com o próprio `deduplicarChunks`
da outbox: `decisoes no grupo: 0`, sobrevivente `fontes-legadas/brain/REGISTRY.md`.

## O que não caiu

- **O conserto de RC-T-155.** O sobrevivente alheio cai de 17 para 0 grupos. Reproduzi pelo
  instrumento da entrega e, de forma independente, por digest no ledger real (0 em 7.441).
  RC-T-155 foi resolvida nesta mesma rodada.
- **A retificação do meu parecer anterior.** 279 era a contagem da condição, não de
  divergências. As divergências eram 264 grupos e 572 decisões, e só 17 desses grupos tinham
  sobrevivente alheio. A reprodução confirma os três números.
- **A incompatibilidade do critério literal de OP-738 com dedup por digest.** Reproduzi
  `soma(mantidos distintos − 1) = 555`, que é igual tanto às decisões divergentes da variante A
  quanto aos chunks a mais da variante B. Com um único sobrevivente por digest, um grupo com k
  mantidos distintos tem pelo menos k − 1 decisões divergentes. Isso é contagem, não escolha de
  implementação.
- **As duas cópias de `deduplicarChunks`**, com declaração byte-idêntica (`8bab1225…`), e os
  autotestes sintéticos: a versão de antes falha nos casos 1 e 2, e a variante A passa nos 3.
  Reproduzido.
- **A classificação `inconclusivo`**, e a recusa da entrega de escolher sozinha qual critério
  governa.
- **Pergunta 10 (seleção de fontes).** `research/linhagens`, `fontes-legadas` e `propriedade.md`
  são lidos ao vivo pela medição. A exclusão do bundle não esconde a fonte do achado 1, que foi
  medido contra o mesmo `propriedade.md` vivo que a entrega lê.

## Oportunidades

- [[research/oportunidades/OP-845-indicespropriedade-de-t-155-outbox-indexar-corpus-js-e-medir.md]]
  registra o achado 1, com critério de morte. É a oportunidade que a tarefa cita ao ir para
  `bloqueada`.
