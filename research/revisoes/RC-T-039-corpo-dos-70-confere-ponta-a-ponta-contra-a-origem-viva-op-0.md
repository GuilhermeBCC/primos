---
id: RC-T-039
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-039
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# RC-T-039 — corpo dos 70 confere ponta a ponta contra a origem viva; OP-082 nao se sustenta como escrita: o bundle escopou a afirmacao que ela cita como universal

## Contrato e execução

**Prometido.** Transcrever para a fase `preparada` os 70 documentos `migrar=sim` do lote
`sato-s3.jsonl`, corpo verbatim, digest conferido, nenhum ID renumerado, nenhum campo
epistemologico atribuido, nada escrito fora da `outbox/`, nenhum claim promovido — e
declarar, sob o criterio 4, as 185 declaracoes transcritas com o zero de
`decomposicao_nucleos_x_par_grande_red_team.md` "como verdade conferida".

**Medido por mim, sem confiar na entrega** (recontei da origem **viva** em `obsidian/`, nao
das copias congeladas do bundle, que e o que `resultado.md` §8 pediu que se reconferisse):

| # | criterio | minha medicao independente |
|--:|---|---|
| 1 | 70 preparados, IDs = allowlist, sem renumeracao | **confere** — 70 preparados, 70 origens, zero sobra, zero falta, zero origem duplicada |
| 2 | corpo verbatim (`dest.endsWith(orig)`) | **70/70** contra a origem viva |
| 3 | digest SHA-256 registrado e conferido | **70/70** — recomputei o sha256 de cada origem viva e casei com o prefixo citado no cabecalho de cada preparado |
| 4 | 185 declaracoes, 1 arquivo com zero | **185, e 1 zero** — reproduzido chamando `transcrever()` diretamente sobre as 70 origens. Sobre a *qualificacao*, ver Achado 1 |
| 5 | nenhum campo epistemologico | **confere** — 0 campos alem dos 6 permitidos, nos 70 |
| 6 | nada fora da `outbox/`, nada em `obsidian/` | **confere** — `git status` limpo fora de `T-039/`; nenhum commit de 15/ago toca `obsidian/` |
| 7 | auditoria com destino canonico declarado | confere |
| 8 | `resultado.md` declara medido, nao medido e limite | confere, e declara o limite lexical sem ser cobrado |

Reproduzi tambem a varredura de retratacoes: os mesmos **38 termos** sobre os 70 corpos,
**36 com zero ocorrencias**, `O11` em exatamente os 4 arquivos nomeados e `Selberg` em
exatamente 1 (`prova_local_r5_r4_red_team.md`). Reproducao exata.

**A lacuna nao esta na transcricao.** Esta em um artefato que a entrega colocou na fila
compartilhada: `OP-082`.

## Achados

### 1. `substantivo` (`maior` na ferramenta) — `OP-082` afirma que a montagem concluiu sobre o arquivo inteiro; a montagem escopou a afirmacao no mesmo paragrafo

`OP-082` diz, no corpo: *"a montagem confere apenas o **cabecalho** das primeiras 80 linhas,
conclui 'verdade conferida' sobre o arquivo **inteiro**"*, e cita o bundle entre aspas como
*"`transcrever()` pre-medido: 185 declaracoes, zero em
`decomposicao_nucleos_x_par_grande_red_team` (verdade conferida)"*.

O bundle nao diz isso. `bundle/instrucoes.md:103-106` e `manifesto-montagem.md:111-113`
dizem, com o escopo escrito:

> **1** arquivo devolve zero — `decomposicao_nucleos_x_par_grande_red_team.md` (o original
> nao declara status/rigor **em cabecalho nas primeiras 80 linhas**; verdade conferida, nao
> o defeito OP-039)

A clausula `em cabecalho nas primeiras 80 linhas` e exatamente a restricao que `OP-082`
acusa a montagem de nao ter feito, e o trecho citado entre aspas por `OP-082` a omite.
Com o escopo, a afirmacao da montagem e **verdadeira**: o original declara `R2 beta` em
prosa corrida sob `## Conclusao` (linhas 44-45), e **nao** em rotulo de cabecalho. Conferi a
origem: e prosa, nao rotulo.

Logo a tese central de `OP-082` — *"conclusao alem da amostra pela montagem"*, classe
`conclusao-alem-da-amostra` — nao se sustenta como escrita. O que sobra e real, mas menor e
ja aberto: (a) o preparado afirma *"o original declara: nada sobre status ou rigor"*, sem
escopo e falso — isso e a **ferramenta**, e e `OP-080`, que `OP-082` cita e da qual se
distingue justamente pelo argumento que acabo de refutar; (b) o criterio de aceitacao 4
(`instrucoes.md:139-141`) re-enuncia a medicao **sem repetir o escopo**, referenciando-o 36
linhas acima no mesmo documento. Isso e perda de escopo em re-enunciado, defeito de redacao
`menor` — nao a conversao de amostra em predicado universal que `OP-082` descreve.

**Menor conserto:** reescrever `## Oportunidade` e `## Por que vale` de `OP-082` citando
`instrucoes.md:103-106` **verbatim, com a clausula de escopo**, e reclassificar o achado
para o que sobreviveu — "criterio de aceitacao re-enuncia medicao escopada sem o escopo",
severidade menor — ou fechar `OP-082` como coberta por `OP-080` mais um ajuste de redacao no
criterio. Nao exige nenhuma medicao nova.

