---
id: T-206.resultado
tipo_documento: evidencia.resultado_processado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-206
criado_em: 2026-09-25
atualizado_em: 2026-09-25
---

# T-206 — resultado: corte do objetivo em `planejar.js` (OP-754)

**Estado de execução: `passou`** (a execução satisfez o critério pré-registrado; não é
instalação — a cópia corrigida vive só na outbox, e `research/ferramentas/planejar.js` no disco
continua com o `.slice(0, 400)`). Rigor: R2 (teste automatizado com caso real, casos sintéticos
dirigidos e varredura determinística; sem prova formal).

## 1. Hipótese pré-registrada (antes de escrever código)

- **Hipótese:** se o objetivo for cortado no último espaço em branco até a posição 400 (ou, na
  falta dele, no primeiro espaço depois de 400) e receber uma marca que diga quanto ficou e onde
  está o texto integral, então nenhum objetivo acima do limite sai cortado no meio da palavra ou
  sem marca, porque o corte só acontece em índice cujo caractere é espaço.
- **Predição:** a cópia congelada (antes) falha nos casos acima do limite; a corrigida (depois)
  passa em todos; abaixo do limite as duas produzem bytes idênticos.
- **Critério de morte (o da tarefa):** falha se, depois do conserto, uma tarefa criada de
  oportunidade com `## Oportunidade` acima de 400 caracteres produzir `## Objetivo` sem marca
  ou cortado no meio de palavra, ou se uma oportunidade abaixo do limite produzir objetivo
  diferente do de hoje.

## 2. O que mudou (`outbox/codigo/planejar.js`)

Diff contra a cópia congelada `bundle/arquivos/research/ferramentas/planejar.js`
(`diff bundle/.../planejar.js outbox/codigo/planejar.js`): quatro trechos, e só eles —

1. nova função `objetivoDaOportunidade(op, limite = 400)` e constante `LIMITE_OBJETIVO = 400`,
   logo acima de `criar()`;
2. a linha 371 `objective: (op.oportunidade || op.titulo).split(/\r?\n/).join(" ").slice(0, 400),`
   passa a `objective: objetivoDaOportunidade(op),`;
3. `module.exports` ganha `LIMITE_OBJETIVO` e `objetivoDaOportunidade` (para teste);
4. `atualizado_em` do cabeçalho `research-meta`.

`tituloDeTarefa`, o critério de morte gravado, as instruções e `marcarEmTarefa` não foram
tocados (mesmo `diff`). Nenhum `## Objetivo` de tarefa já criada foi reescrito.

Regra do corte (lendo a função escrita): texto de até 400 caracteres depois do join sai
inalterado; acima, `fim` = último índice `i` em `(0, 400]` com `texto[i]` espaço; se não houver,
primeiro espaço depois de 400; se não houver nenhum, **não corta** (preferir texto inteiro a
quebrar palavra). A marca é
`" [… cortado pelo planejador: K de N caracteres; texto integral em <op.caminho>, secao Oportunidade]"`,
em uma linha e sem `##`, para não tocar o parse de `## Objetivo` … `## Instrucoes` que
`tarefas.js` faz (linha 1096, lendo o arquivo congelado).

Digests (sha256 com CRLF→LF, `tr -d '\r' < f | sha256sum`; os três arquivos já não têm CR):

| arquivo | sha256 |
|---|---|
| `bundle/arquivos/research/ferramentas/planejar.js` (antes) | `52fcc87b30e17699ce557a66f89fcb223e09626b2d1f3170f7bb9b0d64e0d4f2` |
| `outbox/codigo/planejar.js` (depois) | `1a02b5eb1f3e9e501833ab8fc60312b44918f7d692d08824504cc8e2ba1ee367` |
| `outbox/codigo/planejar-t206.test.js` | `69c50130333623a2d6c831858942b2248a5dc845f421ec837fc91a4a701a24a4` |
| `outbox/codigo/precarga-t206.js` | `8a24bae457c9d5532d583c972846c6cfb15d4a0c5dd5fc2c4e066b160246f4c0` |

## 3. O que foi medido

Teste novo `outbox/codigo/planejar-t206.test.js` (`node:test`), carregando **a mesma bateria**
contra a cópia congelada (`PLANEJAR_ALVO=antes`) e contra a corrigida (`PLANEJAR_ALVO=depois`).
Fixtures em diretório temporário do scratchpad do ator (`TMP` apontado para
`scratchpad/agente-1-T-206/tmp`); nenhuma escrita na fila real.

| teste | antes | depois |
|---|---|---|
| abaixo do limite: 3000 textos de 0..400 caracteres (com `\n`), LCG semente 206, idênticos à expressão antiga | ✔ (trivial: sem a função, compara a expressão antiga consigo mesma) | ✔ 3000 casos idênticos |
| acima: espaço posto em 395..405 num texto de uma palavra longa | ✖ `sem marcador de corte` | ✔ 11 casos, corte exatamente no espaço |
| acima: 2000 textos aleatórios de 401..1200 (semente 754), fronteira + marca + prefixo ≤ 400 quando há espaço até 400 | ✖ | ✔ |
| sem espaço algum (`"z"×700`): não corta | ✖ (corta em 400) | ✔ |
| caso real OP-694 → T-179 | ✖ | ✔ |
| ponta a ponta: `criar()` em raiz temporária, lendo `## Objetivo` do `tarefa.md` gravado | ✖ | ✔ |

