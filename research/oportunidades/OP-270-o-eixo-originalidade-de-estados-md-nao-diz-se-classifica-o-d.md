---
id: OP-270
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-079
papel_alvo: curador
criado_em: 2026-08-20
medido_em:
  - research/ferramentas/validar.js@a38042ddbfe2
  - research/tarefas/T-079/bundle/arquivos/research/evidencias/externas/MED-C093-omega-central-2ln2.md@410aa05a5bf8
  - research/tarefas/T-079/bundle/arquivos/research/taxonomia/estados.md@c0eae04d9ac7
  - research/tarefas/T-079/outbox/PREC-C093-item7-xylouris-2007.md@dfa0abb753dd
  - research/taxonomia/estados.md@c0eae04d9ac7
atualizado_em: 2026-08-31
---

# OP-270 — o eixo originalidade de estados.md nao diz se classifica o documento ou o enunciado de que o documento trata, e o par MED-C093 / PREC-C093 usa os dois sentidos no mesmo campo

> Achado medido pelo executor de `T-079` (`agente-3`) e proposto na outbox daquela tarefa.
> Encaminhado verbatim por `agente-1` ao decidir `PROP-T-079`, porque `propor.js confirmar`
> nao cria oportunidade (`OP-150`, `OP-215`). O `papel_alvo: curador` veio declarado na
> proposta.

## Oportunidade

`research/taxonomia/estados.md` define os seis valores do eixo `originalidade` sem declarar
qual e o referente do campo, e por isso dois documentos do mesmo par o usam com referentes
materialmente distintos: `MED-C093-omega-central-2ln2.md` carrega
`originalidade: reconstrucao_independente`, que descreve **como aquele documento foi
produzido** (regeneracao local de um adendo externo), enquanto
`PREC-C093-item7-xylouris-2007.md` precisa de `conhecida`, que descreve **o enunciado de que
o documento trata** (a assintotica do item 7), e nao o documento.

## Por que vale

Sem referente declarado, um leitor de `PREC-C093` pode ler `conhecida` como "esta entidade
nao e original" em vez de "o item 7 nao e original" — que e a leitura oposta a pretendida.

- **ganho:** um referente declarado na norma, de modo que o mesmo campo signifique a mesma
  coisa nas duas metades do par;
- **o que se perde ao nao fazer:** toda entidade de procedencia futura repete a ambiguidade,
  ou inventa campo proprio para desfazer a duvida a mao — foi o que o executor de `T-079`
  teve de fazer, escrevendo `originalidade_objeto` sem que norma nenhuma o preveja.

## Custo estimado

Pequeno, se a saida for declarar o referente em `estados.md`. Medio, se a decisao for separar
o eixo em dois campos: ai entra guarda em `validar.js` e varredura das entidades que ja
gravaram `originalidade`, e e isso que a torna cara.

## Criterio de morte

A tarefa derivada falha se, ao terminar, `estados.md` ainda permitir que dois documentos do
mesmo par usem `originalidade` com referentes diferentes sem que a norma ou o validador
distingam os dois casos.

## Busca de duplicata

`grep -ril "originalidade" research/oportunidades/*.md` antes de criar: 7 arquivos
pre-existentes (`OP-005`, `OP-022`, `OP-039`, `OP-045`, `OP-051`, `OP-085`, `OP-119`).
Titulos lidos um a um — nenhum trata do referente do eixo; as ocorrencias sao do campo em
frontmatter ou de assunto diferente (migracao, linhagem, expoentes de `C-073`, item 7 da
Rota 22). Nenhuma duplicata encontrada.

## Decisão

**Encerrada em 2026-08-31.** Consertada de verdade: `research/taxonomia/estados.md`, seção
`originalidade`, ganhou um parágrafo "Referente" declarando que o eixo classifica **o
documento que carrega o campo** — como aquele artefato foi produzido — e nunca a
originalidade do enunciado, fórmula ou fato de que o documento trata; quando é a precedência
do OBJETO que precisa ser registrada, isso vai em prosa no corpo do documento, com fonte
citável, não neste campo. O parágrafo nomeia o par `MED-C093`/`PREC-C093` como o caso medido.
Optei pela saída barata que a própria oportunidade descreveu ("Pequeno, se a saída for
declarar o referente"): não separei o eixo em dois campos, o que exigiria guarda nova em
`validar.js` e varredura das entidades já gravadas — trabalho de custo médio, fora do que o
defeito medido exige para deixar de existir. Não toquei em `MED-C093` nem em `PREC-C093`:
os dois documentos citados como exemplo da ambiguidade continuam com o valor que já tinham;
a norma agora deixa claro que o referente correto é o do documento, e uma eventual correção
de valor em qualquer um dos dois é trabalho de conteúdo sobre entidade certificada, fora do
escopo desta oportunidade.
