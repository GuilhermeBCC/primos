---
id: T-139
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-139
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 1
criterio_de_morte: (a) REGRA DEPOIS DO DADO: a regra que separa avaliavel de nao-avaliavel tem de estar escrita ANTES de classificar o primeiro claim, e escrita de modo que outra pessoa aplique e chegue ao mesmo lado. Se a entrega ajustar a regra depois de ver a distribuicao, a medicao nao mede nada e a tarefa FALHA. (b) OTIMISMO SEM DADO: contar como avaliavel um claim cujo dado nao existe no repositorio, sem separar as duas colunas, falha — "avaliavel em principio" e "avaliavel hoje" sao numeros diferentes e e a diferenca entre eles que dimensiona o trabalho. (c) O DESFECHO "NAO VALE" E RESULTADO: se a medicao disser que poucos claims tem forma executavel, a entrega recomenda NAO construir a linguagem e isso e sucesso da tarefa, nao fracasso.
criado_em: 2026-08-31T23:27:29.218Z
atualizado_em: 2026-10-05T15:57:04.649Z
---

# T-139 — medir quantos dos 80 claims teriam forma executavel numa linguagem de asercao, e quantos tem o dado para avaliar hoje

## Objetivo

Medir quantos dos 80 claims do `REGISTRY` teriam forma EXECUTAVEL numa linguagem propria de asercao — igualdade, desigualdade, contagem, escala — e quantos sao tese sem forma avaliavel. E, para os avaliaveis, quantos tem HOJE no repositorio o dado contra o qual avaliar. O par de numeros decide se a linguagem vale um projeto ou se cobre meia duzia de claims e nao paga.

## Instrucoes

ORIGEM: ordem direta do dono em 2026-08-31. Ele propos: em vez de LLM julgando prosa contra
prosa, uma linguagem propria com regras que podem ser validadas ou inferidas.

A IDEIA JA FOI TESTADA EM UM CASO, e por isso a tarefa existe. Avaliei a forma fechada de
`C-074` contra `research/tarefas/T-095/outbox/dados-contagens.csv`:
`(p^2 - 22p + 81 + 4a^2)/1536` bate em **36 de 36** primos com `c_4 > 0`, e `/1537` bate em
**0 de 36**. A camada 1 (`T-138`) pega o `1537` porque o digito nao aparece na prosa; a
avaliacao pega porque a IGUALDADE E FALSA. Sao coisas de qualidade diferente, e a segunda e o
que o dono esta propondo.

O QUE JA EXISTE E APONTA PARA LA, e tem de ser lido antes de propor formato novo:
- `research/ferramentas/auditar-escala.js` ja e uma mini-linguagem de UMA dimensao: extrai
  grandezas da prosa (`10^7`, `50.8M`, `1.018.997.864`) e confere contra o limite que o
  artefato citado alcanca. Foi ele que achou `C-041` alegando 50,8M com artefato que chega a
  6,2e5. O bloco `PADROES` e a gramatica que ja existe;
- `legacy/labs/sato_tate_vertical_cliques/validacoes/detector_tautologia_polinomial.js` ja
  AVALIA polinomio candidato, e avalia em `p` nao-primo — o gate contra identidade vazia;
- os dados de `T-095` estao em CSV, nao em prosa.

O QUE FAZER:

1. PRE-REGISTRAR A REGRA, antes de abrir o primeiro claim. Proposta de partida, para ser
refinada ANTES e nunca depois: um claim tem forma executavel se o enunciado permite escrever,
sem interpretar intencao, uma asercao de um destes tipos — `igualdade` (dois lados calculaveis),
`desigualdade` ou `limiar` (um lado calculavel contra um numero), `contagem` (quantidade sobre
um conjunto declarado), `escala` (grandeza atingida por um artefato). Nao tem forma executavel
se o predicado principal for qualitativo ("e fundamental, nao tecnica", "governa", "unifica").

2. CLASSIFICAR os 80, um por um, em DUAS colunas independentes: (i) tipo de forma, pela regra;
(ii) o dado para avaliar existe HOJE no repositorio — sim, nao, ou nao se aplica. Um claim de
igualdade sem dataset conta como avaliavel em principio e NAO avaliavel hoje.

3. REPORTAR a distribuicao cruzada das duas colunas, com a lista de IDs por celula. Sem a lista
ninguem confere a classificacao, e classificacao que ninguem confere e opiniao.

4. RECOMENDAR, e a recomendacao tem de ser sustentada pelo numero: construir a linguagem,
construir so o subconjunto de um tipo (por exemplo so `escala`, estendendo `auditar-escala.js`
em vez de comecar formato novo), ou nao construir.

5. NAO CONSTRUIR NADA nesta tarefa. Nem gramatica, nem avaliador, nem esquema. O produto e o
par de numeros e a regra que o gerou.

ENTRADAS POR CAMINHO: `fontes-legadas/brain/REGISTRY.md` (os 80 enunciados);
`research/ferramentas/auditar-escala.js`; `research/tarefas/T-095/outbox/dados-contagens.csv`;
`research/tarefas/T-138/outbox/resultado.md`; `research/taxonomia/enunciados.md`, que ja
classifica enunciado por natureza e pode ou nao servir de eixo.

O QUE NAO FAZER: nao usar modelo de linguagem para classificar — a regra tem de ser aplicavel
por leitura humana, senao a medicao herda a incerteza que a linguagem existe para eliminar; nao
promover, nao retratar, nao alterar celula do `REGISTRY`.

CRITERIO DE ACEITACAO: a entrega traz a regra pre-registrada antes dos numeros, a tabela cruzada
com os IDs por celula, os casos em que a regra foi dificil de aplicar nomeados, e a recomendacao
com o que a sustenta e o que a enfraquece.
