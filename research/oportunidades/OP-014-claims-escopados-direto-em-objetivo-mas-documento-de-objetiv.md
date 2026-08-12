---
id: OP-014
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
estado: encerrada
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

**Decidida e encerrada em 11/ago pelo arquiteto, por delegação explícita do dono.**

A decisão de arquitetura que a oportunidade pedia: **um claim pode se ligar a uma fronteira
ou diretamente a um objetivo, e as duas formas são legítimas.**

Verificado antes de decidir: `O-01` declara `fronteiras: [F-01]`, e os 4 claims escopados em
`O-01` (C-068 a C-071) são conjunto **distinto** dos 4 de `F-01` (C-001 a C-004). Não são
claims mal escopados que deveriam estar na fronteira — são trabalho que pende do objetivo
direto. Forçá-los a passar por fronteira criaria uma fronteira artificial para acomodar o
modelo.

O que faltava não era regra, era o **índice reverso**, e ele agora existe:
`research/projecoes/objetivos.md`, gerado da espinha.

**O que isto não faz:** objetivos ainda não existem como entidade na camada nova, então a
relação objetivo → fronteira continua vivendo só no documento legado. A projeção declara essa
lacuna no cabeçalho em vez de preenchê-la pelo legado. Isso é trabalho de migração futura,
não resíduo deste defeito.
