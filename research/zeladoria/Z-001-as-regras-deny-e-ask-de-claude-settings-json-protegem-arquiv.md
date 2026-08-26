---
id: Z-001
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: .claude/settings.json
origem: revisao adversarial pre-exclusao do legacy, achado G9, 2026-08-26
op: OP-414
ator_fechamento: sistema
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Z-001 — as regras deny e ask de .claude/settings.json protegem arquivos dentro de legacy/ e viram regras vazias quando a pasta sair

## O que esta errado

`.claude/settings.json` tem entradas `deny`/`ask` que nomeiam caminhos dentro de `legacy/` —
entre eles `legacy/labs/_governanca/constituicao.md`, `orcamento.md` e `LABS-INSCRITOS.md`.
Quando a pasta sair (`OP-414`), as regras continuam no arquivo apontando para caminhos que
nao existem: viram protecao vazia, e nada avisa.

## O menor conserto

Retirar as entradas que apontam para dentro de `legacy/` no mesmo ato em que a pasta for
excluida — nao antes, porque enquanto ela existe a protecao e real.

Este item existe para que a retirada aconteca **junto** com a exclusao e nao seja descoberta
meses depois por alguem lendo um `deny` que nunca disparou.
