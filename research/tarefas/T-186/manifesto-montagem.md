---
id: montagem:T-186:9d7a0940-695a-4c9d-af0a-dd1b68444545
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-23
atualizado_em: 2026-09-23
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-186
papel: agente-cientifico
tarefa_sha256: fdb62df3958102ceaf299fd8e43e09ebb0a8fcf0d6cc7afc6ad4738a0be9fdc5
tarefa_contrato_sha256: 2b9f5b9206d9af58126a985aff4a3db798d8a23c67ec000aa2a90b15be0c410b
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-186

## Instrucoes

Proposta pelo executor de T-136 (`PROP-T-136`, congelada), confirmada por `agente-2`. Montagem (etapa 0 do
papel `agente-cientifico`) por `agente-2` em 2026-09-23, sobre o commit `7f9c7fecab840a6328e9d463e1a6e4a54173e290`
(`git log -1 --format=%H` no instante da montagem). Classe `plataforma`: o objeto e codigo de portao, nao
claim. Nada aqui promove claim, e nada se escreve em `fontes-legadas/`.

### 0. De onde vem a pergunta

`RES-T-136` §2.1–2.2 (congelado, `T-136` `concluida`) leu `propriedade.js`:134 (paridade) e :137 (conferencia
so de quem declara) e rodou `outbox/codigo/fixture-portao.js` contra o `validateOwnership` daquela data: as
fixtures A (`migrada`), G (`preparada`), H (`validada`) e I (`legado`) sem as duas colunas foram **aceitas**.
A §1 dela contou [relato: RES-T-136 §1] 635 linhas, 635 com as duas colunas, 0 em `legado`, 0 em `migrada`, com
`outbox/codigo/contar-propriedade.js`. **Esses numeros sao de 2026-09-11 e nao sao premissa desta tarefa**: o
`propriedade.md` congelado aqui e o de hoje, e a contagem tem de ser refeita contra ele (criterio 1).

Portao de precedencia ([relato: papel agente-cientifico, secao 0.2]): **nao se aplica** — a tarefa nao afirma novidade cientifica.

### 1. Objetivo (unico)

Produzir `outbox/codigo/propriedade-corrigido.js`: copia de `research/ferramentas/propriedade.js` (congelado
em `arquivos/`) em que `validateOwnership` recusa toda linha sem `origem_legada` **ou** sem `hash_legado`, em
**qualquer** fase (`legado`, `preparada`, `validada`, `migrada`), mantendo tudo o mais que o arquivo ja faz —
e medir que (a) as linhas reais do `propriedade.md` congelado continuam aprovando e (b) um teste com linha sem
as duas colunas reprova so por causa da mudanca.

### 2. Entradas (todas em `arquivos/`)

- `research/ferramentas/propriedade.js` — o objeto;
- `research/migracao/propriedade.md` — as linhas reais (criterio de morte, ramo 1);
- `research/migracao/propriedade.log.md` — historico do ledger, para explicar qualquer diferenca de contagem
  contra os 635 de `RES-T-136`;
- `research/testes/nucleo.test.js` — contem as duas fixtures com colunas vazias citadas pela proposta
  (linhas 258 e 316 no instante da montagem, busca de linha de tabela com as duas colunas vazias em `research/testes/*.js` → so `nucleo.test.js:258` e `nucleo.test.js:316`) e o caso `validateOwnership` da linha 119;
- `research/testes/operacao.test.js` — contem a fixture de propriedade de `montar-contexto` (~linha 258),
  o caso `OP-417` (~linha 4481, registro com `origem_legada: ""` e `hash_legado: ""` que espera erro de fase)
  e os testes de `recertificar`/`Z-073`;
- `research/ferramentas/migrar.js` — o unico escritor de linha nova do ledger conhecido pela montagem
  (`grep -n "const row" research/ferramentas/migrar.js` → linhas 128 e 253); o executor confere se ele grava
  as duas colunas sempre;
- `test/run.js` — o runner de `npm test` (lista dos arquivos de teste);
- `RES-T-136`, `PROP-T-136`, `fixture-portao.js`, `contar-propriedade.js` de `T-136` — origem e instrumentos
  anteriores, que podem ser reaproveitados (copiados para a outbox com cabecalho proprio).

### 3. Como medir (o instrumento)

O executor **pode** rodar a suite do projeto e o `validateOwnership` contra uma **copia isolada do
repositorio** criada no proprio subdiretorio de scratchpad (`<scratchpad>/<ator>-T-186/`), no commit acima ou
no `HEAD` do momento, declarando qual e conferindo que o `sha256` de `propriedade.js`, `propriedade.md`,
`nucleo.test.js` e `operacao.test.js` da copia bate com o `manifesto.md` do bundle — se nao bater, a
diferenca e declarada antes de qualquer resultado. Rodar a copia e usar o instrumento, nao ler fonte: o
executor nao abre arquivo da copia fora dos que estao no bundle, e le so a saida dos comandos. Nunca rodar
teste nem trocar arquivo no diretorio real do repositorio.

