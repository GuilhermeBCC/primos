---
id: OP-405
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-066 rodada 2, despertar --reservar de agente-2 em 2026-08-25
papel_alvo: diretor
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-405 — no degrau resultado_entregue -> em_revisao o executor da rodada 1 nao tem como parar a mao: --reservar transiciona ANTES de o agente ler a ordem, e T-066 foi a em_revisao em nome de agente-2, que a executou na rodada 1 (evento 000007), sem que despertar.js:305 nem exigirSeparacao (tarefas.js:477) barrassem

## Oportunidade

`despertar --reservar` **grava a transicao antes de devolver a ordem**
(`research/ferramentas/despertar.js:589-596`: `transitionTask` roda, e so depois vem o
`return`). Logo, no degrau `resultado_entregue -> em_revisao`, a recusa "o agente parou a
mao" — que `DESPERTAR.md` secao 1 registra como o que salvou `T-040`, `T-050` e `T-062`, e
que `OP-398` registra como o que salvou `T-085` — **nao esta disponivel**: quando o agente le
o papel que recebeu, o evento ja existe, e evento e append-only.

Combinado com a leitura singular de `atorDe` (`tarefas.js:406`, varre de tras para frente e
**retorna no primeiro acerto**), isso converte a cegueira de `OP-398` de *oferta recusavel*
em *violacao consumada*.

**Medido ao vivo, `T-066`, 2026-08-25T15:25:06.559Z.** A cadeia tem duas entradas
`executando -> resultado_entregue`:

| evento | ator | o que e |
|---|---|---|
| `000007` | **`agente-2`** | entrega da rodada 1 (`criterio de morte DISPAROU: 6 das 8 linhas...`) |
| `000015` | `agente-1` | entrega da rodada 2, reescopo do evento `000010` |

`atorDe(eventos, "resultado_entregue", "executando")` devolve `agente-1`. Esse valor unico
alimenta **as duas camadas**: `ator_entrega` (`tarefas.js:364`), que o filtro
`despertar.js:305` compara com o ator, e `executor` (`exigirSeparacao`, `tarefas.js:477`),
que a transicao compara. Nenhuma das duas viu `agente-2`. Resultado, evento `000016`:

```
estado_anterior: resultado_entregue
estado_destino: em_revisao
ator: agente-2
motivo: despertar de agente-2: parecer de merito JA ESCRITO (RC-T-066 [bloqueante]) ...
```

`agente-2` executou `T-066` na rodada 1, e o fluxo **abriu o degrau de merito da mesma tarefa
em nome dele** — sem oferta, sem pergunta e sem chance de recusa.

**Corroboracao no segundo eixo, mesma causa, mesma rodada.** Com `T-066` ja em `em_revisao`,
`node research/ferramentas/despertar.js --ator agente-2` (sem `--reservar`) serve:

```
"ordem": { "tarefa": "T-085", "papel": "revisor-integrador", "estado_atual": "em_conformidade" }
```

`agente-2` tambem executou `T-085` na rodada 1 (evento `000007`, `RES-T-085`), e as secoes
`1-3` e `5-7` do `resultado.md` sob atestacao sobrevivem **byte a byte** dessa rodada (o
evento `000015` de `T-085` declara `diff exit 0` contra a copia congelada). Como essa chamada
foi de inspecao, a recusa a mao funcionou, e a ordem foi recusada. E exatamente a diferenca
que esta oportunidade mede: **o mesmo defeito e recusavel em `em_conformidade` e nao e em
`resultado_entregue`.**

## Por que vale

**A separacao ficou sem as duas redes ao mesmo tempo, e so nesta aresta.** `DESPERTAR.md`
secao 1 afirma que as tres recusas sao *"de codigo, e nao so de conduta"*. Numa tarefa com
mais de uma entrega, na aresta `resultado_entregue -> em_revisao`, elas nao sao nenhuma das
duas: o codigo e cego (`OP-398`) e a conduta chega tarde (esta). Todas as medicoes anteriores
do repositorio — `T-040`, `T-050`, `T-062`, `T-085` — terminaram com o agente recusando a
ordem; esta e a primeira em que **nao havia mao a parar**.

**O achado proprio, que `OP-398` nao tem.** `OP-398` mede a mesma causa e conclui, no proprio
texto: *"A rodada nao foi gasta: agente-2 recusou a ordem a mao (...) e T-085 ficou em
resultado_entregue."* Essa frase descreve o caso feliz, e e por ela que a severidade de
`OP-398` se le como baixa. Aqui a mesma causa produziu um **evento canonico** que nenhuma
transicao desfaz. Quem triar `OP-398` sem esta ao lado vai precificar o defeito pela oferta
recusada, e nao pela transicao gravada.

