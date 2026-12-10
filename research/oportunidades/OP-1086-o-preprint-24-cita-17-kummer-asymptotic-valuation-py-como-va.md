---
id: OP-1086
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
classe_defeito: nao-classificada
estado: aberta
origem: RC-T-329 achado 3 (sub-orq1209-e); OP-160 arquivada; 24_Rota_Fatoracao_Central_Kummer_Preprint.md l.237
papel_alvo: planejador
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# OP-1086 — o preprint 24 cita 17_kummer_asymptotic_valuation.py como validacao e o script so existe em bundles de tarefa

## Oportunidade

O preprint `artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/24_Rota_Fatoracao_Central_Kummer_Preprint.md` linha 237 cita `experiments/17_kummer_asymptotic_valuation.py` como validacao, e esse script nao existe fora de bundles de tarefa: `git ls-files | grep "17_kummer_asymptotic_valuation" | grep -v -E "^research/tarefas/" | wc -l` devolve 0, e o script foi excluido com `legacy/` (commit `329f324e`). A citacao da linha 237 foi reproduzida por mim com `grep -n`; a segunda citacao que o parecer RC-T-329 situou em `paper_kummercarries.tex` linha 484 nao se reproduziu (o `.tex` so tem a figura `kummer_asymptotic_valuation.png`, linha 369).

## Por que vale

A OP-160 (arquivada em 2026-12-10 pela T-329) criticava validacao sobre identidade contra ela mesma; o defeito migrou para o texto sucessor, que ainda aponta para um script que ninguem pode reexecutar. A auditoria de tautologia por Rota esta coberta por OP-166 (`encerrada`) e `gate-tautologia-rotas-16-20.py`, entao o que resta e rastreabilidade da citacao.

## Custo estimado

Uma nota datada (documento fora de `fontes-legadas/`) ou troca da citacao por um artefato vivo. Cabe num ciclo.

## Critério de morte

Morre se o preprint nao for mais fonte de afirmacao do projeto (arquivado ou fora de `artigos/` vivo), ou se `grep -n "17_kummer_asymptotic_valuation" <preprint>` nao devolver mais a linha.

## Busca de duplicata

OP-160 (arquivada), OP-161 a OP-163 e OP-171 (arquivadas) tratavam das Rotas 17 a 22 excluidas; nenhuma aberta trata da citacao no preprint 24. Achado do crivo RC-T-329 [relato] com a linha 237 reproduzida.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
