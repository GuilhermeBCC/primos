---
id: OP-447
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: RC-T-107
papel_alvo: revisor-critico
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-447 — ancoramento de instrumento que so exercita a grandeza ANTIGA quando a entrega introduz uma NOVA: em T-107 os 21 de 21 recomputam A=max/min, que le 2 das m observacoes, enquanto Q=P75/P25 le o interior, e existe perturbacao que move Q e deixa o ancoramento intacto

## Oportunidade

Quando uma entrega introduz uma grandeza **nova** e ancora o instrumento contra a tabela da
grandeza **antiga**, o ancoramento pode ter poder zero sobre o objeto novo — e o papel
`agente-cientifico` secao 3 pede o ancoramento a todas as entregas sem pedir que esse poder seja
demonstrado.

## Por que vale

Medido em `RC-T-107`, achado 2, sobre `RES-T-107`. A entrega introduz `Q(W) = P75/P25` e ancora
o instrumento recomputando `A(W) = max/min` das tres grades contra a coluna publicada por
`RES-T-072` secao 5 e `RES-T-106` secoes 4 e 7.2: **21 de 21 celulas conferem**, e a entrega
apresenta isso como conferindo que "eu li as series certas".

`A = max/min` e funcao de **exatamente duas** das `m` observacoes de cada serie — as duas
estatisticas de ordem extremas. `Q = P75/P25` e funcao do **interior**. Logo o ancoramento nao
toca nenhum valor que a estatistica nova le.

Demonstrado com numero: trocando um unico valor interior da serie primaria de `W = 3d`, de `3,2`
para `2,66` (17%), sem tocar em maximo nem minimo, `A(3d)` permanece `9,13`, o ancoramento
permanece **7/7**, e `Q(3d)` vai de `3,13` a `3,76` — o bastante para o argmax da grade primaria
passar de `W = 2d` para `W = 3d`, isto e, para a leitura `O2` daquela grade deixar de ser
"diferente" e passar a ser "mesma". Na grade primaria de `T-107` ha 13 valores nessa condicao.

Neste caso concreto o dado estava correto — o revisor conferiu as 238 celulas contra o
`varredura_w.txt` vivo e achou zero divergencias —, mas a conferencia usou um arquivo **fora do
bundle**, que o proprio `prova-contexto.md` declara irresoluvel. Um leitor restrito ao bundle
nao tinha como saber, e o unico controle que a entrega oferecia nao teria acusado.

O ganho concreto: a forma geral e verificavel e barata. Dada a grandeza nova `f` e o ancoramento
contra a grandeza antiga `g`, pergunta-se se existe perturbacao da entrada que mova `f` e deixe
`g` fixa; se existir, o ancoramento nao ancora `f`, e a entrega tem de dizer isso ao lado do
numero de celulas conferidas.

O que se perde ao nao fazer: "21 de 21" e um numero que le como validacao forte e que, na
estrutura acima, nao valida nada do que a entrega esta propondo. O padrao alcanca **toda**
entrega futura que introduza instrumento novo e o confira contra tabela conhecida — que e
exatamente o que o papel `agente-cientifico` secao 3 exige de todas.

## Custo estimado

Baixo. Nao exige ferramenta nova: e uma pergunta a acrescentar ao papel `agente-cientifico`
secao 3 (declarar, junto ao ancoramento, quais argumentos da grandeza nova o ancoramento
exercita) e a lista de perguntas do `revisor-critico`. O teste em si e uma perturbacao, e no caso
medido custou tres linhas de codigo. O que a torna cara e decidir se vira exigencia de entrega
ou pergunta de parecer — a primeira e mais forte, a segunda nao trava ninguem.

## Critério de morte

Se, aplicada a `RES-T-107` e a pelo menos duas outras entregas que declarem ancoramento contra
tabela conhecida, a pergunta "existe perturbacao da entrada que mova a grandeza nova e deixe o
ancoramento fixo?" tiver a mesma resposta em todas — sempre "nao existe" —, entao o padrao nao
discrimina e a tarefa derivada **falhou**: o ancoramento ja cobria a grandeza nova em todos os
casos reais, e a pergunta so acrescenta rito.

## Busca de duplicata

Buscadas as oportunidades sobre controles e sobre ancoramento na linhagem lida durante o parecer.
`OP-284` mede a aptidao de um **controle positivo** por duas propriedades (acusa; nao e
constante) e propoe a terceira — e sobre o controle acusar, nao sobre o ancoramento cobrir os
argumentos da grandeza medida. `OP-109` mede que o programa que produziu a evidencia de um claim
nao esta no repositorio, o que e disponibilidade do instrumento e nao poder do ancoramento.
`OP-160` mede um script que "declara validacao empirica" e nao mede nada — ali o controle e
vazio; aqui o controle e real, executa, confere 21 de 21, e ainda assim nao alcanca o objeto
novo, que e uma falha de **cobertura** e nao de existencia. Nao foi encontrada duplicata.

## Decisão

Consertado. `research/governanca/papeis/agente-cientifico.md` §3 ("Ground truth primeiro")
ganhou a exigência de entrega, citando `OP-447` e o caso medido de `RC-T-107`: quando uma
entrega introduz uma grandeza nova `f` e ancora contra tabela de uma grandeza antiga `g`, tem
de declarar se existe perturbação da entrada que mova `f` deixando `g` fixa — e se existir,
dizer isso ao lado do número de células conferidas. Escolhi a rota de "exigência de entrega"
(a mais forte, per "Custo estimado") em vez de acrescentar uma 11ª pergunta ao checklist do
`revisor-critico`: a seção "As dez perguntas" desse papel é estruturada em torno do número
fixo `dez`, com prosa que se refere a "as outras oito perguntas" e à "pergunta 10" por
posição — inserir uma nova pergunta ali exigiria renumerar e reescrever essas referências
cruzadas, custo maior do que o "baixo" que esta oportunidade estimou, e a própria oportunidade
oferece a exigência de entrega como alternativa suficiente.
