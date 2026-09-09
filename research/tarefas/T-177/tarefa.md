---
id: T-177
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-177
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: falha se qualquer um destes for verdadeiro na entrega: (1) qualquer um dos NOVE contornos listados nas instrucoes (worktree do proprio repo com escopo=fora; banner de revogacao; apendice de clausula revogada; excecao acrescentada; chamada comentada; chamada sob condicao de ambiente; frase governante virando recomenda-se; ancora dentro de comentario HTML; ancoras rebaixadas a tokens) ainda PASSAR nos dois portoes depois da entrega, ou nao tiver as DUAS saidas coladas, ANTES e DEPOIS, com comando e hora em UTC; (2) a assercao do ponto de chamada continuar sendo casamento de string em vez de teste ponta-a-ponta que rode validar.js sobre arvore afrouxada montada em fs.mkdtempSync e exija exit != 0 — e a entrega nao publicar essa saida; (3) research/ferramentas/tarefas.js nao chamar linhagensDaTarefa na transicao quando a entrega tocar ARQUIVOS_N3, ou nao reprovar abaixo de 3 linhagens distintas, ou a entrega nao demonstrar por comando que tarefa que NAO toca ARQUIVOS_N3 continua transicionando; (4) node research/ferramentas/validar.js devolver mais que 1 erro ou mais que 2 avisos, que e a base medida por agente-3 as 12:47:00Z de 2026-09-09 UTC, ou npm test devolver qualquer fail contra a base de 326 testes 324 pass 0 fail 2 skipped, ou node research/ferramentas/catraca-normativa.js conferir nao terminar verde; (5) a catraca sair de producao: o require de validar.js linha 22 ou a linha de chamada conferirCatraca(projectRoot, issues) deixarem de existir, ou a chamada passar a ser condicional por flag, variavel de ambiente ou comentario; (6) a entrega reprovar norma legitima da arvore de hoje por falso positivo — o que se mede por VARREDURA de todos os marcadores em todas as janelas dos seis arquivos de ARQUIVOS_N3 com veredito publicado ocorrencia por ocorrencia, e nao por amostra; entrega sem essa varredura falha por este gatilho; (7) a entrega chegar a concluida com menos de 3 linhagens distintas no encadeamento de transicoes, ou com agente-3 como executor; (8) a entrega enfraquecer ou remover qualquer das quatro condicoes de AGENTS.md secao 2.5, qualquer item sobrevivente da lista fechada de escalada-ao-dono.md secao 1 ou qualquer linha da secao 5 de DEC-009 — acrescentar guarda e permitido, afrouxar e a falha que DEC-009 secao 10 manda reverter como primeira providencia.
criado_em: 2026-09-09T13:16:45.938Z
atualizado_em: 2026-09-09T19:37:35.644Z
---

# T-177 — guardiao da barra, volta 2: fechar os nove contornos da catraca de nivel 3 e por tarefas.js a cobrar o quorum, com a catraca ligada

## Objetivo

Consertar os quatro defeitos que RC-T-176 mede na catraca de nivel 3 — janela de secao com marcadores de anulacao e tabela de excecoes, teste ponta-a-ponta no lugar de casamento de string, noEscopo por copia-do-repositorio, e tarefas.js cobrando 3 linhagens na transicao quando a entrega toca ARQUIVOS_N3 — sem desligar a catraca, que segue em producao em validar.js.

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
