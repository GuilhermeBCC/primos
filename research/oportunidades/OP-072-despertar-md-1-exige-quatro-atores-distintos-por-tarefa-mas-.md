---
id: OP-072
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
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

**Aceita e consertada em 2026-08-15, mas por decisão, não por lacuna** — a pergunta 1 do
"Custo estimado" tem resposta escrita: `research/governanca/PAPEIS.md §9` já registra, em
texto explícito, "Montador != crítico e montador != integrador **não** são impostas. É decisão
declarada: exigi-las num quadro pequeno de atores deixaria tarefa sem quem a movesse". O
código (`research/ferramentas/tarefas.js exigirSeparacao`, não tocado) impõe exatamente as
quatro exclusões que essa mesma seção tabula (`executor != montador`, `crítico != executor`,
`integrador != executor`, `integrador != crítico`) — nenhuma a mais, nenhuma a menos. Não há
divergência entre norma e código aqui: `PAPEIS.md §9` e `tarefas.js` já concordam. A
divergência estava só em `DESPERTAR.md §1`, que resumia essas quatro exclusões como "quatro
atores distintos por tarefa" — generalização que a própria `PAPEIS.md §9` contradiz uma seção
acima na hierarquia normativa.

**A pergunta 2 (varredura) foi respondida, e o resultado corrige a premissa da própria
oportunidade.** Varri `research/tarefas/*/eventos/` cruzando o ator que fechou
`contexto_pronto` contra o ator que fechou `concluida`, nas 18 tarefas concluídas com os dois
eventos registrados (as 8 mais antigas, T-008..T-015, não têm o evento `contexto_pronto` — o
estado não existia ainda, comentário em `tarefas.js:318-322`). Resultado: **cinco** tarefas
com o mesmo ator nos dois papéis — `T-021`, `T-022`, `T-023`, `T-024` e `T-035` — não uma só.
O critério de morte proposto ("varredura mostra que nenhuma... exceto T-035") é **falso como
escrito**: T-035 não é caso isolado, é ~28% (5/18) das tarefas instrumentadas. Registro isto
como acha honesto — a premissa que a oportunidade pediu para falsear não se sustentou como
formulada. Mas o resultado aponta na mesma direção da conclusão, não na oposta: uma
coincidência que se repete em mais de um quarto dos casos, sem que nenhuma delas tenha sido
sinalizada como violação (porque a checagem de código de fato não a proíbe) e sem dano
relatado nas quatro anteriores a esta oportunidade, é evidência a favor de "tolerado por
desenho", não de "lacuna rara que ninguém notou". A varredura muda o número, não o veredito.

**O que foi feito.** `research/governanca/DESPERTAR.md §1` reescrita: as mesmas três recusas
operacionais continuam descritas (executor não julga a própria entrega, mérito não vira
mesma-mão-que-rito, montador não executa dentro do próprio bundle), mas a frase "Quatro atores
distintos por tarefa, e é por isso que existem quatro agendas" foi substituída por uma
explicação que nomeia as quatro exclusões reais e diz explicitamente que o montador **pode**
coincidir com o crítico ou com o integrador, citando `PAPEIS.md §9` como a decisão que
sustenta isso. Não editei `PAPEIS.md` (já estava certo) nem `tarefas.js` (não seria necessário
mesmo se pudesse tocá-lo).

**O que ficou de fora.** Não investiguei se a frase removida ("é por isso que existem quatro
agendas") descrevia um fato operacional real sobre quantos agentes o dono roda — é uma
alegação sobre a operação fora do repositório, não sobre o que o fluxo mede, e sair dela
depois de corrigir a premissa que a sustentava é a leitura mais conservadora, não uma
investigação à parte. Também não propus um sexto par para `validateNormVsCode`: a comparação
aqui (`DESPERTAR.md §1` em prosa vs. a tabela de `PAPEIS.md §9`) não é uma enumeração
extraível por regex como os cinco pares existentes — é uma alegação numérica solta num
parágrafo, e cravar um padrão especificamente para essa frase seria um guarda de uso único.
