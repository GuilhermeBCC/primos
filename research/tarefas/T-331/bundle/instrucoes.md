---
id: bundle:361dd11c-2c06-4489-9750-cf1c274eb71a:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:361dd11c-2c06-4489-9750-cf1c274eb71a
---

# Instrucoes

Entradas: research/ferramentas/despertar.js (linhas 342, 805-850, 1015, 1224-1230, 1390, 1502), research/tarefas/T-220/tentativas.jsonl, OP-1096, OP-632, OP-581. Passos: (1) reproduzir a corrida em raiz sintetica com 3 atores ineditos sobre uma bloqueada de causa viva e registrar a saida; (2) implementar o freio reaproveitando atoresQueBateram(dir,'bloqueada') como em pareceresQueTravam/freioDoParecer; (3) escolher N, a condicao de retorno (mudanca de estado da OP de bloqueio exige gravar o estado da OP na visita; hoje tentativas.jsonl guarda so ator e estado) e o destino da tarefa retirada da faixa, e escrever o criterio no historico; (4) teste automatizado do freio; (5) rodar npm run research:preflight. Nao fazer: nao tocar T-325 nem T-328; nao editar AGENTS.md nem catraca-normativa.js; nao resolver OP-849 nem destravar T-220 a mao; nao mudar outras faixas da escada alem do necessario; nao declarar o conserto promovido (promocao e do integrador). Mudanca em FLUXO.md e nivel 2.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `fontes-legadas/brain/.research/RETRACTIONS.md` -> `fontes/fontes-legadas/brain/.research/RETRACTIONS.md` (sha256 `662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d`)
- `fontes-legadas/brain/.research/STATE.md` -> `fontes/fontes-legadas/brain/.research/STATE.md` (sha256 `1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab`)
- `fontes-legadas/brain/REGISTRY.md` -> `fontes/fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)
- `obsidian/brain/REGISTRY.md` -> `fontes/fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
