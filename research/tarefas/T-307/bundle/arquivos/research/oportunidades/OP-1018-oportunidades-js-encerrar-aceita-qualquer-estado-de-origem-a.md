---
id: OP-1018
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-305 e T-306 (integrador encerrou OP-1010, OP-1012, OP-1000, OP-982 a partir de aberta; medido por grep estado nos .md e leitura de oportunidades.js:378-410)
papel_alvo: zelador
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# OP-1018 — oportunidades.js encerrar aceita qualquer estado de origem (aberta, recusada, sem_desfecho) e nao confere papel, mas protocolo oportunidades.md secao 5 so tem aceita->encerrada e em_tarefa->encerrada

## Oportunidade

`encerrarOportunidade` (`research/ferramentas/oportunidades.js:378-410`, lido) só recusa `estado: encerrada` e parecer bloqueante; não confere o estado de origem nem o `--papel`. O protocolo (`research/governanca/protocolos/oportunidades.md` §5, lido) lista só `aceita → encerrada` (ato do `revisor-integrador`, com três provas) e `em_tarefa → encerrada`. Em 2026-11-27 os integradores de T-305 e T-306 encerraram OP-1010, OP-1012, OP-1000 e OP-982 a partir de `aberta` (o `grep -m1 '^estado:'` antes do ato deu `aberta` nas quatro; o histórico da OP-1000, entrada 4, mostra o ato), pulando a decisão `aceita` do `planejador` (`DEC-004`).

## Por que vale

Ou a ferramenta está frouxa (e qualquer papel fecha qualquer OP sem decisão do planejador), ou o protocolo está incompleto (e `aberta → encerrada` por artefato é legítimo e só não foi escrito). As duas leituras não podem ficar ao mesmo tempo. Não se decide aqui qual é a certa; quatro encerramentos de hoje dependem da resposta.

## Custo estimado

Baixo: um teste que chama `encerrar` sobre OP `aberta`, `recusada` e `sem_desfecho` e observa se recusa; mais a decisão de norma (planejador, ou dono se tocar `DEC-004`).

## Critério de morte

Morre se o protocolo ou uma decisão vigente já admitir `aberta → encerrada` por artefato (buscar em `research/governanca/decisoes/` e no schema `research/schemas/oportunidade.schema.md`), caso em que o defeito é só de redação do §5.

## Busca de duplicata

`grep -l -E "aberta (→|->) ?encerrada|aberta para encerrada" research/oportunidades/*.md research/zeladoria/*.md` (GNU grep 3.0) achou só `OP-173-*.log.md`, que trata de outra coisa (não lido a fundo). Controle positivo: `grep -l -E "sem_desfecho" research/oportunidades/*.md | wc -l` = 63 pelo mesmo caminho.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
