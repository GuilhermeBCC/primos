---
id: OP-104
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-040 (agente-2, revisor-critico), achados 2 e 4/5 de RC-T-040
papel_alvo: planejador
criado_em: 2026-08-15
medido_em:
  - research/tarefas/T-040/bundle/arquivos/research/migracao/propriedade.md@b079eb2df8ba
  - research/tarefas/T-040/bundle/contexto.md@992dd2117e60
  - research/tarefas/T-040/bundle/instrucoes.md@8aa270767baa
  - research/tarefas/T-040/bundle/prova-contexto.md@30767d929dba
  - research/tarefas/T-040/outbox/resultado.md@2396f5915138
atualizado_em: 2026-08-30
---

# OP-104 — criterio de morte de bundle mede objeto diferente do que a ferramenta compara ao teto: tarefa.md define corpo sim mais lista (247 KB, 25%) e montar-contexto.js compara 707 KB (71%), fator de 3 entre contrato e portao

## Oportunidade

O critério de morte que as tarefas de migração pré-registram define "o bundle" como um conjunto
de arquivos do lote, e o portão que de fato mata a montagem soma outro conjunto, maior por um
fator de ~3; logo uma tarefa pode passar no critério que escreveu e morrer no que a ferramenta
aplica — ou o contrário — sem que nada no fluxo reconcilie os dois.

## Por que vale

Medido em `T-040` (lote `sato-s4`).

`tarefa.md` pré-registra, verbatim:

> se o bundle deste lote (**corpo sim completo do lote + sato-s4.jsonl como --lista + apoio:
> trecho de MAPEAMENTO-LEGADO.md e a linha R-13 de RETRACTIONS.md**) ultrapassar 1.000.000 bytes
> textuais na montagem, a tarefa falha por criterio de morte propria

`montar-contexto.js:462-463` compara ao teto:

    totalBytes = tarefa + manifesto de montagem + instrucoes + Σ(fontes resolvidas)
    if (totalBytes > maxBytes) throw CONTEXT_TOO_LARGE

São objetos diferentes. Medido no mesmo bundle:

| leitura | bytes | % do teto |
|---|--:|--:|
| definição literal de `tarefa.md` (corpo `sim` 203.622 + lista 43.169 + apoio) | ~246.791 | **25%** |
| fontes resolvidas / cópias congeladas em `arquivos/` | 512.049 | 51% |
| projeção de `OP-016` para s4 | 552.849 | 55% |
| **o que a ferramenta declarou e gravou** (`prova-contexto.md:133`, evento `000004`) | **707.357** | **71%** |
| bundle inteiro em disco, com `contexto.md` | 1.073.631 | 107% |

Cinco leituras, uma grandeza, nenhuma reconciliação. A diferença entre a primeira e a quarta é de
**460.566 B** — 46% do teto.

**O dano já se materializou, e em duas formas:**

1. **A entrega de `T-040` reportou a leitura errada.** `resultado.md` §6 declara *"a montagem
   mediu 100 fontes / 512.049 bytes resolvidos (51% do teto)"*, quando o evento `000004` da
   própria tarefa — hash-encadeado — registra 707.357 B (71%). A entrega declara 49% de folga
   onde o registro canônico declara 29%. É o achado 2 de `RC-T-040`, `maior`;
2. **`prova-contexto.md` carrega as duas leituras e não as distingue:** a coluna `bytes` da tabela
   *Fontes incorporadas* soma 512.049, e o rodapé da mesma página declara *"Total de bytes de
   origem: 707357"*. Quem lê o arquivo escolhe um dos dois sem aviso de que medem coisas
   diferentes — e a entrega escolheu o de baixo do teto.

**O que se perde ao não fazer:** o critério de morte é a única cláusula falseável destas tarefas
de migração (o resto é transcrição verbatim, com isenção declarada). Um critério cuja medição
não é reproduzível não é critério. E a métrica não é decorativa: `OP-016` matou `T-001` por ela,
e `OP-095` mediu `s5` a 960.407 B — **folga de 39.593 B**, dentro da margem de erro entre estas
leituras.

## Custo estimado

Baixo, e é edição de texto, não de código: fazer o gerador de tarefas de migração pré-registrar o
critério **na grandeza que a ferramenta mede** — "`totalBytes` de `prova-contexto.md` acima de
1.000.000" — em vez de enumerar arquivos do lote. Opcionalmente, `prova-contexto.md` rotular as
duas somas ("fontes resolvidas: X; total comparado ao teto: Y").

O que a torna cara se adiada: o texto do critério é copiado de tarefa em tarefa. `T-037`..`T-041`
já o carregam, e as três concluídas o reportaram cada uma à sua maneira.

## Critério de morte

Abrir `prova-contexto.md` de um bundle de migração, somar a coluna `bytes` da tabela *Fontes
incorporadas*, e comparar com o valor do rodapé *"Total de bytes de origem"*. A tarefa derivada
**falha** se os dois números forem iguais — isto é, se a divergência que medi em `T-040`
(512.049 contra 707.357) for artefato daquela montagem específica e não do modo como a
ferramenta relata.

## Busca de duplicata

Busquei `criterio de morte` em `research/oportunidades/*.md` e li os títulos das 17 que citam o
termo. As vizinhas:

- **`OP-016`** (`encerrada`) — `T-001` não cabe em bundle único. Estabeleceu o teto como problema
  e projetou os cinco lotes, mas **usa uma sexta aritmética própria** (corpo + `talvez` + lista +
  núcleo de 299.590 B) que não é nenhuma das duas aqui em disputa: projetou 552.849 B para s4
  contra os 707.357 B declarados. Não reabro: está encerrada, e o defeito de projeção fica
  anotado em `RC-T-040`;
- **`OP-095`** (`encerrada`) — o teto é consumido por `propriedade.md`. Trata de **o que entra**
  na soma; esta trata de **qual soma** o critério nomeia. Complementares;
- **`OP-043`** e **`OP-046`** — truncamento de `instrucoes.md` na montagem. Outro defeito do
  mesmo arquivo, sem relação com a contagem de bytes.

Nenhuma duplicata. `papel_alvo: planejador` porque quem escreve o texto do critério de morte nas
tarefas de migração é ele, e o conserto é no gerador, não em nenhuma tarefa já emitida.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
