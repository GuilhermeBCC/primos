---
id: RES-T-203
tipo_documento: evidencia.resultado_processado
estado_documental: rascunho
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-203
criado_em: 2026-09-25
atualizado_em: 2026-10-08
---

# RES-T-203 (volta 2) — nascidoNoRepositorio decide sobre o arquivo, nao sobre a grafia do pedido

Executor: `agente-5` (montou e executou). Bundle `bundle:41860a99-ab17-426b-8173-c321e432f41f`.
Estado de execucao: **passou** (criterios pre-registrados satisfeitos; secao 4). Isto nao e
instalacao: a copia corrigida esta so na outbox; instalar em `research/ferramentas/` e ato de
outro papel. A entrega da volta 1 (`agente-1`, 2026-09-25) esta congelada no bundle em
`arquivos/research/tarefas/T-203/outbox/` e foi a base: esta volta nao refaz os itens (1) e (2)
do objetivo, so conserta o item (3) e remede os tres.

## 1. Hipotese e criterio (pre-registrados em `tarefa.md`, reescopo do evento `eventos/000011-tarefa-reescopo.md` [relato: ls eventos/])

- **Hipotese:** se `nascidoNoRepositorio` exigir pedido canonico (`path.posix.normalize`),
  comparar raiz e ledger sem caixa e conferir que o caminho real do arquivo
  (`fs.realpathSync.native`, relativo a raiz real) e igual ao pedido, entao nenhum disfarce de
  grafia de `research/`, de raiz legada ou de `.git/` congela com origem `repositorio`, e os
  arquivos nascidos aqui, pedidos na grafia do disco, continuam congelando.
- **Predicao:** o ataque reconstruido derruba 0 de 12 pedidos na copia nova; a mesma bateria
  contra a copia da volta 1 reproduz os achados de OP-791 (5 dos 6 congelam; `research/./`
  recusado) e os 2 de RC-T-203 com ledger.
- **Criterio de morte (tarefa.md):** (a) `test/run.js` ainda sai 0 sem congelar; (b) congela
  caminho em migracao sem linha; (OP-791) algum dos seis pedidos congela com origem
  `repositorio` dentro de `research/`, raiz legada ou `.git/`; (c) o vivo ja recusa `test/run.js`.
- Rigor pretendido: R2 (testes automatizados em raiz sintetica pelo CLI real; sem prova formal).

## 2. O conserto (copia `outbox/codigo/montar-contexto.js`)

`git diff --no-index --numstat` contra a copia da volta 1 (no bundle): `32 4`; contra o vivo
congelado (`c0b00150...`): `91 12`. `sha256` da copia nova, LF (`tr -d '\r' | sha256sum`;
`grep -c $'\r'` = 0): `fef855fd43d10734c057ae83362b17185929f86fb28c6f7ff6f065580266d2bf`.

So `nascidoNoRepositorio` mudou; a regra estrutural da volta 1 (secao 2 dela: caminho em
migracao so pode estar sob raiz legada ou sob `research/`) fica, e passa a ser aplicada ao
arquivo. Tres camadas:

1. `path.posix.normalize(pedido) !== pedido` -> recusa (`./x`, `a/./b`; barra dupla ja e
   recusada antes, por `validRelative`);
2. primeira componente comparada **sem caixa** contra `research`, `RAIZES` de `lib/legado.js`
   (transcrita no bundle), `.git`, `node_modules`; linhas do ledger (`destino`,
   `origem_legada`) tambem sem caixa;
3. `path.relative(realpathSync.native(raiz), realpathSync.native(arquivo))`, com `/`, tem de ser
   **igual** ao pedido; e as checagens de (2) se repetem sobre esse caminho real. Recusa caixa
   divergente do disco e link/juncao para fora da porta.

Custo declarado: pedido nao canonico de arquivo legitimo (`./AGENTS.md`, `agents.md` para
`AGENTS.md`) passa a derrubar o build. A montagem escreve a grafia do disco.

