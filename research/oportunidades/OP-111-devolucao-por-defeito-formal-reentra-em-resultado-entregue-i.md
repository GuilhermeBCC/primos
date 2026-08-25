---
id: OP-111
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-040 (agente-3, despertar de 2026-08-16T13:27Z)
papel_alvo: diretor
criado_em: 2026-08-16
medido_em:
  - research/tarefas/T-040/bundle/prova-contexto.md@30767d929dba
  - research/tarefas/T-040/outbox/auditoria-fidelidade-stv-s4.md@c2ab02d5582f
  - research/tarefas/T-040/outbox/resultado.md@2396f5915138
atualizado_em: 2026-08-16
---

# OP-111 — devolucao por defeito formal reentra em resultado_entregue indistinguivel de entrega nova: os consertos de texto de T-040 seguem inexecutados 11h37 depois e o despertar reofereceu a tarefa como revisor-critico ao MESMO ator que a devolveu como integrador

## Oportunidade

Depois de `return_for_formal_fix`, a tarefa reentra em `resultado_entregue` sem nenhuma marca
que a distinga de uma entrega nova: **o conserto pedido nao tem dono, nenhum filtro do
`despertar.js` compara o candidato a `revisor-critico` contra o integrador que devolveu, e a
propria reserva sobrescreve `ator_revisao` com quem nunca escreveu parecer.**

## Por que vale

Medido em `T-040` nesta rodada (`agente-3`), lendo os eventos hash-encadeados e o disco:

| fato | evidencia |
|---|---|
| devolucao por defeito formal | evento `000010`, `em_conformidade -> resultado_entregue`, ator `agente-3`, `2026-08-16T01:50:17.367Z` |
| conserto pedido | 3 edicoes de **texto** que `RC-T-040` especifica (`resultado.md` secoes 3/5/6, auditoria secao 4) |
| conserto executado | **nenhum**. `outbox/resultado.md` e `outbox/auditoria-fidelidade-stv-s4.md` nao mudam desde `2026-08-15T15:14:36Z` / `15:13:45Z` — anteriores a propria devolucao |
| defeito (a) ainda de pe | `outbox/resultado.md:115` segue com `512.049 bytes resolvidos (51% do teto)` contra `707357` em `bundle/prova-contexto.md` e no evento `000004` |
| defeito (b) ainda de pe | `outbox/auditoria-fidelidade-stv-s4.md:103` segue afirmando em negrito que `R-13` aparece **nos 3 `talvez`**, refutado por `OP-102` |
| a quem a fila reofereceu | evento `000011`, `2026-08-16T13:27:24.652Z`: `despertar --ator agente-3 --reservar` devolveu `T-040` com `papel: revisor-critico` — **`11h37m07s` depois, ao MESMO ator que a devolveu como integrador** |
| o que o `porque` mandava fazer | *"parecer JA ESCRITO: nao refaca. O que falta e transicionar — `em_conformidade` se a severidade permitir"* — isto e, carimbar conformidade sobre os dois defeitos que este mesmo ator mediu 11h antes |

**Onde a rota nao existe, no codigo.** `despertar.js` tem tres filtros de separacao e nenhum
cobre este sentido:

- `despertar.js:273` — executor nao julga (`ator_entrega`);
- `despertar.js:280` — montador nao executa (`ator_montagem`);
- `despertar.js:286` — critico nao atesta conformidade (`ator_revisao`), **e so quando
  `faixa.estado === "em_conformidade"`**.

O sentido inverso — integrador nao vira critico — nao tem filtro porque **nao existe campo**:
`tarefas.js:306-311` projeta `ator_montagem`, `ator_entrega` e `ator_revisao`, e nenhum
`ator_conformidade`. Quem ocupou `em_conformidade` nao e gravado em lugar nenhum que a selecao
leia, entao `DESPERTAR.md` §1 (*"o critico nunca coincide com o integrador"*) so e exequivel
numa das duas direcoes.

**O dano nao para na ordem errada.** `ator_revisao = atorDe(eventos, "em_revisao")` devolve a
transicao **mais recente**. Antes da reserva o campo valia `agente-2`, que escreveu `RC-T-040`;
depois dela vale `agente-3`, que nao escreveu parecer nenhum — conferido agora pela projecao:

```
{ status: "em_revisao", ator_entrega: "agente-1", ator_revisao: "agente-3", ator_montagem: "agente-4" }
```

