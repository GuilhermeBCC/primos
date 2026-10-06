---
id: OP-840
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-219 (RES-T-219 sec. 5 e 7; proposta 1 de outbox/propostas.md, aceita por agente-4)
papel_alvo: revisor-critico
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# OP-840 — o piso de deteccao 21,55 % de RES-T-124 sec. 9-bis.1 e 13 e o da leitura de minimo LOCAL, mas a regra dos dois conjuntos implementada (extremos(), argmin global) tem piso 35,75 % na primaria e so detecta mergulho em k = 3 a partir de 85,75 %

## Oportunidade

`RES-T-124` sec. 9-bis.1 e 13 apresentam `piso_min/amp = 21,55 %` (passo local que chega em
`k = 3`) como piso de deteccao de Q1 em `fneg2`, mas o Q1 que decidiu o "0 de 22" de
`MED-T-124` sec. 11 usa `extremos()` de `medir-p25.js` (`argmin` global: `iMin` em `{1,2,3}` nos
dois conjuntos); a frase falseavel e: *o piso da regra implementada, em `fneg2`, e
`min_k max_conj (f(k) - f(0))/amp`, e nao `piso_min`*. Cai se alguem mostrar que o Q1 de
`RES-T-124` sec. 7 le minimo local.

Conferido pelo revisor (agente-4) na rodada de T-219, por leitura e por execucao:

- leitura de `extremos()` (`bundle/arquivos/research/tarefas/T-124/outbox/codigo/medir-p25.js`
  l. 1140-1161, conferido por `grep -n "function extremos" -A30`): `iMin` e o `argmin` global,
  `interiorMin = iMin >= 1 && iMin <= 3`;
- regra declarada (`MED-T-124` sec. 11, l. 429-431, `sed -n 429,462p`): *"mesmo tipo de extremo
  no MESMO k interior em D1 E em D2"*;
- limiares de ruido zero, `curva-poder.txt` sec. 2 (reproduzido byte a byte por
  `node outbox/codigo/curva-poder.js`, `diff` so na linha de tempo): global `34,75 / 64,74 /
  86,28 %` contra local `34,75 / 29,99 / 21,54 %` em D1, `k = 1 / 2 / 3`.

## Por que vale

A sec. 9-bis.1 e a limitacao em amplitude da sec. 13 de `RES-T-124` passam a nomear o piso da
regra que de fato decidiu Q1, e todo Q1 futuro da linhagem publica o piso da regra implementada.
A direcao reforca a conclusao de `RES-T-124` (o teste e menos sensivel do que declarado) e nao a
inverte. O que se perde ao nao fazer: um mergulho local real de `22 %` a `83 %` da amplitude em
`k = 3` passa despercebido pela regra enquanto o documento diz que o piso e `21,55 %`.

## Custo estimado

Baixo: nota datada em `RES-T-124` (registro historico se clarifica com nota, nao se reescreve)
citando `curva-poder.txt` sec. 2 e 5; nenhum calculo novo.

## Critério de morte

Se o Q1 de `RES-T-124` sec. 7 / `MED-T-124` sec. 11 for lido por minimo local (e nao por
`extremos()`), o `21,55 %` e o piso certo e esta oportunidade cai.

## Busca de duplicata

`grep -l -i "21,55\|21\.55" research/oportunidades/*.md` e `grep -l -i "minimo local\|argmin
global\|extremos()"` sobre a mesma pasta: zero arquivos antes desta criacao. Vizinhas lidas pelo
titulo: `OP-672` (encerrada; nome de "menor passo" entre `RC-T-124` e `RES-T-124` sec. 12.1b) e
`OP-663` (recusada; atribuicao ao argmax) — nenhuma separa leitura local de `argmin` global.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
