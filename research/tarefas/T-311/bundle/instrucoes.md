---
id: bundle:9e8d18ed-c345-4cac-a454-a2740892a070:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:9e8d18ed-c345-4cac-a454-a2740892a070
---

# Instrucoes

Oportunidade de origem: research/oportunidades/OP-670-a-subfaixa-falhou-cancelada-de-dec-006-secao-6b-perdeu-o-uni.md (OP-670). Por que vale: DEC-006 6b deixou a faixa aberta; sem regra, 4 OPs ficam em_tarefa com tarefa terminal (medido em 2026-11-28 por script do planejador) e o rotulo mente para a triagem seguinte; a ordem do dono de 2026-11-28 e DEC-009 secao 4 tiram a decisao do dono e a devolvem ao fluxo. Custo estimado pela oportunidade: Uma tarefa: regra escrita, codigo em oportunidades.js com teste de regressao, texto de oportunidades.md secao 5, quatro aplicacoes com historico; arquivos de nivel 2 e 1, sem catraca de nivel 3. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Morre se (a) a regra escrita para qualquer dos tres casos (falhou por criterio de morte; falhou com --oportunidade; cancelada) contradisser DEC-006 secao 2 ou 6b ou a linha 47 de research/schemas/oportunidade.schema.md, por exemplo mandando uma OP para encerrada sem artefato que a resolveu; (b) o teste de regressao novo passar tambem contra a versao de research/ferramentas/oportunidades.js do commit 9527a087 (nao reprova a versao antiga); (c) node research/ferramentas/validar.js ou a catraca acusar ancora removida em AGENTS.md, escalada-ao-dono.md ou DEC-009; (d) ao fim, qualquer das OPs OP-1020, OP-681, OP-598, OP-694 continuar em_tarefa com a tarefa terminal. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

ORDEM DO DONO (chat, 2026-11-28): "uma das premissas do projeto e ele andar sozinho sem mim, entao nao existe 'e uma decisao que so voce pode tomar', tem que ter um fluxo de validacao que siga sem mim". Por DEC-009 secao 4 a norma se decide pelo fluxo; "escalar ao dono" nao e saida. O contrato completo esta em tarefa.md, secao EXIGENCIAS DO PLANEJADOR (7 itens), e vale integralmente.

ORDEM DO ARQUITETO (ator cientifico-T311-s1): decidir a faixa falhou/cancelada de DEC-006 6b em tres casos ((i) falhou por criterio de morte, (ii) falhou com oportunidade, (iii) cancelada), com destino da OP e quem aplica, justificado pelos casos reais (OP-1020->T-310, OP-681->T-176, OP-598->T-150, OP-694->T-179, OP-018->T-032) e por DEC-006 secao 2; implementar em research/ferramentas/oportunidades.js com teste de regressao em research/testes/ registrado em test/run.js que reprove o oportunidades.js do commit 9527a087; atualizar oportunidades.md secao 5, o item 10 e o limite de revisor-integrador.md e nota datada em DEC-006 6b (que tambem resolve a parte (2) de Z-111); confirmar nivel de cada arquivo tocado pela catraca (nenhum previsto nivel 3); aplicar a regra as quatro OPs presas com historico em cada; NAO editar AGENTS.md, nao tocar as quatro condicoes de AGENTS.md 2.5 nem os itens 3-5 da escalada. Esta tarefa edita arquivos no lugar (ordem direta do arquiteto, como no resto das tarefas de plataforma deste ciclo), e nao entrega diffs.

Medicao previa do executor (script medir-faixa.js, scratchpad, nao entra no bundle): 71 tarefas terminais falhou/cancelada; das 33 falhou, 31 por criterio de morte, 2 so com oportunidade; das 38 cancelada, 0 trazem `oportunidade` no evento terminal (o campo vive no evento de bloqueio anterior).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
