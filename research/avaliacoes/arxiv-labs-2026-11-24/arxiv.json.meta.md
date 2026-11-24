---
id: research.avaliacoes.arxiv-labs-2026-11-24.arxiv
tipo_documento: evidencia.dataset
estado_documental: rascunho
autoria: Guilherme Farias Lima
fonte_autoria: autores de cada artigo do arXiv listado (campo autores)
fonte_url: http://export.arxiv.org/api/query
fonte_data: 2026-11-24T16:35:11.908Z
criado_em: 2026-11-24
atualizado_em: 2026-11-24
alvo: research/avaliacoes/arxiv-labs-2026-11-24/arxiv.json
alvo_sha256: 13df52389443c36c166ee03624e20698ea8a672d3912c42f8b01066ab1176955
---

# Busca no arXiv por tema dos labs abertos

Gerador: `node research/avaliacoes/arxiv-labs-2026-11-24/buscar-arxiv.js`. Faz 25 consultas à API pública do arXiv: uma de
controle mais 24 de tema, ligadas aos 11 labs abertos. Guarda título, autores, categoria e resumo dos artigos submetidos a
partir de 2026-05-01. Os artigos **não** são deste projeto.

- **Controle positivo:** `abs:"Paley graph"` sem filtro de data tem de ter total > 0, ou nada é gravado. Nesta rodada
  deu total 108.
- **Defeito pego pelo controle, no mesmo dia:** a primeira versão lia o XML com uma regex escrita dentro de crases. Ali a
  barra antes do `s` some, e todas as consultas voltaram com total 0. A regex foi trocada; o comentário no script
  registra o caso.
- 122 artigos únicos (contagem por `node -p` sobre o campo `artigos`, sem a consulta de controle).
- Limite: cada consulta traz no máximo 100 artigos, os mais novos primeiro. A busca é por palavra no resumo. Artigo
  relevante com outras palavras **não** aparece; zero aqui não quer dizer "não existe".
