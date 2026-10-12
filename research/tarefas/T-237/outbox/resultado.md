---
id: RES-T-237
tipo_documento: estudo.relatorio
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: cientifico-T237-s1
tarefa_id: T-237
criado_em: 2026-10-12
atualizado_em: 2026-10-12
---

# T-237 - superficies de escrita que faltam em FONTES-E-ESCRITA.md (OP-884, OP-889, OP-891, OP-898) - reentrega

Devolvida por `integrador-T237-s1` (evento 000010 [relato: mensagem do coordenador]) com `RC-T-237` A1 a A6. Esta reentrega reescreve
so a outbox. O que mudou: A1/A4 excecoes historicas nomeadas; A2 o texto dos objetivos ganha
superficie propria `research/objetivos/OBJETIVOS.md` (rumo do coordenador, redacao minha), sem
"segundo caminho" pelo sidecar; A3 nota em `artigos/` e bloco visivel; A5 nivel dito so pelo que a
catraca mede; A6 papel e data da entrada de historico vem do integrador.

## 0. Nivel, quorum e o que falta

- A norma **nao esta em `ARQUIVOS_N3`** de `catraca-normativa.js` e nenhuma ancora a cita (copia,
  `tabelas/simulacao-t237.stderr.txt`, `C0_antes_catraca`: `FE_em_N3:false, FE_ancorado:false`). O
  quorum de DEC-010 para os niveis 2 e 1 e o mesmo (tres rotulos distintos, `tarefas.js`): cientifico +
  critico + integrador; nada falta. **`DEC-010` secao 7, item 2 (que arquivo entra em cada nivel),
  segue aberto**; a secao 10 da norma diz isso e nao afirma mapa.
- A entrega **nao toca** `validar.js`, `tarefas.js` nem `catraca-normativa.js` (nivel 3).
- Lacuna do meu bundle: `T-176/outbox/resultado.md` ficou em Exclusoes (origem_estado ausente na 1a build; nao pude
  esvaziar `bundle/` para refazer). O nivel sai de `catraca-normativa.js` e DEC-010, ambos no bundle.

## 1. Decisao por caso (texto em `norma/FONTES-E-ESCRITA.md`: quatro linhas na tabela da secao 2 e secoes 7 a 10)

| caso | decisao |
|---|---|
| OP-889, texto dos 6 objetivos | `research/objetivos/OBJETIVOS.md` + `.log.md` (secao 9), tipo `investigacao.objetivo`. Inicializado como copia verbatim das linhas 46 a 84 de `fontes-t225/git/brain-README.md` (comando no script: busca dos marcadores `## Estado Atual dos Objetivos de Pesquisa` e `## <trofeu> Benchmarks e Recordes Computacionais`; sha256 do arquivo-fonte `1d12a42a...`). O bloco entre `<!-- inicio-texto-do-dono -->` e `<!-- fim-texto-do-dono -->` e de autoria exclusiva do dono; agentes so acrescentam notas datadas delimitadas em `## Notas datadas`, aplicadas pelo integrador. A nota A1 de T-228 vai para la (`tabelas/nota-a1-t228.txt`). Sem caminho pelo corpo do sidecar. Nenhuma afirmacao de ausencia de superficie anterior e feita. |
| OP-891, `artigos/` | secao 7: integrador, nota datada **visivel** (compila), marcada como nota interna e delimitada por linhas-marcador; nao altera enunciado/prova; PDF versionado fica defasado ate o dono recompilar; historico `<arquivo-completo>.log.md` aberto na primeira alteracao; sem guarda de codigo (limite declarado). E o formato que T-228, T-233 e T-234 ja aplicaram. |
| OP-898, fonte externa | secao 8: criterio "os bytes sao a evidencia?" restrito a citacao por linha/digest **fora de bundle** ou texto sem outra copia; sim -> `fontes-tNNN/` (so copia verbatim, nome no padrao do regex de `validar.js`, imutavel); nao -> `research/tarefas/T-NNN/fontes-externas/`. **Excecoes historicas nomeadas, nao modelo:** `fontes-t225/` (conteudo misto, sidecars de T-231) e `research/tarefas/T-080/fontes-externas/` (PDF verbatim ao lado do extrato). Regra vale daqui para frente. |
| OP-884, so no git | secao 8, item 7: mesma classe `fontes-tNNN/` com o comando `git show` no sidecar; nao entra em `propriedade.md`. Nota sobre texto congelado: nao se escreve na copia nem no sidecar; vai ao documento vivo (secao 9 ou 7) ou como relacao (overlay/relacao da tabela da secao 2). Recuperar `LOG_PESQUISA.md` (3370 bytes) e `ROADMAP_PROXIMOS_PASSOS.md` (4541 bytes, `git cat-file -s` sobre `329f324e^`) segue sendo tarefa derivada, nao feita aqui. |

