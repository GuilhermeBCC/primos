---
id: T-189
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-189
estado_operacional: montando_contexto
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: Morre se, contra o despertar.js vivo de hoje, os testes novos de (a), (c) e (d) NAO falharem antes do conserto (o defeito nao existe mais), ou se, depois dele, o freio do parecer e o freio por assinatura da faixa 13 se somarem ou um silenciar o outro (servir a ordem de parecer ATORES_ANTES_DE_ESCALAR vezes para tarefa tambem elegivel a faixa 13 por causa viva: o freio do parecer dispara sem consumir nem ser consumido pelo da faixa 13, e vice-versa); ou se npm test ou validar.js ficarem vermelhos por causa do conserto; ou se a tabela de FLUXO.md divergir do array PRIORIDADE (conferir por script).
criado_em: 2026-09-14T23:26:11.791Z
atualizado_em: 2026-12-21T14:52:33.844Z
---

# T-189 — freio no degrau 13 com contador independente do parecer, porque condicional e filtros herdados (OP-581, achados 1 a 4)

## Objetivo

Em research/ferramentas/despertar.js VIVO (que ja traz o freio da faixa 13 por assinatura de bloqueio, T-331/OP-1096; ler T-331/outbox/resultado.md antes), fechar o que sobra dos achados 1-4 de OP-581, sem refazer o item (b): (a) dar a servirParecerQueTrava uma chave de tentativa propria (ex.: bloqueada:parecer, em campo proprio, mantendo estado_atual="bloqueada" porque agentes e o laco de reserva leem o campo como estado da tarefa), e fazer freioDoParecer e pareceresQueTravam lerem essa chave, de modo que a contagem do parecer (faixa 7) e a do freio por assinatura da faixa 13 nao se consumam nem se silenciem; ATENCAO: tentativasDaVisitaCorrente hoje encerra a visita a cada linha de estado diferente, entao separar estado-base de chave; (c) tornar condicional a frase de servirParecerQueTrava (despertar.js:1084, "fechado o parecer, a causa cai e a faixa seguinte a serve ao diretor") ao caso em que a causa realmente cai apos fechar (a logica de causaDoBloqueio/porqueDaBloqueada ja decide isso); (d) fazer pareceresQueTravam herdar os filtros de bloqueadasElegiveis: OP-378 congelada e ator que produziu o bloqueio vigente (decidir por escrito se o autor do parecer fica excecao, como FLUXO.md degrau 7 autoriza). Autorizado a editar os vivos research/ferramentas/despertar.js, research/testes/operacao.test.js (e teste novo em research/testes/) e a linha/paragrafo correspondente de research/governanca/FLUXO.md; NAO tocar T-325, T-328, AGENTS.md, catraca-normativa.js. A OP-853 (regressao de Z-056) nao se aplica ao vivo: node --test research/testes/operacao.test.js --test-name-pattern Z-056 passa 206/206 hoje; registrar isso na entrega. Rodar npm test e validar.js com o conserto instalado.

## Instrucoes

Proposta pelo executor de T-147, confirmada por agente-2. Motivo declarado: decisão registrada em `outbox/resultado.md` desta tarefa. Resumo: os quatro achados de OP-581 são reais (confirmados por leitura direta de `despertar.js`), moram na mesma vizinhança de código, e o achado 2 é pré-condição do achado 1 — por isso permanecem uma tarefa só, na ordem (b) depende de (a) primeiro. CRITERIO DE MORTE: Morre se, contra o despertar.js vivo de hoje, os testes novos de (a), (c) e (d) NAO falharem antes do conserto (o defeito nao existe mais), ou se, depois dele, o freio do parecer e o freio por assinatura da faixa 13 se somarem ou um silenciar o outro (servir a ordem de parecer ATORES_ANTES_DE_ESCALAR vezes para tarefa tambem elegivel a faixa 13 por causa viva: o freio do parecer dispara sem consumir nem ser consumido pelo da faixa 13, e vice-versa); ou se npm test ou validar.js ficarem vermelhos por causa do conserto; ou se a tabela de FLUXO.md divergir do array PRIORIDADE (conferir por script). NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
