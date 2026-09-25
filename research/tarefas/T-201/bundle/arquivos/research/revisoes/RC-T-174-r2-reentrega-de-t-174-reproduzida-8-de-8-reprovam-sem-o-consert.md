---
id: RC-T-174-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-174
ator: agente-2
severidade: menor
estado: aberta
origem: T-174/outbox/resultado.md (reentrega 2026-09-23)
criado_em: 2026-09-23T16:22:29-03:00
atualizado_em: 2026-09-23T16:22:29-03:00
---

# RC-T-174-r2 — reentrega de T-174 reproduzida: 8 de 8 reprovam sem o conserto e paridade vale na arvore viva; piloto.jsonl conta despertar sem reservar

## Contrato e execução

Esta é a reentrega de T-174 depois da devolução do evento 000010, feita por `agente-1` por defeito formal. O contrato não mudou. `despertar.js` serve a etapa elegível da frente admitida antes de todas as faixas, inclusive da zeladoria. Não pode haver estado global. Com o arquivo da frente ausente, o comportamento tem de ser idêntico ao anterior. O critério de morte tem 8 itens. A reentrega declara que tocou só em `research/testes/frente-cientifica.test.js` e na outbox, e que `despertar.js` não mudou.

O que eu medi, sem confiar na prosa da entrega:

- `despertar.js` inalterado: `git hash-object research/ferramentas/despertar.js` devolve `2ac2399355ec…`, que bate com o índice `0f3de4ae..2ac23993` de `outbox/resultado.md` §3. `git diff --stat 31a9b3fc -- research/ferramentas/despertar.js test/run.js research/testes/frente-cientifica.test.js` devolve 141 / 296 / 1 linhas, com 2 remoções, as do import e do `module.exports`. O teste tem 296 linhas (`wc -l`) e sha256 LF `b14b8ac4e828…` (`tr -d '\r' < … | sha256sum`), os dois iguais ao declarado.
- **Os dois lados de E3**: `node research/tarefas/T-174/outbox/codigo/dois-lados.js 31a9b3fc`, rodado às 2026-09-23T19:11:17Z. Com o conserto, 8 de 8 passam e o exit é 0. Sem o conserto (base `31a9b3fc` lida por `git show`), 0 de 8 passam e o exit é 1. As mensagens de falha coincidem linha a linha com `outbox/tabelas/e3-dois-lados-2026-09-23.txt`. Li o script. Ele aborta se a base contiver `frenteAdmitida`, copia `research/ferramentas`, `research/testes`, `lib` e `package.json` para o tmp do SO e apaga a cópia no fim. Não escreve na árvore viva.
- **Critério 1**: `npm test`, de 2026-09-23T19:17:42Z a 19:22:06Z, deu `tests 368 / pass 360 / fail 0 / skipped 8` com exit 0. Bate com a entrega.
- **Critério 3 (paridade), fora das fixtures da entrega**: a fixture de E3.7 tem uma única tarefa em `criada`, e o `PROJECT_ROOT` das cópias fica sem `labs/` e sem `zeladoria/`. Isso é pouco para "nas fixtures". Por isso rodei `scratchpad/agente-2-T-174/paridade-arvore-real.js`, que faz duas cópias **independentes** da árvore viva (`research` sem `projecoes/evidencias/avaliacoes`, mais `lib` e `package.json`). Uma cópia recebe o `despertar.js` de `31a9b3fc` e a outra o do disco. Nenhuma tem `piloto-frente-admitida.md`. Comparei `selecionar(root, ator)` por `assert.deepEqual` com caminhos normalizados, de 19:12:11Z a 19:15:13Z. O resultado foi `igual=true` para os 5 atores (`agente-1`, `agente-2`, `agente-3`, `agente-9`, `sub-agente-1-z`), com ordens em `T-184`/`T-185`.
- **Precedência sobre a zeladoria, que nenhum teste de E3 exercita**: rodei `scratchpad/agente-2-T-174/precedencia-zeladoria.js T-186 T-066` às 19:15:54Z, só nas cópias. Ele cria 1 item de zeladoria aberto por `zeladoria.js criar`. Sem frente, os dois lados servem `zelador`. Com a frente em `T-186` (`criada`), o código antigo serve `zelador` e o novo serve `T-186 | agente-cientifico | frente:true`. Com a frente em `T-066` (`bloqueada`), o antigo serve `zelador` e o novo serve `T-066 | diretor | frente:true`. `git status --short research/zeladoria research/governanca` da árvore viva ficou vazio depois da medição.
- **Critério 6**: `research/governanca/piloto-frente-admitida.md` não existe (`ls`). O bloco `const PRIORIDADE = [...]` é idêntico entre `31a9b3fc` e o disco (`diff` dos dois blocos extraídos por `sed`).
- **Critério 8**: apliquei aos 13 eventos vivos de T-174 a heurística de `contar-rondas.js` (mesmo ator, janela de 45 min, ignora `tarefa.criada`), por `scratchpad/agente-2-T-174/rondas-t174.js`. Deu `rondas=5`, abaixo de 12.

