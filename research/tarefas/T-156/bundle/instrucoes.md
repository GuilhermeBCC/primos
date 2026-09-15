---
id: bundle:446c303f-6907-470d-a8c9-b13ca5dd4973:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: zelador
bundle_id: bundle:446c303f-6907-470d-a8c9-b13ca5dd4973
---

# Instrucoes

Proposta pelo executor de T-152, confirmada por agente-3. Motivo declarado: **medido nesta rodada, lendo o codigo**: `montar-contexto.js:528` (`ferramentasDoPapel`) coleta os `research/ferramentas/*.js` que aparecem **entre crases** no arquivo do papel, e `:777` os empurra para a fila de fontes normativas de todo bundle daquele papel. `agente-cientifico.md` nao nomeia `busca-literal.js`. Consequencia concreta: `npm test` a exercita, `package.json` a expoe como `research:buscar`, e **o proximo bundle nao a entrega** — entao o agente que acordar dentro de um bundle continua sem ela ao alcance. Era metade do motivo pelo qual T-152 existe ("nenhum bundle o entrega"), e e a metade que eu **nao posso** fechar: arquivo de papel e norma, e `zelador.md` §5 manda promover em vez de consertar. A outra metade — `npm test` e `package.json` — esta fechada. Trecho citado (`research/ferramentas/montar-contexto.js:528-528`, trazido por 'propor.js confirmar' sem julgar se sustenta a afirmacao):
```
function ferramentasDoPapel(projectRoot, rolePath) {
``` CRITERIO DE MORTE: se, depois da mudanca, `montar-contexto.js plan` de uma tarefa de `agente-cientifico` **nao** listar `research/ferramentas/busca-literal.js` em `Fontes incorporadas`, o mecanismo nao e esse e a premissa da proposta cai. Falha tambem se a inclusao estourar o teto de contexto de alguma tarefa que hoje monta dentro do limite — 34.499 B a mais por bundle nao e gratis. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
