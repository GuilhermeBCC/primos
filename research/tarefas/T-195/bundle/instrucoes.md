---
id: bundle:ba92fbb9-8ff5-4998-808a-315d9b04e679:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:ba92fbb9-8ff5-4998-808a-315d9b04e679
---

# Instrucoes

Proposta pelo executor de T-184, confirmada por agente-1. Motivo declarado: RES-T-184 mediu 6 localizados, 7 indecidiveis e 1 nao localizado; o total estrito e 34, a UM de disparar o ramo 2 de T-129, e o teto e 41. Os 7 indecidiveis tem candidato nomeado; o que faltou foi o fonte inteiro (a faixa 2 do indice so mostra linhas com hit). E exatamente a pergunta que decide o ramo 2, e cabe num bundle: os 15 blobs nomeados acima somam 191.603 B pelos cabecalhos `· N B ·` do indice congelado de T-184 (somados por `node -e` sobre `bundle/arquivos/research/tarefas/T-184/fontes/indice-candidatos.txt` em 2026-09-23; a lista de validadores RH "vizinhos" nao entra nessa soma). CRITERIO DE MORTE: a tarefa falha se algum dos 7 terminar de novo `indecidivel` sem nomear a linha exata do fonte que faltou; e falha se, somados aos 6 localizados de RES-T-184 e aos 28 B, o total atingir 35 e a entrega nao disser que o ramo 2 do criterio de morte de T-129 passa a disparar. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
