---
id: bundle:8a1d427c-8a01-4498-aaab-d4e04635fb05:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:8a1d427c-8a01-4498-aaab-d4e04635fb05
---

# Instrucoes

Origem: research/oportunidades/OP-1051-estado-da-arte-primeiro-nenhuma-linha-de-pesquisa-exige-a-fr.md (palavras do dono verbatim ali). NAO afrouxar AGENTS.md 2.5 nem 2.12 (a catraca reprova; qualquer ancora existente de ANCORAS que saia ou afrouxe e falha). A mudanca toca AGENTS.md, entao e nivel 3: vale o quorum de 3 linhagens (FLUXO.md 14, DEC-014); o executor e uma linhagem, e concluida sera recusada abaixo de 3. A regra nova mora so nos tres lugares (AGENTS.md, FLUXO.md, arquivo do papel), nunca em arquivo novo de norma. Antes de acrescentar regra, procure a que pode sair (FLUXO.md 14, ultimo paragrafo) e registre no historico o que procurou e o que achou; se algo sair, o motivo vai no .log.md. A regra NAO pode exigir decisao humana para abrir linha (diretriz 3): o delta e nomeado pelo papel competente, e ideia do dono entra posicionada na fronteira sem esperar por ele. Cobranca em codigo e opcional nesta tarefa; se nao for feita, registrar como oportunidade propria por npm run research:oportunidade (tipo pesquisa|defeito|registro conforme o caso). DEC-015 registra as palavras do dono verbatim, o que decidiu e como serve a diretriz 1. Ao fim rodar npm run -s research:preflight e declarar a saida. Nao promover claim, nao classificar, nao escrever em legacy/. Criterio de aceitacao: o texto escrito, aplicado como regra, faria a abertura do lab de clique de 2026-10-29 e o trabalho da familia espectral (Zagier 2017) exigirem arquivo de fronteira antes do primeiro experimento; a entrega declara o que mediu, o que nao mediu e o limite do que afirma.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `obsidian/brain/ROADMAP.md` -> `fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)
- `obsidian/brain/shared/teorias/organizacao_teorias_v2.md` -> `fontes-legadas/brain/shared/teorias/organizacao_teorias_v2.md` (sha256 `ecbe84677406e64b4d5d59c2648aa484eab16b24a422b108f4050cd2f9c34c34`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
