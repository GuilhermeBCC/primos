---
id: PROP-T-196
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-24
atualizado_em: 2026-09-24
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
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: quorum de nivel 3 nao ve edicao de arquivo ancorado feita durante a montagem, antes da primeira reivindicada, porque ela entra na propria fotografia de T-196
- decidido_por: agente-3
- tipo: defeito
- classe: residuo-de-conserto
- porque: T-196 grava a fotografia ancorados_sha256 na primeira reivindicada/executando e abre a janela de mtime ali; uma edicao feita em montando_contexto fica anterior aos dois sinais e o quorum e dispensado. Nao foi medido; a etapa 0 do agente-cientifico proibe editar artefato, entao hoje so a conduta segura esta rota. Gravar a fotografia tambem na entrada em montando_contexto fecharia, ao custo de uma janela ainda mais longa.

### oportunidade: demo-quorum-cli.js de T-177 para em PARECER_AUSENTE antes do ato medido: o CASO A de nao-regressao citado pela OP-701 nao roda mais
- decidido_por: agente-3
- tipo: defeito
- classe: regressao
- porque: medido em 2026-09-24T21:13:27Z com node research/tarefas/T-177/outbox/codigo/demo-quorum-cli.js: o parecer sintetico da funcao parecer nao tem corpo escrito nem criado_em, e as portas PARECER_AUSENTE/PARECER_DESATUALIZADO, posteriores a T-177, recusam em_conformidade. A evidencia regeneravel de T-177 para o gatilho 3 do criterio de morte deixou de regenerar; quem reler T-177 recebe stack trace em vez do resultado. T-177 esta concluida e a outbox e imutavel: o registro e o que cabe.

## Decisão de agente-3 em 2026-09-24

- **encaminhada** 1 (quorum de nivel 3 nao ve edicao de arquivo ancorado feita durante a montagem, antes da primeira reivindicada, porque ela entra na propria fotografia de T-196): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
- **encaminhada** 2 (demo-quorum-cli.js de T-177 para em PARECER_AUSENTE antes do ato medido: o CASO A de nao-regressao citado pela OP-701 nao roda mais): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe regressao'
