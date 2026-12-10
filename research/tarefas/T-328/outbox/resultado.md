---
id: RES-T-328
tipo_documento: evidencia.resultado_processado
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# RES-T-328 — estado parcial (checkpoint; sera sobrescrito pela versao final)

Executor: sub-arq-f. Ensaio em copia descartavel da arvore de trabalho (robocopy, sem .git/node_modules/.lake/.rag), pastas `antes` e `depois`.

Ja feito e gravado na outbox: `codigo/medir-referencias.js`, `codigo/inventario-sha256.js`, `codigo/mover-fontes.js`, `codigo/fontes-raiz-t328.test.js`; `tabelas/patch-*.diff.txt` (22 arquivos, `git apply --check` ok na arvore real), `tabelas/bases.tsv`, baselines `tabelas/baseline-antes-*`, `tabelas/vermelho-antes-do-patch-*` (negativas vistas vermelhas antes do patch), inventario sha256 antes.

Movimento ensaiado: 991 arquivos, 991 `R100`, 0 sumiram, 0 novos, 0 mudaram (`inventario-sha256.js comparar`).
