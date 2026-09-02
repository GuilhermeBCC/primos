---
id: Z-044
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/retrospectiva.js
origem: manual
ator_fechamento: auditoria-externa
criado_em: 2026-09-02
atualizado_em: 2026-09-02
---

# Z-044 — consertar os cinco defeitos que a revisao adversarial achou em Z-043: parser de medidas, oportunidade emitida sem criterio de morte, dois papel_alvo errados, laco sem try catch e o teste que e grep de fonte

## O que esta errado

Os cinco estao no motivo do item, medidos pela revisao adversarial de `1c3e62a8`. O que a lista acima nao diz, e importa para a ordem do conserto: **(1) e (2) sao muros em serie**. O conserto de `Z-043` derrubou o primeiro muro (`classe` ausente) e revelou o segundo (`secoes.morte` ausente); enquanto (2) estiver de pe, ligar a emissao produz oportunidade que `planejar.triar` recusa na entrada. E **(1) precede tudo**: sem o parser certo, `pioraram` e `melhoraram` sao sempre vazios, o achado novo nunca dispara, e qualquer limiar calibrado sobre eles e ficcao.

## O menor conserto

Um ato, cinco pontos, nesta ordem.

1. **Parser:** `medidasAnteriores` passa a usar `matchAll` e a tomar a **ultima** ocorrencia do marcador, que e a que a ferramenta grava; a prosa de exemplo deixa de ser capturada. Sem isto nada mais neste item tem efeito observavel.
2. **Criterio de morte:** `emitir` passa `secoes.morte` com a medicao que faria a tarefa derivada falhar, derivada do proprio achado (a medida volta abaixo do limiar que a disparou). Verificacao: aplicar `planejar.triar` a uma OP emitida em sandbox e exigir que ela NAO seja recusada.
3. **Papel:** `bloqueios-abertos` e `funil-de-pesquisa-seco` passam para `diretor`, com a razao escrita no codigo e citando `OP-566`.
4. **`try/catch` por item** no laco, empurrando `{chave, motivo}` para `ignoradas`: um achado defeituoso deixa de derrubar os demais.
5. **Teste de comportamento:** o portao de `papel_alvo` deixa de ser grep do texto-fonte e passa a iterar o retorno de `achados(...)` com uma medida real, conferindo o campo no objeto e contra `research/governanca/papeis/`. Corrigir tambem a fixture de `passivo-crescendo` para a forma que `medir()` realmente devolve (`pulso.hipoteses_testadas` e Array, nao numero), senao o `doesNotThrow` e vacuo.

**Limiar:** com (1) consertado, `pioraram` passa a ter valor. Medir os pares reais ANTES de fixar o numero, e excluir do gatilho as chaves colineares — criar uma unica oportunidade de defeito sobe `op_abertas` **e** `def_<classe>`, entao o menor evento do sistema ja satisfaz um limiar de duas.

**Verificacao:** os quatro testes de Z-043 continuam passando; os novos falham contra o codigo de hoje; `npm test` e `validar.js` verdes; e um dry-run de `emitir` com `deps.criar` injetado mostrando que a OP emitida sobrevive a `planejar.triar`.
