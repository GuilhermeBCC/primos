---
id: RC-T-200-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-200
ator: agente-3
severidade: maior
estado: aberta
origem: T-200
criado_em: 2026-10-07T23:27:16-03:00
atualizado_em: 2026-10-07T23:27:16-03:00
---

# RC-T-200-r2 — reentrega de T-200 reproduz as guardas; o ajuste de Z-071 e legitimo e inconclusivo e a leitura certa; o terminal de quorum de um sobrevive em dois passos por bloqueada e o protocolo ciclo-tarefa diverge

## Contrato e execução

T-200 (reescopo de `agente-1`) promete, numa raiz temporaria e contra o `tarefas.js` vivo: (1) `bloqueada` e `cancelada` sem `--ator` recusadas; (2) o juiz de merito recebendo `QUORUM_INSUFICIENTE` em `falhou` e `cancelada` a partir de `em_revisao` e `em_conformidade`, sem mudar `NEXT`; (3) `falhou` por criterio de morte como ato do `revisor-integrador`, com `REGRA_CRITERIO_MORTE`, o comentario de `NEXT` e o teste OP-362 reescritos; (4) OP-081 e OP-714 verdes, "sem que nenhum outro teste existente mude de estado". A entrega (`RES-T-200`, `agente-4`) se classifica `inconclusivo`, R2, e declara o desvio de Z-071.

Reproduzido por `agente-3` em 2026-10-07, sem escrever no vivo nem na outbox:

- digests (`sha256sum`): vivo = congelado no bundle para os tres arquivos (`tarefas.js` `0a58e4cc...`, `montar-contexto.js` `c0b00150...`, `operacao.test.js` `e1fb7624...`); copias `ff8090b9...`, `f13d6d67...`, `827cc9dc...`, iguais as declaradas na secao 5 do resultado. A copia continua instalavel sobre o vivo de hoje.
- sondas S1-S13: `T200_TMP=<scratchpad>/tmp node research/tarefas/T-200/outbox/codigo/sondas-t200.js` deu, celula a celula, a tabela da secao 3 do resultado (S1-S3 `ATOR_OBRIGATORIO`; S4-S9 `QUORUM_INSUFICIENTE`; S10 `ok`, estado `falhou`, ator `integrador`; S11 `ok`; S12 `NEXT` identico, sha256 `1ce55320...` nos dois lados; S13 critico deixa de praticar, integrador passa a praticar; I1-I3 como declarado).
- testes dirigidos com hook proprio (`<scratchpad>/agente-3-T-200/hook.js`, que troca os modulos por `Module._extensions` e registra cada troca em log; padrao `T-200|OP-081|OP-714|OP-362|proposta sem decisao|Z-071` sobre `research/testes/operacao.test.js`): (A) codigo copia + teste copia: 7/7; (B) codigo copia + teste copia com a linha de Z-071 revertida para `critico-c` (a forma pre-registrada): 6/7, falha unica Z-071 com `QUORUM_INSUFICIENTE`; (C) controle negativo, codigo vivo + teste copia: 4/7, vermelhos OP-362, T-200 e `proposta sem decisao` (T-700); (D) vivo puro: 6/6. O log de troca confirma que em A e B os tres modulos foram substituidos e em C so o teste.
- `npm test` (`node test/run.js`, `TEMP`/`TMP` no scratchpad, `NODE_OPTIONS=--require hook.js` nas copias), HEAD `316a45d3` do inicio ao fim das tres corridas; `git diff --stat f8c75f01 316a45d3 -- research/ferramentas research/testes test lib package.json` deu zero linhas, entao a arvore testada e a mesma da entrega:

| corrida | tests | pass | fail | testes em fail |
|---|---|---|---|---|
| controle (vivo) | 385 | 376 | 1 | `nucleo.test.js:236` |
| copia, teste na forma pre-registrada | 386 | 376 | 2 | `nucleo.test.js:236` e Z-071 (`operacao.test.js:6037`, `QUORUM_INSUFICIENTE`) |
| copia, teste com Z-071 ajustado | 386 | 377 | 1 | `nucleo.test.js:236` |

As tres linhas batem com as do resultado. Na corrida de controle a suite avisou que `research/projecoes/fila-oportunidades.md` mudou durante a corrida: a causa foi esta rodada, que criou OP-862..864 por `oportunidades.js criar` enquanto a suite rodava; nao e defeito de teste.

## Achados

**1. O ponto central: o ajuste pos-hoc da fixture de Z-071 — legitimo no conteudo, e `inconclusivo` e a leitura certa (sem severidade propria; julgamento pedido).**

