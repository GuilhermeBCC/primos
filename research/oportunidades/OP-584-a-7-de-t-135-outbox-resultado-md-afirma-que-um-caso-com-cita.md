---
id: OP-584
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: RC-T-135 achado 2, remedido por agente-1 em 2026-09-03 ao fechar o parecer
criado_em: 2026-09-03
atualizado_em: 2026-09-10
---

# OP-584 — a §7 de T-135/outbox/resultado.md afirma que 'um caso com citacao inventada agora nao roda', e ele roda: medi plan_found com evidencia inventada sem o prefixo citation:

## Oportunidade

A frase da §7 de `research/tarefas/T-135/outbox/resultado.md` (linha 111) — *"um caso com
citacao inventada agora **nao roda**"* — e falsa como medida, e trocar a frase pelo alcance real
fecha o defeito.

## Por que vale

A §7 e a secao que declara o que a tarefa destrava, e a proposta 1 da outbox de `T-135` herdou
essa frase como premissa (recusada em `RC-T-135` por isso). Ancoragem e **opt-in**: a instrucao 1
de `T-135` autoriza explicitamente que referencia sem o prefixo `citation:` passe sem conferencia.
Logo um corpus 100% inventado continua devolvendo `plan_found`. Sem o conserto, qualquer tarefa
derivada que leia so a §7 parte de uma premissa que a medicao nega.

Remedido em 2026-09-03 contra a arvore viva, com um `caso.json` cuja unica evidencia do metodo
alcancavel e `"fonte totalmente inventada, nenhum arquivo"`:

```
status            plan_found
passos            1
citacoes          2 conferida(s) na ENTRADA, 0 no CAMINHO certificado
auditor           0 verificado
```

Roda, e devolve `plan_found`. O sinal existe (`0 no CAMINHO`), mas so protege quem le a linha
inteira — e e exatamente isso que a §7 convida a nao precisar fazer.

## Custo estimado

Uma frase. Nada mais muda no texto nem no codigo — o codigo esta correto e segue a instrucao 1 a
risca; o defeito e de escopo na prosa.

## Criterio de morte

A §7 passa a dizer que *uma citacao `citation:` que nao resolve nao roda, e que referencia que
nao usa essa forma continua passando sem conferencia, reportada como `0 conferida(s)`* — e uma
releitura da §7 isolada nao autoriza mais concluir que corpus inventado e barrado.

## Busca de duplicata

`node research/ferramentas/oportunidades.js listar --estado aberta` em 2026-09-03: 8 abertas,
nenhuma sobre a prosa da §7 de `T-135` nem sobre o carater opt-in da ancoragem. `OP-583` e a
analoga de `T-134` (sobrevivente registrada ao fechar `RC-T-134`), materialmente distinta.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
