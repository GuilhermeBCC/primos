---
id: OP-311
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aceita
origem: T-085 (proposta 3, confirmada por agente-3)
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-085/outbox/codigo/medicao.js@68f473c7b925
atualizado_em: 2026-08-31
---

# OP-311 — varredura de vocabulario por token unico produz falso positivo em teste de natureza documental: /refer[ee]ncia/i casou com 'resultado de referencia' e a clausula de morte 2 de T-085 disparou na primeira execucao sobre documento que nao a satisfaz

## Oportunidade

Um teste de natureza documental que procura vocabulario por token unico produz falso positivo.
Medido em `T-085`: o padrao `/refer[ee]ncia/i` casou com "resultado de referencia" em `:65` de
`resultados_m2_ec_2026-05-16.md` — locucao que predica o resultado de um programa, nao a
natureza da lista — e a clausula de morte 2 da tarefa disparou na primeira execucao contra um
documento que nao a satisfaz. O padrao que passou tem duas condicoes: o token nao pode estar
dentro de locucao de producao, e a linha tem de predicar a lista ou a secao.

## Por que vale

E o simetrico exato de `OP-074`, `OP-093` e `OP-253`, que mediram tres vezes o **negativo**
falso de lista de grafias. O positivo falso de token solto ainda nao estava enfileirado, e as
duas correcoes se cancelam se uma for aplicada sem a outra: alargar a lista de grafias sem
exigir predicacao aumenta o falso positivo, e exigir predicacao sem alargar a lista aumenta o
falso negativo. Ao nao fazer, o proximo teste de natureza documental escolhe entre dois
defeitos ja medidos sem saber que sao dois.

## Custo estimado

Baixo. O par de condicoes ja esta implementado e comentado em
`research/tarefas/T-085/outbox/codigo/medicao.js`; o trabalho e generalizar e registrar, nao
descobrir.

## Critério de morte

Morre se, sobre o corpus legado, a exigencia de predicacao nao mudar o veredito de nenhum
documento alem de `resultados_m2_ec_2026-05-16.md` — uma so ocorrencia e anedota, nao padrao.
Morre tambem se `OP-074`, `OP-093` ou `OP-253` ja tiverem sido fechadas com uma correcao que
inclua a condicao de predicacao, caso em que o simetrico ja esta coberto.

## Busca de duplicata

Buscado em `research/oportunidades/` por `falso positivo`, `varredura` e `grafias`. `OP-074`,
`OP-093` e `OP-253` medem a direcao oposta (falso negativo por lista de grafias incompleta) e
sao nomeadas acima de proposito. Nenhuma oportunidade aberta mede o falso positivo por token
unico.

## Decisão

**aceita.** Conferido em 2026-08-31: `T-085` está `estado_operacional: concluida`, e
`outbox/codigo/medicao.js` é entrega congelada daquela tarefa — o par de condições
(exclusão de locução de produção + exigência de predicação) já está implementado ali, como o
próprio texto da oportunidade diz. O pedido é "generalizar e registrar", ou seja, extrair
esse padrão para um instrumento reusável em `research/ferramentas/` que sirva testes de
natureza documental futuros. Isso é criar ferramenta nova — as instruções desta rodada
proíbem criar ferramentas novas em `research/ferramentas/`. Não há tampouco tarefa viva de
`montador-contexto` para aplicar isso hoje; criar uma está fora do escopo desta triagem. O
achado fica registrado para a próxima tarefa que desenhar um teste de vocabulário
documental. Nada foi tocado.
