---
id: PROP-T-261
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
decidido_por: critico-T261-s1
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

### oportunidade: montar-contexto.js hasheia texto normalizado para LF, e o sha256sum do arquivo de origem difere
- decidido_por: critico-T261-s1
- tipo: registro
- porque: `sha256sum research/tarefas/T-245/outbox/tabelas/out_logd_v2_8.txt` = 4477047370df... (8576 bytes, 176 CR, medido por `node -e` contando byte 13), enquanto o bundle copiou o texto com LF (8400 bytes, 0 CR) e `sha256sum` do arquivo congelado = cba8e418c43b.... O `build` recusou o hash que eu tirei com `sha256sum` do arquivo e so aceitou apos `montar-contexto.js refresh`. Quem declara hash de saida bruta `.txt` CRLF no manifesto tropeca no mesmo ponto; vale uma linha no papel (agente-cientifico §0.1) dizendo que o `sha256` de texto no manifesto e o do conteudo LF-normalizado. Sem a nota, perde-se uma volta de refresh por tarefa.

## Decisão de critico-T261-s1 em 2026-10-14

- **encaminhada** 1 (montar-contexto.js hasheia texto normalizado para LF, e o sha256sum do arquivo de origem difere): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
