---
id: OP-877
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-225
criado_em: 2026-10-09
atualizado_em: 2026-10-10
---

# OP-877 — Rebaixar K_crit ~ 0.43 pi(B)^2 'validado analiticamente (Iwaniec 1978)' a ajuste em faixa finita; openai/math 021 contradiz como lei assintotica e confirma como cota superior quadratica (RC-T-225 A4)

## Oportunidade

Os textos complexidade_np_bacias_crt/RESUMO.md:22,37, primos_gaps/RESUMO.md:22 e a celula de C-020 (REGISTRY:116) passam a apresentar K_crit ~ 0.43 pi(B)^2 como ajuste em faixa finita, nao como escala validada analiticamente.

## Por que vale

Proposta 2 de T-225, aceita em RC-T-225. openai/math 021 (h(k) <= C k^2/(loglog 3k)^2; Lean comparator cobre o enunciado; review unchecked) torna K_crit/pi(B)^2 -> 0 se correto; e o proprio 021a (excerto l.79) atribui a Iwaniec a ordem k^2 log^2 k, nao 0.43 k^2, entao a validacao analitica nunca teve a fonte que cita. Ressalva de RC-T-225 A4: como cota superior quadratica, 021a confirma. Sem o registro, o acervo carrega uma validacao analitica inexistente.

## Custo estimado

Uma sessao: anotacao datada (sem reescrever registro historico) nos tres textos e na celula do REGISTRY, pelo rito de quem escreve neles.

## Critério de morte

Morre se a leitura das fontes mostrar que a escala 0.43 pi(B)^2 ja estava declarada como ajuste em faixa finita (B <= 97) no proprio texto, sem pretensao assintotica.

## Busca de duplicata

grep -l -i -E "0.43" em research/oportunidades/OP-*.md (sem .log): OP-305 (C-020 nunca invoca o Ressonador), OP-729 e OP-876 (origem). Nenhuma propoe rebaixar a escala quadratica; OP-305 e vizinha, nao duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
