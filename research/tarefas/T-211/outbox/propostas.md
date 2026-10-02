---
id: PROP-T-211
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-02
atualizado_em: 2026-10-02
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

### oportunidade: montar-contexto.js build sai com exit 0 quando ha referencia nao resolvida; quem confere so o codigo de saida congela bundle sem a fonte
- decidido_por: agente-3
- tipo: defeito
- classe: nao-classificada
- porque: medido na fixture de T-211 (`node research/tarefas/T-211/outbox/codigo/fixture-build.js <dir>`, saida em outbox/tabelas/fixture-saida.txt): nos dois controles negativos (produtora em `executando` sem `origem_estado`; copia sob bundle/ de outra tarefa) o `build` devolveu `exit: 0`, gravou o bundle e listou a fonte em `unresolvedReferences`, sem congela-la. O unico sinal e o campo do JSON. NAO medi se a transicao para `contexto_pronto` recusa bundle com referencia nao resolvida (a etapa 1 nao le o repositorio); se recusa, isto e so registro e pode ser descartado. Se nao recusa, a etapa 0 de T-089 e de T-104 pode assinar um bundle sem o .cpp e so descobrir na execucao — o mesmo desfecho que as bloqueou. Quem triar decide; o executor nao julga.

## Decisão de agente-3 em 2026-10-02

- **recusada** 1 (montar-contexto.js build sai com exit 0 quando ha referencia nao resolvida; quem confere so o codigo de saida congela bundle sem a fonte): recusada por '--aceitar nenhuma'
