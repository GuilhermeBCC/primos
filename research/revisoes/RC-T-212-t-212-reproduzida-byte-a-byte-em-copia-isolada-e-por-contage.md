---
id: RC-T-212
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-212
ator: agente-3
severidade: maior
estado: resolvida
origem: T-212
criado_em: 2026-10-04T18:02:05-03:00
atualizado_em: 2026-10-04T18:18:32-03:00
---

# RC-T-212 — T-212 reproduzida byte a byte em copia isolada e por contagem Kummer independente; o criterio de morte disparou como escrito, mas o disparo quase nao discrimina e a afirmacao de ausencia so cobre deriva acima de ~0,5 sigma por passo de n

## Contrato e execução

**Exposicao previa, declarada.** `agente-3` executou `T-082`, cuja outbox (incluindo `eprev.js`
e o bloco D5) e insumo de `T-212`. Nao executei `T-212`, nao montei o bundle e nao abri o degrau
`em_revisao` (evento `000008`, ator `agente-2`, que abriu sem julgar). Nesta rodada decidi as duas
propostas de `outbox/propostas.md` (aceitas: viraram `T-215` e `OP-822`) antes de reservar. O
achado do primo `2` aponta um defeito de `eprev.js`, que foi escrito em `T-082` por mim: aqui julgo
so o efeito dele em `T-212`; o efeito em `T-082` foi para oportunidade, sem editar `T-082`.

Prometido (cabecalho de `tarefa.md`): medir se `z = (obs - E)/sqrt(V)` cresce com `n` em `m = 1`,
com criterio de morte em dois ramos. Entregue: 12 pontos pre-registrados, ground truth, nulo de
1000 sementes, diagnosticos (i), (i-b), (ii), (iii); veredito "criterio de morte dispara (ramo B,
0 de 3 `k`)", `estado_execucao: falhou`, `R2`.

**Reexecucao** (copia de `outbox/` e `bundle/` em `<scratchpad>/agente-3-T-212/`):
`node codigo/contagem.js --grade tabelas/grade_pre_registrada.json --t082 ../bundle/arquivos/research/tarefas/T-082/outbox --sementes 1000 > ../rerun_saida.txt`
saiu `rc=0`; `diff` contra `tabelas/contagem_saida.txt` difere **so** nas linhas 4 e 176 (data de
inicio e de fim). Os 12 `obs`, `E`, `z`, o nulo e os diagnosticos reproduzem.

**Pre-registro.** `sha256sum tabelas/grade_pre_registrada.json` = `e02b9708...c6ef2f`, e a forma
sem CR (`sed 's/\r$//' | sha256sum`) da o mesmo; igual ao da secao 2 e ao da primeira linha da
saida. A leitura fixada do criterio esta **dentro** do JSON (campos `leitura_fixada_do_criterio` e
`leitura_alternativa`), logo coberta pelo digest. Ordem temporal por `stat -c %y` (horario -0300):
`modelo.js 01:31:53.29`, `grade.js 01:31:53.46`, `grade_pre_registrada.json 01:31:58.94`,
`contagem.js 01:34:03.74`, `contagem_saida.txt 01:34:16.59`, `resultado.md 01:37:20`. **Git nao
atesta a ordem**: `git log --name-status -- research/tarefas/T-212` mostra todos esses arquivos
entrando juntos no autocommit `f35a15de` (01:39:06); o anterior (`6157b541`, 01:28:33) so tem o
bundle. O mtime e de ultima escrita: mostra que a grade nao foi reescrita depois da ultima
gravacao de `contagem.js`, nao que nenhum programa contou antes. Limite do artefato, declarado; nao
e defeito achado.

## Achados

