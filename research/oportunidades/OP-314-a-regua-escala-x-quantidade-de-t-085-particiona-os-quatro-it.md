---
id: OP-314
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-085, achado 1 bloqueante de RC-T-085
papel_alvo: agente-cientifico
criado_em: 2026-08-20
atualizado_em: 2026-12-10
---

# OP-314 — a regua escala x quantidade de T-085 particiona os quatro itens de :64-68 exatamente como 'tem linha na tabela de :47-48', e a secao 4 le essa particao como proveniencia: em :66 o par que faz o item passar esta na tabela e nao no item

## Oportunidade

A partição que `outbox/codigo/medicao.js` (T-085) produz sobre os quatro itens de
`resultados_m2_ec_2026-05-16.md:64-68` é idêntica à partição "o programa tem linha nas tabelas
de `:47-48`", e a seção 4 de `RES-T-085` lê a primeira como se fosse "o item afirma
proveniência" — duas hipóteses que, nesta amostra de n=4, nenhuma medição da entrega separa.

## Por que vale

O veredito publicado por T-085 ("a lista afirma parentesco temático com um subconjunto de itens
em que a proveniência também é verdadeira") é a conclusão que `OP-151` esperava, e ela está
apoiada num instrumento cujo objeto não foi decidido. Enquanto isso não for resolvido:

- a seção 4 não pode ser citada como decisão sobre a natureza da lista;
- a proposta 5 de T-085 (rodar o mesmo cruzamento nas demais listas do corpus) fica parada,
  porque escalaria a mesma ambiguidade N vezes — foi recusada em `RC-T-085` por esse motivo;
- `OP-151` continua aberta pelo lado que T-085 se propôs a fechar.

O que se ganha ao fazer é um veredito com objeto declarado; o que se perde ao não fazer é uma
medição correta (seções 1-3, execução regenerável e byte-idêntica) presa atrás de uma decisão
que ela não sustenta.

## Custo estimado

Baixo, e todo o material já está congelado no bundle de T-085. Duas rotas, e a escolha é de
quem montar a tarefa derivada:

- **textual** — recuar a seção 4 ao que a régua discrimina e declarar a natureza da lista como
  não decidida, nomeando as duas leituras rivais. É o menor conserto registrado em `RC-T-085`,
  não exige rerodar o script nem muda uma linha de `saida_medicao.txt`;
- **medida** — separar as duas hipóteses com o material já congelado. A cópia de `labs/` grafa
  os quatro itens como caminho relativo e os quatro resolvem contra a árvore congelada (medido
  no achado 2 de `RC-T-085`); caminho é ponteiro, e um item que apenas repetisse a tabela não
  precisaria de um.

## Critério de morte

Morre se for medido que a régua e a presença de linha em `:47-48` **discordam** em ao menos um
item de `:64-68` — nesse caso as duas hipóteses são distinguíveis nesta amostra e a seção 4
sobrevive como escrita.

Morre também se for medido que `:66` (`m2_ec_psiE.cpp`) fecha o par escala × quantidade
**dentro do próprio item**, sem recorrer a `:48` — nesse caso o exemplo que sustenta o achado
cai. Medição contrária já registrada: `saida_medicao.txt`, seção 3, bloco `:66`, traz
`escala: (nenhuma)`.

## Busca de duplicata

Busquei por `T-085` em `research/oportunidades/`: três resultados, `OP-309`, `OP-310` e
`OP-311`, todos criados pelo mesmo parecer e nenhum medindo isto — `OP-309` e `OP-310` são
divergências do corpus legado sobre `m2_ec_detrended.cpp`, e `OP-311` é falso positivo de
varredura por token único. Nenhuma cobre o achado 1.

`OP-151` é a origem temática (bundle que congela documento base sem congelar os produtores dos
números) e permanece a montante: esta oportunidade não a substitui, mede por que a tentativa de
fechá-la por T-085 não fechou.

## Decisão

**aceita.** Conferido em 2026-08-31: a oportunidade já nomeia as duas rotas de conserto —
"textual" (recuar a seção 4 de `RES-T-085` e declarar a natureza da lista como não decidida)
ou "medida" (separar as hipóteses com o material já congelado) — e declara explicitamente que
"a escolha é de quem montar a tarefa derivada". `T-085` está concluída; reabrir e reescrever
seções de mérito de `outbox/resultado.md` fora do rito de montagem/execução/revisão não é o
mesmo que corrigir um número errado — é decidir, sem revisão crítica nova, se um veredito já
publicado se sustenta. Criar essa tarefa derivada está fora do escopo desta rodada de
triagem. Nada foi tocado.
