---
id: bundle:e5ff7809-b137-428a-8246-810553eaf032:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:e5ff7809-b137-428a-8246-810553eaf032
---

# Instrucoes

ORIGEM: ordem direta do dono em 2026-08-31. E o item 2 dos tres que `T-126` e a investigacao
anterior mediram como necessarios para um dia excluir `fontes-legadas/`.

O CONTEXTO QUE MUDA O DESENHO, e leia antes de codar: **a troca cega esta errada e a tarefa
nao a autoriza.** Enumerar de `research/` hoje publica 70 de 80 claims. Os 10 que sumiriam nao
sao lixo: sao os que ainda nao tem dossie nenhum, e `T-127` existe para preparar 8 deles
(C-012 e C-013 ficam de fora por contradicao viva do `REGISTRY`, registrada em `OP-020`).

O QUE FAZER, e o desenho e este:

1. ENUMERAR PELA UNIAO, e nao por um lado so. A lista de claims da projecao passa a ser
`research/evidencias/brain/*/evidencia.md` UNIDA com `registry.claims`. Cada claim carrega de
onde veio: so do dossie, so do legado, ou dos dois.

2. PUBLICAR A RECONCILIACAO na propria projecao, com numero: quantos nos dois, quantos so no
legado (com a lista dos IDs) e quantos so em `research` (hoje zero, e o dia em que deixar de
ser zero e achado). Isso e o que transforma "a projecao encolheu" em "a projecao declara o que
ainda nao migrou" — e e a diferenca entre o ramo (a) do criterio de morte disparar ou nao.

3. NAO MEXER NA AUTORIDADE. O campo continua vindo do legado enquanto a fase for `preparada`;
`applyResearchOwnership` ja faz isso e a regra e de `AGENTS.md` §2.4. O que muda e QUEM esta na
lista, nao DE ONDE vem o conteudo de quem esta nela.

4. DECLARAR O CRITERIO DE ENCERRAMENTO DA LEITURA LEGADA, por escrito na projecao: quando os
dois conjuntos coincidirem e todas as entidades estiverem em `migrada`, a leitura do `REGISTRY`
vira redundante e pode cair. Hoje faltam 10 dossies para a primeira metade dessa condicao e 70
promocoes para a segunda. Escrever isso na projecao e o que faz o progresso ser visivel em vez
de ser lembrado por alguem.

5. `projetar-espinha.js` JA enumera so de `research/evidencias/brain/` e produz
`fronteiras.md` e `objetivos.md`. Leia antes: parte do trabalho pode ser reuso, e duas
enumeracoes divergentes sobre a mesma pasta seriam defeito novo.

ENTRADAS POR CAMINHO: `research/ferramentas/projetar.js` (`buildGraph`,
`applyResearchOwnership`, `fixedSources`, `canonical_sources`);
`research/ferramentas/projetar-espinha.js`; `research/migracao/propriedade.md`;
`research/evidencias/brain/`; `AGENTS.md` §2.4; `research/testes/nucleo.test.js`, no teste
"projecao viva representa o REGISTRY completo", que compara a projecao contra o `REGISTRY` e
vai precisar acompanhar a mudanca.

O QUE NAO FAZER: nao promover entidade nenhuma para forcar a contagem fechar — promover e ato
do revisor-integrador e tem comando proprio (`migrar.js promote`, escrito por `T-128`); nao
apagar a leitura do `REGISTRY` enquanto os dois conjuntos divergirem; nao mexer em
`fontes-legadas/`; nao afrouxar o teste existente para a mudanca passar — se ele quebrar, o
teste acompanha a nova semantica e continua exato, e a razao dele ser exato esta escrita no
proprio comentario dele.

CRITERIO DE ACEITACAO: a entrega mostra `index.md` antes e depois, a secao de reconciliacao com
os numeros e a lista dos 10, a saida de `npm test` e de `validar.js`, e declara explicitamente
que a autoridade por fase nao mudou.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
