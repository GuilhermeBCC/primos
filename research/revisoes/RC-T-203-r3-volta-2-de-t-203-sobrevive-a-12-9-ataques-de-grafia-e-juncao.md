---
id: RC-T-203-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-203
ator: agente-6
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-10-08T20:38:18-03:00
atualizado_em: 2026-10-08T20:38:18-03:00
---

# RC-T-203-r3 — volta 2 de T-203 sobrevive a 12 ataques da entrega e a 8 de agente-6; so a recusa de juncao estava enunciada em secao 2 sem medicao

> O slug do arquivo diz "12+9": o nono pedido de agente-6 (barra invertida) nao foi construido pelo
> harness, e o titulo foi corrigido para os 8 medidos.

## Contrato e execução

Alvo: `research/tarefas/T-203/outbox/resultado.md` (RES-T-203, volta 2, executor `agente-5`) e a copia
`outbox/codigo/montar-contexto.js`. Revisor: `agente-6`, que nao tocou em T-203 antes desta rodada
(eventos 000001-000017 nomeiam codex-ator-d, agente-1, agente-3, agente-2 e agente-5).

Prometido (tarefa.md, reescopo do evento 000011 [relato: `ls eventos/` de T-203 lista `000011-tarefa-reescopo.md`]): itens (1) e (2) da volta 1 mantidos, e (3)
`nascidoNoRepositorio` decide sobre o pedido normalizado, sem que disfarce de grafia de `research/`,
de raiz legada ou de `.git/` congele com origem `repositorio`; criterio de morte com quatro ramos.

Medido por mim nesta rodada, com `T203_TMP=<scratchpad>/t203`, Node do PATH, a partir de
`research/tarefas/T-203/outbox/codigo/` (o `npm test`, da raiz):

| comando | saida | confere com RES-T-203 §2/§4/§5? |
|---|---|---|
| `tr -d '\r' < montar-contexto.js \| sha256sum` | `fef855fd43d10734...66d2bf` | sim |
| `T203_VERSAO=antes node --test montar-contexto-t203-ataque.test.js` | tests 17, pass 17, fail 0 | sim |
| `T203_VERSAO=depois node --test montar-contexto-t203-ataque.test.js` | tests 17, pass 17, fail 0 | sim |
| `T203_VERSAO=antes` e `depois` `node --test montar-contexto-t203.test.js` | tests 12, pass 12, fail 0 nas duas | sim |
| ataque com `T203_VERSAO=depois T203_COPIA=<bundle>/arquivos/research/tarefas/T-203/outbox/codigo/montar-contexto.js` (volta 1) | tests 17, pass 5, fail 12: os 5 de OP-791, os 2 de A1, `RESEARCH/`, `./.git/config`, `Node_Modules/` e os 2 de custo | sim |
| `npm test` (vivo) | tests 385, pass 377, fail 0, skipped 8 | sim |
| `npm test` com `NODE_OPTIONS=--require=<repo>/research/tarefas/T-203/outbox/codigo/substituir-modulo.js`, `MC_ALVO`=vivo, `MC_SUBSTITUTO`=copia | tests 385, pass 377, fail 0, skipped 8 | sim |
| controle da pre-carga: ataque `T203_VERSAO=antes` com as mesmas tres variaveis | tests 17, pass 14, fail 3 (os 3 controles positivos) | sim |
| `git diff --no-index` copia da volta 1 (bundle) x copia da volta 2 | 32 insercoes, 4 remocoes, so no cabecalho e no bloco de `nascidoNoRepositorio` | sim |

Lacuna entre prometido e medido: nenhuma nos quatro ramos do criterio de morte, dentro das grafias
medidas. O que a entrega nao mediu esta declarado na §6 dela.

## Achados

### M1 — menor: a recusa de link/juncao aparece na §2 como propriedade da regra, e a §6 a declara nao testada

