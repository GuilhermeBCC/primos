---
id: OP-552
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-120 (ordem de escalada por esgotamento, agente-3, 2026-09-01)
papel_alvo: diretor
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# OP-552 — a ordem de escalada por esgotamento em degrau de veredito cria, no proprio --reservar do pai, uma lease_veredito em nome do pai, e essa lease e o que recusa o subator que a mesma ordem manda cunhar: em T-120 a lease 7f8897c9 nasceu 12:18:05.154Z para agente-3 e o despertar de sub-agente-3-g as 12:19:10Z devolveu ordem null com 'veredito em curso por agente-3'

## Oportunidade

<!-- uma frase falseável -->

Quando a tarefa esgotada esta num estado de veredito, o `--reservar` do **proprio pai** cunha
uma `lease_veredito` em nome do pai, e essa lease e exatamente a guarda que recusa o subator
que a mesma ordem manda cunhar — entao a escalada por esgotamento em degrau de veredito nao
consegue terminar, e a rodada do unico subator permitido e gasta numa recusa mecanica.

## Por que vale

<!-- ganho concreto, e o que se perde ao não fazer -->

MEDIDO em 2026-09-01, na rodada de `agente-3` sobre `T-120`. A cadeia e exata e nao depende
do relato:

| instante (UTC) | ato | resultado |
|---|---|---|
| 12:18:05.154Z | `npm run research:despertar -- --ator agente-3 --reservar` | ordem `T-120`, `papel: diretor`, `tipo_ordem: escalada_esgotamento`, `subator: sub-agente-3-g`, `proximo_estado: null`, **`lease_veredito_token: 7f8897c9-4499-4a0d-87fe-6afa7bf15834`** |
| 12:18:05.154Z | efeito colateral do mesmo ato | `research/tarefas/T-120/lease/veredito/em_conformidade-2026-09-01T03-01-04-427Z/lease.md` com `owner: agente-3`, `expira_em: 2026-09-01T13:18:05.154Z` |
| ~12:19:10Z | `npm run research:despertar -- --ator sub-agente-3-g --tarefa T-120 --reservar` | `ordem: null`, `recusadas: [{ id: "T-120", motivo: "veredito em curso por agente-3 ate 2026-09-01T13:18:05.154Z" }]` |

O token do passo 3 e o **mesmo** entregue ao pai no passo 1: o bloqueio nao veio de terceiro,
veio do proprio ator que recebeu a ordem de escalar.

Leitura de `research/ferramentas/despertar.js` que fecha a causa:

- linha 707-711: `esgotada` dispara `servirEscalada(...)`, que devolve a ordem com
  `papel: diretor`, `tipo_ordem: escalada_esgotamento` e `proximo_estado: null` — nulo porque
  a ordem e **diretorial**, nao porque o pai va julgar;
- linha 1096-1107: `if (ordem.tarefa && !ordem.proximo_estado)` e
  `ESTADOS_DE_VEREDITO.has(ordem.estado_atual)` cunham a lease de veredito em nome de `ator`.
  A condicao **nao olha `tipo_ordem`**, entao a ordem de escalada — cuja premissa e que este
  ator esta *barrado* daquele degrau — recebe a marca de "estou julgando este degrau";
- linha 720-722: no despertar do subator, `leaseVeredito.owner !== ator` empilha a recusa;
- linha 1111: o desvio para outra tarefa e guardado por `!options.tarefa`. Como o subator
  desperta com `--tarefa` (obrigatorio por `DESPERTAR.md` 5.6, e correto), nao ha desvio: a
  saida e `ordem: null`.

