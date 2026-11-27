---
id: OP-1012
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-302
criado_em: 2026-11-26
atualizado_em: 2026-11-27
---

# OP-1012 — T-174 E3.7 e E3.8 usam git show e falham em copia do repositorio sem .git

## Oportunidade

Fazer `T-174 E3.7` e `E3.8` (`research/testes/frente-cientifica.test.js`, chamadas a `git show <commit-base>`) passarem ou pularem com motivo escrito quando o diretorio nao tem `.git`, de modo que o `npm test` de uma copia temporaria sem historico fique verde.

## Por que vale

Medido em `T-302` (RC-T-302): `node test/run.js` numa copia sem `.git` reprova esses dois e so esses (519 de 530 passam com 2 falhas e 9 pulados) e, no repositorio real, `node --test --test-name-pattern "T-174 E3" research/testes/frente-cientifica.test.js` da 8 de 8. O fluxo manda ensaiar em copia fora do repositorio; hoje o `npm test` da copia nunca fica verde, e quem compara 2 falhas com 2 falhas precisa saber de cor quais sao as esperadas.

## Custo estimado

Baixo: um guarda `skip` no teste, ou copiar o historico git minimo na copia. Cara so se o teste precisar do commit-base real.

## Critério de morte

Morre se o conserto exigir enfraquecer o que E3.7/E3.8 conferem (saida identica a do codigo anterior) ou se o commit-base nao puder ser obtido sem o `.git`.

## Busca de duplicata

Nao varri a fila de oportunidades por este defeito; [hipotese] pode haver registro anterior. O proprio executor propos o mesmo item em `research/tarefas/T-302/outbox/propostas.md`, e este registro nasce da confirmacao dele.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