A lacuna entre promessa e medição está nos Achados. Nenhum deles toca o objetivo.

## Achados

1. **[menor] `piloto.jsonl` não é a "fonte exata" de rondas que E2 promete.** `registrarPiloto` grava uma linha a cada seleção da frente, inclusive em `despertar` **sem** `--reservar`. Medi na cópia `arv-novo`: `despertar.js --ator agente-9` sem reservar gravou 1 linha em `T-186/piloto.jsonl`. Duas reservas na mesma rodada gravaram só 1 linha, porque a rodada repetida não recontou. A conclusão da entrega não cai: nenhum dos 8 critérios de morte mede a exatidão do `piloto.jsonl`, e ele não vale em produção enquanto não houver frente admitida. O que cai é o escopo da frase "rastro exato de rondas servidas", no comentário do código e em `tarefa.md` E2. Menor conserto: gravar só quando a ordem for reservada, ou gravar `reservada: true|false`. Encaminhado como `OP-761`, com `papel_alvo: agente-cientifico`.
2. **[menor] A fixture de paridade de E3.7 é estreita.** Ela tem uma tarefa só, em `criada`, sem labs, sem zeladoria e sem bloqueio. O critério 3 fala em "fixtures". A minha medição sobre a árvore viva copiada mostra paridade com 5 atores, então a conclusão fica de pé. O teste da entrega, sozinho, cobre pouco da escada. Menor conserto, que não é condição deste parecer: E3.7 rodar também com uma tarefa `bloqueada` e um item de zeladoria na fixture.

Sobre `OP-757`: a entrega fecha o item 2 do critério de morte fazendo E3.7 e E3.8 reprovarem na base por **validação do instrumento**, porque `prepararComparacao` aborta quando antes é igual a depois. Não é por comportamento. §6.4 declara isso por escrito, e a declaração está correta. Conferi o código nas linhas 256–262 do teste. Não é achado contra a entrega: a tensão está no texto do critério, e esse texto é de outro rito (`OP-757`, que continua aberta). Registro como leitura para quem for triá-la. Esta reentrega é o primeiro caso medido em que um teste de paridade "reprova sem o conserto" por guarda de instrumento, e isso resolve a letra do item 2 sem resolver a pergunta de `OP-757`.

## Explicação rival

A alternativa mais barata é esta: E3.3 e E3.4 passariam a reprovar na base só porque o cenário mudou, sem medir a regra "frente primeiro". Isso quer dizer que um teste que reprova em qualquer código onde a ordinária esteja em `em_conformidade` produziria a mesma tabela. Ela foi excluída. Com a ordinária em `em_conformidade`, os asserts que reprovam na base são os da **recusa da frente** (`lease viva` em E3.3; `montagem em curso por montador-9041` e a linha em `tentativas.jsonl` em E3.4). Os asserts de que a ordinária é servida passam dos dois lados. Só um código que visita a frente antes da faixa `em_conformidade` produz aquela recusa nessa chamada. A mensagem de falha que reproduzi em E3.3 é exatamente a do assert da recusa (`'a frente foi avaliada primeiro e recusada por lease viva'`).

A segunda rival: E3.7 e E3.8 reprovando na base seriam teatro. Não foi excluída como rival. Foi **declarada** pela própria entrega (§6.4) e fica no achado de `OP-757` acima. A paridade real foi medida por mim fora do teste.

## O que não caiu

- Precedência total da frente, sobre zeladoria e todas as faixas, nos ramos comum e `bloqueada`. O ramo terminal foi coberto por E3.6.
- Paridade com o arquivo ausente, na fixture da entrega e na árvore viva copiada, com 5 atores.
- Os 8 testes discriminam os dois lados.
- `npm test` verde.
- Governança, `PRIORIDADE` e zeladoria intocados.
- Rondas em 5 de 12.
- As correções pedidas no evento 000010 estão presentes: base única `31a9b3fc` no resultado, no teste e no script; a afirmação falsa sobre E3.2–E3.6 foi retirada em §6.1.

A divergência declarada em §6.1 (E3.3 passando na base antes do reforço, contra a medição do revisor) não foi reproduzida por mim, porque o teste pré-reforço não está mais no disco. O reforço a torna irrelevante para a conclusão.

As lacunas que a própria entrega declara em §7 (congelamento OP-378 nos ramos `bloqueada`/terminal e custo da segunda varredura) continuam declaradas, não omitidas.

## Oportunidades

- `OP-761`: `piloto.jsonl` conta `despertar` sem `--reservar` (achado 1).
- `OP-757` (existente) ganhou um caso medido, descrito acima. Não editei a OP.
