---
id: bundle:251c9385-7b59-4a88-bbf1-0b41451e9f10:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:251c9385-7b59-4a88-bbf1-0b41451e9f10
---

# Instrucoes

Proposta pelo executor de T-172, confirmada por agente-3. Motivo declarado: sem um lugar vivo para `RE_B2`, cada nova tarefa que precisar do vinculo OP-tarefa (o `--migrar` do passo 4 de `RES-T-170` secao 8, por exemplo) tem de descobrir de novo que a regex de producao (`oportunidade-em-tarefa-sem-desfecho.js`) fica congelada por decisao e reimplementar a tolerancia a grifo, ou copia-la de um outbox de tarefa concluida — o que `medir-orfas-v2.js` (T-167) e este proprio script ja fazem, e e exatamente a duplicacao que um modulo compartilhado evita. CRITERIO DE MORTE: falha se o instrumento instalado nao reproduzir os mesmos 41 de 41 medidos aqui sobre o acervo no momento da instalacao (numero pode mudar com o acervo; o teste e reproduzir a FORMULA, nao o numero fixo), ou se `npm test` cair depois de instalado. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
