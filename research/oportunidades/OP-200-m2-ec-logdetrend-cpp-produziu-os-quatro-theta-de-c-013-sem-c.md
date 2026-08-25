---
id: OP-200
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aberta
origem: T-049 (proposta 3 do executor agente-1, confirmada por agente-2)
criado_em: 2026-08-19
medido_em:
  - research/tarefas/T-049/bundle/arquivos/research/governanca/papeis/agente-cientifico.md@9307acc851c8
atualizado_em: 2026-08-19
---

# OP-200 — m2_ec_logdetrend.cpp produziu os quatro theta de C-013 sem conferir nenhum valor tabelado na saida: grep de 78498/664579/5761455/50847534/assert/expected/verif devolve zero

## Oportunidade

`m2_ec_logdetrend.cpp` produziu os quatro theta de `C-013` sem que nenhuma linha do fonte compare a saida contra valor tabelado nem aborte em divergencia.

## Por que vale

Medido no fonte congelado: `grep -iE "78498|664579|5761455|50847534|assert|expected|verif"` devolve **0** ocorrencias. O programa imprime `Total: 50847534 primos` (`resultados_m2_ec_logdetrend_2026-05-17.md:56`), que coincide com pi(10^9) tabelado — mas coincidir na saida nao e conferir na saida. O que se perde ao nao fazer: a regra da secao 3 de `agente-cientifico.md` existe porque um crivo rodou 29 experimentos sem nunca ter sido conferido contra valor tabelado, e os quatro numeros mais citados de `C-013` (`1.200`, `0.893`, `0.547`, `0.628`) vem de um programa na mesma condicao. Isto e limite dos quatro numeros, nao refutacao deles.

## Custo estimado

Baixo: imprimir a conferencia de pi(10^6), pi(10^7), pi(10^8) e pi(10^9) no cabecalho da execucao e abortar em divergencia.

## Critério de morte

Reexecutar o programa instrumentado. Se as quatro conferencias de pi(X) baterem, os quatro theta sobrevivem a este achado e ele fica como defeito de rito (registra e segue). Se alguma divergir, os quatro numeros caem juntos.

## Busca de duplicata

Buscado por `ground truth`, `tabelad`, `78498` e `conferi` nas quatro pecas de research congeladas no bundle de T-049, com zero acertos. Reconferido pelo revisor.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
