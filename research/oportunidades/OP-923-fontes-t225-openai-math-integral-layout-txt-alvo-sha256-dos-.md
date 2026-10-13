---
id: OP-923
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-243
papel_alvo: agente-cientifico
criado_em: 2026-10-13
atualizado_em: 2026-10-13
---

# OP-923 — fontes-t225/openai-math/integral/*.layout.txt: alvo_sha256 dos sidecars pinado em CRLF; validar.js em clone limpo (eol=lf) FALHA com 10 erros, medido por critico-T243-s1

## Oportunidade
Os sidecars de fontes-t225/openai-math/integral/*.layout.txt pinam alvo_sha256 dos bytes CRLF do disco vivo, nao do blob LF (.gitattributes eol=lf): em clone limpo, validar.js falha com 10 erros ("copia de fonte externa mudou de bytes"). Medido por critico-T243-s1: git clone -s do HEAD 6f1d43b2 em pasta temporaria, node research/ferramentas/validar.js, [RESEARCH] FALHOU (10 erro(s)), ferramenta anterior (nao e efeito de T-243).

Os sidecars de fontes-t225/openai-math/integral/*.layout.txt pinam alvo_sha256 dos bytes CRLF do disco vivo, nao do blob LF (.gitattributes eol=lf): em clone limpo, validar.js falha com 10 erros ('copia de fonte externa mudou de bytes'). Medido por critico-T243-s1: git clone -s do HEAD 6f1d43b2 em pasta temporaria, node research/ferramentas/validar.js, '[RESEARCH] FALHOU (10 erro(s))', com a ferramenta anterior (nao e efeito de T-243).

## Por que vale
Clone limpo nao valida; ao instalar T-243 a porta nova tambem recusaria esses arquivos num clone limpo, se algum manifesto futuro os listar (nenhum manifesto existente lista: T-225/226/229 remontam iguais em clone LF).

Clone limpo nao valida; a porta nova de T-243 tambem recusaria esses arquivos num clone limpo se algum manifesto futuro os listar (nenhum existente lista).

## Custo estimado
Pequeno: regravar o alvo_sha256 pelo blob LF ou fixar eol=crlf para essa pasta; toca historicos de sidecar.

Pequeno: regravar alvo_sha256 pelo blob LF ou fixar eol=crlf nessa pasta; toca historicos de sidecar.

## Critério de morte
Morre se validar.js em clone limpo (eol=lf) passar sem erro nesses arquivos.

Morre se validar.js em clone limpo (eol=lf) passar sem erro nesses arquivos.

## Busca de duplicata
grep -l -E "integral/.*layout|CRLF" research/oportunidades/OP-9*.md: nenhum hit.

grep -l -E 'integral/.*layout|CRLF' research/oportunidades/OP-9*.md: nenhum hit.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
