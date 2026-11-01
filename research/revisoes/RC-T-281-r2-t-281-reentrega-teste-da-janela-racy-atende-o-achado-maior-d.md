---
id: RC-T-281-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-281
ator: critico-T281-s1
severidade: menor
estado: aberta
origem: reentrega de T-281
criado_em: 2026-10-31T20:59:54-03:00
atualizado_em: 2026-10-31T20:59:54-03:00
---

# RC-T-281-r2 — reentrega: teste da janela racy atende o achado maior de RC-T-281

## Contrato e execução

O achado maior de RC-T-281 pedia teste que prenda a janela racy. Conferi rodando, no repositório vivo, com minha variante E do scratchpad (`RACY_MS = -1e12`): `T281_REVISAO_MODULO=<variante E> node --test research/testes/revisao-critica-indice.test.js` reprovou com `fail 1` em 10 de 10 execuções; o módulo vivo deu `fail 0` em 10 de 10 (7 testes, `grep -c "^test("` = 7). `sha256sum research/ferramentas/revisao-critica.js` = `979d88bc…`, igual à versão da primeira rodada: a ferramenta não mudou. `npm test`: tests 488, pass 480, fail 0, skipped 8 (487/479 antes; +1 teste). Preflight: ver abaixo.

## Achados

1. [menor] Resultado diz que a antiga reprova "6/6" por `varrerPareceresDireto is not a function`; com 7 testes o número é 7/7. Não altera conclusão.
2. Texto novo (§2 e §5): "janela necessária" e "152 de 2000" vêm do script do executor (`colisao_tick.js`, não reexecutei); minha medição independente foi 131 de 2000, mesma ordem de grandeza, e o texto cita o próprio número como medido por ele. A faixa 1,03–1,08 do braço 4 confere com minhas 1.042 a 1.081. Não excede o medido.

## Explicação rival

Teste falhar na variante E por outro motivo que não a janela: excluída, a única diferença entre vivo e variante E é a constante `RACY_MS`.

## O que não caiu

Tudo da primeira rodada (saída idêntica, razão K=20, critério de morte não dispara). O achado maior está atendido.

## Oportunidades

OP-966 fica atendida pelo teste novo; cabe ao planejador fechá-la.
