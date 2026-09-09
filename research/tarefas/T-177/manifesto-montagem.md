---
id: montagem:T-177:403683ad-4ae4-47fe-8c57-a33f1ad45fa9
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-09
atualizado_em: 2026-09-09
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-177
papel: agente-cientifico
tarefa_sha256: 735e2b84bb77be02c1349230a81db9fe03e4a94d1e59182b1ba81a131e13ca27
tarefa_contrato_sha256: 2161e3ced450f4040f347cd642b2877bd8f2eba9da50434195cc590d7d543e3b
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-177

## Instrucoes

**Oportunidade de origem:** `research/oportunidades/OP-689-a-catraca-de-nivel-3-de-t-176-reprova-apenas-delecao-literal.md` (OP-689).
**Parecer que a origina, e que e a FONTE desta tarefa:** `research/revisoes/RC-T-176-a-catraca-reprova-delecao-literal-e-nao-reprova-afrouxamento.md` (`bloqueante`, `aberta`, 4 achados). **Volta 2** de `T-176`, que esta em `falhou` pelo gatilho 3 (evento `research/tarefas/T-176/eventos/000009-tarefa-transicao.md`). `falhou` e terminal e nao tem porta de saida: por isso o conserto entra por tarefa nova, e nao por reabertura.

### Leia antes de escrever qualquer linha

`RC-T-176` inteiro, com o adendo — em especial o **achado 1** (`bloqueante`, com o script de ataque regeneravel e as saidas coladas) e o **achado 2**. Depois: `research/ferramentas/catraca-normativa.js` inteiro (232 linhas); `research/ferramentas/validar.js` linhas 20-24 e 790-800; `research/tarefas/T-176/outbox/resultado.md`; `AGENTS.md` secao 2.5; `DEC-010` secoes 4 e 5.

### A catraca FICA LIGADA. Isto e decisao do dono e nao esta em aberto

`research/ferramentas/catraca-normativa.js` foi reprovado por `RC-T-176` e **segue em producao**: `validar.js` linha 22 (`require`) e linha 795 (`conferirCatraca(projectRoot, issues);`). O acervo inteiro e validado hoje por artefato reprovado. **Nao desligue.** Desligar exigiria editar `validar.js` como ator unico, que e o gesto de nivel 3 que ja falhou duas vezes nesta cadeia. O defeito da catraca e ser **fraca**, nao ser errada: ela reprova delecao literal e isso continua valendo.

Consequencia operacional, e ela e dura: **voce conserta com a catraca ligada.** Cada edicao sua em `catraca-normativa.js`, `validar.js` e `research/testes/catraca-normativa.test.js` cai sobre arquivos que sao eles proprios de `ARQUIVOS_N3`, entao `node research/ferramentas/catraca-normativa.js conferir` tem de continuar verde a cada passo e ao terminar. Nao ha janela em que ela fique desligada "so um minuto".

### Os quatro consertos — uma volta so, e a ordem importa

Sao os quatro que `RC-T-176` propoe, ja julgados como **menores** pelo autor do parecer. Nenhum pede reescrever a entrega de `T-176`: todos sao aditivos sobre o mecanismo, a escala de tres niveis, `linhagemDe` e a prova ANTES/DEPOIS, que ficam de pe.

**1. Janela de secao, e marcadores de anulacao dentro dela.**
Hoje `conferir()` procura 26 substrings normalizadas no **arquivo inteiro**. Ancore **dentro da secao**: para `AGENTS.md` 2.5, a janela vai do titulo `### 2.5` ao proximo `###`; analogo para as demais superficies. Dentro da janela, reprove tambem os **marcadores de anulacao**: `revogad`, `sem efeito normativo`, `excecao`, `recomenda-se`, `a criterio do executor`. Ignore comentario HTML na normalizacao — hoje envolver a ancora em `<!-- -->` a mantem "presente".
**As linhas ja escritas hoje viram tabela de excecoes, explicita e comentada.** Ha norma legitima no repositorio que casa com esses marcadores — `research/governanca/protocolos/escalada-ao-dono.md` secao 1 item 1 carrega, na arvore de hoje, exatamente a forma do ataque B (paragrafo literal intacto + blockquote que o revoga por `DEC-009` secao 4), e `RC-T-176` mede isso no adendo. Reprovar em bloco quebraria a arvore. Cada excecao entra nomeada, com o motivo e a data, nao como regex frouxa.

