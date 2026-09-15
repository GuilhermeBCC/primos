---
id: OP-482
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-115 (PROP-T-115, confirmada por agente-3)
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-482 — artefato outbox/codigo/*.js congelado sem interface obriga a proxima tarefa a copiar funcoes a mao

## Oportunidade

Artefato `outbox/codigo/*.js` congelado sem `module.exports`, com `main()` chamado no topo de
nivel e com caminhos relativos ao proprio bundle, nao pode ser reusado por `require` pela tarefa
seguinte da linhagem, que e obrigada a recopiar as funcoes a mao.

## Por que vale

Medido: `research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js` tem **zero** ocorrencias de
`module.exports` (conferido por `grep -c` em 2026-08-26), chama `main()` no topo de nivel, e o
`carregarCadeiaCongelada` dele le `bundle/instrucoes.md` por caminho relativo ao proprio arquivo
— que em outro bundle nao existe. T-115 teve de copiar **19 declaracoes** a mao e, para que a
copia fosse auditavel, escrever uma funcao `conferirVerbatim` que extrai cada declaracao dos dois
arquivos e compara string a string.

Isso funcionou (19 de 19 identicas, e a **primeira execucao reprovou** e pegou dois blocos de
comentario perdidos — `RES-T-115` secao 2.1), mas e trabalho que nao deveria existir. O mesmo
custo reapareceu na propria revisao critica de T-115: `agente-3` precisou avaliar o arquivo em
`vm` com o `main()` neutralizado para extrair `medirGrade` e conferir as series `s(W,t)`.

**Nao e defeito de T-114:** o papel autoriza `outbox/codigo/*.js` sem exigir forma, e o executor
cumpriu o que lhe foi pedido. O que se perde ao nao fazer: cada tarefa da linhagem recopia, e cada
copia e uma chance de divergir em silencio.

## Custo estimado

Muito baixo por artefato — exportar as funcoes puras e por o `main()` atras de
`require.main === module` e uma linha. O custo real e a decisao de fluxo sobre o que o papel
exige de saida opcional, que e do `diretor`.

## Critério de morte

Se a proxima tarefa da linhagem (T-116, que mede `C1` sobre `A(W)` com o mesmo instrumento)
conseguir reusar `perturbar-argmax.js` por `require` com o `sha256` conferido **sem** recopiar
declaracao nenhuma, entao a convencao nao e necessaria e a oportunidade morre. Se ela recopiar, a
convencao esta faltando.

## Busca de duplicata

Nao ha oportunidade aberta sobre a forma dos artefatos `outbox/codigo/`. `OP-445` e sobre a porta
`artefatoOutboxConcluida` recusar artefato de tarefa bloqueada — e sobre elegibilidade da fonte,
nao sobre a interface dela.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-09-01.** A transição para `resultado_entregue` agora inspeciona todo
`.js` diretamente em `outbox/codigo`: a entrega é recusada com `CODIGO_SEM_INTERFACE` se não
exportar interface CommonJS ou se o executável não proteger `main()` com
`require.main === module`. O portão atua apenas sobre entregas novas; artefatos históricos
permanecem como foram publicados.

A regressão exerce as três fases: sem exportação é recusado, exportação com `main()` solto é
recusada, e módulo exportável com guarda é aceito.
