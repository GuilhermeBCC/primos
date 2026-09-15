---
id: bundle:5a7eb4e2-5c03-4c8e-b71e-1b2adba9d113:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:5a7eb4e2-5c03-4c8e-b71e-1b2adba9d113
---

# Instrucoes

Proposta pelo executor de T-151, confirmada por agente-2. Motivo declarado: e a divida que T-151 declarou em vez de esconder. Sem ela, quem usar a busca precisa resolver propriedade a mao antes de citar, e a §0.1 do papel diz que incluir a mesma entidade pelos dois lados e dual-write. CRITERIO DE MORTE: falha se, depois da deduplicacao, o numero de chunks nao cair pelo menos 30% ao reincluir `research/linhagens`, ou se alguma entidade em fase `migrada` continuar apontando para `fontes-legadas`. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `obsidian/brain/ROADMAP.md` -> `fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
