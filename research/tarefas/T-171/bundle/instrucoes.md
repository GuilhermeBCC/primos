---
id: bundle:1559b96e-94ab-4232-8330-df263a3d649a:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:1559b96e-94ab-4232-8330-df263a3d649a
---

# Instrucoes

Proposta pelo executor de T-170, confirmada por agente-1. Motivo declarado: e exatamente esta ausencia que deixou `DEC-006` secao 4 contar "4 pontos" enquanto o inventario de T-170 achou dezoito superficies, sem nada acusar a divergencia. O custo de esquecer uma lista e silencioso hoje; com o par, e um erro de validacao. CRITERIO DE MORTE: falha se, depois de instalado, uma divergencia deliberada plantada em uma das tres listas NAO fizer `validar.js` reprovar; ou se o par reprovar a arvore intacta. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox de artefatos cientificos.
Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Classe plataforma: onde a edicao acontece

Esta e uma tarefa `classe: plataforma` (precedente: T-163, T-165, T-167, T-170, T-173, T-175,
T-177, T-180, T-181, T-183 — todas editaram `research/ferramentas/` diretamente, fora da
`outbox/`, porque o deliverable e o proprio codigo de producao). `validar.js` e
`oportunidades.js` estao congelados abaixo em `## Arquivos` (nao em Exclusoes) porque o
objetivo exige ler o padrao exato dos cinco pares ja instalados (`validateNormVsCode`,
linhas 671-758) antes de escrever o sexto, e a fidelidade do que a etapa 0 leu importa mais
aqui do que a economia de bytes. A edicao real, contudo, acontece na arvore viva
(`research/ferramentas/validar.js`), nao na copia congelada em `bundle/arquivos/` — igual ao
que as tarefas precedentes fizeram. `resultado.md` na `outbox/` documenta o diff e a saida do
teste.

### O par a instalar

Terceira fonte, alem de `OPPORTUNITY_STATES` (`validar.js:259`) e `STATES`
(`oportunidades.js:57`, ja exportada em `module.exports`): o enum de `estado` no front matter
de `research/schemas/oportunidade.schema.md`, na linha
`estado: <aberta|aceita|em_tarefa|sem_desfecho|recusada|encerrada>` — extraivel com a mesma
`enumeracaoDe(texto, marcador)` que os Pares 3 e 4 ja usam para `papel:`/`classe:` no schema de
tarefa. Adicionar como "Par 6" dentro de `validateNormVsCode`, seguindo a forma dos Pares 1-5
(ler os tres arquivos, comparar os tres conjuntos par a par, publicar `issues` nomeando o
arquivo e os valores divergentes de cada lado). Hoje as tres listas coincidem
(`["aberta","aceita","em_tarefa","sem_desfecho","recusada","encerrada"]`); o par so deve acusar
quando alguma delas divergir das outras duas.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
