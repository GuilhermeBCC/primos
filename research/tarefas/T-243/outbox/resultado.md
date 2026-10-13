---
id: RES-T-243
tipo_documento: evidencia.resultado_experimental
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-243
criado_em: 2026-10-13
atualizado_em: 2026-10-13
---

# T-243 — montar-contexto.js: instrucoes cortadas (OP-901) e porta nascido-no-repositorio sem cabecalho (OP-908) (candidato)

Executor: `cientifico-T243-s1`. Ideia e codigo pertencem a Guilherme Farias Lima; este documento organiza, implementa e mede.
Excecao a `DEC-012` autorizada pelo dono (registrada na tarefa). Ferramenta viva **nao alterada**. Estado de execucao: `passou`
(criterio pre-registrado satisfeito em copia; nao e parecer de merito). Rigor: R1.

## 0. Pre-registro (da tarefa)

Criterio de morte: falha se o caso plantado com cifrao ainda truncar, se fonte sem cabecalho plantada ainda entrar no bundle,
ou se algum teste existente passar a falhar. Arvores de medicao: `base` (HEAD `50618b6c`, ferramenta anterior) e `cand`
(= `base` + candidato), ambas em `%TEMP%\t243\`, fora do repositorio, com `.git` por clone `-s` e `fontes-t225/` copiada da arvore viva.

## 1. Causa do truncamento (OP-901)

A ferramenta **nao** interpreta `$`: nenhum `replace` com texto dinamico (`grep -n "replace("` em `montar-contexto.js`; os dois
`replace` com `$1..$2` recebem so sha256 hex), e o controle "OP-901 controle" (instrucoes com `` $` `` `$'` `$&` `$$` `$1`, barras,
pipe, `---`, Unicode) passa **na ferramenta anterior** com bytes identicos (`tabelas/saida-testes-novos-antes.txt`, 2 de 2 controles).

A causa esta no manifesto: `research/tarefas/T-234/manifesto-montagem.md` tem **duas** secoes `## Instrucoes` e uma copia do cabecalho
do proprio arquivo depois de "Conditional on $C_k = O(k)". Isso e a assinatura de `String.prototype.replace(trecho, texto)` com
`` $` `` no texto (insere tudo que precede o trecho). `section()` para no proximo `## `, entao `instrucoes.md` sai cortado sem erro.
Reproducao: `node codigo/demonstrar-truncamento.js <arvore>` (`tabelas/demonstracao-truncamento.txt`): na ferramenta anterior
`instrucoes_md_termina_em` = ``"en/main.tex titula `Conditional on $C_k = O(k)---\nid: montagem:T-007\nt"`` (o mesmo corte de T-234) e o
final do briefing se perde; no candidato o build recusa com `INVALID_MANIFEST`. O script externo que fez o replace nao esta no
repositorio (hipotese forte, nao verificada em relacao a qual script).

## 2. O que muda (`tabelas/montar-contexto.diff.txt`, 109 linhas de diff unificado)

1. `parseAssemblyManifest`: secao canonica (`Instrucoes`, `Arquivos`, `Exclusoes`, `Referencias nao resolvidas`) repetida => `INVALID_MANIFEST`,
   nada montado. Medido nos `manifesto-montagem.md` de `research/tarefas/` (211): so T-234 repete secao (`/tmp`-script de varredura,
   saida: `T-234 instrucoes 2`).
2. `nascidoNoRepositorio`: raiz `fontes-*` que nao seja `fontes-tNNN` minusculo => recusa; dentro de `fontes-tNNN/`, exige sidecar `.meta.md`
   (com `alvo` e `alvo_sha256` conferindo os bytes), ou o proprio sidecar valido, ou front matter com `id`+`tipo_documento`, ou bloco
   `research-meta` completo (espelha `validateExternalSourceRoots`/`checkCodeHeader` de `validar.js`). A recusa entra como linha fatal
   (`CONTEXT_UNRESOLVED`, nomeando o caminho). **Decisao de escopo:** nao se exige cabecalho de `AGENTS.md`, `package.json`, `test/run.js`,
   `artigos/`: sao a classe "nascido no repositorio" de `FONTES-E-ESCRITA.md` §7/§8 e ja estao sem cabecalho em bundles congelados
   (varredura da coluna `repositorio` das `prova-contexto.md`: 10 caminhos sem cabecalho, 3 com front matter, 39 em `fontes-t225/`).
   Recusar tudo quebraria a remontagem deles; a norma so exige cabecalho da copia verbatim. Se o dono quiser exigir de tudo, e outra decisao.

## 3. Testes

`codigo/montar-contexto.test.js` (11 testes) — saidas em `tabelas/`:

| conjunto | antes (ferramenta anterior) | depois (candidato) |
|---|---|---|
| testes novos | 11 testes, 5 passam, 6 falham (os plantados) | 11 passam |
| `node --test research/testes/operacao.test.js` | 198/198 | 198/198 |
| `npm test` | 433 testes, 425 passam, 0 falham, 8 pulados | 444 testes, 436 passam, 0 falham, 8 pulados (+11 novos; com a linha em `test/run.js`) |

