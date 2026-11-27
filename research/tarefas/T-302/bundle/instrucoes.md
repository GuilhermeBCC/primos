---
id: bundle:caf28070-fd3f-4838-8942-92611930ba84:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:caf28070-fd3f-4838-8942-92611930ba84
---

# Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-26: 'Sim, consertar e recriar'. Origem: OP-1011 (aberta por integrador-t301). Nao mudar projetar.js, brain.js, validar.js nem guardas-superficie.js salvo se a medicao mostrar que o defeito e deles; nesse caso entregar o diff e o porque. O diff fica na outbox; quem aplica e o revisor-integrador. Nao criar C-113 nesta tarefa: o integrador o recria pelo rito claim-nativo.md depois de aceitar e instalar, como ato separado. Nunca grep com -i e -F juntos; sem git commit; escrever com Write/Edit, nunca heredoc ou node -e com barras; nao matar processo node alheio; contas longas em background.

PLANO DE EXECUCAO (anotado na etapa 0, antes de qualquer medicao do teste): (1) MEDIR por script na outbox (codigo/ensaio-brain-file-backend.js), em copia temporaria do repositorio rastreado por git FORA do repositorio (scratchpad): como projetar.js marca o nativo em graph.json (campos presente_em/source/rigor/statement_type) e quais asserts de test/brain-file-backend.test.js e de research/testes/nucleo.test.js mudam com um nativo (contagem de claims, retractions, claims_confirmed, C-046). (2) Varrer test/ e research/testes/ por asserts que contem claims contra o REGISTRY (git grep, com motor, denominador e controle positivo) e registrar em tabelas/varredura-asserts.txt; o que ja passa com nativo (nucleo.test.js linha 181-182 ja usa so_research) nao entra no diff. (3) Entregar o MENOR diff do TESTE test/brain-file-backend.test.js: (a) todo claim do REGISTRY presente no grafo, um a um; (b) todo claim extra no grafo exige presente_em so_research, source research e pasta em research/evidencias/brain sem legado_id; (c) nada mais afrouxado (stats.claims_confirmed continua contra o REGISTRY: o nativo tem status null e nao conta). (4) Provar o diff em copia temporaria nos quatro casos (sem nativo; com nativo valido; com extra nao nativo; com legado faltando) e npm test inteiro nessa copia com e sem nativo. Dossie nativo ficticio: gerado pelo script (molde claim-nativo.md sec.9 mais fixture de teste-claims-nativos.js), nunca dentro de research/ do repositorio; C-113-desfeito do scratchpad int301 NAO e lido (esta fora do bundle e depende de eventos de T-301 que a copia nao teria). LIMITE DECLARADO: o objeto medido (o repositorio) e copiado por git ls-files na etapa 1, como em T-300; ferramentas copiadas conferem por sha256 com as linhas deste manifesto. Autor de execucao: executor-t302. Regras: AGENTS 2.1-2.5, 2.8, 2.10, 2.11; nunca grep com -i e -F juntos; sem git commit; nao criar C-113.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
