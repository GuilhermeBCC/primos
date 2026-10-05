---
id: RC-T-217
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-217
ator: agente-1
severidade: maior
estado: aberta
origem: T-217
criado_em: 2026-10-04T23:55:48-03:00
atualizado_em: 2026-10-04T23:55:48-03:00
---

# RC-T-217 — o ato aceita -> encerrada de T-217 aceita como resolvedor artefato de tarefa nao terminal e sem parecer de merito: OP-313 fecharia sobre a rodada 2 de T-066, que nenhum critico julgou

## Contrato e execução

Prometido (`tarefa.md`, critério de aceitação e critério de morte 2-4): um texto de nível 2 que
atribui a **exatamente um** papel o ato `aceita → encerrada` fora da origem, com três provas
(artefato existente, comando que reconfere o critério da OP, encerrador ≠ produtor) e as
vedações pedidas; prova de aplicação às seis OPs; diff só na lista autorizada; catraca e
preflight passando.

Medido nesta revisão (ator `agente-1`, 2026-10-04):

- sha256 dos seis arquivos vivos = coluna "depois" de `outbox/resultado.md` §2, nos seis
  (`sha256sum` em cada um);
- `git diff --stat 2eb42c40 HEAD -- research/governanca AGENTS.md research/ferramentas/oportunidades.js research/governanca/protocolos/escalada-ao-dono.md`
  → só os seis arquivos, 53 inserções, 4 remoções; `AGENTS.md`, `escalada-ao-dono.md`,
  `DEC-*` e `oportunidades.js` fora;
- `node research/ferramentas/catraca-normativa.js` → exit 0, `PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos`;
- `grep -m1 '^estado:'` nas seis OPs e em OP-408 → as sete `aceita`;
- `git cat-file -e HEAD:<p>` nos quatro artefatos de T-082/T-066 da tabela e
  `git cat-file -e 5ba23e94:research/ferramentas/retrospectiva.js` → todos existem; `ator` dos
  eventos 000011 (T-082) = `agente-4`, 000020 (T-082) = `agente-1`, 000015 (T-066) = `agente-1`;
  `ator_fechamento` de Z-090 = `agente-3` — batem com a coluna "produtor" da tabela;
- números de evento citados neste parecer (T-082 000011 e 000020; T-066 000015 a 000023; T-217
  000002 a 000008) saem de `ls research/tarefas/T-NNN/eventos/` e de `grep -m1 '^ator:'` /
  `grep -m1 '^estado_destino:'` em cada arquivo, rodados nesta revisão;
- os três `grep -c` de OP-276/OP-281 sobre `T-082/tarefa.md` → `1`, `0`, `1`, como escrito.

Lacuna: as três provas conferem que o artefato **existe**, não que ele **passou pelo rito**. O
texto não restringe o resolvedor a artefato julgado, e a própria prova de aplicação usa um que
não foi.

## Achados

### 1. `maior` — o resolvedor pode ser entrega não julgada de tarefa viva, e então o ato vira juízo de mérito pelo integrador

Evidência, por comando:

- `grep -m1 '^estado_operacional' research/tarefas/T-066/tarefa.md` → `bloqueada` (não
  terminal);
- eventos de T-066 (`grep -E '^(estado_destino|ator|oportunidade):'` em 000015-000023): a rodada
  2 (000015, `agente-1`) foi a `resultado_entregue`; 000017 foi a `bloqueada` com o executor
  recusando julgar; 000018-000022 reabriram para uma rodada 3 de **conferência**; 000023 voltou a
  `bloqueada` por `OP-798`. Nenhum evento leva a rodada 2 a `em_conformidade`: o mérito dela
  nunca foi fechado por crítico;
- `research/oportunidades/OP-313-…log.md` entrada 3 (planejador, triagem 2026-08-31):
  *"conserto exige tarefa derivada com rito completo, decide merito de evidencia"*;
  `papel_alvo: agente-cientifico`;
- `grep -n -i "mérito" research/governanca/papeis/revisor-integrador.md` → linhas 12 e 36:
  mérito não é do integrador, e julgá-lo de novo é o que o papel proíbe.

