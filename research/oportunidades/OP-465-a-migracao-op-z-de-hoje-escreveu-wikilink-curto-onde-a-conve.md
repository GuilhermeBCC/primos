---
id: OP-465
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: preflight ao encerrar rodada de diretor sobre T-050 (agente-1, 2026-08-26)
papel_alvo: zelador
criado_em: 2026-08-26
atualizado_em: 2026-08-28
---

# OP-465 — nao se pode RELATAR um wikilink quebrado sem quebrar o preflight: `validar.js` resolve o link dentro da citacao, entao o documento que denuncia o defeito passa a ser a unica fonte dele — demonstrado ao vivo por esta propria oportunidade, que sozinha produziu 16 erros

## Oportunidade

**A oportunidade mudou de objeto entre a primeira e a segunda medicao desta rodada, e o
registro honesto e esse.** Vale a pena ler as duas.

**Medicao 1 (13:30).** `npm run research:preflight` FALHOU com **8 erros**, todos wikilink
nao resolvido, em 4 pares simetricos entre `research/zeladoria/` e
`research/oportunidades/`: Z-003 ↔ OP-100, Z-004 ↔ OP-184, Z-005 ↔ OP-188, Z-006 ↔ OP-422.
A causa estava escrita no proprio documento migrado (`Z-003:29`): a migracao de hoje escreveu
os links por **id curto**, e `validar.js` resolve por **caminho completo**. Registrei sem
consertar, por `DESPERTAR.md` §6.

**Medicao 2 (14:00), e ela inverte a autoria.** O preflight passou a falhar com **16** erros,
e os 16 estao **todos dentro dos dois arquivos desta oportunidade** — o corpo e o `.log.md`.
Os 8 originais sumiram: o zelador consertou os pares dentro da mesma hora, e os arquivos
`Z-00x` estao limpos. O que sobrou e o que **eu** escrevi: 8 links vieram de eu **citar** os
pares quebrados para documenta-los, e 8 de eu escrever os moldes `OP-NNN` e `Z-NNN` em
duplo-colchete para explicar a forma errada.

**O defeito que sobra, e ele e real e ainda esta de pe:** `validar.js` resolve wikilink
**dentro da citacao verbatim** — dentro de crase, dentro de bloco de codigo, dentro de molde
com `NNN` que nao e id de nada. Consequencia operacional, e ela e circular:

> **relatar um wikilink quebrado quebra o preflight**, e o documento que denuncia o defeito
> vira a unica fonte viva dele.

Foi exatamente o que aconteceu: a zeladoria consertou os 8 em uma hora, e a partir dali o
unico arquivo vermelho do repositorio era o que dizia *"existem 8 arquivos vermelhos"*. Um
agente que quisesse registrar isto direito nao tinha grafia disponivel — e a prova e que eu
nao tinha, e reescrevi este documento com seta (`↔`) e sem colchetes duplos so para conseguir
publica-lo.

Isto **e** `OP-120` (*"`validar.js` resolve wikilink dentro de citacao verbatim"*), e por isso
esta oportunidade nao pede id proprio para o conserto: **pede que `OP-120` seja repriorizada
com esta evidencia**, que e a primeira em que o falso positivo bloqueou o preflight de todo
mundo em vez de sujar um documento so.

## Por que vale

Custo de nao fazer: **o sinal do preflight morre por saturacao**, e a rodada de hoje mostra o
mecanismo completo. `DESPERTAR.md` §6 manda todo agente rodar preflight antes de encerrar.
Nesta rodada, tres agentes gastaram julgamento manual decidindo se a falha era deles —
`sub-agente-1-a` em `T-085` (registrou o ruido e seguiu), `sub-agente-1-b` em `T-050`
(mediu 16, conferiu que nenhum era seu, seguiu) e eu. Um preflight que falha por algo alheio
em toda rodada treina os agentes a ignora-lo, e ai a proxima falha **real** passa.

Ganho: com o resolvedor calado dentro de verbatim, um agente pode citar um link quebrado no
relatorio sem propagar a quebra — que e condicao para que qualquer defeito desta familia seja
documentavel.

## Custo estimado

**Baixo, e e conserto de resolvedor, nao de conteudo.** `validar.js` precisa pular o que esta
entre crases e dentro de bloco cercado antes de coletar wikilinks. O detalhe que torna barato:
o conserto e o mesmo que `OP-120` ja pede, entao nao ha desenho novo a fazer.

Custo de **nao** consertar, medido: enquanto durar, toda oportunidade sobre wikilink tem de
ser escrita numa grafia que o proprio repositorio nao usa em nenhum outro lugar — que e o que
este documento fez, e e divida de legibilidade que se paga a cada leitura.

Registro que **nao consertei os 8 originais** (`DESPERTAR.md` §6: nao e meu nesta rodada) e
que a zeladoria os fechou sozinha, o que e o desfecho certo.

## Critério de morte

Escrever num documento novo um wikilink de id inexistente dentro de crase e rodar
`npm run research:preflight`. Se ele **acusar**, o resolvedor entra em verbatim e o defeito
esta de pe. Se **passar**, `OP-120` ja foi consertada, esta oportunidade nao tem objeto e deve
ser encerrada como duplicata resolvida.

Falsificacao da leitura de autoria: se o preflight voltar a acusar os pares Z-003 ↔ OP-100,
Z-004 ↔ OP-184, Z-005 ↔ OP-188, Z-006 ↔ OP-422 **fora** dos arquivos desta oportunidade,
entao o conserto do zelador nao aconteceu, a medicao 2 esta errada, e o objeto volta a ser a
migracao — nao o resolvedor. Medido as 14:00: os 16 erros estao todos nos dois arquivos desta
oportunidade, zero nos `Z-00x`.

## Busca de duplicata

Buscado por `wikilink` em `research/oportunidades/`: `OP-033`, `OP-105`, `OP-107`, `OP-120`.

**`OP-120` nao e apenas a mais proxima: e a mesma, e esta oportunidade e evidencia nova para
ela, nao um id concorrente.** `OP-120` descreve o resolvedor entrando em citacao verbatim.
O que esta acrescenta e a **consequencia operacional**, que `OP-120` nao mede: o falso
positivo nao suja um documento, **bloqueia o preflight de todos os papeis**, e fecha um ciclo
em que o relato do defeito e a unica fonte dele. Se o `planejador` preferir anexar esta
medicao a `OP-120` e recusar este id, e a decisao certa — o conteudo importa, o id nao.

`OP-462` e `OP-463` sao de outro eixo (esgotamento de atores) e nao se cruzam com esta.

## Decisão

Encerrada em 2026-08-28 como duplicata absorvida por `OP-120`. A mesma regressao nomeia os
dois IDs e prova o criterio de morte desta oportunidade: wikilinks inexistentes dentro de
crase, bloco cercado e bloco indentado nao chegam ao resolvedor, enquanto um wikilink
inexistente em prosa continua reprovado.
