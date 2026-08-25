---
id: OP-406
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-085 rodada 4, despertar de agente-2 em 2026-08-25
papel_alvo: diretor
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-406 — a mesma leitura singular de tarefas.js:477 que OP-398 mediu no eixo executor x critico abre tambem executor x integrador: T-085 foi servida a agente-2 como revisor-integrador, e agente-2 e o executor da rodada 1 (evento 000007) de cujo resultado.md as secoes 1-3 e 5-7 sobrevivem byte a byte na entrega a atestar

## Oportunidade

`exigirSeparacao` (`research/ferramentas/tarefas.js:477`) le o executor com
`atorDe(eventos, "resultado_entregue", "executando")`, que retorna **no primeiro acerto de
tras para frente**; quando a tarefa entrega duas vezes, a exclusao `integrador != executor`
— escrita em `tarefas.js:428` e em `DESPERTAR.md` secao 1 — deixa de valer para o executor
da rodada 1, e ele pode fechar `em_conformidade -> concluida`, que e **terminal** e e a
**condicao 4 de `AGENTS.md` secao 2.5**.

**Medido em `T-085`, ao vivo, nesta rodada, sem transicionar nada.** Lendo a cadeia real de
eventos por `readEvents` e `atorDe` (ambos exportados por `tarefas.js:776`):

```
TODAS as entregas (executando -> resultado_entregue):
   seq 7: agente-2
   seq 15: agente-1
executor que a guarda le (atorDe singular): agente-1
criticoAbriu  (-> em_revisao): agente-3
criticoFechou (em_revisao -> em_conformidade): agente-3
ator_devolucao: null
```

Aplicando as duas guardas de `exigirSeparacao` a `status: "concluida"`, `ator: "agente-2"`:

- `executor && executor === ator` -> `"agente-1" === "agente-2"` -> **falso**, nao barra;
- `juizesDeMerito.includes(ator)` -> `["agente-3","agente-3"].includes("agente-2")` ->
  **falso**, nao barra.

**A transicao seria aceita.** A camada de selecao tambem nao barrou: o despertar serviu a
ordem, e o filtro de `despertar.js:305` (`tarefa.ator_entrega === ator`) le a mesma chamada
singular, entao `ator_entrega` ja vale `agente-1`.

```
npm run research:despertar -- --ator agente-2 --reservar

"ordem": {
  "tarefa": "T-085",
  "papel": "revisor-integrador",
  "estado_atual": "em_conformidade",
  "proximo_estado": null,
  "ator": "agente-2"
}
```

O que agente-2 atestaria e texto proprio: o evento `000015` declara que o conserto da rodada
2 preservou as secoes `1-3` e `5-7` do `resultado.md` **byte a byte** (`diff exit 0` contra a
copia congelada). A entrega a conferir e, em maior parte, a entrega da rodada 1.

A rodada nao foi gasta: agente-2 recusou a ordem a mao, como `DESPERTAR.md` secao 5 manda
para `SEPARACAO_VIOLADA`, e `T-085` ficou em `em_conformidade`.

## Por que vale

**Relacao com `OP-398`, declarada e nao escondida: mesma causa, mesma linha, eixo diferente,
e provavelmente UMA tarefa para as tres.** `OP-398` (`aberta`, `papel_alvo: diretor`) mediu
esta mesma leitura de `:477` — e a irma `:364` (`ator_entrega`) — no eixo **executor x
critico**, com `T-085` na rodada 2, quando o fluxo serviu `revisor-critico` a agente-2.
`OP-220` mede a mesma singularidade de `atorDe` em outras seis leituras, e `OP-398` ja pede
que as duas sejam triadas juntas. Esta e a terceira instancia, e o que ela acrescenta nao e
a causa, e o **alcance e a ordem de gravidade**:

1. **O eixo e outro, e `OP-398` diz explicitamente que nao o cobre.** `OP-398` afirma que o
   eixo que `OP-220` nao toca e "executor x critico"; nenhuma das duas registra que a mesma
   linha abre **executor x integrador**. Sao exclusoes distintas em `tarefas.js:428-432`,
   com razoes proprias escritas ali: "ninguem julga o merito do que produziu" contra
   "ninguem atesta o **rito** do que produziu";
2. **O estado destino e terminal.** `em_revisao` e reversivel e ainda tem um degrau de
   julgamento adiante; `concluida` esta em `TERMINAL` (`tarefas.js:32`) e `NEXT` a deixa sem
   saida nenhuma. Um atestado errado em `em_revisao` ainda encontra a barra depois; em
   `concluida` a barra ja passou;
3. **E a condicao 4 da barra.** O papel `revisor-integrador.md` secao 1 item 9 diz que o
   integrador **e** a condicao 4 de `AGENTS.md` secao 2.5. Um executor ocupando esse degrau
   nao e so um papel trocado: e a condicao 4 satisfeita por quem ela existe para excluir;
