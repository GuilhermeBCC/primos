---
id: OP-478
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-053
papel_alvo: agente-cientifico
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-478 — o rotulo pares_(orbita,primo) conta pares (subconjunto,primo): 114.688 = 16.384 x 7 e nao 572 x 7, e o rotulo errado sai do output de gate_orbitas_s1_311.js e entra verbatim na secao 1 de T-053

## Oportunidade

O contador `checados` de `research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js` linha
238 incrementa **uma vez por membro da orbita e por primo** (`for (const s of o.membros) {
checados++; ... }`), mas a linha 239 imprime esse total sob o rotulo
`pares_(orbita,primo)_checados`. Medido: o valor emitido e **114.688 = 16.384 x 7**
(subconjuntos x primos), enquanto pares `(orbita, primo)` existem apenas **572 x 7 = 4.004**.
O rotulo errado atravessa dois artefatos sem que nada o compare com o laco: sai em
`outbox/tabelas/saida_gate_orbitas_s1_311.txt` secao `[PREDICAO_2_W_CONSTANTE_NA_ORBITA]`, e
e copiado verbatim para a tabela da secao 1 de `outbox/resultado.md` — *"114.688 pares
(orbita, primo) conferidos"*.

## Por que vale

A medicao esta **certa e e mais forte do que o rotulo diz**: a predicao 2 (`W_S` constante em
cada orbita, logo `T_O = |O| · W_rep`) foi conferida em **todo** subconjunto contra o
representante da sua orbita, nos sete primos, com 0 violacoes e desvio maximo 0 — nao numa
amostra de 4.004 pares. Nada de numerico muda, e nenhum veredito de `T-053` depende disto.

O que se perde ao nao fazer e roteamento, nao aritmetica. `gate_orbitas_s1_311.js` e o gate
que `T-074` e `T-075` herdam de `T-053` (propostas 5 e 6, confirmadas), e o rotulo viaja com
ele: o proximo executor que reusar o script publica de novo um denominador cuja unidade nao
existe, e um leitor que tome a frase pela letra conclui que 114.688 > 4.004 pares (orbita,
primo) foram conferidos — numero impossivel para uma familia de 572 orbitas em 7 primos.
Corrigir o rotulo na fonte (`checados` -> `pares_(subconjunto,primo)_checados`) resolve o
artefato e todos os seus herdeiros de uma vez.

## Custo estimado

Uma linha em `gate_orbitas_s1_311.js` (o literal do `say` da linha 239) e uma celula da tabela
da secao 1 de `outbox/resultado.md`. O que a torna nao-trivial nao e o conserto: e que os dois
arquivos estao na `outbox/` de uma tarefa **terminal** (`T-053` foi a `concluida` em
2026-08-26), e reescrever outbox de tarefa fechada nao e rota que este fluxo tenha. A saida
barata e o conserto viajar com o script quando `T-074`/`T-075` o copiarem, com esta OP citada
no bundle — nao reabrir `T-053`.

## Critério de morte

Reler `gate_orbitas_s1_311.js` e medir que `checados` NAO incrementa por membro de orbita —
isto e, que o total emitido e de fato `numero_de_orbitas x numero_de_primos`. Se o valor
emitido for 4.004 e nao 114.688, o achado nao procede e esta OP se retira.

## Busca de duplicata

Buscado em `research/revisoes/RC-T-053-*.md` (os dois pareceres de merito da tarefa) e em
`research/oportunidades/` pelas cadeias `114688`, `114.688`, `pares_(orbita` e
`orbita,primo`. `RC-T-053` (maior, resolvida) e `RC-T-053-r2` (menor, aberta) recontam a
predicao 2 pelo numero e nenhuma das duas questiona a **unidade** do contador; nenhuma
oportunidade aberta nomeia o rotulo. `OP-252` toca o mesmo arquivo mas por outro eixo (a
codificacao UTF-16LE que o torna ilegivel a `grep`), nao pelo conteudo do `say`.

## Decisão

Bloqueado. Conferi o defeito na fonte: `research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js`
linha 238 incrementa `checados` uma vez por membro do subconjunto e por primo, e a linha 239
imprime isso sob o rótulo `pares_(orbita,primo)_checados` — rótulo errado, valor certo,
exatamente como a oportunidade mede. Também conferi que **não há hoje nenhum arquivo vivo para
consertar**: `research/tarefas/T-053/` está `estado_operacional: concluida` (outbox imutável
por `agente-cientifico.md` §0.3), `T-074` e `T-075` — as tarefas que "herdam" o gate — também
estão `concluida` e **nenhuma das duas tem cópia própria** de `gate_orbitas_s1_311.js` em sua
`outbox/` (busquei em todo `research/`, só existe a cópia dentro do bundle imutável de
`T-053`). O conserto de uma linha é real e barato, mas não tem onde pousar: a única rota que a
própria oportunidade aponta — "o conserto viajar com o script quando `T-074`/`T-075` o
copiarem" — pressupõe uma tarefa nova que ainda vai copiar o script, e este lote proíbe criar
tarefa ou rodar `planejar.js`. Fica registrada para quando a próxima tarefa da linha vertical
copiar `gate_orbitas_s1_311.js`: corrigir `checados` → `pares_(subconjunto,primo)_checados` no
`say` da linha 239 e na célula equivalente da seção 1 da nova entrega.
