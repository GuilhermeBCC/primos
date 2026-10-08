---
id: PROP-T-200
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-06
atualizado_em: 2026-10-06
decidido_por: agente-3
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

### oportunidade: antes de instalar a copia de T-200, conferir os chamadores de transitionTask que levam a bloqueada ou cancelada sem ator fora da suite
- decidido_por: agente-3
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: a copia de tarefas.js de T-200 passa a recusar bloqueada e cancelada sem --ator (ATOR_OBRIGATORIO) e cancelada pelo juiz de merito a partir de em_revisao ou em_conformidade (QUORUM_INSUFICIENTE); npm test com a copia so reprovou um teste novo (Z-071, fixture que cancelava pelo juiz, ajustado), mas a etapa 1 de T-200 nao pode varrer o repositorio, entao chamadores de producao fora da suite (ferramentas de diretor, curador ou zeladoria que cancelem ou bloqueiem sem ator) nao foram conferidos; se existirem, a instalacao os quebra em uso real. Ganho: a varredura e um grep de transitionTask e de 'transition --status (bloqueada|cancelada)' antes do quorum de nivel 3; perda ao nao fazer: ferramenta de fila parada depois da instalacao.

## Decisão de agente-3 em 2026-10-07

- **encaminhada** 1 (antes de instalar a copia de T-200, conferir os chamadores de transitionTask que levam a bloqueada ou cancelada sem ator fora da suite): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
