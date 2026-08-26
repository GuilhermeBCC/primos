---
id: OP-394
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-048 (RES-T-048 1), confirmado por agente-2 no parecer RC-T-048
papel_alvo: montador-contexto
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-394 — montar-contexto congela ferramenta sem fechar transitivamente os require dela: o bundle de T-048 traz labs.js sozinho e labs.js:25-27 exige historico.js, metadata.js e tarefas.js, entao o criterio de morte de execucao vira criterio de leitura

## Oportunidade

`montar-contexto` congela uma ferramenta sem fechar transitivamente os `require` dela, entao
uma tarefa cujo criterio de morte manda **rodar** a ferramenta recebe um bundle onde ela nao
carrega.

## Por que vale

Medido em `T-048` §1 e conferido em disco por `agente-2` ao emitir `RC-T-048`:

```
grep -n "ferramentas/" research/tarefas/T-048/bundle/prova-contexto.md
→ uma unica linha: research/ferramentas/labs.js

ls research/tarefas/T-048/bundle/arquivos/research/ferramentas/
→ labs.js

sed -n '25,27p' research/ferramentas/labs.js
→ require("./historico.js"); require("./metadata"); require("./tarefas")
```

O criterio de morte de `T-048` manda **rodar** `labs.js encerrar`; com o bundle sozinho ele
nao carrega, e o criterio de execucao vira criterio de leitura. Nesta rodada a resolucao do
executor foi mecanica (copiar `research/ferramentas/*.js` para uma raiz descartavel) e foi
declarada, mas o executor seguinte pode nao notar e concluir a partir de leitura.

Distinto de `OP-141` (`estado: encerrada`), que media a ausencia **total** de congelamento de
ferramentas por causa do `// research-meta`; aqui a ferramenta **e** congelada e o que falta
sao as dependencias dela.

## Custo estimado

Medio: exige varrer os `require` relativos do que se congela e incluir o fecho transitivo no
plano. O que encarece e o teto de bytes do bundle — fechar transitivamente pode estourar o
limite, e ai a decisao passa a ser de escopo e nao mecanica.

## Critério de morte

Montar um bundle que declare uma ferramenta de `research/ferramentas/` e rodar
`node -e "require('<bundle>/arquivos/research/ferramentas/<x>.js')"` de dentro do bundle: se
o require lancar `MODULE_NOT_FOUND`, a tarefa derivada falhou.

## Busca de duplicata

Buscadas as OPs que citam congelamento de ferramentas e `research-meta`. `OP-141` e
`OP-187`, ambas encerradas, cobrem a capacidade de congelar o arquivo raiz; esta OP era a
continuação direta, referente ao fecho executável dos `require` relativos.

## Decisão

**Encerrada em 2026-08-25, como continuação do grupo `OP-141`/`OP-187`.** O planejador de
contexto agora extrai `require("./...")` estático de cada fonte JavaScript, resolve como o
Node (`arquivo`, extensões JavaScript ou `index.js`), exige `research-meta` e acrescenta a
dependência à mesma fila. Como a fila já elimina caminhos vistos, o processo fecha
transitivamente sem repetir ciclos.

O comando de regressão partiu de `labs.js`, encontrou dez arquivos no fecho — incluindo
`historico.js`, `metadata.js` e `tarefas.js` —, mediu zero dependências sem ID e carregou a
cópia isolada com `require(...)` sem `MODULE_NOT_FOUND`. Builtins, pacotes externos e require
dinâmico permanecem fora deliberadamente: são ambiente ou limitação não inferível.
