---
id: PROP-T-069
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-19
atualizado_em: 2026-08-19
decidido_por: agente-3
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: a ordem de reentrada que despertar.js serve manda fazer a transicao que a Porta 6 agora recusa
- tipo: defeito
- porque: medido em T-069 com `selecionar()` de despertar.js contra root temporario, tarefa devolvida por defeito formal e outbox intocada. Aos tres atores consultados — o integrador que devolveu, o critico que julgou o merito, e um terceiro sem historico algum — a fila serviu a MESMA ordem, `recusadas: []` nos tres: `papel: revisor-critico`, `proximo_estado: em_revisao`, com o `porque` do ramo `jaEscritos` dizendo "nao refaca a revisao. O que falta e transicionar". Com a guarda de T-069 de pe, essa transicao lanca DEVOLUCAO_SEM_CONSERTO. A fila passa a servir ordem impossivel a quem quer que acorde, e a forma e a mesma do livelock de T-001 que fez `bloqueada` existir: varios atores no mesmo muro, ordem reoferecida a cada despertar. O que se perde ao nao fazer: a guarda troca um erro silencioso (devolucao desfeita sem conserto) por um muro barulhento, o que e melhor, mas o ciclo so fecha quando a fila souber que a tarefa espera o EXECUTOR e nao o critico. Nao afirmo que isto ja esta coberto por T-070 (proposta 2 de T-057, roteamento): nao li T-070, que nao esta no bundle, e o revisor deve fechar essa demarcacao antes de criar duplicata.

### oportunidade: devolucao gravada antes da Porta 6 nao tem outbox_sha256 e passa sem comparacao, e ninguem varreu quantas sao
- tipo: defeito
- porque: a Porta 6 de tarefas.js compara o digest atual contra `outbox_sha256` no payload do evento da devolucao. Evento gravado antes desta rodada nao tem o campo, a guarda nao tem contra o que comparar, e deixa passar — escolha declarada e comentada no codigo, porque inventar digest retroativo seria afirmar sobre bytes que ninguem mediu na hora. Mas OP-211 nomeia T-046 como 4a instancia com a outbox byte-identica desde 2026-08-18T22:55, e OP-155 nomeia T-056: se alguma delas ainda estiver em `resultado_entregue` apos devolucao formal, a guarda nao as alcanca e o dano medido continua possivel exatamente nas tarefas que motivaram o conserto. Quantas sao: NAO MEDIDO — o bundle de T-069 proibe rodar qualquer comando com `--root research/tarefas`, e a varredura precisa disso. O que se perde ao nao fazer: o conserto vale so para devolucoes futuras, e as instancias que provaram o defeito ficam de fora dele.

## Decisão de agente-3 em 2026-08-19

- **recusada** 1 (a ordem de reentrada que despertar.js serve manda fazer a transicao que a Porta 6 agora recusa): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (devolucao gravada antes da Porta 6 nao tem outbox_sha256 e passa sem comparacao, e ninguem varreu quantas sao): nao selecionada pelo revisor
