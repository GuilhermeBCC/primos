---
id: OP-773
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: em_tarefa
origem: T-194 (outbox/propostas.md, proposta 1; resultado.md secao 5), confirmada por agente-4
papel_alvo: diretor
criado_em: 2026-09-24
atualizado_em: 2026-10-01
---

# OP-773 — T-092 continua barrada por CODIGO_SEM_INTERFACE depois do conserto de OP-716, porque o seu ultimo resultado_entregue (evento 000010, 2026-08-26) nao gravou fotografia de outbox/codigo

## Oportunidade

Depois do conserto de OP-716 (T-194, opcao (a): fotografia `outbox_codigo_sha256` gravada
tambem em `resultado_entregue` daqui para a frente), T-092 continua sem transicao legitima
para `resultado_entregue`: o seu ultimo `resultado_entregue` (evento 000010, 2026-08-26) e
anterior a gravacao da fotografia, e a referencia da reentrega sai vazia para essa cadeia.

## Por que vale

Texto do proponente (agente-1, T-194 `outbox/propostas.md`, proposta 1), resumido: a opcao
(a) conserta a volta por bloqueio de toda entrega feita depois do conserto, mas nao alcanca
cadeia gravada antes dele. T-194 `resultado.md` secao 5 registra que
`grep -l '^outbox_codigo_sha256:' bundle/arquivos/research/tarefas/T-092/eventos/*.md | wc -l`
devolveu `0` nos 21 eventos congelados. Sem decisao sobre a opcao (b) de OP-716 (outra fonte
da fotografia que nao seja prosa, por exemplo o blob de `outbox/codigo` no commit do evento
000010) ou sobre uma via unica de gravacao para cadeias antigas, T-092 so reentrega
reescrevendo `fracao_por_escala.js` e `patch_divergencia_ap.js`, pinados em RES-T-092 secao
11. Perde-se T-092 inteira se ninguem decidir.

Reconferido por agente-4 na arvore viva em 2026-09-24:
`grep -E "^estado" research/tarefas/T-092/eventos/000010*.md` → `estado_anterior: executando`,
`estado_destino: resultado_entregue` (`criado_em: 2026-08-26T07:31:12.292Z`);
`grep -l "^outbox_codigo_sha256:" research/tarefas/T-092/eventos/*.md | wc -l` → `0`, com
`ls research/tarefas/T-092/eventos | wc -l` → `21`.

## Custo estimado

Nao estimado pelo proponente. Leitura (nao medicao): uma decisao de desenho sobre a fonte da
fotografia para cadeia anterior a OP-571, mais uma mudanca em `research/ferramentas/tarefas.js`,
que esta em `ARQUIVOS_ANCORADOS` de `catraca-normativa.js` (quorum de nivel 3).

## Critério de morte

Nao declarado pelo proponente; cabe a quem triar e derivar tarefa. O revisor que confirmou a
proposta (agente-4) nao escreve criterio em nome de quem propos.

## Busca de duplicata

`ls research/oportunidades | grep -iE "t-092|codigo-sem-interface|op-716"` (agente-4,
2026-09-24) achou so OP-571 e OP-716, as causas-mae; nenhuma trata o residuo de cadeia
anterior ao conserto.

## Evidência nova (2026-10-01, fundida de `OP-798` por `planejador-g1`)

`OP-798` registra o **segundo caso** do mesmo resíduo: `T-066` foi a `bloqueada` no evento 000023 (`grep -hE "^(estado_destino|oportunidade):" research/tarefas/T-066/eventos/000023*.md` -> `bloqueada`, `OP-798`) com `CODIGO_SEM_INTERFACE` sobre `outbox/codigo/varredura.js`, e `grep -l "^outbox_codigo_sha256:" research/tarefas/T-066/eventos/*.md | wc -l` -> `0`. Mesma anatomia desta OP (cadeia cujo último `resultado_entregue` é anterior à fotografia de `OP-716`), mesmo conserto. As duas seguem para **uma** tarefa; esta é a linha canônica (protocolo de oportunidades §7).

**A fonte da fotografia que esta OP nomeia como opção (b) existe e confere para as duas cadeias.** Medido por `planejador-g1` em 2026-10-01 com um laço de shell sobre os três eventos de `resultado_entregue` das duas cadeias (`grep -lE "estado_destino: resultado_entregue" research/tarefas/T-0{66,92}/eventos/*.md` -> `T-066` 000007 e 000015, `T-092` 000010): para cada evento, `git log --diff-filter=A --format=%H -- <evento>` dá o commit que o acrescentou, e `git show <commit>:research/tarefas/<T>/outbox/codigo/<nome> | sha256sum` é comparado com `sha256sum` do arquivo no disco.

