---
id: montagem:T-107:9d41c0b7-3f62-4c8e-a5d1-7b90e2f4a613
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-26
atualizado_em: 2026-08-26
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-107
papel: agente-cientifico
tarefa_sha256: 5b1d8e38c2ec4ec4414a2e4263a53f048aecbc5a99bcd56dd0017742cd43df97
tarefa_contrato_sha256: e3f3bc90787243007b7f1dd148a38d82eed7cb7e4bebcfcbfa6ca4d53bd81750
outbox: [resultado.md]
outbox_opcional: [propostas.md, codigo/estatistica.js, tabelas/ordenacoes.txt]
---

# Plano de contexto minimo — T-107

## Instrucoes

Proposta pelo executor de T-106, confirmada por agente-1 em 2026-08-24. Motivo declarado: medido em RES-T-106 secao 7.2, com `replay.js` sobre a grade secundaria de 21 instantes, `A(1d)`, `A(2d)` e `A(3d)` valem 495x os tres, porque as tres series compartilham o mesmo minimo (0,1h em 24/ago 18:00Z) e o mesmo maximo (49,5h em 25/ago 00:00Z). Tres janelas diferentes com amplitude identica ao decimo nao e medida de janela. NAO promover claim e nao escrever em `legacy/` (a raiz legada, chamada `obsidian/` ate 2026-08-18).

O CRITERIO DE MORTE E O OBJETIVO DE `tarefa.md` NAO ESTAO TRUNCADOS, E ISSO FOI CONFERIDO E NAO SUPOSTO. `OP-138` mede que `propor.js`, funcao `ler`, casa cada campo com regex de UMA linha e descarta continuacao — foi assim que o criterio de T-106 nasceu cortado na preposicao, e a montagem de T-106 teve de suprir o texto integral. Comparei, nesta montagem, o campo `criterio_de_morte` do frontmatter de `research/tarefas/T-107/tarefa.md` com o campo `- morte:` do bloco `tarefa: pre-registrar uma estatistica de selecao de janela robusta a minimo tendendo a zero` de `PROP-T-106` (congelado aqui): sao a MESMA frase, e terminam as duas em "ela nao acrescenta robustez e a tarefa falhou". O mesmo para o objetivo, que termina nos dois em "quando um instante da janela tem espera quase nula". O executor de T-106 escreveu cada campo em uma unica linha fisica de proposito, e a nota ao revisor no topo de `PROP-T-106` diz isso. RESPONDA AO CRITERIO DE `tarefa.md`; ele esta integro. Nao abra oportunidade sobre truncamento: nao houve.

O QUE A TAREFA PEDE, DESEMBRULHADO, PORQUE O CRITERIO DE MORTE NOMEIA DUAS GRADES COM NOMES DIFERENTES DOS QUE OS ARTEFATOS USAM. Sao duas comparacoes, e nenhuma delas e a grade secundaria de 21 instantes: (i) "a mesma grade de RES-T-106" e a GRADE PRIMARIA de RES-T-106 secao 1.3.2 — 12:00Z de 20 a 24/ago, cinco instantes, tratamento primario top-1 movel, que e de onde sai o veredito daquela entrega e a coluna `A(W)` da secao 4; (ii) "os oito pontos de RES-T-047 secao 4" sao as oito projecoes do gargalo `criada` de 12 a 19/ago, e a serie de `media_recente_horas` por `W` nesses oito pontos JA ESTA PUBLICADA em RES-T-072 secao 5, com a amplitude `max/min` por `W` na ultima coluna — aquela coluna E o `A(W)` dos oito pontos, medido antes de `A(W)` ter nome. As duas ordenacoes contra as quais a candidata sera julgada, portanto, ja existem em tabela congelada: nos oito pontos, `A` = 16,6 / 29,9 / 4,4 / 2,9 / 2,9 / 2,4 / 2,4 para `W` = 0,5 / 1 / 2 / 3 / 5 / 7 / 10 (RES-T-072 secao 5); na grade primaria de RES-T-106, `A` = 3,2 / 2,7 / 8,2 / 9,1 / 1,8 / 2,0 / 2,5 (RES-T-106 secao 4). A grade secundaria de 21 instantes NAO esta no criterio de morte; ela e o lugar onde o defeito foi medido (secao 7.2) e pode ser reportada como sensibilidade, nunca como o teste que decide.

