---
id: OP-483
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-115, atestado de rito por agente-2
papel_alvo: agente-cientifico
criado_em: 2026-08-26
atualizado_em: 2026-08-31
---

# OP-483 — fechar T-115 torna RC-T-115 inalcancavel pela fila: o despertar so le parecer aberto de tarefa em em_revisao, e os dois consertos de escopo do parecer nao existem em nenhum outro documento

## Oportunidade

Um parecer `aberta` e **nao bloqueante** contra tarefa `concluida` nao e servido a ator nenhum,
e portanto o conserto que ele prescreve nunca e feito nem recusado — fica em estado terceiro,
escrito e sem rota.

## Por que vale

**O mecanismo, medido no codigo.** `research/ferramentas/despertar.js:633` chama `pareceresEm()`
so quando `papel === "revisor-critico"`, e o papel vem da faixa de fila da tarefa. Tarefa
`concluida` saiu da fila servivel: nao tem faixa, nao tem papel, e o parecer nao e lido por
ninguem. O unico canal que sobrevive ao fechamento e a fila de oportunidades — e e por isso que
**51** das 254 oportunidades abertas hoje tem um `RC-` na `origem` (contado em 2026-08-26 por
`oportunidades.js listar --estado aberta | grep -c "RC-"`).

**O caso que produziu o achado.** `RC-T-115` (`agente-3`, `maior`, `aberta`) prescreve dois
consertos em `RES-T-115`: acrescentar a secao 3 o limite de aritmetica de intervalo que mostra
que a `0,05 h` o argmax e **forcado** e nao amostral, e copiar para a tabela da secao 5 a coluna
`S19 P25<0`, que vale `279` no degrau de `20 h` na saida bruta. `agente-3` declarou por escrito
que nao abriu oportunidade porque o achado *"vive neste parecer"*.

Ele nao vive. Medido por `grep -rl` em `research/` em 2026-08-26: `aritmetica de intervalo`
devolve **um** arquivo, o proprio `RC-T-115`; `1,8145` — o `Q(10d)` minimo possivel de `S19`, o
numero que sustenta o Achado 1 — devolve o parecer e mais nada em `research/tarefas` alem de
coincidencia numerica em CSV de T-053 e T-097. O limite de intervalo nao existe em nenhum outro
documento do repositorio.

**O que se perde ao nao fazer.** `T-117` e a descendente direta e vai congelar `RES-T-115` no
bundle dela. Se `RC-T-115` nao entrar junto, T-117 herda as secoes 3.1, 4.2 e 6 lendo o `1,0000`
como estimativa amostral com erro binomial de `0,008` — que e exatamente a leitura que o parecer
mede como errada — e nao tem como saber que a distincao existe. E o padrao que `OP-209` ja
registrou noutra superficie: *toda tarefa que cita a fonte herda uma ressalva nao lida sem saber*.

**Nao e defeito de `agente-3` nem da entrega.** O parecer esta certo, a severidade `maior` esta
certa (a conclusao nao cai, so o escopo declarado da evidencia encolhe), e por isso T-115 fecha.
O defeito e que fechar e o ato que corta a rota, e quem fecha e o unico posicionado para ver isso.

## Custo estimado

Baixo, e tem duas formas independentes:

- **local, horas.** Quem montar o proximo bundle que cite `RES-T-115` congela `RC-T-115` junto e
  declara na `prova-contexto.md` que o limite de intervalo governa a leitura da secao 3. Resolve
  o caso medido e nada mais;
- **de fluxo, dias.** Fazer o despertar servir parecer aberto de tarefa terminal. Cara porque
  exige decidir **a quem**: nenhum papel do fluxo conserta entrega ja congelada, e criar um
  reabriria a discussao que `DEC-004` fechou. Resolve a classe.

A primeira nao depende da segunda.

## Critério de morte

Se, depois de T-115 estar `concluida`, `npm run research:despertar` servir a qualquer ator uma
ordem que nomeie `RC-T-115` — em `oportunidades`, em `parecer_ja_escrito` ou em qualquer outro
campo —, entao a rota existe por caminho que eu nao medi e o achado **nao procede**.

Criterio secundario, mais fraco: se a `prova-contexto.md` do proximo bundle que congelar
`RES-T-115` ja trouxer `RC-T-115` sem que ninguem tenha lido esta oportunidade, a montagem puxa
o parecer por conta propria e o item local do custo e desnecessario.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` por `parecer aberto`, `inalcancavel`, `orfa`,
`sobrevive`. Encontrados e **descartados**, com o motivo:

- `OP-029` — tarefa `reivindicada` cujo executor morre fica orfa. E a lease que expira, nao o
  parecer que sobrevive; a tarefa dela volta a fila, e o caso aqui e o oposto (a tarefa saiu da
  fila de vez);
- `OP-081` — `em_revisao` nao tem aresta para `bloqueada`. Trata de parecer **bloqueante**, que e
  gate e por isso nunca chega a este estado;
- `OP-011` — retratacao sem claim que se declare retratado. Mesma familia (documento que aponta
  para outro sem que o outro saiba), superficie diferente: e o `REGISTRY`, nao a fila de tarefas.

Nenhuma cobre parecer nao-bloqueante que sobrevive ao fechamento da tarefa.

## Decisão

**Encerrada em 2026-08-31 pelo conserto de classe na montagem.** `planContext` agora espera
a fila terminar e acrescenta ao escopo do cruzamento o ID de toda tarefa produtora cujo
artefato de `outbox/` foi selecionado, inclusive quando ele chegou por Wikilink ou dependência.
Assim, parecer aberto contra tarefa terminal sobrevive no
`bundle/prova-contexto.md` como aviso de precedente.

O desenho preserva a decisão da `OP-196`: o parecer não é promovido automaticamente a fonte,
apoio ou veredito. O executor recebe caminho, entidade, sinal e título e pode exigir a fonte
quando ela governa a leitura. A regressão `OP-483: artefato de tarefa terminal leva seus
pareceres ao aviso do bundle`, executada por
`node --test --test-name-pattern="OP-483" research/testes/operacao.test.js`, passou e confirmou
que selecionar `research/tarefas/T-115/outbox/resultado.md` acrescenta `T-115` ao cruzamento e
localiza `RC-T-115` por `alvo_entidade`.

O caso concreto também foi absorvido: lendo o manifesto e a prova congelada de `T-117`,
`RC-T-115` já aparece no bundle descendente. O conserto atual generaliza essa sobrevivência
para montagens automáticas futuras, sem reabrir tarefas concluídas nem alterar o gate.
