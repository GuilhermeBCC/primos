---
id: RC-T-167
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-167
ator: agente-1
severidade: maior
estado: resolvida
origem: T-167
criado_em: 2026-09-07T13:33:34-03:00
atualizado_em: 2026-09-07T14:19:21-03:00
---

# RC-T-167 — caminho D produz vinculo falso medido (OP-651 -> T-159) e o limite declarado na secao 4 contradiz a propria tabela publicada

## Contrato e execução

A secao 4 de `research/tarefas/T-167/outbox/resultado.md` propoe dois caminhos novos de
vinculo OP->tarefa — **B2** (o carimbo `Encaminhada para T-NNN` tolerante a `**negrito**`,
crase e a redacao `Tarefa derivada:`) e **D** (a linha da tabela `## Entradas` do `.log.md`
que menciona `em_tarefa`) — e sobre eles apoia o numero central novo: alcance de 20/29 para
29/29, `sem_vinculo` de 9 para 0, `orfas` de 16 para 25. A secao 8.1 chama a tolerancia de
"conserto zero", "independente da decisao de norma", e a primeira proposta de
`outbox/propostas.md` a encaminha para a fila.

O limite declarado ao fim da secao 4 e, verbatim:

> **Limite declarado:** B2 e D nao foram validados fora das nove; sobre as 20 que A ou B ja
> alcancavam eles nao acrescentaram nem removeram nada, o que e consistente mas nao e prova de
> que nao produzem falso positivo em outro acervo.

**A lacuna:** a segunda oracao e falsa, e o contraexemplo esta impresso na propria tabela que
a entrega publica.

## Achados

### 1. `severidade: maior` — caminho D acrescentou um vinculo falso a uma das 20, e a tabela da entrega o mostra

`research/tarefas/T-167/outbox/tabelas/vinculo-v2-R1.json`, campo `vivas_depois`, medido pela
entrega em 2026-09-07T16:08:21Z, traz verbatim:

```
"OP-651 -> T-159:concluida,T-167:executando"
```

`OP-651` esta entre as 20 alcancadas por A (a linha `Oportunidade de origem: ... (OP-651)` que
`planejar.js:342` cunha no corpo de `T-167`), e a sua tarefa derivada e **`T-167`**, nao
`T-159`. `T-159` e a tarefa em cujo **fechamento** `OP-651` nasceu.

Reproduzido por caminho proprio. Rodei `node research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js`
em **2026-09-07T16:24:54Z** e a mesma linha aparece, com o estado de `T-167` ja movido:

```
"OP-651 -> T-159:concluida,T-167:resultado_entregue"
```

E escrevi um auditor proprio que aplica separadamente B2 e D a todas as oportunidades
`em_tarefa` e `encerrada` do acervo e reporta o que **so** D acrescenta. Rodado em
**2026-09-07T16:26:19Z**, ele devolve exatamente uma linha:

```json
{"ops_com_extra_por_D": 1,
 "itens": [{"op":"OP-651","estado":"em_tarefa","extra_por_D":["T-159"],
   "linha":"| 1 | 2026-09-07 | sistema | T-159 (fechamento, por sub-zelador-1 no papel zelador, ordem do dono): OP-626 ficou em_tarefa apontando para T-159 concluida e nao "}]}
```

A causa e mecanica: `caminhoD` aceita **qualquer** `T-NNN` numa linha de tabela do `.log.md`
que contenha a palavra `em_tarefa`, e a linha 1 do historico de `OP-651` contem as duas coisas
por acidente — ela cita `T-159` porque `T-159` e a **origem** do registro, e cita `em_tarefa`
porque descreve o defeito de `OP-626`. E o mesmo modo de falha pelo qual o zelador descartou o
campo `oportunidade:` dos eventos, e o mesmo pelo qual a propria entrega descartou o caminho C
na secao 4 (`OP-007` recebendo `T-105`, `T-109`, `T-124` quando a origem e `T-009`): mencao
nao e origem.

**O que agrava:** no mesmo JSON, o campo `recuperadas` mostra `so_por_D: []` nas nove linhas —
**D nao recuperou nenhum vinculo verdadeiro**. Conferido por mim as 16:24:54Z: as nove
recuperacoes sao todas de B2. O saldo medido de D e portanto **0 vinculo verdadeiro, 1 vinculo
falso**.

