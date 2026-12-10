---
id: research.avaliacoes.revisao-op-aceitas-2026-12-09.consolida-saida
tipo_documento: evidencia.saida_bruta
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-09
atualizado_em: 2026-12-09
alvo: research/avaliacoes/revisao-op-aceitas-2026-12-09/consolida.saida.txt
alvo_sha256: d6616af20520dddb1481f2d374293c6d91e760a20cfdd84c51acb1d50b591075
---

# Saída de consolida.js

Gerador: `node research/avaliacoes/revisao-op-aceitas-2026-12-09/consolida.js > research/avaliacoes/revisao-op-aceitas-2026-12-09/consolida.saida.txt`.

Depende do estado vivo das OPs: lê `oportunidades.js listar` e confere que cada OP `aceita` tem um veredito. Se uma OP mudar de estado, a conferência de cobertura sai com `1`. A primeira linha registra o motor (`node v26.7.0`).
