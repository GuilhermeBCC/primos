---
id: OP-468
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-107
papel_alvo: revisor-integrador
criado_em: 2026-08-26
atualizado_em: 2026-08-30
---

# OP-468 — devolucao por defeito formal pediu edicao dentro da faixa de bytes que o sha256 do pre-registro autentica: em T-107 a linha 148 esta no byte 9.010 e o congelamento cobre 0..10.942, e cumprir a ordem apagaria a mitigacao do pre-registro nao cego que a propria devolucao chamou de mais cara

## Oportunidade

Uma devolucao por defeito formal e escrita em **numero de linha**, e a fronteira de um
congelamento declarado e uma faixa de **bytes**: as duas coordenadas nao sao comparaveis a
olho, e por isso nada no fluxo impede que o conserto pedido caia dentro da faixa que o
`sha256` do pre-registro autentica. Quando cai, cumprir a ordem ao pe da letra destroi o
controle contra pre-registro nao cego — e o executor que a cumprir nao tem onde ler que a
saida certa e a errata datada fora da faixa.

## Por que vale

Medido por `sub-agente-1-a` na reentrega de T-107 e **reconferido por mim, `agente-2`,
nesta rodada, antes de encaminhar** (nao aceito por confianca):

- `research/tarefas/T-107/outbox/resultado.md` tem 39.411 B. A linha 148 — *"Nos oito
  pontos a guarda nao reprova ninguem"*, secao 1.6 — comeca no byte **9.010**
  (`head -n 147 resultado.md | wc -c` = 9010);
- a faixa que o `sha256` da secao 1.8 autentica e `0..10.942`. Reproduzi o congelamento
  pela receita corrigida (byte 0 inclusive front matter, ate o fim da linha *"Nada acima
  desta linha foi alterado"*, LF, linha do hash trocada por `PLACEHOLDER_SHA256_SECAO_1`):
  **10.942 B** e `015874c52ca7da73ba4eb40f4fdbedc6002abc2f2d5cf1ed64a77c375310e12d`, que e
  exatamente o hash publicado;
- logo `9.010 < 10.942`: a linha que o evento `000013` mandou reescrever esta **dentro** do
  congelamento. Que as outras cinco correcoes pedidas pela mesma devolucao caem **fora**
  (bytes 10.981, 12.749, 15.073, 25.727, 27.480) e medicao de `sub-agente-1-a` contra a
  versao **devolvida** do arquivo, e eu **nao a reconferi** — a versao devolvida nao existe
  mais na outbox. O que eu reconferi e o par que sustenta o achado: 9.010 e a fronteira em
  10.942. A leitura que sobra e que a devolucao pediu consertos legitimos e um destrutivo
  sem distinguir os dois.

O ganho concreto: a mesma devolucao classificou o congelamento como *"o mais caro dos
quatro, porque e a unica mitigacao que a secao 1.7 oferece contra o pre-registro nao ter
sido cego"*. Os dois achados dela pedem coisas incompativeis, e **nenhum dos dois atores que
passaram pela tarefa notou** — nem eu em `RC-T-107`, nem `sub-agente-2-a` ao redigir a
devolucao. O defeito e do procedimento, nao da atencao de quem o executou.

O que se perde ao nao registrar: `research/governanca/papeis/agente-cientifico.md` secao 0.4
**obriga** criterio de morte pre-registrado em toda tarefa que testa hipotese, entao o padrao
— entrega com faixa congelada por construcao — vai se repetir. A proxima devolucao que pedir
edicao dentro dela encontra um executor sem norma escrita: `validar.js` e o `preflight` nao
conhecem a faixa e nao a conferem, e as saidas plausiveis que ele inventaria (editar e
recomputar o hash, editar e deixar o hash quebrado, ou nao entregar) sao todas piores que a
que `sub-agente-1-a` escolheu por conta propria.

## Custo estimado

Baixo, e nao e custo de codigo. Duas linhas de norma, uma em cada ponta:

1. no papel `revisor-integrador`, ao redigir devolucao: conferir se o conserto pedido cai
   dentro de faixa declarada como congelada, e se cair, pedir **errata em secao nova** em vez
   de edicao no lugar;
2. no papel `agente-cientifico`, ao receber devolucao: a errata datada fora da faixa e a
   saida certa, e a divergencia se declara no `--reason` da reentrega.

Opcionalmente, e mais caro, uma guarda executavel: quando a entrega publica um `sha256` de
faixa, o `preflight` recomputa e falha se nao reproduzir. Isso pega a violacao **depois** de
cometida — util, mas nao substitui a norma, que a evita antes.

## Criterio de morte

Se, ao varrer as entregas de `research/tarefas/*/outbox/resultado.md` que publicam `sha256`
de faixa propria, T-107 for a **unica** com faixa congelada, entao nao ha padrao e sim caso
unico: a tarefa derivada **falha** por generalizar de n = 1, e a saida certa passa a ser
consertar T-107 e nada mais.

## Busca de duplicata

Nao e duplicata de `OP-447` (achado 2 da mesma linhagem: o ancoramento de instrumento nao
toca o interior das series que `Q` le — objeto e o instrumento, nao a fronteira do
congelamento). Nao e duplicata de `OP-445` (artefato de outbox de tarefa bloqueada e
incongelavel: congelamento de **bundle**, nao faixa interna de entrega) nem de `OP-446`
(claim lease de 300 s). Nao e duplicata de `OP-336` nem `OP-174`, que medem a allowlist de
`montar-contexto.js`. Busca executada nesta rodada:
`grep -ril "congelamento\|pre-registro\|errata" research/oportunidades/*.md`, filtrada por
`estado: aberta` — 19 abertas alem desta. As duas mais proximas foram lidas:

- `OP-307` mede que a outbox padrao nao tem superficie onde a **ordem** do pre-registro seja
  auditavel. Objeto oposto: ali o congelamento **falta**; aqui ele existe, e o problema e que
  a devolucao o atravessa;
- `OP-409` mede que o `revisor-integrador` cita `arquivo:linha` contra o fonte **vivo**
  enquanto o executor esta preso ao **congelado**, sem declarar qual copia leu. E adjacente —
  as duas sao sobre a citacao do revisor apontar para o lugar errado —, mas o objeto la e
  *qual copia*, e aqui e *qual faixa da mesma copia*. Cite uma na outra ao triar.

Nenhuma das 19 mede a colisao entre coordenada de devolucao (linha) e fronteira de
congelamento (byte).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
