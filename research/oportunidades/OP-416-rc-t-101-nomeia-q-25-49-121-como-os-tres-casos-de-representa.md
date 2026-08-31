---
id: OP-416
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-101 (RC-T-101-r2, secao "O que não caiu")
papel_alvo: revisor-critico
medido_em:
  - research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js@d9ece5fe9ed8
criado_em: 2026-08-25
atualizado_em: 2026-08-31
---

# OP-416 — RC-T-101 nomeia q=25,49,121 como os tres casos de representacao multipla e a saida viva do gate mede q=25,169,289 com match=2, enquanto q=49 e q=121 tem uma unica representacao: parecer bloqueante com rotulo de corpo errado

## Oportunidade

Um parecer `bloqueante` circulou por tres rodadas com dois dos tres corpos que ele nomeia
trocados, e nenhuma porta do fluxo compara o que o parecer afirma com a saida do artefato
que ele revisou.

## Por que vale

`RC-T-101` (2026-08-24, severidade `bloqueante`) escreve que "os tres controles de
representacao multipla" sao `q=25`, `q=49` e `q=121`. Rodei
`node research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js --regression` contra o
artefato entregue e a saida por corpo lista as representacoes uma a uma:

| q | representacoes na saida | `match` para `c_3` |
|---:|---|---:|
| 25 | `(a=5,b=0)`, `(a=-3,b=4)` | 2 |
| 49 | `(a=-7,b=0)` | 1 |
| 121 | `(a=-11,b=0)` | 1 |
| 169 | `(a=13,b=0)`, `(a=5,b=12)` | 2 |
| 289 | `(a=17,b=0)`, `(a=-15,b=8)` | 2 |

Os corpos com mais de uma representacao sao `25`, `169` e `289`. `q=49` e `q=121` tem uma
so. O numero tres esta certo; dois dos tres rotulos estao errados. `RES-T-101` ja tinha
listado `25, 169, 289` desde a entrega de 2026-08-24, e `OP-350` tambem lista `25, 169,
289` — ou seja, o parecer diverge de dois documentos que ja estavam no repositorio, e a
divergencia so foi notada porque o executor de 2026-08-25 a declarou em vez de acomodar o
texto do parecer.

O que se perde ao nao fazer: um parecer `bloqueante` e o documento que pode parar uma
tarefa, e este atravessou tres rodadas (eventos 000009 a 000016 de `T-101`) sem que nada
conferisse os rotulos contra a saida do artefato revisado. Um agente que confiasse nos
rotulos iria procurar defeito em `q=49` e `q=121`, onde nao ha o que procurar.

## Custo estimado

Baixo para corrigir o texto de `RC-T-101` (dois rotulos), e esse conserto e de quem tem
autoridade sobre o parecer, nao deste registro. O custo real esta na parte generalizavel:
uma conferencia que compare os corpos citados por um parecer com os corpos que a saida do
artefato lista. Ordem de grandeza de uma tarefa pequena de ferramenta.

## Critério de morte

A tarefa derivada falha se (a) a correcao do texto de `RC-T-101` alterar algum veredito de
`T-101` — os achados 1 e 2 daquele parecer nao dependem de qual `q` tem duas representacoes,
entao nao deve alterar —, ou (b) a conferencia proposta acusar divergencia em pareceres onde
a saida do artefato e os rotulos coincidem, isto e, se ela produzir falso positivo em
`RES-T-101` ou em `OP-350`, que ja estao corretos.

## Busca de duplicata

`grep -ril "representacao multipla|matching.length|gate-tautologia"` em
`research/oportunidades` devolveu `OP-350`, `OP-415` e este registro. `OP-350` usa os
rotulos corretos e trata do ramo (d) do criterio de morte; `OP-415` trata da regra de
aceitacao `match > 0` do gate. Nenhuma delas registra a divergencia de rotulos do parecer.

## Decisão

**Encerrada em 2026-08-31, junto de `OP-415` e sem pesquisa nova.** O parecer original
`RC-T-101` passou a nomear `q=25,169,289` e ganhou uma nota posterior que preserva a
cronologia: os achados bloqueantes e seu estado resolvido nao mudaram.

A conferencia deixou de depender de prosa isolada. A regressao do gate fixa esses tres
corpos e exige os perfis `c3=2/2` e `c4=1/2`; o comando terminou com codigo `0`, e o teste
focado `OP-415/OP-416` passou. Assim, trocar novamente `169,289` por `49,121` quebra a
regressao que sustenta a correcao.
