---
id: bundle:faa22cbe-577b-46ca-9967-97513f90b81c:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:faa22cbe-577b-46ca-9967-97513f90b81c
---

# Instrucoes

Origem do reescopo: decisao do arquiteto de 2026-08-19 sobre OP-155 (papel_alvo diretor), fechando o bloqueio registrado no evento 000014 de T-056.

AS TRES REESCRITAS, verbatim da secao 'Menor conserto' de RC-T-056:

1. secao 3.3 — trocar o argumento 'falha em achar, nao resposta errada em silencio' pelo argumento de faixa (sqrt sobre inteiros ate 4e8, exatos em double), e registrar a colisao do sentinela `0`;
2. secao 5 — trocar 'elimina uma duvida sobre o instrumento' por 'elimina a duvida sobre o fonte como versionado no baseline', e acrescentar QUAL VERSAO como segundo eixo aberto na secao 6.1;
3. secao 3.2 — qualificar 'o unico lugar' e listar os tres sitios de coeficiente de curva.

O QUE NAO FAZER: nao remedir os seis numeros da secao 4, nao rodar nada, nao mexer na decisao do criterio de morte (ela se sustenta), nao tratar o defeito formal como falha cientifica, nao alterar severidade ou estado de RC-T-056, nao promover nem retratar claim, e nao escrever em obsidian/.

CRITERIO DE ACEITACAO: a entrega mostra, para cada uma das tres, o texto antes e o texto depois, e declara que os seis numeros da secao 4 nao foram tocados.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Esta e uma remontagem pos-reescopo. A outbox viva ja existe e e o alvo das edicoes: nao a
apague, nao refaca a medicao e nao substitua o resultado negativo. Leia primeiro o parecer
`RC-T-056` e o `resultado.md` ja existente na outbox viva. Aplique no `resultado.md` vivo
somente as tres reescritas verbatim do Menor conserto: (1) em 3.3, substituir o argumento
de falha visivel pelo argumento de faixa e registrar a colisao do sentinela zero; (2) em 5,
limitar a conclusao ao fonte versionado no baseline e acrescentar QUAL VERSAO ao eixo aberto
de 6.1; (3) em 3.2, qualificar a universal e listar os tres sitios de coeficiente em
`m2_generic_run.cpp`. Antes de editar, confira no resultado congelado que nenhuma ja foi
aplicada e confira a colisao no `m2_ec_psiE.cpp` congelado. Preserve integralmente os seis
numeros da secao 4, a decisao do criterio de morte e os outros arquivos da outbox.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
