---
id: OP-189
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-046, proposta 2 do executor, confirmada por agente-1 em RC-T-046
papel_alvo: revisor-critico
criado_em: 2026-08-19
medido_em:
  - research/tarefas/T-046/bundle/arquivos/research/governanca/protocolos/melhoria-continua.md@2d7584ef7c63
atualizado_em: 2026-08-27
---

# OP-189 — nenhuma projecao de retrospectiva registra QUAL dos quatro itens do gatilho de melhoria-continua.md secao 1 disparou a emissao

## Oportunidade

Nenhuma das projecoes de retrospectiva emitidas registra qual dos quatro itens do gatilho
de `melhoria-continua.md` secao 1 disparou a emissao.

## Por que vale

Medido em RES-T-046 secoes 2 e 5, reconferido em RC-T-046 por varredura de `periodo` e
`terminais` nas seis projecoes congeladas: nenhuma nomeia item de gatilho. Consequencia ja
medida: nao foi possivel excluir que as emissoes de 08-16 (6 terminais) e 08-18 (7
terminais) tenham cruzado um dos outros tres itens (3 devolucoes, 1 bloqueante reincidente,
1 trava de norma/ferramenta), e a alternativa ficou aberta na entrega. Ao nao fazer: toda
medicao futura sobre o gatilho herda a mesma ambiguidade, e a retrospectiva nao pode ser
auditada contra a propria regra.

## Custo estimado

Pequeno. Uma linha na secao de pulso nomeando o item cruzado e o numero que o cruzou.

## Critério de morte

Emitir uma projecao e ler sua secao de pulso: se ela nao nomear qual item do gatilho
disparou e com que numero, o conserto falhou.

## Busca de duplicata

Buscado por `gatilh`, `pulso` e `retrospectiv` na fila. Distinta de OP-188, que trata da
ausencia da checagem; esta trata da ausencia do REGISTRO de qual item disparou, que
permanece necessaria mesmo depois de OP-188 consertada.

## Decisão

**Encerrada em 2026-08-27, absorvida pelo conserto de `Z-005`.** `retrospectiva.js`
registra na projeção cada item cruzado com `chave`, número, limiar e texto, além da marca
estruturada `<!-- gatilho chave=numero -->`; emissão forçada declara explicitamente que não
houve gatilho. O teste do critério desta oportunidade foi executado por
`node --test --test-name-pattern "Z-005|OP-268" research/testes/operacao.test.js`: as duas
regressões de `Z-005` passaram, e o lote terminou com **3/3**, zero falhas.
