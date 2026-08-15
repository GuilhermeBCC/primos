---
id: OP-072
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-035 (agente-3, revisor-integrador)
papel_alvo: curador
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-072 — DESPERTAR.md 1 exige quatro atores distintos por tarefa, mas nenhum portao mede o par montador-contexto/revisor-integrador: em T-035 o mesmo ator fez os dois e a transicao para concluida passou

## Oportunidade

`DESPERTAR.md` §1 afirma **quatro atores distintos por tarefa** e nomeia três recusas — executar
e julgar a própria entrega, dar o parecer e atestar a conformidade, montar o contexto e executar
dentro dele. O par **montador-contexto → revisor-integrador** não está entre elas e nenhum portão
o mede: em `T-035`, `agente-3` congelou o bundle (eventos 000003–000004, 14/ago) e atestou a
conformidade (evento 000010, 15/ago), e `tarefas.js transition --status concluida` não levantou
`SEPARACAO_VIOLADA` nem `QUORUM_INSUFICIENTE`. A tarefa fechou com **três** atores cobrindo
quatro papéis.

## Por que vale

É `divergencia-nao-comparada` clássica: a norma diz quatro, o código conta três recusas, e nada
comparava as duas leituras até esta rodada exercitar o par que falta. O risco não é hipotético —
quem monta o bundle escolhe as fontes, congela a allowlist e **pré-registra os digests que a
integração depois confere**. Deixar o mesmo ator fechar o ciclo significa que a âncora externa que
`RC-T-035` usou para excluir a rival da circularidade (*"o valor estava pré-registrado em
`instrucoes.md` antes da execução"*) foi escrita e verificada pela mesma mão. Em `T-035` isso não
produziu dano — o executor e o crítico são terceiros e remediram tudo de forma independente — mas
a garantia veio do acaso da fila, não de um portão.

Não fazer custa a credibilidade do número que a §1 anuncia: agenda com três agentes ativos nunca
consegue quatro atores, e a norma passa a descrever um estado que o sistema não alcança.

## Custo estimado

Baixo para **medir**, e a medição é o que importa. Duas perguntas em aberto que a tarefa derivada
tem de responder antes de mexer em código:

1. a omissão é **decisão** ou **lacuna**? Montar contexto e integrar são atos disjuntos — um
   escolhe as fontes, o outro confere digests contra o legado vivo — e pode ter sido julgado
   separação suficiente. `PAPEIS.md` §9 e o histórico de `DEC-004`/`DEC-005` decidem isso, não eu;
2. quantas tarefas já fecharam assim? Varredura sobre `research/tarefas/*/eventos/` cruzando ator
   por transição — barata, e diz se `T-035` é caso isolado ou padrão.

Se a resposta for lacuna, o conserto é um predicado a mais no mesmo lugar que já recusa os outros
três pares. **O que o torna caro** é a fila: com três agendas, exigir quatro atores distintos pode
travar tarefa de migração em `em_conformidade` sem ninguém elegível — o conserto tem de vir com a
contagem de agentes ativos, ou troca um defeito silencioso por um deadlock.

## Critério de morte

A varredura de `research/tarefas/*/eventos/` mostra que **nenhuma** tarefa concluída teve o mesmo
ator em `montando_contexto`/`contexto_pronto` e em `em_conformidade → concluida`, exceto `T-035`,
**e** `PAPEIS.md` §9 registra a disjunção montador/integrador como separação deliberada. Nesse
caso não há divergência a consertar: o texto da §1 é que deve nomear as três recusas que existem,
em vez de anunciar quatro atores.

## Busca de duplicata

Buscado em `research/oportunidades/` por `mesmo ator`, `quatro atores`, `separacao`,
`montador.*integrador`. Encontrado e conferido como **eixo diferente**:

- **`OP-056`** (aberta) — `labs.js encerrar` aceita o mesmo ator que dirige o lab. É ausência de
  *segundo* ator numa transição destrutiva de lab; esta é ausência do *quarto* ator no ciclo de
  tarefa, e o portão que falha é o de `tarefas.js`, não o de `labs.js`;
- **`OP-035`** (`T-033` fechou sem parecer nenhum) e **`OP-030`** (`--reservar` transiciona sem
  conferir o artefato) — ambas sobre o degrau de veredito. `DESPERTAR.md` §2 já absorveu as duas
  com `proximo_estado: null`, e essa correção **funcionou** aqui: recebi a ordem sem transição
  automática e transicionei só depois de conferir. O que sobra é a identidade do ator, que nenhuma
  das duas mede.

Nenhuma duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
