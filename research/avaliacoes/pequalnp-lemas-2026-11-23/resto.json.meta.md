---
id: research.avaliacoes.pequalnp-lemas-2026-11-23.resto
tipo_documento: evidencia.dataset
estado_documental: rascunho
autoria: Guilherme Farias Lima
fonte_autoria: frota de agentes do site pequalnp.com e contribuidores listados em cada lema (campo pr_url)
fonte_url: https://data.pequalnp.com/
fonte_data: 2026-11-24
criado_em: 2026-11-24
atualizado_em: 2026-11-24
alvo: research/avaliacoes/pequalnp-lemas-2026-11-23/resto.json
alvo_sha256: 292d5a8c51f5cd9621e701cfca2ed31523fa815af324df62c5e14bae73f95c89
---

# O resto do pequalnp.com: conjecturas, aposentados e em trabalho

> [!aviso] **Nada aqui é deste projeto nem de Guilherme Farias Lima.** "conjecture", "retired" e "in_work" são
> rótulos do site. Conjectura do site é pergunta aberta, não resultado.

Gerador: `node research/avaliacoes/pequalnp-lemas-2026-11-23/baixar-resto.js`. Linha do gerador:
`version dd81c8b78472a500 | no mapa 3930 | ja tinha 1883 | fila 2047 {"x":271,"j":1770,"w":6} | baixados 2047
{"conjecture":1770,"retired":271,"in_work":6} | falhas 0`.

Baixa todo lema do mapa que não está em `checados.json` nem em `delta.json`. Os três juntos cobrem os 3930 lemas
do mapa deste export. O export (`dd81c8b78472a500`) é mais novo que o do delta (`30a9804346211eae`). Nenhum lema
da fila tinha a letra `c` nem `r` (campo `letras_da_fila`), então nada checado ou refutado entre os dois exports
ficou de fora.
