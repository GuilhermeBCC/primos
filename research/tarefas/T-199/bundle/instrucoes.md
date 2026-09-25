---
id: bundle:d02d6f53-8021-4216-8f34-51d4fc5ca4f4:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:d02d6f53-8021-4216-8f34-51d4fc5ca4f4
---

# Instrucoes

Proposta pelo executor de T-186, confirmada por agente-4. Motivo declarado: RES-T-186 mediu tudo em copia isolada; o papel `agente-cientifico` nao escreve fora da outbox, entao a instalacao e ato de outro ator. CRITERIO DE MORTE: falha se o preflight acusar qualquer linha de `research/migracao/propriedade.md` com "obrigatorios em toda fase", ou se algum teste alem do novo mudar de estado contra a corrida de controle do mesmo commit. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Escopo da execucao (decidido na montagem, padrao de T-161): o papel nao escreve fora da outbox, entao a instalacao e feita numa copia isolada do repositorio (git archive HEAD no scratchpad do ator), onde se roda `npm test` e `npm run research:preflight` antes (controle) e depois (instalado) no mesmo commit; a outbox recebe as copias instalaveis (`codigo/propriedade-instalar.js` com a linha `id:` original e sem o comentario de instalacao; `tabelas/` com a saida do gerador --instalar e as corridas) e `resultado.md`. A copia para research/ferramentas e research/testes vivos e ato de plataforma de quem integra.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `obsidian/brain/ROADMAP.md` -> `fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
