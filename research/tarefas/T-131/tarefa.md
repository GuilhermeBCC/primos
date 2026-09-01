---
id: T-131
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-131
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 0
criterio_de_morte: (a) TRUNCAMENTO SILENCIOSO — o ramo que importa: se a projecao passar a publicar menos claims do que o `REGISTRY` tem SEM dizer quais faltam e por que, a tarefa FALHA. Medido em 2026-08-31: o `REGISTRY` tem 80 claims e `research/evidencias/brain/` tem 70 dossies; a troca cega perde exatamente 10 (C-012, C-013, C-020, C-043, C-044, C-083, C-092, C-093, C-094, C-112) e nenhum leitor saberia. Projecao que encolhe sem se declarar e pior que projecao legada. (b) AUTORIDADE TROCADA POR TABELA: se a mudanca fizer o conteudo de entidade em fase `preparada` passar a vir do dossie, a tarefa FALHA — `AGENTS.md` §2.4 diz que enquanto a fase for `legado`, `preparada` ou `validada` o legado continua autoritativo, e enumerar NAO e transferir autoridade. As duas coisas se parecem e sao diferentes. (c) REGRESSAO: se `npm test` ou `validar.js` passarem a falhar, ou se `index.md` regenerado deixar de bater com a contagem do `REGISTRY` sem que a diferenca esteja declarada na propria projecao, a tarefa falha.
criado_em: 2026-08-31T21:39:03.379Z
atualizado_em: 2026-09-01T02:17:18.512Z
---

# T-131 — projetar.js enumera claims pela uniao research + REGISTRY e publica a reconciliacao, em vez de trocar de fonte e perder 10 em silencio

## Objetivo

Fazer `projetar.js` enumerar os claims a partir de `research/evidencias/brain/` e nao mais exclusivamente da tabela do `REGISTRY` legado — e fazer isso SEM perder claim em silencio. Hoje `buildGraph` monta a lista inteira de `registry.claims` e so sobrepoe campos vindos do dossie quando a fase e `migrada`; como nenhuma entidade jamais esteve em `migrada`, a projecao mais lida do projeto (`index.md`, `graph.json`, e a API de `brain.js`) e 100% legado.

## Instrucoes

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
