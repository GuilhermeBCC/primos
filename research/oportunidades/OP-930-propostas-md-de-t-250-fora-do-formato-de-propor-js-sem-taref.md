---
id: OP-930
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: RC-T-250
criado_em: 2026-10-13
atualizado_em: 2026-10-13
---

# OP-930 — propostas.md de T-250 fora do formato de propor.js (## sem '### tarefa:' e sem campos): listar devolve zero e confirmar diz 'ja decididas'

## Oportunidade

propor.js listar devolve zero propostas para T-250/outbox/propostas.md porque o arquivo usa "## Tarefa proposta:" sem bloco "### tarefa:" nem campos "- chave:", e confirmar responde "propostas ja decididas", enganoso quando o real e zero propostas lidas.

## Por que vale

Proposta valida do executor some do canal sem erro; aqui precisei criar T-252 a mao.

## Custo estimado

Pequeno: aviso quando propostas.md tem texto mas ler() devolve zero.

## Critério de morte

Morre se confirmar em arquivo com texto e zero blocos reconhecidos ja avisar formato invalido (reproduzir com o propostas.md de T-250).

## Busca de duplicata

nao feita por mim; verificar na triagem.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
