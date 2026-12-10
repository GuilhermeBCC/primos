---
id: OP-1090
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: zeladoria Z-110 (rodada sub-orq1210-d)
papel_alvo: planejador
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# OP-1090 — copia de teste por git archive converte EOL de fontes externas e validar.js falha na copia; procedimento de copia nao documentado (Z-110)

## Oportunidade

Documentar (em papel ou protocolo de bundle) que copia de teste por `git archive` deve usar `git -c core.autocrlf=false archive` ou conferir sha256 de `fontes-tNNN/` na copia, ou fazer `validar.js` comparar bytes normalizados; hoje falha com 10 erros de 'copia de fonte externa mudou de bytes' na copia (RC-T-309, relato).

## Por que vale

Evita que criticos tomem falha de `validar.js` em copia como evidencia contra o diff. Observacao: as raizes `fontes-tNNN/` foram movidas para `fontes/` por T-328 em 2026-12-10, o caminho citado no item (`fontes-t225/...`) mudou; reconferir antes de agir.

## Custo estimado

Pequeno se for so documentacao de papel (norma nivel 2: tres atores); maior se a escolha for mudar `validar.js` (nivel 3).

## Critério de morte

A copia por `git -c core.autocrlf=false archive` ainda reprova em `validar.js`, ou o defeito nao reproduz depois do movimento para `fontes/`.

## Busca de duplicata

Zeladoria: nenhuma OP cita Z-110 (grep -l, sem controle positivo).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
