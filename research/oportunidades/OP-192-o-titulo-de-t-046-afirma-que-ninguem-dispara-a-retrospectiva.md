---
id: OP-192
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: RC-T-046, explicacao rival do parecer de agente-1
papel_alvo: planejador
criado_em: 2026-08-19
medido_em:
  - research/tarefas/T-046/bundle/instrucoes.md@40f19ef236a1
atualizado_em: 2026-08-31
---

# OP-192 — o titulo de T-046 afirma que ninguem dispara a retrospectiva, e o escopo que o bundle autorizou medir so alcanca o sistema congelado: nenhuma entrega sob esse bundle podia estabelecer o titulo

## Oportunidade

O titulo de T-046 afirma "ninguem dispara a retrospectiva", e o escopo que
`bundle/instrucoes.md` autorizou medir alcanca apenas o sistema congelado — nenhuma entrega
sob aquele bundle podia estabelecer o titulo.

## Por que vale

Levantado como explicacao rival em RC-T-046 e nao excluido. A rival mais barata que produz
as mesmas observacoes e "a retrospectiva e despachada normalmente, so que por fora de
`despertar.js`", e as seis projecoes congeladas em datas consecutivas sao evidencia a favor
dela. RES-T-046 secao 8 fecha com o enunciado correto e mais fraco ("nada dentro do sistema
medido a dispara por gatilho: quem a dispara esta fora do que este bundle congela"), de
modo que a entrega esta certa e o titulo e que afirma demais. Ao nao fazer: um leitor futuro
que so veja o titulo lera a tarefa como tendo estabelecido a ausencia universal, que e
exatamente a conclusao alem da amostra que a entrega recusou fazer.

## Custo estimado

Pequeno para o caso (reescrever o titulo de T-046 para o enunciado que o bundle sustenta);
medio se virar regra de derivacao, porque a checagem e titulo-contra-escopo-do-bundle no
ato da montagem.

## Critério de morte

Comparar o titulo de uma tarefa com o enunciado mais forte que o bundle dela permite
estabelecer: se o titulo afirmar sobre universo maior que o bundle alcanca e nada acusar,
o conserto falhou.

## Busca de duplicata

Buscado por `titulo`, `escopo` e `bundle` na fila. Relacionada a OP-190 (criterio herdado
da origem) por vir da mesma derivacao OP-054 para T-046, mas distinta: aquela e sobre a
polaridade do criterio, esta e sobre o alcance do enunciado.

## Decisão

**Encerrada em 2026-08-31.** Defeito nao existe mais: o titulo de T-067... errata, T-046 foi reescrito pelo dono em 2026-08-24 e o titulo atual e 'aplicar na outbox as duas edicoes de uma linha do Menor conserto de RC-T-046', sem qualquer afirmacao sobre 'ninguem dispara a retrospectiva'. Verificado em research/tarefas/T-046/tarefa.md linha 16.
