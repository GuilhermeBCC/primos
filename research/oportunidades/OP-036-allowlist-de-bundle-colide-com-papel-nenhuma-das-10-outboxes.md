---
id: OP-036
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-033
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-036 — Allowlist de bundle colide com papel: nenhuma das 10 outboxes tem propostas.md que agente-cientifico secao 9.5 exige, e propor.js fica contornado

## Oportunidade

A allowlist de outbox do bundle admite apenas resultado.md, enquanto o papel agente-cientifico secao 9.5 manda propor em outbox/propostas.md; nenhuma das 10 outboxes do repositorio contem propostas.md.

## Por que vale

As duas regras colidem e o executor tem de escolher. Em T-033 ele escolheu a allowlist e registrou as tres propostas dentro do resultado, o que contorna propor.js: o canal ficou vazio, propor.js listar nao retorna nada, e a porta PROPOSTAS_PENDENTES nao dispara. O revisor so decide as propostas se ler o corpo da entrega e souber que elas estao la. O custo de nao fazer e que o canal desenhado para forcar decisao sobre propostas nunca e usado, e propostas viram texto que ninguem e obrigado a decidir.

## Custo estimado

Baixo: acrescentar propostas.md a allowlist gerada pelo montador-contexto quando o papel do bundle o exigir, ou remover a exigencia do papel. A escolha entre as duas e de quem mantem o fluxo.

## Critério de morte

Contar quantas outboxes tem propostas.md antes e depois da correcao. Se ja houver alguma hoje, a colisao nao e geral e esta oportunidade morre; se depois da correcao continuar zero em 5 rodadas com propostas registradas no corpo da entrega, a causa nao era a allowlist.

## Busca de duplicata

Buscado por propostas.md, por allowlist e por outbox nos papeis, no ciclo-tarefa e na fila OP-001..OP-030. OP-027 trata de omissao de fonte em bundle, nao de colisao de allowlist com papel.

## Decisão

**Consertada em 2026-08-14.** A causa era mais funda que a colisão descrita: **a mesma
lista respondia a duas perguntas diferentes.**

| pergunta | quem lê |
|---|---|
| o que o executor **pode escrever** | `validateOutboxWrite` |
| o que **tem de existir** para entregar | `validateDeliveryReady` |

Para `resultado.md` as duas coincidem, e por isso ninguém notou. Para `propostas.md`
não: acrescentá-la à allowlist como estava **exigiria** o arquivo em toda entrega, e
pararia qualquer tarefa cujo executor não tivesse o que propor. Era isso que fazia a
colisão parecer uma escolha entre a allowlist e o papel.

A allowlist agora marca a saída opcional — `- propostas.md (opcional)` no
`outbox/MANIFESTO.md` —, `validateOutboxWrite` aceita as duas e `validateDeliveryReady`
cobra só as obrigatórias. A marca vive no `MANIFESTO.md` e não no front matter porque
cada item de `outbox` passa por `validRelative`, que recusa espaço e parênteses; o
manifesto ganhou a chave `outbox_opcional`, ausente em bundle antigo, e ausência vira
lista vazia.

**As saídas opcionais saem do documento do papel, não de uma tabela no código.** O papel
é a única norma do agente, e uma lista paralela divergiria dele na primeira edição — que
é o defeito que `validateNormVsCode` existe para pegar em outras cinco enumerações. Teste
de regressão amarra os dois: se a frase sair de `agente-cientifico.md`, a asserção cai.

**Critério de morte, medido:** 0 das 41 outboxes do repositório tinham `propostas.md`. A
colisão era geral, e a oportunidade não morria.

O que fica para a próxima rodada com propostas: o critério pede contar de novo depois de
5 rodadas. Se continuar zero, a causa não era a allowlist.
