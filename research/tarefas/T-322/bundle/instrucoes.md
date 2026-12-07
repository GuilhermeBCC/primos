---
id: bundle:87b0958c-ac98-4e08-a33e-cda51f9ec674:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:87b0958c-ac98-4e08-a33e-cda51f9ec674
---

# Instrucoes

ENTRADAS (referencie no bundle): research/labs/clique-maximo-espacos/arvore-c1000-2026-12-03.md (§2 a §5); research/labs/clique-maximo-espacos/fronteira.md; research/tarefas/T-320/outbox/resultado.md (§4 e a marca NAO LIDO); research/tarefas/T-320/outbox/codigo/ (cota-apriori-todos.js, reexecutar-cota.js, resumir-cota.js, conferencia-propria.js); research/tarefas/T-321/outbox/resultado.md; research/revisoes/RC-T-320-t-320-verificacao-independente-de-omega-c1000-9-114-sustenta.md; research/revisoes/RC-T-321-t-321-zero-de-busca-sustentado-so-como-zero-de-lista-control.md; research/evidencias/brain/C-113/evidencia.md; research/schemas/evidencia.schema.md; research/governanca/FLUXO.md §12; experimentos/theta-escala.js (choleskyOk). PASSOS: (1) tentar ler a fonte do teorema com marcador de leitura (AGENTS.md §2.11): Higham, Accuracy and Stability of Numerical Algorithms, Teorema 10.3 (e a nota de Cholesky), Demmel LAPACK Working Note 14 (1989), Higham 1990 (semi-definida); registre o que foi lido (abstract, secao, teorema) por afirmacao. Fonte paga ou nao extraivel e vao de literatura: registre por npm run research:oportunidade, adote a forma condicional e nao conclua alem disso. (2) Se lida, conferir que as hipoteses cobrem o caso (matriz simetrica, IEEE double com arredondamento ao mais proximo, a ordem de laco do choleskyOk) e refazer a cota da T-320 com o que a fonte prova, citando comando e saida. (3) Escrever outbox/evidencia.md com <N>, bloco de afirmacao, proveniencia, rigor R3 e modo_sustentacao justificados, e a ressalva da ausencia de precedente limitada ao zero de lista da T-321 (nao afirmar ausencia alem disso). Todo numero cita o comando que o produziu (AGENTS.md §2.4). NAO FACA: nao criar C-NNN nem pasta em research/evidencias/brain/ (so o integrador cria, apos conformidade); nao promover; nao rodar a arvore de novo nem alterar numero, escopo ou o enunciado 114 de T-320; nao afirmar originalidade; nao escrever em fontes-legadas/ nem em legacy/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `obsidian/brain/ROADMAP.md` -> `fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)
- `obsidian/brain/shared/teorias/organizacao_teorias_v2.md` -> `fontes-legadas/brain/shared/teorias/organizacao_teorias_v2.md` (sha256 `ecbe84677406e64b4d5d59c2648aa484eab16b24a422b108f4050cd2f9c34c34`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
