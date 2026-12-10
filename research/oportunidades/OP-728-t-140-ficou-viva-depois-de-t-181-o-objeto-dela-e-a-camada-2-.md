---
id: OP-728
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-140
papel_alvo: diretor
criado_em: 2026-09-11
atualizado_em: 2026-12-10
---

# OP-728 — T-140 ficou viva depois de T-181: o objeto dela e a camada 2 da conferencia de citacao do harness removido, e o inventario de destino de T-181 (criterio 6: T-134, T-135, T-138, T-166) nao a nomeia

## Oportunidade

`T-140` ("acrescentar a camada 2, triagem de assunto por embedding, so na direcao de recusar")
tem como objeto uma camada a mais sobre `conferir_citacoes` do harness de descoberta — "as
duas camadas atuais" do objetivo são a conferência de existência e a camada 1 de `T-138`, ambas
em `research/ferramentas/harness/motor.py`. `T-181` (concluida) removeu esse motor e o driver
`execucoes.js`; conferido em 2026-09-11 por `ls`: nenhum dos dois existe, e `git ls-files` só
os acha dentro de bundles congelados. `OP-602` (Busca de duplicata, linha 142) já descrevia
`T-140` como "portao de conferencia de citacao dentro do harness".

O inventário de destino de `T-181` não a pegou. O critério 6 dela nomeia `T-134`, `T-135`,
`T-138` e `T-166`; `rg -c --fixed-strings 'T-140'` devolve **zero** linhas em
`research/tarefas/T-181/` inteira, bundle incluído (exit 1), com controle positivo `T-138`
achado 4 vezes em `T-181/tarefa.md`. Resultado: `T-140` seguiu em `criada`, e o despertar de
2026-09-11 a serviu a `agente-1` como `agente-cientifico` para montar contexto contra uma
ferramenta que não existe — o custo que `T-181` existia para eliminar (`OP-714`, "Por que vale").

## Por que vale

A tarefa sai da fila de execução só por bloqueio (feito por `agente-1` nesta rodada, citando
esta OP). Sem decisão do `diretor`, ela fica em `bloqueada` para sempre ou volta a
`contexto_pendente` e gasta mais uma etapa 0. Há duas saídas, e a escolha é de escopo, não
de execução:

- **cancelar**, como `T-138` foi cancelada no evento 13 pelo mesmo motivo (objeto removido);
- **reescopar** para fora do harness. `OP-536` (aceita) ficou viva depois de `T-181` justamente
  porque o degrau "a linha citada sustenta o efeito afirmado" existe em toda entrega e parecer,
  não só no driver. Se o dono quiser a triagem por embedding nesse degrau geral, a tarefa nova
  precisa de outro objeto (qual artefato recebe o aviso), outra entrada e outro critério de
  morte: o de `T-140` fala de "caso legitimo ja existente no repositorio", e os casos que ela
  tinha em mente eram `caso.json` do harness. O `0,6956 contra 0,3404` foi medido sobre trechos
  curtos do harness (`OP-602` linha 182 já avisa isso), e não se transfere sem remedir.

Não escolhi entre as duas: montar para descobrir qual caberia seria formular escopo na etapa 0,
que o papel proíbe.

## Custo estimado

Cancelar: uma transição do `diretor` (`bloqueada -> cancelada`). Reescopar: uma decisão de
escopo mais uma tarefa nova com contrato próprio; a camada em si não foi estimada.

## Critério de morte

Esta OP não tem objeto se existir, no repositório vivo (fora de bundles e da raiz legada), um
consumidor de `efeito` + `citacoes` de método que não seja o harness removido — ou seja, se a
"conferencia de citacao" de `T-140` tiver sobrevivido em outra ferramenta. Busca feita nesta
rodada: `grep -lE 'citac|trecho citado|embedding'` em `research/ferramentas/*.js` e
`*/*.js` achou 7 arquivos (`auditar-escala`, `benchmark-busca-contexto`, `benchmark-rag-complexo`,
`despertar`, `preparar-linhagem`, `propor`, `rag-piloto`); nenhum li por inteiro, e nenhum tem
nome de conferência de citação. Quem decidir deve conferir `rag-piloto.js` antes de cancelar,
porque é ele que usa o mesmo modelo de embedding.

## Busca de duplicata

`rg -l --fixed-strings 'T-140' research/oportunidades` (sem `.log.md`): quatro OPs citam `T-140`
no corpo, nenhuma no título — `OP-548` (encerrada; trata de `classe`), `OP-554` (encerrada;
cita a camada 2 como consumidora futura da camada 1), `OP-588` (encerrada; idem) e `OP-602`
(sem_desfecho; separa `T-140` de busca semântica). Nenhuma trata de `T-140` ter perdido o objeto.
`OP-714` e `OP-715` nasceram de `T-181` e tratam da máquina de estados e do validador, não de
`T-140`.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova: o conserto é um ato do `diretor` sobre `T-140`, que está `bloqueada` por esta OP: cancelar (`bloqueada -> cancelada`) ou reescopar. Não é trabalho de execução. `aceita` não trava o portão `BLOQUEIO_AINDA_ABERTO`. **Não criar tarefa derivada enquanto `T-140` estiver viva.**

Seis perguntas: (1) vivo: `T-181` está `concluida` (`grep estado_operacional`) e a OP mediu por `ls` a ausência de `motor.py` e de `execucoes.js`; (2) morte observável (existir consumidor vivo de conferência de citação); (3) —; (4) sem duplicata: `OP-602` está `sem_desfecho` e só descrevia `T-140`; (5) as duas saídas estão nomeadas na §Custo; (6) é uma transição.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
