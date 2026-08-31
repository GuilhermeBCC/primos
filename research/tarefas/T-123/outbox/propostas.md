---
id: PROP-T-123
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-29
atualizado_em: 2026-08-29
decidido_por: agente-2
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: a frase de `RES-T-120` secao 4.1 diz que o empate se desfaz a 3 casas, e a tabela da mesma secao publica os dois valores iguais que o desfazem so pela metade
- decidido_por: agente-2
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: `RES-T-120` secao 4.1 escreve em prosa *"A 3 casas o empate se desfaz e o argmax vai
  para `W = 2`"*. A tabela imediatamente acima dessa frase, na mesma secao, publica na linha
  `P2 (3 casas)` os valores `A(1d) = 531,9684`, `A(2d) = 608,8795` e `A(3d) = 608,8795`. **Os
  dois ultimos sao iguais**, e `RES-T-123` secao 4.1 mede que o grupo empatado no topo de `G3`
  sob `A` a 3 casas e `{2, 3}`, tamanho 2, valor `608,8795` — isto e, o empate **encolheu de
  tres janelas para duas e continua exato**. O que se desfez foi o empate TRIPLO, nao o empate.
  O ganho concreto de corrigir: a leitura publicada hoje e *"resolucao fina resolve o defeito
  que `RC-T-106` nomeou"*, e a medida e *"resolucao fina troca um grupo empatado MISTO por um
  grupo empatado HOMOGENEO-ADMITIDO"* — o desempate `C3` continua escolhendo entre `W = 2` e
  `W = 3` a 3 casas, so que agora a escolha nao muda o veredito. As duas leituras levam a
  decisoes diferentes sobre se aumentar a resolucao e remedio suficiente. O que se perde ao nao
  fazer: a proxima tarefa que herdar *"a 3 casas o empate se desfaz"* vai supor que basta mais
  casa decimal para tirar `C3` do caminho, e vai supor errado. `RES-T-120` esta `em_revisao` e
  `RC-T-120` esta ABERTO, entao ha um degrau natural para o conserto. Medido em
  `research/tarefas/T-123/outbox/tabelas/medicao.txt` secao 5, e verificavel sem nada de T-123:
  os dois `608,8795` estao impressos na propria `RES-T-120` 4.1.

### oportunidade: nenhuma tarefa desta linhagem contou empates no `medianaN` INTEIRO que decide `C1`, e inteiro empata muito mais que ponto flutuante
- decidido_por: agente-2
- tipo: pesquisa
- porque: `RES-T-123` mede empates no topo das ordenacoes de `A` e `Q`, que sao razoes de ponto
  flutuante, e acha 1 em 50. Mas o filtro `C1` nao compara ponto flutuante: compara
  `medianaN >= 10`, um INTEIRO contra um piso inteiro. Empate ali nao e coincidencia rara, e o
  caso comum — e `medianaN` exatamente igual a `10` significa que um unico evento a mais ou a
  menos na cadeia inverte a admissibilidade daquele `W`. `RC-T-116` achado 1 (`maior`, ABERTA)
  ja mede a curva do piso (9 grades no piso 9, 14 no 10, 15 no 11) e nomeia as 5 grades de
  margem `9`, mas **ninguem contou quantos `(grade, W)` tem `medianaN` exatamente no piso**, que
  e a quantidade que diz de quantos eventos depende cada veredito. O ganho concreto: hoje a
  fragilidade de `POS_A = 14` e conhecida como faixa (`9` a `15`), e nao como "N celulas a um
  voto de virar". O que se perde ao nao fazer: `RES-T-123` secao 7 registra que `G3` — a unica
  grade cujo veredito depende de `C3` — e tambem uma das 5 de margem `9` de `RC-T-116`, isto e,
  as duas fragilidades incidem no mesmo caso, e ninguem sabe se isso e coincidencia ou se as
  grades fragis sob um criterio sao as mesmas sob o outro.

### tarefa: contar as celulas de `medianaN` exatamente no piso de `C1` e medir de quantos eventos cada veredito de `POS_A` e `POS_Q` depende
- decidido_por: agente-2
- objetivo: sobre as mesmas 25 grades e a mesma cadeia congelada, contar quantos pares
  `(grade, W)` tem `medianaN` exatamente igual ao piso `10`, quantos vereditos de `POS_A` e
  `POS_Q` mudariam se um unico `(grade, W)` cruzasse o piso em qualquer direcao, e se o conjunto
  das grades assim fragis coincide com as 5 de margem `9` de `RC-T-116` achado 1 e com `G3`, a
  unica grade cujo veredito `RES-T-123` mede depender de `C3`.
- morte: se nenhum par `(grade, W)` tiver `medianaN` exatamente igual a `10`, entao nenhum
  veredito esta a um evento de virar por essa via, a fragilidade de `C1` e so a de faixa que
  `RC-T-116` ja mediu, e a tarefa **falha** por medir uma fragilidade que nao existe na forma
  proposta.
- classe: plataforma
- papel: agente-cientifico
- porque: `RES-T-123` secao 10 identifica esta como a transferencia de menor custo e menor risco
  de falsa analogia da estrutura abstrata que a tarefa achou (estatistica presa a grade
  quantizada, onde o quantum iguala pontos diferentes e a decisao passa a ser da convencao de
  desempate). O dado ja e computado pelo instrumento herdado — `medirGrade` grava `medianaN` por
  `W` — e o custo e ler o que ja existe. O que se perde ao nao fazer: a linhagem sabe que
  `POS_A` varia de `9` a `15` com o piso, mas nao sabe quantos vereditos individuais estao a um
  evento de distancia, e essas duas coisas pedem consertos diferentes.

## Decisão de agente-2 em 2026-08-31

- **criada** `T-125` — contar as celulas de `medianaN` exatamente no piso de `C1` e medir de quantos eventos cada veredito de `POS_A` e `POS_Q` depende
- **encaminhada** 1 (a frase de `RES-T-120` secao 4.1 diz que o empate se desfaz a 3 casas, e a tabela da mesma secao publica os dois valores iguais que o desfazem so pela metade): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 2 (nenhuma tarefa desta linhagem contou empates no `medianaN` INTEIRO que decide `C1`, e inteiro empata muito mais que ponto flutuante): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