Achado A2 de RC-T-203 (escopo de "fica mais forte"): a afirmacao desta volta e so a da secao 4
— nas grafias medidas. A regra depende de `realpathSync.native` devolver a grafia do disco; no
Windows isso vem de `GetFinalPathNameByHandle` (leitura da documentacao do Node, nao medido
aqui alem dos casos da secao 4).

## 3. O ataque e uma reconstrucao

`ataque.js` (agente-2) e `sonda.js`/`sonda2.js` (agente-3) nunca estiveram no repositorio
(Exclusoes do bundle). `outbox/codigo/montar-contexto-t203-ataque.test.js` refaz os pedidos
descritos em OP-791, no criterio de morte e na tabela de A1, sobre o harness da volta 1
(`montarRaiz`/`build`), que ganhou dois ganchos: `preparar` (cria o arquivo na grafia canonica
antes de a linha disfarcada ser escrita) e `T203_COPIA` (mede outra copia). 12 ataques: os 6 de
OP-791, os 2 de A1 com ledger (`C-1`, destino `research/claims/C-1.md`, pedido sob `X-1`) e 4
variantes da mesma classe (`RESEARCH/`, `./.git/config`, `Node_Modules/`, `research//`). Mais 3
controles positivos e 2 casos de custo.

**Controle de que a reconstrucao mede o defeito:** a mesma bateria contra a copia da volta 1
(`T203_COPIA=<bundle>/.../outbox/codigo/montar-contexto.js T203_VERSAO=depois`) da
`tests 17 / pass 5 / fail 12` (`outbox/tabelas/t203v2-ataque-entrega1.txt`): congelam com origem
`repositorio` exatamente os 5 de OP-791 (`./research/notas/fantasma.md`,
`Research/notas/fantasma.md`, `./fontes-legadas/x.md`, `Fontes-Legadas/x.md`, `.GIT/config`),
`research/./notas/fantasma.md` e recusado — como OP-791 relata —, os 2 de A1 congelam, e 3 das 4
variantes (`RESEARCH/`, `./.git/config`, `Node_Modules/`) tambem; `research//` e recusado por
`validRelative`. As 2 de custo "falham" porque a volta 1 congela `./AGENTS.md` e `agents.md`.

## 4. Medicoes

| comando (`T203_TMP=<scratchpad>/t203/fix`) | saida | arquivo |
|---|---|---|
| `T203_VERSAO=antes node --test outbox/codigo/montar-contexto-t203-ataque.test.js` | tests 17, pass 17, fail 0 (vivo nao congela nenhum ataque; controles nao congelam) | `tabelas/t203v2-ataque-antes.txt` |
| `T203_VERSAO=depois node --test outbox/codigo/montar-contexto-t203-ataque.test.js` | tests 17, pass 17, fail 0 | `tabelas/t203v2-ataque-depois.txt` |
| idem com `T203_COPIA=` copia da volta 1 | tests 17, pass 5, fail 12 (secao 3) | `tabelas/t203v2-ataque-entrega1.txt` |
| `T203_VERSAO=antes node --test outbox/codigo/montar-contexto-t203.test.js` | tests 12, pass 12, fail 0 | `tabelas/t203v2-antes.txt` |
| `T203_VERSAO=depois node --test outbox/codigo/montar-contexto-t203.test.js` | tests 12, pass 12, fail 0 | `tabelas/t203v2-depois.txt` |

Em `depois`: os 12 ataques saem com status diferente de 0, sem bundle publicado e sem origem
`repositorio`; os 3 controles (`AGENTS.md`, `test/run.js`, `artigos/research/nota.md`) saem 0,
congelados, origem `repositorio`. Os 12 casos da volta 1 (5 nascidos congelam; 6 guardas
derrubam o build nomeando a linha; referencia manual nao derruba) continuam passando.

### 4.1 Criterio de morte