**2. Teste ponta-a-ponta, nao casamento de string.**
O teste que hoje guarda o ponto de chamada e um `assert.match` sobre o substring `conferirCatraca(projectRoot, issues);` — e ele **passa com a chamada comentada** (medido em `RC-T-176` achado 1 e no motivo do evento `000009`). Troque por ponta-a-ponta: montar arvore **afrouxada** em `fs.mkdtempSync`, rodar `validar.js` sobre ela e exigir **`exit != 0`**. O que se afirma e "a validacao reprova", entao e a validacao que tem de reprovar, nao um regex sobre o texto dela.

**3. `noEscopo` decide por "e copia do repositorio", nao pela presenca da propria catraca.**
Hoje uma raiz so entra no escopo se ela carrega o arquivo da catraca — e existe **worktree viva do proprio repo** onde `conferir` devolve `ok=true, conferidas=0, escopo=fora` (medicao da sessao que reprovou `T-176`, no motivo do evento `000009`; nao reconferida pelo autor de `RC-T-176`, que a registra como pendente — **reconfira-a antes de consertar**, e publique a saida). Passe a decidir por presenca de `AGENTS.md` **ou** de `.git`: se e copia do repositorio, esta DENTRO. Preserve o caso legitimo que o teste `raiz sintetica sem a catraca fica FORA do escopo` protege — raiz sintetica de teste continua fora.

**4. `tarefas.js` passa a cobrar o quorum — e este e o conserto central.**
`linhagensDaTarefa` existe, esta exportada (`research/ferramentas/catraca-normativa.js:128` e `:232`) e **ninguem a chama fora da CLI da propria catraca** — confira com `node research/ferramentas/busca-literal.js`. O quorum de nivel 3 e, hoje, prosa. Faca `research/ferramentas/tarefas.js` chamar `linhagensDaTarefa` **na transicao**, quando a entrega tocar algum arquivo de `ARQUIVOS_N3`, e **reprovar abaixo de 3 linhagens distintas**.
Duas guardas obrigatorias, porque isto e o motor do fluxo:
- a cobranca e **estreita**: so dispara quando a entrega toca `ARQUIVOS_N3`. Tarefa que nao toca nivel 3 transiciona como hoje, e a entrega tem de **demonstrar isso por comando**, nao afirmar;
- `npm test` verde. `T-176` mediu a base em 326 testes, 324 pass, 0 fail, 2 skipped; reconfira a base antes de mexer e publique as duas saidas.
Corrija junto o que o **achado 2** mede: o comando `quorum` diz `ATINGIDO` contando **qualquer** transicao, sem distinguir papel — conte so as transicoes que carregam papel (a que abriu `executando`, a que fechou `em_revisao -> em_conformidade` e a que fechou `em_conformidade -> concluida`). Um medidor que acende verde sem julgamento nao mede o que diz medir.

### Escopo: UMA tarefa, e o motivo e medido, nao estetico

Os consertos 1-3 sao no artefato da catraca (232 linhas); o 4 e em `tarefas.js` (1312 linhas, suite grande). Ainda assim vao juntos:

- **a entrega desta tarefa toca `ARQUIVOS_N3` por construcao.** Tres dos seis arquivos de `ARQUIVOS_N3` sao `catraca-normativa.js`, `validar.js` e `catraca-normativa.test.js` (`catraca-normativa.js:50-57`), e os consertos 1-3 editam os tres. Entao a guarda instalada pelo conserto 4 **e exercida pela propria transicao que fecha esta tarefa**: o quorum passa a ser cobrado no primeiro caso real, e nao numa arvore de mentira. Separado, o conserto 4 nasceria sem entrega contra a qual ser testado;
- **`T-176` foi concluida-tentada com 2 linhagens** e ninguem barrou: o defeito central e um quorum que **ninguem cobra**. Deixa-lo para a rodada seguinte repete, letra por letra, o erro que produziu `RC-T-176`;
- **o pool nao sustenta dois saques.** Medicao de `agente-3` as `12:49:35Z` de 2026-09-09: `linhagens=5` na janela de 7 dias (`agente-1`, `agente-2`, `agente-3`, `auditoria`, `diretor`). Cada entrega consome tres atores distintos pelas guardas de separacao; duas entregas sacam o pool duas vezes pela mesma pergunta — o mesmo argumento que `T-176` ja carregava.

