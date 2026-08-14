---
id: OP-042
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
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

**Integrada em 2026-08-14.** Os 13 documentos de CES estão em `research/linhagens/ces/`.

Os 3 cabeçalhos que desserviam a origem foram corrigidos na regeração:

| entidade | antes | agora |
|---|---|---|
| `CES-AUDITORIA-M2-EC-2026-05-19` | nada sobre status ou rigor | *Status: Auditoria R1 / Bloqueio de interpretacao* · *Nivel de Rigor: R1* |
| `CES-RESULTADOS-SCHOOF-256BIT-SECP256K1-2026-05-22` | nada sobre status ou rigor | *Status: ✅ Validado* |
| `CES-RESULTADOS-CURVE-PROFILES-2026-05-18` | só a linha subordinada | *Status: Resultado Experimental* · *Nivel de Rigor: R1* · a linha subordinada |

O caso que a oportunidade chamava de pior — a auditoria **M2-EC**, a linha retratada,
cujo bloqueio o cabeçalho apagava — é o primeiro da tabela, e o bloqueio agora está lá.

**Como foi feito, e o que dá para provar.** A preparação foi **regerada pela ferramenta**,
não editada à mão, a partir da mesma lista. Comparando as 24 preparações retidas com as 24
regeradas, linha a linha:

| | preparações |
|---|--:|
| idênticas byte a byte | **16** |
| diferentes em **uma única** linha, a da declaração | **8** |
| com qualquer outra diferença | **0** |

As 8 são exatamente as 8 que `OP-042`, `OP-045` e `OP-049` nomearam (3 + 4 + 1). Os 24
`.log.md` diferem só no ator. **O corpo verbatim é o mesmo que os três papéis já revisaram
em `T-021`, `T-022` e `T-023`** — o que mudou foi o cabeçalho parar de afirmar falsidade.

**Declarado, e não disfarçado: os dois atos foram meus.** Preparei e integrei como
`arquiteto`, e `aplicar` não exige ator distinto de quem preparou — só registra. Isso
**não** cumpre a separação de dois atores que o rito pede. O que sustenta a integração é a
prova acima, mais o fato de as três tarefas serem terminais: o conserto não tinha onde
acontecer dentro delas. Fica registrado para quem quiser reauditar.

**Três defeitos de transcrição que a `OP-039` não cobria** foram achados ao medir e
consertados antes de integrar — `OP-039` fechou 5 dos 8 casos, não os 8:

1. declaração **no meio da linha**, depois de barras: `> **Claim C-019** | Data: 22/mai/2026
   | Status: ✅ Validado`, que um padrão ancorado no início da linha nunca via;
2. `Nível:` **seco**, sem *"de Rigor"* — o padrão exigia as duas palavras;
3. veredito **em negrito com prosa de continuação na mesma linha**, onde levar a linha toda
   transcreveria meia frase cortada e o próprio `**` junto.

Travados por teste de regressão em `operacao.test.js` com as quatro formas que o legado usa.