Deriva examinada na montagem: entre o `plan` e o `build`, `nucleo.test.js` mudou (`HASH_MISMATCH` do
`build`). `git diff` mostrou so a insercao de um teste `OP-755 (T-192)` sobre wikilink em arquivo append-only,
que nao toca as fixtures de propriedade; o arquivo foi autocommitado logo depois. O `sha256` do bundle e o
novo (`montar-contexto.js refresh`). O commit citado acima e anterior a essa insercao: para a copia isolada,
use o `HEAD` do momento e confira os hashes.

### 4. Criterios de aceitacao (cada um e medida, com comando e saida na entrega)

1. **Contagem refeita.** Contra o `propriedade.md` congelado: linhas de dados, linhas com as duas colunas,
   linhas com uma so, linhas com nenhuma, por fase. Se diferir de 635/635, explicar pela `propriedade.log.md`
   ou declarar sem explicacao.
2. **Ramo 1 do criterio de morte.** `validateOwnership` de `propriedade-corrigido.js` sobre o `propriedade.md`
   congelado, na raiz da copia: numero de `issues` e a lista integral. Compare com o `validateOwnership`
   congelado na mesma raiz (controle). Qualquer issue nova e a tarefa **falha**.
3. **Ramo 2 do criterio de morte.** Uma fixture por fase (`legado`, `preparada`, `validada`, `migrada`) x
   (sem as duas, so `origem_legada`, so `hash_legado`), rodada contra o congelado **e** contra o corrigido.
   Publicar a tabela ACEITA/RECUSA nas duas colunas. O teste novo so vale se ao menos a combinacao "sem as
   duas" em `preparada`, `validada` e `migrada` for ACEITA pelo congelado e RECUSADA pelo corrigido; se
   passar nos dois, a tarefa **falha** (o teste nao exercita o portao).
4. **Suite.** `npm test` (ou `node test/run.js`) na copia com o `propriedade.js` congelado (controle) e com
   o corrigido no lugar (tratamento). Publicar total/pass/fail das duas corridas e o **nome** de todo teste que
   mudar de estado. Para cada teste que passe a reprovar: dizer se a fixture dele usa colunas vazias (e entao
   propor a fixture corrigida, em `outbox/codigo/`, com a suite rodada de novo com ela) ou se e outra coisa
   (e entao reportar como anomalia, papel secao 7, sem esconder). Tentar refutar o "nada quebrou": se as
   fixtures de `nucleo.test.js` 258 e 316 **nao** reprovarem com o corrigido, explicar por que (por exemplo,
   filtro de `issues` por texto) em vez de declarar que elas nao precisam de ajuste.
5. **Escritores.** Conferir no `migrar.js` congelado se todo caminho que grava linha no ledger grava as duas
   colunas preenchidas. Se existir caminho que grava vazio, a regra nova o quebraria: reportar com linha.
6. **Fase `legado`.** A tarefa pede "toda fase". Declarar, medido, quantas linhas `legado` o ledger tem hoje e
   se exigir as colunas nessa fase conflita com algo do codigo congelado (por exemplo, `destino` ser opcional
   em `legado`). Nao mudar o escopo: se houver conflito, registrar e propor, nao decidir.
7. **Limite declarado.** A entrega nao instala nada em `research/ferramentas/` nem em `research/testes/`: a
   instalacao e ato de plataforma fora deste papel. A entrega diz o `sha256` (LF) de cada arquivo corrigido e
   o diff contra o congelado.
8. Fechar com a pergunta de transferencia (papel secao 8).

### 5. Criterio de morte (pre-registrado, copiado da tarefa)

A tarefa FALHA se alguma das linhas reais de `research/migracao/propriedade.md` reprovar sob a regra nova, ou
se um teste novo com linha `preparada`, `validada` ou `migrada` sem as duas colunas passar sem que
`propriedade.js` tenha mudado.

### 6. Oportunidade que a ordem trouxe

