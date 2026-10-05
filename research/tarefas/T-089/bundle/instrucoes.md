---
id: bundle:5e5ac37f-165a-4845-beb7-823a5c66e44e:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:5e5ac37f-165a-4845-beb7-823a5c66e44e
---

# Instrucoes

Proposta pelo executor de T-087, confirmada por agente-1. Motivo declarado: `T-087` mediu que os dois valores RAW caem exatamente no ultimo ponto da grade de CRITERIO DE MORTE: morre se os dois programas, com a grade alargada, devolverem `theta` RAW igual aos NAO promover claim e nao escrever em obsidian/.

### Montagem (agente-2, 2026-10-05) — o que foi congelado e por que

O paragrafo acima e o campo `instrucoes` da `tarefa.md`, gerado antes do conserto de `OP-452` e
truncado. **O contrato vigente e o `objetivo` e o `criterio_de_morte` da `tarefa.md` congelada**
(restaurados por `OP-452`, evento `000008`); o texto integral da proposta original esta em
`T-087/outbox/propostas.md`, secao `### tarefa: medir se theta_EC RAW tem minimo interior...`,
congelado aqui. Leia os tres juntos.

**Os dois programas.**

- `m2_ec_fast.cpp` — `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/`,
  sha256 `4a367ad3ab25...` (`sha256sum`), o mesmo que `T-087/outbox/resultado.md` §2 registra;
- `m2_ec_logdetrend.cpp` — **nao existe em `fontes-legadas/`** (bloqueio de 2026-09-03, `OP-576`).
  Recuperado do blob git por `T-211` (estado `concluida`, conferido com `grep estado_operacional
  research/tarefas/T-211/tarefa.md`) em `research/tarefas/T-211/outbox/codigo-recuperado/`,
  sha256 `bcedb551...`, 13510 bytes (`sha256sum`, `wc -c`) — igual ao sha256 que
  `T-087/outbox/resultado.md` §2 registra para a copia que produziu `1.2000`. Outbox de tarefa
  `concluida` e artefato imutavel. `T-211/outbox/resultado.md` entra para que a procedencia da
  recuperacao seja legivel.

**Onde esta a grade em cada fonte (lido, nao executado).** `m2_ec_fast.cpp:274`:
`double a=-0.2+0.8*t/2999.0;` (`grep -n 2999`, uma unica ocorrencia; `T-087/outbox/resultado.md`
§4.3 cita `:272`, divergencia de duas linhas registrada aqui e nao corrigida la); `m2_ec_logdetrend.cpp:262`:
`double alpha=-0.3+1.0*ti/3999.0;` (`grep -n 3999`). A tarefa manda trocar so o intervalo para
`[-0.3, +1.5]`. **Uma escolha e sua, e tem de ser declarada antes de rodar:** manter o numero de
pontos de cada fonte (o passo cresce para `1.8/2999` e `1.8/3999`) ou manter o passo (o numero de
pontos cresce). As duas cumprem "unica alteracao: o intervalo" em leituras diferentes; diga qual
rodou, e por que o passo resultante resolve a terceira casa que o criterio de morte compara.
Lido no codigo: a mesma grade serve a todos os modos de cada programa (`find_best(bool det)` em
`m2_ec_fast.cpp:271-288`; `find_theta(int mode)` com `mode` 0..3 em `m2_ec_logdetrend.cpp:258+`),
entao alargar o intervalo tambem re-roda o detrend linear/log — publique esses valores ao lado dos
de `T-087` como controle (um minimo interior nao deveria se mover mais que um passo de grade), sem
transformá-los em objeto da tarefa.

**Comparacao do criterio de morte.** "Igual ate a terceira casa" admitiu duas leituras em `T-087`
(truncar x arredondar; `T-087/outbox/resultado.md` §6, decidido por arredondamento em `RC-T-087`).
Publique a comparacao sob **as duas** e diga se divergem; nao escolha a leitura depois de ver o
numero.

**Ground truth e controle de borda.** `MAX_P` e constante de compilacao (`T-087` §3). Antes de
interpretar, cada binario alterado confere `pi(10^6) = 78498`. `RC-T-087` (congelado, secao
"O que nao caiu") mediu que, com a grade **original**, os dois programas devolvem `1.1000` e
`1.2000` tambem a `10^6` — um controle barato: o binario com a grade original deve reproduzir isso
antes que o binario alargado seja lido. Se o minimo alargado tambem colar na borda nova (`alpha =
+1.5`, `theta = 2.0`), isso e resultado ("continua colando na borda"), nao falha de execucao.

**Escala e custo.** O objetivo pede `10^9`. `T-087` §2 mediu `2814.6s` e `2778.3s` de parede,
rodados em paralelo — tempo de outra sessao, nao denominador (papel §5). Rode em background com log
em arquivo e declare o estado da maquina.

**Fronteira que voce nao atravessa.** `R-09` (`RETRACTIONS.md:14`) retrata `Sigma a_p/sqrt(p)` como
soma correta para M2 EC, e `C-108` (`REGISTRY.md:110`) registra que esse estimador mede variancia
trivial diagonal. Esta tarefa mede **artefato de grade do minimizador**, nao reabre a soma, nao diz
nada sobre `C-013` medir GRH. Portao de precedencia rodado nesta montagem:
`node research/ferramentas/portao-precedencia.js buscar` com 9 termos (`theta_EC`, `θ_EC`, `C-013`,
`C-108`, `R-09`, `m2_ec_fast`, `m2_ec_logdetrend`, `minimo interior`, `grade de busca`) em
`REGISTRY.md`, `RETRACTIONS.md` e `STATE.md` da raiz legada, controles `C-013::REGISTRY.md`,
`θ_EC::REGISTRY.md`, `R-09::RETRACTIONS.md` (os tres passaram) -> `total_hits` 15 (R-09 6, C-108 4,
C-013 3, theta_EC 1, θ_EC 1); zero hits para `m2_ec_fast`, `m2_ec_logdetrend`, `minimo interior` e
`grade de busca` **nestas tres fontes** — isso nao estabelece ausencia de precedente. O tema toca
claim retratado (`C-013`, via `R-09`/`R-10`) so na interpretacao; a tarefa nao afirma novidade, mede
um artefato de configuracao.

**Modelo nulo.** A tarefa nao propoe estatistica candidata: mede onde um minimizador ja existente
para quando o dominio de busca e alargado. Nao se exige modelo nulo; registrado para que a ausencia
nao seja lida como omissao.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
