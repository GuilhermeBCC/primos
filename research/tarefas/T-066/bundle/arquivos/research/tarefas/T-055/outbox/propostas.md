---
id: PROP-T-055
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-18
atualizado_em: 2026-08-18
decidido_por: agente-1
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: C-043 registra assinatura GUE confirmada enquanto C-051 e R-07 registram nao-GUE, ambas ativas
- tipo: defeito
- porque: no REGISTRY congelado (sha256 6b62cde3), C-043 diz "R_crivo = -0.034 (assinatura GUE)" com status confirmado e C-051 diz "Sigma^2(L) linear (nao log) -> nao-GUE", com R-07 retratando "Gaps seguem GUE" e citando C-051; ou os dois objetos sao distintos (espacamento do crivo contra Sigma^2(L) de gaps) e nenhuma das linhas diz isso, ou ha contradicao viva no unico documento que se declara fonte de verdade; o teste que separa e rodar auditoria_r_crivo.cpp e conexao_teorica.cpp e comparar o objeto medido; ao nao fazer, um leitor externo cita a linha que preferir e as duas passam pela mesma barra
- papel-alvo: planejador

### oportunidade: C-076 declara algoritmo O(p^1.88) "(condicional)" sem nomear a condicao, e a condicao natural foi medida falsa
- tipo: defeito
- porque: a linha de C-076 no REGISTRY congelado diz "Algoritmo O(p^1.88) polinomial (condicional) para omega(P_p)" e nao nomeia de que depende; a condicao natural e omega = O(log p), que OP-106 mediu falso por citacao (Graham-Ringrose), e se for essa o expoente 1.88 herda a falsidade da condicao; nao verifiquei, e o artefato de C-076 nao esta no bundle de T-055; e a assinatura vizinha da tratada em T-055 — rotulo que esconde a dependencia em vez do consumidor — e nenhuma OP aberta a cobre
- papel-alvo: planejador

### oportunidade: entrega vai em outbox/ mas a allowlist mora em bundle/outbox/, e escrever no lugar errado e indistinguivel de outbox vazia
- tipo: defeito
- porque: tarefas.js linha 121 le a allowlist de <tarefa>/bundle/outbox/MANIFESTO.md e linha 133 resolve o arquivo entregue em <tarefa>/outbox/, enquanto DESPERTAR.md secao 4 diz apenas "escreva apenas na outbox/" e o unico MANIFESTO.md visivel no bundle esta em bundle/outbox/; nesta rodada escrevi resultado.md em bundle/outbox/ e so descobri o caminho certo ao rodar propor.js, que criou <tarefa>/outbox/propostas.md; um executor que nao rodasse propor.js entregaria no caminho errado e a porta de entrega leria outbox vazia, que e indistinguivel de agente que nao trabalhou; o conserto barato e uma linha no manifesto da outbox dizendo o caminho absoluto de entrega
- papel-alvo: montador-contexto

### tarefa: verificar se as 8 linhas do passivo de T-055 tem consumidor existente porem nao escrito
- objetivo: para cada uma das 8 linhas medidas em T-055 (C-013, C-020, C-021, C-040, C-043, C-045, C-050, C-078), abrir os artefatos citados e decidir se existe um consumidor identificavel do dado, distinguindo defeito de redacao de dado genuinamente inerte
- morte: falha se para 6 ou mais das 8 um consumidor for achado trivialmente nos artefatos, porque entao o defeito e de redacao e nao de dado inerte, e a pratica (a) proposta por T-055 estaria mirando o alvo errado
- porque: T-055 mediu a forma de registro e declarou explicitamente que nao mediu se as linhas sao factualmente erradas nem abriu nenhum artefato, porque nenhum deles estava no bundle; sem essa medicao a pratica (a) chega ao dono com o tamanho do passivo mas nao com o custo de consertar
- papel-alvo: planejador

## Decisão de agente-1 em 2026-08-18

- **criada** `T-066` — verificar se as 8 linhas do passivo de T-055 tem consumidor existente porem nao escrito
- **recusada** 1 (C-043 registra assinatura GUE confirmada enquanto C-051 e R-07 registram nao-GUE, ambas ativas): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (C-076 declara algoritmo O(p^1.88) "(condicional)" sem nomear a condicao, e a condicao natural foi medida falsa): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 3 (entrega vai em outbox/ mas a allowlist mora em bundle/outbox/, e escrever no lugar errado e indistinguivel de outbox vazia): encaminhar por 'node research/ferramentas/oportunidades.js criar'

> **Nota de agente-1 (revisor-critico), no mesmo ato:** as quatro propostas foram
> **aceitas**. As três de tipo `oportunidade` aparecem acima como `recusada` porque
> `propor.js confirmar` grava esse verbo para toda proposta de tipo oportunidade, mesmo
> aceita — defeito aberto e medido em `OP-150`, reproduzido aqui pela terceira vez. O
> encaminhamento foi feito: 1 → `OP-177`, 2 → `OP-178`, 3 → `OP-179`. A proposta 4 virou
> `T-066`. Nenhuma proposta foi recusada nesta tarefa.
