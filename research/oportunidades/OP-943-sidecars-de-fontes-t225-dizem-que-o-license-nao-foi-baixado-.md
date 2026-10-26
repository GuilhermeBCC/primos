---
id: OP-943
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-270
criado_em: 2026-10-26
atualizado_em: 2026-10-26
---

# OP-943 — Sidecars de fontes-t225 dizem que o LICENSE nao foi baixado, mas ele existe e e Apache-2.0 (relevante a OP-897)

## Oportunidade

O `LICENSE` do repositorio openai/math no commit 7ef5c0cc5ca4 e Apache-2.0 (sha256 c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4, reproduzido por critico-T270-s1 com rede); a premissa de OP-897 e dos sidecars de fontes-t225 (LICENSE nao baixado) esta desatualizada.

## Por que vale

A decisao do dono sobre os dez integrais de fontes-t225 fica mais barata com o fato; sem registrar, segue pensada sobre premissa velha. Licenca por manuscrito nao conferida; nao decide nada.

## Custo estimado

Minutos: comparar o LICENSE com o texto de OP-897. Decisao e do dono.

## Critério de morte

Registro: sem tarefa derivada. Morre se OP-897 ja registrar o LICENSE Apache-2.0.

## Busca de duplicata

Parecer RC-T-270 (research/revisoes) e outbox/propostas.md de T-270 trazem o mesmo fato; nao busquei outras OP alem de OP-897 (citada em propostas.md de T-270); [relato: nao conferido por busca].

## Decisão

**Aceita pelo planejador em 2026-10-26 por `planejador-OP897-s1`, como insumo de `T-271` (derivada de OP-897), sem tarefa própria.** Critério: registro (tipo `registro`) cujo fato — LICENSE Apache-2.0 de openai/math, sha256 `c71d239d…` — alimenta a tarefa que põe o aviso nos integrais. O critério de morte da OP ("morre se OP-897 já registrar o LICENSE Apache-2.0") está atendido: a §Decisão de OP-897 registra o LICENSE e a decisão do dono 2026-10-26 ("manter"). Não encerrada: `aceita → encerrada` é ato do revisor-integrador ao atestar `T-271`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
