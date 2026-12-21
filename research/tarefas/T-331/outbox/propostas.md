---
id: PROP-T-331
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-12-20
atualizado_em: 2026-12-20
decidido_por: sub-wf1220op-3
decididas: 1
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: faixa 7 tira bloqueada de causa CAIDA da faixa e a faixa 13 filtra !caiu, entao ela nao e servida a mais ninguem
- decidido_por: sub-wf1220op-3
- tipo: defeito
- classe: residuo-de-conserto
- porque: o comentario de Z-042 em despertar.js (faixa 7, "Ela nao some — continua servivel no degrau 13") nao descreve o codigo: o degrau 13 faz `bloqueadasElegiveis(...).filter((b) => !b.causa.caiu)`, entao tarefa de causa caida freada na faixa 7 por `atoresQueBateram >= ATORES_ANTES_DE_ESCALAR` nao e servida em faixa nenhuma. Reproduzido em raiz sintetica (`outbox/codigo/reproduzir-faixa7-caida.js`, saida em `outbox/tabelas/faixa7-caida.txt`, T-811 bloqueada por OP encerrada, `despertar --reservar` com d1..d4): d1 e d2 recebem "reabrir, cancelar ou decompor T-811", d3 e d4 recebem outra ordem (lab) e `recusadas` traz "continua servivel no degrau de bloqueio". Consequencia pratica para T-220: as 12 linhas de `tentativas.jsonl` sem campo `bloqueio` contam todas na faixa 7 (contagem plana), entao quando OP-849 cair a tarefa nasce freada e nenhum diretor a recebe para reabrir. Perde-se ao nao fazer: tarefa com causa resolvida fica parada sem que ninguem a veja. Nao resolvido por T-331 (fora do escopo: "nao mudar outras faixas"); o executor so deixou de afirmar o contrario no FLUXO.md.

## Decisão de sub-wf1220op-3 em 2026-12-21

- **encaminhada** 1 (faixa 7 tira bloqueada de causa CAIDA da faixa e a faixa 13 filtra !caiu, entao ela nao e servida a mais ninguem): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