O INSTRUMENTO E A TABELA DE DADOS DE T-106 NAO PUDERAM SER CONGELADOS PELA FERRAMENTA, E ISSO E LIMITE MEDIDO, NAO ESQUECIMENTO. Medi nesta montagem, chamando `parseMarkdownFile` diretamente: `research/tarefas/T-106/outbox/codigo/replay.js` devolve `id` **nulo** e `research/tarefas/T-106/outbox/tabelas/varredura_w.txt` devolve `id` **nulo** — artefato de outbox nasce sem front matter. `montar-contexto.js` tem duas portas para o lado `research/`: `researchFrameworkSource`, que exige `id` de front matter igual a entidade pedida, e `artefatoOutboxConcluida`, que aceita por CAMINHO qualquer arquivo sob `research/tarefas/T-NNN/outbox/` desde que a tarefa produtora esteja `concluida`. `research/tarefas/T-106/tarefa.md` traz `estado_operacional: bloqueada` — logo a segunda porta responde `null` e os dois arquivos sao irresoluveis. Isso e o RESIDUO de `OP-174`, encerrada em 2026-08-26 exatamente por ter aberto a primeira porta; o criterio de morte dela proibia explicitamente congelar outbox de tarefa nao concluida, entao o conserto esta certo e o buraco e real. Nao e duplicata: `OP-174` mede `.py`/`.csv` de tarefa CONCLUIDA e esta encerrada; o que sobrou e outbox de tarefa BLOQUEADA. Registre a oportunidade em `outbox/propostas.md` e nao rode `oportunidades.js` — quem cria e o revisor (papel, secao 9.5 e 10).

O REMEDIO DESTA MONTAGEM: A TABELA VAI TRANSCRITA ABAIXO, COM O HASH DA FONTE. A etapa 0 e o unico momento em que percorrer o projeto e autorizado, e foi nela que li `varredura_w.txt`. Transcrevo integralmente, na secao "Dados transcritos", as sete linhas de `W` da grade primaria no tratamento primario e nos dois trechos, com `n` por instante e `media_recente_horas` por instante, mais a grade secundaria. `sha256` da fonte: `cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12` (5.256 B), e do instrumento que a gerou, `replay.js`: `dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a` (7.260 B). Se algum numero da transcricao divergir do que a entrega publica, a divergencia e minha e o parecer tem os dois hashes para prova-la. NAO ABRA `research/tarefas/T-106/outbox/` NA ETAPA 1: o bundle e o mundo, e a transcricao e o que o bundle entrega.

EXECUCAO NAO E NECESSARIA, E NAO ESTA AUTORIZADA. Com as duas ordenacoes de `A(W)` publicadas e a serie por instante transcrita, toda a comparacao do criterio de morte e ARITMETICA sobre numeros ja congelados. Por isso NAO congelei `research/ferramentas/tarefas.js` e NAO autorizo reimplementar o replay: `retrospectiva.js` esta no bundle como LEITURA (a definicao de `LIMIARES`, de `medirVazao` e do gatilho publicado), e nao como programa carregavel — `OP-394` mede que o congelamento nao fecha transitivamente os `require` relativos, e os cinco de `retrospectiva.js` (`metadata`, `tarefas`, `revisao-critica`, `labs`, `oportunidades`) NAO estao aqui. Se voce concluir que precisa medir instante novo, isso e falta de contexto: devolva com ponto-alvo (papel, secao 9), nao reabra o repositorio. O `ground truth` do papel secao 3 se cumpre aqui por RECOMPUTACAO: antes de usar qualquer numero, recompute `A(W)` das duas grades a partir das series por instante e confira contra as duas colunas publicadas. Se a sua recomputacao nao reproduzir `A` = 3,2 / 2,7 / 8,2 / 9,1 / 1,8 / 2,0 / 2,5 na grade primaria, pare: ou a transcricao esta errada ou a sua leitura de `A` esta.

PRE-REGISTRO SOB CONTAMINACAO DECLARADA — LEIA ANTES DE ESCREVER A PRIMEIRA LINHA. Esta tarefa pede para PRE-REGISTRAR uma estatistica, e o bundle entrega os dados contra os quais ela sera julgada. Os dois nao podem ser separados: sem os dados nao ha como responder ao criterio de morte, e com eles o pre-registro deixa de ser cego. Nao esconda isso e nao finja que nao viu. O que se exige, em vez disso, e um pre-registro DERIVADO DE PRINCIPIO e verificavel: (a) escreva a secao 1 do `resultado.md` com a derivacao — qual propriedade de `A(W) = max/min` a torna cega (RES-T-106 secao 7.2 mede: o minimo tende a zero e domina a razao), que propriedade a candidata tem de ter, e por que a candidata escolhida a tem — SEM citar nenhuma ordenacao; (b) declare a predicao (a ordenacao que voce espera em cada grade) e o criterio de morte na forma em que `tarefa.md` o escreveu; (c) tome o `sha256` do arquivo nesse estado, publique-o, e so entao compute. Isso e o que RES-T-106 secao 1.6 fez e o que RC-T-106 elogiou como pre-registro honrado quando deu contra a hipotese do executor. (d) A candidata tem de ser uma estatistica NOMEAVEL e padrao — razao interquartil, razao entre percentis, amplitude logaritmica sobre valores truncados, coeficiente de variacao, razao max/mediana —, definida por formula fechada e sem constante ajustada aos dados. Estatistica com parametro escolhido para produzir a ordenacao desejada e o vicio que este pre-registro existe para impedir, e o registro legado tem o precedente: `R-08` foi retratado em `legacy/brain/.research/RETRACTIONS.md` por "Drift ln(x) + confirmation bias", que e essa mesma anatomia num objeto aritmetico.

