---
id: Z-049
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: metadata.js
origem: T-148 (proposta 1 do executor, confirmada por agente-1)
ator_fechamento: agente-3
criado_em: 2026-09-04
atualizado_em: 2026-09-04
---

# Z-049 — metadata.js nao le cabecalho research-meta de Python (# em vez de //), e isso impede congelar qualquer .py de research/ em bundle: medido na montagem de T-148

## O que esta errado

`research/ferramentas/lib/metadata.js` reconhece cabecalho de codigo **so** na forma
`// research-meta` (constante `RX_RESEARCH_META`, linha 149). Python comenta com `#`, entao
todo `.py` sob `research/` que carregue o bloco `# research-meta` exigido por
`research/schemas/cabecalho.schema.md` devolve `metadata.id` nulo, e `resolveSources` de
`montar-contexto.js` o classifica como `propriedade nao resolvida`.

**Medido na montagem de `T-148`** (2026-09-04): os dois geradores de
`LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA` —
`research/labs/unificacao-fine-structure-alpha/codigo/espectro-squarefree-gamma-meio.py` e
`espectro-k-livre-gamma-sobre-k.py` — foram recusados como arquivo e caíram em
`Referencias nao resolvidas`
(`research/tarefas/T-148/bundle/prova-contexto.md`, secoes `Exclusoes` e
`Referencias nao resolvidas`). O bundle so ficou executavel porque a montagem transcreveu os
bytes verbatim no `ANEXO A` das instrucoes, com `sha256` pinado antes de qualquer medicao.

Nao ha conflito de propriedade real: os dois arquivos nasceram em `research/` em 2026-09-04,
tem uma unica versao commitada (`adaa9b61`) e nao existe copia concorrente na raiz legada.

E a mesma familia de `OP-141` (front matter `---` nao lido em `.js`) e de `OP-197` (prosa
comentada depois do cabecalho em `.c`), com um terceiro caractere de comentario. O acervo tem
`.py` em `research/evidencias/` e em `research/labs/*/codigo/`, logo o alcance nao e uma tarefa
so: **nenhuma tarefa cujo objeto seja codigo Python de `research/` pode ser montada pela porta
normal.**

## O menor conserto

Generalizar `RX_RESEARCH_META` para os prefixos de comentario ja usados no acervo (`//` e `#`),
sem editar arquivo cientifico nenhum — a mesma saida (a) que `OP-197` escolheu. Um ato, num
arquivo de ferramenta, com o teste de regressao apontando para os dois `.py` acima.
