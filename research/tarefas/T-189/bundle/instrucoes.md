---
id: bundle:63d79954-5177-475c-9075-43d072c33347:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:63d79954-5177-475c-9075-43d072c33347
---

# Instrucoes

Proposta pelo executor de T-147, confirmada por agente-2. Motivo declarado: decisão registrada em `outbox/resultado.md` desta tarefa. Resumo: os quatro achados de OP-581 são reais (confirmados por leitura direta de `despertar.js`), moram na mesma vizinhança de código, e o achado 2 é pré-condição do achado 1 — por isso permanecem uma tarefa só, na ordem (b) depende de (a) primeiro. CRITERIO DE MORTE: Morre se, contra o despertar.js vivo de hoje, os testes novos de (a), (c) e (d) NAO falharem antes do conserto (o defeito nao existe mais), ou se, depois dele, o freio do parecer e o freio por assinatura da faixa 13 se somarem ou um silenciar o outro (servir a ordem de parecer ATORES_ANTES_DE_ESCALAR vezes para tarefa tambem elegivel a faixa 13 por causa viva: o freio do parecer dispara sem consumir nem ser consumido pelo da faixa 13, e vice-versa); ou se npm test ou validar.js ficarem vermelhos por causa do conserto; ou se a tabela de FLUXO.md divergir do array PRIORIDADE (conferir por script). NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Nota da montagem (sub-wf1221-4, 2026-12-21): bundle remontado depois do reescopo do diretor (evento 000013): o escopo caiu para (a), (c) e (d) sobre o despertar.js VIVO, que ja traz o freio da faixa 13 por assinatura (T-331). A copia antiga de outbox/codigo/despertar.js (2012 linhas) e anterior a T-331 e NAO se instala. O bundle traz despertar.js e operacao.test.js vivos (molde de fixture e testes Z-041/Z-056/T-331 que tocam a faixa 13) e T-331/outbox como entrada. Classe plataforma: a tarefa autoriza editar os vivos research/ferramentas/despertar.js, research/testes/operacao.test.js, o paragrafo de research/governanca/FLUXO.md; o diff vai tambem em outbox/tabelas. Nao tocar T-325, T-328, AGENTS.md, catraca-normativa.js.

## Equivalencias de caminhos legados

- `fontes-legadas/brain/.research/RETRACTIONS.md` -> `fontes/fontes-legadas/brain/.research/RETRACTIONS.md` (sha256 `662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d`)
- `fontes-legadas/brain/.research/STATE.md` -> `fontes/fontes-legadas/brain/.research/STATE.md` (sha256 `1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab`)
- `fontes-legadas/brain/REGISTRY.md` -> `fontes/fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)
- `obsidian/brain/REGISTRY.md` -> `fontes/fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