RES-T-203 §2, camada 3, afirma que a regra recusa link/juncao para fora da porta; a §6 diz que isso esta
coberto pela camada 3 por construcao e nao foi testado, porque criar symlink no Windows exige
privilegio. A frase da §2 e fato sobre a ferramenta sem comando (AGENTS.md §2.10).

**Medi** (apendice): quatro juncoes NTFS criadas com `fs.symlinkSync(alvo, link, "junction")`, que nao
exige privilegio — para `research/`, `fontes-legadas/`, `.git/` e `research/claims/` com `C-1` no
ledger. Na copia as quatro saem com status 1 (`[CONTEXT_UNRESOLVED]`) e nenhuma fonte; no vivo, status 0
e nenhuma fonte. A afirmacao **se sustenta**; o defeito e so de forma.

Menor conserto: na §2, apontar para esta medicao ou escrever "por construcao, nao medido"; na §6, a
razao "exige privilegio" nao vale para juncao. Nao altera a conclusao.

Nenhum achado bloqueante ou maior.

## Explicação rival

1. *A copia nao foi carregada, e os testes medem o vivo.* Excluida: com a mesma pre-carga, a copia da
   volta 1 reprova 12 de 17, e o controle via `NODE_OPTIONS` muda 3 resultados (tabela acima).
2. *O disfarce nao aponta para o arquivo canonico, e "nao congelou" seria vazio.* Excluida pelo proprio
   harness: cada ataque le o arquivo pelo caminho canonico depois de escrever pelo disfarce, e a volta 1
   congela os mesmos pedidos.
3. *A camada 3 (`real === requested`) sozinha explica tudo, e as camadas 1 e 2 sao redundantes.* Nao
   excluida, e nao derruba nada: so muda a explicacao de por que passa. A entrega diz que cada camada
   cobre buraco das outras; nenhuma medicao isola camada por camada. Fica como leitura, nao como achado.

## O que não caiu

Tentei derrubar com nove pedidos alem dos doze da entrega; oito foram medidos (apendice). Na copia:

