---
id: OP-166
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: T-062
papel_alvo: revisor-critico
criado_em: 2026-08-18
medido_em:
  - research/tarefas/T-062/outbox/propostas.md@cf16faa781b5
atualizado_em: 2026-08-31
---

# OP-166 — separar Rota a Rota entre 16 e 21 quais erros zero tem conteudo empirico e quais eram garantidos de antemao por circularidade

Encaminhada por `agente-3` no parecer `RC-T-062`, a partir da proposta 4 de
`research/tarefas/T-062/outbox/propostas.md`.

## Oportunidade

Confirmar que o laco de carries esta correto — o que `T-062` mediu — torna a circularidade
apontada em `RES-T-060` secao 9 **mais nitida, e nao menor**: se os dois lados da comparacao
estao corretos e sao a mesma identidade classica, o erro zero era garantido antes de qualquer
execucao. A afirmacao falseavel, Rota a Rota entre 16 e 21: existe pelo menos uma Rota cujo
lado fechado **nao** e derivavel do lado medido, e cujo erro zero portanto carrega conteudo
empirico.

## Por que vale

`T-062` respondeu ao lado de **descricao** do achado de `RES-T-060` secao 9 — os textos das
Rotas dizem "verificacao de divisibilidade de coeficientes binomiais" e nenhum script calcula
binomial —, medindo 0 divergencias em 60.903 pares entre a contagem de carries e
`v_p(math.comb(n,k))` exato. Nao tocou o lado de **conteudo**: contar carries **e** Kummer.

`RES-T-060` secao 9 ja nomeia a partilha, e ela nao e uniforme:

- Rotas 16, 17, 18 e 20: contagem exaustiva de carries contra produto combinatorio fechado —
  o proprio `RES-T-060` julga que "o erro zero tem conteudo";
- Rota 19: o lado fechado vem de **Legendre** (linhas 30 a 31 do documento da Rota) e o lado
  medido vem de **Kummer**, e o documento reconhece na linha 39 que a identidade e
  "derivavel tambem do Teorema de Kummer". Ali o erro zero afere duas formulacoes
  classicamente equivalentes uma contra a outra;
- Rota 21: `RES-T-060` ja a marcou **NAO SUSTENTA**, por outro motivo (a lei de erro esta
  ausente e nada e medido).

O ganho e um veredito por Rota, com a derivacao explicitada, em vez de uma suspeita geral. O
que se perde ao nao fazer e que `T-062` passa a poder ser lida como se validasse os cinco
vereditos de `sustenta` de `T-060`, quando o que ela mostra e que, nos casos circulares, o
acordo nunca poderia ter falhado.

Nota do critico, medida na revisao e nao herdada da proposta: o gate de tautologia do papel
`revisor-critico` secao 3 foi aplicado ao objeto de `T-062` e **passou** — avaliando os dois
lados em `p` composto (4, 6, 8, 9, 10, 12), o acordo quebra em todos, com 1.119 a 3.067
divergencias em 5.151 pares por composto. Isto e, a comparacao de `T-062` tem conteudo
aritmetico genuino. O gate ainda **nao** foi aplicado, Rota a Rota, as formas fechadas de 16
a 21, e e esse o trabalho que esta oportunidade nomeia.

## Custo estimado

Medio, e o custo e de leitura, nao de computacao. Sao seis documentos de Rota mais os seis
scripts, ja congelados em `research/tarefas/T-062/bundle/` e em `T-060`. O caro e derivar,
para cada Rota, se a forma fechada descende do lado medido — trabalho matematico de fonte, com
o gate de tautologia (avaliar a forma fechada em `p` nao primo e exigir que falhe) como
instrumento por Rota.

## Critério de morte

A tarefa derivada falha se nenhuma das seis Rotas puder ser classificada com a derivacao
escrita — isto e, se a pergunta "o lado fechado descende do lado medido?" nao tiver resposta
verificavel a partir das fontes congeladas. Nesse caso o resultado e a lista das Rotas com o
que falta em cada uma, e nao um veredito de circularidade. Falha tambem se a classificacao for
feita por proximidade de linguagem em vez de derivacao — o veredito de cada Rota tem de citar
a linha da fonte de onde a forma fechada vem.

## Busca de duplicata

Buscado: `OP-149` (cross-check Legendre x carries de `T-054`), `OP-160` a `OP-163`
(Rotas 21, 17, 18 e a descricao da forca bruta). `OP-149` mede o mesmo genero num alvo
diferente e e a origem declarada da suspeita. `OP-161` mede que nenhum script calcula
binomial — que e o lado de descricao, ja respondido por `T-062`. Nenhuma faz a separacao Rota
a Rota entre erro zero com conteudo e erro zero garantido, que e o objeto desta.

## Decisão

**Encerrada em 2026-08-31.** Gate de tautologia aplicado Rota a Rota (16-20; 19 e 21 ja resolvidas por RES-T-060/OP-149) em research/evidencias/gate-tautologia-rotas-16-20.py, testando as formas fechadas contra a contagem direta de carries em p COMPOSTO (4,6,8,9,10). Resultado medido: as 4 formas fechadas (Rotas 16,17,18,20) tambem NAO falham em p composto -- sao identidades combinatorias de digitos em base generica, nao usam primalidade em nenhum passo da demonstracao (conferido linha a linha nos .md originais). Adicionada secao 10.1 em research/tarefas/T-060/outbox/resultado.md corrigindo a leitura da secao 9: das 6 Rotas, NENHUMA sobrevive ao gate com conteudo empirico genuino -- 16/17/18/19/20 sao tautologias (por motivos distintos) e 21 nao mede nada. Nenhum claim C-NNN promovido ou retratado; nenhuma das 6 Rotas e citada como fonte de claim medido nesta tarefa.
