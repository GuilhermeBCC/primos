---
id: OP-123
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: recusada
origem: T-042
criado_em: 2026-08-16
medido_em:
  - AGENTS.md@73823f83c34b
  - research/tarefas/T-042/bundle/arquivos/obsidian/brain/objetivos/obj_6_riemann_hypothesis/analises/fronteira3_limite_crt.md@cb622f7ad200
  - research/tarefas/T-042/outbox/resultado.md@e085d1a333bc
atualizado_em: 2026-08-31
---

# OP-123 — o confronto medido em T-042 vive so dentro da pasta da tarefa, e OP-024 pedia anotacao que nenhum papel pode fazer

## Oportunidade

`OP-024` pediu "anotar o `fronteira3` apontando `C-109`". Nenhum papel do fluxo pode escrever em `obsidian/`, e a secao 3 das instrucoes de T-042 ja converteu o pedido em "entra como documento em `research/` que aponta para la". O `resultado.md` de T-042 e esse documento, mas mora em `research/tarefas/T-042/outbox/` — o registro de **uma execucao**, nao um ponto de consulta.

## Por que vale

Quem abrir o `fronteira3_limite_crt.md` amanha nao passa pela outbox de T-042. O ganho concreto e ter um alvo estavel em `research/` para o qual o dono possa apontar quando fizer a anotacao no legado — que e ato dele, nao do fluxo. O que se perde ao nao fazer: a medicao repete o proprio defeito que a originou, ou seja, o projeto tem o achado e nao o poe onde quem precisa dele passa. **Nao se propoe promover, retratar nem reclassificar nada**: a barra e `AGENTS.md` 2.5 e quem a atravessa e o `revisor-integrador`.

## Custo estimado

Baixo. O conteudo ja existe, verbatim e com linhas citadas, nas secoes 1-3 do `research/tarefas/T-042/outbox/resultado.md`. O trabalho e de colocacao — decidir o caminho estavel em `research/` e mover/derivar o registro para la —, nao de matematica nova.

## Critério de morte

Se ja existir em `research/` um documento fora de `research/tarefas/*/outbox/` que registre o confronto entre as linhas 104-107 do `fronteira3_limite_crt.md` e o Corolario 2 de `C-109`, entao o ponto de consulta existe, e o registro fica como leitura errada de quem abriu esta oportunidade.

## Busca de duplicata

Rodado `grep -ril` sobre `research/oportunidades/` para `fronteira3` e `C-109`: retorna `OP-022`, `OP-024` e `OP-088`. `OP-024` e a **origem** de T-042 e pede a anotacao em `obsidian/` — que e exatamente o que nenhum papel pode fazer, e o motivo desta oportunidade existir; nao e duplicata, e o residuo nao cumprivel dela. `OP-022` e `OP-088` tratam de outros objetos. Nenhuma duplicata encontrada.

## Decisão

**Recusada pelo planejador em 2026-08-31.** É pedido de colocação de um documento em research/ (mover/derivar o registro de T-042/outbox para um caminho estável), decisão de curadoria de onde o conteúdo mora, não um conserto de conteúdo científico; e a fila de tarefas está no teto (22/12), sem vaga para esta rodada.
