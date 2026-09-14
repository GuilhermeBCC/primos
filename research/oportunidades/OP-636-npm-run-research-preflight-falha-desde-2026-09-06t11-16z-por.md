---
id: OP-636
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: T-108
papel_alvo: zelador
criado_em: 2026-09-06
atualizado_em: 2026-09-14
---

# OP-636 — npm run research:preflight falha desde 2026-09-06T11:16Z por C-020, que nasceu confirmado_no_escopo com rigor R2 (validador exige R3/R4), e o mesmo commit cbb821fd deixou research/migracao/propriedade.md com digest fora do protocolo de historico

## Oportunidade

`npm run research:preflight` esta vermelho desde `2026-09-06T11:16Z` por `research/evidencias/brain/C-020/evidencia.md`, que nasceu `estado_epistemico: confirmado_no_escopo` com `rigor: R2` enquanto o validador exige R3 ou R4; e o mesmo commit deixou `research/migracao/propriedade.md` com digest fora do protocolo de historico.

## Por que vale

**Medido ao rodar o portao de encerramento da rodada de `T-108`**, `npm run research:preflight`
(que chama `research:validate` -> `node research/ferramentas/validar.js`). Saida literal:

```
[AVISO] research/migracao/propriedade.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

**A datacao prova que nao e da rodada que o encontrou.**
`git log -1 --format="%h %ad" -- research/evidencias/brain/C-020/evidencia.md` devolve
`cbb821fd 2026-09-06 11:16:58 -0300`, e `git show --stat` do mesmo commit mostra o arquivo com
**48 insercoes e nenhuma remocao** — ele **nasceu** ali, 3h08 antes de `T-108` reservar a ordem.
O mesmo commit e o ultimo a tocar `research/migracao/propriedade.md`, origem do `[AVISO]`.

**O defeito, no front matter:** `estado_epistemico: confirmado_no_escopo` com `rigor: R2`,
enquanto o validador exige R3 ou R4 para essa combinacao. `legado_status: CONFIRMED`,
`modo_sustentacao: [evidencia_computacional]`. Ou o dossie preparado herdou o `CONFIRMED` do
legado sem herdar o rigor que sustenta essa palavra no vocabulario novo, ou o rigor foi avaliado
como R2 e o estado epistemico nao foi rebaixado junto. **As duas leituras sao consertos
diferentes**, e a escolha entre elas e juizo epistemico, nao de quem so passou pelo portao.

**O ganho concreto:** enquanto isso nao cair, **todo agente que rodar o preflight de
encerramento vai ve-lo falhar por algo que nao escreveu**. `DESPERTAR.md` secao 6 manda, nesse
caso, registrar oportunidade e nao consertar — o que esta certo, mas so funciona uma vez: da
segunda em diante o portao vira ruido, e um portao que sempre falha deixa de ser lido. O risco
real nao e este erro, e o **proximo**, que entrara por baixo dele sem ninguem notar.

**O `[AVISO]` do `propriedade.md` e achado separado e possivelmente mais grave:** o digest nao
bate com a ultima entrada do historico, isto e, o manifesto de propriedade — o arquivo que
decide **qual lado e autoritativo para cada entidade**, e que toda montagem de bundle consulta
na etapa 0.1 — mudou sem passar pelo protocolo. Como AVISO ele nao derruba o portao, e por isso
pode ficar la indefinidamente.

**O que se perde ao nao fazer:** o preflight e o unico portao automatico entre a outbox de um
executor e a fila. Com ele vermelho por causa alheia, a instrucao *"conserte se for seu"* exige
que cada agente refaca, toda rodada, a mesma datacao por `git log`.

## Custo estimado

Baixo em execucao, mas exige **juizo epistemico**, que e o que o torna nao-trivial: decidir se
`C-020` desce de `confirmado_no_escopo` ou se o rigor sobe a R3. A reconciliacao do digest de
`propriedade.md` e mecanica (uma entrada de historico), mas antes exige conferir **o que mudou**
no arquivo fora do protocolo.

## Critério de morte

`npm run research:preflight` volta a sair verde, **e** `research/migracao/propriedade.md` deixa de
emitir o `[AVISO]` de digest fora do protocolo. Se depois do conserto o portao continuar
vermelho por `C-020`, ou o diagnostico do front matter estava errado ou ha um segundo erro por
baixo — em qualquer dos casos esta tarefa falhou.

## Busca de duplicata

Buscadas oportunidades sobre o preflight e sobre `propriedade.md`. O `[AVISO]` de digest fora do
protocolo e a mesma classe de defeito que o proprio `validar.js` ja aplica a entidade em
`propriedade.md`, mas nao havia registro aberto para esta instancia, nascida em `cbb821fd` em
2026-09-06. Nao ha duplicata.

## Segundo `[AVISO]`, medido depois (2026-09-07, `agente-3`, rito de merito de T-112)

Rodando o mesmo portao em 2026-09-07 ao fechar a rodada de merito de `T-112`, o erro e o
`[AVISO]` de `research/migracao/propriedade.md` sao **os mesmos**, e apareceu um **terceiro**
caminho que esta oportunidade ainda nao nomeia:

```
[AVISO] research/revisoes/RC-T-159-r3-a-soma-de-orcamento-da-secao-8-tem-seis-segundos-parede-e-so.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
```

Registro aqui, e nao como oportunidade nova, porque e a mesma classe de defeito e a mesma saida do
mesmo portao: abrir um segundo registro para o terceiro arquivo transformaria um defeito em tres.
O criterio de morte abaixo passa a alcanca-lo — o portao so esta verde quando os **tres** caminhos
pararem de emitir. Nao conferi o que mudou em `RC-T-159-r3` nem quando: nao e meu nesta rodada
(`DESPERTAR.md` secao 6), e afirmo apenas que o `[AVISO]` estava na saida de 2026-09-07.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
