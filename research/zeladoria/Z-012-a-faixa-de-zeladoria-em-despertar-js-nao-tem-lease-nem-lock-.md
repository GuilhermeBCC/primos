---
id: Z-012
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: research/ferramentas/despertar.js
origem: rodada de zelador de agente-1 em 2026-08-26
ator_fechamento: agente-3
op: OP-477
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Z-012 — a faixa de zeladoria em despertar.js nao tem lease nem lock de rodada: tres zeladores concorrentes drenaram a mesma fila em 2026-08-26 e a promocao duplicada de Z-011 gerou OP-475 e OP-476 com o mesmo achado

## O que esta errado

A faixa de zeladoria em `research/ferramentas/despertar.js` (linhas 449-470) e a unica faixa
servida **sem lease e sem lock**: ela le `listarZeladoria(...)` e devolve a ordem a **qualquer**
ator que acorde, sem marcar que a fila ja esta sendo drenada. As faixas de tarefa tem claim
lease; `montando_contexto` ganhou TTL em 2026-08-26; esta nao tem nada.

Medido na propria rodada que criou este item, em 2026-08-26 (`research/zeladoria/.ledger.jsonl`,
eventos `reserva` numeros 9-11 e os fechamentos seguintes): tres despertares serviram a mesma
ordem *"drenar a fila de zeladoria: 3 item(ns) aberto(s)"* — `agente-1`, `agente-2` e `agente-3`
—, e os tres trabalharam sobre `Z-009`, `Z-010` e `Z-011` ao mesmo tempo.

O dano nao foi hipotetico e nao foi contido pelo lock de `trocarEstado`, porque esse lock chega
tarde demais: ele protege o **fechamento** do item, nao o **trabalho** que vem antes. Efeito
medido:

- **`Z-011` foi promovido uma vez, mas duas oportunidades nasceram do mesmo achado**:
  `agente-2` criou `OP-475` as 22:31:09Z; a minha rodada, que ja tinha lido o item e redigido o
  corpo, criou `OP-476` com o mesmo conteudo cerca de um minuto depois. `OP-476` foi encerrada
  como duplicata (commit `8d8f291`), entao a fila de ciencia nao ficou suja — mas so porque um
  humano nao precisou ser o segundo par de olhos;
- **`Z-010` foi consertado por um ator e fechado por outro**: o `try/catch` e o teste de
  regressao sairam da minha rodada; `agente-2` os verificou na arvore de trabalho, commitou
  (`475123f`, `c811cc4`) e resolveu o item. O resultado esta certo, mas o ledger registra um so
  ator para um trabalho de dois, e o `--motivo` gravado descreve trabalho que o ator que assinou
  nao fez.

O contraste que mostra que isto e defeito e nao desenho: `zeladoria.js` **ja** paga o custo de
concorrencia onde ele e barato — `withLock` em `trocarEstado`, e a guarda que so deixa fechar
item `aberta`, ambas escritas depois de medir quatro `resolver` simultaneos (`F4`, comentario do
arquivo, linha 37). A concorrencia foi tratada no ultimo passo e ignorada no primeiro.

Contraponto honesto: nada foi perdido nesta rodada e nenhum item ficou aberto. O custo medido e
trabalho duplicado e proveniencia borrada, nao corrupcao de estado.

## O menor conserto

Nao esta claro que exista um "menor conserto" de um ato so, e quem pegar deve decidir entre pelo
menos duas rotas antes de escrever codigo — por isso o corpo para aqui em vez de prescrever:

- dar a faixa de zeladoria uma lease curta como as outras faixas, chaveada pela fila e nao por
  item, de modo que o segundo despertar veja a drenagem em curso e siga para a faixa seguinte;
- ou manter a fila aberta a varios atores e mover a deduplicacao para `oportunidades.js criar`,
  que hoje nao checa se ja existe OP com a mesma origem `Z-NNN`.

Se a escolha entre as duas exigir julgamento fora do zelador, a saida e `zeladoria.js promover
--op`.
