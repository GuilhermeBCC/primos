---
id: RES-T-242
tipo_documento: evidencia.resultado_experimental
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-242
criado_em: 2026-10-12
atualizado_em: 2026-10-12
---

# T-242 - guardas de codigo para a norma de T-237 (OP-907, OP-909): candidato

Executor: `cientifico-T242-s1`. Bundle `bundle:fff138ec-c465-4c81-a556-d8f10b5e1d9e`. Toda a ideia e o codigo pertencem a
Guilherme Farias Lima; este documento organiza, implementa e mede. Excecao a `DEC-012` autorizada pelo dono (ordem de
2026-10-11/12, registrada na tarefa). Nenhuma ferramenta viva foi alterada; nada foi escrito fora de `outbox/` e da pasta
temporaria do sistema (`%TEMP%\t242`).

## 0. Pre-registro

- **Hipotese:** se existir um modulo que (a) compare o sha256 do bloco do dono com um pino gravado no historico, (b) confira
  cada raiz `fontes-tNNN/` contra o seu sidecar e contra os eventos da tarefa NNN, e (c) exija historico companheiro para toda
  nota datada em `artigos/`, e se o `package.json` o ligar ao `research:preflight`, entao os tres controles plantados fazem o
  preflight falhar, porque cada um viola um invariante que o modulo confere por leitura de arquivo.
- **Predicao:** (P1) em copia, cada controle plantado passa no portao atual (`validar.js`) e falha no candidato; (P2) a arvore
  real, com os tres historicos de `artigos/` instalados, passa; (P3) `npm test` na copia: nenhum teste existente muda de estado;
  (P4) cada mutacao do candidato que quebra um invariante e pega pela suite.
- **Criterio de morte (da tarefa, sem alteracao):** falha se algum controle plantado nao fizer o preflight falhar, ou se algum
  teste existente passar a falhar.
- **Rigor pretendido:** R1 (teste automatizado + controles plantados em copia).

## 1. Candidato e instrucao de aplicacao (para o `revisor-integrador`, depois do parecer)

Arquivos na outbox, `sha256` dos bytes (todos LF, 0 CR conferido por `tr -cd '\r' < f | wc -c`):

| arquivo | sha256 | papel |
|---|---|---|
| `codigo/guardas-superficie.js` | `5490347fcf5a02466fcfd0cbba5f317628cfc70dc79040986707539dd34c1b48` | modulo novo, 260 linhas; instala em `research/ferramentas/` |
| `codigo/guardas-superficie.test.js` | `d57b4dd9434501763071564271a748963ee0253b7763abf13cd799e074f16084` | suite, 25 testes, 276 linhas; instala em `research/testes/` |
| `tabelas/historico-05-en-main.tex.log.md.txt` | `6c3df8fe5407e87244fbfa0704da55e8afff5c491d6dbb89bfba51df710ae580` | vira `artigos/05_riemann_geometric_constraint/en/main.tex.log.md` |
| `tabelas/historico-05-pt-main.tex.log.md.txt` | `65550bc89a5f0860e28ef51cc8497e54025243f8cb171ce6503d8853aab36dca` | vira `artigos/05_riemann_geometric_constraint/pt/main.tex.log.md` |
| `tabelas/historico-09-preprint_paley_clique_ramsey.tex.log.md.txt` | `3ebdf72a9f8d3897ab8894ef780109dc80ee7c40bf8b11b536cdbcc1334be22c` | vira `artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex.log.md` |
| `codigo/gerar-historicos-artigos.js` | `17a856da5dd7ec43ea454e50e33f7fa02f9259a2de316be087311777467bcd45` | gerou os tres `.txt`; nao se instala |
| `codigo/controles-plantados.js` | `b59e60a72d1d6bc92c5d8c9a5689edd6e1eaf5dc800db3aeb8bf41f56018ed92` | P1; nao se instala |
| `codigo/mutacoes.js` | `c4a2e514051c968afd2c750f93591875c40ae8fa8bc1deb7d9dce740a35b7f48` | P4; nao se instala |

**Ordem obrigatoria.** Os historicos primeiro, o modulo e a suite depois, `package.json` por ultimo: o autocommit do hook `Stop`
grava o que estiver na arvore ao fim do turno, e a guarda (c) reprova a arvore real enquanto os tres `.log.md` nao existirem.
Cada `sha256sum` e conferido IMEDIATAMENTE antes da escrita que ele protege; divergencia = parar.