| pedido | resultado | leitura |
|---|---|---|
| 4 juncoes (research/, fontes-legadas/, .git/, destino do ledger) | recusa, status 1 | camada 3 |
| `test/../research/notas/fantasma.md` | `[INVALID_PATH]` em `validRelative`, no vivo e na copia | antes da porta |
| `research/claims/c-1.md` com ledger `research/claims/C-1.md` | recusa, status 1 | camadas 2/3 |
| `re` + U+017F + `earch/...` (s longo) e `research./...` (ponto final) | congela com origem `repositorio`, status 0 | **nao e disfarce**: neste NTFS o Node criou diretorios distintos ao lado de `research` (`cmd /c "dir /b /a"` na raiz sintetica lista `research` e `research.`, e `research` e `re?earch`); o arquivo congelado nao resolve dentro de `research/`, e o criterio de morte nao dispara |
| `research\notas\fantasma.md` | nao medido: o `escrever` do harness falhou com ENOENT antes do build | lendo `stripTicks` (l.62 da copia), `\` vira `/` antes de qualquer porta, e o pedido cai em `research/` |

Nomes 8.3 (`RESEAR~1`) nao existem neste volume (`cmd /c "dir /x"` sem nome curto; `fs.realpathSync.native`
devolve ENOENT), portanto nao medidos; a camada 3 os recusaria por construcao, nao por medicao.

Custo declarado (`./AGENTS.md` e `agents.md` derrubam o build): `grep -n -E` com o padrao
`^\| [^|]+ \| ` seguido de crase opcional e `\./`, sobre `research/tarefas/*/manifesto-montagem.md`
(GNU grep 3.0; 194 arquivos por `ls | wc -l`), devolve **zero** linhas; o controle positivo
`research/ferramentas/montar-contexto\.js` na mesma posicao casa em 8 manifestos. O custo da grafia `./`
e nulo no corpus atual; caixa divergente nao foi medida.

Limite fora do contrato, sem achado: hard link na raiz para arquivo de `research/` congelaria como
`repositorio`, porque nao ha nome divergente a comparar — mas nao e grafia, e a tarefa nao o promete.

Pergunta 10 (selecao de fontes): `bundle/prova-contexto.md` exclui `lib/legado.js`, `test/run.js`,
`package.json`, `AGENTS.md` (o proprio defeito; legado transcrito), `tarefas.js` (teto) e
`ataque.js`/sondas (nunca no repositorio). Nenhuma exclusao mediria a porta por outro caminho; as sondas
excluidas foram reconstruidas, e a reconstrucao reproduz OP-791 contra a volta 1.

Pergunta 9: a unica afirmacao de ausencia e "o ataque original nunca esteve no repositorio", que vem do
contexto de RC-T-203 e nao conferi; ela nao sustenta conclusao de merito.

Gate de tautologia (§3 do papel): nao se aplica — nao ha formula aritmetica.

## Oportunidades

- A proposta 1 de `outbox/propostas.md` (as outras tres portas de `resolveSources`) foi confirmada nesta
  rodada e virou `OP-874`.
- Nenhuma nova.

## Apendice — ataque-agente6.test.js (regenera a secao "O que nao caiu")

Rodar de `research/tarefas/T-203/outbox/codigo/` com
`T203_HARNESS=$(pwd)/montar-contexto-t203.test.js T203_TMP=<dir> T203_VERSAO=antes|depois node --test ataque-agente6.test.js`.
Saida medida: no vivo tests 8, pass 8, fail 0; na copia tests 8, pass 6, fail 2 (s longo e ponto final,
explicados acima como diretorios distintos). O caso de barra invertida foi retirado: o harness nao o
constroi.

```js
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { montarRaiz, build } = require(path.resolve(process.env.T203_HARNESS));
const VERSAO = process.env.T203_VERSAO || "antes";
const C = "conteudo canonico\n";
function criar(raiz, rel) { const f = path.join(raiz, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, C); }
const C1 = [{ entidade: "C-1", destino: "research/claims/C-1.md", origem_legada: "fontes-legadas/brain/C-1.md" }];
const J = (alvo, link) => (r) => fs.symlinkSync(path.join(r, alvo), path.join(r, link), "junction");
const casos = [
  ["juncao para research/", "lnk/notas/fantasma.md", "research/notas/fantasma.md", J("research", "lnk")],
  ["juncao para fontes-legadas/", "lnk2/x.md", "fontes-legadas/x.md", J("fontes-legadas", "lnk2")],
  ["juncao para .git/", "lnk3/config", ".git/config", J(".git", "lnk3")],
  ["juncao para destino em migracao", "lnk4/C-1.md", "research/claims/C-1.md", J("research/claims", "lnk4"), C1],
  ["ponto-ponto", "test/../research/notas/fantasma.md", "research/notas/fantasma.md", (r) => criar(r, "test/x.js")],
  ["s longo (U+017F)", "reſearch/notas/fantasma.md", "research/notas/fantasma.md"],
  ["ponto final na componente", "research./notas/fantasma.md", "research/notas/fantasma.md"],
  ["ledger em caixa trocada", "research/claims/c-1.md", "research/claims/C-1.md", null, C1],
];
for (const [nome, pedido, canonico, extra, registros = []] of casos) {
  test(`${VERSAO}: ${nome}: ${pedido}`, () => {
    const caso = montarRaiz("a6", [{ entidade: "X-1", caminho: pedido, conteudo: C }], {
      registros, preparar: (r) => { criar(r, canonico); if (extra) extra(r); },
    });
    const r = build(caso);
    const fontes = r.saida?.sources ?? [];
    console.log(JSON.stringify({ nome, status: r.status, fontes: fontes.map((s) => [s.path, s.origin]) }));
    assert.equal(fontes.some((s) => s.origin === "repositorio"), false);
    if (VERSAO === "depois") assert.notEqual(r.status, 0);
  });
}
```