O CRITERIO DE MORTE PODE DISPARAR, E DISPARAR E RESULTADO. Ele diz: se a candidata produzir A MESMA ORDENACAO de `W` que `A(W)` NAS DUAS grades, a tarefa falhou. Duas consequencias que voce trata ANTES de olhar. (1) "Mesma ordenacao" precisa de definicao operacional, e escolher a definicao depois de ver o resultado seria escolher depois de ver: declare na secao 1 se ordenacao e a permutacao completa dos sete `W`, se e o `argmax`, ou se e a ordenacao restrita aos `W` admissiveis — e diga por que. Recomendo declarar as tres e reportar as tres, porque assim nenhuma escolha posterior te resgata. (2) A guarda pre-registrada em RES-T-106 secao 1.4 diz que `W` com menos de 3 instantes com `n >= 1` tem `A(W)` NAO COMPUTAVEL: na grade primaria isso reprova `W = 0,5d` (so 2 instantes). RC-T-106 achado 3 mede que RES-T-106 imprimiu esse valor sem marca em duas tabelas. Voce herda a guarda: se usar `W = 0,5d` numa ordenacao, marque-o em TODA tabela onde aparecer, ou reporte a ordenacao com e sem ele. Nos oito pontos a guarda nao reprova ninguem — RES-T-072 secao 5 tem valor nos oito para os sete `W`.

CONFLITO REGISTRADO, E NAO RESOLVIDO POR MIM: A ENTREGA-MAE ESTA SOB PARECER BLOQUEANTE ABERTO E E MUTAVEL. `RC-T-106`, congelado aqui, tem `severidade: bloqueante` e `estado: aberta` contra `RES-T-106`, e `T-106` esta `bloqueada` — nao `concluida`. O menor conserto que o parecer pede altera as secoes 3 e 10 (a causa atribuida a falha), a secao 8.1 (trocar "5" por "7") e as linhas `0,5` das secoes 5 e 8.2 (por a marca da guarda). DUAS DESSAS SAO TABELAS QUE VOCE VAI LER. `OP-336`, aberta, mede exatamente esta permissividade: `montar-contexto.js` congela `.md` de outbox de tarefa nao concluida sem consultar `estado_operacional`. O `sha256` de `RES-T-106` neste bundle e `02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30` (27.801 B) e o de `RC-T-106` e `ba799723c655f8656dc1ed2dab68b97647c8f595c676adf03d3e2cce172cdde4` (18.700 B), tomados em 2026-08-26. CITE SECAO E VALOR em todo numero que vier deles, para que a divergencia futura seja detectavel. Nao julgue `RC-T-106`, nao o conserte, e nao trate os achados dele como ja aceitos: `RC-T-106` achado 1 ataca a CAUSA que RES-T-106 atribui a falha e nao a medicao — e as tabelas que voce usa foram reproduzidas casa a casa pelo revisor, que declara nove tabelas identicas. Isso e o que ha de mais forte a favor dos numeros que voce vai usar, e vem do critico, nao do autor.

`RC-T-106` ACHADO 5 E INSUMO DIRETO, E O PARECER DIZ ISSO COM ESSAS LETRAS. Ele mede que `C1` (piso de amostra por `W`) e inalcancavel por construcao, porque compartilha o piso 10 com o criterio de morte de T-106, que e universal: o primeiro `W` que `C1` reprovaria ja encerrou a tarefa. Consequencia para voce: se a sua candidata for proposta como substituta de `C3` dentro do mesmo criterio `C`, ela herda um `C1` que nunca filtra e um `C3` que nunca seleciona. Voce NAO e obrigado a consertar `C`; e obrigado a declarar se a sua candidata sofre do mesmo, e como.