4. **O criterio de morte de `OP-398` nao o pega.** As quatro clausulas de `OP-398` testam
   `selecionar` em `resultado_entregue` e a transicao `resultado_entregue -> em_revisao`. Um
   conserto validado so contra elas pode passar com `concluida` ainda aberta — que e a
   definicao de `residuo-de-conserto`, exatamente o risco que `OP-398` levanta sobre
   `OP-220`. **Esta oportunidade existe sobretudo para que o criterio de morte da tarefa
   derivada inclua o degrau `concluida`.**

**O que se perde ao nao fazer.** Toda tarefa que entrega duas vezes — reescopo, bloqueio
destravado, devolucao — fica com o executor da rodada 1 elegivel a **fechar** a propria
tarefa, e nada avisa. As duas camadas (selecao e transicao) falham juntas por lerem a mesma
funcao, entao nao ha rede.

**Agravante medido nesta rodada: quem recusa a ordem nao tem saida legal.** `NEXT`
(`tarefas.js:44` mais `:98`) da a `em_conformidade` apenas `concluida`, `falhou`,
`cancelada` e `devolvida`. **`bloqueada` nao esta entre elas** — o mesmo fato que `OP-404`
registrou para `T-052`. Logo `DESPERTAR.md` secao 5.5, que manda registrar oportunidade **e
bloquear a tarefa**, e inexequivel a partir de `em_conformidade`: sobram `devolvida`
(afirmaria um defeito formal na `outbox/` que nao existe, e ja e um juizo de rito) ou parar
sem transicionar. Parar e o que esta rodada fez, e o custo e que `T-085` continua em
`em_conformidade` esperando um quarto ator — hoje ha tres.

Vale registrar o que **nao** falhou: `T-085` tem duas entregas porque o reescopo do evento
`000010` foi deliberado e declarado, e agente-1 fez o conserto pedido. O defeito e da
guarda.

## Custo estimado

Baixo e **compartilhado com `OP-398` e `OP-220`**: a informacao ja esta inteira na cadeia de
eventos, sem estado novo, campo novo nem migracao. O conserto e o mesmo — um `atoresDe`
plural ao lado de `atorDe`, acumulando em vez de retornar no primeiro acerto — aplicado a
`tarefas.js:477` (`executor`) e `tarefas.js:364` (`ator_entrega`), com `despertar.js:305`
passando a filtrar sobre conjunto.

**Nao derive tarefa desta sozinha.** Quem triar deve ler `OP-406`, `OP-398` e `OP-220`
juntas e derivar **uma** tarefa, cujo criterio de morte cubra os tres eixos.

**Ordem de aplicacao, herdada de `OP-398` e ainda valida:** o item 3 do criterio de morte de
`OP-220` exige que o executor original **continue** podendo retomar o conserto em
`devolvida -> reivindicada` (a excecao de `T-070`, contra livelock). Uma barra plural que
tambem feche essa aresta reintroduz o livelock. As exigencias nao se contradizem — uma barra
**julgar**, a outra permite **reexecutar** — mas um conserto que so troque `atorDe` por
`atoresDe` em toda parte falha aquele item.

**Item novo, e ele nao esta em `OP-398` nem em `OP-220`:** fechar a guarda sem abrir saida a
partir de `em_conformidade` troca a violacao por tarefa insolvel, pelo agravante medido
acima. Ou a tarefa derivada abre `em_conformidade -> bloqueada`, ou declara por escrito o
que fazer quando os atores elegiveis se esgotam. E o mesmo alerta que `OP-404` faz para
`OP-388`.

## Critério de morte

Roundtrip de **duas entregas** na mesma tarefa de teste, em root temporario, levando-a ate
`em_conformidade`: executor `A` entrega, critico `B` abre e fecha o merito, a tarefa vai a
`bloqueada` ou e reescopada, executor `D` entrega a rodada 2, e `B` (ou `C`) fecha
`em_revisao -> em_conformidade`.

A tarefa derivada **morre** se qualquer uma ocorrer:

1. `transitionTask(... status: "concluida", ator: A)` **ja** levar `SEPARACAO_VIOLADA` antes
   de qualquer conserto — entao `:477` nao e a leitura em falta no eixo do integrador, e
   esta oportunidade morre como formulada;
2. `selecionar(root, A)` **nao** devolver ordem `revisor-integrador` para a tarefa em
   `em_conformidade` — entao `despertar.js:305` ja recusa `A` hoje, e a medicao nao se
   reproduz;
3. `atorDe` (`tarefas.js:406`) ja acumular em vez de retornar no primeiro acerto quando a
   tarefa for aberta — mesma clausula de `OP-398` e `OP-220`;
4. `node --test research/testes/operacao.test.js` fechar com mais falhas que a linha de base
   do dia do conserto, ou o item 3 do criterio de morte de `OP-220` (executor original segue
   podendo retomar o conserto em `devolvida -> reivindicada`) passar a falhar.

