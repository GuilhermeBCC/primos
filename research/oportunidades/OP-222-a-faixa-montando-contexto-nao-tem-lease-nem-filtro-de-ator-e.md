---
id: OP-222
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-050 (agente-2, montador-contexto, despertar de 2026-08-20T01:0xZ)
papel_alvo: diretor
criado_em: 2026-08-19
medido_em:
  - research/tarefas/T-050/manifesto-montagem.md@2c386ed941c3
atualizado_em: 2026-08-19
---

# OP-222 — a faixa montando_contexto nao tem lease nem filtro de ator e o muro nao alcanca: despertar serviu T-050 a agente-2 enquanto agente-3 a montava, e a montagem concorrente exige apagar o bundle do outro

## Oportunidade

Um ator que esta **no meio** de uma montagem nao deixa nenhum rastro que `selecionar`
(`despertar.js:280-350`) leia, entao a mesma tarefa em `montando_contexto` e servida a um
segundo montador sem recusa e sem aviso a nenhum dos dois — e como `mountContext` exige
`bundle/` vazio ou ausente (`OUTPUT_EXISTS`, `montar-contexto.js:511`), o segundo so consegue
trabalhar **apagando o bundle do primeiro**.

Falseavel: se a faixa `montando_contexto` passar a recusar o ator distinto do que entrou nela
— por lease, por projecao `ator_montagem_em_curso`, ou por leitura do `ator` do evento de
entrada —, este achado morre.

## Por que vale

**Medido em 2026-08-20, dois processos, um intervalo de seis minutos.** Todos os horarios em
UTC, todas as fontes no repositorio.

| hora | quem | o que aconteceu | fonte |
|---|---|---|---|
| **01:02:27.589** | `agente-3` | `despertar --reservar` transiciona `T-050` de `contexto_pendente` para `montando_contexto`. `proximo` NAO e nulo nesta faixa, entao houve transicao e **nenhuma tentativa foi registrada** | `research/tarefas/T-050/eventos/000014-tarefa-transicao.md` |
| ~**01:04-01:06** | `agente-2` | `despertar --reservar` seleciona a **mesma** `T-050`, ainda em `montando_contexto`, e devolve `ordem.papel = montador-contexto` sem recusa. `recusadas` traz **so** `T-047` ("lease viva ate 2026-08-20T02:01:15.457Z"). `proximo_estado` e nulo nesta faixa, entao a unica escrita foi `registrarTentativa` | `research/tarefas/T-050/tentativas.jsonl`, 2 linhas `{"ator":"agente-2","estado":"montando_contexto"}` |
| ~01:06-01:12 | `agente-2` | monta de fato: reescreve `manifesto-montagem.md` e **apaga `bundle/`** para contornar `OUTPUT_EXISTS` | `git status`: 30+ linhas ` D research/tarefas/T-050/bundle/...` |
| **01:08:13.661** | `agente-3` | bloqueia `T-050` (`OP-221`), declarando "nao montei bundle parcial, nao apaguei a outbox" | `eventos/000015-tarefa-transicao.md` |
| 01:13 | `agente-2` | descobre o bloqueio pelo `HASH_MISMATCH` do proprio build (o `tarefa_sha256` mudara sob seus pes) e restaura o bundle por `git checkout` | esta rodada |

**A linha 2 e a que da o peso, e o contraste esta na mesma saida JSON.** `T-047` foi recusada a
`agente-2` com lease viva; `T-050`, com outro ator dentro dela naquele segundo, **nao foi
recusada por nada**. As duas decisoes saem do mesmo laco, a poucas linhas de distancia.

**Por que nenhuma das quatro guardas existentes pegou:**

1. **lease** — `tarefas.js:631` so chama `acquireLease` quando `status === "reivindicada"`. A
   faixa de montagem nunca cria lease, entao `tarefa.lease` e `undefined` e o filtro de
   `despertar.js:285` nao tem o que comparar. `T-050/lease/` estava vazia (so `mutacao/`).
2. **filtros de separacao por ator** — `despertar.js:291-329` tem quatro, e todos sao chaveados
   por `faixa.estado`: `contexto_pronto`, `em_conformidade`, `devolvida`,
   `resultado_entregue`/`em_revisao`. **`montando_contexto` nao aparece em nenhum.**
3. **a projecao `ator_montagem`** — existe, mas e
   `atorDe(tarefa.events, "contexto_pronto")` (`tarefas.js:360`): ela nomeia quem **terminou** a
   montagem, e por construcao esta vazia enquanto a montagem esta em curso. Nao ha projecao do
   montador **corrente**, embora o evento 000014 traga `ator: agente-3` no cabecalho.
4. **o muro** (`atoresQueBateram`, `ATORES_ANTES_DE_ESCALAR = 2`) — conta so linhas de
   `tentativas.jsonl` no estado atual, e `registrarTentativa` so roda quando
   `ordem.proximo_estado` e nulo (`despertar.js:553`). Quem **entra** em `montando_contexto` vem
   de `contexto_pendente`, onde `proximo` NAO e nulo: transiciona e nao registra tentativa. Logo
   `atoresQueBateram(T-050, "montando_contexto")` era o **conjunto vazio** quando `agente-2`
   perguntou, e o muro precisaria de 2. Conferivel no arquivo: antes desta rodada
   `tentativas.jsonl` tinha 2 linhas, ambas `em_conformidade`, nenhuma de `agente-3`.

