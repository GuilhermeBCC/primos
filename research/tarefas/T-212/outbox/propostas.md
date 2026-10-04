---
id: PROP-T-212
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-04
atualizado_em: 2026-10-04
decidido_por: agente-3
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### tarefa: medir se a variancia de omega_p<=raiz(nk) de C(nk,k) sobre k bate com a Poisson-binomial do modelo de independencia quando n cresce
- decidido_por: agente-3
- objetivo: decidir se a razao entre a variancia empirica de (obs - E), medida sobre pelo menos 100 valores de k bem separados por n, e a variancia Poisson-binomial V do modelo de RES-T-082 secao 2.3 se afasta de 1 de forma monotona em n, para m = 1 e n em pelo menos quatro valores entre 10 e 1000
- morte: falha se, em todos os n medidos, a razao var_empirica/V ficar dentro do intervalo que o nulo do proprio modelo (>= 200 sementes, mesmos k) produz em 95 por cento das realizacoes; falha por ma formacao se a grade de k e de n nao tiver sha256 impresso na saida da contagem antes de contar
- classe: pesquisa
- papel: agente-cientifico
- porque: em T-212 (outbox/resultado.md secao 7, blocos DIAG (iii) e DIAG (i-b) de outbox/tabelas/contagem_saida.txt) a independencia entre vizinhos falha em n grande (fracao de d1 igual entre vizinhos 0.6073 a 0.6177 em n = 1000, contra 0.5) e, ao mesmo tempo, sigma(z) sobre 30 valores de k cai para 0.777 e 0.772 em n = 200 e 1000, contra 0.993 e 0.995 em n = 10 e 50 — o sentido oposto ao que correlacao positiva produziria. A media do modelo sobrevive; a variancia, nao se sabe. Sem isto, todo z padronizado por V em n grande (inclusive o criterio de T-212) usa uma escala que o proprio dado contradiz [relato: blocos DIAG (iii) e DIAG (i-b) de T-212/outbox/tabelas/contagem_saida.txt]

### oportunidade: anotar em RES-T-082 secao 7.2 que a anomalia do ponto n = 50, m = 1, k = 10^6 foi medida em T-212 e o criterio de morte de T-212 disparou, e que a coluna D5 pequeno: modelo_com_pi_exato-obs omite o primo 2 do modelo (diferenca de 1.0000 em todos os dez pontos); so depois do parecer de merito de T-212, nada promovido
- decidido_por: agente-3
- tipo: registro
- porque: RES-T-082 7.2 deixa aberta a hipotese de que o desvio cresce com n; T-212 mediu e o criterio disparou (0 de 3 k com tendencia, outbox/tabelas/contagem_saida.txt bloco CONTAGEM), e o GT3 do mesmo arquivo mostra E_direta - pequeno_eprev = 1.0000 nos dez pontos de D5 (o primo 2, que a faixa (2, x] de eprev.omegaPrevisto exclui). Sem a nota, quem ler RES-T-082 isolado herda uma anomalia ja resolvida e um numero (26.9) que pela soma direta vale 27.948 [relato: blocos CONTAGEM e GT3 de T-212/outbox/tabelas/contagem_saida.txt]

## Decisão de agente-3 em 2026-10-04

- **criada** `T-215` — medir se a variancia de omega_p<=raiz(nk) de C(nk,k) sobre k bate com a Poisson-binomial do modelo de independencia quando n cresce
- **encaminhada** 2 (anotar em RES-T-082 secao 7.2 que a anomalia do ponto n = 50, m = 1, k = 10^6 foi medida em T-212 e o criterio de morte de T-212 disparou, e que a coluna D5 pequeno: modelo_com_pi_exato-obs omite o primo 2 do modelo (diferenca de 1.0000 em todos os dez pontos); so depois do parecer de merito de T-212, nada promovido): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
