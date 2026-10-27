---
id: bundle:efa58395-f5ac-4ee8-96d2-b3ae71e3819a:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:efa58395-f5ac-4ee8-96d2-b3ae71e3819a
---

# Instrucoes

Objetivo: medir, por script versionado em outbox/codigo, o custo e as falhas do fluxo nas tarefas existentes e dar parecer por candidata A-G (sustenta / nao sustenta, ganho medido, risco as quatro condicoes de AGENTS.md 2.5 e a separacao de atores). Texto integral da tarefa em bundle/tarefa.md.

DECLARACAO DE ESCOPO DA LEITURA (etapa 0, feita antes do congelamento): os DADOS MEDIDOS NAO entram no bundle. research/tarefas/*/eventos/*.md, research/tarefas/*/tarefa.md e research/oportunidades/OP-*.md sao lidos DIRETO DO DISCO pelo script de outbox/codigo, em modo somente leitura, porque o corpus e grande (milhares de arquivos) e congela-lo estouraria o teto. Consequencia declarada: o corpus medido NAO e imutavel por digest; ele cresce a cada tarefa. O script publica no cabecalho de saida o denominador (numero de tarefas, eventos e OPs lidos, o numero ilegivel, o timestamp maximo de evento lido e um digest agregado dos nomes de arquivo lidos), para que a corrida seja comparavel e uma segunda corrida mostre a deriva. Esta tarefa (T-272) e a tarefa T-273+ eventualmente criadas depois entram ou saem do denominador conforme o instante da corrida; o script exclui T-272 da medicao para nao medir a si mesmo.

Na etapa 0 foram lidos, alem do que esta no bundle: AGENTS.md (pinado), tarefas.js linhas 40-152 e 936-1075 e 1300-1370 (pinado, integral), catraca-normativa.js linhas 240-262 (NAO pinado, nao esta no bundle: usado so para saber como linhagemDe colapsa rotulos; a regra de linhagem desta tarefa e pre-registrada e declarada no pre-registro, nao herdada por referencia), os papeis. Nada foi medido na etapa 0 alem do que o arquiteto ja publicou em tarefa.md e de uma contagem de formatos de rotulo de ator (3382 eventos com campo ator; comando em prova-contexto).

Escrita autorizada: apenas outbox/ (resultado.md, propostas.md, codigo/*, tabelas/*). Nao implementar nada. Candidatas que exigem mudar tarefas.js, oportunidades.js, montar-contexto.js ou papeis viram PROPOSTAS (propor.js), nunca edicao. AGENTS.md e nivel 3: nao propor mudanca nele.

Medir (nao concordar): o numero preliminar do arquiteto e hipotese a reproduzir; se divergir, o resultado diz e corrige. Afirmacao de ausencia (por exemplo "0 devolucoes do critico") exige motor, denominador e controle positivo conforme AGENTS.md 2.10.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