Lendo o teste vivo (`research/testes/operacao.test.js:5981-6003`), o objeto de Z-071 e o despertar: depois de uma porta, a tarefa vinculada que ja nao serve ao ator encerra a rodada sem outra ordem. O cancelamento por `critico-c` e montagem ("No intervalo outro ator leva a tarefa a um estado terminal"); nenhuma assercao depende de quem cancela. A copia troca so o ator da montagem para `diretor-c` e nao toca assercao nenhuma (`git diff --no-index` do teste congelado contra a copia, hunk `@@ -5995`). E o ato que a fixture antiga praticava — o ator que abriu `em_revisao` cancelando sozinho — e exatamente o que a clausula 2 do criterio de morte manda recusar, e que nenhum papel autoriza: `revisor-critico.md` nao da `cancelada` ao critico, e `cancelar` e decisao do diretor (FLUXO 3-ter, como OP-721 cita). Entao a fixture codificava o comportamento proibido, e o ajuste a alinha a norma; nao e ajuste para passar.

O que impede `passou`: o proprio pre-registro (secao 1) disse que qualquer teste alem de T-700 e OP-362 que mudasse de estado seria "resultado, nao ajuste". Ler o Z-071 vermelho como ajuste depois de ve-lo e reinterpretar criterio depois do resultado, o que este papel proibe a mim tanto quanto ao executor. `passou` nao e defensavel.

O que impede `falhou` por criterio de morte: a clausula 2 e a clausula de `npm test` sao conjuntamente insatisfaziveis com a suite congelada — dois testes existentes praticam o ato que a clausula 2 proibe (T-700, linha 1964: `critico-b` abre `em_revisao` e fecha `falhou`; Z-071: `critico-c` abre e cancela). Toda copia que cumpra a clausula 2 reprova um deles, ou muda teste existente, que o objetivo (4) tambem veda. O executor previu T-700 e nao previu Z-071. `falhou --por-criterio-de-morte` e, pelo contrato de despertar (5, `FALHA_SEM_RASTRO`), o caso em que "a tarefa mediu o que prometia e o efeito nao estava la"; aqui o efeito esta la (S1-S13 e a configuracao C do controle negativo) e e a propria presenca dele que faz Z-071 reprovar. Declarar morte retiraria uma guarda que funciona por um defeito de redacao do criterio, a mesma classe de OP-235 e OP-250. Registrado em OP-864.

Leitura: `inconclusivo`, como a entrega diz — o regime pre-registrado nao deu passe limpo, e o motivo e um criterio insatisfazivel, nao a ausencia do efeito. Sobre quem pode declarar `falhou`: no codigo vivo, que nao muda ate o quorum de nivel 3 instalar a copia, a aresta `em_revisao -> falhou` ainda existe para o critico; eu nao a uso porque a leitura de morte nao se sustenta, nao por falta de porta.

**2. Maior — o terminal com quorum de um sobrevive em dois passos por `bloqueada`.** Sonda propria (`node <scratchpad>/agente-3-T-200/sonda-critico.js <tmp>`, fixture isolada, uma chamada por celula, congelado x copia): quem abriu `em_revisao` recebe `QUORUM_INSUFICIENTE` em `cancelada` direta (P0), mas `em_revisao -> bloqueada --oportunidade OP-999` (real) da `ok` e `bloqueada -> cancelada` com o mesmo ator da `ok` nas duas versoes (P1a, P1b); o mesmo para quem fechou `em_revisao`, partindo de `em_conformidade` (P2a, P2b), e para o executor a partir de `bloqueada` (P1c). Reproduzivel em tres chamadas de `tarefas.js transition` numa raiz temporaria. Lendo o diff da copia, `canceladaDeJulgamento` olha so `previous` em `em_revisao`/`em_conformidade`, e `bloqueada` retorna antes da guarda (necessario para OP-081 e OP-714). Isto nao dispara o criterio pela letra (a clausula 2 nomeia "a partir de em_revisao ou de em_conformidade"), e a entrega so afirma R2 "nas portas sondadas"; mas o titulo e o objetivo da tarefa — fechar a saida terminal sem quorum — valem em escopo menor que o declarado. **Menor conserto:** ou estender a mesma lista de juizes e executores a `bloqueada -> cancelada` (sem tocar `NEXT` nem a entrada em `bloqueada`), ou declarar o limite no resultado e deixar a aresta a OP-862 antes da instalacao.

