---
id: OP-048
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-023
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-048 — preparar-linhagem.js aceita lista multi-populacao sem reclamar: --lista bruta prepararia 20 documentos de 8 populacoes sob um prefixo so

## Oportunidade

`preparar-linhagem.js` filtra a lista de trabalho apenas por `migrar === "sim"` e **não filtra
por lab nem por população**, de modo que apontar `--lista` para uma fatia de inventário
multi-população prepara documentos de labs alheios sob um único prefixo de linhagem, sem
nenhum aviso da ferramenta.

## Por que vale

Proposta pelo executor de T-023 (`agente-1`, `resultado.md` §7, proposta 2) e **aceita no
parecer de mérito de T-023** (`agente-2`).

Medido duas vezes, com dispersão crescente:

- **T-022**: `labs-mertens-crivo.jsonl`, 2 populações, 15 linhas `migrar=sim`;
- **T-023**: `fatia-pequena-manual.jsonl`, **27 linhas, 10 populações, 20 `migrar=sim`** —
  das quais só 3 são de `langlands_geometric_bridge`. Apontar `--lista` para ela teria
  preparado 20 documentos de 8 populações sob o prefixo `LGB`.

Nas duas vezes o que impediu o dano foi a **montagem** ter medido o conflito e pré-registrado
o comando de derivação no briefing — isto é, a proteção mora num documento em prosa, não na
ferramenta. Um executor que siga o caminho óbvio (`--lista` = a fatia que existe) mistura
linhagens sem receber erro, e o resultado é indistinguível de trabalho correto até alguém ler
os caminhos de origem um a um.

Restam migrações de linhagem na fila; cada uma repete a mesma aposta.

## Custo estimado

Baixo. Ou uma checagem de população única sobre as linhas selecionadas (falha se houver mais
de um lab de origem), ou um `--lab` obrigatório que filtre além de `migrar=sim`. Encarece se a
noção de "população" precisar ser derivada do caminho por heurística em vez de vir do campo
`populacao` já presente em cada linha.

## Critério de morte

Rodar a ferramenta com `--lista research/migracao/inventario-bruto/fatia-pequena-manual.jsonl`
e `--prefixo LGB`. Se ela preparar qualquer documento fora de `langlands_geometric_bridge` —
ou se recusar uma lista legitimamente monopopulacional, como a `outbox/lista-lgb.jsonl` de
T-023, que tem 3 linhas de um só lab — o conserto falhou.

## Busca de duplicata

Buscada a fila por `lista`, `populacao`, `filtro` e `linhagem`: `OP-016` trata de teto de
contexto de bundle, `OP-017` e `OP-021` da fronteira de escrita da ferramenta, `OP-039` do
transcritor de declaração, `OP-040` do portão de digest, `OP-044` encerrada como duplicata de
`OP-039`, `OP-042` e `OP-045` são retenções de integração. **Nenhuma cobre a seleção de linhas
da lista de trabalho.**

## Decisão

**Consertada em 2026-08-14.** A ferramenta agrupa os itens pelos tres primeiros segmentos do
caminho e **recusa** lista que abranja mais de uma populacao, nomeando quais achou.

Escape declarado: `--aceitar-multi-populacao true`, para quando a mistura for deliberada.
Recusar sem escape transformaria um aviso util em parede.