- (a) **nao disparou:** `test/run.js` congela (controle do ataque e caso da volta 1).
- (b) **nao disparou** nos casos medidos: destino registrado `research/claims/C-1.md` pedido
  como `./research/...` e `Research/...` e recusado; os casos da volta 1 seguem recusados.
- (OP-791) **nao disparou:** 0 dos 6 pedidos congela.
- (c) **nao disparou:** o vivo sai 0 com `test/run.js` sem congelar (`t203v2-antes.txt`).

## 5. Regressao

- `npm test` com o vivo: tests 385, pass 377, fail 0, skipped 8 (`tabelas/t203v2-npm-test-antes.txt`).
- `npm test` com a copia nova via `NODE_OPTIONS=--require=<repo>/research/tarefas/T-203/outbox/codigo/substituir-modulo.js`,
  `MC_ALVO=<repo>/research/ferramentas/montar-contexto.js`, `MC_SUBSTITUTO=<copia>`: tests 385,
  pass 377, fail 0, skipped 8 (`tabelas/t203v2-npm-test-depois.txt`). A suite cresceu desde a
  volta 1 (378 [relato: secao 5 do resultado.md da volta 1, congelado no bundle]), por outros atores.
- **Controle de que a pre-carga via `NODE_OPTIONS` alcanca processos filhos:** com as mesmas
  tres variaveis, `T203_VERSAO=antes node --test ...ataque.test.js` da tests 17 / pass 14 /
  fail 3, e os 3 que falham sao os controles positivos (a copia congela onde o "antes" espera o
  vivo) — `tabelas/t203v2-precarga-controle.txt`. Sem isso o 377/0 do `npm test` nao distinguiria
  "a copia passa" de "a copia nao foi carregada".
- `npm run research:preflight`: `[RESEARCH] PASSOU: 7495 documentos, 7495 IDs`.

## 6. O que nao medi, e o limite do que afirmo

- Link simbolico ou juncao apontando para `research/`: coberto pela camada 3 por construcao,
  **nao testado** (criar symlink no Windows exige privilegio; nao tentei).
- Separador `\` no pedido: `stripTicks` troca `\` por `/` antes de tudo (lido no codigo); nao
  medido por caso proprio.
- As outras portas (`researchFrameworkSource`, `artefatoOutboxConcluida`, `entidadeLegada`)
  continuam decidindo por prefixo cru; o ataque mostra que nenhuma delas congela os 12 pedidos
  (nem no vivo nem na copia), mas nao as auditei contra outras grafias. Fica como proposta
  (`propostas.md`), nao como fato.
- FS sensivel a caixa (Linux): a camada 2 recusa `Research/` mesmo quando e diretorio distinto
  — conservador por desenho; nao medido fora do Windows.
- `operacao.test.js` nao foi lido (fora do bundle pelo teto); so executado via `npm test`.
- Tarefas vivas com bundle congelado nao mudam; instalar e de quem integra.

## 7. Anomalia

Na montagem: a linha da prova de contexto de T-191 vinha com o id do bundle antigo
(`bundle:251c9385...`), porque T-191 foi remontada; o `build` **vivo** saiu 0 e moveu a linha em
silencio para `Referencias nao resolvidas` — o proprio defeito de OP-771, observado no
instrumento desta tarefa. Corrigido o id (`bundle:48b97452...`) e remontado com 0 nao
resolvidas antes de congelar. Nenhuma anomalia no objeto.

## 8. Transferencia

**Sim**, baixo custo. Estrutura abstrata: *decisao de autoridade tomada sobre o nome pedido,
quando o efeito acontece sobre o objeto que o nome resolve; dois nomes do mesmo objeto
atravessam portas diferentes*. Candidatos: as tres outras portas de `resolveSources` (secao 6) e
qualquer guarda de caminho em `validar.js`/`propriedade.js` que compare texto antes de resolver.
Custo: um caso de ataque por porta, reaproveitando `montar-contexto-t203-ataque.test.js`. Risco
de falsa analogia: pequeno; transferencia gera hipotese, nao prova.
