---
id: OP-481
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: T-115 (PROP-T-115, confirmada por agente-3)
papel_alvo: agente-cientifico
criado_em: 2026-08-26
atualizado_em: 2026-08-30
---

# OP-481 — OP-093 tem uma terceira camada de escape: o parser de string do proprio JavaScript come a barra invertida de termo LaTeX, sem aviso

## Oportunidade

Escrever um termo LaTeX como literal de string JavaScript no script do portao de precedencia faz
o **proprio parser do JavaScript** descartar a barra invertida sem erro nem warning, porque barra
seguida de caractere que nao inicia sequencia de escape valida e removida em silencio — e essa e
uma terceira camada de escape, alem das duas que `OP-093` e a montagem de T-114 ja mediram.

## Por que vale

Medido na montagem de T-115, antes do conserto: o termo LaTeX de maximo casava **3** vezes (como
`max`) em vez de 2, o de sigma casava como `sigma`, e o de theta virava TAB seguido de `heta` e
casava **zero**. Os 16 resultados LaTeX eram artefato da camada de escape, e um relatorio
negativo deles seria negativo **por construcao** — exatamente o defeito que `OP-074` nomeia.

O conserto que funciona esta em `research/tarefas/T-115/manifesto-montagem.md` secao
"Proveniencia": construir a barra em tempo de execucao por `String.fromCharCode(92)`, concatenar,
e imprimir no relatorio o codigo do caractere mais a lista efetiva por `JSON.stringify`, para que
o negativo seja auditavel. Depois do conserto o termo de maximo volta a casar 2 vezes na linha
157, batendo com a medicao independente de T-114.

O que se perde ao nao fazer: a varredura LaTeX do portao e silenciosamente inutil em qualquer
montagem que escreva os termos como literal JS — que e a forma natural de escreve-los —, e cada
montagem futura reencontra a camada ou publica um negativo falso.

## Custo estimado

Baixo por montagem (as tres linhas do conserto ja existem e estao testadas), mas recorrente: o
custo real e o de escrever a receita uma vez no papel `agente-cientifico`, para que ela deixe de
ser redescoberta a cada rodada.

## Critério de morte

Se, com os termos escritos como literal JS **sem** o conserto, a varredura devolver as mesmas
contagens que com `String.fromCharCode(92)`, entao a terceira camada nao existe e o achado e
artefato da montagem de T-115. Medido: 3 casamentos contra 2 no termo de maximo, e 0 contra o
esperado no de theta.

## Busca de duplicata

`OP-093` (primeira camada, grafias LaTeX perdidas na varredura) e a montagem de T-114 (segunda
camada, o shell do `node -e`) sao as duas ja registradas. Esta e a terceira e nao esta coberta por
nenhuma das duas: as duas primeiras sao sobre o que a lista contem e sobre o shell, esta e sobre
o parser da linguagem.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
