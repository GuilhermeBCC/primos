---
id: bundle:9e30d092-20e7-43c5-a159-012e40d7c786:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:9e30d092-20e7-43c5-a159-012e40d7c786
---

# Instrucoes

Proposta pelo executor de T-147, confirmada por agente-2. Motivo declarado: decisão registrada em `outbox/resultado.md` desta tarefa. Resumo: os quatro achados de OP-581 são reais (confirmados por leitura direta de `despertar.js`), moram na mesma vizinhança de código, e o achado 2 é pré-condição do achado 1 — por isso permanecem uma tarefa só, na ordem (b) depende de (a) primeiro. CRITERIO DE MORTE: o `criterio_de_morte` de `T-147`, verbatim — simular a fila real numa cópia descartável e mostrar que a escada alcança o degrau 15 em vez de repetir a mesma pasta mais de `ATORES_ANTES_DE_ESCALAR` vezes seguidas; cada teste novo tem de falhar contra o código de hoje (freio do degrau 13, contadores independentes, filtros herdados, `porque` condicional, separação de atores do degrau 7 — critério (a) de `OP-566`); `npm test` e `validar.js` verdes; tabela de `FLUXO.md` conferida contra o array `PRIORIDADE` por script. Teste adicional que este diretor acrescenta, porque mede exatamente o que tornou o achado 2 caro: servir a ordem de parecer (`servirParecerQueTrava`) `ATORES_ANTES_DE_ESCALAR` vezes para uma tarefa que TAMBÉM está elegível ao degrau 13 por causa viva, e confirmar que o freio do parecer dispara sem consumir nem ser consumido pelo orçamento do degrau 13 (e vice-versa) — se as duas contagens se somarem ou uma silenciar a outra, o achado 2 não foi fechado, só disfarçado. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Nota da montagem (agente-3, 2026-10-06): `test/run.js` nao entra no bundle (sem propriedade resolvida). Transcrito dele: o runner lista os arquivos de teste no array `ARQUIVOS`, um caminho relativo a raiz por linha (ex.: `"research/testes/frente-cientifica.test.js",`), e roda `node --test` sobre os presentes; arquivo ausente e pulado com aviso, e a suite falha se `research/projecoes/` mudar durante a execucao. A proposta de registro do teste novo e uma linha nesse array, apontando para o caminho onde o integrador o instalar. Escrita no vivo: `tarefa.md` nao autoriza por escrito alterar `research/ferramentas/despertar.js`; o conserto e entregue em `outbox/codigo/` (copia de despertar.js consertada e teste novo), cada script com `module.exports` e `require.main`.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