O ACOPLAMENTO ENTRE FORMA E PARAMETRO ESTA MEDIDO E NAO E SEU PARA DECIDIR. `RES-T-106` secao 8.2 mede que trocar `s = media_recente_horas` por `s = mediana_recente_horas` inverte a ordenacao inteira de `A(W)`: com a media, maximo interior em `3d` (9,1x); com a mediana, monotona ate `7d` (2,5 / 4,5 / 13 / 39 / 78 / 102 / 85x). `RC-T-072`, tambem bloqueante e aberto, propoe a forma mediana como menor conserto. Uma candidata robusta ao minimo pode, ou nao, tornar a selecao invariante a essa troca — se tornar, isso e o resultado mais valioso possivel desta tarefa e tem de ser reportado com numero. NAO julgue `RC-T-072` e nao mexa em `retrospectiva.js`.

ESCOPO E PERMISSOES.

1. CONTEXTO: use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao use rede, nao abra `research/tarefas/T-106/outbox/`. Se faltar fonte, devolva com ponto-alvo — a falta e falha desta montagem, nao sua.
2. EDICAO AUTORIZADA: NENHUMA fora da `outbox/`. Esta tarefa PRE-REGISTRA uma estatistica; nao troca constante, nao edita `retrospectiva.js` (nem comentario), nao toca `research/governanca/`, nao altera oportunidade nem parecer preexistente. `janelaRecenteDias` fica como esta. A troca de `C3` por outra estatistica, se a candidata sobreviver, e decisao de outra tarefa e de outro papel.
3. EXECUCAO: nao rode `retrospectiva.js`, com ou sem `--json`. Ele grava `research/projecoes/retrospectiva-<data>.md` no fim de `main()`, e uma projecao nova seria efeito colateral fora da outbox. Nao rode `replay.js` (esta fora do bundle). Codigo que voce escrever roda so sobre numeros transcritos e vai para `outbox/codigo/estatistica.js`.
4. SAIDA: `outbox/resultado.md` (obrigatoria); `outbox/propostas.md`, `outbox/codigo/estatistica.js` e `outbox/tabelas/ordenacoes.txt` (opcionais e autorizadas). O caminho valido da entrega e `research/tarefas/T-107/outbox/`, e NAO `bundle/outbox/`, que contem apenas o `MANIFESTO.md` da allowlist — `OP-179` mede que as duas ferramentas do fluxo ensinam caminhos diferentes, e o executor de T-072 caiu nisso.
5. CARIMBO DE CLASSE, registro sem acao: `PROP-T-106` declara "classe pretendida: plataforma" para esta proposta e `tarefa.md` traz `classe: pesquisa`. `OP-212` e `OP-443` ja medem que `propor.js confirmar` carimba `pesquisa` por default. Nao corrija e nao abra duplicata.
6. NUNCA: escrever em `legacy/` ou `obsidian/`; promover claim; integrar a propria entrega; confirmar as proprias propostas; criar tarefa ou oportunidade direto (voce PROPOE, papel secao 9.5).

### Dados transcritos — varredura_w.txt de T-106, integral

Fonte: `research/tarefas/T-106/outbox/tabelas/varredura_w.txt`, `sha256 cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12`, 5.256 B, lido nesta montagem. Gerado por `replay.js` (`sha256 dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a`). Nenhum dos dois pode ser congelado pela ferramenta — ver as Instrucoes. A fonte usa ponto decimal; transcrevo com virgula, que e a convencao dos documentos deste repositorio, e nenhum digito muda.

Grade primaria: `12:00Z` de `2026-08-20` a `2026-08-24`, cinco instantes, passo 1 dia. `—` significa `n = 0` naquele instante, isto e, medida ausente e nao zero.

#### primario — top-1 movel (vazao.gargalo); estados: criada / criada / criada / contexto_pendente / contexto_pendente

| W (d) | n por instante | mediana n | cobertura mediana | media_recente_horas por instante | A(W) | n>=1 |
|--:|---|--:|--:|---|--:|--:|
| 0,5 | 6 / 6 / 0 / 0 / 0 | 0 | 0,000 | 0,5 / 1,6 / — / — / — | 3,2x | 2 |
| 1 | 9 / 14 / 6 / 0 / 0 | 6 | 0,059 | 1 / 1,3 / 2,7 / — / — | 2,7x | 3 |
| 2 | 18 / 23 / 20 / 6 / 0 | 18 | 0,198 | 4,6 / 1,2 / 1,7 / 9,8 / — | 8,2x | 4 |
| 3 | 28 / 32 / 29 / 21 / 6 | 28 | 0,287 | 13,7 / 3,2 / 1,5 / 10 / 9,8 | 9,1x | 5 |
| 5 | 36 / 47 / 48 / 44 / 36 | 44 | 0,450 | 15,4 / 11,7 / 8,7 / 12,5 / 12,1 | 1,8x | 5 |
| 7 | 56 / 69 / 56 / 54 / 50 | 56 | 0,554 | 20,8 / 16,8 / 10,5 / 10,2 / 11 | 2x | 5 |
| 10 | 77 / 91 / 88 / 77 / 76 | 77 | 0,871 | 17,7 / 15,2 / 15,7 / 7,2 / 7,3 | 2,5x | 5 |

