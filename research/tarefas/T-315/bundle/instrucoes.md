---
id: bundle:798daa35-7c76-4f5d-812d-087165d9fa79:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: planejador
bundle_id: bundle:798daa35-7c76-4f5d-812d-087165d9fa79
---

# Instrucoes

Oportunidade de origem: research/oportunidades/OP-1028-sem-desfecho-nao-tem-comando-de-saida-e-a-justificativa-de-t.md (OP-1028). Por que vale: Lendo oportunidades.js, ORIGENS_QUE_ENCERRAM e aberta, aceita, em_tarefa, entao encerrar recusa sem_desfecho; T-311 manda mais OPs para la (OP-598, OP-681, OP-694) e justifica difere por ser reversivel, o que o codigo nega. Sem saida, OP possivelmente resolvida (OP-598) fica parada para sempre. Custo estimado pela oportunidade: EXIGENCIAS DO PLANEJADOR: (1) aresta so sem_desfecho -> encerrada, por oportunidades.js, ato exclusivo do revisor-integrador, com --artefato (min 3 chars) e --motivo (min 20), e historico com rastro; (2) NENHUMA aresta nova para aberta ou aceita (FLUXO secao 7: laco de recriacao, guarda de duplicata nao o fecha); (3) nao afrouxar AGENTS.md 2.5/2.12 nem ancoras da catraca; (4) nota em FLUXO.md secao 7 trocando 'sem saida por ferramenta' pelo que passa a valer, e DEC-006/papel do integrador item 10 coerentes; (5) o teste novo e escrito ANTES e comprovado vermelho contra a oportunidades.js atual; (6) desbloqueia OP-681: o integrador de T-311 notou que os testes da catraca talvez ja a refutem, entao encerrar OP-681 com artefato e a primeira aplicacao. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Morre se o teste novo passar tambem contra a versao atual de oportunidades.js (nao falha antes, logo nao prova nada); se a saida puder ser executada por papel diferente de revisor-integrador ou sem --artefato e --motivo; se surgir qualquer aresta nova de sem_desfecho para aberta ou aceita (reabre o laco de recriacao de FLUXO secao 7); se o conserto afrouxar AGENTS.md 2.5 ou 2.12 ou exigir alterar as ancoras da catraca; ou se ja existir comando que mova sem_desfecho para encerrada com rastro (grep em oportunidades.js e tarefas.js). Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `obsidian/brain/ROADMAP.md` -> `fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)
- `obsidian/brain/shared/teorias/organizacao_teorias_v2.md` -> `fontes-legadas/brain/shared/teorias/organizacao_teorias_v2.md` (sha256 `ecbe84677406e64b4d5d59c2648aa484eab16b24a422b108f4050cd2f9c34c34`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
