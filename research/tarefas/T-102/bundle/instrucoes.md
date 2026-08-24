---
id: bundle:5141d9a1-c159-49f2-900d-d7f2ebd22436:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:5141d9a1-c159-49f2-900d-d7f2ebd22436
---

# Instrucoes

Origem: ordem do dono de resolver os itens mais faceis, OP-248. Produzir na outbox resultado.md e proposta-patch.md com a substituicao minima em research/governanca/papeis/revisor-critico.md: a secao de saida deve apontar o parecer para research/revisoes/, nao para outbox/. Demonstrar com rg que revisao-critica.js grava nesse destino e tarefas.js o consome. Nao editar legacy/, nao alterar semantica do parecer, nao tocar outros papeis.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Trabalhe somente por leitura dos quatro artefatos congelados: o papel alvo, OP-248 e as duas
ferramentas. Em `resultado.md`, registre os comandos `rg` e as linhas que demonstram o destino
do criador e o consumo da porta. Em `proposta-patch.md`, escreva apenas o diff proposto para a
secao de saida de `revisor-critico.md`; nao aplique o patch. Se as ferramentas nao concordarem
em `research/revisoes/`, ou se a mudanca exigir mais que essa troca localizada, classifique a
execucao como `falhou` pelo criterio pre-registrado e nao proponha mudanca normativa.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
