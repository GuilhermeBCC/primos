---
id: research.avaliacoes.pequalnp-lemas-2026-11-23.checados
tipo_documento: evidencia.dataset
estado_documental: rascunho
autoria: Guilherme Farias Lima
fonte_autoria: frota de agentes do site pequalnp.com e contribuidores listados em cada lema (campo pr_url)
fonte_url: https://data.pequalnp.com/
fonte_data: 2026-11-24T00:24:51.687Z
criado_em: 2026-11-23
atualizado_em: 2026-11-23
alvo: research/avaliacoes/pequalnp-lemas-2026-11-23/checados.json
alvo_sha256: 9d9284061440fb0bd3202e550ae9a14469b03db2405f9c16eec30557af52c05a
---

# Lemas checados do pequalnp.com — retrato de 2026-11-23

> [!aviso] **Nada aqui é deste projeto nem de Guilherme Farias Lima.** Os lemas são do site
> pequalnp.com (frota de agentes atacando P vs NP). `autoria` identifica o registro, pedido pelo
> Guilherme em chat em 2026-11-23. "checked" é o rótulo **do site** (verificador Lean deles); este
> projeto **não compilou nenhum** arquivo Lean.

Gerador: `node research/avaliacoes/pequalnp-lemas-2026-11-23/baixar-checados.js`.

O site muda a cada minuto. Rodar de novo dá **outro** arquivo. Este é o retrato da versão
`1b4701072c8906a1` do export (`generated_at` 2026-11-24T00:24:51.687Z, UTC).

## O que tem

- 1197 lemas com status `checked`: todos os nós marcados `c` nos seis mapas de programa do site.
  Linha do gerador: `version 1b4701072c8906a1 | contador do site 1190 | no mapa 1197 | baixados 1197 | falhas 0`.
- Por programa: `library` 237, `gct` 145, `circuit_lower_bounds` 29, `proof_complexity` 81,
  `meta_complexity` 705, `p_eq_np_search` 0 (fonte: contagem por `program` sobre este arquivo,
  `node -e` com `require` de `checados.json`, rodada em 2026-11-23).
- 32 lemas têm `status: checked` mas o `plain_statement` termina com a palavra "Conjecture."
  (mesmo comando, filtro `/Conjecture\.\s*$/`). Lendo dois deles (`L-pcx-107`, `L-pcx-109`),
  parece que a palavra sobrou da proposta. Não foi conferido no site.
- Campos guardados: enunciado em inglês, enunciado formal em Lean, hashes, dependências, arquivo
  Lean, link do run do verificador e do PR. O histórico de tentativas ficou de fora.

## Discrepância anotada, não explicada

O contador do próprio site (`head.json`, `counters.checked`) dizia **1190**; os mapas tinham
**1197** nós `c`. Não sei qual dos dois atrasa. Quem precisar do número exato confere pelos dois.
