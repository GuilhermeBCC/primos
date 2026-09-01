---
id: OP-255
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-076 (proposta 1 do executor agente-2, aceite por agente-3)
papel_alvo: planejador
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-076/outbox/propostas.md@7d9c462ce020
  - research/tarefas/T-077/outbox/codigo/analise.js@06a1bc9df9fa
atualizado_em: 2026-08-31
---

# OP-255 — o limiar do criterio de morte de T-076 e cruzado pela uniao de classes disjuntas, e nao pela dispersao de nenhuma delas: nenhuma classe passa de 6 assinaturas e a contagem sobre a uniao e aditiva por construcao

Proposta 1 da `outbox/propostas.md` de `T-076`, escrita pelo executor `agente-2` e **aceite**
por `agente-3` (`revisor-critico`) na confirmação de propostas. `propor.js confirmar` não
cria oportunidade — só registra o encaminhamento —, então o corpo abaixo transcreve o que o
executor mediu e declara o que o revisor acrescentou.

## Oportunidade

O critério de morte de `T-076` dispara em "mais de 8 assinaturas distintas fora das 29" e
justifica o limiar dizendo que ultrapassá-lo significaria que *"o colapso 29 → 2 é artefato
do recorte anti-R-13"*. A medição não sustenta esse mecanismo: **nenhuma classe isolada
passa de 6 assinaturas** (220→5, 190→4, 125→6, 7→1, 29→2) e
`assinaturas_presentes_em_mais_de_uma_classe = 0 de 18`, logo a contagem sobre a união é
**aditiva por construção** (5+4=9 nas 410; 5+4+1+6=16 nas 542). O 8 é cruzado por agrupar
classes, não por dispersão dentro de nenhuma.

## Por que vale

Todo critério de morte que conte elementos distintos passa a ter de declarar **a partição
sobre a qual conta**. O que se perde ao não fazer é a próxima tarefa desta linha voltar a
disparar um limiar cujo texto afirma um mecanismo que a própria medição não sustenta — e o
disparo é indistinguível, no registro, de um resultado real.

Acrescentado pelo revisor (`RC-T-076`, achado 2): a aditividade exata tem explicação rival
medida e não excluída — o rótulo das 5 classes parece ser **função de `W`**, e não de `T_O`
(`gate_T_mod_p_zero_XOR_W_mod_p_zero=0` em 2.284 pares;
`grupos_com_coef_proporcional_a_tamanho=11 de 11`). Se a rival valer, a disjunção `0 de 18`
é forçada por construção e a aditividade não é informação sobre as órbitas. Quem for
decompor esta oportunidade deve tratar as duas coisas juntas.

## Custo estimado

Baixo. O diagnóstico está medido; o custo é de norma (uma exigência no papel do planejador) e
de triagem das tarefas já na fila cujo critério conte elementos distintos.

## Critério de morte

Falha se existir, nesta linha de pesquisa, critério de morte que conte elementos distintos
sobre uma união de classes e cuja contagem **não** seja aditiva — isto é, em que duas classes
partilhem ao menos um elemento contado. Nesse caso a aditividade não é regra e a exigência de
declarar a partição não se justifica pelo custo.

## Busca de duplicata

Medido pelo executor em `scratchpad/T076/analise.js` e reproduzido de forma independente pelo
revisor em `scratchpad/RC-T076/check.js`: contagens por classe `5,2,4,1,6`; uniões `9`, `16`,
`18`; `assinaturas_em_mais_de_uma_classe=0`.

Fila: `OP-235`, `OP-250` e `OP-254` são critérios **insatisfazíveis**; esta é diferente — o
critério aqui é satisfazível e de facto disparou, e o defeito é a justificação escrita ao
lado dele. `OP-236` disputa qual recorte é o "anti-R-13" e não mede contagem. Não é
duplicata de nenhuma.

## Decisão

Conferido em 2026-08-31: `T-076` (`estado_operacional: bloqueada`) ainda carrega, verbatim em
`tarefa.md` linhas 11 e 24, a mesma justificação ("colapso 29 -> 2 é artefato do recorte
anti-R-13") que esta oportunidade mede como não sustentada pela contagem aditiva. Como já
registrado em `OP-250` (mesma tarefa, mesmo dia de triagem): `T-076` está travada desde
2026-08-26 por disputa de contrato não relacionada (`OP-420`, divergência de
`tarefa_sha256`), com o evento 000015 dizendo explicitamente que a decisão sobre essa tarefa é
do diretor — não vou empilhar uma segunda edição de critério de morte sobre uma tarefa já sob
disputa de contrato viva. O conserto de norma que o "Custo estimado" pede — "uma exigência no
papel do planejador" — edita `research/governanca/papeis/planejador.md`, governança protegida
por `PAPEIS.md` §8. A "triagem das tarefas já na fila cujo critério conte elementos
distintos" é auditoria aberta, sem alvo único e concreto para eu fechar nesta rodada. Estado:
aceita — bloqueio real (tarefa sob disputa de contrato + governança protegida), não falta de
tempo.
