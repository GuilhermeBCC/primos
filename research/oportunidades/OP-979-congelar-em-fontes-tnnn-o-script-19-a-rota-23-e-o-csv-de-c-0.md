---
id: OP-979
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-287
criado_em: 2026-11-22
atualizado_em: 2026-11-22
---

# OP-979 — Congelar em fontes-tNNN o script 19, a Rota 23 e o CSV de C-094, que so existem no git (blobs 50f813f2, 314909bf, a5e83c13)

## Oportunidade

Copiar verbatim, em `fontes-tNNN/` com sidecar, o script `19_squarefree_binomial_density.py` (blob 50f813f2f69606029f83de17fbfb4adb4fdf2afe), o texto da Rota 23 (blob 314909bf50cf5b2ba3bb32d4342c8887d618fa01) e o CSV (blob a5e83c13bc89183a6414d42905d85ccbbe4bf859), recuperados do pai de 329f324e (4dcad5c430476578a5aa6779f8776a7ff8592e62).

## Por que vale

A nota N2 de T-287 cita esses blobs por hash fora de um bundle; pela FONTES-E-ESCRITA.md secao 8 os bytes sao entao a evidencia. Sem copia, quem reconferir o 0,415 depende de git show num commit especifico (RC-T-287, achado 5).

## Custo estimado

Baixo: tres arquivos, tres sidecars, historicos; recuperacao por execFileSync como em outbox/codigo/c094-conferencia.js de T-287.

## Critério de morte

Morre se o sha256 do que git show devolve nao bater com o blob citado, ou se as copias ja existirem em outra raiz fontes-tNNN.

## Busca de duplicata

Nao feita alem de RES-T-287 secao 5 e RC-T-287; git ls-files no HEAD nao lista o script 19 (RES-T-287 secao 3.2).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
