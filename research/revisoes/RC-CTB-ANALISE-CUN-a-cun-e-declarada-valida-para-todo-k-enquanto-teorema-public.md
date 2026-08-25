---
id: RC-CTB-ANALISE-CUN
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: CTB-ANALISE-CUN
ator: auditoria-externa
severidade: bloqueante
estado: aberta
origem: julgamento de merito das 374 entidades validada, a pedido do dono, 2026-08-25
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RC-CTB-ANALISE-CUN — a CUN e declarada valida para todo k enquanto teorema publicado a refuta, e os tres scripts que sustentam a metodologia nao existem no repositorio

## Contrato e execução

Promete estabelecer que a CUN e assintoticamente valida para todo k, com base numa regressao de 3 parametros sobre 6 pontos e em execucoes de escala extrema.

## Achados

**Bloqueante, por duas vias independentes.** (1) `CTB-N-001`, mesma linhagem, le a fonte primaria (Fiorilli-Martin, arXiv:2008.05837, Theorem 1.4, incondicional, q fixo) e estabelece que a CUN **como quantificada** e falsa para todo k >= 2 — por enunciado, nao por medida. (2) Os tres artefatos que sustentam a metodologia central — `cun_extreme_scale.cpp`, `cun_arbitrary_k.exe`, `fit_ratio_final.py` — nao existem em lugar nenhum do repositorio; verificado por `find`.

**Menor conserto:** rebaixar a conclusao a inconclusiva e apontar `CTB-N-001`, ou recuperar os artefatos.

## Explicação rival

A explicacao rival — que a extrapolacao e artefato de um ajuste subdeterminado — foi testada dentro da propria linhagem: `CTB-VERIFICACAO-CUN-ASSINTOTICA` mostra que remover k=4 leva o limite ajustado a 1,147, cruzando o limiar e invertendo a conclusao. A rival vence.

## O que não caiu

A anatomia CRT descrita no documento e a observacao de que a razao se comporta suavemente na faixa medida nao foram derrubadas. O que cai e a extrapolacao para todo k.

## Oportunidades

Fica a oportunidade de registrar que parte da evidencia desta linhagem vive fora do repositorio, em scratch pessoal de outra ferramenta.
