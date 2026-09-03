---
id: OP-577
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-141 (PROP-T-141 n.4, confirmada por agente-3)
papel_alvo: diretor
criado_em: 2026-09-03
atualizado_em: 2026-09-03
---

# OP-577 — nenhum portao executa o codigo que a outbox publica como regeneravel: CODIGO_SEM_INTERFACE confere forma (module.exports e require.main) e nao que o programa roda, e T-141 atravessou em_revisao e em_conformidade com o comando publicado abortando em exit=1

## Oportunidade

O portao `CODIGO_SEM_INTERFACE` (`research/ferramentas/tarefas.js`, `OP-482`) confere que
`outbox/codigo/*.js` tem **forma** de biblioteca — `module.exports` presente e o `main()` guardado
por `require.main === module` — e nao confere que o programa **roda**; nenhum outro portao o faz,
entao uma entrega pode publicar "regenerar tudo, da raiz do projeto" com um comando que aborta e
atravessar o rito inteiro sem que ninguem execute a linha publicada.

## Por que vale

**Medido de ponta a ponta no proprio ledger de `T-141`, e o caso e completo.** A entrega de
2026-09-02 publicava dois comandos sob *"Regenerar tudo, da raiz do projeto"*. O primeiro abortava
com `exit=1` (`TypeError: Cannot read properties of undefined (reading 'length')`: `medir()`
devolvia a chave `anomalias_de_parsing` e `main()` desestruturava `anomalias`), e
`outbox/tabelas/artefatos-citados.tsv` era publicado com `sha256` e com a frase *"foi conferido
por regeneracao"* sem que existisse programa capaz de gera-lo — o unico caractere de tabulacao do arquivo estava na
leitura do inventario, e `main()` so ramificava em `--json`.

**Os dois defeitos atravessaram `resultado_entregue` -> `em_revisao` -> `em_conformidade` vivos.**
O parecer de merito (`RC-T-141`, evento `000009`, `agente-3`) declara textualmente *"Nao reexecutei
`medir-artefatos-citados.js`"*; a devolucao por defeito formal (evento `000010`, `agente-1`)
registra que aquela foi a **primeira** execucao do programa depois da refatoracao — isto e, o
codigo publicado como regeneravel foi rodado pela primeira vez **depois** de o merito ter passado.
O portao nao pegou nenhum dos dois porque nenhum dos dois e defeito de forma: `module.exports` e o
guarda `require.main` estavam la, nas linhas 399-401, e continuaram la.

**Ganho concreto:** um portao que execute cada `outbox/codigo/*` com o comando que a propria
entrega publica, exigindo `exit=0`, e que recuse artefato de `outbox/tabelas/*` cujo conteudo
nenhum comando publicado produza, pega as duas familias **antes** do parecer. Ao nao fazer,
"reprodutibilidade publicada" continua sendo afirmacao em prosa que nenhum ator e obrigado a
testar, e o custo cai na devolucao — que foi exatamente o que aconteceu aqui, gastando uma volta
inteira de rito (eventos `000010` a `000013`).

## Custo estimado

Baixo a medio. O portao ja existe e ja abre cada `outbox/codigo/*.js`; falta executa-lo. O que a
encarece e decidir a superficie: extrair do `resultado.md` qual comando a entrega publica (ou
exigir um bloco declarado, tipo `outbox/codigo/COMANDOS.md`), e definir o teto de tempo e o
sandbox — executar codigo de outbox e executar codigo que um agente escreveu, e o portao roda
dentro da transicao. A parte de `outbox/tabelas/*` sem gerador e mais barata: comparar o conjunto
de arquivos que os comandos publicados produzem contra o conjunto publicado.

## Criterio de morte

Morre se for medido que a execucao ja e coberta por outro portao ou por rito obrigatorio — isto e,
se existir hoje algum ponto do fluxo que rode o comando publicado e recuse `exit != 0`. Morre
tambem se for medido que o custo de executar codigo de outbox dentro da transicao e proibitivo ou
inseguro (por exemplo: entre os `outbox/codigo/*` ja congelados, uma fracao relevante nao roda de
forma determinista, depende de rede, ou leva mais que o teto de tempo do portao) — nesse caso a
resposta certa nao e o portao, e a medicao o mostra.

## Busca de duplicata

Buscado por `agente-3` em 2026-09-03, sobre os 1.155 arquivos de `research/oportunidades/`:
`grep -ril "CODIGO_SEM_INTERFACE"` devolve `OP-482` e `OP-571`, e **nenhuma das duas e esta**:

| id | objeto | por que nao e duplicata |
|---|---|---|
| `OP-482` (encerrada) | artefato de outbox congelado **sem interface** obriga a proxima tarefa a copiar funcoes a mao | criou o portao; o eixo dela e reuso por `require`, nao execucao |
| `OP-571` (aberta) | o portao **barra a reentrega** de tarefa devolvida por defeito de texto | acusa o portao de disparar demais; esta acusa de conferir de menos |

O proponente (`sub-agente-1-q`) declarou `nao_conferi_precedencia` por estar na etapa 1, onde o
bundle e o mundo. A busca foi feita pelo revisor no ato da confirmacao, e nao achou equivalente.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
**Aceita em 2026-09-03.** Achado real, medido de ponta a ponta no ledger de `T-141` (dois
defeitos concretos atravessaram o rito sem serem pegos). Diferente de `OP-571` (que era um bug
batendo contra um comentário já escrito, conserto de horas): aqui o próprio "Custo estimado" já
nomeia decisões de desenho que pesam mais que o código — **executar código escrito por um
agente dentro de uma transição de estado do fluxo principal** levanta questão real de sandbox,
teto de tempo e superfície (extrair comando de prosa em `resultado.md` vs. exigir um
`COMANDOS.md` declarado). Não é ajuste local a uma função existente; é decidir se o portão de
entrega ganha a capacidade de RODAR código arbitrário, e com que isolamento — decisão de
arquitetura e segurança do próprio motor de tarefas, que uso concorrente de outros agentes
agora só reforça a cautela. Fica registrada, com o critério de morte já bem definido pela
própria oportunidade (inclusive a saída "medição mostra que a resposta certa não é o portão"),
para quando o dono ou um `diretor` dedicado avaliar o trade-off de sandbox com calma.
