---
id: OP-294
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: recusada
origem: T-084 (montagem)
papel_alvo: curador
criado_em: 2026-08-20
atualizado_em: 2026-08-24
---

# OP-294 — REGISTRY.md linhas 21-22 listam C-013 entre os claims retratados e a linha 101 marca C-013 com aviso e nao com retratado; R-10 na linha 229 nao cita claim nenhum, so m2_generic_run.cpp, e o unico claim citado por R-09 e C-012

## Oportunidade

**Esta oportunidade e duplicata e deve ser recusada.** Registro-a assim, e nao a apago, porque
apagar registro nao e rito deste repositorio e porque o erro que a produziu vale mais que ela.

O que eu media: `legacy/brain/REGISTRY.md` afirma nas linhas 21-22 que `C-013` esta retratado,
a linha 101 marca a linha de `C-013` com `⚠️` e nao com `❌`, e a linha 229 (`R-10`) nao cita
claim nenhum na coluna de referencia — so `m2_generic_run.cpp`. Nenhuma linha de
`RETRACTIONS.md` cita `C-013`.

Tres oportunidades ja abertas cobrem isso **inteiro**, sem residuo:

| id | estado | o que ja mede |
|---|---|---|
| `OP-053` | `em_tarefa` | "resumo do REGISTRY declara C-013 retratado por R-10, mas a R-10 retrata outra frase e nao o cita" — exatamente a linha 22 contra a linha 229 |
| `OP-136` | `aberta` | "a retratacao de C-013 e afirmada em 4 lugares e registrada em 0: F-02 traz enunciado e motivo sem R-NN, e a linha 21 do REGISTRY afirma junto com a 22" — a ausencia no ledger |
| `OP-033` | `encerrada` | "REGISTRY linha 101 (C-013) e incoerente com seu proprio documento-base" — a linha 101 |

## Por que vale

Vale como registro do **defeito de busca**, nao do defeito de registro.

A busca de duplicata que eu rodei na montagem de `T-084` foi
`grep -l "664579\|664K\|m2_ec_detrended\|resultados_m2_ec_2026-05-14" research/oportunidades/*.md`
— termos do *outro* achado da mesma montagem (`OP-293`). Para este achado o termo certo era
`C-013`, e `grep -l "C-013" research/oportunidades/*.md` devolve **22 arquivos**, entre eles os
tres da tabela acima. Rodei a busca depois de criar, e nao antes.

E a mesma familia de `OP-074`, `OP-093` e `OP-253`: varredura negativa que e artefato da lista
de termos. A diferenca e que ali a lista incompleta produziu um *negativo* falso sobre
precedencia; aqui produziu uma *entrada* falsa na fila. Os dois custam o mesmo: uma triagem.

## Custo estimado

Nulo em conserto — recusar esta entrada. O trabalho real de `C-013` esta em `OP-053`, que ja
esta `em_tarefa`.

## Critério de morte

Morre — isto e, deixa de ser duplicata — se `OP-053` e `OP-136` forem lidas e nenhuma das duas
alcancar a contradicao entre as linhas 21-22 e a linha 101 do `REGISTRY`. Pela leitura acima,
`OP-053` alcanca a linha 22 e `OP-136` alcanca a linha 21; `OP-033` alcanca a 101 e esta
`encerrada`. Se a leitura estiver errada em alguma das tres, sobra residuo e esta entrada
passa a ter objeto proprio.

## Busca de duplicata

`grep -l "C-013" research/oportunidades/*.md` (excluidos os `.log.md`) devolve 22 arquivos, ja contadas esta e `OP-293`.
Lidos os tres cujo titulo nomeia o REGISTRY ou a retratacao de `C-013` — `OP-033`, `OP-053`,
`OP-136` — e os dois de `T-049` que citam `C-013` por outro objeto (`OP-198`, grade de
`find_theta`; `OP-200`, produtor que nao confere valor tabelado). Cobertura total, residuo
zero.

## Decisão

**Recusada em 2026-08-24 pelo planejador, por duplicata de `OP-053` e `OP-136`.** A propria
auditoria registrada neste documento demonstra cobertura total: `OP-053` cobre a atribuicao
indevida a `R-10`, e `OP-136` cobre a retratacao afirmada sem registro. Nao sobra entidade ou
conserto distinto nesta linha.