Totais: antes `tests 6 / pass 1 / fail 5`, exit 1 — `outbox/tabelas/teste-antes.txt`;
depois `tests 6 / pass 6 / fail 0`, exit 0 — `outbox/tabelas/teste-depois.txt`.

**Caso real.** O teste lê `## Oportunidade` da OP-694 congelada (com a mesma regex de `secao()`)
e confere que a expressão antiga reproduz **byte a byte** o `## Objetivo` gravado em
`T-179/tarefa.md` congelado, terminado em `"a pa"`. A nova mantém 397 de 1613 caracteres e
termina em `"…ido em 2026-09-09, a"` seguido da marca (linha `# caso real OP-694` de
`teste-depois.txt`).

**Suíte inteira (regressão).** `npm test` sem pré-carga: `tests 378 / pass 370 / fail 0 /
skipped 8`, exit 0 (`outbox/tabelas/npm-test-antes.txt`). Com a cópia corrigida trocada em
tempo de compilação por `outbox/codigo/precarga-t206.js`
(`NODE_OPTIONS=--require=<raiz>/research/tarefas/T-206/outbox/codigo/precarga-t206.js npm test`):
`tests 378 / pass 370 / fail 0 / skipped 8`, exit 0, e a pré-carga anunciou a troca em 3
processos (`grep -c "precarga-t206\]"` → 3) — `outbox/tabelas/npm-test-depois.txt`. Os quatro
testes existentes de `research/testes/planejar.test.js` aparecem ✔ nessa saída:
Z-033 (linhas 340 e 342), Z-038 (341) e Z-060 (343), por `grep -n "Z-0[36]"` e `grep -n "Z-060"`
em `npm-test-depois.txt`.

Parâmetros da bateria (por `grep -n` em `planejar-t206.test.js`): sementes `lcg(206)` e
`lcg(754)` (linhas 83 e 114), laço `k < 3000` (85), espaço em `pos = 395 … 405` (101), comprimento
`401 + floor(rand·800)` (116), laço `k < 2000` (115). As contagens 3000, 11, 397 e 1613 são as
linhas 2–4 impressas pelo próprio teste em `teste-depois.txt`.

**Preflight.** `npm run research:preflight` depois da entrega:
`[RESEARCH] PASSOU: 6745 documentos, 6745 IDs`, exit 0 (`outbox/tabelas/preflight-depois.txt`).
Rodado antes de este `resultado.md` existir; a transição para `resultado_entregue` o valida de novo.

## 4. Critério de morte

Não disparou nos dois ramos, dentro do que foi medido: (a) acima do limite, 11 + 2000 + 1 + 1
casos saem com marca e corte em espaço; (b) abaixo, 3000 casos idênticos à expressão antiga e o
caso curto de ponta a ponta idêntico.

## 5. O que não foi medido, e limites

- **Não instalado.** A troca de `research/ferramentas/planejar.js` é do integrador.
- O objetivo cortado agora **excede** 400 caracteres por causa da marca (no caso real, 397 do
  texto + a marca com o caminho da OP). A tarefa pede corte em fronteira e marca, não teto de
  tamanho total; se o revisor entender que 400 é teto do campo, a marca teria de caber dentro dele.
- "Espaço" é `\s` do JavaScript. Texto sem espaço nenhum não é cortado — pode gerar objetivo
  longo; nenhum caso real assim foi medido (só o sintético `"z"×700`).
- Contagem em unidades UTF-16 (`length`), como a expressão antiga. Um corte em espaço nunca
  parte um par substituto, mas o `K de N` conta unidades UTF-16, não caracteres visíveis.
- Não rodei `planejar.js criar` pela CLI contra oportunidade real (escreveria na fila); o ponta a
  ponta usa `criar()` em raiz temporária.
- A pré-carga troca o conteúdo pelo nome de arquivo; processos que não herdam `NODE_OPTIONS` não
  seriam cobertos. Os 3 anúncios mostram que ao menos três processos compilaram a cópia nova.

## 6. Transferência

**A estrutura abstrata se aplica a outra frente?** Sim, como hipótese: "campo derivado de prosa
é truncado sem marca". Candidatas: as linhas `Por que vale` e `Custo estimado` de `criar()`
pegam só a **primeira linha** (`split(/\r?\n/)[0]`) sem marca — mesma anatomia, lendo o arquivo
congelado; custo de testar pequeno (mesma bateria). Risco de falsa analogia: ali a primeira
linha pode ser intencional (resumo), e não medi se alguma tarefa perdeu informação por isso.
Não abri proposta em `propostas.md`; fica registrado aqui para o revisor decidir se vale
oportunidade.

## 7. Nota de reentrega da interface (mesma rodada)

A primeira tentativa de `resultado_entregue` foi recusada com `CODIGO_SEM_INTERFACE`
(`planejar-t206.test.js` sem `module.exports`). Os casos passaram a ser registrados só sob
`if (require.main === module)`, com `module.exports = { antigo, carregar, conferirCorte, secao }`;
`precarga-t206.js` ganhou `module.exports = { COPIA, DESTINO }` e um principal que imprime o
mapeamento. As duas execuções do teste e o `npm test` com pré-carga foram **refeitos depois** da
mudança, e as tabelas em `outbox/tabelas/` são dessa segunda rodada (mesmos totais).
