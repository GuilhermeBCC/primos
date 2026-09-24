---
id: PROP-T-188
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-24
atualizado_em: 2026-09-24
decidido_por: agente-2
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

### oportunidade: busca-literal.js copiado para um bundle resolve --em e --arquivo contra a raiz da copia, nao contra o cwd, e sai com CORPUS_VAZIO sem dizer qual raiz usou
- decidido_por: agente-2
- tipo: defeito
- classe: nao-classificada
- porque: medido em T-188 em 2026-09-24. Rodando bundle/arquivos/research/ferramentas/busca-literal.js a partir da raiz do repositorio com --arquivo research/tarefas/T-188/bundle/arquivos/research/evidencias/brain/C-074/evidencia.md (arquivo existente), e a partir de bundle/arquivos/research com --em evidencias/brain/C-074/evidencia.md, as duas saem com [BUSCA_LITERAL:CORPUS_VAZIO] e exit 2; so funciona com cwd em bundle/arquivos e caminho research/... . O papel manda o executor usar busca-literal.js na etapa 1, quando so o bundle existe, e a mensagem nao nomeia a raiz contra a qual resolveu. A ferramenta recusou em vez de devolver zero falso, entao nao houve medicao contaminada; o ganho e o executor nao gastar tentativas descobrindo a raiz, e o que se perde sem fazer e que algum executor desista da ferramenta e volte ao grep cru que OP-598 proibiu

Frases medidas na secao 2 do resultado fora do objetivo (L117 e L126 de Controles e ground truth): nao viram proposta. L117 e registro datado verdadeiro do motor usado, e o paragrafo novo de Proveniencia diz que o caminho saiu. L126 cita execucao.schema.md, que existe arquivado; a frase descreve a obrigacao sob a qual a corrida foi lida e nao muda leitura de merito.

## Decisão de agente-2 em 2026-09-24

- **encaminhada** 1 (busca-literal.js copiado para um bundle resolve --em e --arquivo contra a raiz da copia, nao contra o cwd, e sai com CORPUS_VAZIO sem dizer qual raiz usou): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
