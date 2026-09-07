---
id: T-167
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-167
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: A tarefa derivada **falha** se:  1. a reproducao por caminho proprio **nao** confirmar a faixa: se `orfas` vier abaixo de 10 ou    se qualquer uma das 15 listadas tiver, no disco daquele dia, tarefa vinculada em estado    **nao** terminal, a medicao central caiu e o item volta ao diretor em vez de crescer; 2. for encontrado **um** dos tres refutadores do enunciado — escrita automatica do `estado` da    oportunidade de origem na transicao terminal, portao que a exija, ou varredura de alcance    geral que falhe por causa do par. Achar qualquer um deles **encerra** este item por engano    de premissa, e isso e desfecho legitimo; 3. a entrega **decidir** qual estado e o certo em vez de instruir a decisao: escolher entre    `encerrada`, `aceita`, `aberta` ou estado novo muda a secao 5 de    `research/governanca/protocolos/oportunidades.md`, que e norma, e norma e do dono. Entrega    que a altera sem decisao do dono falhou, mesmo que o conserto funcione; 4. a entrega mexer em `OP-626`, `OP-632`, `RC-T-159-r2` ou `T-161` para "arrumar o rotulo" antes    de a decisao 1 existir. `OP-626` e o caso vivo que este item protege, nao o que ele conserta.
criado_em: 2026-09-07T15:50:45.138Z
atualizado_em: 2026-09-07T16:21:07.031Z
---

# T-167 — nada na maquina move uma oportunidade de em_tarefa quando a tarefa dela termina: 15 das 28 em_tarefa apontam para…

## Objetivo

A maquina de estados da oportunidade — `aberta -> aceita -> em_tarefa -> encerrada`, declarada na secao 5 de `research/governanca/protocolos/oportunidades.md` — tem **entrada** automatica em `em_tarefa` e **nenhuma saida**: nenhum caminho de codigo deste repositorio le o desfecho da tarefa derivada para mover a oportunidade quando essa tarefa chega a `concluida`, `falhou` ou `cancelada`, e nenhum

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-651-nada-na-maquina-move-uma-oportunidade-de-em-tarefa-quando-a-.md (OP-651). Por que vale: **Quem escreve o campo `estado` de uma oportunidade, medido em 2026-09-07** com Custo estimado pela oportunidade: **A medicao e barata; o que e caro e a decisao, e ela nao e de quem registra.** Este item NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: A tarefa derivada **falha** se:  1. a reproducao por caminho proprio **nao** confirmar a faixa: se `orfas` vier abaixo de 10 ou    se qualquer uma das 15 listadas tiver, no disco daquele dia, tarefa vinculada em estado    **nao** terminal, a medicao central caiu e o item volta ao diretor em vez de crescer; 2. for encontrado **um** dos tres refutadores do enunciado — escrita automatica do `estado` da    oportunidade de origem na transicao terminal, portao que a exija, ou varredura de alcance    geral que falhe por causa do par. Achar qualquer um deles **encerra** este item por engano    de premissa, e isso e desfecho legitimo; 3. a entrega **decidir** qual estado e o certo em vez de instruir a decisao: escolher entre    `encerrada`, `aceita`, `aberta` ou estado novo muda a secao 5 de    `research/governanca/protocolos/oportunidades.md`, que e norma, e norma e do dono. Entrega    que a altera sem decisao do dono falhou, mesmo que o conserto funcione; 4. a entrega mexer em `OP-626`, `OP-632`, `RC-T-159-r2` ou `T-161` para "arrumar o rotulo" antes    de a decisao 1 existir. `OP-626` e o caso vivo que este item protege, nao o que ele conserta. ORCAMENTO DECLARADO (o criterio nomeia faixa): O criterio de morte nomeia **faixa** (a contagem de orfas), entao a conta vai declarada. | item | conta | resultado | |---|---|---| | taxa do gerador desta OP | 3 execucoes cronometradas em 2026-09-07: 249, 241, 225 ms | **~0,25 s/rodada** | | reproducao do numero central | 1 rodada | ~0,25 s | | reproducao mais leitura dos 15 documentos citados | `15 x ~2 s` de leitura | ~30 s | | levantamento dos 9 sem classificar por um terceiro caminho | leitura dirigida, 9 documentos | ~5 min | **Teto declarado para a parte de MEDICAO: 15 minutos de tempo de parede**, em maquina nao quiescente. Nada aqui exige GPU, rede, Ollama nem execucao de `despertar`. O custo real da tarefa derivada esta na **decisao** das tres perguntas acima, que nao tem orcamento de relogio. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.
