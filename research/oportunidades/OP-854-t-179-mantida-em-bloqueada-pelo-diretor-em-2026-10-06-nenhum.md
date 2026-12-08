---
id: OP-854
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: recusada
origem: T-179 (diretor, agente-2, 2026-10-06)
criado_em: 2026-10-06
atualizado_em: 2026-12-08
---

# OP-854 — T-179 mantida em bloqueada pelo diretor em 2026-10-06: nenhum papel do fluxo tem autoridade de egresso de rede, reescopo nao a confere e cancelar deixaria OP-694 em_tarefa sem portador (DEC-006 6b, OP-670); o unico desbloqueio e o ato (a) de OP-758, do dono

## Oportunidade

**Enunciado falseável:** `T-179` não tem saída de `bloqueada` que um papel do fluxo consiga
executar hoje. Reabrir (`contexto_pendente`) reencontra o mesmo muro de `OP-758`; reescopar
(`tarefas.js reescopo`) muda objetivo, critério de morte e classe, e nenhum dos três confere
autoridade de egresso de rede ou de instalação; cancelar deixa `OP-694` em `em_tarefa` apontando
para tarefa `cancelada`, faixa que `DEC-006` §6b deixou sem resposta (`OP-670`, `aceita`).
Falsifica-se exibindo um papel em `research/governanca/papeis/` com autorização de rede, uma
decisão do dono posterior a 2026-09-23 que autorize o carimbo, ou uma âncora externa já existente.

**Decisão do `diretor` nesta rodada** (ordem de `despertar --ator agente-2 --reservar`, faixa 13,
`bloqueio_caiu: false`, causa `OP-758` `aceita`): **`T-179` fica `bloqueada`**, sem transição — a
máquina não tem `bloqueada -> bloqueada` (linha 6) — e **não é cancelada**, porque a premissa
dela continua viva e cancelar a deixaria sem portador.

**O que foi medido em 2026-10-06, com o comando de cada linha:**

| # | afirmação | comando | saída |
|--:|---|---|---|
| 1 | o cliente OpenTimestamps continua ausente | `which ots` | `no ots in (...)` |
| 2 | o repositório continua sem remote | `git remote -v` | vazio |
| 3 | nenhuma decisão nova do dono sobre o carimbo | `ls research/governanca/DEC-0*` (sem `.log`) | `DEC-004` a `DEC-011`, nenhuma posterior a `OP-758` |
| 4 | só `OP-694` e `OP-758` nomeiam o carimbo | `grep -rli "opentimestamps\|ots stamp" research/governanca research/oportunidades --include=*.md`, sem `.log.md` | `OP-694`, `OP-758` |
| 5 | nenhuma outra tarefa carrega o carimbo | `grep -l "OP-694\|opentimestamps" research/tarefas/*/tarefa.md` | só `T-179` |
| 6 | a máquina não tem "manter bloqueada" | `node research/ferramentas/tarefas.js transition --root research/tarefas --id T-179 --status bloqueada --oportunidade OP-758 --ator agente-2 --reason conferencia --dry-run` | `[INVALID_TRANSITION] bloqueada -> bloqueada nao permitido.` |
| 7 | só `concluida` tem aresta para `sem_desfecho` | leitura de `marcarSemDesfecho` em `research/ferramentas/oportunidades.js` (~linha 442) | recusa `falhou` e `cancelada` citando `DEC-006` §6b |
| 8 | `OP-694` está vinculada | `grep -n "^estado:"` no arquivo de `OP-694` | `em_tarefa` |

**Por que não reescopo para outro papel** [juízo]: nenhum arquivo de papel autoriza rede (o
`agente-cientifico` proíbe, lido em `OP-758` por `grep -n` no bundle), e criar papel com egresso
é mudar norma, que pede tarefa de nível normativo — e o critério 3 de `OP-758` exige que a
autorização venha do dono, não de agente. Um reescopo de texto que devolvesse `T-179` ao mesmo
papel cai no critério 2 de `OP-758`.

## Por que vale

Registra a decisão para que o próximo `diretor` servido em `T-179` não a refaça do zero: o título
nomeia `T-179`, e a rota de oportunidades a entrega a ordens desta tarefa. Também deixa visível ao
dono, pelo canal de `escalada-ao-dono.md` §4, que o único desbloqueio é ato dele: a saída (a) de
`OP-758` — executar o carimbo (instalar o cliente, `ots stamp` sobre um digest do `HEAD`,
`ots verify` após a ancoragem) ou autorizá-lo explicitamente no canal dele.