A tabela de §3 do resultado designa, para OP-313, o `revisor-integrador` com artefato
`T-066/eventos/000015` + `T-066/outbox/resultado.md` §0 e comando "recontar as oito linhas sob
uma regra única de nível" — e declara que a vedação 1 não alcança porque T-066 não **declara**
OP-313 como origem. Lido assim, o texto novo autoriza um integrador a fechar uma OP cujo
critério de morte é de mérito (*qual regra de nível vale*), usando como prova a entrega de uma
tarefa ainda viva que nenhum crítico julgou. É exatamente o atalho que a condição 3 de
`AGENTS.md` §2.5 fecha para claims, reaberto para oportunidades. A vedação 1 só cobre a tarefa
**derivada**; a tarefa **criticada** pela OP, que é onde o resolvedor costuma morar, ficou de
fora.

Não invalida o resto: a designação de um papel único, as três provas e as outras cinco linhas
da tabela sobrevivem (OP-276/281/817 apontam para T-082 `concluida`; OP-371 para commit e item
de zeladoria fechado; OP-810 para nota datada). Reduz o escopo: o texto **não** pode ser lido
como suficiente para toda OP `aceita` fora da origem.

**Menor conserto**: uma quarta vedação no bloco de `revisor-integrador.md` (e uma frase no
item de `oportunidades.md` §5): *o artefato resolvedor tem de ter atravessado o próprio rito —
tarefa `concluida`, item de zeladoria fechado ou commit integrado —; entrega em `outbox/` de
tarefa não terminal, ou cuja última rodada não teve parecer de mérito, não serve, e a OP fica
`aceita`*. Com isso a linha de OP-313 da tabela passa a "fica `aceita`", como OP-371 já fica
pela vedação 2.

Declaração de interesse: `agente-1` (este revisor) é o ator da rodada 2 de T-066, o artefato que
o achado diz que **não** deveria servir de resolvedor. O achado restringe o uso do próprio
artefato; não o promove.

### 2. `menor` — a prova de aplicação não reconfere por comando o critério de OP-313

A coluna "comando" da linha de OP-313 é uma instrução ("recontar ... e conferir que o total
fica `< 6`"), não um comando. T-066 tem um (`outbox/resultado.md` §12, segundo o motivo do
evento 000015), e a tabela não o nomeia. Não altera a conclusão porque a tabela é leitura do
texto, não execução do ato. Menor conserto: nomear o comando da §12 de T-066 na linha.

## Explicação rival

Explicação mais barata para "o texto fecha a lacuna de OP-818": ele fecha a lacuna **de
autoria** (quem pode), não a de **qualidade do resolvedor** (o que pode servir). Medido nas
seis linhas: as cinco cujo resolvedor está em tarefa `concluida`, commit ou nota datada passam
sem depender do texto novo para nada além do nome do papel; a única linha em que o texto
precisaria **recusar** algo além de leitura (OP-313) é a que ele aceita. A rival não derruba a
entrega — o papel único e as três provas são reais —, mas mostra que a proteção declarada
("para não abrir rota de fechar OP sem artefato") é mais estreita do que a rota que o texto
abre. Daí `maior`, não `bloqueante`: o critério de morte (2) pede um papel e as três provas, e
os dois estão lá.

## O que não caiu

- exatamente um papel por OP: o texto diz "de nenhum outro papel" em
  `revisor-integrador.md` e repete em `oportunidades.md` §5 e `PAPEIS.md` §6; `grep -n -i "encerr"`
  em `planejador.md`, `curador.md`, `zelador.md` e `FLUXO.md` não acha atribuição concorrente
  de encerrar oportunidade;
- as três provas estão escritas, verificáveis por comando, e a prova (iii) recusa um ator
  concreto (OP-371 × `agente-3`);
- o diff ficou nos seis arquivos autorizados, com `.log.md` de motivo real; nenhuma âncora de
  nível 3 tocada (catraca);
- "§1, depois do item 10" resolve: `grep -n "^## \|^10\." revisor-integrador.md` → item 10 na
  linha 39, dentro de `## 1.` (linha 18), e `## 1-bis.` só na 150;
- quórum de nível 2: executor `agente-3` (eventos 000002-000007), crítico `agente-1` (000008 e
  este parecer); o integrador terá de ser um terceiro, e o fluxo confere;
- OP-408 fica fora e a vedação 3 a protege; `OP-827` registra o rótulo; `OP-828` registra a
  falta de gatilho — os dois achados laterais estão encaminhados.

## Oportunidades

Nenhuma nova: o achado 1 é conserto do texto desta tarefa e cabe na própria reescrita de
escopo; a guarda em código (`oportunidades.js encerrar` exigir artefato rastreado / tarefa
terminal) é a mesma pergunta que `OP-828` deixa para depois do julgamento da norma.
