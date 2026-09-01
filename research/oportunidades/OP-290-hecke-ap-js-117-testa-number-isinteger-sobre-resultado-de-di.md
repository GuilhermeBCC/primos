---
id: OP-290
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-061
papel_alvo: agente-cientifico
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-061/bundle/arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/hecke_ap.js@6ece5c5fdbe0
atualizado_em: 2026-08-31
---

# OP-290 — hecke_ap.js:117 testa Number.isInteger sobre resultado de divisao BigInt, que trunca e portanto e sempre inteiro: o ramo de L119 e morto e o numerador impar de L116 devolve valor truncado em silencio, enquanto L188-L196 do mesmo arquivo testa a paridade antes

## Oportunidade

`hecke_ap.js:116` faz `ap_pred = Number((L + 9n * M) / 2n)` com divisao entre BigInt, que trunca; logo `L117` (`!Number.isInteger(Number(ap_pred))`) nunca e verdadeiro e `L119` e ramo morto.

## Por que vale

O comentario de `L118` ("Try a_p = (L - 9M)/2") declara a intencao de tratar numerador impar, e essa intencao nao esta implementada: com `L + 9M` impar, `L116` devolve o valor truncado em silencio em vez de cair no ramo alternativo. `L188-L196`, no MESMO arquivo, testa a paridade antes (`ap_plus % 2n === 0n`) — os dois blocos tratam o caso impar de formas diferentes, e so um deles esta correto. Nao fazer mantem um arquivo que discorda de si mesmo sobre o mesmo caso.

## Custo estimado

Baixo. Uma condicao de paridade em `L117`, e reexecucao do arquivo a `LIMIT = 5000n`.

## Critério de morte

Instrumentar `L116` com um contador de `(L + 9n*M) % 2n !== 0n` e rodar a `LIMIT = 5000n` sobre as seis curvas de `L58-L65`; morre se o contador for `0` em todas (o numerador impar nunca ocorre, e o ramo morto nao esconde caso nenhum). Morre tambem se `hecke_ap.js` nao existir mais no repositorio.

## Busca de duplicata

Buscado em `research/oportunidades/` pelo arquivo e pelas linhas citadas. Nenhuma oportunidade aberta cita `hecke_ap.js:117` nem `Number.isInteger`. `OP-289` cita `L216-L219` — outro bloco.

## Decisão

**aceita.** Conferido em 2026-08-31: o defeito é real e continua presente hoje em
`fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/hecke_ap.js:116-119` — a divisão
é entre `BigInt`, trunca sempre, e `Number.isInteger` em `L117` nunca dispara, exatamente como
a oportunidade descreve. Mesmo arquivo de `OP-289`, mesma raiz do bloqueio: `hecke_ap.js` vive
em `fontes-legadas/`, que é `legacy/` sob raiz durável (`AGENTS.md` linhas 254-298), e
`PAPEIS.md` §7 reserva escrita em `legacy/` ao dono. Não há cópia editável em `research/`.
Nada foi tocado no arquivo. Reabrir se o dono aplicar o conserto (adicionar guarda de
paridade em `L117`) e pedir conferência, ou se `fontes-legadas/` deixar de ser
dono-exclusiva.
