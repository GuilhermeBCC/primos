---
id: OP-343
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: ordem do dono: empurrar o carro-chefe, 2026-08-21; falso positivo produzido pela propria correcao de caminhos desta sessao
papel_alvo: diretor
criado_em: 2026-08-21
medido_em:
  - research/governanca/protocolos/pulso-da-pesquisa.md@032aace14e8c
atualizado_em: 2026-09-01
---

# OP-343 — pulso conta atividade de lab pela ultima data do lab.log.md e nao distingue pesquisa de conserto: um ajuste de caminho levou a metrica de 0 de 18 para 18 de 18 no mesmo dia

## Oportunidade

`retrospectiva.js:250-255` mede *"labs com atividade registrada"* pela **última entrada
datada** de cada `lab.log.md`. `lab.log.md` é o histórico de arquivo: ele registra **por que o
arquivo mudou**, seja a mudança pesquisa ou não. A métrica, portanto, não mede atividade de
pesquisa — mede escrita no arquivo.

**Medido em ato, no mesmo dia:** a retrospectiva de 2026-08-20 declarava *"labs com atividade
registrada: **0** de 18"*. Em 2026-08-21 uma correção de caminho (`origem_legada` apontava para
`obsidian/`, renomeado para `legacy/` — `OP-317`) tocou os 18 `lab.md` e gravou uma entrada em
cada `lab.log.md`. A retrospectiva de 2026-08-21 passou a declarar *"**18** de 18"*.

Nenhum lab avançou um passo de pesquisa entre as duas medições.

## Por que vale

O protocolo do par declara, no cabeçalho que a própria retrospectiva imprime, que o pulso
*"mede a **pesquisa**, não o fluxo"*. Esta linha mede o fluxo e é impressa como se medisse
pesquisa — e o salto de 0 para 18 é o tipo de número que encerra uma discussão sem que ninguém
verifique de onde veio.

Pior que o falso positivo: o **falso negativo simétrico**. Um lab pode passar um mês inteiro
recebendo tarefa, entrega e parecer sem que `lab.md` mude um byte — e a métrica o conta como
parado. Foi exatamente o caso de `LAB-SATO-TATE-VERTICAL-CLIQUES` até hoje: **12 tarefas**
ligadas a ele (`T-001`, `T-016`–`T-020`, `T-027`–`T-031`, `T-037`–`T-041`, `T-051`), e a
métrica dizia zero. O erro nas duas direções tem a mesma causa: o portador medido é o arquivo,
e o que se quer medir é o objeto.

## Custo estimado

**Baixo**, e a fonte melhor já existe: `tarefa.md` carrega o campo `lab`, e os eventos de cada
tarefa carregam `at`. Contar lab com **tarefa em estado não-terminal, ou terminal no período**,
mede o que o nome promete e não depende de ninguém lembrar de escrever no `lab.log.md`.

O cuidado: `classe` também está em `tarefa.md`, e conta separado — lab que só recebeu tarefa de
`migracao` **não** é lab andando, e é essa distinção que a métrica atual não sabe fazer. Reportar
as duas contagens (labs com tarefa de `pesquisa`, labs com tarefa de qualquer classe) resolve sem
escolher pelo leitor.

**Um buraco na fonte proposta, medido antes de propo-la e que a tarefa derivada tem de fechar
junto:** `T-050` — a tarefa de `S1-311`, que e trabalho do carro-chefe por origem (`OP-085`,
prioridade 0) — **nao tem campo `lab`**. Contar por `tarefa.md` a deixaria de fora. Pior, o
campo `lab` so existe na projecao `tarefa.md` e **nao** nos eventos: nao ha superficie canonica
que responda "de que lab e esta tarefa", entao corrigir o vinculo de `T-050` a mao seria editar
uma projecao, que e o defeito que o `MANIFESTO.md` §4 nomeia. Decidir onde o vinculo nasce
(evento de criacao, presumivelmente) e parte do conserto, nao pre-requisito dele.

## Critério de morte

A tarefa derivada falha se, depois do conserto, a retrospectiva de 2026-08-21 regenerada não
distinguir os dois números — isto é, se continuar declarando 18 de 18 sem separar quantos labs
tiveram tarefa de classe `pesquisa` no período. Também falha se a nova contagem depender de
qualquer arquivo que a correção de caminho de `OP-317` tocou: reusar o mesmo portador com outro
nome não conserta nada.

## Busca de duplicata

Buscado em `research/oportunidades/` por `retrospectiva`, `pulso`, `lab.log`, `atividade`.
`OP-062` a `OP-066` tratam de **encerrar** labs sem objeto, não de medir atividade. O protocolo
`research/governanca/protocolos/pulso-da-pesquisa.md` não tem oportunidade aberta contra ele.
Nenhuma duplicata.

## Decisão

Consertado em 2026-08-31. Reproduzi o defeito antes de tocar em código: com o `lab.log.md`
antigo, a métrica dependia de escrita no arquivo, não de pesquisa — exatamente o salto de `0`
para `18` que o achado documenta.

Reescrevi `medirPulso` em `research/ferramentas/retrospectiva.js` para contar por `tarefa.md`
em vez de `lab.log.md`: um lab conta como ativo se tem tarefa em estado **não-terminal**
(trabalho em andamento, sem depender de período) ou tarefa **terminal dentro do período**
(reusando `noPeriodo`, que não depende de nenhum arquivo que a correção de caminho de `OP-317`
tocou). Reporto as **duas contagens** que o "Custo estimado" pedia — labs com tarefa de classe
`pesquisa` e labs com tarefa de qualquer classe — sem escolher uma pelo leitor. Rodei a medição
real após o conserto: **2 de 18** labs com atividade de pesquisa (`LAB-RAMSEY-PALEY-CLIQUE`,
`LAB-SATO-TATE-VERTICAL-CLIQUES`), não mais `0` nem `18`.

Também fechei o "buraco na fonte proposta" que o achado nomeou como parte do conserto: o campo
`lab` só vivia na projeção `tarefa.md`, nunca no evento `tarefa.criada` — sem superfície
canônica que respondesse "de que lab é esta tarefa". Adicionei `lab` ao payload do evento em
`research/ferramentas/tarefas.js` (aditivo, só grava quando `--lab` é passado) e precisei somar
`"lab"` à allowlist de `eventFromFile` — sem isso o campo some no round-trip disco→memória e o
hash da cadeia diverge (`EVENT_CHAIN_CORRUPT`), exatamente o modo de falha que o comentário da
própria allowlist já advertia. **Não editei `T-050/tarefa.md` a mão** para lhe dar um `lab`:
isso seria editar uma projeção sem evento correspondente, o defeito que `MANIFESTO.md` §4
nomeia e que o próprio achado avisou para não repetir. `T-050` continua sem lab vinculado —
gap retroativo documentado, não corrigível sem reescrever um evento já selado.

Rodei a suite completa depois da mudança: `node test/run.js` — **246 passaram, 0 falharam**
(2 skips pré-existentes, sem relação). A mudança em `tarefas.js` quebrou 5 testes de
`painel.test.js` na primeira rodada (hash de evento divergente, porque `lab` não estava na
allowlist do leitor); corrigido e reconferido antes de fechar.
