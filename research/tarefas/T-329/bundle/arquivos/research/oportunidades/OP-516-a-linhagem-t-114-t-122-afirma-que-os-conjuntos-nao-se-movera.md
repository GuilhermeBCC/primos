---
id: OP-516
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-122
papel_alvo: agente-cientifico
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# OP-516 — a linhagem T-114..T-122 afirma que os conjuntos nao se moveram e nunca publica o argmax, que se move e volta em S16 sob A no degrau 2

## Oportunidade

A linhagem publica so a pertinencia aos conjuntos `POS_A`/`POS_Q`/intersecao e nunca o argmax; medido em `medicao.txt` secoes 9.3 e 16 de `T-122`, o argmax de `A` na grade `S16` vale `2` no degrau 1, **`3` no degrau 2**, e volta a `2` nos degraus 3, 4 e 6 - uma troca **nao monotona** que nao aparece em conjunto nenhum porque `S16` tem `admissiveis {5, 7, 10}` e tanto `W = 2` quanto `W = 3` sao reprovados por `C1`.


## Por que vale

Ganho concreto: publicar a contagem de trocas de argmax ao lado da contagem de conjuntos separa *"o instrumento e estavel"* de *"o instrumento oscila e o filtro esconde"*. A frase *"a resolucao nao tem curva nenhuma acima de 1 casa"* - o consequente do proprio `criterio_de_morte` de `T-122` - e verdadeira ao nivel dos conjuntos e falsa ao nivel do argmax, e a linhagem inteira publica so o primeiro nivel.

O que se perde ao nao fazer: qualquer tarefa futura que trocar o piso de `C1` (era `T-119`, `bloqueada`) vera essas oscilacoes aparecerem nos conjuntos sem entender de onde vieram, porque elas ja estavam la e ninguem as contava.


## Custo estimado

Baixo para o registro: `medicao.txt` secao 9.3 de `T-122` ja publica o argmax dos 50 pares nos cinco degraus, entao a contagem e leitura de tabela ja congelada. O custo real e de convencao - fazer a linhagem publicar o par (conjunto, argmax) por padrao.


## Critério de morte

Se o argmax dos 50 pares for identico ao do degrau 1 em todos os degraus acima de 1 exceto pelas tres trocas ja publicadas (`G3` sob `A`, `S5` sob `Q`, `S16` sob `A`), e nenhuma delas tiver consequencia sob `C1` alem das duas ja contadas, entao o segundo nivel nao adiciona informacao alguma ao primeiro nesta linhagem e a tarefa derivada **falha**.


## Busca de duplicata

Nenhuma oportunidade aberta mede o argmax da linhagem: `OP-503` trata da convencao de episodios, `OP-504` da borda `Q = Infinity`, `OP-505` do poder do nulo por margens. Origem: proposta 2 de `PROP-T-122`, confirmada por `agente-2` em 2026-08-31.


## Decisão

**Aceita em 2026-09-01, bloqueada.** Reconferi contra
`research/tarefas/T-122/outbox/tabelas/medicao.txt` secao 16: `S16` tem `argmax_A` `2/3/2/2/2`
nos cinco degraus, com `admissiveis {5, 7, 10}` — a troca nao monotona e real e nenhum conjunto a
publica, exatamente como medido. `T-122` esta `falhou` (terminal); o conserto proposto e de
convencao de publicacao para a linhagem inteira ("publicar o par conjunto/argmax por padrao"),
que afeta entregas futuras ainda nao escritas e nao e escrita em artefato vivo hoje. Fica para o
`agente-cientifico` da proxima tarefa da linhagem adotar a convencao, conforme o criterio de
morte proprio da oportunidade.
