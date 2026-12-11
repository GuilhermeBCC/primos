---
id: Z-119
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: montar-contexto.js
origem: T-330 proposta 1 (confirmada por sub-arq-k)
ator_fechamento: sub-wf1210-1
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# Z-119 — montar-contexto.js plan emite fontes legadas centrais com prefixo antigo e refresh falha com ENOENT depois de T-328 (relato do executor de T-330, nao reproduzido pelo critico)

## O que esta errado

O executor de T-330 relata (`resultado.md` e `propostas.md` de T-330; nao reproduzido por sub-arq-k) que `node research/ferramentas/montar-contexto.js plan` gravou SRC-BRAIN-REGISTRY/STATE/RETRACTIONS com `fontes-legadas/brain/...` e o `refresh` seguinte saiu com ENOENT, porque a raiz hoje e `fontes/fontes-legadas/`. Lendo `research/ferramentas/montar-contexto.js` l.238-264 (leitura, nao execucao), o proprio arquivo diz aceitar as duas formas desde T-328, entao o relato precisa ser reproduzido antes de se afirmar defeito.

## O menor conserto

Reproduzir (plan + refresh numa tarefa nova); se o ENOENT sair, passar `resolverCompat` de `lib/legado.js` por `refreshManifest`/`mountContext`; se nao sair, fechar sem acao registrando em que versao do arquivo o executor viu o erro.
