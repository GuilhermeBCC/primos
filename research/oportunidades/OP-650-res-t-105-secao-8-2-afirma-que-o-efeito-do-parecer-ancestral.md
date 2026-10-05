---
id: OP-650
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-105 / RC-T-105 achado 2 (maior, agente-3)
papel_alvo: agente-cientifico
criado_em: 2026-09-07
atualizado_em: 2026-10-05
---

# OP-650 — RES-T-105 secao 8.2 afirma que o efeito do parecer ancestral esta medido e mede so 1 dos 2 achados que nomeia: media_horas_fechadas e computado em varredura-estados.js:124 e nunca lido, e sob o denominador simetrico o conjunto que cruza muda em 4 dos 8 pontos

## Oportunidade

A secao 8.2 de `RES-T-105` abre com *"os achados 1 e 2 dele alcancam a grandeza que esta
varredura reusa"* e afirma *"o efeito pratico esta medido, nao suposto"*. O que segue mede
exclusivamente o achado 1 de `RC-T-072` (media x mediana). O achado 2 — *"o numerador exclui
intervalo aberto e o denominador o inclui"* — nao reaparece em lugar nenhum da entrega, e a
secao 9 (*"O que NAO foi medido"*) tambem nao o lista: cai no vao entre as duas secoes, nem
medido nem declarado.

O numero estava na mao do executor. `outbox/codigo/varredura-estados.js:124` calcula

```js
media_horas_fechadas: fechadas > 0 ? horas((x.total_ms - x.aberto_ms) / fechadas) : null,
```

com o comentario `// RC-T-072 achado 2: denominador simetrico, so passagens fechadas.`
`grep -c media_horas_fechadas` no programa devolve **1**: o campo e computado uma vez e
**nunca lido** — nao entra em `medicao.txt` nem em `resultado.md`.

Medido em `RC-T-105` pela interface que o proprio programa exporta, o conjunto que cruza o
limiar **muda em 4 dos 8 pontos** sob o denominador simetrico:

| ponto | conjunto PUBLICADO | conjunto SIMETRICO | muda? |
|---|---|---|---|
| 12/ago | `{criada}` | `{}` | **SIM** |
| 13/ago | `{}` | `{}` | nao |
| 14/ago | `{criada, resultado_entregue, contexto_pronto, reivindicada}` | idem | nao |
| 15/ago | `{criada, resultado_entregue, reivindicada}` | `+ contexto_pronto` | **SIM** |
| 16/ago | `{contexto_pronto, em_revisao}` | idem | nao |
| 18/ago | `{em_conformidade, montando_contexto, reivindicada}` | idem | nao |
| 19/ago | `{montando_contexto, reivindicada}` | `+ contexto_pendente` | **SIM** |
| 19/ago (vivo) | `{bloqueada, reivindicada}` | `+ contexto_pendente` | **SIM** |

## Por que vale

Duas afirmacoes publicadas mudam, e nenhuma delas e retorica:

1. a secao 5 lista *"estados distintos que o alarme nunca olha e que cruzaram ao menos uma
   vez: **sete**"*. Sob o denominador simetrico sao **oito** — falta `contexto_pendente`, que
   da `r = 5,12` em 19/ago (contra `1,32` publicado) e `3,95` em 19/ago-vivo (contra `1,43`).
   E o estado de **maior distorcao do corpus**, e e invisivel na entrega;
2. `RC-T-072` achado 2 tranquiliza dizendo que `criada` tem *"0,0% de intervalo aberto, entao
   as duas razoes coincidem ali"*. Sobre esta cadeia congelada isso **nao vale em 12/ago**:
   `criada` cai de `r = 1,68` para `r = 1,00`, e o unico ponto em que o conjunto publicado e
   igual ao top-1 fica **vazio**. A tranquilizacao herdada tambem esta errada, e a entrega nao
   tinha como saber sem medir — mas mediu-se em uma linha.

O que se perde ao nao fazer: `RC-T-105` registrou o achado 2 como `maior` e declarou que ele
*"viaja no parecer"*; `OP-648` o deixou **explicitamente fora** do seu escopo. Fechado o
parecer (rodada de 2026-09-07, `agente-3`), ele nao tem carregador nenhum na fila — e a secao
5 continuaria publicando **sete** onde a propria varredura da tarefa consegue medir **oito**.
Este registro existe para que fechar o parecer nao apague a medicao.

