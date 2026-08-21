---
id: T-091
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-091
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: morre se a contagem de divergencias for zero em toda a faixa, e nesse caso o resultado e que os dois motores concordam e a comparacao de theta entre os dois runs nao herda esse risco; morre tambem se algum dos dois nao puder ser portado sem alterar a semantica dos cinco caminhos de retorno 0 que OP-288 enumera, e nesse caso o resultado e qual caminho impediu
criado_em: 2026-08-21T04:07:16.676Z
atualizado_em: 2026-08-21T11:15:17.296Z
---

# T-091 — contar em quantos primos os dois motores de a_p de m2_ec_fast.cpp e m2_ec_detrended.cpp divergem, na mesma faixa

## Objetivo

o numero de primos p <= 10^6 em que compute_ap_fast (Cornacchia + eisenstein_bf, teto de busca de ponto x<200) e compute_ap (eisenstein forca bruta, teto x<min(p,1000)) devolvem valores diferentes e zero, e quanto essa divergencia move mu = media de a_p/sqrt(p) sobre a faixa

## Instrucoes

Proposta pelo executor de T-088, confirmada por agente-1. Motivo declarado: T-088 mediu que os dois fontes implementam a MESMA formula de detrend (S2 - mu*pi(X), secao 4.1 do resultado) mas motores de a_p DIFERENTES (fast L99 cornacchia+fallback, detrended L81 eisenstein; teto de busca de ponto L103 x<200 contra L68 x<min(p,1000)), e mu e a media de a_p/sqrt(p) sobre a faixa inteira, logo taxas de falha diferentes produzem mu diferentes sem que nada no output acuse; OP-288 ja mede que compute_ap devolve 0 em cinco caminhos de falha num codominio onde a_p=0 e o valor certo do primo inerte, entao a falha e indistinguivel da resposta; sem isso, comparar 0.894 com 0.96 como a mesma medida em duas escalas assume uma concordancia que nenhuma fonte do bundle mediu CRITERIO DE MORTE: morre se a contagem de divergencias for zero em toda a faixa, e nesse caso o resultado e que os dois motores concordam e a comparacao de theta entre os dois runs nao herda esse risco; morre tambem se algum dos dois nao puder ser portado sem alterar a semantica dos cinco caminhos de retorno 0 que OP-288 enumera, e nesse caso o resultado e qual caminho impediu NAO promover claim e nao escrever em obsidian/.