**Menor conserto:** retirar `caminhoD` do instrumento e da proposta 1 de `outbox/propostas.md`,
deixando so B2, e trocar a segunda oracao do limite da secao 4 por uma que nomeie o falso
positivo medido: *"D acrescentou `T-159` a `OP-651`, que A ja alcancava, e nao recuperou nenhum
vinculo verdadeiro; por isso so B2 e proposto"*. Nao e preciso remedir nada: os 25 e o
`sem_vinculo: 0` saem inteiros de B2.

### 2. `severidade: menor` — a tolerancia de B2, essa sim, nao produziu vinculo falso, e isso precisa ficar escrito com o comando

A entrega afirma a tolerancia sem publicar a varredura que a defende. Eu a fiz e ela **passa**;
o achado aqui e so que o numero nao esta na entrega. Auditor proprio sobre os 653 documentos de
`research/oportunidades/`, **2026-09-07T16:25:33Z**: `RE_B2` casa **59** vezes no acervo
inteiro e **10** delas vao alem do caminho B. As dez, lidas uma a uma com a secao em que caem:

| documento | secao | texto casado |
|---|---|---|
| `OP-003` L61 | `## Decisão` | ``Encaminhada para **`T-012`**`` |
| `OP-004` | `## Decisão` | ``Encaminhada para **`T-013`**`` |
| `OP-007` L83 | `## Decisão` | ``Encaminhada para **`T-009`**`` |
| `OP-008` L69 | `## Decisão` | ``Encaminhada para **`T-010`**`` |
| `OP-009` L61 | `## Decisão` | ``Encaminhada para **`T-011`**`` |
| `OP-010` L96 | `## Decisão` | ``Encaminhada para **`T-008`**`` |
| `OP-011` L85 | `## Decisão` | ``Encaminhada para **`T-014`**`` |
| `OP-012` L64 | `## Decisão` | ``Encaminhada para **`T-015`**`` |
| `OP-015` L65 | `## Decisão` | ``Encaminhada para **`T-008`**`` |
| `OP-105` L124 | `## Decisão` | ``**Tarefa derivada: `T-052`**`` |

Uma ocorrencia por documento, todas dentro de `## Decisão`, todas apontando tarefa existente.
Nenhuma prosa do tipo *"a tarefa derivada T-NNN"* foi capturada em documento nenhum do acervo.
**A tolerancia de negrito nao cria vinculo falso** — quem cria e D.

**Menor conserto:** publicar na secao 4 a contagem da varredura de B2 sobre o acervo inteiro
(matches totais, matches alem de B, e que todos caem em `## Decisão`), que e o que sustenta a
proposta 1.

## Explicação rival

A explicacao mais barata para "o alcance subiu de 20 para 29" seria *"os dois caminhos novos
sao permissivos e estao inventando vinculo"*. Ela foi construida e **eliminada para B2**, pela
varredura documento a documento acima: 10 matches novos, 10 carimbos literais na secao certa.
Ela **nao** foi eliminada para D, e para D ela e a explicacao correta do unico vinculo que D
acrescenta.

Uma segunda rival — *"o `sem_vinculo: 0` e efeito de D, nao de B2"* — foi testada e cai:
`so_por_D` esta vazio nas nove recuperadas, medido as 16:24:54Z.

## O que não caiu

- **o numero central**. `node research/tarefas/T-167/outbox/codigo/medir-orfas.js` em
  **2026-09-07T16:24:42Z**: 653 oportunidades (389 `encerrada`, 132 `aceita`, 72 `aberta`, 31
  `recusada`, 29 `em_tarefa`), 167 tarefas, **16 orfas**, 4 vivas, 9 sem vinculo, 0 vinculo
  quebrado — identico ao publicado. `medir-orfas-v2.js` as 16:24:54Z: `orfas_depois: 25`,
  `alcance_com_B2_e_D: 29`, `sem_vinculo_depois: 0`;
- **o efeito do defeito no numero e nulo hoje**: `OP-651` fica classificada `viva` com ou sem
  `T-159`, porque `T-167` esta viva. Os 25 e o alcance 29/29 nao dependem de D;
- **o criterio de morte 1 nao dispara**: 16 >= 10, e nenhuma das 16 tem tarefa vinculada em
  estado nao terminal (as 16 sao 15 `concluida` mais `OP-018 -> T-032:falhou`, com o estado
  reduzido dos eventos).

## Oportunidades

Nenhuma nova alem das tres que ja confirmei em `research/tarefas/T-167/outbox/propostas.md`; a
primeira delas e onde o menor conserto deste parecer deve entrar, com D retirado do escopo.