Plantados que falham antes e passam depois: manifesto corrompido por `` $` ``; idem `$'`; manifesto real de T-234; fonte sem cabecalho
(md, txt, js, research-meta incompleto); sidecar com `alvo_sha256` errado / `alvo` errado / orfao; raiz `fontes-T998/` e `fontes-externas-t998/`.
Controles que passam nas duas: instrucoes hostis byte a byte (manifesto a mao e `plan`->`build`), cabecalho valido entra, `AGENTS.md`/`package.json`/`test/run.js`/`artigos/` entram, todo arquivo conferivel de `fontes-t225/` entra.
(O primeiro `npm test` da copia sem `.git` deu 2 falhas de `git show`; refeito com `.git`: 0.)

**Remontagem de bundles existentes** (`codigo/remontar-comparar.js`, `tabelas/remontar-comparar.json`): 40 manifestos (16 com fonte `repositorio` + amostra de 1 em 7 dos demais), `refresh` e `build` nas duas arvores, bundle normalizado (uuid, carimbos e `contexto_sha256`, que muda a cada montagem na mesma arvore — controle: A=A em T-100 e T-238 iguais).
36 iguais (24 montam com digest identico; 12 falham igual por deriva de fonte). 4 diferem: **T-230, T-231, T-238** — so porque `cand` tem a linha nova em `test/run.js`, fonte congelada por eles (`dif`: `arquivos/test/run.js`, `contexto.md`, `prova-contexto.md`); **T-234** — recusado pelo candidato, a correcao.
Limite: amostra, nao os 211.

## 4. Efeito em bundles ja congelados

Nenhum: `bundle/` pronto nao e relido por `mountContext`; a mudanca so atua em novo `build`. O `bundle/instrucoes.md` de T-234 continua cortado (registro historico, nao se reescreve). Remontar T-234 exige consertar `manifesto-montagem.md` (artefato de T-234, fora desta tarefa).

## 5. Instrucao de aplicacao (integrador, depois do parecer)

sha256 sobre bytes LF (`tr -d '\r'`; os quatro `.js` tem 0 CR). Cada `sha256sum` conferido imediatamente antes da escrita; divergencia = parar.

| arquivo na outbox | sha256 |
|---|---|
| `codigo/montar-contexto.js` (1139 linhas) | `b315784b0a8b2dec1fb54daacb05221251acc1f8c24884206e0c4b23987603e5` |
| `codigo/montar-contexto.test.js` (253) | `02b09c80fa33f6c1632c34efedf538a40dc54b9471e8e25c5a1b2b188e2bd9ce` |
| `codigo/remontar-comparar.js`, `codigo/demonstrar-truncamento.js` | nao se instalam (evidencia) |

1. `sha256sum research/ferramentas/montar-contexto.js` == `fef855fd43d10734c057ae83362b17185929f86fb28c6f7ff6f065580266d2bf`; `sha256sum` da outbox == `b315784b…3e5`; entao `cp research/tarefas/T-243/outbox/codigo/montar-contexto.js research/ferramentas/montar-contexto.js`. (Se o primeiro digest divergir, outra tarefa mexeu na ferramenta: reaplicar `tabelas/montar-contexto.diff.txt` com `patch` e rodar a suite.)
2. `test ! -e research/testes/montar-contexto.test.js`; `sha256sum` da outbox == `02b09c80…bd2e`; `cp` para `research/testes/montar-contexto.test.js`.
3. `sha256sum test/run.js` == `7d53e3dc14f75bad0297f7ce29c23dca5ab4697dd239155d2d4b4335f6efa92e`; inserir depois de `  "research/testes/sobrepor-nota.test.js",` a linha `  "research/testes/montar-contexto.test.js",` (na copia: l.28; `diff` base x cand: `27a28`).
4. `node --test research/testes/montar-contexto.test.js` (11/11), `node --test research/testes/operacao.test.js` (198/198), `npm test`, `npm run research:preflight`.
5. Historico: se o portao pedir `.log.md` para o teste novo: "T-243 / OP-901, OP-908: teste de montagem — instrucoes preservadas, manifesto com secao repetida e porta fontes-tNNN com cabecalho".

## 6. Anomalias, limites e propostas

- `fontes-t225/openai-math/integral/*.layout.txt` (10 arquivos + sidecars): o `alvo_sha256` do sidecar bate com os bytes CRLF do disco vivo (`git ls-files --eol`: `i/lf w/crlf`), nao com o checkout LF (`git archive`/`checkout` na copia). O candidato recusaria esses 20 arquivos num clone limpo (o teste os separa e os conta: 159 arquivos, 139 conferidos, 20 fora); e o mesmo digest quebraria `validar.js` la (por leitura do codigo; **nao rodei** `validar.js` num clone limpo). Proposta registrada em `propostas.md`.
- Uma linha `## ` dentro de `## Instrucoes` ainda encerra a secao (9 manifestos existentes tem outra secao depois de Instrucoes, por desenho): nao tratado.
- Nao confirmei qual script externo gerou o replace de T-234.
- Estado da maquina durante as medicoes: suites rodaram em paralelo com outras sessoes; nenhum tempo e usado como criterio.

## 7. A estrutura abstrata se aplica a outra frente?

Sim. Estrutura: texto gerado/colado por `replace` com string de substituicao interpreta padroes (`$`, crase, apostrofo, `&`) e corrompe sem erro; a defesa e conferir uma invariante do artefato (secao unica), nao confiar no gerador. Frentes: qualquer gerador de `.md` com `replace(str, texto)` em `research/ferramentas/` (nao varri). Custo: um `grep` dos `replace(` com segundo argumento nao-funcao. Risco de falsa analogia: so vale onde o texto vem de fora do codigo.
