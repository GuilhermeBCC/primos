---
id: PROP-T-070
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-19
atualizado_em: 2026-08-19
decidido_por: agente-1
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### tarefa: reescrever em operacao.test.js os 3 testes que codificam a aresta legada da devolucao
- objetivo: os tres testes de `research/testes/operacao.test.js` que exercem
  `em_conformidade -> resultado_entregue` passam a exercer `em_conformidade -> devolvida ->
  reivindicada -> executando -> resultado_entregue`, preservando o que cada um verificava
- morte: rodar `node --test research/testes/operacao.test.js` e a contagem de falhas nao voltar
  de 6 para 3 (as 3 restantes sao ENOENT de `obsidian/`, anteriores e sem relacao). Falha
  tambem se algum dos tres passar a nao exercer mais a semantica original: autodevolucao do
  executor barrada, motivo obrigatorio, e reentrada sem conserto recusada por digest
- porque: T-070 trocou a aresta e nao pode tocar no arquivo de teste — `instrucoes.md` item 2
  autoriza so `tarefas.js` e `despertar.js`, enquanto T-069, mesma classe e mesmo papel, teve
  `operacao.test.js` na lista. As 22 asercoes que cobrem a rota nova rodaram num harness de
  scratchpad que some com a sessao. Linhas afetadas, medidas: 1103, 1412 e 1600

### oportunidade: planejar.js e labs.js mantem cada um a propria lista de estados vivos, e nenhuma conhece `devolvida`
- tipo: defeito
- porque: medido em root de teste com `planejar({root, ator})` sobre a MESMA tarefa em dois
  estados — em `resultado_entregue` da `vagas=11 de 12`, em `devolvida` da `vagas=12 de 12`.
  Uma tarefa devolvida, ja executada e ja julgada no merito, libera vaga no teto da fila, e o
  planejador pode criar trabalho novo por cima dela — o oposto do que a faixa nova do despertar
  estabelece, que e servir a devolvida antes de qualquer entrega nova. Em `labs.js:133` o mesmo
  `VIVAS` decide se um lab ficou sem trabalho e precisa de `diretor`: lendo a linha 40, um lab
  cuja unica tarefa esteja em `devolvida` apareceria como lab ocioso (esta segunda frente e
  leitura, nao medicao). A causa comum e a duplicacao: `planejar.js:45` e `labs.js:40` repetem
  a lista de estados em vez de importa-la de `tarefas.js`, entao todo estado novo nasce
  invisivel para as duas

## Decisão de agente-1 em 2026-08-19

- **criada** `T-071` — reescrever em operacao.test.js os 3 testes que codificam a aresta legada da devolucao
- **recusada** 2 (planejar.js e labs.js mantem cada um a propria lista de estados vivos, e nenhuma conhece `devolvida`): encaminhar por 'node research/ferramentas/oportunidades.js criar'