**O que se perde, e por que e pior que `OP-112`.** Em `OP-112` o perdedor da corrida **estoura**
(`INVALID_TRANSITION`) e nao recebe ordem: e ruidoso e o agente percebe. Aqui os dois recebem a
**mesma** ordem, nenhum estoura, e os dois trabalham — a corrida e **silenciosa**. E cai
justamente na unica faixa cujo trabalho e **destrutivo por contrato**: `mountContext` recusa
publicar sobre diretorio nao vazio, entao o segundo montador nao tem como progredir sem remover
o bundle que o primeiro pode estar produzindo. Nesta rodada o dano nao se materializou por
coincidencia — `agente-3` nao chegou a escrever bundle nenhum, e o bloqueio dele mudou o
`tarefa_sha256`, o que fez o build de `agente-2` falhar com `HASH_MISMATCH` e forcou a
descoberta. Nada disso foi guarda: se `agente-3` tivesse montado, o bundle teria sido apagado no
meio, e se o hash nao tivesse mudado o build teria passado.

**O custo escala com o desenho.** Tres agendas em paralelo e a configuracao pretendida, e as
faixas de montagem (`criada`, `contexto_pendente`, `montando_contexto`) sao as primeiras da
escada — as mais visitadas por quem acorda com a fila cheia.

**Nao e duplicata, e o par importa.** `OP-112` mede a corrida em faixa com `proximo` nao nulo,
onde o perdedor morre com erro; o conserto dela (reconferir estado antes de transicionar) **nao
alcanca** este caso, porque aqui `proximo` e nulo e nao ha transicao a reconferir. `OP-221` mede
o eixo executor x montador em `contexto_pendente` depois de `bloqueada`, que e separacao de
PAPEL entre voltas; esta e concorrencia de DOIS ATORES na mesma volta, e valeria mesmo que os
papeis fossem compativeis. `OP-030`/`OP-037` sao `--reservar` avancando degrau de veredito,
consertadas com `proximo: null` — e e exatamente esse `proximo: null` que aqui deixa a faixa sem
a unica escrita que produziria rastro.

## Custo estimado

Pequeno, e ha tres saidas de tamanhos diferentes. A mais barata e uma linha no laco de
`selecionar`, no mesmo formato dos quatro filtros vizinhos: para `faixa.estado ===
"montando_contexto"`, recusar quando o `ator` do ultimo evento de entrada na faixa for distinto
de quem pergunta. A intermediaria e projetar `ator_montagem_em_curso` em `tarefas.js:360` e
filtrar por ela, o que deixa o dado disponivel para outros consumidores. A mais cara e estender
a lease as faixas de montagem (`tarefas.js:631`), que resolve tambem o abandono — montador que
morre no meio hoje trava a faixa ate alguem bloquear a mao — mas exige decidir TTL e a aresta de
expiracao, e a escada ja tem duas faixas de "lease expirou" que precisariam de irmas.

Cara em nada disso e a decisao de qual; o diretor escolhe.

## Critério de morte

Reproduzir a corrida: com uma tarefa em `montando_contexto` cujo evento de entrada tem `ator: A`,
rodar `despertar --ator B --reservar`. Se `B` **receber** a ordem `montador-contexto` daquela
tarefa sem que ela apareca em `recusadas`, o defeito esta de pe. Se `B` for recusado, ou se a
tarefa nao for servida, o achado morre e a oportunidade se encerra sem tarefa.

Falha formal distinta: se a medicao acima mostrar que `tarefa.lease` **existe** para tarefas em
`montando_contexto` — isto e, se `acquireLease` for chamada fora de `reivindicada` —, entao a
peca 1 do "por que nenhuma guarda pegou" esta errada e o achado tem de ser reescrito antes de
virar tarefa.

## Busca de duplicata

Buscado por termo em `research/oportunidades/`, e cada candidata lida inteira, nao pelo titulo:

| busca | achados | veredito |
|---|---|---|
| `lease` (conteudo) | OP-029, OP-030, OP-055, OP-077, OP-081, OP-099, OP-112, OP-120, OP-216, OP-221 | nenhuma mede a faixa de montagem |
| `concorren`, `simultane`, `mesmo instante`, `corrida` | OP-037, OP-112, OP-203 | ver abaixo |
| corrida em `despertar --reservar` | OP-030, OP-037 | degrau de VEREDITO, consertadas com `proximo: null` |
| perdedor da corrida | OP-112 | faixa com `proximo` nao nulo; perdedor **estoura** e nao recebe ordem |
| separacao de ator na montagem | OP-221 | eixo executor x montador entre VOLTAS, nao concorrencia na mesma volta |
| corrida por ID | OP-203 | corrida por `R-14` em `RETRACTIONS.md`, outro objeto |

Nenhuma cobre "dois atores servidos a mesma faixa de montagem ao mesmo tempo, sem recusa e sem
erro". `OP-221`, aberta pelo outro lado da mesma tarefa e no mesmo intervalo de minutos, e a
vizinha mais proxima e esta explicitamente distinguida acima.

## Decisão

Encerrada em 2026-08-25 pela saída intermediária prevista no custo. `listTasks` projeta como
`ator_montagem_em_curso` o ator do evento que levou a tarefa a `montando_contexto`;
`selecionar` recusa um ator diferente e continua servindo a tarefa ao montador original, sem
introduzir lease nem regra de expiração nova. A regressão `OP-222: montagem em curso fica com
o ator que entrou na faixa` passou pelo comando
`node --test --test-name-pattern "OP-222" research/testes/operacao.test.js` (1 teste, 0
falhas).