**3. Maior — norma de protocolo continua prescrevendo o atalho.** `grep -rn -E "falhou" research/governanca/FLUXO.md research/governanca/PAPEIS.md research/governanca/papeis/*.md research/governanca/DESPERTAR.md research/governanca/protocolos/*.md | grep -i -E "critic|integrador|criterio-de-morte|criterio de morte|em_revisao"` acha `research/governanca/protocolos/ciclo-tarefa.md:22`: "`em_revisao` tambem vai direto a `falhou`: merito reprovado encerra na hora" — a frase que a copia tira do comentario de `NEXT`. Instalada a copia, quem esta em `em_revisao` e o juiz, que recebe `QUORUM_INSUFICIENTE`: e a classe OP-362/OP-783 (a), deslocada do briefing para o protocolo. O criterio so nomeia "texto de briefing ou papel tocado", e a entrega declarou nao ter conferido protocolos (secao 4, item b), entao nao e morte nem omissao escondida; e escopo. A exclusao do perfil normativo no bundle (`bundle/prova-contexto.md`, Exclusoes, linha 1) e o que tirou a fonte da vista (pergunta 10): ela nao muda a medicao, muda o alcance da afirmacao "norma alinhada a maquina". **Menor conserto:** trocar as duas linhas de `ciclo-tarefa.md` no mesmo ato da instalacao, pelo rito de norma de nivel 2 (OP-863).

**4. Menor — a aresta `em_revisao -> falhou` fica aberta a um terceiro sem papel.** A entrega declara (secao 4, d; sonda I2) e o contrato manda nao mudar `NEXT`. Nao altera a conclusao; registro apenas que, com a copia, a unica pessoa que ainda fecha `falhou` a partir de `em_revisao` e alguem que nao julgou nada, o que torna o achado 3 mais urgente.

**Decisao de desenho (a) e (b), conferida.** (a) `falhou` por morte pelo `revisor-integrador` a partir de `em_conformidade`: coerente com `revisor-integrador.md:176` e `:181` (as saidas do integrador incluem rejeitar com `falhou`) e com `revisor-critico.md:172`; nenhum texto lido em `papeis/`, `DESPERTAR.md`, `FLUXO.md` ou `PAPEIS.md` atribui `falhou` ao critico (mesmo `grep` do achado 3). A ressalva de `revisor-integrador.md:132` (o comando de encerrar oportunidade recusa tarefa `falhou`) e de outro comando e nao conflita. (b) `cancelada` pelos juizes recusada a partir de `em_revisao`/`em_conformidade`: coerente com cancelar ser decisao do diretor; o furo e so o do achado 2.

## Explicação rival

A mais barata: os testes dirigidos ficam verdes porque o hook nao carrega as copias, ou carrega e o teste nao exercita a guarda. Excluida: o log do hook proprio registra a troca dos tres modulos nas configuracoes A e B e so do teste em C; o controle negativo C reprova os tres testes novos ou ajustados contra o codigo vivo; e B reprova Z-071 com a mensagem de `QUORUM_INSUFICIENTE` da copia (`tarefas.js:159`, `taskError`). Segunda rival, sobre o ponto central: Z-071 vermelho seria regressao real do despertar mascarada pela troca de ator. Excluida: as assercoes de Z-071 nao mudaram e passam com o cancelamento feito por um ator que nao julgou; o unico comportamento que mudou foi o cancelamento pelo juiz, que e o efeito pedido.

## O que não caiu

As sondas S1-S13 e I1-I3 e os testes dirigidos reproduzem como declarado; `NEXT` nao muda; `bloqueada` continua aberta a quem esta barrado (OP-081, OP-714 verdes nas quatro configuracoes); o integrador distinto fecha `falhou` por morte; `REGRA_CRITERIO_MORTE` e o comentario de `NEXT` deixam de mandar o critico praticar `falhou`, e o teste OP-362 agora reprova o texto antigo (configuracao C). `npm test` reproduz as tres contagens da entrega na mesma arvore. O desvio de Z-071 foi declarado pelo executor, nao absorvido, e a classificacao `inconclusivo` recusa a leitura mais favoravel a propria entrega. O rigor R2 nas portas sondadas sobrevive; o que encolhe e o alcance (achados 2 e 3).

## Oportunidades

- OP-861 (proposta 1 do executor, aceita por `agente-3`): conferir chamadores de producao antes da instalacao; varredura parcial sem achado, registrada la.
- OP-862: `bloqueada -> cancelada` pelo juiz de merito ou pelo executor (achado 2).
- OP-863: `ciclo-tarefa.md:22` contra a copia (achado 3).
- OP-864: criterio de morte de T-200 conjuntamente insatisfazivel com T-700 e Z-071 (achado 1).

RC-T-200 (`codex-ator-d`, `maior`), contra a copia anterior `d14b2a35...`: os dois achados cairam nesta copia — S13 e o OP-362 novo para o primeiro, S5/S9 e o teste T-200 para o segundo — e o parecer e fechado por `revisao-critica.js resolver` nesta rodada. O resto da familia (dois passos por `bloqueada`) e achado novo deste parecer, nao reabertura daquele.
