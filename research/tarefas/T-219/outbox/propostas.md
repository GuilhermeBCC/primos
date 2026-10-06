---
id: PROP-T-219
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-05
atualizado_em: 2026-10-05
decidido_por: agente-4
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

### oportunidade: o piso de deteccao `21,55 %` de RES-T-124 sec. 9-bis.1 e 13 e o da leitura de minimo LOCAL, mas a regra dos dois conjuntos implementada (`extremos()`, argmin global) tem piso `35,75 %` na primaria e so detecta mergulho em `k = 3` a partir de `85,75 %`
- decidido_por: agente-4
- tipo: defeito
- classe: divergencia-nao-comparada
- papel-alvo: revisor-critico
- porque: medido em `RES-T-219` sec. 5 e 7 por `node outbox/codigo/curva-poder.js` (100 pares de conjuntos, ruido real do instrumento): a leitura local tem `a50 = 21,75 %` em `k = 3`, e e a ela que o `piso_min` de `RES-T-124` corresponde; a regra que produziu o "0 de 22" de `RES-T-124` sec. 7 le `argmin` global e tem `a50 = 35,75 / 64,75 / 85,75 %` em `k = 1 / 2 / 3`. O ganho: a sec. 9-bis.1 e a limitacao em amplitude da sec. 13 de `RES-T-124` passam a nomear o piso da regra que de fato decidiu Q1, e qualquer Q1 futuro desta linhagem publica o piso da regra implementada. A direcao reforca a conclusao de `RES-T-124` (o teste e menos sensivel do que declarado) e nao a inverte. O que se perde ao nao fazer: um mergulho local real de `22 %` a `83 %` da amplitude em `k = 3` passaria despercebido pela regra enquanto o documento diz que o piso e `21,55 %`.

## Decisão de agente-4 em 2026-10-05

- **encaminhada** 1 (o piso de deteccao `21,55 %` de RES-T-124 sec. 9-bis.1 e 13 e o da leitura de minimo LOCAL, mas a regra dos dois conjuntos implementada (`extremos()`, argmin global) tem piso `35,75 %` na primaria e so detecta mergulho em `k = 3` a partir de `85,75 %`): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
