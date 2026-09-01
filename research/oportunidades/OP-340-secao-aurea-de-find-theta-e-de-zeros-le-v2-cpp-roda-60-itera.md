---
id: OP-340
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-093
papel_alvo: agente-cientifico
criado_em: 2026-08-21
medido_em:
  - research/tarefas/T-093/bundle/arquivos/legacy/brain/pesquisas/primos_curva_eliptica/R3_ZEROS_LE_12528a1.md@fe29a7802258
  - research/tarefas/T-093/bundle/instrucoes.md@0cad7a50c606
atualizado_em: 2026-08-31
---

# OP-340 — secao aurea de find_theta e de zeros_LE_v2.cpp roda 60 iteracoes fixas sem criterio de parada e contrai ate 1.110e-16, ~25 iteracoes alem do que double resolve, produzindo largura de bracket sem significado

## Oportunidade

O refinamento que `T-093` acrescentou a `find_theta` roda `60` iteracoes fixas de secao aurea
sem nenhum teste de parada, e contrai o bracket ate `1.110e-16` — cerca de 25 iteracoes alem
do que a aritmetica `double` resolve. `zeros_LE_v2.cpp:176-190`, de onde a forma foi copiada,
tem o mesmo defeito.

## Por que vale

Texto do executor de `T-093`, preservado verbatim (`outbox/propostas.md`, proposta 2):

> e a causa mecanica da oportunidade anterior, e vale registrar separada porque o conserto e
> no codigo e nao no texto. O refinamento que esta tarefa acrescentou a `find_theta`
> (`codigo/find_theta_refinado.patch`) copia a forma de `zeros_LE_v2.cpp:176-190`: 60
> iteracoes fixas, sem teste de parada. Aritmetica: partindo de um bracket de dois passos
> (`5.0e-4`), a contracao por `0.618` chega a `1e-10` em 32 iteracoes e ao epsilon do `double`
> por volta da 60a. Medido: as quatro corridas de 10⁹ pararam com bracket `1.110e-16` e `60`
> iteracoes, isto e, **as ultimas ~25 iteracoes nao carregaram informacao** e apenas gastaram
> avaliacoes de `CV`. O custo desperdicado e desprezivel (`T-093:resultado` §13 item 3 mediu o
> refinamento inteiro em no maximo `0.1s`), entao o ganho nao e tempo: e que um refinador que
> para quando o bracket atinge a resolucao numerica **reporta** essa resolucao em vez de
> esconde-la atras de um numero sem significado. O que se perde ao nao fazer e que cada uso
> futuro deste padrao — e ele agora existe em dois lugares do acervo — reproduz a mesma barra
> de erro falsa. Note que `zeros_LE_v2.cpp` herda o mesmo defeito e publica *"precisao
> 10^-13"* em `R3_ZEROS_LE_12528a1.md:37`; nao medi aquele caso e nao afirmo nada sobre ele.

**Conferencia do revisor.** Li o laco em `outbox/codigo/find_theta_refinado.patch`
(`for(;iter<60;iter++){ ... }`, sem `break`) e confirmo que nao ha condicao de parada. A
aritmetica confere: `5.0e-4 * 0.618^60 = 1.4e-16`, e o valor observado `1.110223e-16` e
exatamente `2^-53`, isto e, o piso de ULP em `alpha ~ 0.3934` — o bracket parou de contrair
porque nao ha mais numero de maquina entre `lo` e `hi`, e nao porque a funcao pediu. O ressalva
do executor sobre `R3_ZEROS_LE_12528a1.md:37` esta corretamente marcada como nao medida, e o
revisor tambem nao a mediu.

## Custo estimado

Uma condicao de parada no laco (`if (hi-lo <= tol_rel*|lo| + tol_abs) break;`) e a devolucao
do bracket real, nos dois arquivos. Sem recompilar nada de 10⁹: o efeito e sobre o numero
reportado, nao sobre o `theta`, que ja converge muito antes da 32a iteracao.

## Critério de morte

Morre se, com criterio de parada em `1e-10`, o `alpha` refinado das quatro variantes de
`T-093` a 10⁹ diferir do valor de 60 iteracoes por mais de `2e-9` (a resolucao medida em
`T-093:resultado` §9) — porque entao as ~25 iteracoes extras carregavam informacao e
corta-las muda o resultado, e nao apenas o numero reportado.

## Busca de duplicata

`grep -lie "secao aurea|golden|bracket|60 iteracoes|epsilon do double|barra de erro"` sobre
`research/oportunidades/*.md`: so `OP-288`, outro objeto. Separada de `OP-339` de proposito:
`OP-339` conserta uma frase de `bundle/instrucoes.md`, esta conserta duas linhas de `.cpp`.

## Decisão

Aceita em 2026-08-31, bloqueada por razão real. Conferi de novo o laço em
`find_theta_refinado.patch` (`for(;iter<60;iter++){ ... }`, sem `break`) e a aritmética
(`5.0e-4 * 0.618^60 ≈ 1.4e-16`, condizente com o `1.110223e-16 = 2^-53` observado) — o achado
está correto e o defeito segue de pé nos dois lugares.

O conserto exige editar duas fontes, e as duas estão hoje fora de alcance:

- `research/tarefas/T-093/outbox/codigo/find_theta_refinado.patch` — `T-093` está
  `concluida`, e `research/governanca/papeis/agente-cientifico.md` §0.3 é explícito: "se a
  tarefa produtora está `concluida` ou `cancelada`, o artefato é imutável". Diferente de
  `T-052` (`OP-334`), que ainda tinha rodadas abertas quando o conserto de rótulo foi aplicado,
  `T-093` não tem rodada viva para receber esta edição;
- `zeros_LE_v2.cpp` — busquei em todo o repositório e a única cópia que existe é a congelada
  dentro de `research/tarefas/T-093/bundle/arquivos/legacy/labs/curvas_elipticas_schoof/codigo/`
  (e cópias equivalentes em outros bundles). Não há cópia em `fontes-legadas/labs/curvas_elipticas_schoof/`
  (o diretório existe, mas sem subpasta `codigo/`) nem em nenhum outro lugar editável de
  `research/`. `m2_ec_logdetrend.cpp`, o arquivo que o patch modifica, tem a mesma situação:
  seis cópias, todas dentro de `bundle/arquivos/` de tarefas diferentes, nenhuma fora de bundle.

Não há hoje nenhuma superfície editável que carregue este código. O achado é real e o conserto
está corretamente nomeado (condição de parada `if (hi-lo <= tol_rel*|lo| + tol_abs) break;`),
mas nenhum arquivo que este papel pode escrever contém o laço a corrigir.
