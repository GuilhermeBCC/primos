---
id: bundle:39ad81b2-32f8-4447-bfb7-2afbdde4856c:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:39ad81b2-32f8-4447-bfb7-2afbdde4856c
---

# Instrucoes

Proposta pelo executor de T-148, confirmada por agente-1. Motivo declarado: a propria `OP-591` declara, em "O que NAO se sustenta", que *"a normalizacao `x^{1/(2k)}` foi assumida, nao medida"*. `T-148` confirmou a POSICAO dos picos e a derivacao que a explica, mas a derivacao preve duas coisas — posicao `gamma/k` e amplitude `x^{1/(2k)}` — e so a primeira foi testada. A amplitude e o unico dos dois lados que depende de RH: a frequencia `gamma/k` sai da parte imaginaria do zero e vale com ou sem RH, enquanto o expoente `1/(2k)` sai da parte real e so vale se `Re(rho) = 1/2`. Medir o expoente e, portanto, testar a metade da previsao que ainda esta aberta, com o crivo que a tarefa ja sabe rodar. CRITERIO DE MORTE: falha se o expoente ajustado para `k=2` cair fora de `[0,20; 0,30]` (previsto 0,25) com intervalo de confianca que exclua `0,25`, ou se o expoente de `k=3` nao for menor que o de `k=2` — isto e, se a ordenacao prevista `1/(2k)` decrescente em `k` nao aparecer. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