**O que se perde ao nao consertar.** A escalada e determinística nesse ponto: nenhuma tarefa
esgotada em estado de veredito pode ser drenada pelo mecanismo de 5.6 enquanto o pai for
obrigado a `--reservar`. Pior, o custo e invisivel no ledger — o pai cumpre a ordem, o subator
e cunhado e queima o nome, e a rodada aparece como escalada executada, enquanto `T-120` nao se
move. E o mesmo modo de falha que `OP-497` descreve ("a escalada aparece como cumprida no
ledger ... enquanto o esgotamento que a motivou permanece"), por outra causa.

**Nao medido**: o comportamento da rodada seguinte do pai enquanto a lease dele ainda vive.
Pela leitura de 1097 (`!ordem.lease_veredito_token`) e 1110 (`LOCK_BUSY`), a segunda tentativa
tenderia a recusar a propria escalada; nao foi observado, e nao deve ser afirmado sem medir.

## Custo estimado

<!-- ordem de grandeza, e o que a torna cara -->

Baixo em codigo, baixo em desenho. A ordem ja se autodeclara: `servirEscalada` grava
`tipo_ordem: "escalada_esgotamento"`, e o bloco de 1096 so precisa excluir esse tipo antes de
cunhar. A lease de veredito existe para impedir trabalho duplicado no degrau de julgamento
(`OP-358`), e a ordem de escalada nao e trabalho nesse degrau — e trabalho de diretor sobre a
falta de ator, por definicao feito por quem esta barrado dali.

O que torna o conserto delicado, e nao caro: nao remover a lease dos degraus de veredito
legitimos. A distincao e `tipo_ordem`, nao `proximo_estado`.

## Critério de morte

<!-- obrigatório: a medição que faria a tarefa derivada falhar -->

Com o conserto aplicado, numa tarefa em estado de veredito com o quadro esgotado:

1. `despertar --ator <pai> --reservar` devolve `tipo_ordem: escalada_esgotamento` **sem**
   `lease_veredito_token`, e nenhum `lease.md` novo aparece sob
   `research/tarefas/<T-NNN>/lease/veredito/`;
2. `despertar --ator <subator-da-ordem> --tarefa <T-NNN> --reservar`, na sequencia, devolve
   `ordem` **nao nula** para `<T-NNN>`.

**A tarefa falha** se (1) ainda cunhar a lease, ou se (2) continuar `null` com motivo de lease
de veredito — isto e, se a causa medida aqui nao for a causa real, ou for so uma de varias.
Falha tambem se o conserto suprimir a lease num degrau de veredito **normal**: repetir o
degrau `em_revisao -> em_conformidade` com dois atores simultaneos e verificar que o segundo
continua sendo recusado.

## Busca de duplicata

<!-- o que foi buscado, e o que foi encontrado -->

Buscado em `research/oportunidades/` por `escalada`, `subator` cruzado com `lease`,
`lease de veredito`, `lease_veredito` e `LOCK_BUSY`.

- **`OP-453`** (encerrada) — a escalada existia e nunca era servida. Consertada: aqui ela
  **foi** servida. Nao e esta;
- **`OP-459`** (encerrada) — esgotamento em `em_conformidade` nao tinha saida que preservasse
  o trabalho; e sobre o *menu* do diretor, nao sobre o despertar do subator. Nao e esta;
- **`OP-475`** (encerrada) — o subator cunhado caia em `muradas` e so era servido depois da
  fila servivel, porque um nome novo nunca esta em `barrados`. Nao e esta: o subator de hoje
  **nao** caiu em muro nem foi desviado;
- **`OP-497`** (encerrada) — a ordem nomeava `T-116` e o subator recebia `T-118`, porque o
  vinculo nao era honrado. **Consertada, e o conserto e o que expoe este defeito**: o
  `--tarefa` de 5.6 agora leva o subator direto a tarefa nomeada, e ali ele encontra a lease
  do pai. Daí a classe `residuo-de-conserto`;
- **`OP-477`** (rota de exclusao mutua da faixa de zeladoria) — outra faixa, outra lease.

Nenhuma delas mede o cunho da lease de veredito **dentro da ordem de escalada**. Registrada
como nova.

## Decisão

**Encerrada em 2026-09-01.** Conserto real, exatamente o "custo estimado" da própria OP:
`research/ferramentas/despertar.js`, condição que cunha a lease de veredito (antes na linha
~1104), agora exige `ordem.tipo_ordem !== "escalada_esgotamento"` além de
`ESTADOS_DE_VEREDITO.has(ordem.estado_atual)`. A ordem diretorial de escalada tem
`proximo_estado: null` pela mesma razão estrutural que um degrau de veredito normal tem — e por
isso caía na mesma guarda que deveria protegê-lo, não a ele. Um degrau de veredito comum (sem
escalada) continua cunhando a lease normalmente.

Reproduzido o defeito ANTES do conserto (via `git stash`, revertendo só `despertar.js`): o teste
novo falha exatamente como a medição de `T-120` descreve —
`pai.ordem.lease_veredito_token` vem preenchido quando devia ser `undefined`. Com o conserto
restaurado, dois testes novos em `research/testes/operacao.test.js` cobrem os dois lados do
critério de morte: `"OP-552: escalada por esgotamento num degrau de veredito nao cunha lease em
nome do pai, e o subator consegue reservar"` (o pai recebe `tipo_ordem: escalada_esgotamento`
sem `lease_veredito_token`, nenhum `lease.md` de veredito nasce, e o subator nomeado consegue
reservar a mesma tarefa em seguida) e `"OP-552: degrau de veredito NORMAL (sem escalada)
continua protegido pela lease"` (um segundo ator sem esgotamento continua recusado enquanto o
primeiro segura a lease — o critério de morte explícito contra suprimir a guarda onde ela
serve). `node --test --test-name-pattern="OP-552|esgotamento|subator|OP-475|OP-497|OP-514|
escalada|OP-358|OP-381|OP-112|Z-010"` — 12 testes, 11 passando de primeira e 1 (`OP-381`) com
`EPERM` de rename transitório do Windows, sem relação com esta mudança — confirmado passando
isolado logo em seguida.

Ressalva honesta: o "não medido" que a própria OP declarava (comportamento da segunda tentativa
do pai enquanto a lease dele ainda vive) deixou de se aplicar — depois deste conserto a lease do
pai simplesmente não nasce mais nesse caminho, então não há mais o que medir ali.
