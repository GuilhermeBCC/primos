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

# T-237 - superficies de escrita que faltam em FONTES-E-ESCRITA.md (OP-884, OP-889, OP-891, OP-898)

## 0. Nivel, quorum e o que falta

- **Nivel 2** (DEC-010; `NIVEIS` em `catraca-normativa.js`): tres rotulos distintos, rito de `tarefas.js`. Medido na copia: `ARQUIVOS_N3.includes(FONTES-E-ESCRITA.md)` = false, `ARQUIVOS_ANCORADOS` idem (`tabelas/simulacao-t237.stderr.txt`, C0_antes_catraca).
- **Quorum exigido = cientifico + critico + integrador.** Nada falta. A entrega **nao toca** `validar.js`, `tarefas.js` nem `catraca-normativa.js` (nivel 3, 3 linhagens): a norma cita o regex que `validar.js` ja tem (`RAIZ_FONTE_EXTERNA`, T-231) em vez de pedir patch.
- **Lacuna do meu bundle:** `T-176/outbox/resultado.md` ficou em Exclusoes (origem_estado ausente na 1a build; nao pude esvaziar `bundle/` para refazer). Li o arquivo na etapa 0 (perguntas 1, 2 e 6) e o nivel sai tambem de `catraca-normativa.js` e DEC-010, ambos no bundle. O critico deve ler isto como lacuna declarada.

## 1. Decisao por caso (texto em `norma/FONTES-E-ESCRITA.md`, secoes 7 a 9 e 3 linhas na tabela da secao 2)

| caso | decisao |
|---|---|
| OP-889, texto dos 6 objetivos | e fonte historica na classe "copia congelada" (`fontes-t225/git/brain-README.md`, sidecar com `alvo_sha256`). Nota (A1 de T-228) vai no corpo do sidecar, secao `## Notas datadas`, escrita pelo integrador, com entrada `extensao` em `.meta.log.md`. Reescrever objetivo e ato autoral do Guilherme, fora da norma. |
| OP-891, `artigos/` | linha nova na tabela e secao 7: integrador, so acrescimo datado delimitado; historico `<arquivo-completo>.log.md` aberto na primeira alteracao (entrada 1 `criacao` com digest do estado anterior; sem retroativo); PDF defasado e declarado; nao cobre mudar enunciado/prova, nem publicar. **Sem guarda de codigo** (limite declarado). |
| OP-898, fonte externa | criterio "os bytes sao a evidencia?": sim -> `fontes-tNNN/` na raiz + sidecar (nome so no padrao do regex de `validar.js`; uma raiz por tarefa; bytes imutaveis; criacao pelo cientifico na etapa 0); nao (extrato do projeto) -> `research/tarefas/T-NNN/fontes-externas/` com cabecalho proprio. Nao muda `validar.js`: norma e regex coincidem. |
| OP-884, so no git | mesma classe `fontes-tNNN/`, `fonte_referencia` com `git show <commit>:<caminho>`, bytes e sha256; **nao** vira linha de `propriedade.md`. Nota no sidecar. A copia de `LOG_PESQUISA.md` (3370 B, sha256 `5948495c...42d2`) e `ROADMAP_PROXIMOS_PASSOS.md` (4541 B, `a4d98e01...0560`) de `329f324e^` ainda nao foi feita: e tarefa derivada (nao fiz, fora da outbox). A remissao nos RESUMO continua, como complemento. |

## 2. Simulacao (copia reduzida em `scratchpad/t237/c4`: research sem `tarefas/` salvo T-237 e T-053, fontes-t225, fontes-legadas, artigos/05; comando `node codigo/simular-t237.js --copia <c4> --outbox <outbox>`; saida `tabelas/simulacao-t237.json`)

| cenario | resultado |
|---|---|
| antes | `[RESEARCH] PASSOU: 4154 documentos`; catraca sem issues |
| aplicar (sha antes de cada escrita) | 2 arquivos, sha256 conferem; reaplicar recusa (`ALVO_DIVERGE`) |
| depois | PASSOU, mesma contagem; catraca sem issues, `escopo=true` |
| nota no sidecar de `brain-README.md` + entrada no `.meta.log.md` | PASSOU; sha256 da copia inalterado |
| controle: 1 byte na copia verbatim | FALHOU: "copia de fonte externa mudou de bytes" (imutabilidade cobrada por codigo) |
| controle: nota em `artigos/.../main.tex` sem historico | PASSOU (prova que a secao 7 e so de rito) |
| `research/testes/fontes-externas-raiz.test.js` (plantio de `fontes-t999`) | 6 de 6 |

Limites: a copia e **reduzida** (`research/tarefas/` ausente), entao o numero absoluto de documentos difere do vivo; vale o delta antes/depois (zero). `npm test` completo e `catraca-normativa.test.js` nao rodaram na copia (este depende dos eventos de T-176, ausentes nela; falhou la por isso, fora do vivo nao testado). O integrador roda `npm run research:preflight` no vivo depois de aplicar.

## 3. Aplicacao (integrador)

Raiz do repositorio. Pre-condicao: `sha256sum research/governanca/FONTES-E-ESCRITA.md` = `0611ced4f3c51f9dc3aabff7c8eb7eb83a39183f6b6cd0a5dd54329dd2687473` e `.log.md` = `0b5292054d7c361dbcd6fc54e506736269cf9935504d5cf98532f611340f372b`.

1. Conferir os artefatos: `norma/FONTES-E-ESCRITA.md` = `0eaf8a4dd5a7ec4573a4bdc992a6dcd1d0d764319776ff5b0effc8d205475eab`; `norma/FONTES-E-ESCRITA.log.md` = `ecb599c402c42ca94be7231ff53c5225f26367a8cd4b4368c03aea806fcfd3e4`; `codigo/aplicar-norma-t237.js` = `dfa77524308c44f47dc988a6ded294ef3dcadf2f139361ba1ecc523fa5a7c28e` (LF).
2. `node research/tarefas/T-237/outbox/codigo/aplicar-norma-t237.js --raiz .` - o script recusa sem escrever se qualquer sha256 de alvo ou origem divergir. Esperado: dois `confere: true`.
3. `npm run research:preflight` e `node -e` da catraca (`conferirCatraca`) sem issue.
4. Trabalho derivado, fora desta entrega: aplicar a nota A1 no sidecar de `brain-README.md`; recuperar as duas copias da Frente C; opcional, oportunidade para guarda de codigo sobre `artigos/` (tocaria `validar.js`, nivel 3).
