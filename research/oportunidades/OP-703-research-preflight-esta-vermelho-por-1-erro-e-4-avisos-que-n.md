---
id: OP-703
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-177
papel_alvo: zelador
criado_em: 2026-09-09
atualizado_em: 2026-09-15
---
# OP-703 — research:preflight esta vermelho por 1 erro e 4 avisos que nenhuma tarefa viva assume: C-020 exige R3/R4 desde antes de T-177, e OP-698, OP-699, propriedade.md e RC-T-159-r3 estao com digest fora do historico -- dois deles criados hoje pela propria sessao que os deixou a deriva

## Oportunidade

`npm run research:preflight` termina vermelho por achados que não pertencem a nenhuma entrega
em curso, e o número de avisos já ultrapassou a base que `T-177` fixou no critério de morte —
por arquivos que `T-177` não tocou.

## Por que vale

**Medido em 2026-09-09 às `20:15:58Z` UTC**, por `sub-agente-3-q`, ao encerrar a rodada de
mérito de `T-177`. Saída inteira:

```
[AVISO] research/migracao/propriedade.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[AVISO] research/oportunidades/OP-698-claim-lease-de-tarefa-desaparece-sem-transicao-correspondent.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[AVISO] research/oportunidades/OP-699-tarefa-md-de-t-177-exclui-agente-3-do-rito-por-escrito-atore.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[AVISO] research/revisoes/RC-T-159-r3-a-soma-de-orcamento-da-secao-8-tem-seis-segundos-parede-e-so.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

**Nada disto é da entrega de `T-177`**, e conferi arquivo por arquivo:

- o erro de `C-020` está na base declarada por `agente-3` às `12:47:00Z` de 2026-09-09, e o
  arquivo não foi tocado por `T-177` (`git diff --stat d6effc94^..HEAD` sobre a entrega lista
  quatro arquivos, todos em `research/ferramentas/` e `research/testes/`);
- `propriedade.md` está em `research/migracao/`, onde `T-177` é proibida de escrever;
- `RC-T-159-r2/r3` está na lista explícita do que `T-177` não deve tocar;
- **`OP-698` e `OP-699` foram criadas hoje**, entre `16:38` e `17:00` locais, pela sessão que
  registrou o desaparecimento da claim lease e a exclusão de `agente-3` — e ficaram com o
  digest fora do histórico no mesmo ato que as criou.

Os dois últimos são o ponto: **quem registra oportunidade está deixando a oportunidade à
deriva.** O aviso não acusa conteúdo errado; acusa que o arquivo mudou depois da entrada de
`criacao` sem uma entrada de histórico correspondente. É um passo que `historico.js registrar`
resolve numa linha, e que ninguém está dando.

O que se perde ao não fazer: `preflight` é o portão que todo agente roda antes de encerrar a
rodada, e `DESPERTAR.md` §6 manda consertar só o que é seu. Com quatro avisos e um erro
permanentemente vermelhos e de dono indefinido, o portão perde poder de sinal — o agente
aprende a ler "falhou" como ruído de fundo, que é exatamente o modo como um portão morre sem
ser desligado. E o critério de morte de `T-177` fixou o teto em "no máximo 2 avisos": hoje são
4, por arquivos alheios à entrega, o que faz um gatilho de aceitação depender do que outras
sessões deixaram para trás.

## Custo estimado

Baixo por item, e são cinco itens de três donos diferentes:

- `OP-698`, `OP-699` — uma chamada de `historico.js registrar` em cada, pela sessão que as
  escreveu ou pelo zelador;
- `propriedade.md`, `RC-T-159-r3` — mesma coisa, mas exigem que alguém confirme que a mudança
  de conteúdo foi legítima antes de carimbar o digest, e isso é leitura, não comando;
- `C-020` — não é deriva de digest: é um claim marcado como confirmado no escopo sem R3/R4. É
  trabalho de mérito, não de zeladoria, e o item mais caro dos cinco.

O que a torna cara: nada, exceto que ninguém é dono. É por isso que está na fila do `zelador`.

## Critério de morte

Falha se, depois do conserto, `npm run research:preflight` não terminar com `exit=0`, ou se
qualquer um dos cinco achados acima continuar aparecendo sem que exista um portador nomeado
(tarefa, oportunidade aceita ou decisão do dono) que o assuma por escrito. Falha também se o
conserto for feito carimbando o digest de `propriedade.md` ou de `RC-T-159-r3` **sem** que
alguém tenha lido a mudança que o digest está carimbando — carimbar deriva não conferida é
transformar o aviso em silêncio, que é pior do que o vermelho.

## Busca de duplicata

- `OP-698` e `OP-699` **são** dois dos arquivos citados, mas tratam de outra coisa (o
  desaparecimento da claim lease e a exclusão de `agente-3` do rito de `T-177`). Elas são o
  objeto do aviso, não o registro dele;
- procurei na fila aberta por "fora do protocolo", "digest", "historico", "C-020" e "aviso" —
  `node research/ferramentas/oportunidades.js listar --estado aberta` filtrado por esses termos
  às `20:16Z` de 2026-09-09 não devolveu nenhuma linha;
- registro nova, roteada ao `zelador`, que é quem tem a fila que termina em zero.

## Decisão

### Reconciliação dos cinco achados — 2026-09-15

`npm run research:preflight` terminou com exit 0, 6018 documentos e dois avisos,
nenhum relativo aos cinco alvos desta OP. A baixa não afirma ausência de outros
problemas no repositório.

- `C-020`: `Get-Content research/evidencias/brain/C-020/evidencia.md -TotalCount 25`
  mostra `apoiado_parcialmente` e `R2`, não a combinação inválida original.
  Nenhuma classificação foi alterada nesta rodada.
- `propriedade.md`: a leitura de `propriedade.log.md`, entrada 37, registra a
  conferência do diff das cinco linhas acrescentadas por `cbb821fd` e a correção
  da escrita de histórico na ferramenta, anteriormente tratada em Z-072.
- `RC-T-159-r3`: a entrada 2 do histórico registra a reconciliação por Git e os
  limites da recuperação do digest original, já realizada por OP-644/OP-636.
- `OP-699`: a entrada 2 já registra o preenchimento do corpo por agente-3.
- `OP-698`: `git diff 1f6f844e cc61e055 -- research/oportunidades/OP-698-claim-lease-de-tarefa-desaparece-sem-transicao-correspondent.md`
  foi lido integralmente: os cinco blocos do template foram preenchidos com o
  relato, as hipóteses, o custo, o critério e a busca. `git diff cc61e055 --`
  sobre o mesmo arquivo não apresenta alteração. A entrada 2 agora registra
  esse preenchimento, sem validar as hipóteses nem encerrar o defeito da lease.

Os avisos remanescentes são OP-731 e RC-T-077-r8, fora do lote originalmente
nomeado. OP-698 e OP-699 continuam abertas quanto aos seus próprios objetos;
somente a falta de histórico aqui cobrada foi resolvida.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
