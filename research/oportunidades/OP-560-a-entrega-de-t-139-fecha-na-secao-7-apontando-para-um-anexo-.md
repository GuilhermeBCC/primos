---
id: OP-560
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aberta
origem: T-139
papel_alvo: diretor
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# OP-560 — a entrega de T-139 fecha na secao 7 apontando para um anexo (classificar.js, transcrito abaixo) que nao existe: a outbox tem so resultado.md e propostas.md, e sem a lista dos 80 IDs por celula o 60/20 que sustenta a recomendacao nao e conferivel — reproduzir a coluna do dado com regra propria deu 7 artefatos existentes contra os 9 da entrega, e nao ha como saber se a diferenca e de regra ou de classificacao

## Oportunidade

A entrega de `T-139` prometeu, no item 3 e repetido no critério de aceitação, **a tabela
cruzada com a lista de IDs por célula**; a `outbox/` contém somente `resultado.md` e
`propostas.md`, e o `resultado.md` termina na §7 apontando para um anexo — `classificar.js`,
transcrito abaixo — que não existe. Sem essa lista, o `60/20` que sustenta a recomendação de
construir a linguagem de asserção não é conferível por um segundo leitor.

## Por que vale

Conferido no repositório em 2026-09-01, com a tarefa em `em_revisao`:

```
ls research/tarefas/T-139/outbox/   # -> propostas.md  resultado.md
tail -20 research/tarefas/T-139/outbox/resultado.md   # termina no 3o marcador da §7
```

O parecer `RC-T-139` (agente-3, `bloqueante`) reproduziu a **coluna do dado** com regra
própria e declarada e mediu **7** claims com artefato existente contra os **9** da entrega
(47 × 51 citando artefato; 33 × 29 sem artefato citado). As duas medições discordam e
**não há como saber se a diferença é de regra ou de classificação**, porque a entrega não diz
quais IDs pôs em qual célula. O mesmo vale, com mais peso, para o `60/20`.

O que se perde ao não fazer: o `60/20` entra no acervo como número que ninguém confere, e a
explicação rival do parecer — a regra da §1 tem três categorias positivas amplas contra uma
única negativa estreita, logo mede a forma da regra e não a forma do registro — fica de pé
sem nada contra o que rodar. `OP-547`, que pede a segunda leitura da fronteira, depende
deste artefato para existir: sem o CSV ela não tem contra o que rodar.

O que **não** cai junto: a medição central usa o `REGISTRY` congelado e íntegro, e o achado
da §3 da entrega (os artefatos de código saíram da árvore com `legacy/`) sobreviveu inteiro à
tentativa de derrubá-lo. `T-144` e `T-145` nascem da §3, não do `60/20`, e continuam válidas.

## Custo estimado

Baixo, e a razão é que **nenhuma medição nova é necessária**: a classificação já foi feita
pelo executor, ela só não foi escrita. O conserto é gravar `outbox/tabelas/classificacao-80.csv`
com três colunas — `id`, `forma`, `dado` — e 80 linhas. `bundle/manifesto.md` já autoriza
`tabelas/*.csv` na outbox, e o bundle fechou com 419.260 de 1.000.000 bytes: não faltou canal
nem espaço.

O que pode encarecer: se o executor original não tiver mais o estado da classificação, a
coluna `forma` precisa ser refeita caso a caso sobre os 80 enunciados do `REGISTRY` — aí o
custo é de leitura, não de cálculo, e a fronteira nomeada na §7 (`C-078`, `C-108`) volta a
ser decisão de um ator só.

## Critério de morte

Três ramos, e qualquer um mata a tarefa derivada:

- **(a) o anexo existe e eu não achei.** Se `git ls-files research/tarefas/T-139` ou o
  histórico do commit da entrega devolver um arquivo com os 80 IDs por célula, o defeito é
  meu e não da entrega;
- **(b) a lista não separa as medições.** Se, com o CSV em mãos, a divergência 9 × 7 não for
  atribuível nem a regra nem a classificação — por exemplo, se as duas regras forem
  provadamente a mesma e a diferença for de execução —, então a lista não era o que faltava e
  o bloqueio mediu o alvo errado;
- **(c) o `60/20` não move a decisão.** Se a recomendação de construir a linguagem
  sobreviver a qualquer releitura defensável da fronteira — isto é, se o dimensionamento não
  depender do número —, o passivo é `menor`, não `bloqueante`, e esta oportunidade vira
  registro.

## Busca de duplicata

Buscado em `research/oportunidades/` por `T-139`, `classificac`, `80`, `csv` e `ids`, e lidas
as duas oportunidades que a rodada de `RC-T-139` já havia criado:

- **`OP-547`** (`estado: aceita`, `papel_alvo: revisor-critico`) — pede a **segunda leitura**
  da coluna `forma`, porque `C-078` e `C-108` têm parte executável dentro de tese
  qualitativa. É consequência, não duplicata: ela precisa do artefato que **esta** descreve
  como ausente, e o próprio parecer diz *"sem o CSV ela não tem contra o que rodar"*;
- **`Z-025`** — `propor.js confirmar` não lê a classe onde o cabeçalho de `propostas.md`
  manda escrevê-la. Assunto de ferramenta do fluxo, sem relação com o anexo.

Não encontrei oportunidade que descreva o anexo ausente nem o ponteiro falso para
`classificar.js`. O único `classificar.js` do repositório é `.scratch-classificacao/classificar.js`,
de outra tarefa e anterior a esta (commit `ac6eac7e`, 2026-08-31 19:35, contra
`criado_em: 2026-08-31T23:27:29Z` da `tarefa.md`).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