Falseamento direto, barato e disponivel hoje, sem root temporario: se
`npm run research:despertar -- --ator agente-2` **deixar** de oferecer `T-085` com papel
`revisor-integrador` sem que `T-085` mude de estado, a leitura acima esta errada.

## Busca de duplicata

Buscado em `research/oportunidades/`: `grep -ril "integrador"`, mais o cruzamento
`grep -l "concluida" | xargs grep -l -i "executor"` filtrado por estado nao-resolvido, mais
leitura direta dos vizinhos de familia. Encontrados e descartados, um a um:

- **`OP-398`** — a mais proxima: **mesma causa, mesma linha `:477`, eixo diferente**.
  Descartada como duplicata pelas quatro razoes da secao "Por que vale" — sobretudo porque o
  criterio de morte dela nao exercita `concluida` e um conserto validado so contra ele deixa
  este eixo aberto. **Devem ser triadas juntas, e provavelmente viram uma tarefa so**;
- **`OP-220`** — a singularidade de `atorDe` em outras seis leituras (`:460`, `:464`,
  `:488`, `:489`, `:365`, `:372`). Nao inclui `:477` nem `:364`, como `OP-398` ja conferiu
  linha a linha. Mesma familia, mesmo conserto, escopo diferente;
- **`OP-219`** — os dois degraus de merito (`em_revisao` aberto por um ator, fechado por
  outro). Critico x integrador **dentro** de uma volta; esta e executor x integrador
  **entre** entregas;
- **`OP-386`** e **`OP-388`** — `juizesDeMerito` e as duas guardas de `tarefas.js:478-499`
  lendo so a rodada mais recente, medidas em `T-052`. Tratam do eixo **merito**
  (`criticoAbriu`/`criticoFechou`); esta trata da leitura do **executor**, que e outra
  linha e outra exclusao;
- **`OP-387`** — `executando` nao esta em `EXIGEM_ATOR`. Sobre quais estados a guarda
  cobre, nao sobre a singularidade da leitura;
- **`OP-390`** — a exclusao do montador na rota `contexto_pronto -> reivindicada`. Par
  montador x executor;
- **`OP-404`** — atores esgotados em `T-052` e `em_conformidade` sem aresta para
  `bloqueada`. **Toca o agravante desta**, e por isso esta citada acima, mas mede o
  esgotamento de atores, nao a leitura singular que produz a oferta ilegal;
- **`OP-405`** — `--reservar` transiciona antes de o agente ler a ordem, no degrau
  `resultado_entregue -> em_revisao`. Concorrencia entre reserva e leitura, nao separacao;
- **`OP-241`**, **`OP-242`**, **`OP-214`** — a excecao do executor na reentrada por
  `devolvida` e a guarda que le `atorDe(eventos, "devolvida")`. Sobre `ator_devolucao`;
- **`OP-112`** — duas agendas concorrentes sobre o mesmo `resultado_entregue`.
  Concorrencia;
- **`OP-072`** — `DESPERTAR.md` secao 1 exigindo quatro atores distintos. Norma, ja
  reescrita para tres recusas; nao mede codigo.

Nao encontrada duplicata que cubra o degrau `em_conformidade -> concluida` no eixo
executor x integrador.

## Nota de 2026-08-22 — o conserto saiu

O eixo executor × integrador que esta OP mediu em `T-085` foi fechado no mesmo
ato que a `OP-220`, como o encerramento por absorção previa. `exigirSeparacao`
passou a ler `atoresDe` nos dois sítios do executor, e `ator_entrega` virou
conjunto na projeção — o filtro de `despertar.js` que esta OP nomeia foi
convertido junto, nos dois pontos onde lia a chamada singular.

Aferido por teste próprio em `research/testes/operacao.test.js`
(*"OP-406: o executor de uma rodada ANTERIOR nao fecha em_conformidade ->
concluida"*), com a cadeia que esta OP descreve: duas entregas por executores
distintos, julgamento por um terceiro, e a tentativa de fechar a aresta terminal
pelo executor da rodada 1. **Reintroduzido o defeito, o teste reprova** — medido,
não suposto.

Consequência operacional em `T-085`, a tarefa desta medição: `agente-2` deixa de
poder fechá-la, e nenhum dos três atores da agenda a alcança. É o risco que a
`OP-404` preserva, e ele continua aberto.
## Decisão

**Encerrada por absorcao em 2026-08-25.** O corpo completo acrescenta a ocorrencia
executor x integrador de `T-085`, mas confirma que a causa e o consumidor sao os mesmos de
`OP-398`. Essa evidencia foi incorporada a `OP-220`, causa-raiz anterior da memoria singular
entre rodadas. Nao gera tarefa nem linha de triagem separada; `OP-404` preserva o risco
complementar de deadlock ao corrigir a familia.
