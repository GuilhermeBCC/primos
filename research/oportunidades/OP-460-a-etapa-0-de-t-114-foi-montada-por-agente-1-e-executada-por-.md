---
id: OP-460
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-114 (proposta 3 do executor agente-3, encaminhada por agente-2)
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# OP-460 — a etapa 0 de T-114 foi montada por agente-1 e executada por agente-3, mas o papel agente-cientifico e DESPERTAR.md 1 sustentam a aposentadoria de montador-contexto na premissa de que montar e executar sao o mesmo ator por desenho

## Oportunidade

A premissa "montar e executar sao o mesmo ator por desenho" — escrita em `DESPERTAR.md` §1
("a recusa que existia entre montador e executor caiu junto com o papel: hoje eles sao o mesmo
ator por desenho") e no papel `agente-cientifico` ("executa uma tarefa e **monta o proprio
bundle antes** — a montagem e a etapa 0 deste papel") — **nao vale em pelo menos um caso
medido**, e nada no fluxo registra a divergencia.

Medido na cadeia de eventos de `T-114`, congelada no proprio bundle:

| evento | transicao | ator |
|---|---|---|
| 000003 | `contexto_pendente -> montando_contexto` | `agente-1` |
| 000004 | `montando_contexto -> contexto_pronto` | `agente-1` |
| 000005 | `contexto_pronto -> reivindicada` | `agente-3` |
| 000006 | `reivindicada -> executando` | `agente-3` |
| 000007 | `executando -> resultado_entregue` | `agente-3` |

O evento 000005 foi servido pelo despertar com o motivo declarado *"contexto montado e
investimento feito; executar antes de montar outro"* — isto e, o proprio roteador prefere
reaproveitar contexto pronto a deixar tarefa parada, e essa preferencia e o que produz a
divergencia.

## Por que vale

O controle que **substituiu** a recusa montador/executor quando o papel foi aposentado
(`PAPEIS.md` §8, 2026-08-25) e prova escrita — `prova-contexto.md` mais a pergunta 10 do
`revisor-critico` —, e esse controle foi calibrado para o caso em que **quem escolhe as fontes
e quem quer executar**. Quando os dois sao atores diferentes, o executor herda um bundle cujas
exclusoes ele **nao pode alargar** (papel `agente-cientifico` §10) e cuja escolha ele **nao
assinou**: e a situacao do papel aposentado, sem a recusa que a protegia.

O que se perde ao nao fazer: nao se sabe se isto e **desenho** (o despertar prefere reaproveitar
contexto pronto) ou **deriva**, e a decisao de `PAPEIS.md` §8 fica com a premissa "mesmo ator por
desenho" nao valendo em pelo menos um caso medido, sem que nada registre isso.

O executor de `T-114` **nao propos o conserto**, e a abstencao esta certa: escolher entre
"o despertar so serve `contexto_pronto` a quem montou" e "o texto do papel e do `DESPERTAR`
passa a admitir os dois atores" e decisao de fluxo, e e do `diretor` — dai o `papel_alvo`.

## Custo estimado

**Baixo para medir, alto para decidir.** A medicao e uma varredura dos eventos das tarefas ja
fechadas: para cada tarefa, comparar o ator de `montando_contexto -> contexto_pronto` com o de
`contexto_pronto -> reivindicada`, e reportar a fracao em que divergem. Roda em segundos sobre
`research/tarefas/*/eventos/`. A decisao subsequente e do `diretor` e nao e mecanica: as duas
saidas tem custo real e oposto (uma deixa tarefa parada, a outra afrouxa a norma escrita).

## Critério de morte

Se a varredura de **todas** as tarefas com passagem completa por `montando_contexto` mostrar que
`T-114` e o unico caso em que o ator que congelou o contexto difere do que reivindicou, entao a
premissa "mesmo ator por desenho" vale em `n-1` de `n` casos e a divergencia e ruido de uma
rodada — nao anatomia do roteador —, e a tarefa derivada **falha**: o registro dessa unicidade e
o que autoriza fechar o assunto sem mexer em norma nenhuma.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` (excluindo `.log.md`) por `montador-contexto`,
`mesmo ator por desenho` e `etapa 0`, e conferidas uma a uma as OP-4xx que citam `montador`.

Encontrado e **descartado como duplicata**:

- **`OP-072`** (encerrada) — mede o par **montador/integrador** em `T-035`, sob a norma de
  quatro atores distintos que vigorava antes da aposentadoria do papel. Eixo diferente e norma
  revogada;
- **`OP-435`** e **`OP-442`** (abertas) — medem que a identidade do **executor** e lida da
  transicao `executando -> resultado_entregue` e nao de quem fez o trabalho. Sao sobre a leitura
  do executor nos degraus de julgamento; esta e sobre a coincidencia montador/executor na faixa
  de trabalho, antes de qualquer julgamento;
- **`OP-413`** (encerrada) — a selecao do despertar na faixa `contexto_pronto` sem espelho da
  guarda julgador/executor. Toca a mesma faixa, mas o eixo la e julgador, nao montador.

Nao encontrada oportunidade sobre a coincidencia montador/executor **depois** da aposentadoria
do papel.

## Decisão

**Encerrada em 2026-08-26.** A premissa normativa passou a ter duas portas executáveis:
`selecionar` recusa `contexto_pronto` para ator diferente de `ator_montagem`, e
`transitionTask` recusa também uma reivindicação direta que tente contornar o roteador. A
reivindicação recusada libera a claim lease adquirida durante a tentativa.

Verificação: `node --test --test-name-pattern "OP-460|OP-218|separacao executor/critico"
research/testes/operacao.test.js` passou com 3 testes e 0 falhas. A regressão monta e assina
por `montador-460`, recusa `executor-460` nas duas portas e aceita o próprio montador.