1. Precondicao dos tres artigos (bytes brutos, CRLF incluso; e o digest que `historico.js` usa, `shortDigest`, sem normalizar):
   `sha256sum artigos/05_riemann_geometric_constraint/en/main.tex` == `b71e2c385ec6d9cd72d19f8a9f6d224e32d1bc2a29ad57f8c6c82151ea070359`;
   `.../pt/main.tex` == `99bd565edfe27ad3056fecf1bb49ce78e06f56dab467b39d0b08f2c8bc91f734`;
   `artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex` == `179c46876b329fe6caf96b7619dbf251ec3d3c6ffcc5b2399dcf971d0ae8c2ba`.
   Se algum divergir, os `.txt` de historico estao velhos (a ultima entrada leva os 12 primeiros hex desses valores): rode
   `node research/tarefas/T-242/outbox/codigo/gerar-historicos-artigos.js` de novo (ele aborta se o blob anterior mudou) e
   republique os sha256 da tabela acima.
2. `find artigos -name "*.log.md"` vazio; para cada um dos tres `.txt`: `sha256sum` == valor da tabela, entao
   `cp research/tarefas/T-242/outbox/tabelas/historico-05-en-main.tex.log.md.txt artigos/05_riemann_geometric_constraint/en/main.tex.log.md`
   e analogamente `pt` e `09` (destinos da tabela).
3. `sha256sum research/ferramentas/historico.js` == `c0d8247080b40c056f1da45aa438c18425ff14e16d4d72a02fd137cd93d94742` e
   `sha256sum research/ferramentas/metadata.js` == `0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882`
   (o modulo `require`-os; se mudaram, rode a suite antes de instalar).
4. `test ! -e research/ferramentas/guardas-superficie.js`; `sha256sum` do candidato == `5490347fcf5a02466fcfd0cbba5f317628cfc70dc79040986707539dd34c1b48`; entao `cp research/tarefas/T-242/outbox/codigo/guardas-superficie.js research/ferramentas/guardas-superficie.js`.
5. `test ! -e research/testes/guardas-superficie.test.js`; `sha256sum` do teste == `d57b4dd9434501763071564271a748963ee0253b7763abf13cd799e074f16084`;
   entao `cp` para `research/testes/guardas-superficie.test.js`.
6. `sha256sum test/run.js` == `7d53e3dc14f75bad0297f7ce29c23dca5ab4697dd239155d2d4b4335f6efa92e` (medido em 2026-10-12);
   entao, imediatamente depois da linha `  "research/testes/fontes-externas-raiz.test.js",` da lista `ARQUIVOS`, inserir a linha
   `  "research/testes/guardas-superficie.test.js",` (a edicao foi feita em copia por substituicao exata de uma ocorrencia unica).
7. `sha256sum package.json` == `689dadb9e128413775f519447f11e9befe96159ef52540daaa6f3633a669a321` (medido em 2026-10-12);
   entao substituir a linha `    "research:preflight": "npm run research:validate",` (ocorrencia unica) por duas:
   `    "research:superficies": "node research/ferramentas/guardas-superficie.js",` e
   `    "research:preflight": "npm run research:validate && npm run research:superficies",`.
8. Conferir: `node --test research/testes/guardas-superficie.test.js` (25/25, 0 skip), `npm run research:preflight`
   (esperado: `[RESEARCH] PASSOU` e `[SUPERFICIES] PASSOU ... 3 com nota datada`) e `npm test`.
9. Historico: `guardas-superficie.js` e a suite sao arquivos novos sob `research/`; se o portao exigir `.log.md` (nao ha `.log.md`
   para `.js` em `research/`; o bloco `research-meta` e o cabecalho), nada a criar. `package.json` e `test/run.js` sao arquivos
   nascidos no repositorio.

Declaracao de nivel 3 (exigida pela tarefa): **nenhum arquivo de `ARQUIVOS_N3` foi alterado nem sera.** `validar.js` e
`catraca-normativa.js` ficaram intactos; o modulo entra no preflight pelo script `research:preflight` de `package.json`, que
nao e N3. Consequencia declarada: `npm run research:validate` e `node research/ferramentas/validar.js` **nao** rodam as tres
guardas (so `research:preflight` as roda). Ligar `conferirSuperficies` dentro de `validateResearch` e uma linha, mas e edicao
de N3; fica em `propostas.md` para o dono e para o quorum de N3. `AGENTS.md` secao 3 (N3) tambem nao lista
`research:superficies`.

## 2. O que cada guarda confere (e o que nao confere)

