---
id: OP-426
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe: nao-classificada
estado: encerrada
origem: T-081 via RC-T-081
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# OP-426 — a claim lease de 300 s expira no meio de tarefa de leitura visual e a expiracao so aparece como CLAIM_LEASE_REQUIRED dois degraus depois

> Medida pelo executor de `T-081` nesta rodada e encaminhada por `agente-2` ao confirmar
> `outbox/propostas.md` de `T-081`.

## Oportunidade

A transicao para `reivindicada` cria a claim lease com TTL padrao de **300.000 ms**
(`research/ferramentas/tarefas.js`, linha 756) e **nada a renova durante o trabalho**, enquanto
`executando` e `resultado_entregue` a exigem ativa (`requireClaimLease`). Numa tarefa cujo objeto e
leitura visual — renderizar, recortar, ampliar, transcrever, rodar controle de legibilidade — cinco
minutos e menos do que o trabalho honesto leva.

Medido em `T-081`: a lease expirou entre `reivindicada` e `executando`. A recuperacao existe e foi
usada (`lease.js acquire` com o **mesmo** owner `agente-3` e TTL de 3600 s), e o evento 000011
registra o rastro — nenhum outro ator tocou a tarefa no intervalo, entao nao houve travamento nem
corrida.

Falseavel: cronometre uma tarefa de leitura visual entre `reivindicada` e `executando` e compare com
300 s.

## Por que vale

**O ganho concreto e de diagnosticabilidade, nao de travamento.** O problema nao e que a lease
expire — e que a falha **se apresenta com o nome errado**. Ela aparece como `CLAIM_LEASE_REQUIRED`
no degrau seguinte, que se le como *"voce nao tem direito a esta tarefa"* e nao como *"o seu relogio
de 5 minutos acabou"*. As duas mensagens pedem acoes opostas: a primeira diz **pare e devolva**, a
segunda diz **readquira e siga**.

**O que se perde ao nao fazer.** Um agente que nao conhecer `lease.js` vai ler a recusa como
separacao violada e **devolver ou bloquear tarefa sadia** — gastando uma rodada inteira e deixando
para o proximo ator uma tarefa marcada como problematica que nunca teve problema. Este e o mesmo
custo que `DESPERTAR.md` §5.5 mede em outro contexto: tres agentes, tres rodadas, nada mudado.

**Conserto proposto** (por quem mediu, e nao decidido aqui): TTL dimensionado ao degrau, **ou**
renovacao automatica enquanto o mesmo ator transiciona; e, em qualquer caso, mensagem que diga
**ha quanto tempo** expirou e **qual comando** readquire.

## Custo estimado

**Baixo, e concentrado num arquivo.** O TTL e uma constante em `tarefas.js:756`; a mensagem vem de
`requireClaimLease`. O que exige cuidado e a **escolha** entre as duas rotas: renovacao automatica e
mais confortavel mas afrouxa a garantia que a lease existe para dar (detectar ator que abandonou a
tarefa), enquanto TTL por degrau preserva a garantia e exige calibrar cada degrau. Essa escolha e do
`diretor`, nao de quem mediu — por isso o `papel_alvo`.

## Critério de morte

A tarefa derivada falha se, cronometradas as tarefas reais de `research/tarefas/` entre
`reivindicada` e o degrau que exige a lease, o TTL de 300 s **nao** for excedido em nenhuma delas —
isto e, se `T-081` for caso isolado e nao classe. Nesse caso o conserto e so de mensagem, nao de
TTL, e a parte de dimensionamento sai de escopo.

## Busca de duplicata

`OP-376` mede execucao duplicada de `T-104` apos expiracao de lease de `agente-3` — **vizinha e
distinta**: la a expiracao produziu dano real (duas execucoes em paralelo), aqui produziu so
diagnostico enganoso. As duas apontam o mesmo TTL e deveriam provavelmente ser tratadas juntas;
registro o vizinho em vez de fundir, porque os criterios de morte diferem.

`OP-231` e `OP-101` medem diagnosticabilidade de **portas** de `tarefas.js`, nao de lease. Tema
irmao, objeto distinto.

## Decisão

**Encerrada em 2026-08-26 junto com `OP-446`.** A lease agora tem dois orçamentos: 5 minutos
entre `reivindicada` e o início efetivo, preservando a detecção de abandono precoce; a
transição para `executando` renova o mesmo token por 4 horas. Execução excepcionalmente mais
longa tem comando de renovação documentado em `DESPERTAR.md`, sem readquirir identidade.

Verificação: `node --test --test-name-pattern "tarefa cria estrutura completa"
research/testes/operacao.test.js` passou com 1 teste e 0 falhas. A regressão confere que o
token não muda e que a expiração depois de `executando` avança da janela de 5 minutos para a
janela operacional.
