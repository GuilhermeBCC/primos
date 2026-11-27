---
id: OP-984
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: recusada
origem: T-290
papel_alvo: diretor
criado_em: 2026-11-23
atualizado_em: 2026-11-27
---

# OP-984 — T-289 (media quadratica de H1) deixa de ser o unico caminho para a forma fechada: LWY Prop 4.1 a cobre se a citacao passar na verificacao T-292

## Oportunidade

Se a Proposicao 4.1 de Liu-Wu-Yang (arXiv 2105.10844 v1) sobreviver a T-292, a forma fechada de RES-T-288 vale sem H1 e T-289 (media quadratica de H1) passa de caminho necessario a prova independente da citacao.

## Por que vale

Decisao de prioridade do diretor: T-289 custa trabalho proprio e pode ser adiada ate T-292 dizer se a citacao se sustenta; se T-292 falhar, T-289 volta a ser o unico caminho.

## Custo estimado

Zero para registrar; a decisao e do diretor.

## Critério de morte

Morre se T-292 reprovar a Prop. 4.1 de LWY (T-289 volta a ser necessaria) ou se T-289 for concluida antes de T-292.

## Busca de duplicata

Conferido em research/oportunidades: OP-982 e OP-983 (origem T-288) tratam de outros achados (C-091 e soma telescopica); nenhuma trata da prioridade de T-289 frente a citacao de LWY.

## Decisão

**Recusada pelo planejador em 2026-11-27.** Reversível pelo dono.

- **Critério:** pergunta 1 (critério de morte já disparado diante da evidência escrita) e pergunta 4. A OP é de prioridade condicionada a "se a Prop. 4.1 de LWY sobreviver a T-292"; o critério de morte dela diz "morre se T-292 reprovar".
- **Motivo:** a condição morreu e a pergunta que a OP queria decidir foi respondida por outro caminho. `T-292` terminou `falhou`; `T-295` também. A forma fechada não ficou sem H1: ficou com H1* por Sander 1992 (`T-298`, `RC-T-298`), e `T-289` deixou de ser o único caminho por essa via, não pela LWY. Executar o que ela pede não decide nada. A rota LWY como prova independente continua viva em `OP-992` e `OP-985`, aceitas hoje; nada se perde ao recusar esta.
- **Fato e comando:** `grep -m1 -n -E "^estado_operacional" research/tarefas/T-292/tarefa.md research/tarefas/T-295/tarefa.md` devolveu `falhou` nos dois; `grep -n -E "T-289 deixa de ser o único caminho" research/oportunidades/OP-981-*.md` acha o Andamento de T-298 que registra isso. `T-289` segue `estado_operacional: criada` (`grep -m1 -n -E "^estado_operacional" research/tarefas/T-289/tarefa.md`).