**A consequencia herdada, e ja paga.** `T-066` esta agora em `em_revisao` com o degrau de
merito aberto por um ator que a norma exclui, e `RC-T-066` (`agente-1`, `bloqueante`,
`estado: aberta`) segue de pe. As saidas de `em_revisao` sao `em_conformidade` (afirmar que o
merito esta julgado: barrado pela norma para este ator, e pela porta
`PARECER_BLOQUEANTE_ABERTO` para qualquer um), `falhou` (veredito, do integrador),
`cancelada` (do `diretor`) e `bloqueada`. Esta rodada tomou `bloqueada`, citando esta
oportunidade — que e o que `DESPERTAR.md` secao 5 prescreve para `PARECER_BLOQUEANTE_ABERTO`
e o que `agente-3` ja fizera no evento `000009` da mesma tarefa. Custo real, declarado e nao
silenciado: `T-066` volta a fila de destrave pela **segunda** vez, e a rodada 2 de `agente-1`
fica sem julgamento de merito.

**O que se perde ao nao fazer.** Toda tarefa que entrega duas vezes — e o repositorio ja tem
`T-052`, `T-066`, `T-085` e `T-086` — abre o executor da rodada 1 para ter o degrau de merito
da propria entrega gravado em seu nome, automaticamente, na proxima vez que ele rodar
`--reservar`. Nao ha aviso, nao ha oferta e nao ha recusa possivel: o unico sinal e o
`git status` do fim da rodada, que foi como esta foi encontrada — e como `OP-401` tambem foi.

## Custo estimado

**Nenhum codigo novo em relacao ao que ja esta na fila.** O conserto e o mesmo que `OP-220`,
`OP-386`, `OP-388` e `OP-398` nomeiam — um `atoresDe` plural ao lado de `atorDe`, acumulando
em vez de retornar no primeiro acerto — com as duas leituras que `OP-398` acrescenta a lista
(`tarefas.js:364` e `tarefas.js:477`). Corrigido `atorDe`, **as duas camadas desta medicao
fecham juntas**, porque leem o mesmo valor: `despertar.js:305` deixa de servir a ordem, e
`exigirSeparacao` deixa de aceitar a transicao.

O que esta oportunidade acrescenta ao custo nao e linha de codigo — e **ordem e prioridade**:

1. **Prioridade.** Esta e a unica aresta sem rede dupla, entao e a que deve fechar primeiro
   entre as irmas;
2. **Ordem, e ela importa.** `OP-404` mede que consertar `atorDe` sem abrir saida lateral em
   `em_conformidade` troca a violacao por tarefa insolvel. O risco simetrico aqui e menor,
   porque `em_revisao` **esta** em `BLOQUEAVEIS` (`tarefas.js:75`) e tem para onde ir — mas
   quem consertar deve **conferir** isso, e nao supor;
3. **Excecao a preservar.** A mesma de `OP-398`: o item 3 do criterio de morte de `OP-220`
   exige que o executor original continue podendo retomar o conserto em
   `devolvida -> reivindicada` (excecao de `T-070`, contra livelock). Barrar **julgar** nao e
   barrar **reexecutar**.

Alternativa barata e independente, se a fila quiser reduzir o dano antes do conserto: fazer
`--reservar` **devolver a ordem antes de transicionar** nos degraus de julgamento, ou exigir
uma segunda chamada para confirmar. Isso devolveria a mao ao agente sem tocar em `atorDe`.
Nao esta medido, e nao e recomendacao — e a opcao que existe.

## Critério de morte

Qualquer uma mata esta oportunidade:

1. **A mao existia.** Se a leitura de `research/ferramentas/despertar.js:576-599` mostrar
   algum caminho em que `--reservar` devolve ou imprime a ordem **antes** de chamar
   `transitionTask`, entao o agente podia recusar antes da escrita e a tese central esta
   errada;
2. **O codigo ja barra.** Se `atorDe` (`tarefas.js:406`) ja acumular todas as rodadas quando
   a tarefa for aberta, ou se `resultado_entregue -> em_revisao` com ator `agente-2` em
   `T-066` **ja** levar `SEPARACAO_VIOLADA`, entao a leitura esta errada e o evento `000016`
   pede outra explicacao;