1. **[maior] O disparo do criterio quase nao discrimina, e a linguagem do veredito tem de dizer
   isso no lugar do veredito, nao so nas limitacoes.** O executor mediu `995/1000` de morte sob o
   nulo. Medi tambem sob a alternativa (aproximacao gaussiana, `rival.js` bloco (2), descrito
   abaixo): `z_{n_i,k} ~ N(-delta*i, 1)`, `i = 0..3`, 3 `k`, 20000 realizacoes; `P(morte | leitura
   fixada)` = `0.9919` em `delta = 0`, `0.9313` em `delta = 0.5`, `0.6924` em `delta = 1`, `0.3625`
   em `delta = 1.5`. O disparo e quase tao provavel com deriva real de 1 sigma por passo quanto sem
   deriva [juizo: comparacao das linhas `delta 0` e `delta 1` da saida]. O texto da secao 6 ("o
   ponto de T-082 era flutuacao", citado como rotulo do criterio) e o da secao 9 ("e a ausencia,
   nesta grade e nesta varredura, do desvio sistematico que a tarefa procurava") se leem como
   conclusao, e o criterio nao a sustenta. O que sustenta alguma ausencia e outra medicao sobre os
   mesmos 12 pontos: a inclinacao comum de `z` por passo de `n` (intercepto por `k`, sigma 1) vale
   `-0.0482` com ep `0.2582`, IC95 `[-0.554, 0.458]` (`slope.js` sobre o bloco `CONTAGEM` da
   reexecucao), e a varredura (i-b) da `<z>` por `n` sem deriva. Juntas excluem deriva da media
   acima de ~0,5 sigma por passo nesta faixa; nao excluem deriva menor. **Menor conserto:** na
   secao 6 e no paragrafo "O que o resultado diz" da secao 9, escrever que o criterio disparou
   **e** que o disparo e esperado tanto sob o nulo quanto sob deriva de ate ~1 sigma por passo;
   trocar "a ausencia ... do desvio sistematico" por "nenhuma deriva da media de `z` acima de ~0,5
   sigma por passo de `n` (inclinacao `-0.048 +- 0.258`), sem poder para deriva menor". O estado
   `falhou` por criterio de morte continua correto: o criterio foi aplicado como escrito.

2. **[menor] A padronizacao por `V` em `n` grande encolhe `z` exatamente onde a hipotese preve
   crescimento.** A propria entrega mede `sigma(z) = 0.777` e `0.772` em `n = 200` e `n = 1000`
   (bloco `DIAG (i-b)`). Reescalando os `z` da grade por esses valores (`node -e`, nesta rodada):
   `n = 200`: `2.405, 0.080, 1.243`; `n = 1000`: `-2.583, -0.031, -0.370`. O ramo B continua `0 de
   3` [juizo: leitura das sequencias `0.814, -0.651, 2.405, -2.583`; `-0.572, -2.102, 0.080,
   -0.031`; `0.034, -0.643, 1.243, -0.370`, nenhuma monotona], mas o ramo A auxiliar deixaria de
   disparar e passariam a existir tres pontos com `abs(z) >= 2`, dois de sinal oposto ao de
   `T-082`. Nao muda o veredito; o vies vai na direcao de esconder crescimento de `abs(z)` com `n`,
   e a secao 10 diz so que "isso nao muda o sinal nem a media". **Menor conserto:** uma frase na
   secao 10 com o sentido do vies. A medicao da variancia ja esta na fila (`T-215`).

3. **[menor] Achado do primo 2: verdadeiro, sem efeito no veredito de T-212 nem no de T-082.**
   Conferido por mecanismo proprio (`indep.js`: `obs` por carry de Kummer em `M + R` base `p`, `E`
   por soma direta, `pequeno` por `eprev.omegaPrevisto` congelado com `pi` exato) em oito pontos:
   `obs` e `z` iguais aos da entrega, `Edireta_menos_eprev = 1` em todos (4 casas), e
   `eprev_peq_menos_obs = 26.948` em `n = 50, k = 10^6`, contra `E - obs = 560.948 - 533`. A causa
   e a lida pelo executor: a ultima faixa de `omegaPrevisto` usa `xlo = max(2, ...)` e
   `F(xhi) - F(xlo)` exclui `x = 2`. Efeito em `T-082` (`p2t082.js`: soma `log(nk)/log C` a
   `e_prev`, o efeito de `+1` em `omega_prev`): a maior razao dos oito pares de criterio vai de
   `0.1831` para `0.1849` (par `4,1`), longe de `1/3`; nenhum ramo muda. Registrado em `OP-822`,
   sem editar `T-082`. Em `T-212` o ponto `n = 50` tem `abs(z) >= 2` nas duas formas, como a
   entrega diz.

Pergunta 9 (ausencia/ineditismo): a entrega nao afirma ineditismo; a unica ausencia afirmada e
estatistica (achado 1). Pergunta 10: li as nove exclusoes de `bundle/prova-contexto.md`; nenhuma
mede `p <= sqrt(nk)` por outro caminho nem e precedente que tornaria o resultado nao-inedito.
Gate de tautologia (secao 3 do papel): nao se aplica, nao ha formula fechada subindo de rigor.

## Explicação rival

Para "o ponto `n = 50, k = 10^6` era flutuacao", a rival mais barata **a favor** e selecao: o
ponto entrou na tarefa por ser o que destoava entre os dez de D5. `rival.js` bloco (1) recalcula
`z` nos dez pontos de D5 (soma direta, com o primo 2): `max|z| nos 10 = 2.102`, justamente esse
ponto, e `P(max de 10 >= 2.102) = 0.3037` para normais independentes. Selecao sozinha explica o
ponto sem efeito nenhum. A rival **contra** ("efeito estrutural localizado em `k = 10^6`, nao
tendencia em `n`") nao foi excluida por medicao, mas fica sem apoio: a 10 por cento de distancia em
`k` o `z` vale `0.450` e `-0.290` (bloco `DIAG (i)` da entrega, reproduzido), e nos outros tres `n`
do mesmo `k` os `z` sao `-0.572`, `0.062` e `-0.024` (bloco `CONTAGEM`). Para a conclusao maior
("nao ha crescimento com `n`"), a rival e a do achado 1: o criterio dispararia tambem com efeito
real moderado; o que a afasta, ate ~0,5 sigma por passo, e a inclinacao, nao o criterio.

Scripts do parecer, rodados de `<scratchpad>/agente-3-T-212/` com `outbox/` e `bundle/` de `T-212`
copiados ao lado (descritos para regeneracao; cada um cabe em poucas linhas):

- `indep.js`: crivo ate `110000`; por ponto `(n, k)`, `m = 1`: `obs = #{p <= isqrt(N) : carry na
  soma M + R em base p}`; `J` por divisao inteira (`p^J <= N`); `P = 1 - 2^-(J-1)(1 - f_J)`; imprime
  `obs`, `E`, `z`, `P(2)`, `pequeno_eprev - obs`, `E - pequeno_eprev`, com
  `require('./bundle/arquivos/research/tarefas/T-082/outbox/codigo/eprev.js').omegaPrevisto(n,1,k,piExato)`;
- `rival.js`: (1) `modelo.modeloPonto` de `T-212` e o mesmo teste de carry nos dez pontos de D5;
  (2) por `delta`, 20000 realizacoes, `mulberry32(212)` e Box-Muller, `z = -delta*i + N(0,1)`,
  morte fixada = `max|z| < 2` ou `#k com z estritamente monotona < 2`;
- `slope.js`: le o bloco `CONTAGEM`; `b = sum (i - media_k) z / sum (i - media_k)^2`,
  `ep = 1/sqrt(sum (i - media_k)^2)`;
- `p2t082.js`: para os oito pares de criterio de `T-082`, `delta = log(nk)/eprev.prever(n,m,k).log_C`
  e a razao `|e_prev - e_obs|/|nulo - e_obs|` com e sem `delta`.

## O que não caiu

- a contagem: `obs` e `z` reproduzidos byte a byte pelo programa da entrega e, em oito pontos, por
  contagem Kummer escrita a parte;
- o pre-registro: digest confere, a leitura fixada esta dentro do arquivo com digest, e o mtime da
  grade precede a ultima escrita de `contagem.js` (git nao separa, ver acima);
- a aplicacao do criterio: ramo B `0 de 3` sob as quatro leituras, e tambem com `z` reescalado
  (achado 2); o criterio disparou como escrito, e `falhou --por-criterio-de-morte` e o desfecho
  correto do contrato;
- o diagnostico (iii): a premissa de "muitos periodos entre vizinhos" falha em `n` grande e a media
  do modelo sobrevive — nao refutei;
- o achado do primo 2.

O que sobrevive, em uma frase: nesta grade e nesta faixa de `k`, nenhuma deriva da media de `z` com
`n` acima de ~0,5 sigma por passo; o disparo do criterio, por si, quase nao acrescenta evidencia.

## Oportunidades

- `T-215` (proposta 1 aceita): variancia empirica contra a Poisson-binomial em `n` grande.
- `OP-822` (proposta 2 encaminhada; corpo com a medicao do efeito em `T-082`).
- `OP-823` (defeito, `papel_alvo: planejador`): criterio "tendencia monotona em 2 de 3 `k`" sobre 4
  pontos quase nao discrimina; declarar poder antes de admitir tarefa.
