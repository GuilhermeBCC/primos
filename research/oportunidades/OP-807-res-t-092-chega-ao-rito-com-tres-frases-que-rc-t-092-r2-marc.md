---
id: OP-807
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: recusada
origem: T-092, rito de conformidade por sub-agente-3-w em 2026-10-02; RC-T-092-r2 achados 1, 2 e 3
criado_em: 2026-10-02
atualizado_em: 2026-10-02
---

# OP-807 — RES-T-092 chega ao rito com tres frases que RC-T-092-r2 marcou como menor e que a outbox nao corrigiu: linhas 678-679 (0,955 e dezenas de horas, sem a errata que a secao 3 recebeu), 810 (ausencia universal sem fonte) e 300 (nesta grandeza), por grep -n sobre research/tarefas/T-092/outbox/resultado.md em 2026-10-02; o parecer segue aberto e so OP-805 carrega o achado 1

## Oportunidade

Quem citar `RES-T-092` a partir do arquivo entregue lê três frases que o parecer de mérito `RC-T-092-r2` marcou como defeito `menor` e que a outbox não corrigiu, sem que nada no próprio documento aponte para o parecer.

É registro, não hipótese científica: nenhum número medido de `T-092` está em causa.

## Por que vale

Medido em 2026-10-02 por `grep -n` sobre `research/tarefas/T-092/outbox/resultado.md`:

| linha | frase | achado de `RC-T-092-r2` | portador fora do parecer |
|---|---|---|---|
| 678–679 | «`0,955` do tempo estava no oráculo […] em vez de dezenas de horas» (§12), sem a errata datada que §3 recebeu nas linhas 116–123 | 1 | `OP-805` (a medição `0,719`), não a frase |
| 810 | «o balde 1 em `10^8` não foi medido por ninguém» (§13.5(b)) | 2 | nenhum |
| 300 | «qualquer perturbação já medida nesta grandeza» (§6.1), três linhas depois do aviso de que a de representante não é desta grandeza | 3 | nenhum |

O parecer está `aberta`, severidade `menor` (`grep -nE '^estado:|^severidade:'` no arquivo de `RC-T-092-r2`), e traz um «Menor conserto» por achado. A entrega do evento `000030` é anterior ao parecer (`000032`), então o executor não teve como aplicá-los nesta volta.

No rito de conformidade a entrega foi aceita com esses três achados abertos: achado `menor` não é defeito formal, o integrador não rejulga mérito, e devolver custaria uma quarta volta inteira por três notas datadas. O que se perde ao não registrar: os consertos de texto dos achados 2 e 3 ficam só dentro de um parecer, e a frase de §12 continua oferecendo `0,955` como exemplo da estrutura a transferir.

Leitura, não medição: não conferi se o fluxo tem caminho para acrescentar errata datada à outbox de tarefa `concluida`.

## Custo estimado

Três notas datadas, sem reexecução — os textos sugeridos estão em `RC-T-092-r2`, seções dos achados 1, 2 e 3. O que a torna cara é o rito, não a escrita: se a outbox de tarefa terminal não recebe errata, o conserto pede outro veículo (nota em quem citar `RES-T-092`, ou tarefa nova).

## Critério de morte

Morre se `grep -nE "0,955|medido por ninguém|já medida nesta grandeza"` sobre `research/tarefas/T-092/outbox/resultado.md` mostrar que as três frases já carregam nota datada, ou se `RC-T-092-r2` for `resolvida` ou `retirada` com motivo que cubra os três achados.

## Busca de duplicata

`grep -l "RC-T-092-r2" research/oportunidades/OP-*.md` (sem `.log.md`) em 2026-10-02 devolveu `OP-805`, `OP-806` e esta. `OP-805` carrega a medição do achado 1 e propõe medir a Fase 4, não a nota em §12; `OP-806` é a explicação rival das bandas, não um dos três achados. Limite: busca por um literal.

## Decisão

**Recusada pelo planejador em 2026-10-02 por `planejador-g1`**. O dono pode reverter.

**Duas respostas negativas.** (3) O artefato a editar é `research/tarefas/T-092/outbox/resultado.md`, de tarefa `concluida` (`grep -h '^estado_operacional:' research/tarefas/T-092/tarefa.md`), e a própria OP declara que não conferiu se o fluxo tem caminho para errata em outbox terminal. (5) Sem veículo nomeado, a tarefa derivada seria descobrir o veículo — exploratória. Tipo `registro`: corrige-se pelo rito do artefato afetado, não por tarefa do planejador (protocolo seção 2).

**O que não se perde:** os três achados continuam em `RC-T-092-r2`, `aberta`, com o *Menor conserto* de cada um; o achado 1 tem portador de medição em `OP-805`, que virou tarefa nesta rodada. Reabrir quando alguém nomear o veículo (errata datada em outbox terminal, ou nota em quem citar `RES-T-092`).

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