#### trecho A — estado fixo criada

| W (d) | n por instante | mediana n | cobertura mediana | media_recente_horas por instante | A(W) | n>=1 |
|--:|---|--:|--:|---|--:|--:|
| 0,5 | 6 / 6 / 0 / 0 / 0 | 0 | 0,000 | 0,5 / 1,6 / — / — / — | 3,2x | 2 |
| 1 | 9 / 14 / 6 / 0 / 0 | 6 | 0,059 | 1 / 1,3 / 2,7 / — / — | 2,7x | 3 |
| 2 | 18 / 23 / 20 / 6 / 0 | 18 | 0,198 | 4,6 / 1,2 / 1,7 / 2,7 / — | 3,8x | 4 |
| 3 | 28 / 32 / 29 / 20 / 6 | 28 | 0,287 | 13,7 / 3,2 / 1,5 / 1,7 / 2,7 | 9,1x | 5 |
| 5 | 36 / 47 / 48 / 38 / 29 | 38 | 0,450 | 15,4 / 11,7 / 8,7 / 3,1 / 1,5 | 10,3x | 5 |
| 7 | 56 / 69 / 56 / 53 / 48 | 56 | 0,554 | 20,8 / 16,8 / 10,5 / 10,7 / 8,7 | 2,4x | 5 |
| 10 | 77 / 91 / 88 / 76 / 75 | 77 | 0,871 | 17,7 / 15,2 / 15,7 / 15,8 / 15,7 | 1,2x | 5 |

#### trecho B — estado fixo contexto_pendente

| W (d) | n por instante | mediana n | cobertura mediana | media_recente_horas por instante | A(W) | n>=1 |
|--:|---|--:|--:|---|--:|--:|
| 0,5 | 10 / 5 / 0 / 0 / 0 | 0 | 0,000 | 16,7 / 1,6 / — / — / — | 10,4x | 2 |
| 1 | 15 / 15 / 6 / 0 / 0 | 6 | 0,051 | 15 / 10 / 9,8 / — / — | 1,5x | 3 |
| 2 | 23 / 30 / 21 / 6 / 0 | 21 | 0,179 | 14,8 / 12,5 / 10 / 9,8 / — | 1,5x | 4 |
| 3 | 29 / 38 / 36 / 21 / 6 | 29 | 0,308 | 11,7 / 12,9 / 12,1 / 10 / 9,8 | 1,3x | 5 |
| 5 | 36 / 48 / 50 / 44 / 36 | 44 | 0,400 | 9,5 / 10,2 / 11 / 12,5 / 12,1 | 1,3x | 5 |
| 7 | 56 / 70 / 57 / 54 / 50 | 56 | 0,487 | 6,1 / 7 / 9,7 / 10,2 / 11 | 1,8x | 5 |
| 10 | 78 / 93 / 90 / 77 / 76 | 78 | 0,769 | 4,4 / 5,3 / 6,1 / 7,2 / 7,3 | 1,7x | 5 |

#### grade secundaria (6 em 6h, 20/ago 00:00Z a 25/ago 00:00Z, 21 instantes) — top-1 movel, SO sensibilidade

Nao esta no criterio de morte. Transcrita porque e onde `A(W)` foi medida como cega (RES-T-106 secao 7.2) e porque o executor precisa poder mostrar a candidata sobre o caso que a motivou. Estados por instante: `criada` nos onze primeiros, `contexto_pendente` nos dez ultimos.

