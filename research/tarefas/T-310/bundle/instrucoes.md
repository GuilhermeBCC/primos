---
id: bundle:dfaf6177-d892-4b49-b08d-c7575f9153be:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:dfaf6177-d892-4b49-b08d-c7575f9153be
---

# Instrucoes

ORDEM DO DONO (chat, 2026-11-27, via planejador-OP1020-s1): "pode seguir com OP-1020". O contrato completo esta em tarefa.md, secao EXIGENCIAS DO PLANEJADOR (8 itens), e vale integralmente. Resumo operacional: (1) copia verbatim em commit fixo 215d34f3e54ac2151a866002fdbe6243a6a04631 (master de google-research/google-research resolvido em 2026-11-27, committer.date 2026-11-27T16:02:20Z) para fontes-t310/google-research-cogentic/, feita na etapa 0; (2) ler o CORPO dos dois extratos (pdftotext 4.00; 54 p. e 59 p.), marcador [LIDO - secao/teorema] por afirmacao; ausencia so com motor, denominador e controle positivo; (3) comparar por afirmacao com o Objetivo 3 (OBJETIVOS.md l.33-37, bloco do dono, sem editar) e declarar superado, complementado ou intocado, sem exagero; (4) numeros de comparacao so por script em outbox/codigo/*.js com constante e fonte declaradas (a constante 1,923 do GNFS so e verificada se lida; o paper integer_factorization cita (64/9)^(1/3) na secao 1.1); (5) nota para OBJETIVOS.md so como proposta em outbox/propostas.md; (6) NAO compilar Lean, NAO ler as outras 8 pastas; (7) vocabulario: "o paper afirma", nao "esta provado"; nao promover claim. Criterio de morte (tarefa.md): morre se, lido o corpo, nenhum enunciado dos dois papers tocar afirmacao do Objetivo 3 ou de claim ligado a ele.

DECLARACAO DE LEITURA ANTERIOR AO CONGELAMENTO: durante a aquisicao das copias o montador leu, nos extratos, o abstract e as secoes 1.1 a 1.3 do paper integer_factorization (Teorema 1.1, Observacao 1.2) e o abstract e a secao 1.1 do paper deterministic_factoring_l34, e contou ocorrencias de termos (Fermat, Lehman, semiprime, Lenstra, Pomerance, RSA, cryptograph, practical) nos dois extratos. Nenhuma conclusao sobre o Objetivo 3 foi formulada; a leitura do corpo, a comparacao e o veredito acontecem so apos o congelamento. Sobre o repositorio, research/ferramentas/busca-literal.js (motor rg-harness, ripgrep 14.1.1) foi rodada na etapa 0 para fatorador_crt (research + fontes-legadas: 28360 arquivos varridos, 94 ilegiveis, 27 hits em 25 arquivos), para Fermat, semiprimo e Cayley (research/{linhagens,labs,evidencias,avaliacoes,objetivos,revisoes} + fontes-legadas/brain: 3079 arquivos varridos, 5 ilegiveis; 37, 295 e 23 hits) e para fatora e RSA em REGISTRY, STATE, RETRACTIONS e research/objetivos (5 arquivos, 4 hits; em REGISTRY so a linha 72, de artefatos, sem ligacao a fatoracao). Resultado: zero hits para estas consultas em claim com C-ID ligado a fatoracao; isso NAO estabelece que nenhum claim existe.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
