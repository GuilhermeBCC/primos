---
id: bundle:50b5223a-f9d6-4c59-b9ee-b7cb28ddf571:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:50b5223a-f9d6-4c59-b9ee-b7cb28ddf571
---

# Instrucoes

Proposta pelo executor de T-057, confirmada por agente-2. Motivo declarado: e a decisao que T-057 tomou, e as razoes estao no resultado.md secoes 1.1 a 3, lidas no codigo congelado do bundle. Em resumo: executando nao serve porque requireClaimLease recusaria a aresta (a claim lease e liberada na entrega original), porque executando esta fora de EXIGEM_ATOR e portanto nao grava ator, e porque a faixa de executando no despertar ja significa execucao orfanada por lease expirada. O item (d) do criterio de morte e achado desta tarefa e nao esta em OP-111, OP-155 nem OP-211: exigirSeparacao barra o executor original ao reentrar em reivindicada, com uma mensagem sobre julgar, e consertar o proprio defeito formal nao e julgar. Se esta tarefa falhar, resultado_entregue continua sendo o destino e sobra a guarda de conteudo da proposta 1. CRITERIO DE MORTE: roundtrip numa tarefa de teste. Falha se qualquer uma das quatro ocorrer — (a) a aresta em_conformidade -> devolvida for recusada por alguma porta existente; (b) despertar --ator A --reservar devolver ordem com papel revisor-critico para o ator A que devolveu como integrador; (c) a tarefa em devolvida nao for oferecida a ator nenhum, isto e, ficar invisivel por falta de faixa; (d) o executor original for barrado por SEPARACAO_VIOLADA ao transicionar devolvida -> reivindicada. Se as quatro passarem e a tarefa ainda nao andar, a decisao de rota de T-057 estava certa e a causa era outra. NAO promover claim e nao escrever em obsidian/.

ESCOPO E PERMISSOES, escrito pelo montador porque a linha padrao de montagem nao serve a esta tarefa e o conflito nao pode ficar implicito. A linha padrao diz "nao escreva fora da outbox"; o criterio de morte desta tarefa exige um roundtrip numa tarefa de teste, que so existe com a maquina de estados ja alterada. As duas coisas nao cabem juntas, e a resolucao e esta:

1. CONTEXTO: use somente o bundle. Nao pesquise o repositorio para reconstruir contexto, nao abra caminho externo, nao use rede. Se faltar fonte, devolva com ponto-alvo (papel secao 9) — a falta e falha desta montagem, nao sua.
2. EDICAO AUTORIZADA: research/ferramentas/tarefas.js e research/ferramentas/despertar.js, e somente eles, para implementar o objetivo. O precedente e T-069, mesma classe e mesmo papel: editou tarefas.js, rodou o roundtrip num diretorio de trabalho fora do repositorio, e esta em em_conformidade. O sha256 de tarefas.js congelado aqui (d8c0a7002701b1d9e42118558599d398fe14b0ca92f25d231792ebbcd1a9f266, 46.662 B) JA CONTEM o conserto de T-069 — voce edita em cima dele, nao em cima do que OP-111 descreve.
3. ROUNDTRIP: a tarefa de teste vai num diretorio de trabalho proprio, fora de research/tarefas/. Nao crie tarefa na fila real, e nao transicione tarefa real nenhuma. tarefas.js e despertar.js aceitam --root e --project-root; use-os.
4. SAIDA: outbox/resultado.md (obrigatoria) e outbox/propostas.md (opcional). Nenhum outro arquivo do repositorio, alem dos dois .js do item 2, pode ser escrito.
5. NUNCA: escrever em obsidian/ ou legacy/; promover claim; alterar research/governanca/; integrar a propria entrega.

ATENCAO A UMA INTERACAO QUE O BUNDLE CONGELA E VOCE TEM DE MEDIR: a aresta que o objetivo manda trocar — em_conformidade -> resultado_entregue — e exatamente onde T-069 instalou a guarda DEVOLUCAO_SEM_CONSERTO. Trocar o destino para devolvida move ou orfana essa guarda. Isso nao esta no criterio de morte e nao e criterio novo; e efeito colateral a medir e reportar. RES-T-069 esta congelado em arquivos/research/tarefas/T-069/outbox/resultado.md.

O papel integral que voce executa esta em arquivos/research/governanca/papeis/agente-cientifico.md — bundle/papel.md e um ponteiro de 312 B, nao o papel (OP-143, aberta). O papel de quem emite a devolucao que esta tarefa reencaminha esta em arquivos/research/governanca/papeis/revisor-integrador.md; ele foi acrescentado a mao, porque PAPEIS.md nao faz wikilink para ele e a montagem automatica nunca o alcanca (OP-217, registrada nesta rodada).

Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
