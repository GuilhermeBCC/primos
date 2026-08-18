---
id: research.protocolo.migracao-entidade.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Migração de uma entidade

1. Registrar a entidade em [[research/migracao/propriedade.md]].
2. Criar o equivalente como `preparada`, sem mudar a origem autorizada. A preparação
   **transcreve**; nunca **atribui** — ver §"Transcrever não é atribuir".
3. Comparar: corpo, digest, IDs históricos, relações e a fidelidade da transcrição.
4. Bloquear qualquer divergência até revisão.
5. Marcar `validada` somente após auditoria registrada. `validada` certifica que **a cópia
   é fiel** — não que a entidade esteja classificada.
6. Mudar em uma única alteração para `migrada`; a partir daí `research/` é autoritativo.
   **Exige classificação canônica atribuída por revisor** — ver §"O que cada fase exige".
7. Gerar o legado somente como projeção, então encerrar consumidores antigos.

Nunca existe sincronização bidirecional ou edição simultânea nos dois lados.

## Transcrever não é atribuir

A regra de que conversão lexical não altera estado epistemológico e a exigência de comparar
estado e rigor parecem colidir: se a preparação não pode criar esses campos, não há o que
comparar. A colisão é aparente e some com a distinção entre dois verbos.

| verbo | o que é | quem faz | quando |
|---|---|---|---|
| **transcrever** | copiar, como citação literal, o que o artefato legado declara sobre si | quem prepara | passo 2 |
| **atribuir** | decidir o valor canônico de `tipo_enunciado`, `rigor`, `estado_epistemico`, `originalidade` e `modo_sustentacao` | revisor | antes do passo 6 |

Transcrever é relato verificável: confere-se contra o original. Atribuir é julgamento, e
julgamento durante conversão é exatamente o que a norma proíbe — foi assim que `PASSOU`
virou "confirmado" no registro antigo.

A transcrição mora em bloco delimitado no documento preparado, com a origem e o digest.
Um documento preparado **não** carrega campo epistemológico no front matter.

## O que cada fase exige

| fase | exige | ainda NÃO exige |
|---|---|---|
| `preparada` | equivalente criado, origem e digest registrados, transcrição feita | nada mais |
| `validada` | auditoria registrada provando **fidelidade**: corpo idêntico ao original por digest, transcrição conferida, IDs históricos preservados, relações resolvidas | classificação canônica |
| `migrada` | **classificação canônica atribuída por revisor**, com a evidência de cada atribuição | — |

O corte é entre **fidelidade** e **autoridade**. `validada` responde *"esta cópia é fiel ao
original?"* — pergunta mecânica, decidível por digest. `migrada` responde *"esta cópia pode
ser a fonte autoritativa?"* — e uma fonte autoritativa que contém enunciado precisa
satisfazer o schema da sua classe, o que só a atribuição entrega.

Consequência prática: uma entidade pode ficar em `validada` indefinidamente sem prejuízo. O
legado continua autoritativo, a cópia está provada fiel, e a classificação acontece quando
houver revisor — sem travar o inventário nem forçar julgamento apressado.

Para claims do `REGISTRY`, `npm run research:migrate -- prepare-claim` exige que o
revisor forneça explicitamente `tipo_enunciado`, `rigor`, `originalidade` e modos de
sustentação; o sistema não inventa essas classificações. `compare-claim` compara hashes
do enunciado, evidência, status e arquivo legado antes de permitir validação.
