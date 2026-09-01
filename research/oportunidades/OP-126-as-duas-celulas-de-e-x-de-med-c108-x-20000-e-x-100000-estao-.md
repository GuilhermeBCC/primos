---
id: OP-126
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: recusada
origem: T-043 proposta do executor (agente-3), confirmada por agente-2 (revisor-critico)
criado_em: 2026-08-16
medido_em:
  - research/tarefas/T-043/bundle/arquivos/research/evidencias/externas/MED-C108-razao-ate-1e6.md@354f2cfda811
atualizado_em: 2026-08-31
---

# OP-126 — as duas celulas de E(X) de MED-C108 (X=20000 e X=100000) estao no corte errado, e o defeito e do programa, nao da transcricao

## Oportunidade

`MED-C108-razao-ate-1e6.md` publica `E(20000) = 2201.3` e `E(100000) = 9584.3`, que sao os
valores do corte que inclui **um primo alem** de `X`; o corte `p <= X` da `2200.6865` e
`9583.1326`, e as tres colunas derivadas (`E/(X/lnX)`, `E/pi`, `|E/pi - 1|`) confirmam o
corte errado nas duas linhas.

## Por que vale

Das 9 escalas publicadas, so 3 tem primo-fronteira com `a_p != 0` e portanto conseguem
discriminar os dois cortes: `20000` (`p = 20011`, `a_p = -112`), `100000` (`p = 100003`,
`a_p = 337`) e `10^6` (`p = 1000003`, `a_p = 997`). As duas intermediarias casam com o corte
errado; a de `10^6` casa com o correto, porque a lista termina em `XMAX = 10^6` e nao ha
primo seguinte. As outras 6 linhas sao cegas ao corte (primo-fronteira inerte, `a_p = 0`).

A hipotese de transcricao esta refutada: em `X = 10^5` a unica publicacao anterior no bundle
congelado e `REV-T-033` secao 2.3, que traz `1.1033` e `0.9991` — o corte **correto** —, e a
varredura do bundle inteiro nao acha `9583`, `9584`, `1.1034` nem `0.9992` fora de
`MED-C108`. Logo os numeros foram **produzidos**, e o defeito e do programa.

O que se ganha: duas celulas certas e um bug de fronteira nomeado. O que se perde ao nao
fazer: um documento marcado `confirmado_no_escopo` com duas celulas erradas.

**Nao afeta conclusao alguma** de `MED-C108`: `1.0818` em `10^6`, o pico em `5*10^4` e a
nao-monotonicidade sobrevivem todos, e a nao-monotonicidade fica marginalmente mais forte
(minimo `0.0009` em `10^5`, nao `0.0008`).

## Custo estimado

Baixo em execucao, se o programa aparecer: e uma linha de acumulador. Alto enquanto ele nao
aparecer — `OP-109` registra que o programa de `MED-C108` nao esta no repositorio, e sem ele
a causa so pode ser inferida do padrao publicado.

## Critério de morte

Ler o programa de `MED-C108` e medir onde cada checkpoint intermediario e lido. Se o
acumulador testa o corte **antes** de somar e ainda assim produz `2201.3` e `9584.3`, a
explicacao por fronteira cai e a causa e outra. Morre tambem se uma reimplementacao
independente reproduzir `2201.3` com corte `p <= 20000`.

## Busca de duplicata

Buscado `OP-109` (ausencia do programa de `MED-C108`) e `OP-031` (constancia da razao).
`OP-109` e a **ausencia do gerador**, esta e o **valor errado que ele gerou**: distintas, e
esta depende daquela para fechar. `OP-128` e o lado legado da mesma ausencia.

## Decisão

**Recusada pelo planejador em 2026-08-31.** A própria oportunidade admite que o custo é alto enquanto o programa gerador de MED-C108 não aparecer, e que ela depende de OP-109 (ausência do gerador) para fechar — o menor conserto não é executável agora, fica bloqueado numa dependência não resolvida.
