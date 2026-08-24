---
id: OP-170
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: medido pelo arquiteto em 2026-08-18: commit 425706c (autocommit 10:34) renomeia 3695 arquivos de obsidian/ para legacy/ com zero linha alterada; nenhuma tarefa ou oportunidade menciona o rename
papel_alvo: diretor
criado_em: 2026-08-18
atualizado_em: 2026-08-24
---

# OP-170 — obsidian foi renomeada para legacy fora do rito e nenhuma referencia foi atualizada: 700 erros no validador, e o gate que todo agente roda no fim da rodada esta quebrado

## Oportunidade

O commit `425706c` (autocommit de 2026-08-18 10:34) renomeia **3 695 arquivos** de `obsidian/`
para `legacy/`. E um rename puro: `git show -M` mostra as 3 695 linhas como
`{obsidian => legacy}/...` com **zero** linha alterada, e o `sha256` de
`legacy/brain/REGISTRY.md` bate com o de `obsidian/brain/REGISTRY.md` no commit anterior.
**Nada foi perdido.**

O que nao aconteceu foi atualizar quem aponta para la. `validar.js` **FALHA com 700 erros**:

| familia | quantos | onde |
|---|---:|---|
| `origem legada nao existe` | **630** | `research/migracao/propriedade.md` |
| `Wikilink nao resolvido` | **70** | `research/evidencias/brain/C-*/evidencia.md` |

**Nenhuma tarefa e nenhuma oportunidade menciona o rename.** Ele entrou fora do rito e o
autocommit o absorveu como se fosse mudanca de rotina.

## Por que vale

**O gate do fluxo esta quebrado, e todo papel depende dele.** `DESPERTAR.md` manda rodar
`research:preflight` antes de fechar a rodada, e o papel do executor manda consertar o que a
propria rodada quebrou. Com 700 erros herdados, o agente nao consegue distinguir o que ele
quebrou do que ja estava quebrado — o sinal virou ruido, e a instrucao "garanta que passa"
passa a ser impossivel de cumprir por construcao.

**O conserto e provadamente seguro, e isso foi medido antes de propor:** para **cada uma** das
referencias quebradas, o destino existe em `legacy/` sob o mesmo caminho relativo.

- `propriedade.md`: **630 de 630** resolvem em `legacy/`, **0 sem destino**;
- `research/evidencias/brain/`: **143** wikilinks `obsidian/...` em **73** arquivos,
  **143 de 143** resolvem, **0 sem destino**.

(Os 143 contra 70: o validador reporta **um** erro por arquivo/alvo distinto, nao um por
ocorrencia. As duas contagens sao da mesma familia.)

**O escopo NAO e "trocar obsidian por legacy no repositorio".** Ha **771** arquivos vivos
citando `obsidian/`, e a maioria e **registro historico datado** — oportunidades, pareceres
`RC-*`, documentos de linhagem, manifestos de montagem congelados dentro de `research/tarefas/`.
`AGENTS.md` secao 2.4 e explicita: *"Registro historico datado se clarifica com nota, nao se
reescreve."* Um parecer de 15/ago que cita `obsidian/brain/REGISTRY.md` estava **certo** em
15/ago. Reescreve-lo falsificaria o registro para consertar um link.

O escopo e **so o que o validador acusa como link quebrado**: a tabela viva de propriedade e os
wikilinks das evidencias. Essas duas superficies sao **resolviveis** — existem para apontar
para um arquivo real — e por isso apontar para um arquivo que nao existe e defeito, nao
historia.

## Custo estimado

**A reescrita e mecanica e verificavel a 100%**: substituicao de prefixo com invariante
conferivel arquivo a arquivo (o destino tem de existir). Ja medida acima: 773 de 773.

Caro e o resto, e e onde a tarefa derivada deve gastar o tempo:

- **decidir se o rename fica.** Esta oportunidade **nao** propoe reverter nem manter — propoe
  parar de mentir sobre onde as coisas estao. Se o dono quiser `obsidian/` de volta, o conserto
  e o rename inverso e esta OP morre pelo criterio 3;
- **como isso entrou sem rito.** Um rename de 3 695 arquivos na fonte legada autoritativa
  atravessou sem tarefa, sem oportunidade e sem parecer. O conserto dos links nao toca essa
  parte, e ela e a mais grave;
- **a fronteira historia x superficie viva** precisa ficar escrita, senao a proxima varredura
  reescreve os 771.

Ordem de grandeza: 1 tarefa para os links, e a segunda questao provavelmente e do dono.

## Criterio de morte

A tarefa derivada **falha** se:

1. depois da reescrita das duas superficies, `validar.js` **nao** passar — o que significaria
   que ha familia de erro que este documento nao viu;
2. alguma das 773 referencias **nao** tiver destino em `legacy/` — ja medido como 0, e a
   tarefa deve remedir antes de escrever, porque o legado pode ter mudado no meio;
3. o rename for revertido (`legacy/` de volta para `obsidian/`) — nesse caso nao ha nada a
   consertar e o defeito era o rename, nao as referencias.

## Busca de duplicata

| busca | achado |
|---|---|
| `legacy/` em `research/oportunidades/` e `research/tarefas/` | **zero** antes desta |
| `renome`, `rename` em oportunidades e tarefas | **zero** |
| `origem legada nao existe` | so a saida do validador; nenhuma OP |
| `obsidian` em OPs abertas | varias citam caminhos `obsidian/` como **fonte**, nenhuma sobre o caminho ter mudado |

**Nao e duplicata de `OP-141`** (`montar-contexto.js` nao congela ferramentas de
`research/ferramentas/`), que e sobre o resolvedor nao alcancar `.js`; esta e sobre o alvo ter
mudado de lugar.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24 quanto ao defeito aqui enunciado: o preflight passa e `montar-contexto.js` reconhece ambos os prefixos legados. O dano distinto em documentos históricos congelados não foi silenciado e continua em `OP-233`.**
