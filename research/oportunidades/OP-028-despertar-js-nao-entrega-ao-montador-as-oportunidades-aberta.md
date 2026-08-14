---
id: OP-028
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-033, montagem de contexto por opus-rodada-4
criado_em: 2026-08-13
atualizado_em: 2026-08-13
---

# OP-028 — despertar.js nao entrega ao montador as oportunidades abertas que descrevem defeito da propria montagem

## Oportunidade

Uma oportunidade registrada sobre o **processo** (e nao sobre a entidade cientifica de uma
tarefa) nao tem rota ate o papel que poderia aplica-la: `despertar.js` monta a `ordem` com
`tarefa`, `titulo`, `papel`, `arquivo_do_papel`, `pasta`, `estado_atual`, `proximo_estado` e
`porque`, e **nenhum campo cita oportunidade**; `tarefa.md` carrega apenas a oportunidade de
**origem** que o planejador injetou na criacao. Falseavel: se `OP-027` — aberta em 2026-08-13,
sobre o bundle de `T-032` ter omitido os pareceres e as entregas que ja localizavam os
artefatos — tivesse rota ate o montador, `OP-028` nao existiria, porque quem montou `T-033`
teria recebido `OP-027` do fluxo em vez de receber do dono no prompt.

## Por que vale

O defeito e mensuravel nesta mesma rodada, e nos dois sentidos.

**O que o fluxo entregou sozinho:** o plano automatico de `montar-contexto.js` para `T-033`
saiu com **32 arquivos** — nucleo legado, normas, schemas e papeis — e **zero** documento que
ja tivesse medido o terreno da tarefa. `research/entregas/T-014-retratacoes.md`, que
classificou as 13 retratacoes dois dias antes e nomeou este mesmo residuo, **nao entrou**.

**O que so entrou porque o dono passou `OP-027` na mao:** quinze arquivos, entre eles a
proposta `P-018`, que **recupera as fontes de `R-05` e `R-06`** e mede que a acusacao de
fabricacao contra `R-06` nao se sustenta. Sem ela, a metade `(g)` do criterio de morte de
`T-033` — *"se a origem legada de R-01, R-02, R-05 e R-06 nao permitir reconstruir o que cada
uma retratou, elas ficam declaradas residuo irrecuperavel"* — seria julgada contra
`RETRACTIONS.md` sozinho, e o executor declararia irrecuperavel um par cuja reconstrucao ja
estava escrita e registrada como pendente em `pendencias.md`. **E exatamente o desfecho de
`T-032`**, repetido numa tarefa diferente: entrega reprovada na revisao critica por concluir
inexistencia a partir de um bundle incompleto.

Enquanto durar, o conserto de `OP-027` — se aceito — corrige a **regra de selecao** do bundle,
mas nao corrige isto: a proxima oportunidade sobre montagem tambem nao chegara ao proximo
montador, e a correcao dependera de o dono lembrar de anexa-la ao prompt. Um fluxo que so
funciona quando o humano transporta o achado a mao nao esta fechando o ciclo que
`melhoria-continua.md` descreve.

**Terceira instancia, medida em 2026-08-14 (parecer de merito de T-022, `agente-1`).**
`OP-039` foi reservada as **13:57:48Z** e `OP-042` as **15:10:15Z**; o bundle de `T-022` foi
montado as **15:34Z**. As duas descrevem o defeito da ferramenta que a propria `tarefa.md` de
T-022 manda usar (`preparar-linhagem.js`), e a segunda registra que o integrador **reteve** a
integracao da linhagem CES por causa dele. Nenhuma das duas aparece em `bundle/contexto.md`
nem em `manifesto-montagem.md` (0 ocorrencias de `OP-039` e `OP-042` em ambos), e o executor
de T-022 reproduziu o mesmo defeito em 4 de 8 documentos sem nunca ter sido informado de que
ele existia. Diferenca em relacao a `OP-027`: ali faltou ao montador um documento de
**medicao**; aqui faltou o registro de um **defeito conhecido da ferramenta obrigatoria**.

## Custo estimado

Baixo em execucao, e a escolha e de escopo, nao de implementacao. A fila ja e legivel
(`oportunidades.js fila`, `research/projecoes/fila-oportunidades.md`) e a `ordem` ja e um
objeto montado — acrescentar um campo com as oportunidades abertas cujo alvo e o papel da
ordem e trabalho de horas.

O que precisa de decisao e **como uma oportunidade declara a que papel se dirige**. Hoje
`OP-027` nao tem campo de alvo: e prosa. As saidas plausiveis sao (a) um campo novo no
schema de oportunidade (`papel_alvo`), preenchido por quem registra, ou (b) casar por
mencao literal ao nome do papel ou da ferramenta no corpo — barato e ruidoso. A rota (a)
custa uma migracao do schema e das 27 oportunidades existentes; a (b) nao custa nada e
entrega falso-positivo. Nao ha terceira rota obvia, e a escolha e de quem tem autoridade
sobre o schema.

