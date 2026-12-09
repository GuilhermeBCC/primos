---
id: OP-996
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: research/avaliacoes/arxiv-labs-2026-11-24/varredura.md secao 2; lido so pelo abstract
destino: lab
papel_alvo: agente-cientifico
criado_em: 2026-11-24
atualizado_em: 2026-12-09
---

# OP-996 — Lab clique: comparar a escada de filtros com o (k,omega^u)-core/truss de Krpan-Povh (arXiv:2607.11726)

## Oportunidade

Ler o corpo de arXiv:2607.11726 (Krpan e Povh) decide se a escada de filtros do lab, com teto, já é o (k,omega^u)-core/truss deles; a comparação também ajuda o critério "superada" do lab, que fala da nucleus decomposition de Sariyüce 2015. [LIDO — abstract]

## Por que vale

Fecha ou mantém aberta a precedência da linha mais antiga do lab. Sem isso, o lab pode medir de novo algo publicado.

## Custo estimado

Horas: ler um artigo e comparar com `comparacao-niveis-2026-10-29.md` e `camada-de-bits-2026-11-02.md`.

## Critério de morte

Morre se, nos grafos de `comparacao-niveis-2026-10-29.md`, o (k,omega^u)-truss deles não der teto menor que o melhor teto do lab (NUCLEO5/ARESTA5) em nenhum grafo.

## Busca de duplicata

`grep -rlE "Krpan|Povh" research/labs fontes-legadas/labs`: 0 arquivos. Controle `Paley`: 35 em research/labs.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## Nota datada (2026-11-24): artigo lido no texto completo

Leitura em [[research/labs/clique-maximo-espacos/literatura-krpan-povh-2026-11-24.md]]. O que ela muda nesta OP:
a ideia a testar é **descascar pelo teto da vizinhança comum** em vez de pela contagem de cliques (NUCLEO5/ARESTA5).
O código dos autores é público; usá-lo pede baixar o repositório, o que precisa do sim do Guilherme. O critério de
morte continua o mesmo e não foi medido.

## Correção datada (2026-11-24, mesmo dia): a nota acima errou

O lab **já** descasca pelo teto da vizinhança (`claims-certas-2026-11-03.md` l. 1269) e já tem a escada que desce
(l. 1640–1644). O artigo, de 2026-07-13, tem **precedência** sobre essas duas peças. A pergunta desta OP passa a ser:
o truss com clique testemunha d > 0 e as structions baixam o pior caso de consultas da descida do lab nos 70 grafos
da §79? Critério de morte: nenhum dos dois baixa o pior caso, na régua de consultas da §74.

## Nota datada (2026-11-24): código compilado

O código dos autores compila aqui sem Boost e sem MOSEK, pela receita em
`research/labs/clique-maximo-espacos/experimentos/krpan-povh/compilar.sh`. O controle em C125-9 bate com o registro
deles. O teste desta OP ainda não foi feito: falta converter os grafos da §79 e contar consultas na régua da §74.

## Nota datada (2026-11-24): rodado nos 70 grafos da §79

Pedido do Guilherme em chat: *"Sim, rodar nos 70"*. Resultado em
[[research/labs/clique-maximo-espacos/literatura-krpan-povh-2026-11-24.md]] §6, gerado por
`experimentos/krpan-povh/rodar-70.js` e `comparar-70.js`.

- Com 300 s por corrida, `tc_struc` certificou ω em 56 dos 70 e `tc` em 9 (`comparar-70.saida.txt`, última linha).
  Nenhum ω diferente do lab, e nenhum clique falso.
- As structions certificam em menos de 1 s todas as junções de Grötzsch, que são o pior caso da descida do lab, e
  também as duas que o lab nunca terminou (`Z:12:16:5` e `Z:11:10:5`).
- Os 14 que falham são junções de G(n,p) e de plantados.
- **Isso ainda não responde o critério de morte.** Ele fala em consultas de aresta na régua da §74, e o código deles não
  conta consultas. Para fechar a OP, falta contar as consultas das structions. Só por tempo, a parte (b) desta OP
  parece viva: as structions derrubam o pior caso medido `[juízo]`.

## Nota datada (2026-11-24): structions contadas por consultas

Pedido do Guilherme em chat: *"Sim, contar"*. Detalhes em
[[research/labs/clique-maximo-espacos/literatura-krpan-povh-2026-11-24.md]] §7.

- A reescrita em JS das structions bate com o registro deles nos 70 grafos (`comparar-struction.saida.txt`: `bate 70`).
- O algoritmo "struction, senão descida no original" tem pior caso de 9457280031 consultas nos 70. São 0.0740 do pior
  caso congelado da descida, que é 127719858276 (`comparar-struction.saida.txt`, últimas linhas). Vale para estes 70
  grafos fixos, e o congelado é o máximo dos 69 (falta o custo da descida em `Z:12:16:5`).
- **Critério de morte, parte (b): não se cumpriu.** As structions baixam o pior caso. A parte (a), o truss com d > 0,
  não foi medida.

## Nota datada (2026-11-26): parte (a) medida

Pedido do Guilherme em chat: *"finalize o que ficou em aberto"*. Detalhes em
`research/labs/clique-maximo-espacos/claims-certas-2026-11-03.md` §85 (M236 a M240).

- A descida congelada só descasca vértices; a regra de aresta (d = 0) estava desligada. As duas regras foram ligadas por
  `NIVEL_DESCE` nos 27 grafos que a struction não fecha.
- d = 0 **piora** o pior caso de "struction, senão descida" para 4.517 vezes. d = 1 nunca recebe uma aresta viva
  (contador 0) e dá as mesmas consultas que d = 0.
- **Critério de morte, parte (a):** cumpriu-se para d = 0. Para d = 1 o teste foi vazio: nestes grafos a regra nunca
  recebe aresta viva, então não diz nada sobre ela. Parte (b): não se cumpriu (nota anterior).
- Resultado da OP: das peças novas do artigo, só as structions baixam o pior caso do lab, nos 70 grafos fixos. Limite: o
  truss como certificador sozinho, sem a busca da descida, não foi medido.

## Nota datada (2026-11-27): descida em `Z:12:16:5` parada sem resultado

Pedido do Guilherme em chat: *"vamos parar"*. A descida congelada em `Z:12:16:5` foi lançada em 2026-11-26 20:42:49
com `LIMITE=172800000` (48 h) por `experimentos/conta-consultas.js`, e parada à mão em 2026-11-27 23:42, antes do limite.
Último `Get-Process` antes da parada: 60927,5 s de CPU. `z12-16-5-descida.saida.txt` só tem o cabeçalho (127 bytes) e
`z12-16-5-descida.erro.txt` está vazio: o programa só escreve no fim, então **não há contagem de consultas**.

- O que isto diz: a descida não fechou este grafo em cerca de 27 h de relógio `[relato]`. Não diz quantas consultas ela
  faria; o congelado continua sendo o máximo dos 69, sem `Z:12:16:5`.
- A struction fecha o mesmo grafo (literatura-krpan-povh §7), então a conclusão (b) desta OP não muda.
