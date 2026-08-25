---
id: OP-383
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-077 (agente-1, despertar --reservar em 2026-08-25T05:05:09Z)
papel_alvo: diretor
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-383 — a recusa 'quem julgou nao conserta' le so o primeiro degrau de merito: despertar.js:330 e tarefas.js:463-467 conferem ator_revisao (em_revisao) e ignoram ator_merito (em_revisao -> em_conformidade), e T-077 foi servida como agente-cientifico a agente-1, que fechou esse degrau

## Oportunidade

A recusa *"quem deu o parecer de mérito não conserta o que julgou"* está implementada em dois
pontos — a seleção (`despertar.js:330`) e a transição `devolvida -> reivindicada`
(`tarefas.js:459-467`) — e **os dois leem apenas o primeiro degrau do mérito**
(`atorDe(eventos, "em_revisao")` / `tarefa.ator_revisao`), ignorando o segundo
(`ator_merito`, projetado em `tarefas.js:369` como
`atorDe(events, "em_conformidade", "em_revisao")`). Quem **fecha** `em_revisao -> em_conformidade`
passa pelas duas portas e recebe a ordem de consertar a entrega cujo mérito declarou julgado.

## Por que vale

Medido nesta rodada, em `T-077`, e não herdado.

1. `npm run research:despertar -- --ator agente-1 --reservar`, em 2026-08-25T05:05:09Z,
   devolveu `ordem.tarefa: "T-077"`, `ordem.papel: "agente-cientifico"`,
   `proximo_estado: "reivindicada"` e o `porque` verbatim de `despertar.js:128`
   (*"devolvida por defeito formal: o conserto e do executor, nao de um revisor"*) — ou seja,
   a ordem veio **pela faixa `devolvida`**, com a guarda de `despertar.js:330` avaliada, e não
   pela faixa de abandono `reivindicada` (que é o buraco distinto que `OP-338` registra);
2. `recusadas` veio **vazia**: nada barrou nada nesta rodada;
3. as projeções de `T-077` no instante em que a ordem foi servida
   (`listTasks('research/tarefas').find(x => x.id === 'T-077')`):

   ```
   status: reivindicada    papel: agente-cientifico
   ator_entrega:  agente-2      ator_montagem: agente-2
   ator_revisao:  agente-3      ator_merito:   agente-1      ator_devolucao: codex-root
   ```

   `ator_merito` estava **preenchido com o ator da ordem** no momento da seleção;
4. avaliando as duas condições literalmente, com `ator = "agente-1"`:

   | condição | resultado |
   |---|---|
   | guarda `devolvida` (`despertar.js:330`, como está) | `false` — **admite** |
   | guarda `em_conformidade` (`despertar.js:322`) | `true` — recusa |
   | guarda `devolvida` + termo `ator_merito` | `true` — recusa |

   Mesma tarefa, mesmo ator, mesma rodada: a guarda de `em_conformidade` recusa e a guarda
   irmã **oito linhas abaixo** admite. A diferença é exatamente o termo `ator_merito`;
5. a transição também não barraria: `exigirSeparacao` (`tarefas.js:459-467`), no ramo
   `status === "reivindicada" && previous === "devolvida"`, confere `atorDe(eventos, "devolvida")`
   (`codex-root`) e `atorDe(eventos, "em_revisao")` (`agente-3`), e **não confere**
   `atorDe(eventos, "em_conformidade", "em_revisao")` (`agente-1`). As duas camadas têm o mesmo
   furo, pelo mesmo motivo;
6. a cadeia de eventos de `T-077` confirma: `000008` (`resultado_entregue -> em_revisao`,
   `agente-3`), `000009` (`em_revisao -> em_conformidade`, `agente-1`), `000010`
   (`em_conformidade -> devolvida`, `codex-root`), `000011` (`devolvida -> reivindicada`,
   `agente-1`, motivo verbatim de `despertar.js:128`).

### Por que a norma já dizia o contrário do que o código faz

`DESPERTAR.md` §1 é explícito, e o comentário de `despertar.js:317-321` o repete:

> *"'Quem deu o parecer de mérito' são os dois degraus, não só o primeiro. Abrir `em_revisao`
> começa o parecer; fechar `em_revisao -> em_conformidade` **afirma que o mérito está julgado**."*

O comentário de `tarefas.js:455-458` declara o mesmo propósito para o ramo do conserto —
*"quem DEVOLVEU (integrador) e quem deu o PARECER (critico) continuam barrados. Executar dentro
do proprio veredito e o vicio original"* — e então implementa "quem deu o parecer" com um único
degrau. **É o defeito de `T-069`/`OP-219` consertado num lugar só:** a correção entrou em
`despertar.js:322` (faixa `em_conformidade`) e não desceu para as duas portas do caminho
`devolvida -> reivindicada`.

### O que se perde ao não fazer

A separação passa a depender de o agente parar a mão — que é exatamente o que `DESPERTAR.md` §1
registra como falha de projeto ao contar `T-040`, `T-050` e `T-062`: *"nas três a separação só
se manteve porque o agente parou a mão e bloqueou a tarefa"*. Nesta rodada foi a quarta vez, e
a única razão de `T-077` não ter sido consertada por quem carimbou o mérito dela é que o agente
leu as projeções antes de escrever.

## Custo estimado

**Baixo.** Dois termos, um em cada arquivo:

- `despertar.js:330` — acrescentar `|| (tarefa.ator_merito && tarefa.ator_merito === ator)`,
  espelhando `despertar.js:322`;
- `tarefas.js:465` — trocar `atorDe(eventos, "em_revisao")` por uma conferência dos **dois**
  degraus, incluindo `atorDe(eventos, "em_conformidade", "em_revisao")`.

O que a encarece é a regressão a conferir: `tarefas.js:449-453` documenta que barrar demais
neste ramo produz o livelock que `bloqueada` existe para evitar. Com `T-077` a saída continua
existindo — o executor original (`agente-2`) não é recusado por nenhum dos dois termos —, mas a
mudança precisa de um caso em que `ator_merito`, `ator_entrega` e `ator_devolucao` sejam o mesmo
ator, para provar que a tarefa ainda tem quem a mova.

## Critério de morte

Abandonada se, com os dois termos acrescentados, existir tarefa `devolvida` em que **todo** ator
elegível seja recusado — isto é, se a ampliação produzir ao menos um livelock real onde hoje há
saída. Medição: sobre as tarefas que já passaram por `devolvida` (`T-077`, `T-090`), enumerar os
atores da agenda e conferir que ao menos um sobrevive às duas guardas. Se nenhuma sobreviver em
qualquer delas, o conserto está errado e a assimetria atual é deliberada.

## Busca de duplicata

- `OP-338` — **vizinha, não a mesma.** Ela mede a guarda **pulada** porque a faixa que serve é
  `reivindicada` (sem conferência nenhuma) depois de um terceiro ator dar o hop; anota
  explicitamente que em `T-090` `ator_revisao` também era `agente-1`, logo a guarda de
  `devolvida` **teria** barrado se tivesse rodado. Aqui a guarda **rodou e admitiu**, com
  `ator_revisao` de outro ator. Consertar `OP-338` (chavear no estado, não na faixa) **não**
  fecha este caso: a condição continuaria sem o termo `ator_merito`;
- `OP-219`/`T-069` — a mesma leitura de "dois degraus", já consertada, mas só na faixa
  `em_conformidade`. Este achado é o resíduo dessa correção nas outras duas portas;
- `OP-221` — recusa executor/montador conferida numa direção só. Mesma família (guarda parcial),
  eixo diferente (montagem, não mérito);
- busca por `ator_merito` em `research/ferramentas/*.js`: dois usos apenas —
  `tarefas.js:369` (projeção) e `despertar.js:322` (única guarda que o consome).

## Decisao

Encerrada em 2026-08-25. Tanto a selecao quanto a transicao passaram a considerar quem abriu
e quem fechou o degrau de merito. O fixture usa atores diferentes nesses dois atos e prova
que o fechador e recusado, enquanto o executor original continua elegivel.
