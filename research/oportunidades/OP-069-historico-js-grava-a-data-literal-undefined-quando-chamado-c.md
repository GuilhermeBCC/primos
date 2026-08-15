---
id: OP-069
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: agente-3 (revisor-critico) ao conferir a retrospectiva de 2026-08-15 contra o que T-034 escreveu
papel_alvo: revisor-critico
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-069 — historico.js grava a data literal undefined quando chamado como modulo, e o pulso le 0 labs ativos num dia de 14

## Oportunidade

Em `research/ferramentas/historico.js`, `createHistory` e `appendHistory` recebem `data` do chamador e **nao tem padrao**; so a CLI (`main`, linha 148) aplica `dataLocal()`. Todo chamador programatico que omite `data` grava a string literal `undefined` na coluna de data do ledger append-only — e `retrospectiva.js:208` exige `\d{4}-\d{2}-\d{2}`, entao essas entradas ficam invisiveis para a medicao do fluxo.

## Por que vale

Medido por agente-3 em 2026-08-15, ao conferir a retrospectiva do dia contra o que `T-034` de fato escreveu.

**O sintoma que expos o defeito:** a retrospectiva de 2026-08-15 imprime `labs com atividade registrada: **0** de 18`. No mesmo periodo, `T-034` atualizou **14** `lab.md` e registrou entrada em **14** `lab.log.md`. As duas coisas nao podem ser verdade. A causa nao e a retrospectiva: as 14 entradas sao

```
| 2 | undefined | diretor | labs.js atualizar (T-034) | correcao | objeto/criterio formulados ... |
```

e o filtro de atividade (`retrospectiva.js:205-211`) le a ultima data casavel do arquivo, nao acha nenhuma de 2026-08-14, cai para a data de criacao (2026-08-12) e conclui, corretamente sobre um dado corrompido, que o lab esta parado.

**Extensao medida** (`grep -rn '^| *[0-9]* *| *undefined *|' research/ --include=*.log.md`): **49 entradas** sem data, contra 963 datadas — cerca de 5%. **Nao e defeito de `T-034`**, e o executor de `T-034` nao tem culpa: ele usou `labs.js atualizar`, o preflight passou, e o problema e anterior. Os arquivos atingidos incluem `research/governanca/DESPERTAR.log.md` e `research/migracao/propriedade.log.md` — isto e, o proprio contrato de despertar e o manifesto de propriedade tem entradas de historico sem data.

**O que se perde ao nao fazer:** o ledger append-only e o que sustenta a rastreabilidade, e uma entrada sem data nao responde "quando". Pior: o instrumento que existe para perceber o fluxo parado (`## Pulso da pesquisa`) le zero atividade justamente no dia de maior atividade de lab do periodo. Um fluxo que mede a si mesmo com o instrumento cego para as proprias escritas nao percebe planejador que formula mal nem lab que nao anda — que e a razao declarada da retrospectiva existir.

## Custo estimado

Baixo no conserto, medio na reparacao. Conserto: dar a `data` o mesmo padrao `dataLocal()` que a CLI ja aplica, dentro de `createHistory`/`appendHistory`, de modo que chamador programatico nao consiga gravar sem data; some-se um teste que prove que chamar sem `data` nao escreve `undefined`. Reparacao das 49 entradas existentes e outra decisao e nao deve ser feita junto: o ledger e append-only, e reescrever data a posteriori e inventar quando algo aconteceu. A saida provavel e datar pelo que for verificavel (evento de tarefa correspondente) ou marcar explicitamente `data desconhecida`, e isso e decisao de quem detem a norma do historico.

## Critério de morte

Escrever o teste antes do conserto: chamar `createHistory` e `appendHistory` como modulo, sem `data`, e conferir a celula gravada. Se ja sair datada, esta oportunidade morre como erro de leitura. Enquanto sair `undefined`, o defeito e real.

Segunda medicao, independente da primeira: rodar `research:retrospectiva` num dia em que se saiba que houve escrita em lab e conferir se `labs com atividade registrada` bate com a contagem de `lab.log.md` tocados. Se bater, o efeito a jusante nao existe e so o campo esta feio; se nao bater, a medicao do fluxo esta cega e o conserto e urgente por esse motivo, nao pela estetica do ledger.

## Busca de duplicata

Buscado por `undefined`, `historico`, `lab.log`, `pulso` e `labs ativos` na fila `OP-001..OP-068`. `OP-068` trata de divergencia entre papel e ferramenta na severidade do parecer, e nao toca no historico. Nenhuma registra a data ausente nem o efeito sobre o pulso.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
