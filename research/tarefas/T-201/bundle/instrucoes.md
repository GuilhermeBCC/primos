---
id: bundle:566c4c2a-2daa-414a-a460-75a6b57eec04:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:566c4c2a-2daa-414a-a460-75a6b57eec04
---

# Instrucoes

Oportunidade de origem: research/oportunidades/OP-761-*.md (medida por agente-2 numa copia da arvore, 2026-09-23). Entradas: research/ferramentas/despertar.js (registrarPiloto, linha 639; chamadas em 899, 917 e 928 por grep em 2026-09-24), a frente de DEC-008 e o teste de fixture de frente em research/testes/. Saidas: copia corrigida e teste de fixture na outbox, com as tres medicoes (sem --reservar; --reservar duas vezes; reserva que perde a corrida) antes e depois. As duas saidas que a OP nomeia valem: gravar so quando reservado, ou gravar `reservada: true|false` e o relatorio de rondas filtrar; declare qual e por que. NAO fazer: nao apagar nem reescrever linhas ja gravadas em piloto.jsonl de tarefa real (sao historico da cota de DEC-008); nao mexer em registrarRecusa. NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.

Notas da montagem (agente-3, 2026-09-25, etapa 0; fatos com o comando que os produziu, nenhuma conclusao sobre o conserto):
- consumidor de piloto.jsonl: `git grep -n "piloto.jsonl"` fora de T-201/OP-761 acha escrita so em research/ferramentas/despertar.js:642 e asserts de ausencia em research/testes/frente-cientifica.test.js:158 e :180; nenhum codigo le o arquivo. O "relatorio de rondas de DEC-008 item 3" do criterio de morte nao existe como ferramenta; DEC-008 item 3 (no bundle) define ronda, e contar-rondas.js (no bundle) e a aproximacao declarada que nao le piloto.jsonl. Declare na entrega que regra de contagem voce usou para "linha contavel como ronda servida" (se escolher o campo reservada, a regra tem de ser escrita e testada, porque nao ha relatorio que filtre).
- `ls research/governanca/piloto-frente-admitida.md` e `ls research/tarefas/*/piloto.jsonl` nao acham nada em 2026-09-25, e `git log --all -- research/governanca/piloto-frente-admitida.md` vem vazio: nao ha frente admitida nem linha real de piloto.jsonl a preservar hoje. A proibicao de reescrever linhas reais continua valendo.
- concorrencia: T-202 (estado criada em 2026-09-25) tambem edita research/ferramentas/despertar.js (guarda de --tarefa, nomearSubator). No passo 0 confira sha256 de despertar.js e frente-cientifica.test.js contra este manifesto e `git status` dos dois; se mudaram, a copia do bundle deixa de ser a base e isso se registra antes de aplicar.
- a correcao se aplica no arquivo vivo (a tarefa e de plataforma e o criterio pede npm test depois da mudanca); a outbox guarda a copia corrigida e o teste, conforme as Saidas.
- medicao "reserva que perde a corrida": OP-761 declara que nao foi medida (leitura do codigo). Reproduza-a antes do conserto, ou declare por que nao foi possivel.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