## 2. Simulacao (copia exclusiva `scratchpad/t237-r2/copia`: `research/` sem `tarefas/` salvo T-237, T-053 (csv) e eventos de T-176/T-177, mais `fontes-t225`, `fontes-legadas`, `artigos/05_*`, `lib`, `test`)

Comando: `node codigo/simular-t237.js --copia <copia> --outbox <outbox> --papel revisor-integrador --data 2026-10-12`; saidas em `tabelas/simulacao-t237.json` e `.stderr.txt`.

| cenario | resultado |
|---|---|
| antes | `[RESEARCH] PASSOU: 4189 documentos, 4298 IDs`; catraca sem issues; `catraca-normativa.test.js` + `fontes-externas-raiz.test.js` + `nucleo.test.js`: 51 de 51 |
| aplicar | 4 arquivos escritos (norma, log, OBJETIVOS.md, OBJETIVOS.log.md), linhas copiadas 46-84; reaplicar recusa (`ALVO_DIVERGE`) |
| depois | `PASSOU: 4191 documentos, 4300 IDs` (+2 = OBJETIVOS.md e seu log); catraca sem issues; testes 51 de 51 |
| controle: 1 byte em `fontes-t225/git/brain-README.md` | FALHOU: "copia de fonte externa mudou de bytes" |
| controle: bloco do dono editado fora do protocolo | PASSOU com 1 aviso de digest (`mudou fora do protocolo`): **nao ha guarda de codigo** que impeca (limite declarado, secao 9 item 5) |
| controle: `OBJETIVOS.md` sem `.log.md` | FALHOU: "sem historico companheiro" |
| controle: nota visivel em `artigos/.../main.tex` sem historico | PASSOU (a secao 7 e so de rito) |

Limites: a copia e reduzida (`research/tarefas/` quase ausente), entao o numero absoluto de documentos difere do vivo; vale o delta antes/depois. `npm test` completo nao rodou na copia. Os testes rodados sao os tres acima.

## 3. Aplicacao (integrador)

Raiz do repositorio. **Papel e data da entrada de historico sao do integrador** (nada vem preenchido).

1. Pre-condicoes: `sha256sum research/governanca/FONTES-E-ESCRITA.md` = `0611ced4f3c51f9dc3aabff7c8eb7eb83a39183f6b6cd0a5dd54329dd2687473`; `.log.md` = `0b5292054d7c361dbcd6fc54e506736269cf9935504d5cf98532f611340f372b`; `fontes-t225/git/brain-README.md` = `1d12a42a41eb014a5706b4af8bdc5860a7d9954def3cc4e75c6debfce079b139`; `research/objetivos/` nao existe (`ls`).
2. Conferir os insumos da outbox (LF): `norma/FONTES-E-ESCRITA.md` = `894a6ad01fc6165e3e73fc9e655bcc9dbae861bb5fe3d0f7b8f373a3baa0d773`; `norma/FONTES-E-ESCRITA.log.md` = `af9622c1ed4f6083f699d76f848379f4fd75ebefe22a7fed6fdb52cc728ffa95` (modelos com `@@DATA@@`, `@@PAPEL@@`, `@@DIGEST12@@`); `tabelas/nota-a1-t228.txt` = `9f511a890ff29ce6e5680f2d5da21c91d3f059577f11469c57ecd4e355da390f`; `codigo/aplicar-norma-t237.js` = `5a1c4641689af3bd381f1c9fc887f9e47e65b88cef80e442845c00e15be21e15`.
3. `node research/tarefas/T-237/outbox/codigo/aplicar-norma-t237.js --raiz . --papel revisor-integrador --data AAAA-MM-DD` (data do dia da aplicacao). O script confere todos os sha256 acima antes de escrever, recusa se `OBJETIVOS.md` existir, grava com `wx` os dois arquivos novos e substitui norma e log.
4. Com os argumentos de referencia da simulacao (`--papel revisor-integrador --data 2026-10-12`) os sha256 finais esperados sao: `FONTES-E-ESCRITA.md` `d0dd0b50d6e30fc3b1161aa8cc8792cc710be04ef0096c035be3c12d117f975c`, `FONTES-E-ESCRITA.log.md` `b99352b21b1b19c4c9b5acbc461d6e692ae17d750acb3142046ad39e2a817e6a`, `OBJETIVOS.md` `b7ba046f422fe7568ffe81fdd74638ea5300d84ddc08160de467c99576764a2a`, `OBJETIVOS.log.md` `8498cb02a9a5d1ca39cf41a4ccd8b3991d25acdc9969f0904d9121c497042beb`. Com outra data os quatro mudam; o script imprime os valores obtidos.
5. `npm run research:preflight`, `node --test research/testes/catraca-normativa.test.js research/testes/fontes-externas-raiz.test.js research/testes/nucleo.test.js`.
6. Trabalho derivado fora desta entrega: recuperar as duas copias da Frente C; guarda de codigo para `artigos/` e para o bloco do dono (tocaria `validar.js`, nivel 3; ver OP-907).
