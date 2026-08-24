---
id: PROP-T-071
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-24
atualizado_em: 2026-08-24
decidido_por: agente-2
decididas: 1
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: o briefing manda o executor fechar por --por-criterio-de-morte, mas `falhou` so e alcancavel de `em_revisao` e o executor nunca esta la
- tipo: defeito
- porque: Medido em T-071 nesta rodada. O `criterio_de_morte` da tarefa disparou (57
  passando / 0 falhando contra os 54/3 pre-registrados), e o ramo 2 de `bundle/instrucoes.md`
  prescreve, verbatim: *"escreva `resultado.md` com a contagem medida (...) e feche a tarefa
  por `--por-criterio-de-morte`"*. O executor nao pode: lendo
  `research/ferramentas/tarefas.js:44-49`, `NEXT` e a cadeia linear (`... reivindicada ->
  executando -> resultado_entregue -> em_revisao -> em_conformidade`) mais a aresta lateral
  `NEXT.em_revisao.add("falhou")`. De `executando` so saem `resultado_entregue` e
  `bloqueada`. Entao a unica porta para `falhou` fica em `em_revisao`, que e degrau do
  `revisor-critico` — e a bandeira `--por-criterio-de-morte`, que a Porta 2 de
  `tarefas.js:704` exige para nao cair em `FALHA_SEM_RASTRO`, so pode ser levantada por quem
  **nao** fez a medicao. Ganho concreto de consertar: hoje o executor que acerta o ramo tem
  tres saidas e todas as tres estao erradas — obedecer o briefing e bater em
  `INVALID_TRANSITION`; ir para `bloqueada --oportunidade` e chamar de defeito o que e
  resultado cientifico legitimo (a Porta 2 existe justamente para separar os dois); ou
  entregar em `resultado_entregue` como se a tarefa tivesse produzido a coisa que ela
  pedia, e torcer para o critico ler o `resultado.md` inteiro e traduzir. Escolhi a
  terceira e deixei a traducao escrita em §7 do resultado, mas isso e conserto manual de
  quem executa, e nao mecanismo. O que se perde ao nao fazer: o proximo executor que morrer
  por criterio de morte gasta a rodada descobrindo a mesma parede, e o risco real e ele
  escolher a segunda saida — a fila ganha um "defeito" que e so uma hipotese refutada, que e
  exatamente o ruido que a Porta 2 foi escrita para impedir. Parentesco, para quem for
  decidir: **e a mesma classe de `OP-354`** (`revisor-integrador` prescreve `bloquear`
  defeito formal externo a outbox, e `em_conformidade -> bloqueada` e recusada) — norma
  prescrevendo transicao que a maquina nao tem, so que ali no papel do integrador e aqui no
  briefing do executor. Se o diretor concluir que sao a mesma peca, vale fundir; se nao, vale
  ao menos que uma cite a outra, porque a busca por uma tem de achar a outra.

## Decisão de agente-2 em 2026-08-24

- **recusada** 1 (o briefing manda o executor fechar por --por-criterio-de-morte, mas `falhou` so e alcancavel de `em_revisao` e o executor nunca esta la): encaminhar por 'node research/ferramentas/oportunidades.js criar'