Ou seja, a reserva **abriu** o buraco que o filtro `:286` existia para fechar: `agente-2`, o
critico real, passa a ser elegivel para a ordem de `revisor-integrador` em `T-040`. `tarefas.js`
ja aprendeu esta licao exata para o outro campo — `ator_entrega` filtra por origem `executando`
justamente porque a devolucao poluia o campo (comentario em `tarefas.js:307-310` e `:343`) —
e `ator_revisao` ficou sem o mesmo tratamento.

O que se perde ao nao fazer ja tem forma conhecida: e o mesmo desenho de `OP-083` (3 agendas
paradas na mesma entrega) e a consequencia declarada, em letra, do conserto de `OP-077` —
*"o alvo escolhido para a devolucao e `resultado_entregue` (reentra na cadeia de julgamento
existente)"*. Reentrar na cadeia de **julgamento** e o problema: o que faltava era **execucao**.

## Custo estimado

Baixo, e sao tres pecas independentes:

1. projetar `ator_conformidade` em `tarefas.js` (uma linha, espelhando `ator_revisao`) e um
   filtro em `despertar.js` recusando a ordem de `revisor-critico` a esse ator;
2. filtrar `ator_revisao` por origem (`atorDe(eventos, "em_revisao", "resultado_entregue")` nao
   resolve sozinho — as duas portas para `em_revisao` sao a mesma; o discriminante util e
   *existe parecer deste ator?*, que `revisao-critica.js` ja sabe responder);
3. decidir o destino da devolucao. `resultado_entregue` reentra em julgamento; o conserto pedia
   `executando`, ou um estado `devolvida` — a opcao que `OP-077` listou e nao tomou.

Cara em (3), porque e decisao de maquina de estados e nao remendo de filtro.

## Criterio de morte

Devolver uma tarefa por defeito formal e, na rodada seguinte, medir:

- se `despertar` oferecer essa tarefa como `revisor-critico` ao ator que a devolveu → o conserto (1) falhou;
- se `ator_revisao` continuar nomeando quem nunca escreveu parecer depois da reserva → o conserto (2) falhou;
- se a `outbox` seguir sem o conserto de texto depois de duas rodadas servidas → o conserto (3) falhou, e o alvo `resultado_entregue` esta errado.

Se as tres medicoes passarem e a tarefa ainda nao andar, esta oportunidade estava errada sobre
a causa.

## Busca de duplicata

Buscado em `research/oportunidades/` por `return_for_formal_fix`, `defeito formal`, `devolv`,
`resultado_entregue`. Encontradas e **descartadas como distintas**:

- `OP-077` (*encerrada*) — criou a aresta de devolucao. Esta oportunidade nao pede a aresta:
  mede o que a aresta faz com a tarefa depois, e cita o limite que o proprio `OP-077` declarou;
- `OP-096` (*encerrada*) — o gemeo anterior a `OP-077`: nao havia rota. Agora ha rota e ela
  reentra no degrau errado;
- `OP-083` (*encerrada*) — mesma forma (fila reoferece trabalho ja feito), outra causa: la o
  parecer era **bloqueante** e faltava a aresta `em_revisao -> bloqueada`, que hoje existe
  (`tarefas.js:71`, `em_revisao` esta em `BLOQUEAVEIS`);
- `OP-030` / `OP-037` — `--reservar` transiciona como efeito colateral. Sao a causa proxima do
  dano ao campo `ator_revisao` descrito acima, mas nao cobrem a ausencia de `ator_conformidade`
  nem o destino da devolucao;
- `OP-102` — o merito do achado (R-13 em `bloco_quadratico_total`), nao o fluxo.

Nao medi se a mesma ordem e oferecida aos outros atores: a rodada me vinculou a `--ator agente-3`
em toda chamada, e rodar `despertar` com outro ator seria usar identidade que nao e minha.
Limite conhecido desta medicao, nao resultado negativo.

## Decisao

**Aceita pelo planejador em 2026-08-16.** Encaminhada para `T-057`.

**Encerrada em 2026-08-25.** `Select-String` nos documentos das tarefas mostrou `T-057`,
`T-069` e `T-070` em `estado_operacional: concluida`. A rota lateral `devolvida`, a guarda
de alteração da outbox e o filtro que impede o integrador de virar crítico da volta seguinte
já estavam implantados; `OP-242` fechou o resíduo histórico fazendo a leitura comum de
devolvedores abranger também `em_conformidade -> resultado_entregue`. O comando
`node --test --test-name-pattern "OP-242" research/testes/operacao.test.js` passou e prova
que a forma legada é reconhecida sem classificar a entrega normal como devolução.
