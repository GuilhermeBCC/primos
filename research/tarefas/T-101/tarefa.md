---
id: T-101
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-101
estado_operacional: resultado_entregue
papel: agente-cientifico
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
classe: pesquisa
prioridade: 3
criterio_de_morte: reler o gate antes de editar; se target c3|c4 ja estiver separado de name, alvo ausente ou invalido for rejeitado, a regressao de renomeacao mantiver o veredito e countOk tautologico nao existir, registrar que o conserto estava aplicado e nao alterar.
criado_em: 2026-08-22T00:01:23.801Z
atualizado_em: 2026-08-25T19:33:42.152Z
---

# T-101 — separar rotulo e alvo no gate parametrizavel

## Objetivo

Corrigir o gate ja entregue para que o rotulo livre nao selecione silenciosamente a contagem confrontada.

## Instrucoes

Reescopo do diretor em 2026-08-25 sobre `RC-T-101` e `OP-355`. Em `outbox/codigo/gate-tautologia-cli.js`, exigir campo `target` validado estritamente como `c3|c4`; usar somente `target` para escolher a coluna; manter `name` como rotulo livre sem efeito semantico; rejeitar alvo ausente ou desconhecido. Acrescentar regressao que fixa termos e `target` e muda somente `name`, exigindo o mesmo veredito. Remover `countOk`, que compara a expressao consigo mesma, ou substitui-lo apenas se houver fonte independente real; nao inventar segunda validacao. Atualizar `outbox/resultado.md` com a interface, antes/depois e comandos. Preservar as regressoes dos 8 corpos e 3 representacoes; nao fazer pesquisa nova, nao promover claim e nao escrever em `legacy/`.