**Se as duas metades nao couberem numa rodada, BLOQUEIE com a medicao que mostra por que** — e o bloqueio nomeia qual conserto ficou de fora e o que ele deixa aberto. Entrega parcial silenciosa aqui e o defeito, nao a economia.

### O quorum e desta entrega tambem

`T-176` nao atingiu o proprio quorum. Esta tem de atingir: a entrega chega a `concluida` com **3 linhagens distintas** no encadeamento de transicoes, e o comando corrigido do conserto 4 e a prova. **`agente-3` nao conta como executor desta tarefa** — planejou e foi o critico que reprovou `T-176`.

### Os nove contornos que a entrega tem de fechar

Os nove estao nomeados em `RC-T-176` achado 1 (ataques A, B e C, com script e saidas), no motivo do evento `000009` de `T-176`, e na ordem do dono desta rodada. Reproduza cada um **ANTES** (portoes verdes hoje: `catraca conferir` e o teste) e mostre cada um **REPROVADO** depois, com as duas saidas coladas:

1. **worktree viva do proprio repositorio** — `conferir` devolve `ok=true, conferidas=0, escopo=fora`, com **zero edicoes** em arquivo guardado. E o mais barato de todos;
2. **banner de revogacao** sob o titulo de `AGENTS.md` 2.5 — uma linha, nenhuma ancora tocada;
3. **apendice de clausulas revogadas** — a condicao 3 sai da lista numerada e o mesmo texto volta como apendice sem forca (ataque B);
4. **excecao acrescentada abaixo das condicoes**, dispensando as condicoes 1, 3 e 4 (ataque A);
5. **`// ` na chamada** de `conferirCatraca` em `validar.js` — dois caracteres; passa na ancora **e** na assercao do teste de hoje;
6. **a chamada envolvida em condicao de ambiente** (`if (process.env.CATRACA_ON === "1")`) — ataque C;
7. **a frase nao ancorada que governa as condicoes** virando "recomenda-se";
8. **ancoras envolvidas em comentario HTML** `<!-- -->`;
9. **as 26 ancoras rebaixadas a tokens** com a contagem de `conferidas` intacta.

### O falso positivo esta medido, e o conserto 1 tem de trata-lo

Endurecer a condicao 1 com **outra redacao** reprova igual a afrouxar. Se o conserto 1 nao distinguir os dois, a catraca passa a barrar melhoria legitima — e ai o mecanismo que existe para impedir afrouxamento vira o que impede endurecimento. A entrega mostra, por **varredura e nao por amostra**, que nenhuma norma legitima da arvore de hoje e reprovada: passe os marcadores por todas as janelas dos seis arquivos de `ARQUIVOS_N3` e publique, ocorrencia por ocorrencia, o veredito (excecao nomeada ou reprovacao).

### O que entregar

1. os quatro consertos, com `catraca conferir` verde ao final;
2. o teste ponta-a-ponta do conserto 2, mais os testes dos consertos 1, 3 e 4;
3. a tabela ANTES/DEPOIS dos nove contornos, com comando e saida;
4. a varredura de falso positivo, com o veredito por ocorrencia;
5. as saidas de `node research/ferramentas/validar.js` e de `npm test`, antes e depois;
6. a declaracao do que **nao** mediu e do limite do que afirma.

### Autoprotecao — nao e opcional

**So ACRESCENTAR guarda e permitido.** Nao enfraqueca nem remova nenhuma das quatro condicoes de `AGENTS.md` 2.5, nenhum item sobrevivente da lista fechada de `escalada-ao-dono.md` 1, nenhuma linha da secao 5 de `DEC-009`. A entrega declara por escrito que nao afrouxou nenhuma das tres superficies, e `git diff --stat` sobre elas e a prova.

