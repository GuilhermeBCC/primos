---
id: OP-684
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: RC-T-100-r3, rito de merito de T-100 em 2026-09-09
papel_alvo: revisor-critico
criado_em: 2026-09-09
atualizado_em: 2026-09-23
---

# OP-684 — exclusao de bundle justificada por 'nao e fonte primaria' nao pergunta se o excluido e ALVO do mesmo conserto: T-100 excluiu tabelas/derivadas.txt e codigo/derivadas.py, e o rotulo 'serial(s)' que o achado 6 de RC-T-100 mandou corrigir continua na l.63 de derivadas.txt, que e a tabela de onde a secao 6.2 consertada foi transcrita

## Oportunidade

Numa rodada de **conserto**, a lista de exclusoes de `bundle/prova-contexto.md` e escrita
sobre o eixo evidencial — *"este arquivo nao prova nada do que vou medir"* — e nunca sobre o
eixo do alvo — *"este arquivo repete o defeito que vou corrigir"*. Consequencia falseavel:
existe conserto que passa todos os bracos do proprio criterio de morte e deixa o defeito
identico de pe num artefato que o bundle excluiu.

**Medido em T-100, rodada de 2026-09-09** (`bundle:8cb2c13e`, executor `agente-1`). O achado
6 de `RC-T-100` mandava tirar o rotulo `serial (s)` da celula `1,458` da linha `13,3` da
tabela da secao 6.2 de `outbox/resultado.md`, porque `13,3` nao tem linha `modo=serial` em
CSV nenhum da entrega — a celula e mediana de `redundante W=1`. O conserto foi feito e esta
correto: a coluna virou `denominador (s)` e ganhou nota de rodape.

O bundle excluiu dois arquivos da **propria outbox**, com estes motivos textuais:

| excluido | motivo declarado em `prova-contexto.md` |
|---|---|
| `research/tarefas/T-100/outbox/tabelas/derivadas.txt` | *"tabela derivada dos tres CSV ja incorporados; nao e fonte primaria de nenhum dos quatro achados"* |
| `research/tarefas/T-100/outbox/codigo/derivadas.py` | *"idem paralelo.py: gerador de tabela derivada, fora do escopo de conserto textual"* |

Os dois motivos sao verdadeiros no eixo em que foram escritos e irrelevantes no eixo que
importava. Medido nos artefatos vivos em 2026-09-09:

```
$ sed -n '63,67p' research/tarefas/T-100/outbox/tabelas/derivadas.txt
  p,m        N        coeficientes   serial(s)      W=12(s)        speedup
  13,3       2197     2414503        1.458          0.747          1.9518x
  17,3       4913     12071241       59.603         20.901         2.8516x
  11,4       14641    107186761      1730.727       1074.275       1.6111x
```

Valor a valor, e a tabela da secao 6.2, e a coluna ainda se chama `serial(s)` sobre a mesma
celula `1.458`. O cabecalho e literal em `codigo/derivadas.py` l.104
(`"p,m", "N", "coeficientes", "serial(s)", "W=12(s)", "speedup"`), e o mesmo codigo **ja
sabe** que `13,3` nao e serial: l.83 decide
`base_modo, base_W = ("redundante", 1) if arq.startswith("escala-13") else ("serial", 1)`, e
l.42 do proprio `derivadas.txt` imprime, correto,
`p=13 m=3 ... denominador=redundante W=1 mediana 1.458 s (n=3)`.

## Por que vale

O ganho concreto e um portao que hoje nao existe: **um conserto pode ser declarado fechado
enquanto o defeito continua de pe no artefato de onde o texto consertado foi transcrito.**

`OP-623` justificou o achado 6 exatamente como *"o tipo de defeito que so aparece quando
alguem tenta reproduzir e nao acha a linha `serial` de `13,3`"*. Quem tentar reproduzir a
secao 6.2 vai a `derivadas.txt` — e o modo de falha que o achado nomeia esta la, intacto, um
diretorio ao lado, na mesma entrega. O conserto removeu a ocorrencia que o `grep` do criterio
de morte media, nao a que o leitor encontra.

