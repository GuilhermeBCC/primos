---
id: RC-T-331
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-331
ator: sub-wf1220op-3
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-12-21T11:43:08-03:00
atualizado_em: 2026-12-21T11:43:08-03:00
---

# RC-T-331 — Freio da faixa 13: sem achado bloqueante; limites declarados

## Contrato e execução

Prometido: a faixa 13 (bloqueada de causa viva) deixa de servir a mesma tarefa a mais de 2 diretores ineditos sem fato novo, com condicao de retorno, teste em raiz sintetica e FLUXO.md. Medido por mim: `node --test research/testes/operacao.test.js` -> `tests 206, pass 206, fail 0`. Li o diff (`outbox/tabelas/diff-despertar.txt`) e conferi que `assinaturaDaCausa` (usada pelo freio) e `assinaturaDaOrdem` (gravada na visita) leem os mesmos quatro campos de `servirBloqueada` (despertar.js linhas ~909-930: oportunidade, estado_da_oportunidade, causas_anteriores_vivas, pareceres_bloqueantes). O teste T-331 (a) reproduz 3 atores ineditos e passa. Lacuna: o resultado.md cita `tests 654` de `npm test` completo, que nao reproduzi; reproduzi so operacao.test.js.

## Achados

1. (menor) O freio so enxerga visitas com `--reservar` (resultado.md §5 declara). Diretor que le a ordem sem reservar nao conta, entao o freio arma mais devagar; nao esconde causa caida. Conserto: nada nesta tarefa; fica como limite declarado.
2. (menor) A assinatura nao inclui conteudo da OP (so estado): OP que muda de texto sem mudar de estado nao e fato novo. Declarado em §5; aceitavel como criterio, pois o retorno por estado cobre a transicao que importa.
3. (menor) O controle Z-056 foi ajustado (terceiro ator agora servido por fato novo, OP-9702 aberta -> aceita). A forca do controle se mantem: a contagem de 2 atores e o aviso ATENCAO seguem sob teste (206/206).
4. (menor) FLUXO.md e nivel 2 e exige o rito de tres rotulos (FLUXO.md §14); o executor declara que nao o cumpriu. E de conformidade, do integrador, nao de merito.

## Explicação rival

O freio esconde bloqueada cuja causa caiu? Nao: a faixa 13 so atua sobre `!b.causa.caiu` (despertar.js, filtro anterior ao `find`), e a queda da causa muda o `estado` da OP, logo muda a assinatura e leva a tarefa a faixa 7 (causa caida). O freio nao toca esse caminho. Rival "o teste passa por tautologia": a mutacao `freioDaBloqueadaViva -> return null` derruba os dois testes novos segundo o executor; nao repeti a mutacao.

## O que não caiu

Reproducao da corrida (3+ atores ineditos, causa viva): freio arma no 3o ator, T-997 abaixo volta a ser servida, fato novo devolve a tarefa e rearma. Linha legada sem `bloqueio` nao conta (custo: T-220 arma so depois de 2 atores novos, declarado). Suite de operacao 206/206.

## Oportunidades

A proposta de defeito do executor (faixa 7 de causa caida nao servida no degrau 13, `outbox/propostas.md`) e pertinente e pede confirmacao via propor.js; nao a confirmo aqui por nao a ter reproduzido.