`OP-761` (papel_alvo `agente-cientifico`) trata de `registrarPiloto` em `despertar.js` e de `T-174`. Nao tem
relacao com esta tarefa e nao entra no bundle; lida pela montagem, registrada aqui.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | perfil normativo e papel |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | O OBJETO MEDIDO (criterio 1 e 2): as linhas reais do ledger |  |
| research.historico.migracao-propriedade | research/migracao/propriedade.log.md | 056aed601f64348a09ee2f90d45cc43c7bb2e932e531f9a10c0be626f7fd7506 | explica diferencas de contagem contra RES-T-136 (criterio 1) |  |
| research.ferramentas.propriedade | research/ferramentas/propriedade.js | e57af4eb63c69eead3e4f57f0f1710fc093eaff2f9f73e6cc70313eb52ba2a29 | O OBJETO: o portao a endurecer |  |
| research.ferramentas.migrar | research/ferramentas/migrar.js | aef3a063c17c734417a23d3802c3414e365282c7c2b59a26a5d036cfbcba883e | escritor de linhas do ledger (criterio 5) |  |
| research.testes.nucleo | research/testes/nucleo.test.js | d23d6814feb84d4c5e66224c827b768d836d38eb26359bb793bde5b3d8ae96c1 | fixtures com colunas vazias (criterio 4) |  |
| research.testes.operacao | research/testes/operacao.test.js | 97729fb95bb9cea1181f86a40e4942012fe28efef4ea62bc5e2e64c34dc52484 | fixtures de propriedade de montagem, OP-417 e recertificar (criterio 4) |  |
| test.run | test/run.js | 255aa2396cd1c7063a2e1b74fe51d4a19bccc5f592a10a0fd8d6cc0d675921f7 | runner de npm test (criterio 4) |  |
| RES-T-136 | research/tarefas/T-136/outbox/resultado.md | e7cd670881baaa1ab9221893987ab86ed765388bddb61ae329791725f13ca0d1 | ORIGEM: secoes 1, 2.1, 2.2, 5, 6. T-136 `concluida`: imutavel |  |
| PROP-T-136 | research/tarefas/T-136/outbox/propostas.md | 85a4a65e2b5611bddb1c325782b3496913f2102ffa99061118b98d982d1faa89 | ORIGEM: texto integral da proposta que virou T-186. T-136 `concluida` |  |
| T-136.outbox.fixture-portao | research/tarefas/T-136/outbox/codigo/fixture-portao.js | 431ec99ccc1881e950cdba1a2c058634830853efa7484d085260cd44ea49162a | instrumento anterior das fixtures A-K (criterio 3). T-136 `concluida` |  |
| T-136.outbox.contar-propriedade | research/tarefas/T-136/outbox/codigo/contar-propriedade.js | 168545a90b8854e33153cb89b33abf60de9f0485c0543ee0b6a6b829cbefbcc7 | instrumento anterior da contagem (criterio 1). T-136 `concluida` |  |

## Exclusoes

