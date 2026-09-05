---
id: OP-577
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-141 (PROP-T-141 n.4, confirmada por agente-3)
papel_alvo: agente-cientifico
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

## Evidência nova — 2026-09-05 (protocolo §7; vinda de `OP-620`, encerrada no mesmo dia)

Duas instâncias em que o número **está** na saída bruta da outbox e mesmo assim está errado —
família que só reexecução com comparação de **valor** (o desenho desta OP) discrimina:

- `T-152` §2.5: `grep -n "13 hits" research/tarefas/T-152/outbox/resultado.md research/tarefas/T-152/outbox/tabelas/antes-depois-op606-op607.txt`
  → `resultado.md:139` e `tabelas/…:55`, a mesma linha; `RC-T-152` achado 5 mediu **10** com o
  comando impresso (a diferença é a flag de caso). Presença aprova; reexecução reprova.
- `T-151`: `grep -n "4391" research/tarefas/T-151/outbox/tabelas/vazao-ollama.txt` → linha 31
  (`4391 chars/s`); o `resultado.md` publicou a faixa como estável e `RC-T-151` r1 achado 4
  refutou com medição controlada. O erro é a palavra, não o número ausente.
- Um portão de **presença-por-token** foi simulado pela revisão adversarial de `OP-620`
  [relato do revisor, 2026-09-05; script fora do repositório, **não regenerável daqui**]:
  números da prosa ausentes do resto da outbox — T-148 12%, T-151 21%, T-152 33%, T-150 40%,
  quase todos derivados legítimos (razões, percentuais, R²). Presença não é o predicado.

Consequência para esta OP: reexecutar e comparar valor é o único desenho mecânico que alcança
a família de erro dominante medida em 2026-09-05 (número presente, lido ou rotulado errado).
A questão de sandbox que bloqueia a decisão é o que vale destravar.

## Decisão de sandbox — 2026-09-05, pelo dono (delegada ao arquiteto da sessão; o dono pode reverter)

A Decisão acima deixou três perguntas para "o dono ou um `diretor` avaliar com calma": sandbox,
teto de tempo e superfície. Medido hoje antes de decidir:

- `node --help | grep -i "allow-\|--permission"` → o Node desta máquina (`v26.7.0`) tem modelo
  de permissão próprio: `--permission`, `--allow-fs-read=`, `--allow-fs-write=`,
  `--allow-child-process`, `--allow-net`, `--allow-worker`. O sandbox não precisa ser inventado.
- `ls research/tarefas/*/outbox/codigo/*.js | wc -l` → `50` programas congelados. Usam rede
  (`grep -l` por `http`/`https`/`fetch`/`net`): `3`, todos de `T-151`. Usam `child_process`:
  `9` (`spawnSync` de `grep`, `rg`, `bash`, `git`, `powershell`). União: `11`. Rodam só com
  sistema de arquivos: `39` de `50`. Fora do `.js`: `13` `.py`, `7` `.sh`, `5` `.patch`, `4`
  `.cpp`, `3` `.sed`, `2` `.exe`.
- `grep -l -i "Regenerar tudo" research/tarefas/*/outbox/resultado.md | wc -l` → `1`. Extrair
  o comando da prosa não tem superfície estável; declarar tem.
- `bundle/manifesto.md` já traz `## Outbox permitida` como allowlist por padrão de arquivo
  (`sed -n '/^## Outbox permitida/,/^## /p' research/tarefas/T-150/bundle/manifesto.md`).

**Decidido, numerado para a tarefa derivada citar por item:**

1. **Superfície: arquivo declarado, não prosa.** A entrega com `codigo/*` ou `tabelas/*`
   publica `outbox/regenerar.json`: lista de itens `{ "comando": ["node", "codigo/x.js", "--json"],
   "produz": ["tabelas/a.tsv"], "teto_s": 120, "deterministico": true }`. Entra em `## Outbox
   permitida` como **obrigatório** quando há código ou tabela. Código na outbox sem o arquivo →
   `REGENERACAO_NAO_DECLARADA` na entrega.