| guarda | confere | nao confere (declarado) |
|---|---|---|
| (a) bloco do dono, `OBJETIVOS.md` | sha256 do texto entre as linhas-marcador (LF) comecando pelo pino `sha256 do bloco <16-64 hex>` da ultima entrada de `OBJETIVOS.log.md` que traz pino; essa entrada tem de ser a criacao (#1) ou ter papel `dono` E origem contendo `dono`; marcador ausente, duplicado ou invertido reprova; arquivo ou historico ausente reprova | forjar a linha `dono` no historico passa (rito e revisao); edicao do bloco seguida de novo pino com papel de agente reprova, mas nao ha assinatura |
| (b) `fontes-tNNN/` | NNN tem tarefa em `research/tarefas/T-NNN` com evento de entrada em `montando_contexto`; cada arquivo da raiz tem sidecar (script, saida e extrato sem sidecar reprovam, inclusive com bloco `research-meta`); no sidecar: `alvo_sha256` e `alvo_bytes` casam com a copia, `tarefa_id` = `T-NNN`, `gerado_por` = `agente-cientifico`, `ator` esta entre os atores que entraram em `montando_contexto` de T-NNN, `fonte_referencia` e URL ou `git show <commit de 40 hex>:<caminho>`; sidecar com historico legivel, sem entrada `correcao`, e cujo sha256 (12 hex) bate com a ultima entrada | que a copia e verbatim da FONTE (exigiria refazer o download ou o `git show`); `ator` e declarado no proprio sidecar, quem copiar o nome de outro ator passa; remocao de arquivo da raiz; o conteudo de `fontes-t225/` (excecao historica nomeada, secao 8 item 1, `EXCECOES_FONTES_T`) |
| (c) `artigos/` | todo arquivo `.tex/.md/.txt/.bib/.rst` (UTF-8, ate 8 MiB) com linha-marcador `% --- nota datada T-N` (ou `<!-- ... nota datada T-N`) exige `<arquivo>.log.md` (`.md`: `X.log.md`), primeira entrada `criacao`, ao menos uma `extensao`, e `digest_depois` da ultima entrada = sha256 (12 hex) do arquivo atual | que o resto do artigo ficou intacto; nota sem marcador; PDF defasado |

## 3. Resultados contra o pre-registro

Todos os comandos rodam da raiz; a copia e `%TEMP%\t242\copia` (robocopy sem `.git`, `.claude`, `.rag`, `primesieve_src`,
`node_modules`). O repositorio vivo so foi lido (e o `npm test` "antes" rodou nele).

| medida | comando | resultado |
|---|---|---|
| P1: 9 controles em copia | `node research/tarefas/T-242/outbox/codigo/controles-plantados.js "%TEMP%\t242\copia"` | `controles: 9, divergencias: 0` (`tabelas/controles.txt`): C0 linha de base (atual 0, candidato 0, preflight 0); C1, C2a, C2b, C2c, C2d, C3a, C3b, C3c: **atual(`validar.js`) = 0, candidato = 1, `npm run research:preflight` = 1** |
| P2: arvore real | `node research/ferramentas/guardas-superficie.js` na copia com os 3 historicos instalados | `[SUPERFICIES] PASSOU: bloco do dono conferido, 0 raiz(es) fontes-tNNN (excecao historica: fontes-t225), artigos/ 51 arquivo(s) texto varridos, 0 ignorado(s), 3 com nota datada`; `validar.js`: `PASSOU: 7952 documentos, 8061 IDs, 118 em fontes-tNNN/, 1 aviso(s)` (o aviso e de `T-241/fontes-externas/codigo-git-extrato.md`, anterior a esta tarefa) |
| P2 sem os historicos | mesma guarda antes de instalar os `.log.md` (via `C3b`) | reprova com `tem nota datada e nao tem historico companheiro`; e por isso a ordem do item 1 |
| P3 `npm test`, vivo, antes | `npm test` (inicio da sessao) | `tests 433`, `pass 425`, `fail 0`, `skipped 8`, `exit=0` (`tabelas/npm-antes-vivo.txt`) |
| P3 copia, antes | `npm test` na copia sem o candidato | `tests 433`, `pass 423`, `fail 2`, `skipped 8`, `exit=1` (`tabelas/npm-copia-antes.txt`) |
| P3 copia, depois | `npm test` na copia com candidato, suite, historicos, `test/run.js` e `package.json` | `tests 458`, `pass 448`, `fail 2`, `skipped 8`, `exit=1` (`tabelas/npm-copia-depois.txt`) |
| P4 mutacoes | `node research/tarefas/T-242/outbox/codigo/mutacoes.js .` | `mutacoes: 19, vivas: 0` (`tabelas/mutacoes.txt`) |

Os 2 `fail` da copia sao os **mesmos antes e depois**: `T-174 E3.7` e `T-174 E3.8`, que chamam `git show` e a copia nao tem
`.git` (mesmo artefato de ambiente que `RES-T-238` secao 3 mediu; no vivo os dois passam, `fail 0`). Delta do candidato na
copia: `+25 tests`, `+25 pass`, `+0 fail`, `+0 skipped`; as 25 linhas `T-242` aparecem em `tabelas/npm-copia-depois.txt`.
**Criterio de morte nao disparado.**

Uma mutacao ficou VIVA na primeira rodada (M19, sem teste para tarefa sem evento de `montando_contexto`); foi acrescentado o
teste `tarefa NNN sem evento de entrada em montando_contexto reprova` e a segunda rodada deu 19 de 19. Um defeito do proprio
`mutacoes.js` (regex que excluia titulos com parenteses) fez a primeira rodada marcar 19 de 19 como VIVAS por engano; foi
reconhecido porque `BASE` e as mutacoes davam `0 teste(s) falham` ao mesmo tempo, e corrigido antes de qualquer leitura.

## 4. Anomalias e limites (nao silenciados)

1. **Tres arquivos de `artigos/` com nota aplicada por T-228, T-233 e T-234 nao tinham historico**: OP-909 item 2 se confirmou
   (`find artigos -name "*.log.md"` devolvia zero). Os tres historicos retroativos desta entrega registram o estado ANTERIOR
   pelo blob de `cb2f8206...` (commit de importacao, o unico anterior as notas) e foram conferidos por script: retirar da copia
   atual os blocos entre as linhas-marcador reproduz esse blob byte a byte nos dois `main.tex` de `05_riemann...`; no preprint
   `09` reproduz com mais 2 bytes (uma linha em branco acrescentada depois de cada um dos dois blocos). O historico diz isso.
2. **Campos `tarefa_id` e `ator` do sidecar nao estao na norma**: `FONTES-E-ESCRITA.md` secao 8 item 6 pede "a tarefa de
   origem" sem nomear o campo. A guarda le os nomes dos 50 sidecars de T-231 (precedente). Falha fechada, mas arbitraria.
3. **A guarda (b) so tem uma raiz para exercitar na arvore real**, e ela e a excecao historica: `0 raiz(es)` no resultado de P2.
   A cobertura de (b) e a dos fixtures da suite e dos controles C2a..C2d, nao a de um caso real.
4. **O controle positivo da arvore real e P2** (`3 com nota datada`, `bloco do dono conferido`): sem ele um `0 issues` nao
   distinguiria "tudo conforme" de "nada varrido". Denominador de (c): 51 arquivos texto varridos, 0 ignorados, na copia.
5. **`ator` e pino `dono` sao declarados em arquivo escrito pelo proprio agente.** A guarda fecha a edicao silenciosa e a troca
   de bytes com sidecar editado depois do historico; nao fecha falsificacao deliberada. Proposta aberta em `propostas.md`.
6. **Digest de artefato textual novo usa LF** (`agente-cientifico.md` secao 6): os da tabela da secao 1 sao dos `.js` e `.txt`
   em LF. Os digests dentro dos historicos dos `.tex` sao dos bytes brutos (CRLF), porque e o que `historico.js` grava e o
   que a guarda recomputa; pino historico em CRLF nao se reescreve.
7. **Ordem de instalacao e dependencia de relogio**: se o autocommit gravar a arvore entre os passos 2 e 7, o commit
   intermediario ainda passa (o modulo so e chamado a partir do passo 7).
8. Nao testado: raiz `fontes-tNNN` com nome de arquivo contendo `.meta.` no meio; sidecar de sidecar; `artigos/` com
   nota datada em arquivo de extensao fora do padrao (`.html`, `.svg`).

## 5. Classificacao

Estado de execucao: `passou`, R1. `passou` significa apenas que o criterio pre-registrado foi satisfeito. Nao e claim, nao
promove nada e nao substitui o parecer de merito nem a conformidade.

**A estrutura abstrata se aplica a outra frente?** Sim: a toda norma que hoje termina em "a cobranca e de rito" ou "nao ha guarda
de codigo". Estrutura: pino do estado aceito gravado no historico + guarda que recomputa o digest + controle plantado em
copia que passa no portao atual e falha no candidato. Candidatas: `research/evidencias/externas/`, notas datadas em
`research/linhagens/` (T-238), `OBJETIVOS.md` notas (a guarda de nota exige `extensao` por nota; hoje so confere o bloco do
dono). Custo de testar: uma sessao por superficie. Risco de falsa analogia: um pino em arquivo que o agente tambem escreve
nao e barreira, e so detecta edicao fora do protocolo.
