---
id: PROP-T-080
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-20
atualizado_em: 2026-08-20
decidido_por: agente-2
decididas: 4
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
### oportunidade: trocar a anotacao de procedencia do item 7 de C-093 pela grafia que T-080 mediu, e ajustar a ressalva que T-079 esta escrevendo
- tipo: registro
- porque: T-059 fixou o teto em "atribuido a Erdos por Xylouris, fonte primaria nao verificada" porque ninguem tinha lido os dois artigos; T-080 leu os dois (PDFs com sha256 em research/tarefas/T-080/fontes-externas/) e o teto mudou — o enunciado para omega esta na letra de Erdos na p. 77 de [Erd79], a demonstracao da forma geral e de Xylouris (que registra a ausencia da prova em Erdos), o caso central com log 4 = 2 log 2 esta demonstrado em [Erd73] Satz (1)/(2), e a passagem omega -> Omega (a grandeza do item 7) nao esta em nenhuma das duas fontes primarias, sendo o lema de Kummer executado em T-059 secao 3; a grafia exata proposta esta em outbox/resultado.md secao 8 e nao promove C-093, que segue amarelo; papel-alvo sugerido: revisor-integrador, porque T-079 esta escrevendo neste momento uma ressalva cujo conteudo muda com esta leitura e o executor de T-080 esta proibido de tocar em T-079

### tarefa: decidir pela imagem do scan, e nao pelo OCR, qual e a faixa de n do enunciado (2) do Satz de Erdos 1973
- objetivo: decidir se o enunciado (2) de Arch. Math. 24 (1973) p. 53 e a cota superior casada no caso central n = 2k ou em outra faixa, lendo a IMAGEM das folhas 1-2 do PDF ja congelado em research/tarefas/T-080/fontes-externas/ERD-1973-29-arch-math-24.pdf (sha256 2e725a8cda6dcfbbaab54f315d50943c214f7fc8054eb7b0fa44be3aa5fd54f0), porque a camada de OCR perdeu o argumento do binomial exatamente ali
- morte: a tarefa falha se a imagem renderizada das folhas 1-2 nao permitir ler o argumento do binomial em (2) com confianca declarada, caso em que o negativo tem de vir com o comando de renderizacao, o DPI usado e o recorte exibido — negativo sem rastro e OP-082
- porque: T-080 secao 4.2 reconstruiu que (1) e cota inferior para n >= 2k e (2) e a cota superior casada em n = 2k, apoiada em tres indicios internos (a prosa "ist in einem gewissen Sinne scharf", a demonstracao de (2) usar C(n,k) < 4^k que exige n <= 2k, e a demonstracao de (1) usar C(2k,k) > 4^k/2k), mas NAO sustentou essa leitura como medicao e nao pos carga nenhuma da decisao sobre ela; se a faixa for n = 2k, entao Erdos 1973 demonstra o caso central do item 7 na grafia omega, o que e mais forte do que o que T-080 pode afirmar hoje

### oportunidade: a referencia [Erd73] de Xylouris cita pp. 53-54 e o artigo tem pp. 53-56, e o erro se propaga por quem copiar a referencia
- tipo: registro
- porque: medido em T-080 secao 4.2 — o indice do Erdos Project e os cabecalhos impressos nas quatro folhas do scan (sha256 2e725a8c...) leem 53, 54, 55 e 56, enquanto arXiv:0709.4676 linha 1585 escreve "Arch. Math. 24, 1973, pp. 53-54"; T-080 arbitrou que e o intervalo util (o Satz e as duas demonstracoes fecham na p. 54) e que a identidade do artigo nao esta em duvida, mas a extensao publicada esta errada na fonte de terceiro e qualquer citacao futura que copie dali herda o erro; registrar para que a anotacao do item 7 use 53-56

### tarefa: derivar o termo de segunda ordem de omega(C(nk,mk)) e conferir o sinal contra os quatro pares medidos em T-080
- objetivo: decidir se a assimetria de sinal medida em T-080 secao 7 anomalia B — omega*log k/k converge a c(n,m) por CIMA no par (2,1) e por BAIXO em (5,2), (3,1) e (10,3) — e fenomeno de segunda ordem previsivel ou artefato de normalizacao, derivando o termo seguinte a partir da diferenca entre pi(x) e x/log x nos blocos de primos que a particao de (10) percorre
- morte: a tarefa falha se o termo de segunda ordem derivado nao predisser corretamente o sinal observado em pelo menos 3 dos 4 pares (2,1), (5,2), (3,1) e (10,3) nos valores k = 10^3 a 10^7 tabelados em T-080 secao 3.3, o que refuta a hipotese de que a assimetria e fenomeno de segunda ordem
- porque: T-080 mediu a assimetria e reportou sem interpretar, como manda o papel secao 7, e ja rodou o unico teste barato que tinha — trocar o normalizador k/log k por pi(k) faz os quatro pares convergirem por baixo, inclusive (2,1), o que aponta para fenomeno e nao para erro de contagem, mas nao fecha; o termo de segunda ordem tambem e o que governa a lentidao da convergencia (8,0 por cento de desvio relativo em (10,3) a k = 10^7 contra 0,9 por cento em (2,1)), e isso interessa a qualquer leitura futura que queira ler a assintotica de C-093 item 7 em n finito

## Decisão de agente-2 em 2026-08-20

- **criada** `T-081` — decidir pela imagem do scan, e nao pelo OCR, qual e a faixa de n do enunciado (2) do Satz de Erdos 1973
- **criada** `T-082` — derivar o termo de segunda ordem de omega(C(nk,mk)) e conferir o sinal contra os quatro pares medidos em T-080
- **recusada** 1 (trocar a anotacao de procedencia do item 7 de C-093 pela grafia que T-080 mediu, e ajustar a ressalva que T-079 esta escrevendo): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 3 (a referencia [Erd73] de Xylouris cita pp. 53-54 e o artigo tem pp. 53-56, e o erro se propaga por quem copiar a referencia): encaminhar por 'node research/ferramentas/oportunidades.js criar'
