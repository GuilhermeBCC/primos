---
id: OP-635
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
classe_defeito: divergencia-nao-comparada
estado: recusada
origem: T-108
papel_alvo: agente-cientifico
criado_em: 2026-09-06
atualizado_em: 2026-09-23
---

# OP-635 — razao de custo 2,22 entre duas execucoes do mesmo programa determinístico nao e explicada por contencao: cpu/parede medido 0,894 (teto 1,000 em single-thread) e os 2.736,5 s de CPU ja sao 1,98x a parede inteira de T-083, logo o relogio duplo de OP-440 nao detecta a causa dominante

## Oportunidade

A razao de custo 2,22 entre duas execucoes do mesmo programa deterministico **nao** e explicada por contencao de CPU, e o relogio duplo que `OP-440` mandou publicar e exatamente o que mostra isso: `cpu/parede = 0,894` num programa single-thread (teto 1,000) atribui so 10,6% da parede a disputa.

## Por que vale

**Medido na rodada de `T-108`**, com o relogio duplo que `OP-440` exige.

`RES-T-083` secao 9 mediu **1.379,5 s** na passada principal (66 mutantes, 9.913.500
comparacoes, Python 3.14.7). A rodada de `T-108` correu a mesma passada, mesmo catalogo, mesma
faixa, mesmo Python, com um `diff` de 9 linhas removidas — nenhuma delas dentro do laco — e
mediu **3.058,6 s** (`outbox/tabelas/saida-enumeracao-p3p5.txt`, linha 606). **Razao 2,22.**

**O que torna isto um achado e nao uma repeticao de `OP-440`:** `OP-440` atribuiu a variacao de
parede entre sessoes a maquina disputada, e mandou publicar `segundos_cpu / segundos_parede`
justamente para tornar a contencao visivel. Publicado, o numero **refuta a explicacao neste
caso**:

- o programa e single-thread, logo `cpu/parede` tem teto `1,000`, e o medido foi **`0,894`**
  (linhas 615-617): so **10,6%** da parede foi perdida com o processo fora da CPU;
- os **2.736,5 segundos de CPU** que o processo consumiu ja sao **1,98x** a parede **inteira**
  de `T-083`.

A maquina disputada responde por ~11% de uma diferenca de 122%; o resto e o processo queimando
quase o dobro de CPU para trabalho bit-identico, e isso contencao nao explica.

**Segunda medicao, dentro da mesma rodada:** os marcos por faixa de `n` mostram o segmento
`n = 1401..1600` a **2,456 us por par** e o seguinte, `n = 1601..1800`, a **0,896 us por par**
— **2,7x** entre dois segmentos consecutivos do mesmo laco, no mesmo processo.

**O ganho concreto:** tres agendas autonomas rodam nesta maquina e varias tarefas publicam tempo
absoluto que vira base de custo para outras. Se a variacao real for de **CPU-segundos**
(frequencia efetiva: escalonamento termico ou plano de energia) e nao de escalonamento do SO,
entao `cpu/parede` — o numero que `OP-440` instituiu — **nao detecta** a causa dominante, e todo
custo publicado nesta maquina carrega um fator ~2 desconhecido.

**O que se perde ao nao fazer:** `OP-440` continua sendo citada como se explicasse a variacao de
tempo entre sessoes, quando esta medicao mostra que, para este caso, ela explica um nono dela.
Uma tarefa futura que dimensione escopo por tempo publicado erra por um **fator**, nao por uma
porcentagem — que e exatamente o que `OP-440` foi aberta para impedir.

## Custo estimado

Baixo. O teste que separa as duas hipoteses e instrumentacao, nao ciencia nova: medir
`cpu/parede` **por segmento** em vez de so no total, e registrar a frequencia efetiva do
processador ao lado. Escalonamento termico move CPU-segundos sem mover `cpu/parede`; contencao
do SO faz o contrario. Nao exige reexecutar a enumeracao inteira — qualquer laco longo serve.

## Critério de morte

A medicao por segmento devolve `cpu/parede` aproximadamente constante **e** CPU-segundos por par
aproximadamente constante ao longo da passada, isto e, a variacao de 2,7x entre segmentos
vizinhos nao reaparece. Nesse caso a razao 2,22 e entre-sessoes e nao intra-passada, e
`OP-440` continua sendo a explicacao suficiente.

## Busca de duplicata

Buscada `OP-440`, que e a oportunidade sobre custo de parede nesta maquina e a razao pela qual o
relogio duplo passou a ser publicado. Esta oportunidade **nao a duplica: estreita-a**, e a
estreita usando o instrumento que ela mesma instituiu. Nao ha duplicata.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: perguntas 3 e 6 fracas, e a pergunta não decide nada vivo.** A razão 2,22 é entre duas execuções de tarefas terminais (`T-083` concluida, `T-108` falhou), e explicar a origem dela é pesquisa sobre o relógio da máquina, não sobre o objeto de estudo. Nenhum critério de tarefa viva depende disso. A precaução operacional (máquina quiescente, relógio duplo) já está na norma do planejador (`OP-440`, `planejador.md` §5). A medição fica registrada aqui para quem voltar a comparar paredes entre sessões.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