| W (d) | media_recente_horas por instante | A(W) | mediana n | n>=1 |
|--:|---|--:|--:|--:|
| 0,5 | 2 / 1,1 / 0,5 / 0,8 / 1,1 / 1,5 / 1,6 / 1,3 / 2,7 / 4 / — / — / — / — / — / — / — / — / — / — / 49,5 | 99x | 3 | 11 |
| 1 | 1,6 / 1,1 / 1 / 1 / 0,8 / 1,2 / 1,3 / 1,4 / 2,1 / 2,7 / 2,7 / 0,1 / — / — / — / — / — / — / — / — / 49,5 | 495x | 6 | 13 |
| 2 | 11,5 / 9,3 / 4,6 / 3,6 / 1 / 1,2 / 1,2 / 1,2 / 1,4 / 1,6 / 1,7 / 7,6 / 6,1 / 9,5 / 9,8 / 0,1 / — / — / — / — / 49,5 | 495x | 16 | 17 |
| 3 | 19,2 / 14,7 / 13,7 / 11,7 / 6,5 / 5,7 / 3,2 / 2,8 / 1,4 / 1,5 / 1,5 / 12 / 12,1 / 10,7 / 10 / 7,6 / 6,1 / 9,5 / 9,8 / 0,1 / 49,5 | 495x | 28 | 21 |
| 5 | 16,1 / 16,3 / 15,4 / 13,6 / 13 / 11,7 / 11,7 / 10,9 / 10,1 / 8,7 / 8,7 / 11 / 11,7 / 11,7 / 12,5 / 13,1 / 14,1 / 12,7 / 12,1 / 12 / 24,3 | 2,8x | 44 | 21 |
| 7 | 22,9 / 21,6 / 20,8 / 19,2 / 18,4 / 16,8 / 16,8 / 15,1 / 9,9 / 10,5 / 10,5 / 9,7 / 9,8 / 10,2 / 10,2 / 10,4 / 10,6 / 11 / 11 / 11 / 20,8 | 2,4x | 56 | 21 |
| 10 | 19,1 / 18,1 / 17,7 / 16,7 / 16,1 / 15,2 / 15,2 / 14,7 / 14,4 / 15,7 / 15,7 / 6,3 / 7 / 7,2 / 7,2 / 7,2 / 7,2 / 7,3 / 7,3 / 7,5 / 16,6 | 3x | 78 | 21 |

#### n por instante da grade secundaria, para quem precisar da guarda

| W (d) | n por instante |
|--:|---|
| 0,5 | 3 / 7 / 6 / 7 / 8 / 9 / 6 / 3 / 6 / 3 / 0 / 0 / 0 / 0 / 0 / 0 / 0 / 0 / 0 / 0 / 15 |
| 1 | 4 / 7 / 9 / 14 / 14 / 16 / 14 / 12 / 12 / 6 / 6 / 3 / 0 / 0 / 0 / 0 / 0 / 0 / 0 / 0 / 15 |
| 2 | 16 / 20 / 18 / 20 / 18 / 23 / 23 / 26 / 26 / 22 / 20 / 15 / 11 / 7 / 6 / 3 / 0 / 0 / 0 / 0 / 15 |
| 3 | 25 / 26 / 28 / 33 / 30 / 36 / 32 / 32 / 30 / 29 / 29 / 34 / 31 / 24 / 21 / 15 / 11 / 7 / 6 / 3 / 15 |
| 5 | 36 / 34 / 36 / 41 / 43 / 47 / 47 / 49 / 51 / 48 / 48 / 50 / 47 / 47 / 44 / 42 / 39 / 37 / 36 / 34 / 46 |
| 7 | 51 / 54 / 56 / 61 / 64 / 69 / 69 / 69 / 62 / 56 / 56 / 57 / 56 / 54 / 54 / 53 / 52 / 50 / 50 / 50 / 62 |
| 10 | 71 / 75 / 77 / 82 / 85 / 91 / 91 / 94 / 97 / 88 / 88 / 88 / 79 / 77 / 77 / 77 / 77 / 76 / 76 / 73 / 78 |

## Portao de precedencia

Busca por constante e termo tecnico exato, e nao por tema, sobre `legacy/brain/REGISTRY.md` (34.058 caracteres) e `legacy/brain/.research/RETRACTIONS.md` (2.432 caracteres), contando ocorrencias literais em minusculas por script, em 2026-08-26. Termos e contagens no par (REGISTRY, RETRACTIONS): `amplitude` 0 e 0; `max/min` 0 e 0; `razao max/min` 0 e 0; `estatistica de selecao` 0 e 0; `selecao de janela` 0 e 0; `janelarecentedias` 0 e 0; `media_recente_horas` 0 e 0; `a(w)` 0 e 0; `ordenacao` 0 e 0; `kendall` 0 e 0; `tau de kendall` 0 e 0; `spearman` 0 e 0; `interquartil` 0 e 0; `razao interquartil` 0 e 0; `iqr` 0 e 0; `quartil` 0 e 0; `percentil` 0 e 0; `winsoriz` 0 e 0; `log-amplitude` 0 e 0; `coeficiente de variacao` 0 e 0; `desvio padrao` 0 e 0; `robusta` 0 e 0; `estimador robusto` 0 e 0; `outlier` 0 e 0; `minimo tendendo a zero` 0 e 0; `mediana` 0 e 0; `dispersao` **2 e 1**.

