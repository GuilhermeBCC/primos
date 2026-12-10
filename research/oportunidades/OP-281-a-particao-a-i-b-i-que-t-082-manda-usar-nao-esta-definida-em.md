---
id: OP-281
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-082 (medido ao montar, ordem de montador-contexto de 2026-08-20)
papel_alvo: diretor
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md@3bf5f8b8587a
atualizado_em: 2026-12-10
---

# OP-281 — a particao (a(i), b(i)] que T-082 manda usar nao esta definida em nenhuma fonte congelada: ela aparece uma unica vez no repositorio, no resumo de XYL-0709-4676-extrato linha 16, e o corpo do artigo esta fora por licenca assumed-1991-2003

## Oportunidade

`T-082` prescreve a rota da derivacao no proprio objetivo: *"derivando o termo seguinte a partir
da diferenca entre pi(x) e x/log x **nos blocos de primos que a particao de (10) percorre**"*.
Essa particao nao esta definida em fonte congelada nenhuma, e nao ha de onde congela-la.

## Por que vale

A particao aparece **uma unica vez em todo o repositorio**, e como mencao, nao como definicao:
no bloco 3.1 de `research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md`, que copia o
resumo de arXiv:0709.4676 verbatim. Linhas 14-24 da extracao, tal como congeladas:

    14| } = P∩
    15| i
    16| (a(i), b(i)] from which we get an identity ω( nk
    ...
    20| (π( k
    21| b(i)
    22| ) − π( k
    23| a(i)
    24| )) + O(

O resumo **nomeia** `a(i)` e `b(i)` e da a forma da identidade; ele nao diz o que `a(i)` e `b(i)`
sao. A definicao vive no corpo do artigo, e o corpo **nao esta e nao pode estar** no repositorio:
a secao 2 do proprio extrato registra que a licenca declarada pelo arXiv e `assumed-1991-2003`,
que nao concede a terceiros direito de redistribuicao, e que por isso so os quatro blocos de
citacao foram congelados, com o PDF integral declarado na tabela de Exclusoes de `T-079` com
`sha256 7116221a689c32756064db60edc03514249b32b3c054b467bbd4903dd1245495`.

Varredura confirmatoria: `a(i)`/`b(i)` fora de `T-079`/`T-080`/`T-081` so ocorre em contexto
alheio (expoentes `a_i` de fatoracao em linhagens CCL, SHD e STV). Nenhuma ocorrencia define a
particao de (10).

**O que se perde ao nao fazer:** o executor recebe uma instrucao que nomeia um objeto que o
bundle nao pode conter. As saidas sao tres, e as tres precisam de decisao de fora do montador:
(a) reescrever a rota para a derivacao elementar equivalente — Legendre/Kummer dao a condicao de
carry `{mk/p} + {(n-m)k/p} >= 1`, que produz os mesmos blocos sem citar Xylouris —; (b) autorizar
a leitura do PDF fora do bundle, como `T-081` fez com o scan de Erdos, o que exige baixa-lo de
novo e conferir o digest; ou (c) manter a rota e aceitar que o executor reconstrua a particao do
zero, declarando isso como parte do trabalho e nao como entrada. Sem a decisao, o executor
escolhe sozinho e a entrega fica sem base declarada — que e a anatomia de `OP-133`, onde uma das
causas ficou nao avaliavel porque o artefato que a nomeava nao estava no bundle.

## Custo estimado

Baixo se decidido junto com o reescopo que `OP-276` ja pede para a mesma tarefa: e uma frase nas
instrucoes. A rota (a) e a mais barata e nao depende de rede nem de licenca. A rota (b) custa um
download e uma conferencia de digest, e herda a restricao de redistribuicao: o que for lido do
corpo do artigo nao pode ser copiado para a entrega alem de citacao curta.

## Critério de morte

A tarefa derivada falha se o bundle remontado de `T-082` continuar mandando o executor usar "a
particao de (10)" sem que o bundle contenha a definicao dela nem autorize explicitamente uma das
tres saidas acima com o comando e o digest necessarios.

## Busca de duplicata

Buscado na fila aberta por achados sobre fonte externa decisiva ausente do bundle. `OP-265` e a
mais proxima e e **precedente, nao duplicata**: ela mediu que a fonte externa que decidia a
precedencia em `T-059` chegou ao executor como prosa digitada, fora dos hashes e fora das
Exclusoes — e foi consertada, criando justamente o extrato citado acima. Aqui o extrato existe,
tem hash e esta correto; o que falta e conteudo que a licenca impede de congelar. `OP-151` e
`OP-174` tratam de fonte interna nao congelada (documento base sem os produtores; `.py`/`.csv` de
outbox), e nao de fonte externa restrita por licenca. `OP-133` e citada acima pela anatomia.
Nenhuma oportunidade aberta sobre `T-082` alem de `OP-276` e `OP-280`, ambas desta mesma rodada.

## Decisão

**Aceita em 2026-08-31, bloqueada por autoridade de reescopo.** Mesmo bloqueio que `OP-276`,
medido no mesmo evento: `T-082/eventos/000010-tarefa-transicao.md` (2026-08-26) já confirmou
este segundo motivo de bloqueio de montagem — "a particao (a(i), b(i)] que o objetivo manda
usar segue sem definicao em fonte congelada" — e escreveu, verbatim, que "reescrever criterio
de morte ou escolher rota de derivacao e reescopo, que e do diretor". Das três saídas que a
oportunidade lista (reescrever a rota para Legendre/Kummer elementar, baixar o PDF de
Xylouris fora do bundle com conferência de digest, ou aceitar que o executor reconstrua a
partição do zero), qualquer uma exige decisão de quem tem autoridade de reescopo sobre
`T-082`, hoje `bloqueada`. Este lote de execução não tem essa autoridade nem foi instruído a
criar tarefa nova; a medição em si (a partição aparece uma única vez no repositório, como
menção e não como definição, por causa da licença `assumed-1991-2003` do arXiv) está correta
e não precisa de mais nada.
