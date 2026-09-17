---
id: bundle:0be53ffb-7c05-4486-8d09-80e9914d843e:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:0be53ffb-7c05-4486-8d09-80e9914d843e
---

# Instrucoes

Proposta pelo executor de T-124, confirmada por agente-2. Motivo declarado: `RES-T-121` sec. 8 diz por escrito que o registro daquela falha e *"o argumento a favor de atacar a variancia (mais seeds ou mais conjuntos)"*, e `RES-T-124` sec. 6 e a primeira medicao dos **quatro** conjuntos — mas de `fneg2`, nao de `f19`. Para `fneg2` o `sd` entre os quatro ficou entre `0,0018` e `0,0092`, e o `|D1-D2|` entre `0,0005` e `0,0112`: os dois conjuntos que decidem **nao** eram um par especialmente ruim, e a amplitude max-min sobre os quatro (`0,0048` a `0,0250`) e da mesma ordem do `|D1-D2|` que o criterio usa. **O ganho concreto:** o instrumento ja aceita `desloc` e ja esta conferido verbatim; os quatro conjuntos ja estao definidos e a identidade `desloc = 0` ja esta conferida contra `medirBlocos`. A medicao custa o replay — nesta maquina, `0,6 s` de parede para os quatro conjuntos das quatro estatisticas. **O que se perde ao nao fazer:** `RES-T-124` fechou a atribuicao pelo lado de `P25` (o mergulho e do `argmax`), mas **nao** mediu se o mergulho de `f19` e estavel — e a proxima tarefa que quiser localiza-lo continua sem saber se o obstaculo e variancia de seed ou variancia de conjunto. Esta separa as duas. CRITERIO DE MORTE: se o `argmin` de `f19` cair em `k` diferente em dois ou mais dos quatro conjuntos, ou se o desvio-padrao de `f19` entre os quatro conjuntos no degrau de maior desvio for maior que a profundidade `0,0075` que `RES-T-121` sec. 3.1 mede, entao mais conjuntos **nao** localizam o minimo de `f19` e a tarefa **falha** — e o registro dessa falha e o argumento de que o problema nao e o numero de conjuntos e sim o numero de seeds por conjunto. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