As tres ocorrencias de `dispersao` vao registradas por leitura conservadora, e NAO sao colisao de objeto. `REGISTRY.md:150` e `:152` sao `C-030` ("Simpson Paradox: faixa [0,10M] infla dispersao") e `C-032` ("Dispersao decresce monotonicamente com H"), claims CONFIRMADOS sobre dispersao de gaps de primos; `REGISTRY.md:228` e `RETRACTIONS.md:11` sao as duas copias de `R-08` ("disp_min = 1-6/pi^2 = 0.3921"), claim RETRATADO em 16/mai por "Drift ln(x) + confirmation bias". Objeto diferente — os tres sao enunciados aritmeticos sobre a distribuicao de primos, e T-107 e uma estatistica de selecao de parametro de alarme de fluxo —, entao NAO ha precedencia a respeitar, e a tarefa nao afirma novidade cientifica nem pede promocao de claim.

O que o registro carrega e metodologico e vale para esta tarefa, e por isso esta nas Instrucoes: `R-08` foi retratado por escolher uma medida de dispersao que confirmava a hipotese de quem a escolheu. T-107 vai escolher uma medida de dispersao. E a mesma anatomia, num objeto diferente, e e a razao de a alinea (d) do pre-registro exigir estatistica nomeavel e sem constante ajustada.

