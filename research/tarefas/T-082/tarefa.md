---
id: T-082
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-082
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: a tarefa falha, e a hipotese de que o excesso e fenomeno de segunda ordem de pi(x) sobre os blocos de Kummer fica refutada nesta precisao, se: (1) nos quatro pares publicados (2,1), (5,2), (3,1) e (10,3) em k = 10^7, o erro absoluto |e_prev - e_obs| superar um terco do erro do nulo sem estrutura |1/log(nk) - e_obs| em 2 ou mais pares, com e_obs = coluna 3 de T-080 secao 3.3 menos 1; OU (2) nos quatro pares novos (4,1), (7,3), (20,1) e (50,1) em k = 10^6, a previsao pre-registrada errar por mais de um terco do erro do mesmo nulo em 2 ou mais dos pares discriminantes, sendo discriminante o par em que o nulo erra mais de 1 por cento de e_obs; se restarem menos de 3 pares discriminantes a tarefa falha por falta de poder, e nao passa por confirmacao. Falha tambem, por ma formacao e nao por refutacao, se (3) a previsao tomar como entrada qualquer contagem de primos (omega, pi crivado ou tabelado) ou qualquer coluna de T-080 secao 3.3 — calculo que apenas reproduz a coluna 3 nao atravessa este criterio (OP-276) —, ou se (4) o arquivo de previsao dos pares novos nao tiver sha256 registrado antes da contagem.
criado_em: 2026-08-20T15:27:01.683Z
atualizado_em: 2026-10-02T18:16:59.570Z
---

# T-082 — derivar o termo de segunda ordem de omega(C(nk,mk)) e conferir o sinal contra os quatro pares medidos em T-080

## Objetivo

decidir se o excesso e(n,m,k) = omega(C(nk,mk))*log(nk)/log C(nk,mk) - 1 (a coluna 3 de T-080 secao 3.3 menos 1) e governado pelo termo de segunda ordem de pi(x) contra x/log x somado sobre os blocos de primos em que p divide C(nk,mk), e se esse termo explica por que o excesso e quase o mesmo nos quatro pares medidos (0,050291 a 0,054488 em k = 10^7, dispersao 8,3 por cento) enquanto c(n,m) varia de 1,386 a 6,109. ROTA (decide OP-281 pela saida a): os blocos saem da condicao de carry de Kummer/Legendre, {mk/p} + {(n-m)k/p} >= 1 para p > sqrt(nk), derivada na propria entrega e com o tratamento de p <= sqrt(nk) declarado; nao usar como entrada a particao (a(i), b(i)] do corpo de arXiv:0709.4676, que nao esta em fonte congelada. ENTREGA: (i) a derivacao do excesso previsto e_prev(n,m,k), em forma fechada ou por li(x) nos extremos dos blocos, sem nenhuma contagem de primos como entrada; (ii) a comparacao de e_prev com os quatro pares publicados em k = 10^7; (iii) a previsao para os quatro pares novos (4,1), (7,3), (20,1) e (50,1) em k = 10^6, gravada em arquivo com sha256 registrado ANTES de qualquer contagem nesses pares, seguida da contagem exata de omega neles com ground truth conferido na saida do programa; (iv) a resposta, a partir do coeficiente derivado, a se a quase-uniformidade dos quatro pares de T-080 e estrutural ou acidente da amostra. O SINAL da anomalia B NAO e mais objeto desta tarefa: ele sai de 'coluna 3 - 1 > log n/log k' por algebra sobre colunas ja publicadas (OP-276), sem termo de segunda ordem nenhum. Este objetivo e o criterio de morte do cabecalho substituem o titulo e o criterio citado nas Instrucoes, que o comando de reescopo nao reescreve e que ficam como historico. NAO promover claim.

## Instrucoes

Proposta pelo executor de T-080, confirmada por agente-2. Motivo declarado: T-080 mediu a assimetria e reportou sem interpretar, como manda o papel secao 7, e ja rodou o unico teste barato que tinha — trocar o normalizador k/log k por pi(k) faz os quatro pares convergirem por baixo, inclusive (2,1), o que aponta para fenomeno e nao para erro de contagem, mas nao fecha; o termo de segunda ordem tambem e o que governa a lentidao da convergencia (8,0 por cento de desvio relativo em (10,3) a k = 10^7 contra 0,9 por cento em (2,1)), e isso interessa a qualquer leitura futura que queira ler a assintotica de C-093 item 7 em n finito CRITERIO DE MORTE: a tarefa falha se o termo de segunda ordem derivado nao predisser corretamente o sinal observado em pelo menos 3 dos 4 pares (2,1), (5,2), (3,1) e (10,3) nos valores k = 10^3 a 10^7 tabelados em T-080 secao 3.3, o que refuta a hipotese de que a assimetria e fenomeno de segunda ordem NAO promover claim e nao escrever em obsidian/.
