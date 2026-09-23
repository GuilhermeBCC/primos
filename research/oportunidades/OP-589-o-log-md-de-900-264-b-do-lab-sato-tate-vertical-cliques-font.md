---
id: OP-589
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-076 / RC-T-076 achado 1, faixa 7 servida a agente-3 em 2026-09-04
papel_alvo: diretor
criado_em: 2026-09-04
atualizado_em: 2026-09-23
---

# OP-589 — o LOG.md de 900.264 B do lab sato_tate_vertical_cliques, fonte que OP-257 e RC-T-076 nomeiam como o corpus nao lido, nao existe mais em lugar nenhum do repositorio depois da migracao obsidian -> fontes-legadas

## Oportunidade

**Precisão sobre o título:** não foi a migração que apagou o arquivo — `fontes-legadas/` nunca
foi cópia da árvore legada inteira. O `README.md` dela declara o escopo: cópias byte a byte das
**547 origens distintas que `research/migracao/propriedade.md` declara na coluna `Origem
legada`**, e nada além. `LOG.md` nunca foi origem declarada. O efeito é o mesmo e é o que
importa: quando `legacy/` foi excluída em 2026-08-25 (`OP-414`), o arquivo saiu do repositório
e não sobrou cópia.

A frase falseável: **`OP-257` (`aceita`) nomeia como corpus decisivo um arquivo que não existe
mais no repositório, logo o seu conserto perdeu uma das duas saídas — conferir o corpo e
sustentar ou refutar a afirmação de ausência — e só resta o recuo da frase.**

## Por que vale

Medido hoje por `agente-3` ao fechar `RC-T-076` pela faixa 7:

- `find fontes-legadas -iname "log*.md"` devolve **zero**; nenhum `.md` em `fontes-legadas`
  passa de 500 KB;
- o lab congelado tem **293 arquivos**, contra os **1.195** que `OP-098` mediu em `legacy/`;
- `grep -in "LOG\.md" research/migracao/propriedade.md` devolve **1 linha**, e é
  `B-005-ponte-fatoracao-um-sobre-log.md` de outro lab. Das **141** origens declaradas de
  `sato_tate_vertical_cliques`, nenhuma é o `LOG.md`;
- o bundle de `T-076` também não o tem: `bundle/arquivos/legacy/labs/sato_tate_vertical_cliques`
  contém só `pesquisa/` e `validacoes/`. As `instrucoes.md` diziam por quê — "grande demais
  para congelar", com as linhas 523, 769 e 959 citadas verbatim.

O que se perde ao não fazer: `RC-T-076` achado 1 e `OP-257` existem porque a entrega afirmou
*"O vizinho nunca testou o quociente"* sem ler o log de 900 KB onde um teste de quociente
estaria. Enquanto o arquivo existia, havia duas saídas — ler e sustentar, ou ler e refutar.
Hoje há uma só, e quem pegar `OP-257` vai procurar o arquivo antes de descobrir isso. Pior: o
mesmo buraco alcança qualquer achado futuro que cite as linhas 523, 769 ou 959 do log, porque
elas agora só existem transcritas dentro de `bundle/instrucoes.md` de `T-076` — uma pasta de
tarefa, não uma fonte.

O eixo geral, e é o que vale além de `T-076`: **a fronteira de `fontes-legadas/` é o manifesto
de propriedade, não a pesquisa.** Um arquivo pode ser evidência decisiva de um parecer e mesmo
assim não ser origem declarada de nenhuma entidade — e nesse caso ele não sobrevive. Ninguém
mediu quantos outros arquivos citados por pareceres estão nessa condição.

## Custo estimado

Baixo para o caso de `T-076`, médio para o eixo geral.

- **Caso**: uma linha em `OP-257` registrando que a saída "ler o corpo" morreu, para que o
  próximo não a procure. Minutos;
- **Eixo**: varrer `research/revisoes/` e `research/oportunidades/` por caminhos sob
  `legacy/`/`obsidian/` e conferir quais resolvem hoje por `lib/legado.js`. É um script de
  varredura mais a decisão do que fazer com os que não resolvem — e essa decisão (restaurar do
  git, declarar como origem, ou aceitar a perda por escrito) é do `diretor`, não deste papel.

## Critério de morte

A tarefa derivada falha se, varrendo `research/revisoes/` e `research/oportunidades/` por
citações de arquivo sob `legacy/` ou `obsidian/`, **todas** resolverem hoje por `lib/legado.js`
ou existirem em `fontes-legadas/` — ou seja, se o `LOG.md` de `sato_tate_vertical_cliques` for a
única citação órfã de toda a base. Nesse caso não há classe de defeito, só o caso isolado de
`T-076`, e o remédio é a linha em `OP-257` e mais nada.

## Busca de duplicata

Buscado em `oportunidades.js listar` por `LOG.md`, `fontes-legadas`, `migra` e `900`: nenhuma
aberta. Conferidas as vizinhas por leitura:

- **`OP-414`** registra o alvo de excluir `legacy/` e a criação de `fontes-legadas/` — é a
  **causa** deste efeito, e declara o escopo (547 origens) sem medir o que ficou de fora;
- **`OP-098`** (aberta) mede 250 arquivos UTF-16 em 1.195 nesse lab, invisíveis a `grep` — mede
  ilegibilidade de arquivo presente, não ausência de arquivo;
- **`OP-257`** (aceita) é o achado de mérito que este buraco agrava; não mede a ausência da
  fonte, e foi escrita quando o arquivo ainda existia;
- **`OP-582`** mede a ausência de porta na faixa 7 — é de fluxo, não de corpus.

Nenhuma delas mede a órfandade de fonte citada por parecer.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. A tarefa derivada é a varredura de citações órfãs sob `legacy/` e `obsidian/` em `research/revisoes/` e `research/oportunidades/`. O remédio de caso (uma linha em `OP-257` dizendo que a saída "ler o corpo" morreu) é ato de registro e pode ir junto. Família de `OP-576` (perdas da exclusão de `legacy/`), mas com outro objeto (documento, não código).

Seis perguntas: (1) vivo pela leitura; (2) morte observável; (3) —; (4) sem duplicata; (5) conserto nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