## Critério de morte

Varredura sobre as oportunidades abertas hoje. Se **nenhuma** delas descrever defeito de um
papel do fluxo que outro papel possa aplicar sem intervencao do dono — isto e, se todas forem
sobre entidade cientifica ou sobre norma que so o dono edita —, entao nao ha o que rotear, o
defeito e isolado do par `OP-027`/`T-033` e fecha-se com a correcao pontual: anexar `OP-027`
ao papel `montador-contexto`. Se ao menos duas descreverem, a rota precisa existir.

Segunda medicao, independente: se a regra candidata de `OP-027` for aceita e implementada, e
a montagem seguinte de tarefa sobre entidade ja disputada sair completa **sem** que nenhuma
oportunidade tenha sido roteada, entao a selecao automatica basta e o roteamento e supurfluo.

## Busca de duplicata

Buscado em `research/oportunidades/` por `montador`, `montagem`, `bundle`, `despertar`,
`ordem` e `oportunidade`, e lidos os titulos das 27 existentes. Os tres vizinhos:

- **`OP-025`** (encerrada) — o montador tratava entidade ausente de `propriedade.md` como
  irresoluvel. E sobre **resolucao de propriedade**, dentro da ferramenta;
- **`OP-027`** (aberta) — o bundle de `T-032` omitiu os documentos de disputa da entidade em
  escopo. E sobre a **regra de selecao** de arquivos. Esta OP e sobre o **transporte do
  achado ate quem monta**, e a distincao e verificavel: `OP-027` estava registrada e aberta
  quando `T-033` foi montada, e o fluxo nao a mencionou em nenhuma saida;
- **`OP-016`** — `T-001` nao cabe em bundle unico. E teto de bytes, nao selecao nem
  roteamento.

Nenhuma trata de como uma oportunidade **chega** ao papel que pode aplica-la. Sem duplicata.

## Decisão

**Consertada em 2026-08-14, com uma rota que esta oportunidade não tinha considerado.**

O texto enxergava duas saídas e descartava a primeira pelo custo: **(a)** campo
`papel_alvo` no schema, migrando as 27 existentes, ou **(b)** casar por menção literal,
*"barato e ruidoso"*. A terceira é **(a) com o campo opcional**: quem registra declara
quando sabe, ausência significa *"não roteada por declaração"*, e **nenhuma das 27**
precisou mudar. Retroativo obrigatório já mordeu este repositório uma vez, no `objeto` da
`OP-019`, e o custo que assustava era o da obrigatoriedade, não o do campo.

`ordem.oportunidades` traz `id`, `arquivo`, `titulo` e `porque`. Dois sinais:

1. **`papel_alvo` declarado** bate com o papel da ordem;
2. a oportunidade **cita uma ferramenta (`*.js`) ou caminho** que a `tarefa.md` ou o
   documento do papel também citam.

**Medido nas duas instâncias que esta oportunidade registrou:**

| instância | sinal | alcança? |
|---|---|---|
| `OP-039`/`OP-042` → montador de `T-022` | 2 — a `tarefa.md` manda usar `preparar-linhagem.js`, e as duas descrevem defeitos dele | **sim** |
| `OP-027` → montador de `T-033` | 2 sozinho | **não** |
| `OP-027` → montador, com `papel_alvo` | 1 | **sim** |

**O sinal 2 não pega `OP-027`, e isso está medido e não escondido:** a `tarefa.md` de
`T-033` nomeia um único caminho (`OP-020`), e `OP-027` não o nomeia. Não há o que
intersectar. Por isso `OP-027` recebeu `papel_alvo: montador-contexto` — uma edição, não
vinte e sete. Conferido na fila viva: a ordem de `T-036` (papel `montador-contexto`) sai
com 4 oportunidades, entre elas `OP-027` por declaração, e nenhuma delas é falso-positivo
para quem monta uma tarefa de migração.

**A rota não adivinha o que ninguém escreveu.** Achado sobre processo que não declare
`papel_alvo` nem nomeie artefato em comum continua sem chegar — limite conhecido,
documentado em `DESPERTAR.md`, e não defeito silencioso.

**Critério de morte, medido antes de consertar.** A varredura pedia: *"se ao menos duas
oportunidades abertas descreverem defeito de um papel do fluxo que outro papel possa
aplicar"*. Descrevem — `OP-016`, `OP-027`, `OP-050` alcançam o montador hoje. A rota
precisava existir.
