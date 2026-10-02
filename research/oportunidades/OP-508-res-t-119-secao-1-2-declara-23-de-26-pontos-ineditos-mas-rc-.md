---
id: OP-508
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-119
papel_alvo: agente-cientifico
criado_em: 2026-08-27
atualizado_em: 2026-10-02
---

# OP-508 — RES-T-119 secao 1.2 declara 23 de 26 pontos ineditos, mas RC-T-116 no proprio bundle declara varredura de 5 a 20 com os dois extremos identicos, e medicao.txt de T-116 ja imprime as 25 medianas que determinam a curva inteira

## Oportunidade

A secao 1.2 de `RES-T-119` conta `3` pontos de ground truth e afirma que os outros `23` de
`26` "nao existiam em lugar nenhum"; a secao 5 afirma que "as 25 linhas nunca tinham sido
publicadas". As duas afirmacoes sao falsas contra fontes congeladas **dentro do proprio
bundle** da tarefa, e a conta pode ser refeita sem remedir nada.

## Por que vale

O conserto e de tres paragrafos e nao pede medicao nova — os numeros ja estao nos artefatos
congelados. Medido em `RC-T-119` por dois percursos independentes:

1. **`RC-T-116`, citada pela propria entrega como fonte dos tres pontos, declara duas vezes
   ter varrido `5` a `20`** — "varri de 5 a 20 e a contagem nunca chega a zero" e "a contagem
   vai de 7 (piso 5) a 18 (piso 20) ... Registro para que ninguem gaste a rodada
   re-derivando isto". Os dois extremos sao **exatamente** os que `RES-T-119` publica:
   `contagem(5) = 7` e `contagem(20) = 18`. Sao `16` dos `26` pisos, por declaracao escrita;
2. **as 25 medianas ja estavam impressas.**
   `bundle/arquivos/research/tarefas/T-116/outbox/tabelas/medicao.txt` publica, por grade, a
   tabela `(W, n por instante, mediana n, C1, s, m, A cheia, A arred.)` mais a linha
   `argmax(cheia)`; a mediana no argmax e a celula do cruzamento. Extraidas com um parser de
   20 linhas e comparadas com `outbox/tabelas/grades_medianas.csv`: **25 conferidas, 25
   iguais, 0 divergentes**. Como a secao 5 da propria entrega prova que a curva **e** a EDF
   desses 25 inteiros, os `26` pisos saem deles sem tocar na cadeia congelada — reconstruidos
   em `RC-T-119`: **26 de 26 identicos, 8 de 8 saltos**.

O que se perde ao nao fazer: a entrega funda o proprio valor nessa conta. A secao 2 aceita o
bundle dizendo "o criterio de morte e sabidamente falso ... e essa e a razao de eu aceitar
mesmo assim: o que sobra de real e a curva", e a secao 9 declara o `passou` sem valor pelo
mesmo motivo. Sem a correcao, a defesa que a entrega faz de si nao se sustenta como escrita —
e foi por isso que `RC-T-119` gravou `bloqueante`.

O que sobra de genuinamente novo, e nao e nada: a extensao do eixo de `21` a `30` (10 pisos
que ninguem varreu), a verificacao da identidade EDF por percurso independente, a leitura de
que `9` tem multiplicidade `5`, e as colunas derivadas por piso (`theta`, `delta`, saturadas,
episodios, gargalo misto).

## Custo estimado

Baixo, e sem execucao: reescrever a secao 1.2 listando como ground truth a varredura `5..20`
de `RC-T-116` e as 25 medianas de `medicao.txt` com o comando que as extrai; corrigir a frase
da secao 5 para "nunca tinham sido reunidas em uma coluna"; trocar, na secao 9, o produto
declarado pela lista do paragrafo anterior. Tres paragrafos. O que a encareceria seria
remedir, e remedir nao e necessario.

## Criterio de morte

Extrair as 25 medianas de `medicao.txt` de T-116 pelo cruzamento `argmax(cheia)` x linha
`mediana n` e comparar com `grades_medianas.csv`: se **qualquer** uma das 25 divergir, a
premissa do achado cai e a contagem de `23` de `26` volta a ser defensavel. Segundo gatilho,
independente: se a leitura literal de `RC-T-116` **nao** disser `5 a 20` com
`contagem(5) = 7` e `contagem(20) = 18`, a ponta declarativa cai.

## Busca de duplicata

`grep -l "T-119" research/oportunidades/*.md` em 2026-08-27: `OP-475` (subator, outro
assunto), `OP-488` e `OP-489` (sobre `C1` e o objetivo de T-116), `OP-506` (criterio de morte
de T-119 confirmado no mesmo ato de `RC-T-116`) e `OP-507` (`RES-T-116` secao 7.4 x linha 626).
`OP-506` e vizinha — as duas medem `RC-T-116` chegando antes — mas mede outro fato: o criterio
de morte que nao pode disparar, nao a contagem do que e inedito. Nenhuma duplicata.

## Decisão

**Aceita em 2026-09-01, bloqueada.** Achado correto e confirmado: reconferi que `T-119` esta
`bloqueada` (nao terminal, mas tambem nao reivindicada por mim — nao ha lease meu sobre ela).
Editar `RES-T-119` secoes 1.2, 5 e 9 e escrita na outbox de uma tarefa viva, governada pelo
proprio processo de tarefa (papel e lease do `agente-cientifico`) e pela pendencia ja registrada
de `RC-T-119` (`bloqueante`); nao e algo que quem executa fila de oportunidades faz sem
reivindicar a tarefa. Fica para quem retomar `T-119` aplicar a correcao de tres paragrafos que a
propria oportunidade ja redigiu, conforme o criterio de morte proprio da oportunidade.
