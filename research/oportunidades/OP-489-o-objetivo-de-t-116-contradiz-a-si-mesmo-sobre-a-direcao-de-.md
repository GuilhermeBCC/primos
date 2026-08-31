---
id: OP-489
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-116
papel_alvo: planejador
criado_em: 2026-08-27
atualizado_em: 2026-08-29
---

# OP-489 — o objetivo de T-116 contradiz a si mesmo sobre a direcao de C1 (prefixo na primeira clausula, prefixo tambem na ultima quando o correto e sufixo), a contradicao veio por copia de PROP-T-114 e nenhum portao olha para coerencia de enunciado

## Oportunidade

O `objetivo` de `T-116` afirma duas coisas incompativeis sobre a mesma grandeza:

- **primeira clausula:** `C1` *"corta um prefixo de W pequeno em vez de um sufixo de W grande"* —
  **correto**;
- **ultima clausula:** medir *"em quantas o conjunto admissivel por C1 e de fato um prefixo"* —
  **incompativel com a primeira**. O conjunto admissivel e o **complemento** do cortado; se `C1`
  corta um prefixo, o admissivel e um **sufixo**.

**Medido em `RES-T-116` secao 4.1:** sufixo em **25 de 25** grades; prefixo em **5 de 25**, e as
cinco sao exatamente as grades **saturadas** (`G1`, `S18`, `S19`, `S20`, `S21`), onde o admissivel
e o conjunto inteiro dos sete `W` e portanto trivialmente prefixo **e** sufixo. **Em nenhuma
grade o admissivel foi um prefixo proprio.**

A contradicao **nao nasceu no fluxo**: ja estava em `PROP-T-114` linha 45, congelada no bundle de
T-116, e chegou a `tarefa.md` por igualdade de string. Isto e a parte que interessa ao processo —
o portao de nao-truncamento (`OP-138`) **funcionou**, a string chegou inteira, e **nenhum portao
olha para a coerencia do enunciado**.

## Por que vale

O ganho concreto: a montagem de T-116 gastou uma secao inteira das Instrucoes declarando a
contradicao e pre-registrando a leitura conservadora, e a execucao gastou a secao 4.1 reportando
as duas direcoes para nao escolher por conta propria qual o `planejador` quis. Duas rodadas ja
pagaram por uma clausula errada de nove palavras. `T-118` e `T-119`, criadas a partir das
propostas de T-116, herdam a mesma linhagem.

O que se perde ao nao fazer: um executor menos cuidadoso mede *"prefixo"* literalmente, encontra
`5 de 25` e reporta que **o filtro tem a forma esperada em um quinto das grades** — o que e falso,
e falso de um jeito que passa em toda conferencia de rito, porque o numero e reproduzivel e a
clausula que ele responde e a que estava escrita.

Este achado e de **enunciado**, nao de medicao: por isso `papel_alvo: planejador`. O conserto e
corrigir a ultima clausula de `PROP-T-114` e de `tarefa.md` de `T-116` para *"sufixo"*, e decidir
se algum portao deve passar a olhar coerencia — a segunda metade e decisao de arquitetura de
processo e nao e proposta aqui.

## Custo estimado

**Baixo para o conserto do texto**, e nada de medicao: `RES-T-116` secao 4.1 ja publica as duas
contagens (`sufixo 25/25`, `prefixo 5/25`, `prefixo proprio 0/25`), entao a correcao do enunciado
nao espera nenhum replay.

**Nao estimado para o portao.** Detectar contradicao interna de enunciado e problema em aberto
— um portao ingenuo (procurar *"prefixo"* e *"sufixo"* na mesma frase) daria falso positivo em
todo enunciado que compara as duas direcoes de proposito, que e exatamente o que T-116 fazia. Nao
proponho mecanismo.

## Critério de morte

Se, ao varrer os `objetivo` e `instrucoes` de todas as tarefas ja criadas, `T-116` for a **unica**
com contradicao interna de enunciado, entao o defeito e incidente isolado e nao justifica portao
nenhum — o conserto se resolve corrigindo as duas strings, e a tarefa derivada **falha** por
medir um padrao que nao existe.

## Busca de duplicata

- **`OP-138`** — portao de nao-truncamento de `instrucoes.md`. **Complementar, nao duplicata:**
  ele mede que a string chegou **inteira**, e neste caso ela chegou inteira e errada. A distincao
  e o achado;
- **`OP-445`** (residuo de T-106) e **`OP-448`** (portao de outbox) — de fluxo, e nao tocam
  coerencia de enunciado;
- **`OP-488`** — defeito na definicao de `C1`, nao no enunciado de `T-116`.

Nao encontrei na fila oportunidade cujo objeto seja a coerencia interna do enunciado de tarefa.

## Decisão

Encerrada em 2026-08-29 como residuo comprovadamente absorvido, sem reescrita historica.
`T-116` esta terminal; alterar `tarefa.md` divergiria do evento de criacao e alterar
`PROP-T-114` adulteraria a proposta congelada. O bundle de `T-116`, em
`instrucoes.md:123-140`, ja identifica as duas clausulas, demonstra que o admissivel correto e
um sufixo e obriga a execucao a medir ambas as direcoes. `RES-T-116:69-70` e
`:467-487` registra o resultado governante: contiguo e sufixo em `25 de 25` e prefixo proprio
em zero.

A busca nas descendentes confirmou que o erro nao propagou: os manifestos de `T-118` e
`T-120` carregam `contiguo e sufixo 25 de 25`, e `MED-T-119` repete `sufixo 25 de 25`.
Portanto, nao se cria um portao sem padrao repetido e nao se corrigem retroativamente os dois
artefatos historicos; a contradicao permanece visivel onde nasceu e sua interpretacao correta
esta na primeira camada consumida pelas tarefas seguintes.
