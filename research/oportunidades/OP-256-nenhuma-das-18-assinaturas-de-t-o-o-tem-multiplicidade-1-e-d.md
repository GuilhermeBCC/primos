---
id: OP-256
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: T-076 (proposta 2 do executor agente-2, aceite por agente-3)
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-076/outbox/propostas.md@7d9c462ce020
  - research/tarefas/T-077/outbox/codigo/analise.js@06a1bc9df9fa
atualizado_em: 2026-08-20
---

# OP-256 — nenhuma das 18 assinaturas de T_O/|O| tem multiplicidade 1 e D1, D2 e D3 dao contagem identica nos 8 grupos: nenhuma assinatura e negativo nem multiplo racional de outra

Proposta 2 da `outbox/propostas.md` de `T-076`, escrita pelo executor `agente-2` e **aceite**
por `agente-3` (`revisor-critico`). `propor.js confirmar` não cria oportunidade — só registra
o encaminhamento —, então o corpo abaixo transcreve o que o executor mediu, com a conferência
independente do revisor.

## Oportunidade

A distribuição das 18 assinaturas de `W = T_O/|O|` sobre as 571 órbitas **não tem cauda**:
`assinaturas_com_multiplicidade_1 = 0 de 18`, e a menos frequente aparece em 5 órbitas.
Multiplicidades completas, medidas pelo revisor:
`5,6,7,9,9,9,10,12,24,24,29,30,37,46,54,62,90,108`.

E as três definições declaradas antes de medir — `D1` (tupla exata), `D2` (a menos de sinal
global) e `D3` (projetiva, razão exata reduzida) — dão **contagem idêntica nos 8 grupos**, o
que só acontece se nenhuma das 18 for o negativo de outra nem múltiplo racional de outra.
`D3` foi testada contra entrada sintética e não é degenerada.

## Por que vale

São duas regularidades exatas sobre inteiros congelados, e nada no bundle previa qualquer
das duas. O ganho é registrá-las **antes** que alguém as redescubra como surpresa — foi o que
aconteceu com a divisibilidade `|O| \| T_O` em `T-075`, tratada como estranheza até `OP-250`
mostrar que era identidade. O que se perde ao não fazer é pagar de novo esse ciclo.

## Custo estimado

Nulo para registrar (os números já estão medidos e reproduzidos). Qualquer explicação de
**mecanismo** — por que 18 e não outro número, por que nenhuma multiplicidade 1 — é tarefa
separada e cara, e não está pedida aqui.

## Critério de morte

Falha se, ao estender a medição a primos fora dos 7 do gate, alguma assinatura passar a ter
multiplicidade 1 — o que mostraria que a ausência de cauda é artefato do número de
coordenadas e não regularidade. Falha também se `D2` ou `D3` divergirem de `D1` em algum
grupo sob essa extensão, porque então "nenhuma é múltiplo racional de outra" era enunciado
sobre os 7 primos e não sobre o objeto.

Nota do revisor: ao contrário do critério da proposta 3 (ver `OP-254`), este é satisfazível —
acrescentar coordenadas **pode** partir uma classe de multiplicidade 5 em singletons, e
**pode** separar `D3` de `D1`. A direção da monotonia aqui trabalha a favor do teste.

## Busca de duplicata

Medido pelo executor em `scratchpad/T076/analise.js`; reproduzido de forma independente pelo
revisor em `scratchpad/RC-T076/check.js` (parser e agrupamento próprios), com acordo em todos
os valores.

Fila: `OP-239` mede que a forma fechada vale para 24 e não 29, e `OP-236` disputa o recorte —
nenhuma toca multiplicidade nem equivalência projetiva. Não é duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