Isso nao e particular de `T-100`: o vies e estrutural, e vem de a montagem ter virado a etapa
0 de quem executa (`PAPEIS.md` §8). Quem monta o proprio bundle de conserto ja sabe quais
strings vai editar, e a pergunta natural ao excluir e *"isto e prova?"*. A pergunta 10 do
papel `revisor-critico` cobre o caso evidencial (*"a exclusao esconde fonte que mudaria a
conclusao?"*) e nao cobre este, que e o caso do alvo.

O que se perde ao nao fazer: todo conserto textual futuro continua podendo passar cinco
bracos verdes com o defeito vivo num arquivo excluido, e o unico jeito de perceber e um
revisor sair do bundle por conta propria — que foi como este apareceu.

## Custo estimado

**Baixo, e em duas camadas separaveis.**

O conserto pontual em `T-100` e de uma linha e sem experimento: trocar `"serial(s)"` por
`"denominador(s)"` na l.104 de `codigo/derivadas.py` e regerar `derivadas.txt`; ou, se a
outbox nao deve ser regerada, anexar a `derivadas.txt` a nota de rodape ja escrita na secao
6.2. Nenhum numero muda em nenhuma das duas rotas.

A camada geral e de norma e cabe numa rodada curta: acrescentar a `prova-contexto.md` — ou ao
passo de montagem de rodada de conserto — a segunda pergunta explicita (*"algum excluido
contem a string que este conserto remove?"*), que e mecanizavel: para cada literal citado no
criterio de morte, `grep` na outbox inteira, nao so no arquivo alvo.

O que a encarece: nada tecnico. O que a encarece e de rito — decidir se a checagem vira
guarda de codigo em `montar-contexto.js` ou linha de norma no papel.

## Critério de morte

Falha se, apos o conserto, qualquer uma destas medicoes ainda der positivo:

1. `grep -n "serial(s)" research/tarefas/T-100/outbox/tabelas/derivadas.txt` devolve linha;
2. `grep -n '"serial(s)"' research/tarefas/T-100/outbox/codigo/derivadas.py` devolve linha;
3. para o literal de cada braco de um criterio de morte de conserto textual, existe arquivo da
   mesma `outbox/` que ainda o contem e que o bundle daquela rodada excluiu.

Falha tambem — e este braco importa, herdado de `OP-623` — se o conserto **alterar numero,
tabela ou veredito**: o escopo e rotulo de coluna, e nenhum valor de `derivadas.txt` deve
mudar. Qualquer digito diferente entre a versao anterior e a posterior e defeito, nao
conserto. Em particular `1.458`, `0.747`, `1.9518x`, `59.603`, `20.901`, `2.8516x`,
`1730.727`, `1074.275` e `1.6111x` devem sobreviver identicos.

E falha, no sentido de nao ter valido a pena, se a varredura do braco 3 sobre as rodadas de
conserto ja concluidas devolver **zero** outros casos: ai o defeito e de `T-100` e nao da
classe, e a norma geral nao se justifica.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` (excluindo `.log.md`):

- por `derivadas.txt` e `derivadas.py`: **nenhuma ocorrencia**;
- por exclusao de bundle, as candidatas mais proximas sao `OP-025`, `OP-043`, `OP-113` e
  `OP-427`. Nenhuma e esta, e a distincao e de eixo: todas tratam de **fonte ausente que
  faria falta como prova** (`OP-025`, entidade ausente do manifesto; `OP-043`, `instrucoes.md`
  truncado; `OP-113`, fonte legada viva que muda entre `plan` e `build`; `OP-427`,
  `montar-contexto build` que para na primeira divergencia de hash). Esta e sobre **artefato
  excluido que carrega o proprio defeito a consertar** — nao falta prova, sobra alvo;
- por `OP-623` e `RC-T-100`: devolve `OP-439`, `OP-440`, `OP-444` e `OP-623`. `OP-623` e a
  origem dos quatro achados e cobre so `resultado.md`; `OP-444` esta `encerrada` e cobre os
  achados 1 e 2; `OP-439` e `OP-440` sao denominador de outra sessao e maquina nao quiesciente.

Sem duplicata.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: o caso é de tarefa terminal e a regra geral é da família de `OP-656`.** `T-100` está `falhou` (`grep estado_operacional`), e os ramos 1 e 2 da morte pedem editar a outbox final dela, que não volta ao executor. O ramo 3, perguntar na exclusão se o arquivo excluído é alvo do mesmo conserto, é uma variante do defeito que `OP-656` (`aceita` nesta rodada) mede: a justificativa de exclusão não é conferida contra o que a entrega usa ou corrige. Quem executar `OP-656` pode incluir este eixo.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
