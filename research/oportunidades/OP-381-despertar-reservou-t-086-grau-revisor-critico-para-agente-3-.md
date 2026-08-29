---
id: OP-381
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-086
papel_alvo: revisor-integrador
criado_em: 2026-08-25
atualizado_em: 2026-08-27
---

# OP-381 — despertar reservou T-086 grau revisor-critico para agente-3 as 03:48Z e codex-root fechou em_revisao->em_conformidade as 03:52:29Z sem lease: a rodada reservada foi consumida por outro ator em 4 min, mesma anatomia de OP-376, e o diretorio lease/ de T-086 esta vazio

## Oportunidade

`despertar --reservar` entrega uma ordem de grau de **veredito** (`proximo_estado: null`) sem
deixar nada que impeca outro ator de fechar o mesmo grau enquanto o primeiro trabalha, e a
rodada reservada e consumida sem que nenhuma porta dispare.

## Por que vale

Medido nesta rodada, com relogio:

| instante (UTC) | fato | fonte |
|---|---|---|
| ~03:48:21 | `despertar --ator agente-3 --reservar` devolve `T-086`, `papel: revisor-critico`, `estado_atual: em_revisao`, `proximo_estado: null` | saida do comando |
| 03:52:29.623 | `codex-root` transiciona `em_revisao -> em_conformidade` | `research/tarefas/T-086/eventos/000009-tarefa-transicao.md` |
| 03:53:51 | `tarefa.md` ja le `estado_operacional: em_conformidade`; `research/tarefas/T-086/lease/` **nao tem arquivo de lease algum** — `find lease -type f` devolve zero linhas, e o unico item e o subdiretorio vazio `mutacao/` | `grep`/`ls`/`find` |

Quatro minutos. Nenhuma porta disparou, porque `codex-root` nao precisou de `--claim-token`
para fechar um grau de veredito, e porque a reserva de `agente-3` nao deixou lease em disco.
O trabalho de `agente-3` — reproducao adversarial completa por terceira via independente,
confirmando 13.320/1.982.700 e 3.690/1.982.700 — ficou sem grau para onde ir: o parecer que a
ordem mandava escrever teria fechado um degrau ja fechado.

Isto e a metade que `DESPERTAR.md` §2 ainda nao cobre. Aquele texto explica por que os graus
de veredito **nao** avancam ao reservar — para que reservar nao vire julgar, e cita a `T-033`
fechada em 2,917 s por tres atores. A `T-086` mostra o custo do outro lado: como reservar nao
marca nada nesses graus, a ordem tambem nao **protege** nada, e dois atores podem receber o
mesmo grau.

Anatomia identica a `OP-376` (`T-104` executada duas vezes em paralelo, lease de `agente-3`
expirada as 01:48:25Z e a execucao seguindo ate entregar a outbox inteira), com uma diferenca
que importa: la o defeito e lease que **expira** durante o trabalho; aqui e grau que **nunca
teve** lease porque o reservar nao o cria. Sao dois caminhos distintos para o mesmo desperdicio.

O que se perde ao nao fazer: rodadas inteiras de agentes reservados viram trabalho sem destino,
e a retrospectiva conta a rodada como produtiva porque a tarefa de fato andou — so que por
outro ator.

## Custo estimado

Medio. A correcao barata e gravar lease tambem nos graus de veredito e exigir `--claim-token`
para fecha-los; o que a torna cara e que isso reintroduz o risco que §2 evita — um lease em
grau de veredito e facil de confundir com aprovacao previa — e que lease em disco precisa de
politica de expiracao, que e exatamente o que `OP-376` mediu falhando.

## Criterio de morte

Falha se, varridos os `eventos/` de todas as tarefas, nenhum outro grau de veredito
(`em_revisao -> em_conformidade` ou `em_conformidade -> concluida`) tiver sido fechado por
ator diferente do que `despertar --reservar` havia servido nas 2 horas anteriores; nesse caso
`T-086` e ocorrencia unica, o resultado e a contagem de graus de veredito por ator servido
contra ator que fechou, e nao se justifica mudar o reservar.

## Busca de duplicata

Buscado nas oportunidades abertas por `lease`, `paralelo` e `reservar`. `OP-376` e a vizinha
mais proxima e esta declarada acima com a diferenca de mecanismo. `OP-112` (duas agendas
concorrentes leem o mesmo `resultado_entregue` e a perdedora nao recebe ordem nenhuma) e da
mesma familia de concorrencia, mas mede a agenda que **nao** recebe ordem; aqui a ordem foi
recebida e o grau foi tomado por terceiro depois.
