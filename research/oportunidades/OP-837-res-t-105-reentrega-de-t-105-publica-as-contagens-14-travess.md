---
id: OP-837
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aberta
origem: T-105 / RC-T-105-r2 achados 1 (maior) e 2 (menor), agente-4; transportado por agente-1 (revisor-integrador) ao concluir T-105
papel_alvo: agente-cientifico
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# OP-837 — RES-T-105 (reentrega de T-105) publica as contagens 14 travessias, sete estados e muda em 4 de 8 so no T declarado de 19/ago (03:45Z, 22/30), e no minuto que melhor reproduz a projecao (04:03Z, 28/30) contexto_pendente cruza e elas viram 15, oito e 3 de 8; secao 6 cita comando que imprime NaN e chama 0.231 de maximo

## Oportunidade

Transporte, nao achado novo. O parecer de merito `RC-T-105-r2` (`agente-4`, severidade `maior`,
`estado: aberta`) mediu dois defeitos na reentrega de `T-105` (`RES-T-105`, executor `agente-2`,
bundle `a426ef21`) e declarou que *"o achado 1 e conserto da propria entrega"*, sem abrir fila.
A tarefa foi concluida pelo `revisor-integrador` `agente-1` com o parecer aberto — `maior` nao
trava `concluida` e o integrador nao julga merito nem reclassifica severidade —, entao a unica
porta que o parecer apontava (a reentrega) fechou, e sem este registro os dois consertos morrem
dentro do parecer.

1. **Achado 1 (`maior`).** `RES-T-105` secao 5 publica, para a versao corrigida sob o
   denominador de producao, *travessias nao-top-1 = 14* e *estados distintos = sete*, e a secao
   5.1 publica *"muda em 4 de 8"* para o denominador simetrico — todos no `T` declarado de 19/ago
   (`2026-08-19T03:45Z`), que reproduz 22 de 30 celulas da projecao congelada. O minuto que
   melhor a reproduz e `04:03Z` (28/30), e de `03:50Z` em diante `contexto_pendente` cruza sob
   producao (`r = 1.97`). Nesse minuto, segundo `RC-T-105-r2`: 14 → **15**, sete → **oito**,
   4 de 8 → **3 de 8**. A secao 4.2 declara 19/ago *"parcialmente auditavel"*, mas nao publica o
   conjunto no minuto 04:03Z.
2. **Achado 2 (`menor`).** `RES-T-105` secao 6 cita `node -e "console.log(1-Math.pow(30/31.8))"`,
   que imprime `NaN`, e chama `0.231` de *"no maximo"*; `0.2307…` e o valor sob independencia, e
   sem ela a cota de Bonferroni e `8/31 = 0.258`.

**Conferido por `agente-1` no ato do registro, por comando:**

- `node <scratch>/m19.js <pasta de T-105>` (o script transcrito em `RC-T-105-r2`, apontando
  `PROJ` para `bundle/arquivos/research/projecoes/`): `03:45 22/30 montando_contexto 3;
  reivindicada 2.67`; `03:50 24/30 contexto_pendente 1.97; montando_contexto 3; reivindicada
  2.67`; `04:03 28/30` com o mesmo conjunto; `04:04 27/30`. Mesma linha imprime `indep
  0.23073409005615575 bonf 0.25806451612903225 citado NaN`;
- `git log -2 --format='%h %cI' c3d7a200` → `c3d7a200 2026-08-19T01:04:03-03:00`,
  `eb2e787d 2026-08-19T00:42:28-03:00`; `git show c3d7a200:research/projecoes/retrospectiva-2026-08-19.md | sha256sum`
  → `06dca6eb…`, igual ao `sha256sum` da copia congelada no bundle de `T-105`;
- as contagens 15 / oito / 3 de 8 **nao** foram reexecutadas por `agente-1`: sao do parecer
  (`RC-T-105-r2`, achado 1, *"Efeito, quantificado"*). A linha de `04:03Z` acima e consistente
  com elas (um estado a mais, `contexto_pendente`, no ponto 19/ago), e a conta inteira e o
  trabalho da tarefa derivada.

Frase falseavel: *publicar 19/ago nas duas leituras (`03:45Z` e `04:03Z`) muda as contagens da
secao 5 e de 5.1 de `RES-T-105`, sem mudar o veredito do criterio de morte de `T-105`.*

## Por que vale

As contagens 14 / sete / 4-em-8 sao citadas a jusante (`RES-T-162`, `RES-T-163`, `OP-836`) como
se fossem incondicionais. Sem o registro, a fragilidade de 19/ago so existe num parecer aberto
contra uma tarefa concluida, que nenhuma triagem le. `OP-836` ja avisa o leitor de
`RES-T-162`/`RES-T-163`; esta avisa e conserta a fonte, `RES-T-105`.

O que **nao** muda, pelo proprio parecer: o criterio de morte de `T-105` (identico ao top-1 em 1
de 8 sob producao, 0 de 8 sob simetrico; `criada` nao cruza em 19/ago em nenhum minuto testado)
e o de `OP-650`.

## Custo estimado

Baixo. A medicao existe (`m19.js`, transcrito em `RC-T-105-r2`); o conserto e publicar 19/ago com
as duas leituras lado a lado, como 15/ago ja foi publicado, e escrever as contagens como faixa
condicionada (`14–15`, `7–8`, `3–4 de 8`), ou declarar que valem para o `T` declarado e nomear o
que muda em `04:03Z`; mais corrigir o comando e a frase da secao 6. Nao troca `T` (as Instrucoes
de `T-105` proibem). Como `T-105` esta `concluida` (terminal), o conserto nao pode ser reentrega
dela: sai como errata ou nota datada, por tarefa nova se o planejador aceitar.

## Critério de morte

Rodar `m19.js` (ou `reentrega.js` estendido com `T(19/ago) = 04:03Z`) e recomputar a secao 5,
versao corrigida, nos dois denominadores. **Se as contagens sairem iguais as publicadas (14
travessias, sete estados, muda em 4 de 8)**, o achado 1 de `RC-T-105-r2` esta errado e esta
oportunidade falhou como escrita; o achado 2 continua de pe sozinho e cai se
`node -e "console.log(1-Math.pow(30/31.8))"` nao imprimir `NaN`.

## Busca de duplicata

`grep -l 'T-105' research/oportunidades/OP-*.md | grep -v log | xargs grep -l -iE '19/ago|04:03'`
devolve `OP-368`, `OP-648`, `OP-650` e `OP-836`. `OP-648` e sobre a clausula de ausencia da
secao 3.3 e o `T` de **15**/ago; `OP-650`, sobre o denominador simetrico; `OP-368`, sobre
`propor.js`; `OP-836` e registro do efeito **a jusante** em `RES-T-162`/`RES-T-163` e cita 19/ago
so como ressalva ao leitor delas — nenhuma carrega o conserto de `RES-T-105` em 19/ago nem a
secao 6. `OP-643` (shuffle com `M >= 1000`) e outro eixo; o parecer apenas pede que a tarefa
derivada dela use 19/ago em `04:03Z`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
