---
id: research.avaliacoes.pequalnp-lemas-2026-11-23.busca-precedencia-clique-saida
tipo_documento: evidencia.saida_bruta
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-24
atualizado_em: 2026-11-24
alvo: research/avaliacoes/pequalnp-lemas-2026-11-23/busca-precedencia-clique.saida.txt
alvo_sha256: 8319bd0f0b7a1bef6c6f527fa3f35107abee1a994ae91b86fd629582c21cd826
---

# Saída da busca de precedência do lab de clique no pequalnp.com

Gerador (da pasta `research/avaliacoes/pequalnp-lemas-2026-11-23/`):
`node busca-precedencia-clique.js > busca-precedencia-clique.saida.txt`.

Varre os 3930 lemas (`checados.json` + `delta.json` + `resto.json`) com expressões regulares do JavaScript, em
título + enunciado em inglês. Controle positivo: "petersen graph minus a vertex", 555 lemas. Julgamento em
[[research/avaliacoes/pequalnp-lemas-2026-11-23/impacto.md]] §3.6.
