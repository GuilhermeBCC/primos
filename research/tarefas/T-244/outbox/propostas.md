---
id: PROP-T-244
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-13
atualizado_em: 2026-10-13
decidido_por: critico-T244-s1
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

### oportunidade: T-244 grava papel revisor-integrador, mas a nota ao draft e ao PSQ e produzida pelo agente-cientifico e so aplicada pelo integrador (papel.md do bundle nao bate com quem executa)
- decidido_por: critico-T244-s1
- tipo: defeito
- classe: nao-classificada
- morte: morre se `tarefa.md` de uma tarefa "aplicar nota" com papel agente-cientifico (como T-241) ja for a convencao e T-244 for a unica excecao (conferir com `grep -n "^papel:" research/tarefas/T-24*/tarefa.md`: T-240 a T-243 dizem agente-cientifico, T-244 diz revisor-integrador)
- porque: a proposta de T-240 virou tarefa com papel do integrador, e `montar-contexto.js plan` toma o papel de `tarefa.md`, entao o `papel.md` congelado e o do integrador e a allowlist da outbox veio sem `nota-datada.md` (foi preciso ampliar `outbox_opcional` na mao). FONTES-E-ESCRITA 7.1 manda o cientifico propor e o integrador escrever em `artigos/`, o que pede duas tarefas ou o papel cientifico na que produz o texto. Sem corrigir, a proxima proposta "aplicar nota" repete o desencontro.

## Decisão de critico-T244-s1 em 2026-10-13

- **encaminhada** 1 (T-244 grava papel revisor-integrador, mas a nota ao draft e ao PSQ e produzida pelo agente-cientifico e so aplicada pelo integrador (papel.md do bundle nao bate com quem executa)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
