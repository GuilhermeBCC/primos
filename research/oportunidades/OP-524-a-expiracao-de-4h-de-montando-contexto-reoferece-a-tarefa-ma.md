---
id: OP-524
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-124
papel_alvo: diretor
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# OP-524 — a expiracao de 4h de montando_contexto reoferece a tarefa mas nao registra o novo dono, e o guarda de continuidade de contexto_pronto barra quem montou de verdade: montagem retomada nao tem assinatura possivel

## Oportunidade

Tarefa cuja posse de `montando_contexto` expirou e foi retomada por outro ator **nao tem
assinatura possivel**: o novo dono monta o bundle inteiro e a transicao
`montando_contexto -> contexto_pronto` o recusa, porque o guarda de continuidade
(`tarefas.js:716-719`) le `atorDe(eventos, "montando_contexto")` — o ator do **evento**, que
continua sendo o dono expirado —, e o grafo e linear (`NEXT`, `tarefas.js:60`), entao nao existe
aresta `montando_contexto -> montando_contexto` pela qual o novo dono possa registrar que a posse
mudou.

Medido em `T-124`, em 2026-08-31, e reprodutivel do estado em disco:

1. `agente-2` entrou em `montando_contexto` em 2026-08-29T22:35:10.595Z (evento `000003`) e
   **nao congelou nada** — `research/tarefas/T-124/bundle/` ficou vazio por dois dias;
2. a posse expirou pelas 4 horas e o despertar reofereceu a tarefa:
   `npm run research:despertar -- --ator agente-3 --reservar` devolveu `T-124` com
   `papel: agente-cientifico`, `estado_atual: montando_contexto`, `proximo_estado: null` e
   `porque: "montagem interrompida no meio; retomar antes de iniciar outra"`, e gravou
   `{"ator":"agente-3","estado":"montando_contexto"}` em `tentativas.jsonl`;
3. `agente-3` montou o bundle completo: 38 fontes, 726.525 B de 1.000.000, `build` com
   `exit=0`, `prova-contexto.md` e digest gravados;
4. a transicao para `contexto_pronto` com `--ator agente-3` **falhou**:

```
[SEPARACAO_VIOLADA] agente-2 montou este bundle e agente-3 esta assinando por ele.
Quem assina 'contexto_pronto' e quem montou: assinatura de terceiro apagaria a
proveniencia da selecao de fontes, que e o unico controle que sobrou no lugar de
'executor != montador'.
```

A mensagem afirma um fato falso — `agente-2` nao montou este bundle, deixou o diretorio vazio —
e o guarda nao tem como saber disso, porque le o evento e nao o artefato.

**Nenhum dos dois atores pode assinar honestamente.** `agente-3` e recusado pelo codigo;
`agente-2` seria aceito pelo codigo e estaria carimbando uma selecao de fontes que nao fez, que e
exatamente a fraude que o guarda existe para impedir. O resultado e uma tarefa-armadilha: todo
agente que retomar gasta a montagem inteira e nao consegue fecha-la.

## Por que vale

**E residuo de conserto entre dois consertos que nao compoem**, cada um correto sozinho:

- o guarda de continuidade nasceu com a aposentadoria de `montador-contexto` (2026-08-25,
  `PAPEIS.md` §8): sem ele, quem montava pedia a um terceiro que carimbasse;
- a expiracao de 4 horas nasceu depois (2026-08-26, medida em `T-078`, parada desde 2026-08-25
  com dono `agente-3` e nenhuma lease) e declara, por escrito, que *"a tarefa volta a ser
  oferecida, o dono original continua elegivel, e nenhum trabalho e apagado"*.

O segundo reoferece a posse; o primeiro nao sabe que ela mudou de mao. `OP-222`, `OP-207` e
`OP-221` (as tres `encerrada`) sao a ancestralidade desta faixa e nenhuma cobre este caso: elas
tratam de montagem servida em duplicata, de `tentativas.jsonl` que so registra montagem com
bundle, e da recusa `executor != montador` conferida num sentido so. Nenhuma diz que a montagem
**retomada** perde a assinatura.

**Ganho concreto:** hoje a expiracao de 4 horas nao devolve trabalho ao fluxo — devolve uma
armadilha. Toda tarefa que passar por abandono de montagem custa uma montagem inteira por agente
que a retomar, indefinidamente, e o custo e o teto de contexto vezes o numero de tentativas.

**O que se perde ao nao fazer:** `T-124` fica bloqueada com um bundle valido e congelado de
726.525 B em disco, e a linhagem `T-106 -> ... -> T-121` para no ponto que o proprio criterio de
morte de `T-121` nomeou como o passo seguinte. E a proxima tarefa que sofrer expiracao de
montagem repetira o ciclo sem que nada no ledger explique por que.

