---
id: montagem:T-103:175a98ff-3f1c-4b8f-8dde-373f1274edac
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-24
atualizado_em: 2026-08-24
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-103
papel: agente-cientifico
tarefa_sha256: d95b36d6ce341e141f76bcf447705873d1e7cfe06093993db7daef448dd0efed
outbox: [resultado.md, proposta-patch.md, teste-regressao.md]
---

# Plano de contexto minimo — T-103

## Instrucoes

Esta rodada e exclusivamente o conserto editorial delimitado por `OP-357` e
`RC-T-103`. Leia integralmente as fontes congeladas e preserve a outbox viva ja existente:
edite somente `resultado.md`, `proposta-patch.md` e `teste-regressao.md`, sem apagar o
trabalho anterior.

O menor conserto e acrescentar a proposta que rejeita tanto ator ausente ou vazio quanto a
sentinela textual `"true"` produzida pelo parser quando `--ator` aparece sem valor. Acrescente
a regressao CLI correspondente: `criar ... --ator` sem argumento deve terminar com codigo
diferente de zero e sem criar parecer. Preserve o teste direto de ausencia e o round-trip
exato de um ator valido.

Nao aplique o patch em `research/ferramentas/revisao-critica.js` nem edite
`research/testes/operacao.test.js`: ambos sao alvos congelados para a proposta. Nao execute
pesquisa, nao migre nem reescreva parecer preexistente, nao altere schema, severidade,
estados, roteamento ou semantica fora da validacao de identidade. Nao escreva em `legacy/`,
na fila ou fora da outbox.

Use somente o bundle. Se faltar contexto, devolva a tarefa com o ponto-alvo; nao procure por
conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| OP-357 | research/oportunidades/OP-357-patch-de-ator-aceita-flag-sem-valor-como-identidade-true.md | b7a1c2eaafbc29ff03cfd49f6688e3a1c1ab5a43d5a8d22f4ff86cf43e8c6870 | defeito exato e criterio de morte do reescopo |
| RC-T-103 | research/revisoes/RC-T-103-flag-ator-sem-valor-vira-identidade-true-e-atravessa-o-patch.md | b3d21322c2f25e47171a832fa8809af3a78eef30edf924ff87273aa437d91801 | parecer bloqueante e menor conserto autorizado |
| T-103.proposta-patch | research/tarefas/T-103/outbox/proposta-patch.md | c7ae67272f1c85f6abdcc5e45b0bd028fa078fa3124f18df632f262061b27dde | snapshot do patch anterior a corrigir na outbox viva |
| research.ferramentas.revisao-critica | research/ferramentas/revisao-critica.js | 9507926805585430ac8566c2db888eea7e6e0e3995bc1fb388910bad124a94fd | fonte atual do parser e da rota criar, somente leitura |
| research.testes.operacao | research/testes/operacao.test.js | 97977386848266ca7b9a099c4b5b21f535eb989d286dd77b63f47ad83f1de215 | teste atual que recebera proposta de regressao, somente leitura |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | papel integral do executor |

## Exclusoes

| caminho | motivo |
|---|---|
| research/oportunidades/OP-108-revisao-critica-js-nao-registra-ator.md | OP-357 e RC-T-103 ja isolam o unico residuo autorizado; reabrir o defeito amplo expandiria o escopo |
| research/tarefas/T-103/outbox/resultado.md | outbox viva a preservar e editar, nao fonte congelada |
| research/tarefas/T-103/outbox/teste-regressao.md | outbox viva a preservar e editar, nao fonte congelada |
| legacy/ | nenhuma fonte legada e necessaria para este conserto de plataforma |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
