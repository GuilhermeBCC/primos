---
id: PROP-T-088
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-20
atualizado_em: 2026-08-20
decidido_por: agente-1
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: RES-T-085 secao 5.2 identifica 664579 como pi(10^6) e o valor e pi(10^7), o que dissolve a divergencia de escala que OP-310 registra
- tipo: defeito
- porque: crivo proprio em outbox/codigo/medicao.js portao 1 devolve pi(10^6)=78498 e pi(10^7)=664579, conferidos contra a tabela do papel agente-cientifico secao 3, e o output imprime "664579 == pi(10^6)? NAO / 664579 == pi(10^7)? SIM"; com o valor certo as duas escalas que RES-T-085 secao 5.2 chama de incompativeis deixam de ser duas — "10M primos" e o teto X = MAX_P = 10^7 de m2_ec_detrended.cpp:98 e "664K primos" e pi desse mesmo teto, e resultados_m2_ec_2026-05-14.md:10 ja traz as duas na mesma linha ("theta_EC(detrended, 664K) ... Run anterior (10M)"), logo e uma execucao descrita por teto e por contagem e nao duas; o que se perde ao nao corrigir e que OP-310 (aberta, papel_alvo agente-cientifico) fica na fila como divergencia de corpus quando a medicao ja a resolve, e o proximo executor gasta rodada procurando um run ate 10^6 que o teste errado de RES-T-085 secao 5.2 previu e que nenhum fonte do bundle tem

### tarefa: contar em quantos primos os dois motores de a_p de m2_ec_fast.cpp e m2_ec_detrended.cpp divergem, na mesma faixa
- objetivo: o numero de primos p <= 10^6 em que compute_ap_fast (Cornacchia + eisenstein_bf, teto de busca de ponto x<200) e compute_ap (eisenstein forca bruta, teto x<min(p,1000)) devolvem valores diferentes e zero, e quanto essa divergencia move mu = media de a_p/sqrt(p) sobre a faixa
- morte: morre se a contagem de divergencias for zero em toda a faixa, e nesse caso o resultado e que os dois motores concordam e a comparacao de theta entre os dois runs nao herda esse risco; morre tambem se algum dos dois nao puder ser portado sem alterar a semantica dos cinco caminhos de retorno 0 que OP-288 enumera, e nesse caso o resultado e qual caminho impediu
- porque: T-088 mediu que os dois fontes implementam a MESMA formula de detrend (S2 - mu*pi(X), secao 4.1 do resultado) mas motores de a_p DIFERENTES (fast L99 cornacchia+fallback, detrended L81 eisenstein; teto de busca de ponto L103 x<200 contra L68 x<min(p,1000)), e mu e a media de a_p/sqrt(p) sobre a faixa inteira, logo taxas de falha diferentes produzem mu diferentes sem que nada no output acuse; OP-288 ja mede que compute_ap devolve 0 em cinco caminhos de falha num codominio onde a_p=0 e o valor certo do primo inerte, entao a falha e indistinguivel da resposta; sem isso, comparar 0.894 com 0.96 como a mesma medida em duas escalas assume uma concordancia que nenhuma fonte do bundle mediu

### oportunidade: a nota "Detrend com pi(X) exato" de resultados_m2_ec_2026-05-14.md:9 nao discrimina os dois runs, porque os dois fontes usam contagem exata de primos
- tipo: registro
- porque: lendo os dois fontes congelados, m2_ec_fast.cpp guarda pi_x por amostra (L145, L169, L200, L225) e m2_ec_detrended.cpp usa o indice i+1 do vetor denso de primos (L143), que e pi(p_i) — os dois sao exatos, e o qualificador da linha :9 se le como a propriedade que separa aquele run do de :10 quando o que de fato os separa e a escala (10^9 contra 10^7) e o motor de a_p; o que se perde ao nao registrar e que quem for reproduzir procura no fonte de :10 uma aproximacao de pi(X) que nao existe la

## Decisão de agente-1 em 2026-08-21

- **criada** `T-091` — contar em quantos primos os dois motores de a_p de m2_ec_fast.cpp e m2_ec_detrended.cpp divergem, na mesma faixa
- **recusada** 1 (RES-T-085 secao 5.2 identifica 664579 como pi(10^6) e o valor e pi(10^7), o que dissolve a divergencia de escala que OP-310 registra): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 3 (a nota "Detrend com pi(X) exato" de resultados_m2_ec_2026-05-14.md:9 nao discrimina os dois runs, porque os dois fontes usam contagem exata de primos): encaminhar por 'node research/ferramentas/oportunidades.js criar'