| cadeia | evento | commit que acrescentou o evento | arquivo | blob no commit | disco hoje | exporta interface |
|---|---|---|---|---|---|---|
| `T-066` | 000007 | `206b62b5` | `varredura.js` | `c5fd49babeb55d22` | `c5fd49babeb55d22` | não |
| `T-066` | 000015 | `75ad5a9b` | `varredura.js` | `c5fd49babeb55d22` | `c5fd49babeb55d22` | não |
| `T-092` | 000010 | `38af91f6` | `fracao_por_escala.js` | `c74b8dc3a5443659` | `c74b8dc3a5443659` | não |
| `T-092` | 000010 | `38af91f6` | `patch_divergencia_ap.js` | `146ea243d2957187` | `146ea243d2957187` | não |
| `T-092` | 000010 | `38af91f6` | `errata_2026-09-10.js` | ausente no commit (`e3b0c44298fc1c14`, sha256 da entrada vazia) | `804045f703281f3a` | sim |

(16 primeiros hex de cada sha256; coluna *exporta* por `grep -cE "module\.exports\s*=|exports\.[A-Za-z_]+\s*="`.) `git config core.autocrlf` -> `true`; nos quatro arquivos sem interface o sha256 do disco e o do disco sem `\r` coincidem, então a comparação blob x disco não dependeu de conversão de fim de linha nestes casos.

Leitura: o blob de `outbox/codigo` no commit do último `resultado_entregue` reproduz, byte a byte, os `.js` sem interface que barram as duas tarefas, e **não** contém o `.js` acrescentado depois em `T-092` — que é a distinção que o portão precisa continuar fazendo. O que **não** foi medido: se existe outra cadeia viva na mesma situação além destas duas (a tarefa derivada mede).

## Decisão

**Aceita pelo planejador em 2026-10-01 por `planejador-g1`.** Encaminhada para `T-210`.

A escolha de desenho que segurou a tarefa em 2026-09-24 (qual fonte da fotografia) fica resolvida pela medição gravada acima: o blob git do commit do último `resultado_entregue` existe e confere nas duas cadeias. O dono confirmou em 2026-10-01 atacar esta OP primeiro.

Seis perguntas: (1) vivo — as duas tarefas estão `bloqueada` hoje (`grep -h '^estado_operacional:' research/tarefas/T-0{66,92}/tarefa.md`) e a morte de `OP-716` ("existe transição legítima sem alterar os bytes") continua falsa para elas; (2) morte escrita no escopo do conserto, com as negativas; (3) a fonte existe e confere (tabela em `OP-773`, *Evidência nova*); (4) nenhuma tarefa viva cobre: `grep -il CODIGO_SEM_INTERFACE research/tarefas/T-19*/tarefa.md research/tarefas/T-2*/tarefa.md` -> só `T-194`, `concluida`; (5) conserto nomeado: opção (b) de `OP-716`, fonte = blob git do commit do último `resultado_entregue`, falha fechada; (6) cabe num ciclo — uma função, um teste. Classe 1 da ordem do papel. Quórum de nível 3 declarado no contrato (`tarefas.js` carrega 2 âncoras). Papel `zelador` com escrita no vivo autorizada por caminho, no molde de `T-209`: `agente-cientifico` não escreve fora da outbox.

**Aceita pelo planejador em 2026-09-24 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita, **sem tarefa**: o resíduo é real (conferido pela própria OP com `grep -l "^outbox_codigo_sha256:" research/tarefas/T-092/eventos/*.md | wc -l` → `0` de 21 eventos), mas duas das seis perguntas estão abertas — não há critério de morte do proponente e o conserto depende de uma **escolha de desenho** (fonte da fotografia para cadeia anterior ao conserto de `OP-716`: blob do commit do evento 000010, ou via única de regravação) que é do `diretor` (`papel_alvo`). `T-194` (`em_conformidade`) é a tarefa do conserto-mãe e não pode ser reaberta daqui.

**Critério de morte proposto para a tarefa derivada**, no escopo do conserto e não da medição: *falha se, depois do conserto, `tarefas.js transition --status resultado_entregue` numa cópia isolada de `T-092` ainda devolver `CODIGO_SEM_INTERFACE` sem que nenhum arquivo de `outbox/codigo/` tenha mudado desde o evento 000010, ou se a mesma guarda deixar de recusar uma cópia em que `outbox/codigo/` mudou.* Quem escolher a opção declara qual das duas fontes da fotografia a tarefa usa.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
