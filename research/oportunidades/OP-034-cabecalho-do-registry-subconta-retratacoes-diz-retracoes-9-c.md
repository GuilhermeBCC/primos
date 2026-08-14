---
id: OP-034
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-033
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-034 — Cabecalho do REGISTRY subconta retratacoes: diz Retracoes 9 contra 13 listadas na secao 3 e nota de rodape do mesmo arquivo que diz 13

## Oportunidade

O cabecalho do REGISTRY (linha 2) declara Retracoes: 9 enquanto a secao 3 do mesmo arquivo lista 13 (R-01..R-13) e a nota de rodape dela diz Retratacoes registradas: 13.

## Por que vale

O cabecalho e a primeira coisa que se le no SSoT do projeto, e ele subconta as retratacoes em 4. Tambem declara Ultima atualizacao: 30/mai/2026 enquanto a tabela de claims tem entradas de 20/jul (C-108): esta desatualizado em ao menos 51 dias. Quem le so o topo sai com numero errado sobre a propria taxa de retratacao do projeto, que e a metrica de honestidade mais citada nele.

## Custo estimado

Trivial em execucao (uma linha), do dono em autoridade: REGISTRY.md vive em obsidian/.

## Critério de morte

Recontar as linhas R-NN da secao 3 do REGISTRY. Se o resultado for 9, o cabecalho esta certo e esta oportunidade morre.

## Busca de duplicata

Buscado por Retracoes, por Retratacoes registradas e por Ultima atualizacao nas 47 fontes do bundle de T-033 e na fila OP-001..OP-030. Nenhuma oportunidade aberta trata do cabecalho do REGISTRY.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
