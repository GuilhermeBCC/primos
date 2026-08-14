---
id: OP-012
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: em_tarefa
origem: fase 3 do plano do brain, comparacao entre projecao da espinha e navegacao legada
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# OP-012 — F-08 tem 7 claims na espinha e nenhum documento de fronteira

## Oportunidade

F-08 e a unica fronteira definida no `REGISTRY.md` que **nao tem documento** em
`obsidian/brain/fronteiras/`.

## Por que vale

Medido na fase 3, comparando a projecao gerada so da espinha
(`research/projecoes/fronteiras.md`) com os documentos de navegacao do legado.

| | |
|---|---|
| definida no REGISTRY | `### F-08: Extensao Estrutural Kummer-Espectral`, linhas 67 e 199 |
| descrita na analise de 30/mai | secao propria, "EM FOCO (Generalizacao)" |
| documento em `fronteiras/` | **nenhum** — existem F-01 a F-07 e F-09 |
| claims apontando para ela | **10**: C-072, C-073, C-090, C-091, C-100, C-101, C-105 na espinha, mais C-092, C-093, C-094 fora da migracao |

Nao e caso de fronteira nova sem conteudo: dez claims a declaram como escopo, e duas outras
fontes a descrevem. O que falta e so o documento.

**O que se perde sem isso:** quem chega pela navegacao nao encontra F-08, e conclui que ela
nao existe. Os dez claims ficam alcancaveis apenas pelo REGISTRY, que e uma tabela — nao
diz o que a fronteira esta tentando estabelecer.

## Custo estimado

Baixo. O material para escrever o documento ja existe em tres lugares: o titulo e o escopo
no REGISTRY, a leitura de maturidade na analise de 30/mai, e os proprios dez claims.

O que **nao** e barato, e nao esta incluido aqui, e decidir o status da fronteira: isso e
juizo sobre a pesquisa, nao sobre a navegacao.

## Busca de duplicata

Buscado por `F-08` em `research/` e em `obsidian/brain/`: nenhuma oportunidade anterior.
`OP-013` trata de documentos de fronteira que existem mas estao defasados — aqui o
documento nao existe, o que tem causa e conserto diferentes.

## Decisão

**Decidida em 11/ago pelo arquiteto, por delegação explícita do dono.**

Dividida em duas partes, e uma delas já está resolvida:

- **a lista de claims de F-08** — resolvida por `research/projecoes/fronteiras.md`, gerada da
  espinha. A projeção mostra os 7 claims de F-08 que migraram, que é mais do que o documento
  ausente mostrava;
- **a prosa** — pergunta da fronteira e critério de encerramento. Isso a projeção não pode
  gerar, porque não está na espinha. Encaminhada para **`T-015`**.

Restrição registrada na tarefa: o documento **não** deve conter lista de claims mantida à
mão — seria recriar `OP-013` exatamente.
