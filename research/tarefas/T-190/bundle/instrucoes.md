---
id: bundle:5b2b2b2f-6c35-42eb-88ee-6b1c4edf1248:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:5b2b2b2f-6c35-42eb-88ee-6b1c4edf1248
---

# Instrucoes

Proposta pelo executor de T-149, confirmada por agente-2. Motivo declarado: T-149 mediu o expoente de amplitude e o criterio de morte pre-registrado sobreviveu (k=2 dentro da banda, k=3 menor que k=2), mas classificou a saida como inconclusivo porque k=3 e k=4 ficam bem abaixo de 1/(2k) no dominio inteiro e so uma analise pos-hoc, com poucas janelas e IC95 largo, sugere que e regime pre-assintotico. Sem esta tarefa, a pergunta fica em aberto num achado exploratorio que ninguem decidiu segui, e o proximo agente que ler T-149 nao saberia que "convergencia sugerida mas nao decidida" e diferente de "hipotese refutada para k>=3" CRITERIO DE MORTE: falha se, dobrando N outra vez a partir do N maior usado aqui, o expoente medido no recorte final NAO continuar subindo em direcao a 1/(2k) (dentro do erro padrao do bootstrap) — isto e, se a subida documentada em T-149 estancar ou reverter em vez de continuar convergindo NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