O resultado negativo dos outros vinte e cinco termos e artefato da lista (`OP-074`, `OP-093`, `OP-253`): a lista foi montada a partir do objetivo, do criterio de morte e dos nomes de estatistica que a candidata plausivelmente usaria. Ausencia de precedente nao prova originalidade. `OP-093` mede que a varredura cobre unicode e ASCII mas nao LaTeX; aqui nao ha simbolo matematico em jogo — os termos sao palavras e nomes de constante —, entao a lacuna de LaTeX nao alcanca esta varredura.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| RES-T-106 | research/tarefas/T-106/outbox/resultado.md | 02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30 | secao 1.4: o criterio C e a guarda de 3 instantes que a candidata herda; secao 4: a coluna A(W) da grade primaria, uma das duas ordenacoes do criterio de morte; secao 7.2: a medicao que criou T-107; secao 8.2: A(W) sob a forma mediana. MUTAVEL — T-106 esta bloqueada sob parecer aberto |
| RC-T-106 | research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md | ba799723c655f8656dc1ed2dab68b97647c8f595c676adf03d3e2cce172cdde4 | parecer bloqueante ABERTO contra a entrega-mae: achado 5 e insumo direto de T-107; achado 3 obriga a marca da guarda; e a reproducao casa a casa das nove tabelas, que e o que sustenta os numeros que T-107 usa |
| PROP-T-106 | research/tarefas/T-106/outbox/propostas.md | cb0b6cea2a9d76ebe31669d6c9f858d94fbc4d53394d37aa9cd0e6a3622c40c8 | o texto integral da proposta que virou T-107, contra o qual conferi que tarefa.md NAO esta truncada (OP-138); e a decisao de agente-1 que a confirmou |
| RES-T-072 | research/tarefas/T-072/outbox/resultado.md | 3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f | secao 5: a serie de media_recente_horas por W nos OITO PONTOS e a coluna de amplitude max/min, que E o A(W) dos oito pontos — a segunda ordenacao do criterio de morte; secao 2: os oito T ajustados e o ground truth do replay |
| RC-T-072 | research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md | bfb7da09fbbb1de04a2635dcb480d6f082b739030121d075dac5cb96edcd7ddf | parecer bloqueante ABERTO que propoe a forma mediana: e a troca de forma sob a qual a ordenacao de A(W) se inverte, e o eixo em que a candidata pode ou nao ser invariante |
| RES-T-047 | research/tarefas/T-047/outbox/resultado.md | 80399416c8c55347f70d5fd7ced6811af276c1385d3b370ec1f8e5b411921155 | secao 4 define, com fonte e linha por valor, os oito pontos que o criterio de morte nomeia |
| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | 5a7696111a43f2531a65bfa434fe5aa2a24c564095711bae9c216315c068ca90 | LEITURA, nao alvo e nao programa: a definicao de LIMIARES, de medirVazao e do gatilho publicado, que e o que media_recente_horas significa. NAO carregavel — OP-394, os cinco require relativos estao fora do bundle |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 3e7aa07685b9de1f791253e7af6d38dde40dc666c552691bf5dbb7d77562a403 | papel integral do executor, porque bundle/papel.md e apenas ponteiro (OP-143) |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/tarefas.js | congelado no bundle de T-106 porque la o replay tinha de ser escrito. Aqui NAO: a comparacao do criterio de morte e aritmetica sobre series ja publicadas e transcritas, e congelar o insumo do replay convidaria a reimplementa-lo e a medir instante novo, que e outra tarefa. Se o executor concluir que precisa medir, isso e devolucao com ponto-alvo e nao leitura extra |
| research/ferramentas/metadata.js, lease.js, papeis.js, propor.js, revisao-critica.js, labs.js, oportunidades.js | os require relativos de retrospectiva.js e tarefas.js. Excluidos porque retrospectiva.js entra como LEITURA e nao como programa; fechar a transitividade (OP-394) custaria a cadeia inteira de ferramentas para um arquivo que ninguem vai executar |
| research/projecoes/ (nove retrospectivas, 12 a 21/ago sem 17/ago) | os oito pontos de RES-T-047 secao 4 estao tabulados com fonte e linha na propria RES-T-047, e a serie de janela por W neles esta em RES-T-072 secao 5 — as duas congeladas aqui. Nenhuma projecao publicada tem coluna media_recente_horas (medido em RES-T-106 e reconferido pelo revisor em RC-T-106: zero ocorrencias em nove arquivos), entao elas nao acrescentam a grandeza que T-107 ordena. Excluidas por redundancia declarada, e nao por esquecimento — foi a omissao SILENCIOSA de projecao que OP-367 mediu contra a montagem de T-072 |
| research/oportunidades/OP-138, OP-174, OP-179, OP-212, OP-251, OP-336, OP-373, OP-394, OP-443 | achados de processo, todos resumidos nas Instrucoes com o que o executor precisa fazer a respeito e com o numero que os sustenta. Congelar nove integrais convidaria a reconciliar defeito de fluxo alheio, que nao e esta tarefa |
| research/tarefas/T-105 | tarefa irma de T-106, criada da mesma decisao. Nao toca a estatistica de selecao de janela |
| research/tarefas/T-106/bundle/ | copia congelada mais antiga das mesmas fontes (RES-T-072, RC-T-072, RES-T-047 com os mesmos sha256, e retrospectiva.js e tarefas.js com sha256 JA DIVERGENTES do vivo). Usar as vivas evita servir dois hashes do mesmo arquivo no mesmo bundle |
| research/migracao/propriedade.md | nenhuma das oito entidades deste bundle aparece no manifesto de propriedade, conferido por busca literal por RES-T-106, RC-T-106, PROP-T-106, RES-T-072, RC-T-072, RES-T-047, retrospectiva e T-107 (zero linhas). Ele e lido para validar a montagem e nao e fonte desta tarefa |
| legacy/ | nenhuma fonte legada e necessaria: o objeto e uma estatistica de selecao de parametro de alarme de fluxo, nao corpus. A varredura de precedencia leu REGISTRY.md e RETRACTIONS.md e o resultado esta na secao acima |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| research/tarefas/T-106/outbox/tabelas/varredura_w.txt | a tabela com a serie por instante de todas as grades. parseMarkdownFile devolve id nulo (artefato de outbox nasce sem front matter) e artefatoOutboxConcluida recusa porque T-106 esta bloqueada e nao concluida. Residuo de OP-174, que foi encerrada consertando o caso concluida e proibindo por criterio de morte o caso mutavel. SUPRIDA por transcricao integral acima, com sha256 cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12 |
| research/tarefas/T-106/outbox/codigo/replay.js | o instrumento que gerou a tabela acima, e cuja gravacao na outbox foi o conserto que RC-T-072 achado 3 pediu e que OP-251 ampliou a allowlist para permitir. Irresoluvel pela mesma causa. NAO suprida, e nao precisa ser: esta montagem nao autoriza medir instante novo. O ciclo que OP-251 abriu — gravar o instrumento para o proximo reusar — nao fecha enquanto a tarefa produtora estiver bloqueada |
| serie de media_recente_horas em qualquer instante posterior a 25/ago 00:00Z | so existe por replay, e replay nao esta autorizado nesta tarefa. A candidata e julgada nas duas grades que o criterio de morte nomeia, ambas historicas e congeladas |
| serie de vazao.paradas filtrada por estado ao longo do tempo | herdada de RES-T-047 secao 5, RES-T-072 secao 12 item 5 e RES-T-106 limitacao 4. Continua nao resolvida em todas as montagens desta linhagem, e nao alcanca o objeto de T-107 |
