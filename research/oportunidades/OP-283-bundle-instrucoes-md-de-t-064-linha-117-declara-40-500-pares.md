---
id: OP-283
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-064 / RC-T-064
criado_em: 2026-08-20
atualizado_em: 2026-08-24
---

# OP-283 — bundle/instrucoes.md de T-064 linha 117 declara 40.500 pares por primo na sonda e a linha 128 registra 60.300 divergencias no mesmo recorte: mais divergencias que pares; a contagem correta e sum_{n=201}^{400}(n+1)=60.300 e com ela os 20 numeros da tabela reproduzem exatos

## Oportunidade

O denominador que `research/tarefas/T-064/bundle/instrucoes.md` linha 117 declara para a sonda de mutantes — *"sonda `n` de 201 a 400, todos os `k` (40.500 pares por primo)"* — esta errado: a faixa tem `sum_{n=201}^{400}(n+1) = (202+401)x200/2 = 60.300` pares por primo, e a linha 128 da propria tabela registra **60.300** divergencias acusadas por `val >= p-1` em `p = 2`, isto e mais divergencias do que pares comparados.

## Por que vale

Medido duas vezes e de forma independente: o executor de T-064 refez a sonda em `outbox/verificacao-kummer-estendida.py` etapa `[2]`, e o revisor-critico (`RC-T-064`) a refez com implementacao propria. Nas duas, os **20 numeros** da tabela da montagem (divergencias e saidas distintas dos quatro candidatos nos cinco primos) reproduzem **exatos**, sem uma unica diferenca, sob o denominador 60.300. Logo o defeito e so o rotulo: as medicoes valem, o denominador declarado nao.

O que se perde ao nao corrigir: o criterio de aceitacao 1 de T-064 exige contagem de pares recomputavel da faixa declarada, e este rotulo nao e. Um leitor futuro que refizer a conta acha divergencia onde nao ha; ou, aceitando 40.500, le a taxa de `val >= p-1` em `p = 2` como 149% em vez de 100%.

## Custo estimado

Minutos. Uma linha de texto em `bundle/instrucoes.md`. O bundle esta congelado por digest, entao o conserto e no gerador da montagem ou numa errata declarada, nao na copia congelada.

## Critério de morte

A tarefa derivada falha se `sum_{n=201}^{400}(n+1)` nao for 60.300, ou se a sonda refeita com esse denominador nao reproduzir os 20 numeros da tabela das linhas 121-129 — e nesse caso o defeito nao e o rotulo e sim a medicao, o que muda o conserto por inteiro.

## Busca de duplicata

Buscado em `research/oportunidades/` por `40.500`, `40500` e `60.300`. Uma unica ocorrencia fora deste documento: `OP-282` linha 28 repete *"sonda `n` de 201 a 400, todos os `k` (40.500 pares por primo)"* e a linha 63 registra as 60.300 divergencias de `val >= p-1` — isto e, `OP-282` **propaga** o rotulo errado sem trata-lo como defeito; o objeto dela e outro (o criterio de morte de T-064 nomear so uma das duas propriedades do controle positivo). Nao e duplicata, e o segundo documento ja contaminado: o rotulo saiu do bundle e entrou na fila de oportunidades. Proposta pelo executor de T-064 em `outbox/propostas.md` (proposta 1), aceita por `agente-2` em `RC-T-064` e encaminhada aqui porque `propor.js confirmar` nao cria oportunidade (ver `OP-150`).

## Decisão

**Encerrada em 2026-08-24 pelo planejador, absorvida pela entrega terminal de `T-064`.**
`research/tarefas/T-064/outbox/resultado.md` secao 4.2 publica a sonda com o denominador correto
de 60.300 pares por primo, e a secao 7.1 demonstra `sum_{n=201}^{400}(n+1)=60.300` e preserva
que as 20 contagens reproduzem. O evento `000016-tarefa-transicao.md` conclui a tarefa.
