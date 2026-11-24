---
id: research.avaliacoes.pequalnp-lemas-2026-11-23.triagem-delta-saida
tipo_documento: evidencia.saida_bruta
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-24
atualizado_em: 2026-11-24
alvo: research/avaliacoes/pequalnp-lemas-2026-11-23/triagem-delta.saida.txt
alvo_sha256: 6913fa98cbce08f07d3333020660d8d38ebdbd4f913fe67eb2e4818310328c67
---

# Saída da triagem do delta

Gerador (da pasta `research/avaliacoes/pequalnp-lemas-2026-11-23/`):

```sh
{ node triagem-impacto.js delta.json novos_checados "petersen graph minus a vertex"; echo; echo "########"; echo; node triagem-impacto.js delta.json refutados "petersen graph minus a vertex"; } > triagem-delta.saida.txt
```

Mesmos padrões da triagem v2 de `checados.json`. Duas seções: os 532 novos checados e os 154 refutados.
Controle positivo de cada seção: "petersen graph minus a vertex" acha 92 lemas nos novos e 83 nos refutados. O
controle de recall não se aplica, porque nenhum dos nove lemas centrais da nota está no delta. Julgamento em
[[research/avaliacoes/pequalnp-lemas-2026-11-23/impacto.md]] §3.5.
