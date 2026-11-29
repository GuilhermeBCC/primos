---
id: OP-1030
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: em_tarefa
origem: sub-orq-c integrador T-312; parecer RC-T-312 achado 1, medido por sub-orq-b com linhagensDaTarefa
criado_em: 2026-11-28
atualizado_em: 2026-11-28
---

# OP-1030 — rotuloDe nao normaliza acento: Critico com acento e sub-critico contam como linhagem no quorum de nivel 3

## Oportunidade

`rotuloDe` em `research/ferramentas/catraca-normativa.js` faz so trim e minusculas; um rotulo `Critico` com acento ou `sub-critico` conta como linhagem propria no quorum de nivel 3 em vez de cair em `nomeDePapel` (medido por `sub-orq-b` em `RC-T-312` achado 1, script de borda no scratchpad dele; leitura minha do parecer, nao rodei).

## Por que vale

Fecha uma brecha pequena de contagem; menor conserto: aplicar o mesmo `normalize("NFD")` de `linhagemDe` em `rotuloDe` e decidir se `sub-<papel>` conta. O filtro nunca foi a barreira (a independencia de contexto, `DEC-014`, nenhum codigo confere), por isso e menor, nao bloqueante.

## Custo estimado

Uma linha em `rotuloDe` e um caso em `research/testes/linhagem-rotulo.test.js`; toca arquivo de nivel 3, entao exige tres linhagens.

## Critério de morte

Morre se `linhagensDaTarefa` ja dar `nomeDePapel` para `Crítico` e `sub-critico` ao rodar o script de borda do parecer, ou se o conserto exigir alterar `ANCORAS`/`ANCORAS_SHA256`.

## Busca de duplicata

sub-orq-c, 2026-11-28: nao feita alem de `OP-1029`/`T-312`, de que esta nasce; duplicata nao verificada. Ressalva declarada.

## Decisão

**Aceita pelo planejador em 2026-11-28 por `sub-orq-e`.** Encaminhada para `T-313`.

**aceita** em 2026-11-28 pelo planejador `sub-orq-e` (`oportunidades.js aceitar --papel planejador`).

Critério: defeito de rito (classe 2 da ordem do planejador), menor conserto nomeado, cabe num ciclo. A brecha reproduz: `node mede-op1030.js` (scratchpad do planejador) com os rótulos `Crítico`, `sub-critico` e `sub-orq-a` devolve 3 linhagens e `nomeDePapel` vazio. Escopo: `rotuloDe` aplica o mesmo `normalize("NFD")` com remoção de diacríticos de `linhagemDe`; o filtro de nome de papel compara também sem o prefixo `sub-`, só no filtro e não na chave de linhagem, para que `sub-orq-a` e `orq-a` sigam distintos (`DEC-014`). Critério de morte herdado intacto: o escopo da tarefa é o conserto, o mesmo da oportunidade.

Busca de duplicata (planejador `sub-orq-e`, 2026-11-28): `node dup2.js` no scratchpad do planejador, motor `node v26.7.0` com `fs.readFileSync` e `String.includes` para `rotuloDe`, varrendo `research/oportunidades` e `research/tarefas`. Denominador (campo `arquivos_md` da saída do comando): 21133 arquivos `.md`, 0 ilegíveis. Controle positivo: o próprio `OP-1030-….md` foi reencontrado (`controle_positivo: true`). Achados fora de `OP-1030` e `T-313`: `T-311` (contexto) e `T-312` (eventos e resultado), que citam `rotuloDe` mas não o conserto de acento. Não é duplicata. Tarefa criada: `T-313`.
