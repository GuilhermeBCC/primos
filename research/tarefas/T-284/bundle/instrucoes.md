---
id: bundle:71d535de-27cb-41c3-9d1c-b05fca1756b4:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:71d535de-27cb-41c3-9d1c-b05fca1756b4
---

# Instrucoes

Oportunidade de origem: OP-972. Artefatos: §6n e §6o do consolidado; scripts experimentos/omega4-c4-prova.js, omega-geral-ck.js, omega-geral-aleatorio.js, omega-geral-lema-a.js. Fonte externa usada: Csikvari, CPC 22 (2013), Corolario 3.4 (real.mtak.hu/8016, lido por inteiro). Etapa 0: congelar bundle com o consolidado, os scripts e a OP-972. Execucao: rodar os comandos do §8 do consolidado, conferir que os numeros citados nos §6n/§6o batem, e entregar um resultado com prova + saidas. Nao estender a matematica; nao reivindicar a metade t >= T- (Fisher 1989).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Execucao (etapa 1): rode, a partir de bundle/arquivos/research/labs/clique-maximo-espacos/, os quatro comandos do §8 (omega4-c4-prova.js <pasta> 10; omega-geral-ck.js <pasta> 9; omega-geral-aleatorio.js 20000; omega-geral-lema-a.js 9 200000), com <pasta> = scratchpad do arquiteto contendo c{n}.bin (entrada externa; registre sha256 e bytes). Confira numero a numero as tabelas do §6n e do §6o contra a saida e reporte cada divergencia; nao corrija o consolidado. Entregue: prova (pode referenciar as secoes), comandos e saidas. Criterio de aceitacao: MEDIR, nao concordar; se um numero nao bater, registre. Tente refutar a prova passo a passo (nao so rodar scripts): o passo 1 do Teorema C4 depende do Lema A do §6m; GS = Corolario 3.4 de Csikvari e fato externo nao reconferido aqui. NAO estender a matematica; NAO reivindicar t >= T- (Fisher 1989). Afirmacao de ausencia pede motor, denominador e controle positivo (grep com -i e -F juntos e proibido). Autoria de tudo: Guilherme Farias Lima. Fecha com a pergunta de transferencia (sim/nao).



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
