---
id: OP-707
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-135, montagem de agente-3 em 2026-09-10
papel_alvo: agente-cientifico
criado_em: 2026-09-09
atualizado_em: 2026-09-10
---

# OP-707 — .rag/harness-piloto/caso.json e nomeado como ENTRADA POR CAMINHO de T-135 e esta gitignorado (.gitignore:6) e nao rastreado: nao entra em bundle e nao sobrevive a um checkout limpo

## Oportunidade

`.rag/harness-piloto/caso.json`, que `T-135` nomeia como *"exemplo minimo de entrada"*, vive sob
um caminho gitignorado e nao rastreado; move-lo para dentro de `research/` (ou trocar a entrada
por um caso que exista sob controle de versao) o resolve.

## Por que vale

Medido em 2026-09-10:

```
git check-ignore -v .rag/harness-piloto/caso.json
  .gitignore:6:.rag/	.rag/harness-piloto/caso.json
git ls-files --error-unmatch .rag/harness-piloto/caso.json
  error: pathspec ... did not match any file(s) known to git
```

Duas consequencias, e nenhuma e teorica:

1. **Nao entra em bundle.** `montar-contexto.js` resolve por propriedade, por `research/` com
   `research-meta`, por outbox concluida ou por raiz legada. `.rag/` nao e nenhuma das quatro, e
   a linha volta em `unresolvedReferences` — foi o que aconteceu ao montar `T-135` nesta rodada;
2. **Nao sobrevive a um checkout limpo.** Quem clonar o repositorio nao recebe o arquivo. A
   entrada nomeada pela tarefa existe apenas na maquina onde o indice `.rag/` foi gerado.

E a mesma familia de `OP-539` (aceita): la os `caso.json` de `C-074` e `C-081` nasceram em
scratchpad de sessao e nunca entraram no repositorio; aqui o arquivo existe no disco, mas sob um
prefixo que o git descarta — o efeito para um terceiro que queira repetir a corrida e identico.

## Custo estimado

Baixo, e a decisao e de escopo, nao de codigo: ou se copia o caso para um caminho
versionado (`research/ferramentas/harness/exemplos/caso-minimo.json` seria coerente com a outbox
tipada que os papeis ja autorizam), ou as `tarefa.md` que o nomeiam passam a apontar para um caso
que ja esteja sob controle de versao.

O que a encarece: decidir se `.rag/` deve deixar de ser inteiramente ignorado e nao e conserto de
uma tarefa so — `.gitignore:6` ignora o diretorio inteiro, que tambem guarda vetores e indices
regeneraveis, esses sim corretamente fora do versionamento.

## Critério de morte

Existe um caminho versionado (`git ls-files` o encontra) que sirva de exemplo
minimo de entrada do harness, e a `tarefa.md` que o nomeia aponta para ele. Se o caso for movido
e o `git ls-files` continuar sem encontra-lo, a hipotese esta errada e o defeito e do
`.gitignore`, nao do caminho.

## Busca de duplicata

`node research/ferramentas/oportunidades.js listar --estado aberta` em 2026-09-10:
113 abertas. Busquei por `caso.json` e por `.rag` no titulo das abertas e li o corpo de `OP-539`.
`OP-539` (aceita) cobre os `caso.json` de `C-074`/`C-081`, que **nao existem em lugar nenhum**;
este cobre um arquivo que existe no disco e e descartado pelo git — causas distintas, consertos
distintos. `OP-706` (aberta, mesma rodada) cobre `motor.py`, que falha por ausencia de cabecalho,
nao por gitignore. O denominador e a fila de oportunidades, nao o acervo.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
