---
id: Z-110
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: validar.js
origem: T-309
ator_fechamento: sub-orq1210-d
op: OP-1090
criado_em: 2026-11-27
atualizado_em: 2026-12-10
---

# Z-110 — copia por git archive converte EOL das copias de fonte externa e faz validar.js falhar na copia (fontes-t225)

## O que esta errado

`git archive HEAD` extrai com a EOL do atributo do checkout, e as copias de fonte externa em `fontes-t225/openai-math/integral/*.layout.txt` ficam com bytes diferentes do sidecar: o critico de T-309 mediu `node research/ferramentas/validar.js` numa copia completa FALHOU com 10 erros 'copia de fonte externa mudou de bytes' (`git ls-files --eol`: `i/lf w/crlf`), enquanto a arvore viva passa (`RC-T-309`, secao Validador). O executor nao viu porque excluiu a pasta da copia. Nao e defeito do diff de T-309.

## O menor conserto

Documentar o procedimento de copia de teste (em `research/governanca/papeis/agente-cientifico.md` ou protocolo de bundle): extrair com `git -c core.autocrlf=false archive` ou conferir `sha256` das copias de `fontes-tNNN/` na copia antes de rodar `validar.js`, e nao tomar falha de `validar.js` em copia como evidencia contra o diff. Alternativa: `git ls-files --eol` e decisao de a ferramenta de validacao comparar sobre bytes normalizados. Escolha e do zelador.