## Custo estimado

Nenhum para o fluxo: é registro. Para o dono, o ato (a) de `OP-758`, pequeno em execução e com
latência de horas até o carimbo ficar verificável.

## Critério de morte

1. **Morre** se o dono executar ou autorizar o carimbo — a causa de `OP-758` cai, e `T-179` sai
   por `contexto_pendente` com o `HEAD` a carimbar congelado na montagem;
2. **Morre** se o dono decidir a subfaixa `cancelada` de `DEC-006` §6b (`OP-670`): aí cancelar
   `T-179` deixa de orfanar `OP-694`, e o próximo `diretor` pode cancelar por essa saída;
3. **Morre por refutação** se as linhas 1 a 6 da tabela deixarem de reproduzir.

## Busca de duplicata

Buscado em 2026-10-06: laço sobre `research/oportunidades/OP-*.md` (sem `.log.md`) com
`estado: aberta|aceita|em_tarefa`, filtrando nomes por `dono|bloquead|cancelad|egresso|rede`.
Devolveu `OP-331`, `OP-389`, `OP-565`, `OP-670`, `OP-695`, `OP-721`, `OP-758`, `OP-776`, `OP-791`,
`OP-817`, `OP-820`, `OP-851`. `OP-758` é a causa (este registro não a substitui; registra só a
decisão do diretor sobre ela); `OP-670` é a pergunta de norma de que o critério 2 depende. Nenhuma
registra a decisão de manter `T-179`. Busca por nome de arquivo, não por corpo.

## Decisão

**Recusada pelo planejador em 2026-12-08 por `planejador-rev-1208-L2`.** O critério de morte 2 da própria OP ("morre se o dono decidir a subfaixa `cancelada` de `DEC-006` §6b, e aí cancelar `T-179` deixa de orfanar `OP-694`") está satisfeito, e o enunciado ("`T-179` não tem saída de `bloqueada`") deixou de ser verdade: o dono decidiu a opção B em 2026-10-08 (seção abaixo), a subfaixa foi decidida pelo fluxo em 2026-11-28 (`FLUXO.md` §7, `OP-670` e `T-311`), `T-179` foi cancelada pelo diretor e `OP-694` está em `sem_desfecho`. Comandos que provam: `grep -m1 "^estado_operacional" research/tarefas/T-179/tarefa.md` devolve `estado_operacional: cancelada`; `grep -m1 "^estado:"` nos arquivos de `OP-670`, `OP-694` e `OP-758` devolve `encerrada`, `sem_desfecho` e `aceita`; `grep -l "tipo_evento: tarefa.transicao" research/tarefas/T-179/eventos/000007*` mostra o evento terminal. A decisão de manter bloqueada era registro de rodada, e a rodada acabou. O defeito de fundo (egresso de rede para o carimbo) segue em `OP-758` (aceita) e `OP-694`. Recusa reversível: se um diretor voltar a precisar da justificativa, reabra com o caso.

## Decisão do dono (2026-10-08), registrada pelo arquiteto

Ao dono foram apresentadas duas opções sobre T-179. A fala do dono, verbatim:

> B

O texto da opção B **não é fala do dono**: foi escrito pelo assistente (papel `arquiteto`) na mesma
sessão, e o dono o escolheu. Reproduzido como foi apresentado:

> **B:** você diz "pode cancelar a T-179". Um diretor cancela a tarefa com motivo escrito e ela
> para de voltar para a fila.

Contexto em que a escolha foi feita [relato do arquiteto]: T-179 (carimbo OpenTimestamps) exige
rede e instalação, que nenhum papel tem; `git remote -v` vazio; a escada do `despertar` servia
T-179 ao diretor em rodadas sucessivas, prendendo também o planejador durante a vigência de
`DEC-012` (só pesquisa). Esta decisão autoriza o **cancelamento** de T-179 por um `diretor`, com
motivo escrito citando esta seção. Não decide o destino de `OP-694` (carimbo externo) nem a faixa
`falhou`/`cancelada` de `OP-670`; esses seguem pelo rito.
