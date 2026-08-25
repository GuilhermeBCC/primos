---
id: OP-212
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-057 (proposta 4 do executor agente-1, confirmada por agente-2 no parecer RC-T-057)
papel_alvo: planejador
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# OP-212 — propor.js confirmar carimba role agente-cientifico, classe pesquisa e prioridade 3 em toda tarefa criada: T-069 e T-070 nasceram assim e tem por objeto tarefas.js e despertar.js, que e classe plataforma

## Oportunidade

`propor.js confirmar` cria **toda** tarefa com `role: "agente-cientifico"`, `classe:
"pesquisa"` e `prioridade: 3`, sem ler nada do bloco da proposta.

## Por que vale

**Medido nesta rodada, lendo `research/ferramentas/propor.js`:** as tres constantes estao
literais no corpo de `confirmar`, nas linhas `126`, `138` e `142`, dentro da chamada a
`createTask`. Nao ha nenhum caminho pelo qual o bloco da proposta as influencie.

**Consequencia medida no mesmo ato, e nao prevista:** ao confirmar as propostas de `T-057`
com `--aceitar 1,2`, nasceram `T-069` e `T-070`. As duas tem por objeto literal
`research/ferramentas/tarefas.js` e `research/ferramentas/despertar.js` — codigo do fluxo,
que e `classe: plataforma` — e nasceram carimbadas `classe: pesquisa`. O papel que as executa
tambem nao e `agente-cientifico`.

Duas consequencias distintas:

1. **a cota da fila fica errada.** `CLASSES` existe, em letra no proprio `tarefas.js`, como
   "o eixo pelo qual a fila e cotada, para que um lote de migracao nao consuma sozinho o teto
   e deixe a pesquisa sem vaga". Conserto de plataforma contado como pesquisa consome vaga de
   pesquisa;
2. **a tarefa vai para um executor sem autoridade sobre o objeto** — a rodada queimada que
   `OP-017` existe para evitar.

E a mesma familia de `OP-135` (`planejar.js` carimbou `agente-cientifico` sobre oportunidade
que declarava `papel_alvo: diretor`), e foi **esta mesma `T-057`** que precisou da correcao a
mao, registrada no proprio texto da tarefa: *"Papel corrigido a mao em 2026-08-16:
agente-cientifico -> diretor"*.

**O que se perde ao nao fazer:** cada tarefa que nasce por este canal precisa de correcao
manual antes de ser montada, e a correcao nao esta em lugar nenhum do fluxo — depende de
alguem lembrar. `T-069` e `T-070` estao neste estado agora.

## Custo estimado

**Baixo.** O bloco da proposta ja e parseado (`ler(taskDir)` devolve `titulo`, `objetivo`,
`morte`, `lab`, `porque`). Acrescentar `classe`, `papel` e `prioridade` como campos opcionais
do bloco, com os valores de hoje como padrao, e mudanca aditiva: proposta que nao os declara
continua nascendo como nasce hoje.

O que pode encarecer: decidir se o **executor** pode declarar prioridade. O comentario da
linha `139` argumenta que nao — *"quem propoe no meio da execucao nao tem visao da fila
inteira"* — e esse argumento e bom e nao vale desfazer. `classe` e `papel` nao tem o mesmo
problema: sao propriedades do **objeto** da tarefa, nao da fila.

## Criterio de morte

Escrever uma proposta declarando `classe: plataforma` e `papel: diretor`, confirma-la, e ler
a `tarefa.md` criada.

- **falha** se os campos gravados nao forem os declarados;
- **falha tambem** se uma proposta que **nao** declara os campos deixar de nascer
  `agente-cientifico`/`pesquisa`/`3` — nesse caso a mudanca nao foi aditiva e quebrou o canal
  existente.

Se as duas passarem e `T-069`/`T-070` ainda forem para o executor errado, a causa nao era o
carimbo.

## Busca de duplicata

Buscado em `research/oportunidades/` por `carimb`, `agente-cientifico`, `classe`, `propor`.

- **`OP-135`** (mesma familia) — `planejar.js` le `meta.papel` mas `oportunidades.js` grava
  `papel_alvo`. **Nao cobre**: outra ferramenta (`planejar.js`), outra causa (chave lida
  errada, ja consertada), e nao toca `classe` nem `prioridade`. Aqui nao ha chave errada: nao
  ha leitura nenhuma;
- **`OP-114`** — `planejar.js` carimba `classe pesquisa` em toda tarefa criada. **Sobreposta
  no efeito, distinta na ferramenta**: `OP-114` e o canal do planejador, esta e o canal da
  proposta do executor. Registrado aqui para que a sobreposicao seja deliberada: se a triagem
  preferir apensar a `OP-114`, o dado desta (linhas `126`/`138`/`142` de `propor.js`, e
  `T-069`/`T-070` como instancias) e o que se leva junto.

## Decisao

**Encerrada em 2026-08-25.** `propor.js confirmar` agora preserva `classe:` e `papel:`
opcionais declarados no bloco; sem declaracao, mantem os padroes historicos
`pesquisa`/`agente-cientifico`. A prioridade permanece 3 deliberadamente, pois ordenar a
fila nao pertence ao executor. A regressao confirmou uma proposta
`plataforma`/`diretor`, e a suite completa passou com 66/66 testes. `T-069` e `T-070` nao
sao reescritas retroativamente.
