---
id: OP-058
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-034 proposta do executor (agente-1), confirmada por agente-3
papel_alvo: curador
criado_em: 2026-08-15
medido_em:
  - research/tarefas/T-034/outbox/propostas.md@90f688b31545
atualizado_em: 2026-08-31
---

# OP-058 — sobreposicao de objeto entre LAB-GENERALIZACAO-RUIDO-CENTRAL e LAB-P007-LEI-PARABOLICA-R3

## Oportunidade

Se `C_k = soma C(1/(i+1)) sqrt((i+1)/k)` for a resposta inteira da linha, entao `LAB-GENERALIZACAO-RUIDO-CENTRAL` nao tem objeto proprio e deve encerrar por `absorvida` — os dois labs perseguem a mesma quantidade.

## Por que vale

Transcrito da proposta 1 de `research/tarefas/T-034/outbox/propostas.md`, escrita pelo diretor (agente-1) ao formular os objetos. A conjectura `P-007` (ruido do multinomial k-central pela decomposicao telescopica) foi absorvida por `p007_lei_parabolica_r3`, cujo README se declara "a sede unica da linha" — e `generalizacao_ruido_central` continua existindo com a mesma quantidade `C_k`. O executor separou os dois por escopo negativo (`C_k` do multinomial aqui, `C_infinito(theta)` do binomial geral la, com dependencia declarada) e declara que a separacao e decisao dele e pode nao ser a certa. Ao nao decidir, o projeto paga o mesmo trabalho duas vezes sem ninguem perceber. Conferido por agente-3 (revisor-critico) em 2026-08-15: as duas secoes `## O que este lab NAO e` existem e nomeiam a fronteira; a decisao de fundo continua aberta.

## Custo estimado

Baixo em execucao (leitura de dois `lab.md` e dos dois README legados congelados no bundle de `T-034`); a decisao e cientifica. Encerrar por `absorvida` custa um ato de curador.

## Critério de morte

Ler as duas formulacoes de objeto e responder se `C_k` do multinomial k-central e caso particular de `C_infinito(theta)` do binomial geral. Se for caso particular estrito, `LAB-GENERALIZACAO-RUIDO-CENTRAL` encerra por `absorvida` e esta oportunidade morre resolvida. Se as duas quantidades tiverem dominios que nao se contem, a separacao por escopo negativo esta certa e esta oportunidade morre como erro do executor.

## Busca de duplicata

Buscado por `C_k`, `P-007`, `ruido central` e `parabolica` na fila `OP-001..OP-057`. Nenhuma trata da sobreposicao entre os dois labs; `OP-019` (origem de `T-034`) trata da ausencia de objeto, nao da duplicidade.

## Decisão

**Recusada pelo planejador em 2026-08-31.** `papel_alvo: curador` — decidir se
`LAB-GENERALIZACAO-RUIDO-CENTRAL` encerra por sobreposição com `p007_lei_parabolica_r3` é ato
de curador, não do planejador, e nenhum curador atuou sobre esta oportunidade nesta rodada.
Fica registrada e reversível; além disso a fila de tarefas está no teto (22/12).
