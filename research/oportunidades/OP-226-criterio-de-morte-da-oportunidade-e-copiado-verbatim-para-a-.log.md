---
id: research.historico.oportunidades-op-226-criterio-de-morte-da-oportunidade-e-copiado-verbatim-para-a-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-226-criterio-de-morte-da-oportunidade-e-copiado-verbatim-para-a-.md
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# Histórico — OP-226-criterio-de-morte-da-oportunidade-e-copiado-verbatim-para-a-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-19 | sistema | T-047, integracao, achado 2 de RC-T-047 | criacao | achado em T-047, integracao, achado 2 de RC-T-047: criterio_de_morte da oportunidade e copiado verbatim para a tarefa derivada e chega com o sinal invertido: T-047 mede o defeito e o criterio herdado de OP-055 mede o conserto, entao a tarefa teria falhado exatamente ao demonstrar o que prometia; a reconciliacao ficou so na prosa de bundle/instrucoes.md item 4, que tarefas.js nao le e o integrador nao ve no front matter | 489be164b9f1 |
| 2 | 2026-08-19 | revisor-integrador | T-047, integracao (agente-3) | extensao | corpo preenchido: oportunidade, por que vale, custo, criterio de morte e busca de duplicata, como o proprio ato de criacao exige | 2215e0e2e253 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | fb416e57ec1f |
| 4 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Consertado pela saida de processo (custo estimado, opcao barata): item 2 da secao 2 de research/governanca/papeis/planejador.md ganhou paragrafo exigindo que quem cria tarefa derivada confira se o criterio_de_morte herdado mede o escopo da TAREFA (medir vs consertar), nao o escopo da oportunidade de origem -- reescrever ou registrar por que herdou intacto. Nao optei pela saida de codigo (tarefas.js comparar escopos automaticamente), que o proprio custo estimado descreve como 'medio' e decisao de arquitetura. Historico registrado. | 909eafbda7de |
| 5 | 2026-08-31 | planejador | auditoria do dono, 2026-08-31: nao usar encerrar so pra tirar da fila, estado tem que dizer o mesmo que o motivo | correcao | secao Decisao reescrita: continha texto 'Recusada pelo planejador ... reversivel' (ou placeholder vazio) por baixo de estado encerrada, contradizendo o motivo real ja registrado no historico -- corrigido para o motivo real de encerramento, sem linguagem de recusa | 32e55bcff07a |