2. **Executor do portão: Node com `--permission`.** `--allow-fs-read=<raiz do repositório>`
   (o acervo é entrada legítima), `--allow-fs-write=<cópia temporária>` e **nada mais**: sem
   `--allow-net`, sem `--allow-child-process`, sem `--allow-worker`. Cwd e única área de escrita:
   cópia temporária da pasta da tarefa em `os.tmpdir()` — fora da árvore git, para o autocommit
   não comitar nada e para nunca escrever em outbox congelada. Comandos são relativos à pasta da
   tarefa. A cópia é apagada ao fim, sucesso ou falha.
3. **Escopo v1: só `comando[0] === "node"`.** Item de `.py`, `.sh`, `.cpp`, `.exe` é declarado
   com `"fora_do_sandbox": "<motivo>"`; o portão **não executa**, grava `nao_executado_no_portao`
   no evento de entrega e o `revisor-critico` lê isso como afirmação não testada. O mesmo vale
   para os `11` `.js` que precisam de rede ou processo filho. Cobertura v1 medida: `39` de `50`.
4. **Rede: nunca no portão.** Programa que precisa de rede cacheia a entrada em `outbox/` na
   execução e declara a parte determinística. Rede na transição é não-determinismo por desenho.
5. **Processo filho: negado em v1.** Liberar allowlist de binários do repositório (`bin/*.exe`,
   `grep`, `git`) é OP própria, depois que a v1 medir quanto isso custa em cobertura.
6. **Teto: `120` s por comando**, override declarado em `teto_s` até `600`; `15` min por
   entrega. Estouro = `REGENERACAO_ESTOUROU`. Saída para o executor: amostra menor com semente
   fixa, ou `"fora_do_sandbox"` com motivo — nunca silêncio.
7. **Conferência.** `exit 0` obrigatório. Cada arquivo em `produz`, regenerado na cópia, é
   comparado por `sha256` com o publicado em `outbox/tabelas/`; divergência =
   `ARTEFATO_NAO_REGENERA`, salvo `"deterministico": false` com motivo. Arquivo em `tabelas/`
   que nenhum item declara produzir = `ARTEFATO_SEM_GERADOR` — a segunda família desta OP.
   Comparação em bytes normalizados para `LF` (`OP-437` já mordeu pino de `sha256` por `CRLF`).
8. **Quando e concorrência.** Na transição para `resultado_entregue`, no mesmo bloco de
   `DELIVERY_NOT_READY`/`CODIGO_SEM_INTERFACE`; em reentrega, só itens cujo código mudou de
   `sha256` (regra de `OP-571`). Uma cópia temporária por execução, sem lock global.
9. **Modelo de ameaça, declarado.** Não protege contra executor malicioso — ele já roda o mesmo
   código sem sandbox na própria sessão. Protege contra **efeito colateral na transição**
   (escrita fora da cópia, rede, processo filho) e contra **reprodutibilidade afirmada e não
   testada**, que é o defeito medido em `T-141`.
10. **Roteamento.** `papel_alvo` passa de `diretor` para `agente-cientifico`, classe
    `plataforma`, como `T-150`/`T-152`: o `diretor` é por lab e propõe, não executa ferramenta
    (`research/governanca/papeis/diretor.md`, seção 1), e o `planejador` corta tarefa com o
    papel do `papel_alvo` (`research/ferramentas/planejar.js:205`). Tarefa endereçada a
    `diretor` ficaria sem executor.

**Primeiro passo da tarefa, antes de escrever o portão:** rodar os `39` `.js` elegíveis sob o
item 2 e medir tempo e determinismo (duas execuções, `sha256` das saídas). É o critério de
morte da própria OP: se mais de `1` em `4` estourar `120` s ou divergir entre execuções, o teto
ou o desenho voltam a esta seção antes de qualquer código no fluxo.

**Critérios de morte adicionais da tarefa derivada:** (a) o portão, aplicado à entrega original
de `T-141` descrita nesta OP, tem de falhar nas duas famílias (`exit=1` do programa e `.tsv`
sem gerador); se passar, o portão não mede o que a OP mediu. (b) o portão não pode alterar
nenhum byte sob a árvore git (`git status --porcelain` vazio antes e depois de uma execução
sobre entrega válida).
