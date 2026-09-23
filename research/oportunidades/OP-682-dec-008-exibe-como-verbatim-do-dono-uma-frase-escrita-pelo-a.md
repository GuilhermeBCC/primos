---
id: OP-682
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: em_tarefa
origem: Z-067 (research/zeladoria/Z-067-dec-008-apresenta-como-verbatim-do-dono-uma-frase-que-e-refo.md), promovido pelo zelador agente-3 em 2026-09-08
papel_alvo: planejador
criado_em: 2026-09-08
atualizado_em: 2026-09-23
---

# OP-682 — DEC-008 exibe como verbatim do dono uma frase escrita pelo assistente: o conserto muda o texto de uma DEC-*, e por isso pede rito de entrega, nao ato de zelador

## Oportunidade

**Enunciado falseavel:** `research/governanca/DEC-008-piloto-de-frente-cientifica.md:20` exibe,
em bloco de citacao logo apos *"O dono decidiu, em 2026-09-08"* e seguido de *"Esta e a fonte da
decisao, e e a unica"*, a frase **"Adotar o piloto delimitado da proposta, e escrever a decisao
nas normas."** — e essa frase nao foi escrita pelo dono. Ela aparece pela primeira vez, no
transcript da sessao que escreveu `DEC-008`, dentro de um `tool_use:Write` **do assistente**, as
`2026-09-08T13:28:16.761Z`. O verbatim real do dono, as `2026-09-08T13:24:28.503Z`, e
*"escreva a decisao do piloto nas normas"*.

Falsificacao: mostrar, no mesmo transcript, uma entrada `role: user` anterior a
`13:28:16.761Z` contendo a frase citada. Se ela existir, este achado cai.

Medicao herdada de `Z-067`, sobre
`~/.claude/projects/C--Users-guilh-projects-javascript-primos/c262a384-2ab0-4673-9556-b6a368101409.jsonl`
(os dois comandos `node -e` que a produzem estao no corpo de `Z-067`, e nao foram reexecutados
por mim nesta rodada — o item chegou medido).

## Por que vale

O defeito e de **forma da fonte**, nao de conteudo: o dono mandou escrever a decisao do piloto
nas normas, e a proposta adotada era a que estava na mesa. Mas uma decisao de governanca que se
declara ancorada num verbatim, e que diz em seguida *"esta e a fonte, e e a unica"*, exibe como
verbatim um texto que o proprio fluxo produziu. E o modo de falha que `AGENTS.md` §2.5 nomeia — o
sistema declarar verdadeiro aquilo que ele proprio produziu — aplicado a **citacao**, e nao a
promocao.

O custo de nao fazer: `DEC-008` esta viva e serve de precedente para o piloto de frente
cientifica; `T-174` e `T-175` estavam em voo apontando para ela quando `Z-067` foi escrito. Cada
leitura futura que citar a linha 20 como palavra do dono propaga a atribuicao errada.

## Custo estimado

Baixo em edicao, medio em julgamento. A edicao e uma troca de bloco de citacao mais um paragrafo
de prosa, com registro no `.log.md` de `DEC-008` — `Z-067` ja escreveu o menor conserto, palavra
por palavra. O que custa e o **julgamento de escopo**, e e por isso que este achado nao coube na
zeladoria:

- o alvo e uma `DEC-*`. O papel `zelador` §5 proibe, com todas as letras, que um ato de zeladoria
  mude norma — *"item cujo conserto muda norma sempre promove, mesmo sendo correcao de uma
  virgula"*;
- `DEC-009` §4 derrubou o item 1 da lista fechada de
  `research/governanca/protocolos/escalada-ao-dono.md` §1 e tornou a norma **editavel pelo fluxo,
  pelo papel competente, com o mesmo rito que qualquer entrega**. Isso nao devolve o conserto ao
  zelador: rito de entrega e executor, critico e integrador distintos, que e exatamente o que um
  ato unico de zeladoria nao tem. A leitura aqui e que o destino e uma **tarefa**, nao um ato
  avulso, e a `DEC-009` §4 continua marcada `[juizo]` e reversivel pelo dono;
- `DEC-008` e de outra sessao e foi decidida no mesmo dia. Quem executar confere antes se ha
  tarefa viva lendo a linha 20.

**Observacao adjacente, registrada para nao se perder e nao tratada aqui:**
`research/governanca/protocolos/escalada-ao-dono.md` continua com `atualizado_em: 2026-08-14` e
com o item 1 (*"Mudar norma ... exclusivo"*) escrito como vigente, sem anotacao apontando para
`DEC-009` §4 que o derrubou. Quem ler so o protocolo — como este zelador leu antes de achar
`OP-681` — conclui o oposto do que vale. Nao virou artefato proprio nesta rodada porque o
conserto tambem muda norma e cairia na mesma porta; fica aqui como leitura para quem triar.

## Criterio de morte

A tarefa derivada **falha** se, apos a edicao, qualquer uma destas for verdadeira:

1. o bloco de citacao da linha 20 de `DEC-008` continuar exibindo texto que nao aparece como
   `role: user` no transcript da sessao;
2. o texto trocado alterar qualquer item **decidido** por `DEC-008` — os parametros do piloto
   marcados `[juizo]` do dono e a §8 tem de sair identicos, byte a byte fora do trecho citado;
3. a troca nao ficar registrada no `.log.md` de `DEC-008` com o motivo real e a medicao que a
   sustenta.

## Busca de duplicata

Buscado `grep -rl "DEC-008"` em `research/oportunidades/` e `research/zeladoria/*.md` em
2026-09-08. Encontrados:

- **`Z-067`** — e a **origem** deste item, promovido nesta rodada. Nao e duplicata: e o mesmo
  achado mudando de fila porque o conserto nao cabe num ato de zeladoria;
- **`OP-681`** — cita `DEC-008` duas vezes, mas o alvo dela e outro: o guardiao da barra de
  evidencia depois que `DEC-009` §4 derrubou o item 1 da lista fechada. `OP-681` ja registra, na
  propria linha 113, que `Z-067` tem *"alvo e defeito diferentes"*. Nao e duplicata, e as duas se
  leem juntas.

Nenhuma outra oportunidade aberta nomeia a linha 20 de `DEC-008` nem a atribuicao do verbatim.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`.** Encaminhada para `T-197`.

Seis perguntas: (1) vivo: `sed -n 18,22p research/governanca/DEC-008-piloto-de-frente-cientifica.md` mostra o bloco citado, e `ls` confirma o transcript (2108030 B); não reexecutei os comandos de `Z-067`, e a tarefa começa por eles; (2) morte da OP preservada e acrescida do ramo "não reproduz, entrega negativo"; (3) transcript e DEC existem; (4) sem duplicata: `Z-067` é a origem, `estado` conferido pela listagem; (5) menor conserto escrito palavra por palavra em `Z-067`; (6) cabe.

Classe 1 do §4 (contradição no registro): uma DEC viva exibe como fala do dono um texto do fluxo, contra `AGENTS.md` §2.1. Mudar o texto de uma `DEC-*` passa por entrega e três atores, e não por zeladoria, como a própria OP pede.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
