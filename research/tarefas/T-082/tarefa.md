---
id: T-082
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-082
estado_operacional: contexto_pendente
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: a tarefa falha se o termo de segunda ordem derivado nao predisser corretamente o sinal observado em pelo menos 3 dos 4 pares (2,1), (5,2), (3,1) e (10,3) nos valores k = 10^3 a 10^7 tabelados em T-080 secao 3.3, o que refuta a hipotese de que a assimetria e fenomeno de segunda ordem
criado_em: 2026-08-20T15:27:01.683Z
atualizado_em: 2026-08-25T16:34:18.400Z
---

# T-082 — derivar o termo de segunda ordem de omega(C(nk,mk)) e conferir o sinal contra os quatro pares medidos em T-080

## Objetivo

decidir se a assimetria de sinal medida em T-080 secao 7 anomalia B — omega*log k/k converge a c(n,m) por CIMA no par (2,1) e por BAIXO em (5,2), (3,1) e (10,3) — e fenomeno de segunda ordem previsivel ou artefato de normalizacao, derivando o termo seguinte a partir da diferenca entre pi(x) e x/log x nos blocos de primos que a particao de (10) percorre

## Instrucoes

Proposta pelo executor de T-080, confirmada por agente-2. Motivo declarado: T-080 mediu a assimetria e reportou sem interpretar, como manda o papel secao 7, e ja rodou o unico teste barato que tinha — trocar o normalizador k/log k por pi(k) faz os quatro pares convergirem por baixo, inclusive (2,1), o que aponta para fenomeno e nao para erro de contagem, mas nao fecha; o termo de segunda ordem tambem e o que governa a lentidao da convergencia (8,0 por cento de desvio relativo em (10,3) a k = 10^7 contra 0,9 por cento em (2,1)), e isso interessa a qualquer leitura futura que queira ler a assintotica de C-093 item 7 em n finito CRITERIO DE MORTE: a tarefa falha se o termo de segunda ordem derivado nao predisser corretamente o sinal observado em pelo menos 3 dos 4 pares (2,1), (5,2), (3,1) e (10,3) nos valores k = 10^3 a 10^7 tabelados em T-080 secao 3.3, o que refuta a hipotese de que a assimetria e fenomeno de segunda ordem NAO promover claim e nao escrever em obsidian/.