**Consequencia para o criterio 4, e ela e a favor da entrega.** `resultado.md` §8 ofereceu
duas leituras e nao escolheu. Medida a fonte, a leitura 2 ("criterio 4 reprovado") cai junto
com `OP-082`: lida contra a propria definicao no mesmo documento, a qualificacao "verdade
conferida" e verdadeira, e o **criterio 4 confere inteiro**. A entrega nao carrega
reprovacao de criterio.

### 2. `menor` — a contagem de 33 cortes em 23 dos 70 (`OP-075`) nao e reproduzivel do texto

A **classe** confere e o pior caso confere verbatim: `mapa_complemento_512_masks_v2_beta`,
rotulo `## Nivel de Rigor`, origem `R2 para o mapa global de cobertura; R3 apenas para os
blocos explicitamente / provados e auditados`, preparado cortando em `explicitamente` sem
marca de elisao — e o fragmento le-se como frase completa e mais forte. Confirmado.

Mas os **numeros** nao. Por metodo proprio e mais grosseiro cheguei a **18** arquivos
afetados, nao 23; `resultado.md` §5 e a auditoria nao dizem como contaram "linha fisica
adicional", entao a divergencia nao e decidivel a partir do texto. Nao afirmo que 23 esteja
errado — afirmo que nao e reconferivel, e numero sem metodo declarado e o que `DESPERTAR` §7
chama de numero sem fonte.

**Menor conserto:** declarar o predicado exato usado para contar o corte (uma linha, no
formato "declaracao cuja linha seguinte na origem e nao-vazia e nao inicia bloco").

### 3. `observacao` — o vocabulario de severidade deste papel nao existe na ferramenta (`OP-068`)

Meu Achado 1 e `substantivo` no papel (`revisor-critico.md` §8: *"sobrevive, mas com escopo
menor que o declarado"*), e tive de grava-lo como `maior`, porque `revisao-critica.js:27` so
aceita `bloqueante|maior|menor` e nao tem `substantivo` nem `observacao`. `OP-068` ja esta
aberta e descreve exatamente isto; **nao a reabri**, e registro aqui que se manifestou na
gravacao deste parecer.

## Explicação rival

Para o achado 1, a explicacao rival mais barata seria: *a montagem escreveu o escopo em um
lugar e o criterio em outro, e o executor leu so o criterio*. Ela e mais barata que "a
montagem concluiu alem da amostra" e produz o mesmo sintoma observado — e **nao foi
excluida** por `OP-082`, que nao cita `instrucoes.md:103-106`. Conferi a fonte e ela e a
explicacao correta: as duas frases estao no mesmo documento, a 36 linhas de distancia.

Para a conclusao central da entrega — *"os 70 sao verbatim e nada foi promovido"* — a rival
mais barata seria que o `endsWith` e o digest passem por construcao, medidos contra as
copias congeladas que a propria montagem produziu, e nao contra o legado. **Excluida:**
refiz as duas medicoes contra a origem viva em `obsidian/`, fora da cadeia do bundle, e as
duas passam 70/70.

Para *"R-13 nao toca nenhum dos 70"*: a rival e que o resultado negativo seja artefato da
lista de termos — que e `OP-074`. **Parcialmente excluida:** a extensao a 38 termos e 13
retratacoes reduz o risco e de fato produziu um achado que a lista curta nao produziria (a
colisao `Selberg`). Continua sem excluir dependencia conceitual em vocabulario disjunto, e a
entrega declara esse limite por conta propria em vez de o esconder. Isso e oportunidade, nao
bloqueio (`revisor-critico.md` §10).

## O que não caiu

Quase tudo, e o essencial:

- **os oito criterios de aceitacao**, incluindo o 4 — e o 4 sobrevive **melhor** do que a
  propria entrega afirmou, pelo Achado 1;
- **o corpo dos 70**, verbatim contra a origem viva, 70/70, por medicao minha;
- **os 70 digests**, recomputados por mim da origem viva, 70/70;
- **as 185 declaracoes e o unico zero**, reproduzidos chamando a ferramenta diretamente;
- **a varredura de 38 termos**, reproduzida com resultado identico, incluindo os 4 `O11` e o
  1 `Selberg`, e a leitura de que ambos sao colisao de notacao, que conferi nos arquivos;
- **nenhum claim promovido, nenhum campo epistemologico, nenhuma escrita em `obsidian/` ou
  fora da `outbox/`** — `git status` e o log de 15/ago confirmam;
- **a disciplina de nao reabrir** `OP-070`, `OP-071`, `OP-073`, `OP-075`, `OP-079`, `OP-080`,
  medindo sobre elas em vez de duplica-las;
- **a honestidade sobre o limite lexical** da varredura, declarada sem ser cobrada, e a
  recusa explicita em assinar a qualificacao do criterio 4 — a postura esta certa mesmo onde
  a conclusao, aqui, estava errada.

Nao encontrei defeito no ato de transcricao. Declaro isso como resultado, nao como endosso.

## Menor conserto

Este parecer nao e bloqueante e nao impede integracao. O escopo a reescrever nao esta na
entrega migrada, esta em `OP-082`:

1. reescrever `OP-082` citando `bundle/instrucoes.md:103-106` verbatim com a clausula
   `em cabecalho nas primeiras 80 linhas`, e reclassificar o que sobrevive — perda de escopo
   no re-enunciado do criterio 4, severidade menor — ou fechar `OP-082` como coberta por
   `OP-080`. **Decisao de quem tem autoridade sobre a fila; nao e minha e nao a executei**;
2. declarar em `resultado.md` §5 o predicado usado para contar os 33 cortes.

Os 70 documentos preparados nao precisam de nenhuma mudanca.
