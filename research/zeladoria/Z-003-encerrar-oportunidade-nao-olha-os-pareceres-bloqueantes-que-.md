---
id: Z-003
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/oportunidades.js
origem: OP-100
ator_fechamento: zelador
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Z-003 — encerrar oportunidade nao olha os pareceres bloqueantes que a citam, e o parecer nunca e reavaliado quando a causa que ele mediu e consertada fora da tarefa

## O que esta errado

`OP-080` ja traz `origem: T-038`, mas o ato de encerrar uma oportunidade nao consulta os
pareceres que a citam. O resultado medido: parecer bloqueante continua aberto contra uma causa
que ja foi consertada fora da tarefa, e ninguem reavalia.

## O menor conserto

No ato de encerrar, chamar `pareceresEm(root, origem)` e imprimir *"ha N parecer(es)
bloqueante(s) aberto(s) contra X que citam esta oportunidade: reconfira antes de encerrar"*.
Nao decide nada — so impede o esquecimento.

## Procedencia

Migrado de [[research/oportunidades/OP-100-parecer-bloqueante-nao-e-reavaliado-quando-a-causa-que-ele-m.md]] por regra do dono de 2026-08-26: a fila de oportunidades passa a ser
so ciencia, e ferramenta do fluxo, norma, processo e texto vem para esta fila.
