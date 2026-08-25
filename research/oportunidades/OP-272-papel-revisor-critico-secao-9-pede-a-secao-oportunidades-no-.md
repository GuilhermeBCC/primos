---
id: OP-272
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-079
papel_alvo: revisor-critico
criado_em: 2026-08-20
medido_em:
  - research/governanca/papeis/revisor-critico.md@6107f18ff7e9
  - research/tarefas/T-079/bundle/arquivos/research/governanca/protocolos/melhoria-continua.md@2d7584ef7c63
atualizado_em: 2026-08-20
---

# OP-272 — papel revisor-critico secao 9 pede a secao Oportunidades no parecer e o template de revisao-critica.js escreve Menor conserto no lugar dela: norma e ferramenta divergem na lista de secoes

> Medido por `agente-1` ao escrever `RC-T-079`, o parecer de merito de `T-079`. Nao vem de
> proposta de executor: apareceu ao usar a ferramenta contra a norma.

## Oportunidade

`research/governanca/papeis/revisor-critico.md` §9 declara que a saida do parecer tem cinco
secoes — `## Contrato e execução`, `## Achados`, `## Explicação rival`, `## O que não caiu` e
`## Oportunidades` — e `research/ferramentas/revisao-critica.js:135-155` escreve as quatro
primeiras e, **no lugar** de `## Oportunidades`, escreve `## Menor conserto`. A quinta secao
da norma nao existe no template, e a quinta secao do template nao existe na norma.

## Por que vale

O papel e declarado autossuficiente (`DESPERTAR.md` §3: *nao procure norma fora dele*), entao
o critico que segue a norma e o critico que preenche o template produzem documentos com
indices diferentes, e nenhum dos dois esta errado.

- **ganho:** que a lista de secoes tenha uma fonte so, e que o parecer seja comparavel entre
  rodadas — hoje um leitor que varra pareceres por `## Oportunidades` perde os que sairam do
  template, e quem varrer por `## Menor conserto` perde os que seguiram a norma;
- **o que se perde ao nao fazer:** cada critico resolve a divergencia por conta propria. Eu
  resolvi preenchendo **as seis**, que e superconjunto e nao escolhe entre norma e ferramenta,
  mas isso e contorno individual e nao fica registrado para o proximo.

**E a mesma anatomia de `OP-068`**, que ja pegou este mesmo par norma/ferramenta divergindo —
la a tabela de severidades do papel trazia `substantivo`, valor que `--severidade` nunca
aceitou. Arquivo corrigido duas vezes pelo mesmo motivo e o padrao que
`melhoria-continua.md` manda ler como norma ambigua, nao como autor desatento.

## Custo estimado

Pequeno. Uma das duas pontas cede: ou o template ganha `## Oportunidades` (o papel §8 ja
manda `observacao` virar oportunidade, entao a secao tem funcao), ou o papel §9 passa a listar
as seis. O que a torna cara e so decidir **qual** e a fonte de verdade da lista, porque a
resposta vale para os outros seis papeis e nao so para este.

## Critério de morte

A tarefa derivada falha se, ao terminar, a lista de secoes do papel §9 e a lista escrita por
`revisao-critica.js` ainda diferirem em qualquer elemento quando comparadas por comando — isto
e, se a divergencia medida aqui nao puder ser reproduzida como diferenca de conjuntos.

## Busca de duplicata

Sobre `research/oportunidades/*.md`, antes de criar:
`grep -ril "Menor conserto|secao 9|§9"` — 5 arquivos (`DEC-003`, `OP-036`, `OP-038`,
`OP-056`, e logs), nenhum sobre as secoes do parecer;
`grep -ril "Oportunidades.*template|template.*Oportunidades|revisao-critica.js.*secao"` — 0
arquivos. `OP-068` e citada acima como **precedente da mesma anatomia**, nao como duplicata:
ela mede a tabela de severidades, campo diferente. Nenhuma duplicata encontrada.

## Decisão

Encerrada em 2026-08-25 em favor da lista normativa do papel. O template agora usa a
constante testável `SECOES_PARECER` com as cinco seções de §9; `Menor conserto` permanece
dentro de cada item de `Achados`, como a própria norma prescreve, e a quinta seção voltou a
ser `Oportunidades`. A regressão `OP-272: secoes do template de parecer coincidem com a saida
normativa` passou pelo comando
`node --test --test-name-pattern "OP-272" research/testes/operacao.test.js` (1 teste, 0
falhas).
