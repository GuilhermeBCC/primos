---
id: OP-180
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-065
papel_alvo: revisor-critico
criado_em: 2026-08-18
atualizado_em: 2026-08-31
---

# OP-180 — a frase de resumo do Achado 1 de RC-T-063 diz que a coluna aritmetica da False em toda base composta, e a tabela verbatim do proprio parecer mostra True em b=4, b=8 e b=9 com m=1: 3 das 10 bases que ele rodou

## Oportunidade

`RC-T-063` escreve verbatim que a coluna aritmetica — `T valuacao` contra `T fechada` — da
`False` em **toda** base composta, e a saida verbatim impressa no mesmo parecer mostra `True`
para `b=4`, `b=8` e `b=9` com `m=1`. A frase de resumo e falseada pela tabela que a acompanha,
em 3 das 10 bases que aquele parecer rodou.

## Por que vale

O mecanismo foi medido, nao suposto: para `b = q^e`, o maximo de `v_q(C(n,k))` sobre `n < q^e`
vale exatamente `e-1`, nunca `e`, logo `floor(v_q/e) = 0` para todo coeficiente e os dois lados
sao identicamente zero. `T-065` confirmou a predicao em 10 potencias de primo (`4, 8, 32, 9, 27,
25, 49, 343, 121, 169`); nesta revisao critica reproduzi com codigo independente em `b=64=2^6`,
`b=81=3^4`, `b=125=5^3` e `b=128=2^7` — quatro potencias que nenhum gate havia rodado — e o
maximo bateu em `e-1` nas quatro, com as duas colunas em zero.

Nao derruba o Achado 1 de `RC-T-063`, que continua sustentado pelas 20 linhas de base composta
em que a coluna aritmetica de fato falha. O que se perde ao nao registrar: quem rodar um gate de
tautologia so em `m=1` sobre base potencia-de-primo vai ler "bate em base composta" e concluir o
oposto do que aquele parecer concluiu, porque a concordancia ali e degenerada (`0 = 0`) e nao
aritmetica.

## Custo estimado

Baixo, e textual. O conserto e reescrever uma frase de `RC-T-063` para "falha em toda base
composta com dois primos distintos, e em toda base composta com `m >= 2`; em base potencia de
primo com `m=1` a concordancia e degenerada". Nenhum experimento novo e necessario: a medicao
que sustenta a correcao ja existe em `RES-T-065` secao 7.3 e foi reproduzida aqui.

## Critério de morte

Falha se existir alguma potencia de primo `b = q^e` com `m=1` em que o maximo de `v_q(C(n,k))`
sobre `n < q^e` seja igual a `e` (e nao `e-1`), ou em que a coluna aritmetica e a forma fechada
divirjam — nesse caso a explicacao mecanica esta errada e a frase de `RC-T-063` pode estar
certa por outro motivo. Falha tambem se alguma base composta com dois primos distintos concordar
em `m=1`, o que quebraria a separacao entre os dois casos.

## Busca de duplicata

Buscadas as 179 oportunidades existentes por titulo. `OP-166` ("separar rota a rota entre 16 e 21
quais erros zero tem conteudo") toca o mesmo acervo mas pergunta outra coisa: la o objeto sao as
Rotas, aqui e uma frase de um parecer contra a propria tabela dele. `OP-162` fala de discrepancia
zero na Rota 17, artefato diferente. Nenhuma duplicata.

## Decisão

**Encerrada em 2026-08-31.** Corrigida a frase de resumo do Achado 1 em research/revisoes/RC-T-063-o-gate-de-tautologia-do-papel-secao-3-nao-foi-rodado-e-rodad.md (duas ocorrencias): 'da False em toda base composta' substituida por texto que distingue falha real (dois primos distintos, ou m>=2) de concordancia degenerada (potencia de primo com m=1: b=4,8,9, onde floor(v_q/e)=0 identicamente, 0=0 sem conteudo). Confere com a propria tabela verbatim do parecer, que ja mostrava True nessas 3 linhas. Nenhuma mudanca de veredito (continua maior, nao bloqueante) -- so a redacao passou a bater com os dados publicados no mesmo documento.
