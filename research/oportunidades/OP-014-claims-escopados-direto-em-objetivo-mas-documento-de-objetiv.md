---
id: OP-014
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
estado: aberta
origem: fase 3 do plano do brain, comparacao entre projecao da espinha e navegacao legada
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# OP-014 — claims escopados direto em objetivo, mas documento de objetivo nao registra claims

## Oportunidade

Quatro claims declaram um objetivo como escopo, mas os documentos de objetivo nao tem campo
de claims — a ligacao existe num sentido so.

## Por que vale

C-068, C-069, C-070 e C-071 declaram `Escopo: O-01`, sem passar por fronteira nenhuma. Do
outro lado, `obsidian/brain/objetivos/O-*.md` registra `fronteiras: [...]` e **nenhum**
campo de claims. Entao:

- indo do claim para o objetivo, a ligacao existe;
- indo do objetivo para o claim, nao existe — nem direta, nem via fronteira, porque esses
  quatro nao estao em fronteira alguma.

Isso e diferente de defasagem: o campo nao esta desatualizado, ele **nao existe no
esquema**. O modelo legado admite que um claim aponte para um objetivo, mas nao previu o
retorno.

**Consequencia na projecao:** `research/projecoes/objetivos.md` so consegue mostrar O-01, e
tem de declarar explicitamente que a relacao objetivo -> fronteira nao e derivavel da
espinha. Cinco dos seis objetivos aparecem vazios — e vazio aqui nao quer dizer "sem
trabalho", quer dizer "ligacao que nao migrou".

## Custo estimado

Baixo se a decisao for so refletir a ligacao existente nos quatro casos de O-01.

O que precisa ser decidido antes, e nao e barato porque e de arquitetura: **um claim deve
poder pertencer direto a um objetivo, ou sempre por uma fronteira?** Se a resposta for
"sempre por fronteira", os quatro claims de O-01 estao mal escopados e o conserto e outro —
nao adicionar campo, e sim reescopar. As duas saidas sao coerentes; escolher e do dono.

## Busca de duplicata

Buscado por `objetivo`, `O-01` e `escopo` em `research/`: nenhuma oportunidade anterior.
`OP-013` trata de fronteiras com lista defasada, o que pressupoe a lista existir; aqui o
campo nao existe.

## Decisão

<!-- preenchido pelo dono: aceita | recusada, com motivo e data -->
