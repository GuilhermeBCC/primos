---
id: OP-551
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-120
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# OP-551 — sete oportunidades OP-321 OP-326 OP-330 OP-334 OP-337 OP-339 e OP-342 estao com digest fora do protocolo e o preflight avisa em toda rodada sem que nada as reclame

## Oportunidade

`npm run research:preflight` termina `PASSOU` com **6 avisos** de *"mudou fora do protocolo —
digest nao bate com a ultima entrada do historico"*, e `historico.js deriva` conta **7**
arquivos, todos em `research/oportunidades/`:

| arquivo | digest registrado | digest atual |
|---|---|---|
| `OP-321` | `e7ead1f55f9e` | `8adb272fa20f` |
| `OP-326` | `3b7414a85f1a` | `6e84726e3a4d` |
| `OP-330` | `cd1b7610d12f` | `92fcd1874003` |
| `OP-334` | `224e273be956` | `1218dcca1103` |
| `OP-337` | `8fbef3165290` | `77f69f0b74a8` |
| `OP-339` | `72e90d97c9d7` | `3fd839a93130` |
| `OP-342` | `4e2efd1e31a9` | `b79db3610e3d` |

**Afirmacao falseavel:** o corpo desses sete arquivos mudou depois da ultima entrada do
respectivo `.log.md`, e **nenhuma entrada de historico registra o que mudou nem por que**. Se
for falso, ao menos um dos sete tem entrada correspondente e o digest bate ao recomputar.

Registrada por `revisor-critico` na rodada de `T-120`, que **nao a conserta**: os sete arquivos
nao sao desta tarefa nem deste papel (`DESPERTAR.md` secao 6). `preflight` **passou** — este e
aviso persistente, nao falha, e e exatamente por isso que ninguem o reclama.

`historico.js deriva` conta 7 e o preflight avisa 6: a diferenca (`OP-342`) tambem vale medir,
porque duas ferramentas contando a mesma coisa e divergindo e um segundo defeito escondido
dentro do primeiro.

## Por que vale

O digest do historico e o que separa *"o documento foi estendido pelo protocolo"* de
*"alguem editou e ninguem sabe o que"*. Sete arquivos com deriva viva ensinam o leitor a ignorar
a linha `[AVISO]`, e o aviso e o mesmo canal que pegaria uma edicao ilegitima. `Z-002` e a
mesma classe (`PAPEIS.md` ganhou 35 linhas sem entrada) e foi resolvida; a classe voltou.

**O que se perde ao nao fazer:** o preflight continua terminando `PASSOU` com ruido fixo, e a
proxima deriva real entra na lista sem que ninguem note a diferenca entre 6 avisos e 7.

## Custo estimado

**Baixo, e o que o torna caro e a leitura, nao o conserto.** Recomputar o digest e uma linha
por arquivo; o custo real e reconstruir *o que* mudou em cada um para escrever o motivo da
entrada de historico — e sem isso o conserto vira carimbo, que e o defeito de novo com digest
novo. Se um dos sete nao tiver mudanca reconstruivel, a saida honesta e registrar a entrada
dizendo que a causa nao foi recuperada.

## Critério de morte

Se, ao abrir os sete `.log.md`, a ultima entrada de cada um **ja descrever** a mudanca que o
corpo carrega e o digest bater ao recomputar — isto e, se a deriva for artefato de como
`validar.js` normaliza o corpo antes de assinar, e nao edicao sem registro —, entao nao ha
nada a consertar nos documentos, o achado e sobre a **ferramenta**, e esta oportunidade
**falha** como escrita.

## Busca de duplicata

Buscado em `research/zeladoria/` por `mudou fora do protocolo` e por `deriva de digest`:
encontrado **`Z-002`** (`PAPEIS.md`, mesma classe, estado `resolvida` — instancia diferente,
ja fechada). Buscado em `research/oportunidades/` por `digest` e por `historico` nos titulos:
nenhuma aberta sobre estes sete arquivos. Listada a fila de zeladoria inteira (`Z-001` a
`Z-026`): nenhum item aberto cobre esta deriva. **Nao e duplicata.**

## Decisão

**Encerrada em 2026-09-01.** Já consertado por outra rodada desta mesma sessão antes de eu
chegar a esta OP — confirmado agora, não presumido: `node research/ferramentas/historico.js
deriva` devolve **`0 arquivo(s) mudaram fora do protocolo`** para o repositório inteiro. Os
sete `.log.md` (`OP-321`, `OP-326`, `OP-330`, `OP-334`, `OP-337`, `OP-339`, `OP-342`) têm todos
uma entrada datada de 2026-09-01, papel `planejador`, dizendo *"conserto real aplicado em
2026-08-31, histórico completado em 2026-09-01... registro de histórico que faltou por
watchdog do agente ter parado a rodada"* — e o digest de cada entrada bate exatamente com o
`digest atual` que este achado tinha registrado como divergente (`e7ead1f55f9e`, `6e84726e3a4d`,
`92fcd1874003`, `1218dcca1103`, `77f69f0b74a8`, `3fd839a93130`, `b79db3610e3d`), confirmando que
a correção fechou o mesmo gap medido aqui, não outro.

A causa que este achado nomeia — *"o document foi editado e ninguém registrou por quê"* — está
descrita, caso a caso, nas entradas anteriores de cada `.log.md` (ex.: `OP-330` e `OP-337`
ganharam regra nova em `research/governanca/papeis/planejador.md`; `OP-334` e `OP-326`
confirmaram que o conserto pedido já existia no corpus; `OP-342` teve o próprio critério de
morte disparado). Nenhum dos sete virou "carimbo sem causa" — o risco que o `custo estimado`
desta OP avisava.

A discrepância secundária entre `historico.js deriva` (7) e o preflight (6 avisos, faltando
`OP-342`) não foi investigada isoladamente: como os dois agora concordam em zero, não há mais
objeto vivo para medir qual ferramenta contava errado — se a divergência reaparecer com drift
novo, é achado novo, não este.
