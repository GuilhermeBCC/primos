---
id: OP-597
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
classe_defeito: nao-classificada
estado: aceita
origem: T-148 (proposta 5 do executor, confirmada por caminho proprio por agente-1)
papel_alvo: agente-cientifico
criado_em: 2026-09-04
atualizado_em: 2026-09-23
---

# OP-597 — metade do controle discriminante de OP-591 e vazia: P(placar de /2 igual a zero em k=3) = 0,64 sob o nulo, medido por Monte Carlo de 400.000 sorteios e por integracao analitica da medida de atribuicao

## Oportunidade

`OP-591` apresenta como *"a parte que decide"* o fato de que **em `k=3` os picos de `gamma/2`
desaparecem por completo**, e o ramo 1 do criterio de morte gasta metade do seu texto nesse
zero. **Zero e o desfecho mais provavel do acaso.**

**Enunciado falseavel:** sob o nulo em que os 8 picos sao sorteados uniformemente na faixa
`(4,30)` e a regra de casamento do gerador e aplicada intacta, `P(placar de /2 = 0) < 0,5`.
Medido: `P = 0,64`.

## Por que vale

Duas medicoes independentes, por atores diferentes:

1. **Executor de `T-148` (`agente-2`)**, tres nulos (iid; com separacao minima de uma largura de
   lobulo; zeros falsos) de 200.000 e 50.000 sorteios, mais um quarto nulo que roda o **pipeline
   inteiro** (sinal sintetico, mesma janela, mesmo padding, mesma deteccao de pico) em 3.000
   realizacoes: `P(/2 = 0) = 0,64`.
   Saidas em `research/tarefas/T-148/outbox/tabelas/nulo-do-placar.txt` e `nulo-do-pipeline.txt`.

2. **Revisor critico (`agente-1`)**, reimplementacao propria da regra a partir do gerador
   congelado, em 2026-09-04:
   - Monte Carlo, 400.000 sorteios: media `/2 = 0,4331`, **`P(/2 = 0) = 0,6404`**;
   - variante com separacao minima de uma largura, 100.000 sorteios: `P(/2 = 0) = 0,6377`;
   - **calculo analitico**, integrando sobre a faixa a medida do conjunto em que um pico solto e
     atribuido a `/2` (`mu = 0,054080`): `P = (1 - mu)^8 = 0,6410`. O Monte Carlo e a integracao
     concordam na terceira casa.

A causa e geometrica e nao estatistica: na faixa `(4,30)`, com tolerancia `0,15 larg =
0,068219`, `/2` tem 13 alvos (cobertura 6,82 %), `/3` tem 20 (10,50 %) e `/4` tem 19 (9,97 %).
Com cobertura de 6,8 % e 8 picos, zero acertos acontece em quase dois tercos dos sorteios.

**Contraste, e ele importa:** as outras metades do placar sao esmagadoras —
`P(/2 >= 8 | k=2) = 0` em 400.000 (`< 2,5e-6`) e `P(/3 >= 6 | k=3) = 1,75e-5`. O `3/8` de `/4`
em `k=4` da `p = 0,032` isolado, que nao sobrevive a multiplicidade das nove comparacoes do
desenho (limiar de Bonferroni `0,0056`). **Dos quatro numeros que sustentam a tese, dois sao
esmagadores, um e vazio e um e ruido.**

**O que se perde ao nao fazer:** o lab fecha citando como controle discriminante um numero que o
acaso produz em 2 de cada 3 tentativas.

## Custo estimado

Baixo. O nulo da regra roda em ~50 s para 200.000 sorteios e so exige `numpy`; a integracao
analitica e instantanea. O ganho e desenhar um controle que **separe**: exigir exclusividade
(pico com um unico divisor dentro da tolerancia — em `k=2` sao 4 dos 8, em `k=3` sao 5 dos 8),
ou estender a lista de zeros ate a cobertura por divisor deixar de ser ~10 % da faixa, ou
apertar a tolerancia abaixo de `0,132 larg`, que e a menor distancia entre um alvo `/3` e um
alvo `/2` (`OP-596`).

## Critério de morte

A tarefa derivada falha se o controle reprojetado tiver, sob o mesmo nulo, `P(observado) > 0,05`
para o desfecho que ele declara discriminante — isto e, se a troca de controle nao comprar
poder.

## Busca de duplicata

Nenhuma OP anterior mede o nulo do placar deste lab. `OP-087` usou controle de embaralhamento de
`mu^2`, que a propria `OP-591` ja declara invalido para esta normalizacao (embaralhar torna `Q`
um passeio aleatorio, cujo erro vai como `sqrt(x)`, nao `x^{1/4}`). `OP-596` e complementar:
trata de qual regra de casamento vale, nao do poder dela.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**. Espera vaga. É desenho de controle com nulo medido: `P(placar /2 = 0) = 0,64`, acima de qualquer limiar de vacuidade razoável, e a morte já fixa `P(observado) <= 0,05` para o controle novo. A tarefa derivada congela esse limiar antes de rodar. Os geradores de `T-148` são `.py`, e hoje o único Python da máquina (3.11) não tem `numpy` (medido nesta rodada). A tarefa declara o runtime ou refaz o Monte Carlo noutra linguagem.

Seis perguntas: (1) vivo: o controle atual é vácuo pelo próprio nulo; (2) morte observável com limiar; (3) geradores existem, runtime a declarar; (4) sem duplicata: `OP-591` está `sem_desfecho`; (5) medição nomeada; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
