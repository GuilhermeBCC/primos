---
id: OP-964
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: sem_desfecho
origem: T-279 outbox/propostas.md #2, confirmada por critico-T279-s1
criado_em: 2026-10-29
atualizado_em: 2026-10-31
---

# OP-964 — pareceresEm varre research/ inteira a cada chamada (T-279)

## Oportunidade

`pareceresEm` (research/ferramentas/revisao-critica.js) varre e parseia todo research/ por consulta; um indice unico por varredura reduziria o custo de medicoes sobre pareceres.

## Por que vale

`medir_t279.js` chamou `pareceresEm` uma vez por tarefa citada e a execucao levou cerca de 3 min de parede (relato do executor em RES-T-279 §6; o critico reproduziu cerca de 3 min em RC-T-279). Custo por chamada isolada nao foi medido (propostas.md #2). Ao nao fazer, toda medicao futura sobre pareceres paga a varredura inteira.

## Custo estimado

Pequeno: indice em memoria por processo em `varrerPareceres`; exige parecer do critico por tocar ferramenta do fluxo.

## Critério de morte

Falha se, medido isoladamente, o tempo por chamada de `pareceresEm` for menor que 100 ms ou o indice nao reduzir o tempo total de `medir_t279.js` em pelo menos metade; limiares propostos.

REFORMULADO pelo planejador em 2026-10-31 (texto original acima, verbatim; o limiar de 100 ms e o de "metade" foram mantidos). PRE-REGISTRO: os limiares abaixo sao congelados com sha256 antes de o executor tocar `research/ferramentas/revisao-critica.js`, e nao sao ajustados depois. Escopo: mudanca de ferramenta com saida identica; a tarefa NAO muda assinatura exportada, nem o valor devolvido por `pareceresEm`, `pareceresDe`, `bloqueios`, e fica confinada a `research/ferramentas/revisao-critica.js` e a um teste novo (se tocar `tarefas.js`, preserva as duas linhas ancoradas por `catraca-normativa.js`). Medida: tempo de parede em ms, em um snapshot declarado (copia por `git archive` de um commit, a mesma para antes e depois), versao antiga e versao nova executadas intercaladas, 5 repeticoes cada, mediana; a maquina nao e quiescente (ha agendas autonomas na mesma maquina), por isso so vale a razao antes/depois dentro da mesma sessao, e nunca um tempo absoluto de outra sessao. Carga: K = 20 chamadas consecutivas de `pareceresEm` com alvos distintos no mesmo processo. A tarefa FALHA (resultado valido) se qualquer uma ocorrer: (1) uma chamada isolada em processo novo (mediana de 5) levar menos de 100 ms na versao antiga, caso em que nao ha custo a reduzir; (2) a saida da versao nova nao for byte a byte igual a da antiga (`JSON.stringify` do retorno, para os 20 alvos e para os cenarios do teste novo) em QUALQUER caso; (3) a mediana do tempo total das K = 20 chamadas na versao nova nao for pelo menos 50% menor que na antiga (razao nova/antiga acima de 0,50); (4) a chamada isolada em processo novo (mediana de 5) ficar mais de 10% mais lenta que na antiga; (5) o teste novo de regressao nao falhar contra uma variante deliberadamente defeituosa com indice sem invalidacao (parecer criado, alterado ou removido depois da primeira varredura no mesmo processo), que o executor constroi e declara; (6) `npm test` ou `npm run research:preflight` ficarem piores que antes da mudanca, medidos no mesmo commit base. Medicao antes/depois com comando e saida no resultado.

## Busca de duplicata

Origem: propostas.md #2 de T-279. Duplicata nao buscada alem da fila na criacao; fica para a triagem.

Planejador-OP962-964-s1, 2026-10-31. Motor: `node research/ferramentas/busca-literal.js buscar --termo "pareceresEm" --termo "varrerPareceres" --em research/oportunidades --em research/zeladoria --ignorar-caso` (motor `rg-harness`, ripgrep 14.1.1; paridade bidirecional nao aferida) e, em segunda varredura, `--termo "varre research" --termo "indice de pareceres" --termo "cache de pareceres" --termo "varredura de pareceres" --termo "OP-964"` sobre as mesmas raizes. Denominador: 2142 arquivos varridos, 0 ilegiveis, nas duas varreduras. Controle positivo: OP-964 reencontrada pelos dois caminhos (9 hits na primeira; "varre research" e "OP-964" na segunda). Vizinhas lidas pelo titulo: Z-042 (resolvida; tirou a varredura de `despertar.js` passando um mapa por rodada, e e o precedente do ganho: "medido 1,45s contra 17-31s", relato do comentario de `despertar.js` perto da linha 746), OP-536 e OP-582 (aceitas; citam "varredura de pareceres" por outro objeto, a conferencia de citacao e a faixa 7). Nenhuma e duplicata: Z-042 cobre so o chamador `despertar.js`, e `tarefas.js` (linha 1463), `oportunidades.js` (linha 357) e `despertar.js` (linha 1391) continuam chamando `pareceresEm` direto, por `grep -n "pareceresEm" research/ferramentas/*.js`.

Ancoragem: `node -e 'const c=require("./research/ferramentas/catraca-normativa.js");...'` devolveu `ARQUIVOS_N3.includes("research/ferramentas/revisao-critica.js") === false` e `ARQUIVOS_ANCORADOS.includes(...) === false` (ARQUIVOS_ANCORADOS tem 7 arquivos: `AGENTS.md`, `escalada-ao-dono.md`, `DEC-009`, `validar.js`, `catraca-normativa.test.js`, `catraca-normativa.js`, `tarefas.js`), e `grep -a -c "revisao-critica" research/ferramentas/catraca-normativa.js` devolveu 0. Logo `revisao-critica.js` NAO e nivel 3: vale o rito normal de tres atores (executor, critico, integrador), sem exigir tres linhagens. A norma nao a nomeia como protegida em `AGENTS.md` 2.5 (lido, nao varrido).

## Decisão

**Aceita pelo planejador em 2026-10-31 por `planejador-OP962-964-s1`.** Encaminhada para `T-281`.

**aceita** — planejador-OP962-964-s1, 2026-10-31, por ordem do dono no chat ("pode seguir com OP-963, OP-964 e OP-962"). Criterio: defeito de ferramenta com artefato pronto (o codigo, o snapshot por `git archive`, o relato de ~3 min de `medir_t279.js` que o critico reproduziu em RC-T-279), criterio de morte mensuravel, nao duplicata (acima), cabe num ciclo (uma funcao e um teste). A pausa de plataforma de DEC-012 terminou em 2026-10-21. Reformulacao declarada: o criterio original media o total de `medir_t279.js`, que nao e reproduzivel como carga (le a fila viva e o disco muda); troquei por K = 20 chamadas sobre snapshot fixo, mantendo os dois limiares do original, e acrescentei os quatro bracos que protegem o comportamento (saida identica, chamada isolada nao piora, teste que detecta indice sem invalidacao, `npm test` nao piora). Risco que o contrato nomeia: um indice em memoria devolve parecer velho a quem cria ou resolve parecer no mesmo processo (`research/testes/operacao.test.js` relê um parecer recem-criado perto da linha 5010); por isso a invalidacao e exigencia, e nao detalhe de implementacao.
