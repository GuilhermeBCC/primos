---
id: OP-355
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-101
criado_em: 2026-08-24
atualizado_em: 2026-08-31
---

# OP-355 — Gate CLI usa nome livre como seletor silencioso de contagem

## Oportunidade

Corrigir o gate da `T-101` para que o alvo `c3|c4` seja declarado e validado,
sem inferi-lo do rotulo livre da candidata.

## Por que vale

Hoje duas entradas com monomios identicos recebem vereditos diferentes quando
somente `name` muda: `c3` termina com codigo `0`, enquanto `renamed` termina
com codigo `2`. Sem o conserto, um erro de rotulo testa silenciosamente outra
quantidade e o artefato nao pode servir como gate parametrizavel confiavel.

## Custo estimado

Baixo: separar `name` de um campo `target` validado (ou restringir
explicitamente `name` a `c3|c4`), ajustar `runCandidate`, documentar o contrato
e acrescentar uma regressao de renomeacao. Nao requer nova pesquisa nem novas
contagens.

## Critério de morte

A tarefa derivada falha se (a) uma entrada com alvo ausente ou desconhecido
nao for rejeitada com codigo diferente de zero, (b) manter monomios e alvo
fixos e mudar apenas o rotulo alterar o veredito, ou (c) a regressao de oito
contagens e tres representacoes da `T-101` deixar de passar.

## Busca de duplicata

O comando `rg -n -i "nome livre|seletor silencioso|target.*c3|candidate.name|candidata.*alvo" research/oportunidades research/tarefas research/revisoes --glob "*.md"`
encontrou apenas este registro, o parecer `RC-T-101` e materiais sobre o alvo
cientifico distinto de `OP-350`; nao encontrou outro defeito da interface CLI.

## Decisão

**Encerrada em 2026-08-31 como absorvida pelo conserto de `T-101`.** O JSON agora separa
`name` de `target`, valida o alvo estritamente em `c3|c4` e rejeita alvo ausente ou
desconhecido com codigo `1`. A regressao de renomeacao mantem monomios e alvo fixos, troca
quatro rotulos e exige veredito identico nos dois alvos.

`node research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js --regression` terminou
com codigo `0`, reproduziu 8/8 contagens e passou os controles de alvo e renomeacao. A
documentacao de regeneracao tambem foi alinhada ao contrato vivo. Esta OP antecede o
conserto e nao e duplicata documental; seu defeito, porem, ja estava integralmente absorvido.
