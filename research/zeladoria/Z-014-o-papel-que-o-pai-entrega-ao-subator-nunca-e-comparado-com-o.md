---
id: Z-014
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: research/ferramentas/despertar.js
origem: T-040, rodada de revisor-integrador delegada a sub-agente-1-a em 2026-08-26
ator_fechamento: agente-2
op: OP-485
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Z-014 — o papel que o pai entrega ao subator nunca e comparado com o estado atual da tarefa: recebi 'revisor-integrador' para T-040 ja em 'bloqueada' desde o evento 000024, e research/ferramentas/despertar.js so despacha esse papel na faixa 'em_conformidade' (bloqueada vai para diretor), entao a ordem delegada por DESPERTAR.md 5.6 nao tem transicao legal nenhuma

## O que esta errado

`DESPERTAR.md` §5.6 delega por prompt — o pai entrega ao subator *"a identidade, o caminho da
tarefa, e o ponteiro para este contrato e para o arquivo do papel dele. Nada mais"* —, e **nada
compara o papel afirmado pelo pai com a faixa que `research/ferramentas/despertar.js` despacharia
para o estado em que a tarefa realmente esta**. O par chega ao subator como fato, e o subator nao
tem nenhum ato que o refute.

Medido nesta rodada, com quatro leituras:

1. `research/tarefas/T-040/tarefa.md` declara `estado_operacional: bloqueada`, desde o evento
   `research/tarefas/T-040/eventos/000024-tarefa-transicao.md` (2026-08-27T01:06:04.419Z, ator
   `sub-agente-3-c`, `oportunidade: OP-484`);
2. em `despertar.js`, `revisor-integrador` aparece em **exatamente uma** faixa de `FAIXAS`:
   `{ estado: "em_conformidade", papel: () => "revisor-integrador", proximo: null }`. `bloqueada`
   nao tem faixa em `FAIXAS`: e servida depois do muro, com `papel: "diretor"` e
   `porque: "tarefa bloqueada espera decomposicao..."`;
3. `research/ferramentas/tarefas.js:92` — `NEXT.bloqueada = new Set(["contexto_pendente",
   "cancelada"])`. Nenhuma das duas e ato de integrador: `revisor-integrador.md` §7 lista
   `accept_delivery`, `reject_formal`, `reject_operational`, `record_scientific_failure` e
   `return_for_formal_fix`, e todas partem de `em_conformidade`;
4. logo o par (T-040, `revisor-integrador`) **nao e produzivel por `despertar.js`** e nao tem
   transicao legal nenhuma. A ordem chegou assim mesmo, e nenhum codigo a recusou, porque a
   delegacao a subator nao passa por codigo.

**O custo nao e hipotetico, e o proprio contrato ja o mediu.** `DESPERTAR.md` §5.5 abre
registrando *"tres agentes gastaram tres rodadas na mesma tarefa, o terceiro registrando 'nada
mudou desde a confirmacao do segundo'"*. Esta rodada seria a quarta desse formato: reconferi por
conta propria a afirmacao central de `OP-484` — indexei os 622 hashes distintos de
`fontes-legadas/` e cruzei com as 65 origens de
`research/tarefas/T-040/outbox/propriedade-pendente.md`, obtendo **0 por caminho e 0 por hash de
conteudo** — e o bloqueio se sustenta inteiro. Confirma-lo por escrito e exatamente o que §5.5
proibe gastar uma rodada fazendo, entao a rodada nao produziu transicao: produziu este item.

**Reforco lateral, ja coberto e nao duplicado:** o nome `sub-agente-1-a` que recebi ja
transicionou antes — `OP-464` registra *"T-085, rito de revisor-integrador por sub-agente-1-a"*,
e o proprio `DESPERTAR.md` §5.6 cita esse fechamento como precedente —, contra §5.6 item 1
(*"Nunca reaproveite o nome de um subator que ja transicionou"*). Isso **nao** vira item novo:
`OP-472` (aberta) ja mede a mesma falha com `sub-agente-2-a` reaproveitado em quatro rodadas do
mesmo dia. As duas sao a mesma causa que este item nomeia — **o canal pai→subator nao valida
nada**: nem o nome, nem o papel.

## O menor conserto

Acrescentar a `research/governanca/DESPERTAR.md`, em §5.6, logo apos o item 2 da lista "Como", uma
linha que torne a conferencia o primeiro ato do subator, no lugar de deixa-la implicita:

> 2-bis. **O subator confere o par antes de trabalhar.** Leia `estado_operacional` em
> `<pasta>/tarefa.md` e confirme que o papel que voce recebeu e o que `despertar.js` despacharia
> para aquele estado. Se nao for, a rodada termina ali, com a medicao escrita e **sem transicao**:
> papel entregue pelo pai nao cria autoridade que o grafo nao tem.

E uma edicao, num arquivo, e fecha o buraco pelo lado que hoje esta descoberto — o subator, que e
quem tem os artefatos na mao.

**Se a zeladoria julgar que prosa nao basta, promova**, porque o conserto de codigo nao cabe num
ato: dar a `despertar.js` um modo de conferencia sem reserva (algo como
`--verificar --tarefa T-NNN --papel P`, que responde se o par e servivel e sai diferente de zero
se nao for) exige comando novo, teste e ponteiro no contrato — e ai a checagem vira codigo, como
sao as tres recusas de separacao, em vez de continuar sendo conduta.
