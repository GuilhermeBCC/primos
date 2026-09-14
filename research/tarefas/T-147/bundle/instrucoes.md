---
id: bundle:8fbe303a-8b82-4172-ac9b-23885d5d70c4:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: diretor
bundle_id: bundle:8fbe303a-8b82-4172-ac9b-23885d5d70c4
---

# Instrucoes

Oportunidade de origem: research/oportunidades/OP-581-degrau-13-sem-freio-serve-t-080-por-35-rodadas-e-os-degraus-.md (OP-581). Por que vale: Os 8 labs orfaos estao a **12 decisoes de diretor** de distancia, nao a 13 pareceres — e Custo estimado pela oportunidade: Uma rodada de executor. Oito pontos, dos quais cinco sao codigo em NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Simular a fila real numa copia descartavel e mostrar que a escada **alcanca o degrau 15** (lab aberto sem tarefa viva) em vez de repetir a mesma pasta indefinidamente. Se depois do conserto a simulacao de 82 rodadas ainda servir a mesma pasta mais de `ATORES_ANTES_DE_ESCALAR` vezes seguidas, a tarefa derivada falhou.  Mais: cada teste novo tem de **falhar contra o codigo de hoje** (freio do degrau 13, contadores independentes, filtros herdados, `porque` condicional, e a separacao de atores do degrau 7 — criterio (a) de `OP-566`, hoje sem guarda). Mais `npm test` e `validar.js` verdes, e a tabela de `FLUXO.md` conferida contra o array `PRIORIDADE` por script. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `obsidian/brain/ROADMAP.md` -> `fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
