---
id: PROP-T-236
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-11
atualizado_em: 2026-10-12
decidido_por: critico-T236-s1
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

### oportunidade: atribuicao de h(25) = 258 a Ziller 2019 em T-226 e nas bacias CRT omite a fonte primaria, Hagedorn 2009
- decidido_por: critico-T236-s1
- tipo: defeito
- classe: passivo-cientifico
- porque: T-236 leu no corpo Hagedorn, Math. Comp. 78 (2009), Tabela 1, linha de n = 25 com h = 258 (extrato HAG, linha 86; linha h(n+1) com 258 na linha 111), publicado em 2008-11-20, mais de dez anos antes de Ziller (arXiv 29 Mar 2019). T-226 resultado.md (concluida) diz que o valor esta publicado em Ziller 2019, Tabela 2, porque a fonte primaria era vao. Uma nota datada em T-226 e nos textos que vierem a citar o valor corrige a atribuicao sem reescrever o registro historico (AGENTS.md 2.4). Ao nao fazer: o lab segue citando a fonte posterior como origem de h(25).
- morte: morre se a proposta de T-226 que registrou o vao ja tiver sido confirmada e fechada com a atribuicao a Hagedorn (conferir em research/oportunidades por Hagedorn).

## Decisão de critico-T236-s1 em 2026-10-11

- **recusada** 1 (atribuicao de h(25) = 258 a Ziller 2019 em T-226 e nas bacias CRT omite a fonte primaria, Hagedorn 2009): recusada por '--aceitar nenhuma'

## Reapresentação após RC-T-236 achado 1

### oportunidade: Hagedorn 2009 lido no corpo fecha o vão de prioridade de h(25) que T-226 declarou aberto
- decidido_por: critico-T236-s1
- tipo: registro
- porque: T-226 deixou "prioridade histórica de h(25)" aberta por não ter lido Hagedorn (linhas 88 e 195 do resultado.md de T-226). T-236 leu a Tabela 1 (h(25) = 258, extrato HAG linha 86), publicada em 2008-11-20, antes de Ziller (29 Mar 2019). Registrar o fechamento num lugar achável evita que alguém reabra o vão. Não é defeito de T-226.
- morte: morre se `node research/ferramentas/portao-precedencia.js buscar --termo Hagedorn --termo "h(25)" --em research/oportunidades --em research/tarefas/T-226/outbox` já mostrar um registro de fechamento do vão (consulta a conferir pelo revisor com controle positivo `Hagedorn::research/tarefas/T-226/outbox/resultado.md`).

## Decisão de critico-T236-s1 em 2026-10-11

- **recusada** 2 (Hagedorn 2009 lido no corpo fecha o vão de prioridade de h(25) que T-226 declarou aberto): nao selecionada pelo revisor
