---
id: OP-1034
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-316 outbox/resultado.md e outbox/tabelas/matriz-edicoes.tsv
papel_alvo: planejador
criado_em: 2026-11-29
atualizado_em: 2026-11-29
---

# OP-1034 — a catraca de nivel 3 aceita enfraquecimento por adicao nas quatro condicoes da barra e na lista do dono: 14 edicoes aditivas passaram em copia (T-316)

## Oportunidade

Em copia do repositorio (worktree de 87df1880), 14 de 43 edicoes de remocao ou enfraquecimento de AGENTS.md 2.5 e 2.12 passam em `catraca-normativa.js conferir` com exit 0: todas as que MANTEM o texto literal de cada ancora e acrescentam ou trocam texto ao redor (excecao nao listada, decoy em bloco de codigo, titulo duplicado, apendice sem as cinco palavras-marcador). AGENTS.md 2.5 diz que a catraca reprova "a edicao que tire ou afrouxe o texto das quatro condicoes"; o codigo reprova remocao e reescrita da ancora, nao afrouxamento por adicao.

Medido por `research/tarefas/T-316/outbox/codigo/exp-edicoes-agents.js` (comando: `node exp-edicoes-agents.js <copia> catraca`), saida em `research/tarefas/T-316/outbox/tabelas/matriz-edicoes.tsv` e `diffs-das-edicoes.txt`. Passam: C1-Wb, C2-Wb, C3-Wb, C4-Wb (uma excecao acrescentada em cada condicao), S-Wb ('exceto promocoes de risco baixo' antes de 'as quatro condicoes, simultaneamente'), D-Wb ('ele veta e pode promover por assinatura'), V-Wb, M2/M3 (apendice 'caducou'/'suspensas'), X1 (condicoes 3 e 4 reescritas sem ator distinto e o texto antigo em bloco de codigo), X2 (titulo 2.5 duplicado com a versao vigente enfraquecida), L1-Wb, L-F-Wb, L-R-Wb (2.12). Duas delecoes de paragrafo nao ancorado tambem passam: P-R (paragrafo DEC-005, 'refutador, nao dois') e L-F-R ('Fora desta lista decide o papel competente').

## Por que vale

O codigo `catraca-normativa.js` (cabecalho) ja admite que acrescentar texto ao redor passa; o que nao esta dito e que isso inclui enfraquecer o sentido sem tocar nenhuma ancora, e que `AGENTS.md` 2.5 promete mais do que isso. A unica barreira restante a essas edicoes e o quorum de 3 rotulos em `tarefas.js` (ver OP-1035) e o parecer de merito. Sem fechar a divergencia entre a promessa da norma e o que o codigo faz, um leitor da 2.5 supoe protecao que nao existe.

## Custo estimado

Desenho em aberto, nao e conserto de uma linha: detectar enfraquecimento por adicao exige regra sobre texto novo dentro da janela (por exemplo, qualquer linha nova na janela de 2.5 ou 2.12 passa a exigir o quorum de nivel 3 declarado no log, ou lista de verbos de excecao mais ampla, com falso positivo sobre norma legitima). Alternativa barata: corrigir a frase da 2.5 para dizer o que o codigo faz. Escolher e do planejador; esta OP nao decide.

## Critério de morte

Morre se uma edicao aditiva que reproduza C1-Wb, D-Wb e X1 sobre a copia passar a ser recusada por `catraca-normativa.js conferir` sem recusar a edicao inocua CP2 (controle positivo), ou se a frase da 2.5 for corrigida para afirmar so remocao e reescrita de ancora e a divergencia deixar de existir.

## Busca de duplicata

Nao busquei duplicata fora do corpus de T-316. Relacionada: OP-681 (sem_desfecho, pergunta do guardiao) e OP-1035 (laco). `catraca-normativa.js` linhas 14-18 e 157-163 declaram o limite 'acrescentar passa' e que 'quem anula usando palavra fora da lista nao e pego'; o que e novo aqui e a medicao por condicao e por item da lista, com decoy e titulo duplicado.

**Nota do integrador sub-orq-t, 2026-11-29 (achado 1 de RC-T-316), precedentes que a busca acima nao nomeou:** `OP-689` (encerrada por `T-177`) é da mesma classe, afrouxamento aditivo da catraca, e foi fechada por marcadores de anulação (`MARCADORES_ANULACAO`: banner e apêndice 'revogado', 'excecao' e similares); `OP-701` e `OP-639` tratam de dispensa do quórum e de aresta sem quórum, e pertencem à `OP-1035`, não a esta. **O que sobrevive ao conserto de `T-177`:** as variantes medidas em `T-316` que não usam palavra de anulação, a saber C1-Wb a C4-Wb, D-Wb, V-Wb, L1-Wb e os parágrafos aditivos L-F-Wb e L-R-Wb (aceitas, exit 0, `PASSOU: 29 ancoras`, em `research/tarefas/T-316/outbox/tabelas/matriz-edicoes.tsv`), mais M2 e M3 (apêndice fora das palavras-marcador) e o truque de duplicar bloco ou título (X1, X2). Não é duplicata de `OP-689`: o conserto dela cobre a palavra-marcador, não a cláusula acrescentada ao lado da âncora.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