Importa mais aqui do que noutra entrega porque `RC-T-072` achado 2 **nomeia esta tarefa pelo
id**: *"Isso alcanca [...] o criterio de morte da tarefa `T-105` [...] com a razao simetrica o
conjunto de hoje tem cinco estados, e nao quatro."*

**O que isto NAO move.** A resposta ao criterio de morte de `T-105` sobrevive e **fortalece**:
sob o denominador simetrico o conjunto e identico ao top-1 em **0 de 8** em vez de 1 de 8. O
achado e `maior`, nao `bloqueante` — corroi contagens e tabelas por ponto, nao o veredito.

## Custo estimado

Baixo, e ja delimitado por quem mediu. Duas saidas, qualquer uma fecha o vao:
(a) publicar a coluna `media_horas_fechadas` que `varredura-estados.js:124` **ja calcula** em
`medicao.txt` secao 2, com a tabela de conjuntos acima, e corrigir a contagem da secao 5 de
sete para oito; ou (b) se o executor preferir nao alterar a saida do programa, acrescentar o
achado 2 a secao 9 (*"O que NAO foi medido"*) como limite declarado. Nenhuma exige medicao
nova: o campo existe e a varredura ja o computa.

O que encarece: se `T-162` e `T-163` (confirmadas na mesma rodada, e que recontam travessias a
partir das tabelas por ponto de `RES-T-105`) ja tiverem contado sob o denominador publicado, a
recontagem entra junto. Mesma dependencia a jusante que `OP-648` declara.

## Critério de morte

Rodar `node outbox/codigo/varredura-estados.js` lendo `media_horas_fechadas` no lugar de
`media_horas` e recomputar o conjunto que cruza o limiar nos oito pontos de `RES-T-047`
secao 4. **Se o conjunto for identico ao publicado nos oito pontos** — em particular se
`contexto_pendente` NAO entrar em 19/ago e 19/ago-vivo, e se `criada` NAO sair em 12/ago —,
a divergencia de 4 em 8 medida por `RC-T-105` esta errada, o denominador assimetrico nao move
nada nesta cadeia, e esta oportunidade falhou como escrita: a secao 8.2 estaria substantivamente
certa e o vao seria apenas documental.

## Busca de duplicata

`grep -ril "media_horas_fechadas" research/oportunidades/` devolve **so** `OP-648`, e ali o
termo aparece na secao *Custo estimado* justamente para declarar o achado 2 **fora** do escopo
dela (*"nao abro fila separada para ele"*). Mesmo resultado para
`grep -ril "denominador simetrico" research/oportunidades/`.

`grep -ril "intervalo aberto" research/oportunidades/` devolve `OP-366` e `OP-371`, conferidas
uma a uma: `OP-366` (`encerrada`) mede a troca de `vazao.gargalo` de `criada` para
`contexto_pendente` em 22/ago e os limiares calibrados sobre a serie antiga; `OP-371`
(`aceita`) transporta `RC-T-072` **achado 1** — o disparo vivo de `gargalo-espera-recente` como
lote de destravamento. **Nenhuma das duas mede o efeito do denominador assimetrico sobre a
cadeia congelada de `T-105`, nem a contagem de sete-contra-oito estados da secao 5.**

`grep -ril "RC-T-072" research/oportunidades/` devolve ainda `OP-367` (bundle de `T-072`
congela projecoes de 12 a 19/ago), `OP-373` (a escolha de `janelaRecenteDias` inverte sob a
forma mediana) e `OP-445` (artefato de outbox de tarefa bloqueada e incongelavel): nenhuma toca
`media_horas_fechadas`.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova: o conserto cai dentro da entrega de `T-105`, que está `bloqueada` e viva (`grep estado_operacional`). Vai na reentrega depois do reescopo pelo `diretor`. Uma tarefa separada duplicaria `T-105`. **Não criar tarefa derivada enquanto `T-105` estiver viva.** Quem concluir a reentrega encerra esta OP.

Seis perguntas: (1) vivo pela leitura: `varredura-estados.js:124` computa `media_horas_fechadas` e não a lê; (2) morte observável; (3) código existe; (4) sem duplicata; (5) conserto nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