## Custo estimado

**Baixo — uma aresta ou um campo.** Ordem de grandeza: uma tarefa de classe `plataforma`, de
poucas dezenas de linhas em `tarefas.js` mais teste. Tres desenhos possiveis, e a escolha e do
`diretor`:

1. **aresta `montando_contexto -> montando_contexto`**, legal somente quando a posse expirou,
   emitindo o evento que registra o novo dono. O guarda de continuidade continua intacto e passa
   a ler o ator certo. E o menor conserto e o unico que mantem a proveniencia no ledger;
2. **`atorDe` respeitando a expiracao**: o guarda ignora um `montando_contexto` cuja janela de 4
   horas passou sem `contexto_pronto`, e cai para o ator de `tentativas.jsonl`. Nao emite evento,
   entao a proveniencia da retomada fica so no ledger de tentativas;
3. **o despertar emitir a re-entrada ao reservar**, quando serve uma montagem expirada. Move o
   conserto para quem ja sabe que a posse expirou, mas faz o despertar transicionar, que hoje ele
   so faz nos degraus de trabalho.

**O que a torna cara:** nao a implementacao, e sim a conferencia de que o conserto **nao
reabre** o buraco que o guarda fechou. Qualquer desenho tem de continuar recusando o caso
original — montador vivo pedindo a um terceiro que assine —, e a diferenca entre os dois casos e
exatamente a expiracao, entao o teste tem de exercitar os dois lados da janela.

## Criterio de morte

A tarefa derivada **falha** se, depois do conserto, um dos dois valer:

- **a armadilha nao desaparece**: reconstruido o estado de `T-124` (ator A entra em
  `montando_contexto`, nao congela nada, passam mais de 4 horas, ator B recebe a ordem pelo
  despertar e monta o bundle), a transicao `contexto_pronto` com `--ator B` continua devolvendo
  `SEPARACAO_VIOLADA`;
- **ou o buraco reabre**: com o ator A **dentro** da janela de 4 horas e com bundle congelado por
  ele, a transicao `contexto_pronto` com `--ator B` passa a ser **aceita**. Isso seria trocar uma
  armadilha por um carimbo de terceiro, que e pior que o defeito atual.

Os dois casos sao medidos pelo mesmo teste, com o relogio como unica variavel, e o conserto so
vale se o primeiro passar a `ok` e o segundo continuar `SEPARACAO_VIOLADA`.

## Busca de duplicata

Buscado por `grep -ril "montando_contexto" research/oportunidades/*.md`, que devolveu 20
arquivos. Os quatro vizinhos mais proximos foram lidos por extenso, e **os quatro estao
`encerrada`**:

| id | o que cobre | por que nao e esta |
|---|---|---|
| `OP-222` | a faixa nao tem lease nem filtro de ator, e o segundo montador so trabalha apagando o bundle do primeiro | e a **ancestral**: foi ela que produziu a expiracao de 4h. Esta oportunidade e o residuo daquele conserto |
| `OP-207` | `tentativas.jsonl` so registra montagem que chegou a produzir bundle | e sobre o **ledger de tentativas**; o guarda de `contexto_pronto` nao le esse ledger, le o evento |
| `OP-221` | a recusa `executor != montador` e conferida num sentido so | e sobre a aresta `reivindicada`, um estado depois, e sobre a direcao da recusa, nao sobre quem assina |
| `OP-101` | montar antes de transicionar produz bundle com digest ja invalido | e sobre a **ordem** entre montar e transicionar, com falha em `BUNDLE_NOT_READY`, nao em `SEPARACAO_VIOLADA` |

Buscado tambem `OP-514` (`encerrada`, mesma classe `residuo-de-conserto`, mesmo `papel_alvo`),
que trata do **muro** de `despertar.js` contar atores sem conferir se existe transicao legal.
Toca a mesma ferramenta e a mesma familia de defeito, mas o objeto e outro: o muro decide **o que
servir**, e este defeito esta em **quem pode assinar** o que ja foi servido.

**Nenhuma duplicata.** O denominador correto e *"zero achados para estas consultas nas 20
oportunidades que citam `montando_contexto`"*, e nao *"zero achados na fila"*: a busca foi por
termo, sobre `research/oportunidades/`, e nao cobre a fila inteira.

## Decisão

**Encerrada como duplicata de `OP-523` em 2026-08-31.** O ponto exclusivo preservado no
histórico — continuar recusando assinatura de terceiro dentro das quatro horas — foi
incorporado à regressão comum. A implementação e a decisão técnica vivem na titular
`OP-523`, evitando duas correções para a mesma posse congelada.
