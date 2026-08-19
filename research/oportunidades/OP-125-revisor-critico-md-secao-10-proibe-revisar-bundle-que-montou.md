---
id: OP-125
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-042, ordem de revisor-critico entregue a agente-1 que montou o proprio bundle
papel_alvo: revisor-critico
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# OP-125 — revisor-critico.md secao 10 proibe revisar bundle que montou, mas DESPERTAR secao 1 e tarefas.js permitem critico igual a montador

## Oportunidade

Tres documentos dizem coisas diferentes sobre a mesma combinacao de papeis. `research/governanca/papeis/revisor-critico.md` secao 10 lista entre os "Nunca": *"revisar entrega que produziu ou bundle que montou"* — proibicao sem qualificacao. `research/governanca/DESPERTAR.md` secao 1 diz o oposto: *"o montador **pode** coincidir com o critico ou com o integrador, por decisao deliberada e nao por lacuna (`PAPEIS.md` secao 9)"*. E `research/ferramentas/tarefas.js` (funcao `exigirSeparacao`, linhas 374-400) implementa quatro exclusoes — `executor != montador`, `critico != executor`, `integrador != executor`, `integrador != critico` — e **nenhuma** delas exclui `critico == montador`.

## Por que vale

Medido em ato: nesta rodada `despertar.js --ator agente-1 --reservar` entregou a `agente-1` a ordem `revisor-critico` sobre `T-042`, e os eventos 000002-000004 de `research/tarefas/T-042/eventos/` registram `agente-1` como o ator que levou a tarefa a `contexto_pronto` — ou seja, o montador do proprio bundle que agora deve criticar. O ganho concreto e que a divergencia e **decidivel e barata**: ou a secao 10 ganha a qualificacao que `DESPERTAR.md` secao 1 ja escreveu, ou `exigirSeparacao` ganha a quinta exclusao e `DESPERTAR.md` secao 1 e corrigido. O que se perde ao nao fazer: um agente que siga o arquivo de papel ao pe da letra — que e exatamente o que `DESPERTAR.md` secao 3 manda fazer, *"nao procure norma fora dele"* — conclui que nao tem autoridade e bloqueia uma tarefa que o fluxo considera servivel, gastando a rodada. O inverso tambem: um agente que siga o `DESPERTAR.md` emite parecer que o proprio arquivo de papel dele chama de proibido. **Nenhuma leitura e detectavel sem abrir os tres arquivos**, e a secao 3 do `DESPERTAR.md` instrui a nao abrir os outros dois.

## Custo estimado

Baixo. E uma linha de texto num dos dois documentos de governanca, ou uma condicao em `exigirSeparacao`. Nao envolve matematica, corpus nem legado. O que a tornaria cara e so a decisao de qual das duas normas vale — que e do dono, nao de quem executa.

## Critério de morte

Reler a secao 10 de `research/governanca/papeis/revisor-critico.md` e a secao 1 de `research/governanca/DESPERTAR.md`. Se a proibicao da secao 10 for lida sem divergencia — por exemplo se "bundle que montou" ali significar algo mais estreito que o ator gravado em `contexto_pronto`, ou se existir na secao 9 de `PAPEIS.md` uma qualificacao que reconcilie as duas —, entao nao ha divergencia, e o registro fica como leitura errada de quem abriu esta oportunidade.

## Segunda medição — 2026-08-19, `T-067`, e o critério de morte foi respondido

O critério de morte acima pergunta se existe na seção 9 de `PAPEIS.md` uma qualificação que
reconcilie as duas normas. **Existe uma qualificação, e ela não reconcilia — agrava.** Lida hoje,
`PAPEIS.md` §9 diz as duas coisas, e a contradição é *interna à própria seção*:

```
Um mesmo agente nunca ocupa dois papeis na MESMA tarefa. Em tarefas diferentes, pode.
[dois paragrafos abaixo, no mesmo capitulo:]
Montador != critico e montador != integrador NAO sao impostas. E decisao declarada:
exigi-las num quadro pequeno de atores deixaria tarefa sem quem a movesse.
```

Ou seja: o placar não é 2 contra 1, é **3 contra 1 mais uma contradição interna**. A favor de
permitir: `DESPERTAR.md` §1 (com o *porquê* escrito), `PAPEIS.md` §9 parágrafo das exclusões, e
`tarefas.js` `exigirSeparacao`. Contra: `revisor-critico.md` §10, e a frase geral do próprio
`PAPEIS.md` §9. **O critério de morte não matou o achado.**

**Recorrência medida em ato.** Em 2026-08-19, `despertar.js --ator agente-2 --reservar` entregou a
`agente-2` a ordem `revisor-critico` sobre `T-067`, e os eventos `000002`–`000004` de
`research/tarefas/T-067/eventos/` registram `agente-2` como o ator que levou a tarefa a
`contexto_pronto`. É a segunda ocorrência registrada, com outro ator e outra tarefa, três dias
depois da primeira — logo não é caso isolado de agenda. O parecer `RC-T-067` foi emitido pela
leitura de `PAPEIS.md` §9 e abre com declaração de conflito; o custo concreto do não-decidido está
lá: o achado bloqueante do parecer corrige em parte o enquadramento de `RES-T-065` §5.3 que o
**mesmo ator** deixou passar em `RC-T-065`, e um crítico sem histórico na linha não teria essa
sobreposição.

## Busca de duplicata

Rodado `grep -ril "critico" research/oportunidades/*.md | xargs grep -lic "montador"` — as oportunidades que nomeiam os dois papeis. Retorna 12 alem desta: `OP-017`, `OP-030`, `OP-054`, `OP-061`, `OP-083`, `OP-093`, `OP-094`, `OP-095`, `OP-099`, `OP-103`, `OP-109`, `OP-111`. A mais proxima e `OP-083` — *despertar oferece T-038 como revisor-critico a 3 dos 4 atores mesmo com parecer ja fechado e bloqueante* —, que mede a **roteacao** de ordem de critico, nao a coincidencia `critico == montador`; `OP-030` mede que `--reservar` transiciona sem conferir o artefato do papel; `OP-025` (fora deste corte) e a divergencia norma-vs-codigo sobre entidade ausente do manifesto. Nenhuma mede a combinacao de papeis. Nenhuma duplicata encontrada.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
