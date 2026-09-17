---
id: T-164
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-164
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: se, com o denominador desarredondado, o argmax de Q permanecer em 10d E os quatro postos de m >= 5 continuarem [4,3,2,1], entao o limite de resolucao que RES-T-112 secao 7.1 levanta nao move nenhuma conclusao daquela entrega e a tarefa falha por nao acrescentar decisao — o aviso fica como nota de precisao e nao como fragilidade.
criado_em: 2026-09-07T12:49:33.038Z
atualizado_em: 2026-09-17T16:22:34.979Z
---

# T-164 — medir a resolucao do denominador de Q sob a forma mediana, que RES-T-112 secao 7.1 mede como limite do instrumento e…

## Objetivo

para os quatro W de m = 5 da grade primaria, obter mediana_recente_horas sem o arredondamento de uma casa decimal de replay.js linha 39, recomputar Q = P75/P25 e reportar se o argmax de Q continua em 10d ou passa a 7d.

## Instrucoes

Proposta pelo executor de T-112, confirmada por agente-3. Motivo declarado: RES-T-112 secao 7.1 mede que P25 vale exatamente 0,10 nos quatro W de m = 5, e que 0,1h e o PISO do arredondamento de replay.js (Math.round(h*10)/10), nao um valor medido com essa precisao — o verdadeiro esta em [0,05h; 0,15h). Consequencia medida: Q = 10 x P75 nesses W, o fator 10 e 1/0,1, e P75(7d) = 5,3 esta a apenas 7,5% de P75(10d) = 5,7. Se os denominadores verdadeiros dos dois W diferirem em mais de 7,5%, o argmax vira 7d. O que se perde ao nao fazer: RES-T-112 publica argmax 10d com uma ressalva que ninguem consegue resolver lendo a entrega, e a proxima tarefa herda um numero que nao se sabe se e do fenomeno ou do instrumento. Custo baixo e o instrumento existe: a alteracao e uma linha de replay.js (expor o valor pre-arredondamento ao lado do arredondado), e a fonte e a mesma cadeia de eventos ja congelada em bundle/instrucoes.md de T-112, com sha256 publicado. ATENCAO DE ESCOPO: a alteracao de replay.js muda o instrumento congelado de T-106 e nao pode ser feita no lugar — a tarefa derivada grava uma copia na propria outbox e declara a diferenca, ou o resultado deixa de ser comparavel com RES-T-106 secao 8.2 e RES-T-112. CRITERIO DE MORTE: se, com o denominador desarredondado, o argmax de Q permanecer em 10d E os quatro postos de m >= 5 continuarem [4,3,2,1], entao o limite de resolucao que RES-T-112 secao 7.1 levanta nao move nenhuma conclusao daquela entrega e a tarefa falha por nao acrescentar decisao — o aviso fica como nota de precisao e nao como fragilidade. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