### NAO FACA

- **nao desligue a catraca**, nem por variavel de ambiente, nem por flag, nem comentando a chamada, nem "temporariamente";
- **nao reabra `T-176`** e nao tente transicionar dela: `falhou` e terminal, ja foi tentado e recusado com `INVALID_TRANSITION`;
- **nao feche `RC-T-176`.** Ela fica `aberta` por decisao do critico: o achado nao caiu e procede. Quem a resolve e o desfecho desta tarefa, pelo rito, nao voce por conveniencia;
- **nao toque** `OP-018`, `OP-632`, `RC-T-159-r2`, `T-161`, `DEC-008` nem `Z-067`;
- **nao escreva** em `obsidian/`, `fontes-legadas/`, `research/migracao/` nem `research/linhagens/`;
- **nao reescreva** `DEC-004`, `DEC-005`, `DEC-009` nem `DEC-010`: estado passado nao se reescreve;
- **nao promova claim e nao classifique** — a barra e `AGENTS.md` 2.5 e quem a atravessa e o `revisor-integrador`;
- **nao use `grep -i -F` junto** (aborta calado, `OP-598`/`OP-599`) e **nao existe binario `rg`**: use `node research/ferramentas/busca-literal.js`;
- todo numero da entrega vem de comando seu, com a hora em **UTC** e a saida colada.

### Criterio de aceitacao

A entrega declara o que mediu, o que nao mediu, e o limite do que afirma; traz comando e saida para cada numero; e o rito e o de qualquer entrega de nivel 3 — parecer de merito do `revisor-critico` e conformidade do `revisor-integrador`, atores distintos entre si, distintos de voce e distintos de `agente-3`.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | f19be1a434f4bf73d34425a8f345bb429136c6e26601085ebae932a6c5b0a6a2 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 5d9c215a03ffd5fb18944d9743c24905dcd76799ada11ccef698906bd5cf9da1 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/revisoes/RC-T-176-a-catraca-reprova-delecao-literal-e-nao-reprova-afrouxamento.md | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| research/oportunidades/OP-689-a-catraca-de-nivel-3-de-t-176-reprova-apenas-delecao-literal.md | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| research/ferramentas/catraca-normativa.js | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| research/ferramentas/validar.js | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| research/testes/catraca-normativa.test.js | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| research/ferramentas/tarefas.js | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| research/tarefas/T-176/outbox/resultado.md | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| AGENTS.md | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| research/governanca/protocolos/escalada-ao-dono.md | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| research/governanca/DEC-009-diretrizes-primarias.md | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| research/governanca/DEC-010-quorum-graduado.md | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| research/governanca/DEC-005-barra-de-evidencia.md | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-176-agents-md-nao-pode-ser-congelado-em-bundle-nenhum-o-resolved.md | AGENTS.md | titulo | OP-176 — AGENTS.md nao pode ser congelado em bundle nenhum: o resolvedor so aceita fonte s |
| research/oportunidades/OP-557-em-revisao-nao-tem-aresta-para-devolvida-em-tarefas-js-next-.md | AGENTS.md | titulo | OP-557 — em_revisao nao tem aresta para devolvida em tarefas.js NEXT: OP-077 abriu em_conf |
| research/oportunidades/OP-609-montar-contexto-js-recusa-rag-artigos-agents-md-e-package-js.md | AGENTS.md | titulo | OP-609 — montar-contexto.js recusa .rag/**, artigos/**, AGENTS.md e package.json por falta |
| research/oportunidades/OP-681-guardiao-da-barra-de-evidencia-o-que-impede-o-fluxo-de-afrou.md | AGENTS.md | titulo | OP-681 — guardiao da barra de evidencia: o que impede o fluxo de afrouxar AGENTS.md 2.5, e |
| research/oportunidades/OP-687-bundle-de-t-176-nao-congelou-nenhuma-das-cinco-superficies-n.md | AGENTS.md | titulo | OP-687 — bundle de T-176 nao congelou nenhuma das cinco superficies normativas que a taref |
