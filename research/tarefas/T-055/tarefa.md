---
id: T-055
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-055
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 6
criterio_de_morte: A tarefa derivada **falha** se:  1. a varredura textual dos 79 claims achar **zero** entradas com rótulo de suporte sem    consumidor nomeado além de `C-081` e `C-093` — dois casos não sustentam prática nova, e a    correção pontual das duas linhas basta; 2. a regra, aplicada retroativamente a um claim **sadio** conhecido (ex.: `C-109`, teorema    R4), o reprovar — sinal de que o critério mede outra coisa; 3. não existir formulação de (b) que separe *falsificador executado* de *falsificador    imaginável*: se qualquer redução puder alegar "o falsificador é não achar contraexemplo", a    exigência é vazia.
criado_em: 2026-08-16T19:32:14.045Z
atualizado_em: 2026-08-18T21:59:59.106Z
---

# T-055 — REGISTRY aceita rotulo 'consistente com X' sem nomear qual teorema consumiria o dado, e reducao a lema unico sem registr

## Objetivo

Duas lacunas de **forma de registro**, não de conteúdo, que o `REGISTRY` hoje não fecha:  1. **Rótulo sem consumidor.** Uma linha pode dizer *"consistente com `X`"* sem nomear qual    teorema ou passo usaria o dado empírico. Um dado que nada consome é decoração com    aparência de evidência. 2. **Redução a lema único sem falsificador.** Anotar *"falta só um passo"* quantifica a    **forma** da ign

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-121-registry-aceita-rotulo-consistente-com-x-sem-nomear-qual-teo.md (OP-121). Por que vale: **A assinatura (1) já produziu dano medido, duas vezes.** Custo estimado pela oportunidade: Baixo para a regra, médio para a dívida acumulada. NAO promover claim, nao classificar e nao escrever em obsidian/: a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: A tarefa derivada **falha** se:  1. a varredura textual dos 79 claims achar **zero** entradas com rótulo de suporte sem    consumidor nomeado além de `C-081` e `C-093` — dois casos não sustentam prática nova, e a    correção pontual das duas linhas basta; 2. a regra, aplicada retroativamente a um claim **sadio** conhecido (ex.: `C-109`, teorema    R4), o reprovar — sinal de que o critério mede outra coisa; 3. não existir formulação de (b) que separe *falsificador executado* de *falsificador    imaginável*: se qualquer redução puder alegar "o falsificador é não achar contraexemplo", a    exigência é vazia. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

## Contrato do planejador

**Proveniencia desta tarefa.** Nao entrou pela ordem automatica da fila. Em 2026-08-16 a
fila tinha 11 vivas para teto 12 e 1 vaga, e a candidata da vez era `OP-100`. Esta tarefa foi
criada por **ordem direta do dono**, que e a excecao escrita em
`research/governanca/papeis/planejador.md` secao 4: *"Tarefa criada pelo dono entra na frente
de tudo, sem passar pelas cinco perguntas. Ele e fonte, nao candidato."* Junto com a irma, a
fila passou a **13 vivas para teto 12** — excedente declarado, nao acidente.

**NAO faca, nesta tarefa:**

- **nao altere norma.** `AGENTS.md` secao 2.5 reserva mudanca de regra ao dono, e a secao 3 do
  papel do planejador proibe criar tarefa que promove. Esta tarefa **redige uma proposta** de
  pratica para o dono decidir; ela nao edita `AGENTS.md`, `research/governanca/` nem o
  contrato de entrada do `REGISTRY`;
- **nao exija consumidor para todo numero.** O escopo e **rotulo de suporte a enunciado**
  (*"consistente com"*, *"compativel com"*, *"sugere"*, *"falta apenas"*). Exigir de toda
  medicao exploratoria trava registro legitimo, e isso esta escrito na propria `OP-121` como
  risco;
- **nao corrija as instancias.** `C-081` e `C-093` ja tem OP e tarefa proprias
  (`OP-105`/`OP-106`, `OP-119`/`T-054`). Aqui elas entram so como **passivo medido**, para
  dimensionar a pratica.

**Ordem do trabalho:**

1. **varredura textual** dos 79 claims do `REGISTRY` atras de rotulo de suporte sem consumidor
   nomeado. Esta e a medicao que decide tudo: se o passivo for so `C-081` e `C-093`, a tarefa
   morre pelo criterio 1 e o conserto e pontual, nao normativo;
2. **teste retroativo** contra um claim sadio conhecido (`C-109`, teorema R4). Se a regra o
   reprovar, ela mede outra coisa — criterio de morte 2;
3. so se 1 e 2 passarem, **redigir a proposta** das duas praticas, com o texto exato e o
   ponto do fluxo onde cada uma seria exercida.

**Criterio de aceitacao adicional:** a entrega traz o **numero** de claims do passivo e a
lista deles. Proposta de pratica sem o passivo medido e opiniao com cronograma — o que a
pergunta 1 do papel do planejador existe para recusar.
