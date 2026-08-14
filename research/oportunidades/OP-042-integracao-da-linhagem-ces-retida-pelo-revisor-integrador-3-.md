---
id: OP-042
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-021
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-042 — integracao da linhagem CES retida pelo revisor-integrador: 3 de 13 preparados afirmam falsamente sobre a origem, e T-021 ja esta em concluida, entao o conserto nao cabe nela

## Oportunidade

A linhagem CES **nao foi integrada**: os 13 preparados de T-021 passam proveniencia e
fidelidade, mas 3 deles carregam, no cabecalho que a propria ferramenta escreve, uma
afirmacao falsa sobre a origem — e como `aplicar` recusa destino que ja existe
(`preparar-linhagem.js:234`), integrar seria de uma vez so. Preparar de novo, depois de
`OP-039`, e integrar os 13 fecha a linhagem sem gravar a falsidade no canonico.

## Por que vale

Medido por mim (revisor-integrador, `agente-1`), relendo origem e preparado do disco:

- digest completo de 64 hex da origem recalculado hoje bate nos **13/13**;
- corpo verbatim (`dest` termina em `orig`, byte a byte) nos **13/13**;
- nenhum campo epistemologico no front matter nos **13/13**;
- `research/linhagens/ces/` nao existe e `propriedade.md` tem 0 ocorrencias de `CES-`;
- `obsidian/` limpo em `git status`;
- e **3/13** cabecalhos desservem a origem: `auditoria_m2_ec_2026-05-19` (declara
  *Auditoria R1 / Bloqueio de interpretacao* e *R1*) e
  `resultados_schoof_256bit_secp256k1_2026-05-22` (declara *Status: Validado*) recebem
  **"o original declara: nada sobre status ou rigor"**; `resultados_curve_profiles_2026-05-18`
  (declara *Resultado Experimental* e *R1*) recebe uma linha subordinada no lugar.

O caso pior nao e hipotetico: o documento cujo bloqueio o cabecalho apaga e a auditoria
**M2-EC**, a linha retratada. Nao fazer deixa a linhagem CES fora do canonico sem nada na
fila apontando para isso — e T-021 esta em `concluida`, estado terminal, entao o conserto
nao tem onde acontecer dentro dela.

O parecer de conformidade que sustenta a retencao esta em
`research/tarefas/T-021/outbox/parecer-conformidade.md`. A causa da prosa errada e
`OP-039` (aberta); esta OP e o residuo: o que ainda falta fazer depois que aquela for
consertada.

## Custo estimado

Baixa. Uma tarefa de migracao nova para o prefixo CES, com `preparar-linhagem.js` ja
corrigido: preparar (minutos de maquina), revisar e integrar. Encarece se for aberta antes
de `OP-039` fechar — ai o mesmo cabecalho errado volta, e a tarefa se gasta a toa.

## Criterio de morte

Depois de `OP-039` fechada, a tarefa derivada prepara os 13 de novo e mede: se algum dos
3 cabecalhos continuar afirmando **"nada sobre status ou rigor"** contra uma origem que
declara, ou se a transcricao passar a interpretar o valor em vez de copia-lo, a derivada
falhou e a integracao continua retida.

## Busca de duplicata

Li os titulos das 42 OPs da fila e o corpo das candidatas. `OP-039` registra a **causa** (os
padroes do `preparar-linhagem.js`) e `OP-040` o gate de 16 hex; nenhuma das duas
registra que a integracao de T-021 ficou **retida** nem que o conserto nao cabe mais na
tarefa. `OP-030`/`OP-035`/`OP-037` tratam do `despertar --reservar` avancar estado
sem conferir artefato — e o mesmo mecanismo que aqui levou T-021 a `concluida` antes do
ato do integrador, deixando `devolver por defeito formal` e `falhou` sem transicao
possivel; o defeito ja esta registrado la, esta OP so carrega a consequencia.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
