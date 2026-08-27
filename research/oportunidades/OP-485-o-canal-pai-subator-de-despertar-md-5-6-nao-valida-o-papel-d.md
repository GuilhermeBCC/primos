---
id: OP-485
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: Z-014, promovido pela zeladoria em 2026-08-26 (ator agente-2)
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-08-27
---

# OP-485 — o canal pai-subator de DESPERTAR.md 5.6 nao valida o papel delegado contra o estado real da tarefa: sub-agente-1-a recebeu revisor-integrador para T-040 em estado bloqueada, par que despertar.js nao produz e que nao tem transicao legal em NEXT.bloqueada

## Oportunidade

O canal pai→subator de `DESPERTAR.md` §5.6 entrega o par (tarefa, papel) por prosa de prompt, e
**nada — nem norma, nem codigo — compara o papel afirmado pelo pai com a faixa que
`research/ferramentas/despertar.js` despacharia para o estado em que a tarefa realmente esta**.
Existe, portanto, uma classe de ordem delegada sem transicao legal alguma, e o subator so a
descobre depois de gastar a rodada lendo os artefatos.

Medido em Z-014 e reconferido nesta promocao, com quatro leituras independentes:

1. `research/tarefas/T-040/tarefa.md:7` declara `estado_operacional: bloqueada`;
2. `research/ferramentas/despertar.js:172-177` — `revisor-integrador` aparece em **exatamente
   uma** faixa de `FAIXAS`, `{ estado: "em_conformidade", proximo: null }`. `bloqueada` nao tem
   faixa: e servida depois do muro (`despertar.js:682-705`) com `papel: "diretor"`;
3. `research/ferramentas/tarefas.js:92` — `NEXT.bloqueada = new Set(["contexto_pendente",
   "cancelada"])`, e nenhuma das duas e ato de integrador (`revisor-integrador.md` §7 lista
   cinco decisoes, todas partindo de `em_conformidade`);
4. logo o par (`T-040`, `revisor-integrador`) **nao e produzivel por `despertar.js`** e nao tem
   aresta de saida. A ordem chegou assim mesmo a `sub-agente-1-a`, e nenhum codigo a recusou,
   porque a delegacao a subator nao passa por codigo.

## Por que vale

O custo ja foi medido pelo proprio contrato. `DESPERTAR.md` §5.5 abre citando *"tres agentes
gastaram tres rodadas na mesma tarefa, o terceiro registrando 'nada mudou desde a confirmacao do
segundo'"*. A rodada de Z-014 seria a quarta desse formato sobre `T-040`: o subator reconferiu
`OP-484` por conta propria — indexou os 622 hashes distintos de `fontes-legadas/` contra as 65
origens de `T-040/outbox/propriedade-pendente.md`, obtendo 0 por caminho e 0 por hash — e o
bloqueio se sustentou inteiro. A rodada nao produziu transicao: produziu um item de fila.

Sem o conserto, cada delegacao §5.6 e uma aposta: o pai afirma o papel a partir do que ele
lembra do estado, e o unico ponto de deteccao e um subator disciplinado o bastante para parar a
mao. Isso e exatamente a condicao que as tres recusas de separacao deixaram de ser em 2026-08-19
— conduta virou codigo — e que aqui continua sendo conduta.

Ha um reforco lateral, ja coberto e nao duplicado aqui: o nome `sub-agente-1-a` que recebeu a
ordem ja havia transicionado (`OP-464`, `T-085`), contra §5.6 item 1. `OP-472` (aberta) mede essa
metade com `sub-agente-2-a`. As duas sao a mesma causa que esta oportunidade nomeia — **o canal
pai→subator nao valida nada**: nem o nome, nem o papel.

## Custo estimado

Duas escolhas, e a decisao entre elas e o que esta oportunidade compra.

**Barata (prosa, ~1 edicao).** Acrescentar a `DESPERTAR.md` §5.6, apos o item 2 da lista "Como",
um item `2-bis` que torne a conferencia o primeiro ato do subator: ler `estado_operacional` em
`<pasta>/tarefa.md`, confirmar que o papel recebido e o que `despertar.js` despacharia para
aquele estado, e encerrar a rodada sem transicao se nao for. Fecha o buraco pelo lado hoje
descoberto — o subator, que tem os artefatos na mao. Continua sendo conduta.

**Cara (codigo, ~1 tarefa).** Dar a `despertar.js` um modo de conferencia sem reserva
(`--verificar --tarefa T-NNN --papel P`), que responda se o par e servivel e saia com codigo
diferente de zero se nao for; mais teste, mais ponteiro no contrato. Ai a checagem vira codigo,
como as tres recusas de separacao. Nao cabe num ato de zeladoria — foi por isso que Z-014 foi
promovido em vez de resolvido.

A zeladoria nao escolheu entre as duas: a barata muda norma (`DESPERTAR.md` e
`governanca.protocolo`, do dono por `escalada-ao-dono.md` §1) e a cara nao cabe num ato. Ambas
as portas apontavam para promover.

## Critério de morte

A tarefa derivada falha se qualquer uma destas se sustentar:

- **o par ja e recusado.** Existe hoje, em `despertar.js` ou `tarefas.js`, um ato que recuse a
  ordem (`T-040`, `revisor-integrador`) com a tarefa em `bloqueada` — bastaria exibir a recusa
  reproduzindo o comando. Se existir, o buraco e de documentacao, nao de validacao;
- **a delegacao nao e por prosa.** `DESPERTAR.md` §5.6 passa a entregar o papel por um artefato
  que o codigo le e confere, tornando a comparacao automatica e o item `2-bis` redundante;
- **o par e legal por outra aresta.** `revisor-integrador` tem, em `revisor-integrador.md` §7 ou
  em `NEXT`, alguma decisao que parta de `bloqueada` — o que tornaria falsa a leitura 3 acima.

## Busca de duplicata

Buscado `subator|sub-agente` em `research/oportunidades/`, 12 arquivos com corpo. Adjacentes e
**nao** duplicadas:

- `OP-472` (aberta) — nome de subator reaproveitado em quatro rodadas. Mede a **outra metade** do
  mesmo canal (o nome), nao o papel. Citada acima como reforco, nao reaberta aqui;
- `OP-475` (aberta) e `OP-476` (encerrada) — o subator cunhado por esgotamento cai no ramo do
  muro e nunca recebe a tarefa que o gerou. Ambas sao sobre a **rota de servico** de um subator
  que passa por `despertar.js`; esta e sobre a ordem que **nao passa** por `despertar.js`
  nenhuma;
- `OP-484` (aberta) — o bloqueio de `T-040` em si. E o objeto que a rodada reconferiu, nao o
  defeito de canal que ela mediu.

Nenhuma oportunidade aberta compara papel delegado contra estado da tarefa.

## Decisão

**Encerrada em 2026-08-27, junto do cluster `OP-475`.** O canal deixou de executar o par
`(tarefa, papel)` lembrado pelo pai: o subator chama `despertar --tarefa T-NNN`, e o papel é
derivado novamente do estado atual. Se a tarefa mudou para um estado não servível, a saída é
`ordem: null` com recusa que nomeia o estado real; nenhuma tarefa substituta é reservada.

A regressão `node --test --test-name-pattern "subator" research/testes/operacao.test.js`
passou **2/2** e inclui uma tarefa que muda para `cancelada` antes de o subator acordar: o
papel antigo não é servido e a mudança aparece em `recusadas`.
