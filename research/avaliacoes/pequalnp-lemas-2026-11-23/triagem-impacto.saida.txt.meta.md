---
id: research.avaliacoes.pequalnp-lemas-2026-11-23.triagem-impacto-saida
tipo_documento: evidencia.saida_bruta
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-23
atualizado_em: 2026-11-24
alvo: research/avaliacoes/pequalnp-lemas-2026-11-23/triagem-impacto.saida.txt
alvo_sha256: 9fa60836db57948306f590608ecf6fe405700a8702c59e5ce85995d02c01a56e
---

# Saída da triagem de impacto

Gerador: `node research/avaliacoes/pequalnp-lemas-2026-11-23/triagem-impacto.js > research/avaliacoes/pequalnp-lemas-2026-11-23/triagem-impacto.saida.txt`.

Uma linha por lema (1197), com as frentes do projeto cujos termos aparecem no título ou no
enunciado em inglês. É **triagem por palavra**, não julgamento. O julgamento está em
[[research/avaliacoes/pequalnp-lemas-2026-11-23/impacto.md]].

Controle positivo embutido: "clean circuits" acha 1 lema (`L-meta-1407`).

**v2 (2026-11-24).** Padrões novos para cobertura, emparelhamento, τ, árvore de decisão, folhas e sondas, e um
controle de recall embutido: os nove lemas centrais da nota têm de cair fora de `D-nenhuma` (saída: `9 de 9`).
A v1 deixava `L-pcx-107` e `L-pcx-109` em `D-nenhuma`. A saída v1 foi substituída; o
sha256 dela era `35004c0d44dc6367173b776e3d659d5299f9f8169be2669fd894901b1cc21842` (o `alvo_sha256` anterior deste
sidecar) e ela volta pelo git, no commit de 2026-11-23 que a trouxe.
