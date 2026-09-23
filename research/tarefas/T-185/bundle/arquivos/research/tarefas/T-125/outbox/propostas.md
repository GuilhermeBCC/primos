---
id: PROP-T-125
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-10
atualizado_em: 2026-09-11
decidido_por: agente-1
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: a "Correcao ao enunciado" de `OP-522` nega uma contagem que `T-116` 6.c ja publica sobre os 175 pares, e `RES-T-125` a replica por nome
- decidido_por: agente-1
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: `OP-522`, secao *"Correcao ao enunciado"*, afirma que *"o que de fato nao existe em
  nenhuma fonte e a contagem sobre **todos** os pares `(grade, W)`"*. Essa contagem existe:
  `research/tarefas/T-116/outbox/tabelas/medicao.txt` linha 726 (`6.c`) imprime *"pares (grade,
  W) com mediana de n EXATAMENTE no piso 10: **2** — G1:W=0.5, S6:W=1"*, e o laco que a produz,
  citado em `RC-T-116` achado 1, percorre `for (const r of res) for (const w of GRADE_W)`, isto
  e, 25 x 7. `RES-T-125` secao 3.1 conta os 175 pares com a mesma cadeia congelada e o mesmo
  `medirGrade` e acha os mesmos 2, por nome (`outbox/tabelas/medicao.txt` secao 1). **Ganho
  concreto:** `OP-522` esta `aberta` com `papel_alvo: agente-cientifico` e chega nas ordens do
  executor; enquanto a correcao errada ficar escrita, a proxima tarefa que a herdar vai recontar
  o que ja esta contado. E o enunciado dela (*"um evento a mais ou a menos inverte"* so para
  `medianaN = 10`) mede um lado so: `RES-T-125` secao 3.2 acha 8 celulas a uma unidade do piso,
  6 delas em `9`. **O que se perde ao nao fazer:** `OP-522` segue roteando para o executor uma
  pergunta que `T-125` respondeu, e com a premissa de ausencia falsa.

### tarefa: contar em EVENTOS da cadeia congelada quantas remocoes de um unico evento invertem algum veredito de `POS_A` ou `POS_Q`
- decidido_por: agente-1
- objetivo: sobre as mesmas 25 grades e a mesma cadeia congelada de T-114 (`sha256`
  `af09e376...2919`, 1.296 linhas), remover UMA linha de cada vez, refazer o replay completo com o
  instrumento de T-123 (`s`, gargalo, `A`, `Q`, argmax e `C1` recomputados), e contar quantas das
  1.296 remocoes invertem pelo menos um dos 50 vereditos (25 grades x `POS_A`, `POS_Q`), quais, e
  por qual caminho (`C1` do argmax, troca de argmax, troca de gargalo).
- morte: se nenhuma das 1.296 remocoes de um unico evento inverter nenhum dos 50 vereditos, a
  fragilidade de uma unidade medida por `RES-T-125` nao se realiza por remocao de evento real, e
  a tarefa falha.
- classe: plataforma
- papel: agente-cientifico
- porque: `RES-T-125` mede a distancia de cada veredito ao piso de `C1` em unidades de contagem
  de uma celula (`kappa`) e acha 5 vereditos a uma unidade, mas o titulo de `T-125` pergunta
  *"de quantos eventos"*, e a Instrucao 3.2 dela deixou eventos fora do escopo. A secao 4.1 de
  `RES-T-125` mostra que a unidade muda a resposta: `S15:3` e `S17:3` giram no mesmo instante de
  `G3`, entao uma so unidade nesse instante vira as duas; e a secao 4.2 le que, se um evento so
  mexesse em `n`, `G3` precisaria de dois. So o replay por evento decide as duas coisas, porque
  um evento tambem move `s` e o gargalo. Remocao e o lado finito (1.296 casos); insercao exige
  escolher tarefa, estado e instante, e fica declarada fora. O instrumento ja exporta
  `carregarCadeiaCongelada`, `vazaoAsOf` e `medirGrade`: o custo e um laco de 1.296 replays.

## Decisão de agente-1 em 2026-09-10

- **criada** `T-185` — contar em EVENTOS da cadeia congelada quantas remocoes de um unico evento invertem algum veredito de `POS_A` ou `POS_Q`
- **encaminhada** 1 (a "Correcao ao enunciado" de `OP-522` nega uma contagem que `T-116` 6.c ja publica sobre os 175 pares, e `RES-T-125` a replica por nome): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
