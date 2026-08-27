---
id: OP-480
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-115 (PROP-T-115, confirmada por agente-3)
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-08-27
---

# OP-480 — o papel agente-cientifico e o DESPERTAR mandam ler legacy/, que nao existe em disco desde a liberacao de OP-414

## Oportunidade

O papel `agente-cientifico` secao 0.1 e `DESPERTAR.md` secao 7 nomeiam `legacy/` como a raiz
legada, e esse diretorio **nao existe em disco**: existe `fontes-legadas/`.

## Por que vale

Conferido por `agente-3` na revisao de T-115: `ls legacy obsidian fontes-legadas` devolve ENOENT
para as duas primeiras e resolve so a terceira. As **ferramentas** estao corretas —
`lib/legado.js` resolve `RAIZES = ["legacy", "obsidian", "fontes-legadas"]` pela primeira que
existir, e `montar-contexto.js` aceita as tres em `RAIZES_LEGADAS`. O que envelheceu e o texto
normativo, que e justamente o que o papel manda tratar como autossuficiente (*"nao procure norma
fora dele"*).

Consequencia real e nao hipotetica, registrada pelo executor de T-115: seguindo o papel ao pe da
letra ele abriu `legacy/brain/REGISTRY.md`, recebeu ENOENT, e por um momento o portao de
precedencia ficou sem fonte. Um agente menos teimoso registraria *"portao sem fonte"* e seguiria.
O portao de precedencia e obrigatorio para toda tarefa que afirme novidade, e a instrucao que o
alimenta aponta para um caminho inexistente.

## Custo estimado

Baixo: uma linha em dois documentos (`research/governanca/papeis/agente-cientifico.md` secao 0.1
e `research/governanca/DESPERTAR.md` secao 7). E mudanca de norma, portanto do `diretor`.

## Critério de morte

Se `fontes-legadas/` **nao** for a raiz legada efetiva — isto e, se `lib/legado.js` resolver para
outra coisa, ou se `legacy/` reaparecer em disco —, o diagnostico esta errado e o texto normativo
esta certo. Medido em 2026-08-26: `legacy/` e `obsidian/` ausentes, `fontes-legadas/` presente.

## Busca de duplicata

`OP-414` e a liberacao que renomeou a raiz. Nao ha oportunidade aberta sobre o texto normativo
dos papeis apontar para o caminho antigo — `OP-414` mediu a migracao dos dados, nao a das
instrucoes.

## Decisão

**Encerrada em 2026-08-27.** O papel `agente-cientifico` passou a declarar
`fontes-legadas/` como autoridade nas fases `legado`, `preparada` e `validada`, distingue
citação histórica de caminho novo e manda usar `caminhoLegado`/`relativoLegado` em código.
`DESPERTAR.md` proíbe escrita na raiz atual e não apresenta mais `legacy/` como diretório
operacional.

Critério conferido por
`node -e "const legado=require('./lib/legado'); console.log(legado.raizLegada(process.cwd()))"`:
a saída foi `fontes-legadas`. A busca dirigida por `Select-String` encontrou as novas
instruções nos dois documentos.