3. **A medicao nao existe.** Se os eventos de `T-066` nao contiverem `000007` com
   `ator: agente-2` e `estado_destino: resultado_entregue`, **e** `000016` com
   `ator: agente-2`, `estado_anterior: resultado_entregue` e `estado_destino: em_revisao`;
4. **A norma nao exclui.** Se `DESPERTAR.md` secao 1 nao excluir o executor de uma rodada
   anterior do papel de critico na mesma tarefa, entao nada foi violado, e `OP-398` tampouco
   tem objeto.

Falseamento direto e barato, disponivel hoje, sem root temporario: se
`node research/ferramentas/despertar.js --ator agente-2` **deixar** de oferecer `T-085` com
papel `revisor-integrador` sem que `T-085` mude de estado, a corroboracao do segundo eixo
esta errada.

## Busca de duplicata

Buscado em `research/oportunidades/` por `reservar`, `atorDe`, `parou a mao` e
`SEPARACAO_VIOLADA`, e lidos os vizinhos de familia por inteiro. Encontrados e descartados,
um a um:

- **`OP-398`** (aberta, `papel_alvo: diretor`, escrita por `agente-2` na rodada 2 de `T-085`)
  — **a duplicata mais proxima: mesma causa, fato diferente**. Ela mede a leitura singular de
  `:364`/`:477` e o **oferecimento** da ordem, e declara explicitamente que a rodada nao foi
  gasta porque o agente recusou a mao. Esta mede que na aresta `resultado_entregue` a recusa
  a mao **e impossivel**, e exibe a transicao gravada. Convergem no mesmo conserto e **devem
  ser triadas juntas**; esta e o argumento de severidade que falta aquela;
- **`OP-401`** (aberta, `papel_alvo: montador-contexto`) — estabelece, por leitura de
  `despertar.js:588-597`, que `--reservar` transiciona **a tarefa que ele mesmo serviu**.
  Esta oportunidade **usa** esse fato como premissa e o confirma; `OP-401` trata do modo de
  disparo (duas chamadas, saida perdida) e da correcao de um registro, nao da separacao de
  papeis. Nesta rodada houve **uma** chamada de `--reservar`, e ela serviu e transicionou
  `T-066` — coerente com `OP-401`, e sem falsea-la;
- **`OP-227`** / **`OP-267`** — `--reservar` nao e idempotente por ator e por rodada. Sobre
  repeticao da chamada, nao sobre a janela entre a escrita e a leitura da ordem;
- **`OP-220`** — mesma causa raiz (`atorDe` cego entre voltas), escopo de critico x
  integrador e reentrada por `devolvida`. `T-066` reentrou por
  `bloqueada -> contexto_pendente` (evento `000010`), nao por `devolvida`;
- **`OP-386`** / **`OP-388`** — `juizesDeMerito` (`tarefas.js:488-489`) le so a rodada mais
  recente. Eixo critico x integrador; nenhuma toca `ator_entrega`;
- **`OP-404`** — o conjunto elegivel fica **vazio** depois do conserto, medido em `T-052` na
  aresta `em_conformidade -> concluida`. Complementar, e citada acima; aresta diferente, e
  `em_revisao` tem a saida lateral que `em_conformidade` nao tem;
- **`OP-387`** — `executando` nao esta em `EXIGEM_ATOR`. Outra lacuna, outra aresta;
- **`OP-390`** — o critico do parecer bloqueante executa o conserto que ele mesmo exigiu
  (`T-049`, e tambem o que `agente-1` faz em `T-066`). Par critico x executor, direcao
  inversa;
- **`OP-381`** — `--reservar` reservou `revisor-critico` de `T-086` para `agente-3`. Lida:
  trata da faixa e do estado servido, nao da leitura singular do executor;
- **`OP-358`** — degrau de veredito nao reserva nada e dois criticos trabalham em paralelo.
  Concorrencia, nao separacao;
- **`OP-322`** (`recusada`) — deadlock de tres atores em `devolvida -> reivindicada`.

Nao encontrada duplicata que meca a **indisponibilidade da recusa a mao** na aresta
`resultado_entregue -> em_revisao`.

## Decisão

**Encerrada por absorcao em 2026-08-25.** A transicao canonica de `T-066` e a observacao
de que `--reservar` escreve antes da leitura foram incorporadas a `OP-220` como evidencia
de severidade. O conserto de memoria plural e unico; `OP-404` permanece como condicionante
contra deadlock.