| caminho | motivo |
|---|---|
| fontes-legadas/brain/REGISTRY.md, fontes-legadas/brain/.research/STATE.md, fontes-legadas/brain/.research/RETRACTIONS.md | nucleo cientifico que o planejador inclui por padrao (41609 bytes, `por_finalidade` do `montar-contexto.js plan`). A tarefa e de plataforma e nao le enunciado de claim. As origens legadas que o ledger cita sao conferidas pelo instrumento (copia isolada, secao 3 das Instrucoes), nao lidas. Nao muda nenhuma conclusao |
| fontes-legadas/ (as demais origens declaradas no ledger) | sao os arquivos cujo `sha256` o `validateOwnership` confere. O executor os exercita pela copia isolada, sem abrir. **O que se perde:** ler uma origem que reprove, se alguma reprovar — nesse caso o executor reporta a issue integral |
| research/governanca/PAPEIS.md | norma dos papeis do fluxo (Wikilink de `MANIFESTO.md`). O executor age so como `agente-cientifico`, cujo papel esta integral. Nao muda nenhuma conclusao |
| research/ferramentas/busca-literal.js, research/ferramentas/extrair-declaracao-js.js | ferramentas do papel para busca literal e comparacao verbatim. Esta tarefa nao busca no repositorio nem compara codigo copiado de outra tarefa. Nao muda nenhuma conclusao |
| research/governanca/papeis/aposentados/montador-contexto.md | papel aposentado (Wikilink do papel). A etapa 0 esta integral no papel `agente-cientifico`. Nao muda nenhuma conclusao |
| research/governanca/papeis/planejador.md, curador.md, diretor.md, revisor-critico.md, revisor-integrador.md, zelador.md | papeis que nao executam esta tarefa (Wikilinks de `PAPEIS.md`). Nao muda nenhuma conclusao |
| research/governanca/protocolos/melhoria-continua.md, pulso-da-pesquisa.md, oportunidades.md, historico-de-arquivo.md; research/schemas/oportunidade.schema.md | norma de fluxo. O que o executor precisa para propor esta no papel secao 9.5. Nao muda nenhuma conclusao |
| research/governanca/PROTOCOLO-DE-CONVIVENCIA.md, research/migracao/equivalencias.md | norma de convivencia com o legado (Wikilinks de `MAPEAMENTO-LEGADO.md`). O caso `OP-417` de `operacao.test.js` le a primeira e roda pela suite. Nao muda nenhuma conclusao |
| research/ferramentas/validar.js (49 kB), montar-contexto.js (70 kB), projetar.js, projetar-espinha.js, recertificar.js, zeladoria.js, lib/legado.js | os demais consumidores de `propriedade.js` (`grep -rln "validateOwnership\|parseOwnership" research/ferramentas lib`). Nenhum grava linha nova no ledger (o escritor e `migrar.js`, no bundle); `validar.js`:829 converte `OwnershipError` em `issues`. Sao exercitados pela suite (criterio 4). **O que se perde:** ler por que um teste desses consumidores mudou de estado, se mudar — o executor reporta pelo nome e pela saida |
| research/testes/zeladoria.test.js, planejar.test.js, painel.test.js, rag-piloto.test.js, busca-literal.test.js, corpus-semantico.test.js, catraca-normativa.test.js, frente-cientifica.test.js, test/brain-file-backend.test.js, test/registry-parser.test.js | demais arquivos da suite. Nenhum contem a string `Hash legado` (`grep -n "Hash legado" research/testes/*.js test/*.js` so acha `nucleo.test.js` e `operacao.test.js`). Rodam pela suite. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar |
| research/tarefas/T-136/outbox/codigo/hashes-repetidos.js, research/tarefas/T-136/bundle/ | anomalia de hashes repetidos (§7.2 de RES-T-136) e bundle de T-136: fora do objetivo desta tarefa. Nao muda nenhuma conclusao |
| research/oportunidades/OP-761-registrarpiloto-de-t-174-anexa-linha-a-piloto-jsonl-em-todo-.md | trazida pela ordem por `papel_alvo`; trata de `despertar.js`/`T-174`, sem relacao com `propriedade.js`. Nao muda nenhuma conclusao |
| lib/legado.js | dependencia estatica (`require` relativo) de migrar.js,nucleo.test.js,operacao.test.js, 5193 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| lib/registry-parser.js | dependencia estatica (`require` relativo) de migrar.js,nucleo.test.js, 8855 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/artefatos-aposentados.js | dependencia estatica (`require` relativo) de nucleo.test.js, 1494 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/despertar.js | dependencia estatica (`require` relativo) de operacao.test.js, 116749 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/evidencia.js | dependencia estatica (`require` relativo) de operacao.test.js, 6619 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/extrair-declaracao-js.js | dependencia estatica (`require` relativo) de operacao.test.js, 3972 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/historico.js | dependencia estatica (`require` relativo) de migrar.js,nucleo.test.js,operacao.test.js, 8352 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/labs.js | dependencia estatica (`require` relativo) de operacao.test.js, 14331 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/lease.js | dependencia estatica (`require` relativo) de operacao.test.js, 9950 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/metadata.js | dependencia estatica (`require` relativo) de migrar.js,nucleo.test.js, 10400 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/montar-contexto.js | dependencia estatica (`require` relativo) de operacao.test.js, 70136 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/oportunidades.js | dependencia estatica (`require` relativo) de nucleo.test.js,operacao.test.js, 38086 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/painel/quadro.js | dependencia estatica (`require` relativo) de operacao.test.js, 24842 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/papeis.js | dependencia estatica (`require` relativo) de operacao.test.js, 2913 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/planejar.js | dependencia estatica (`require` relativo) de operacao.test.js, 26892 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/portao-precedencia.js | dependencia estatica (`require` relativo) de operacao.test.js, 5596 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/preparar-linhagem.js | dependencia estatica (`require` relativo) de operacao.test.js, 32184 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/projetar-espinha.js | dependencia estatica (`require` relativo) de nucleo.test.js, 7396 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/projetar.js | dependencia estatica (`require` relativo) de nucleo.test.js,operacao.test.js, 29186 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/propor.js | dependencia estatica (`require` relativo) de operacao.test.js, 28163 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/recertificar.js | dependencia estatica (`require` relativo) de operacao.test.js, 10289 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/retrospectiva.js | dependencia estatica (`require` relativo) de operacao.test.js, 83241 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/revisao-critica.js | dependencia estatica (`require` relativo) de migrar.js,operacao.test.js, 15659 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/tarefas.js | dependencia estatica (`require` relativo) de operacao.test.js, 97938 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/validar.js | dependencia estatica (`require` relativo) de migrar.js,nucleo.test.js,operacao.test.js, 49197 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/ferramentas/zeladoria.js | dependencia estatica (`require` relativo) de operacao.test.js, 25949 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |
| research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js | dependencia estatica (`require` relativo) de operacao.test.js, 16563 bytes. Carregada pela suite na copia isolada (Instrucoes secao 3); nao grava linha no ledger. Nao muda nenhuma conclusao, salvo teste que mude de estado — que o criterio 4 manda reportar pelo nome |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
