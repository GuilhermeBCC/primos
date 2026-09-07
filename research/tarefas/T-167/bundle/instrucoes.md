---
id: bundle:5163bbaa-3c47-4a36-97e2-89edd0779889:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:5163bbaa-3c47-4a36-97e2-89edd0779889
---

# Instrucoes

Oportunidade de origem: research/oportunidades/OP-651-nada-na-maquina-move-uma-oportunidade-de-em-tarefa-quando-a-.md (OP-651). Por que vale: **Quem escreve o campo `estado` de uma oportunidade, medido em 2026-09-07** com Custo estimado pela oportunidade: **A medicao e barata; o que e caro e a decisao, e ela nao e de quem registra.** Este item NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: A tarefa derivada **falha** se:  1. a reproducao por caminho proprio **nao** confirmar a faixa: se `orfas` vier abaixo de 10 ou    se qualquer uma das 15 listadas tiver, no disco daquele dia, tarefa vinculada em estado    **nao** terminal, a medicao central caiu e o item volta ao diretor em vez de crescer; 2. for encontrado **um** dos tres refutadores do enunciado — escrita automatica do `estado` da    oportunidade de origem na transicao terminal, portao que a exija, ou varredura de alcance    geral que falhe por causa do par. Achar qualquer um deles **encerra** este item por engano    de premissa, e isso e desfecho legitimo; 3. a entrega **decidir** qual estado e o certo em vez de instruir a decisao: escolher entre    `encerrada`, `aceita`, `aberta` ou estado novo muda a secao 5 de    `research/governanca/protocolos/oportunidades.md`, que e norma, e norma e do dono. Entrega    que a altera sem decisao do dono falhou, mesmo que o conserto funcione; 4. a entrega mexer em `OP-626`, `OP-632`, `RC-T-159-r2` ou `T-161` para "arrumar o rotulo" antes    de a decisao 1 existir. `OP-626` e o caso vivo que este item protege, nao o que ele conserta. ORCAMENTO DECLARADO (o criterio nomeia faixa): O criterio de morte nomeia **faixa** (a contagem de orfas), entao a conta vai declarada. | item | conta | resultado | |---|---|---| | taxa do gerador desta OP | 3 execucoes cronometradas em 2026-09-07: 249, 241, 225 ms | **~0,25 s/rodada** | | reproducao do numero central | 1 rodada | ~0,25 s | | reproducao mais leitura dos 15 documentos citados | `15 x ~2 s` de leitura | ~30 s | | levantamento dos 9 sem classificar por um terceiro caminho | leitura dirigida, 9 documentos | ~5 min | **Teto declarado para a parte de MEDICAO: 15 minutos de tempo de parede**, em maquina nao quiescente. Nada aqui exige GPU, rede, Ollama nem execucao de `despertar`. O custo real da tarefa derivada esta na **decisao** das tres perguntas acima, que nao tem orcamento de relogio. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

ESCOPO DESTA MONTAGEM (agente-2, etapa 0, 2026-09-07). O bundle congela DUAS coisas: (a) o codigo
que pode conter um dos tres REFUTADORES do criterio de morte 2 e que por isso e lido linha a linha
— tarefas.js (transicao terminal, TERMINAL da linha 38, portao PROJECTION_MISMATCH da linha 966),
planejar.js (a entrada automatica em em_tarefa da linha 376, `triar` e a guarda de duplicata por
titulo), oportunidades.js (o unico `encerrar`), retrospectiva.js (`medirNaoAplicado`, o unico
medidor que ja reconhece o sintoma), validar.js e despertar.js (as duas varreduras de alcance
geral do repositorio), propor.js, zeladoria.js e revisao-critica.js (os outros tres que escrevem
campo `estado:` em algum documento); e (b) os documentos que a tarefa manda LER: OP-651 com seu
.log.md, e as nove oportunidades `sem_vinculo` (OP-003 007 008 009 010 011 012 015 105) com os
nove .log.md companheiros, que sao o material do terceiro caminho de vinculo da peca 4.

O ACERVO NAO E CONGELADO, E ISSO E DECLARADO. As oportunidades de research/oportunidades/ e as
tarefas de research/tarefas/ sao o OBJETO MEDIDO, nao fonte lida: elas entram na etapa 1 por
EXECUCAO de um medidor proprio, escrito na outbox/codigo/, cuja saida vai para outbox/tabelas/.
Congela-las estouraria o teto de 1.000.000 B por varias vezes. LIMITE DECLARADO: a entrega nao
afirma nada sobre o interior de nenhum desses documentos alem do que o comando publicado mostra, e
todo numero sai carimbado com a hora, porque ha outros atores escrevendo neste repositorio na
mesma janela (o proprio item mudou de 647/15 para 653/16 durante a triagem).

O QUE ESTA TAREFA NAO FAZ, e e portao de conduta e nao medicao: nao decide qual estado e o certo
para oportunidade orfa (criterio 3 — isso muda a secao 5 de
research/governanca/protocolos/oportunidades.md, que e norma do dono); nao toca OP-626, OP-632,
RC-T-159-r2 nem T-161 (criterio 4); nao aplica o conserto; nao move o campo `estado` de
oportunidade nenhuma; nao promove claim e nao classifica.
Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
