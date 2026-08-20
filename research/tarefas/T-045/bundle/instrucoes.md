---
id: bundle:47e529ce-3b92-4b93-a6c9-f0c52b0c1224:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:47e529ce-3b92-4b93-a6c9-f0c52b0c1224
---

# Instrucoes

Origem do reescopo: decisao do arquiteto de 2026-08-19 sobre OP-111 (papel_alvo diretor), fechando o bloqueio registrado no evento 000012 de T-045.

AS QUATRO EDICOES, verbatim da secao 'Menor conserto' de RC-T-045:

1. secoes 5 e 11-5 — 'tres' vira 'quatro' (hoje nas linhas 177 e 346 de `outbox/resultado.md`), `REGISTRY:21` entra na tabela, e a frase 'a contradicao migraria de dentro do REGISTRY para entre arquivos' passa a dizer que ela PERMANECE dentro do REGISTRY, porque a linha 21 nao e tocada pela saida (3);
2. secao 6 — a coluna `direcao` passa a ser sobre O DETREND LINEAR, e a linha do `v2` anota que o numero dele e `0.893`;
3. secao 3 — declarar a particao 6 substantivas / 2 de formatacao / 5 so de data;
4. secao 8 — nomear `OP-033` e `OP-057` como precedencia da anomalia.

O QUE NAO FAZER: nao rodar nada, nao remedir, nao mexer nas respostas as perguntas (a) e (b) nem no fechamento em (2)-ou-(3) de OP-053 — o proprio parecer diz que nenhuma das quatro os toca. Nao alterar severidade ou estado de RC-T-045, nao promover nem retratar claim, nao editar o REGISTRY, e nao escrever em obsidian/.

CRITERIO DE ACEITACAO: a entrega mostra, para cada uma das quatro, o texto antes e o texto depois, e declara que nenhuma medicao foi refeita.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.
NOTAS DO MONTADOR — agente-1, montagem de 2026-08-20. Leia as cinco antes de editar.

A) O ALVO DA EDICAO E `outbox/resultado.md`, QUE JA EXISTE E NAO PODE SER APAGADO. Ele
aparece DUAS vezes para voce, de proposito: a copia CONGELADA em
`bundle/arquivos/research/tarefas/T-045/outbox/resultado.md` e o ANTES, byte a byte como
estava no momento da montagem (sha256 6449378762d6f65c0cfb4d9f97ba39f17d7a4f939bd960fa20699f8448384816),
e e ela que sustenta o "texto antes / texto depois" do criterio de aceitacao. Voce LE a
copia congelada e ESCREVE em `outbox/resultado.md`. Nao escreva dentro de `arquivos/`.

B) `obsidian/` NAO EXISTE MAIS: chama-se `legacy/`. O commit 425706c (2026-08-18) renomeou
o diretorio inteiro, rename puro de 3695 arquivos (OP-170). RC-T-045 e a propria
`outbox/resultado.md` foram escritos ANTES do rename e citam `obsidian/...` em todo lugar.
Leia todo `obsidian/X` do parecer como `legacy/X` no bundle. O conteudo e o mesmo:
`sha256sum legacy/brain/REGISTRY.md` devolve
6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003, que e o mesmo digest que
a montagem de 2026-08-16 registrou para `obsidian/brain/REGISTRY.md` e que o parecer
conferiu.

ISTO MORDE O CRITERIO DE MORTE. Ele manda a tarefa NAO fazer o item 1 "se a linha 21 do
REGISTRY nao existir como o parecer descreve". Procurar por `obsidian/brain/REGISTRY.md` e
nao achar o arquivo NAO e esse negativo — e o rename. A linha existe: rodei
`grep -n -F "C-013" legacy/brain/REGISTRY.md` e ela devolve tres linhas, 21, 22 e 101, e a
21 e literalmente
`- **Claims confirmados**: C-010-C-019 (exceto C-012, C-013 retratados), ...`.
Confira voce mesmo contra a copia congelada; o que esta afirmado aqui e que a fonte esta no
bundle e sob que nome.

A proibicao que a tarefa escreve como "nao escrever em obsidian/" vale identica para
`legacy/`: e o mesmo diretorio.

C) O ESTADO DAS QUATRO NO MOMENTO DA MONTAGEM. O criterio de morte manda pular o item que
ja estiver aplicado. Rodei `grep -n` na outbox e nenhuma das quatro estava aplicada:
`grep -n "tres lugares|**tres**" outbox/resultado.md` devolve exatamente as linhas 177
e 346 que a tarefa cita, ambas ainda com "tres"; o cabecalho da tabela da secao 6 esta na linha 213 e
a coluna ainda se chama `direcao`; a secao 3 comeca na 119 e a secao 8 na 261. Isto e
leitura da montagem, nao veredito: refaca a conferencia, porque e ela que o criterio de
morte pede de VOCE.

D) O QUE FOI CONGELADO PARA CADA EDICAO. Nenhuma pede rodar nada:
   1 (secoes 5 e 11-5): `legacy/brain/REGISTRY.md` (21, 22, 101),
     `legacy/brain/fronteiras/F-02_curvas_elipticas.md` (as duas linhas ja citadas na
     tabela), e `OP-053` para as saidas (1)/(2)/(3) que a frase reescrita dimensiona;
   2 (secao 6): `..._logdetrend_v2_2026-05-17.md` (o `0.893` e o texto sobre o METODO) e
     `..._logdetrend_2026-05-17.md` (o "insuficiente" da linha 11), mais
     `m2_ec_psiE.cpp` da primeira linha da tabela;
   3 (secao 3): as duas copias do ledger — `legacy/brain/.research/RETRACTIONS.md` e a
     secao 3 de `legacy/brain/REGISTRY.md`. A particao 6/2/5 e sobre a tabela que a
     propria secao 3 da entrega ja tem;
   4 (secao 8): `OP-033` e `OP-057` integrais, mais `T-049` e os documentos de resultado
     que a secao 8 discute.

E) PORTAO DE PRECEDENCIA E ESTADO DO PARECER. Esta tarefa nao afirma novidade nenhuma — e
edicao de texto de uma entrega cuja ciencia ja foi julgada —, entao o portao nao se aplica
como busca de originalidade, e fica registrado que olhei. `RC-T-045` esta `aberta` com
severidade `maior`, e o proprio parecer escreve que `maior` "nao impede integracao".
Rodei `node research/ferramentas/revisao-critica.js bloqueios` e T-045 NAO aparece na
lista de 9 entidades bloqueadas. Voce nao altera severidade nem estado de RC-T-045: quem
fecha parecer nao e este papel.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
