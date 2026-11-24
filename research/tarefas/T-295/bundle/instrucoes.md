---
id: bundle:c58443dc-6172-4178-98f1-e9758b736504:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:c58443dc-6172-4178-98f1-e9758b736504
---

# Instrucoes

Proposta pelo executor de T-294, confirmada por critico-t294. Motivo declarado: é o último passo da cadeia de `H1*` que `RES-T-292` §4.6 marca como "leitura minha, sem comando" e que `RES-T-293` e `RES-T-294` não tocam; `T-294` fechou a leitura de Vaaler e de van der Corput, e este é o passo que resta sem comando. CRITERIO DE MORTE: abandona se algum termo da enumeração cair fora das duas faixas (então a classificação por leitura está errada e a cadeia perde um passo), ou se a enumeração não reproduzir a identidade de `vaughan-identidade.js` com erro máximo `≤ 1e-12`. ORDEM DIRETA do dono (Guilherme), em chat, 2026-11-23: "Sim, rodar T-295"; manda executar e nao dispensa o criterio. LEITURA DO CRITERIO DECLARADA ANTES DE RODAR: "as duas faixas" sao (I) m <= D^(1/3) e (II) m e n em [D^(1/3)/2, 2D^(2/3)], literalmente como tarefa.md; um par de termo ativo que nao caia em nenhuma delas dispara o criterio, ainda que RES-T-292 4.1 o trate com cota propria; nesse caso descrever as duas coisas. Entradas: RES-T-292 4.1 (ler o texto exato antes de enumerar), vaughan-identidade.js e sua saida. Entregar em outbox/: resultado.md (RES-T-295), codigo/, tabelas/, propostas.md (notas prontas com lugar exato: lab P-007 depois de Atualizacao T-294; forma-fechada-ruido-2026-11-23.md no fim; C-091 CRLF; OP-981). Aritmetica exata (inteiros/BigInt). Se houver termo fora das faixas, conferir se a cadeia fecha (cota tipo I ate D^(2/3) ou divisao padrao; fracoes exatas; 11/24 e 3/7). Regras: AGENTS 2.4, 2.10, 2.11; nunca grep com -i e -F juntos; NAO escrever em dossie, fontes-externas/, fontes-legadas/, README, OBJETIVOS; sem git commit. Autoria: Guilherme Farias Lima; identidade de Vaughan e de R. C. Vaughan (1977/1980). NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
