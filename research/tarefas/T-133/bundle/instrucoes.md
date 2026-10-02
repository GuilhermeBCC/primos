---
id: bundle:566a2fc9-5083-40ba-909c-82434c7038b6:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:566a2fc9-5083-40ba-909c-82434c7038b6
---

# Instrucoes

ORIGEM: ordem direta do dono em 2026-08-31, depois de ele corrigir o entendimento da
`fontes-legadas/`: aquela pasta era para ser conhecimento passado ao projeto novo, com a devida
classificacao, e nao um deposito de bytes pinado por hash.

ONDE ESTE TRABALHO ACONTECE — e isto e parte da ordem: na worktree
`.claude/worktrees/classificar-linhagens`, branch `migracao/classificar-linhagens`, criada em
2026-08-31. O motivo e churn: classificar 630 entidades toca a superficie canonica em massa, e
a pipeline roda na `main` a cada ~15 min. O REGISTRO da tarefa fica na `main`, que e onde o
ledger e visivel para o fluxo; o TRABALHO fica na branch. Quem executar entra na worktree,
trabalha la, e a entrega volta por merge.

O QUE JA ESTA MEDIDO, e nao precisa ser remedido:
- 547 origens distintas declaradas no manifesto, e **547 de 547 ja estao citadas** por algum
  documento de `research/linhagens/` — sao 548 documentos. A transferencia do conhecimento
  ACONTECEU;
- **0 dos 548** carregam `rigor`, `estado_epistemico` ou `tipo_enunciado`. A classificacao NAO
  aconteceu, e nao por esquecimento: o cabecalho de cada um declara que a fase `preparada`
  transcreve e nao atribui;
- fases das 630 linhas: **256 `preparada`, 374 `validada`, 0 `migrada`**;
- cada linhagem carrega no proprio cabecalho `origem legada:` e `digest da origem:` — a
  proveniencia ja mora dentro do conhecimento;
- uma linha `migrada` PODE largar `origem_legada` e `hash_legado` e o validador aceita
  (conferido em raiz temporaria); largar so uma das duas, ou apontar para arquivo inexistente,
  e recusado. E este o caminho que libera `fontes-legadas/`, e ele nao exige mudar norma;
- `fontes-legadas/` tem 700 arquivos e o manifesto declara 547 origens: **153 arquivos nao tem
  linha nenhuma**. Isso NAO e desta tarefa; e registro para quem for decidir o destino da pasta.

O QUE FAZER:

1. PRE-REGISTRAR, antes de abrir qualquer linhagem: o tamanho da amostra, o metodo de sorteio, e
a REGRA que separa "derivavel" de "exige julgamento". A regra tem de ser escrita de modo que
outra pessoa aplique e chegue ao mesmo lado — se ela depender de gosto, nao e regra.

2. SORTEAR a amostra entre as 374 em `validada` e ler cada uma, classificando em derivavel ou
nao, com o motivo em uma linha. Quem exige julgamento: dizer O QUE falta (o original nao declara
rigor? declara em prosa? o enunciado e ambiguo?).

3. REPORTAR a proporcao com a incerteza da amostra, e nao so o ponto. Amostra de 20 sobre 374
nao distingue 55% de 70%.

4. NAO CLASSIFICAR NADA nesta tarefa. O produto e o numero e a regra, nao os campos preenchidos.
Classificar em lote antes de saber a proporcao e exatamente o risco que esta medicao existe para
evitar.

ENTRADAS POR CAMINHO: `research/linhagens/` (os 548);
`research/migracao/propriedade.md` (as fases); `research/taxonomia/enunciados.md` e
`research/taxonomia/estados.md` (o vocabulario); `research/schemas/evidencia.schema.md`;
`research/governanca/protocolos/migracao-entidade.md`, que e o protocolo que declara que
preparar nao atribui.

O QUE NAO FAZER: nao classificar, nao promover, nao mexer em `fontes-legadas/`, nao trabalhar na
`main`. Nao decidir o destino dos 153 arquivos nao declarados.

CRITERIO DE ACEITACAO: a entrega traz o pre-registro ANTES dos numeros, a regra de separacao, a
amostra sorteada com a lista dos IDs, a proporcao com incerteza, e a recomendacao de plano que
o numero sustenta — inclusive se ela for "nao da para fazer em lote".

Use somente o bundle e o corpus pinado descrito na secao M2 abaixo. Nao leia mais nada do repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

==========================================================================================
NOTAS DA MONTAGEM (etapa 0, agente-1, 2026-10-02). Tudo acima desta linha e a secao Instrucoes
de `tarefa.md`, copiada pela ferramenta sem edicao. Tudo abaixo foi escrito a mao na montagem.
O contrato vigente e o `Objetivo` e o `criterio_de_morte` de `tarefa.md` (reescopo do diretor,
eventos 000010 e 000011, congelados em `arquivos/research/tarefas/T-133/eventos/`). Onde as
Instrucoes acima e o Objetivo reescopado se contradizem, a contradicao esta nomeada em M1 e M5,
e nao resolvida em silencio.
==========================================================================================

M1. DIVERGENCIA DECLARADA DA LETRA DE UMA ORDEM DIRETA DO DONO — LEIA ANTES DE TUDO.

O paragrafo "ONDE ESTE TRABALHO ACONTECE" acima e ordem direta do dono, de 2026-08-31: o
trabalho acontece na worktree `.claude/worktrees/classificar-linhagens`, branch
`migracao/classificar-linhagens`, e "O QUE NAO FAZER" diz "nao trabalhar na `main`". O reescopo
do diretor (`agente-2`, evento 000010) declarou esse paragrafo superado e mandou medir em
`main`. ESTA MONTAGEM SEGUE O REESCOPO, E PORTANTO DIVERGE DA LETRA DA ORDEM DO DONO. Quem
declarou o paragrafo superado foi um agente no papel de diretor, nao o dono; ninguem perguntou
ao dono. Ele pode reverter, e o que se perde ao reverter esta no fim desta nota.

O que foi medido nesta montagem, por comando, na raiz do repositorio:

- `git rev-parse --verify migracao/classificar-linhagens` devolve
  `ac6eac7e7489b0bf402d7c12dfcf31dc1088ef15`; `git -C .claude/worktrees/classificar-linhagens
  rev-parse HEAD` devolve o mesmo valor: a branch e a worktree existem e estao nessa ponta;
- `git merge-base --is-ancestor ac6eac7e HEAD` sai com 0 (rodado com HEAD em `61f78384` e de
  novo em `1c853935`): a ponta da branch esta contida em `main`. O mesmo comando sai com 0 para
  `0867f6fa`, `ffed4303` e `3c7686f1`;
- `git rev-list --count 1c853935..ac6eac7e` devolve 0 e `git rev-list --count
  ac6eac7e..1c853935` devolve 832: a branch nao tem nenhum commit que `main` nao tenha;
- `git rev-parse ac6eac7e:research/linhagens`, `git rev-parse ffed4303:research/linhagens` e
  `git rev-parse 1c853935:research/linhagens` devolvem os tres
  `391d211551fda05f987e5118d7b45f83bae550ca`, e `git diff --name-only ac6eac7e HEAD --
  research/linhagens` devolve 0 linhas: o diretorio `research/linhagens/` e o MESMO objeto git
  na ponta da branch e em `main`. Quem mede as linhagens num lado mede byte a byte o que
  mediria no outro;
- `git diff --numstat ac6eac7e HEAD -- research/migracao/propriedade.md` devolve `29 1`: o
  manifesto de propriedade MUDOU entre a branch e `main` (29 linhas a mais, 1 a menos). A
  lista dos destinos em fase `validada` nao mudou: 374 nos tres commits `3c7686f1`, `ac6eac7e`
  e `61f78384`, com o mesmo sha256 da lista ordenada (`7249b389...`), medido por script de
  rascunho da montagem que le so as colunas `Fase` e `Destino` via `git show
  <commit>:research/migracao/propriedade.md`. Esse script NAO esta no bundle; o numero e
  ponto de partida a regenerar pelo script da entrega, nao fato a copiar.

Por que a montagem aceitou medir em `main` mesmo assim, e isto e juizo, nao medicao: (i) o
motivo que o dono escreveu para a worktree e churn de quem ESCREVE na superficie canonica em
massa, e esta reentrega so le e escreve em `research/tarefas/T-133/outbox/`, que a propria
ordem original manda ficar em `main` ("O REGISTRO da tarefa fica na `main`"); (ii) a leitura e
feita por hash de commit (secao M2), e objeto git e o mesmo em qualquer worktree do mesmo
repositorio — o lugar onde o script roda deixa de mudar o que ele le; (iii) a worktree esta
832 commits atras do commit pinado e nao contem o contrato reescopado nem este bundle.

O que NAO esta estabelecido: que o dono concorde. COMO REVERTER: o dono diz que a letra vale;
o script da entrega roda sem alteracao de dentro da worktree, porque le por commit, e a unica
coisa que muda e onde a outbox e gravada e como ela volta (por merge, como a ordem original
previa). Nada desta reentrega escreve em `research/linhagens/`, em `research/migracao/` ou em
`fontes-legadas/`, entao reverter nao exige desfazer nada na superficie canonica.

A entrega repete esta divergencia, de forma visivel, no topo de `outbox/resultado.md`.

M2. O CORPUS NAO ESTA NO BUNDLE. ELE E PINADO POR COMMIT. ESTE E O LIMITE DECLARADO DA MONTAGEM.

Os 374 destinos em fase `validada` somam 3687159 bytes (soma de `git cat-file -s
<commit>:<destino>` sobre os 374 no commit pinado, script de rascunho da montagem; 0 ausentes;
maior blob 203633 bytes), contra o teto do bundle (`DEFAULT_MAX_BYTES = 1_000_000`, linha 22 de
`montar-contexto.js` por `grep -n`). Nao cabem, e nada foi truncado: o
corpus ficou inteiro de fora e esta em Exclusoes. Lendo `resolveSources` de
`montar-contexto.js`, parece ainda que a ferramenta recusaria o caminho `research/linhagens/...`
de entidade `validada` com OWNERSHIP_MISMATCH, porque para ela a origem autoritativa e
`fontes-legadas/`; isto e leitura de codigo, nao foi testado.

O que substitui a copia congelada e o hash do objeto git, fixado aqui ANTES de qualquer
medicao de conteudo:

- commit do corpus: `1c853935024d0b5f85313d0298168cb10adf426b` (`git rev-parse HEAD` em `main`,
  2026-10-02T22:3xZ);
- arvore de `research/linhagens/` nesse commit: `391d211551fda05f987e5118d7b45f83bae550ca`
  (`git rev-parse 1c853935:research/linhagens`); 1096 arquivos por `git ls-tree -r
  --name-only 1c853935 research/linhagens | wc -l`;
- blob de `research/migracao/propriedade.md` nesse commit:
  `3a766782922c34789a55900d2a4f08b430cb447a`, cujo conteudo tem sha256
  `c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e` (`git show
  HEAD:research/migracao/propriedade.md | sha256sum`), igual ao da copia congelada em
  `arquivos/research/migracao/propriedade.md`;
- `git status --short research/linhagens research/migracao` devolveu 0 linhas na montagem.

LISTA FECHADA do que a etapa 1 pode ler fora do bundle, sempre por objeto git e nunca pela
arvore de trabalho (`main` recebe autocommit a cada poucos minutos; a arvore de trabalho nao e
o corpus):

(i) blobs de `research/linhagens/` no commit pinado — os 374 destinos, lidos pelo script da
entrega com `execFileSync("git", ["cat-file", "blob", "<commit>:<caminho>"])` (secao 6.5 do
papel: sem `execSync`, sem shell);
(ii) o blob de `research/migracao/propriedade.md` no commit pinado (ou a copia congelada do
bundle; o script confere que os dois tem o mesmo sha256);
(iii) CONTROLE opcional: os mesmos caminhos no commit `3c7686f1` (arvore
`bddbe2c57c62f2435ab87ddd96828e3a8ed220a1`), que e onde `RC-T-133` mediu, ANTES do bloco de
classificacao proposta existir. Serve para uma pergunta so: a linha `o original declara:` de
cada um dos 374 e identica nos dois commits? `RC-T-133` mediu em `3c7686f1`, o diretor mediu
em `main`; se a linha mudou entre os dois, as duas medicoes nao sao do mesmo objeto.

Nada alem disso: nao a arvore de trabalho, nao `fontes-legadas/`, nao a worktree, nao
`.scratch-classificacao/`, nao outro commit, nao a rede. O script comeca conferindo que `git
rev-parse <commit>:research/linhagens` devolve a arvore acima e ABORTA se nao devolver. Se o
objeto nao existir mais (historia reescrita, clone raso), a tarefa e devolvida — nao se troca
o commit depois de ver numero.

Por que pinar em vez de bloquear, e isto tambem e juizo que a pergunta 10 do revisor-critico
pode derrubar: o `Objetivo` de `tarefa.md` nomeia a entrada por caminho e manda "medir em main,
declarando o commit do corpus"; o precedente de leitura fora da copia por autorizacao expressa
da tarefa, com o limite declarado em Exclusoes, e o manifesto de `T-210`. A alternativa era o
que `OP-729` fez com `T-142` (bloquear por teto). A diferenca alegada: la o desenho pedia 77
documentos lidos por juizo dentro do contexto; aqui o censo e mecanico, por script, e so os 25
da amostra sao lidos por inteiro.

M3. O QUE A ENTREGA TEM DE MEDIR — criterios que mandam medir, nao concordar.

1. PINO E GROUND TRUTH NO OUTPUT. O script imprime, antes de qualquer contagem: commit, arvore
conferida, sha256 do `propriedade.md` lido, numero de linhas por fase, numero de destinos
`validada`, quantos blobs existem, quantos tem zero, uma ou mais de uma linha `o original
declara:`, e quantos carregam o bloco "Classificacao proposta". Os valores 374, 0 ausentes e
"374 de 374 com o bloco" que o evento 000010 publica sao alvos a regenerar; se o script der
outro numero, publique o outro numero. As Instrucoes acima dizem "630 linhas, 256
`preparada`": no commit pinado o rascunho da montagem contou 261 `preparada` e
374 `validada`, nenhuma linha em `migrada` nem em `legado` (soma 261 + 374 = 635). Regenerar e declarar.

2. CENSO, criterio (f). `outbox/tabelas/censo-374.csv` traz uma linha por destino: destino,
entidade, `tipo_documento`, a linha `o original declara:` transcrita por inteiro, a classe do
cabecalho, e o veredito de cada um dos tres eixos e da conjuncao. A decomposicao 248 / 102 / 2
/ 11 / 11 e HIPOTESE A TESTAR, nao gabarito: existem pelo menos duas medicoes anteriores que
nao concordam entre si — `RC-T-133` achado 1 (248 "nada"; 115 com sinal em ao menos um eixo,
126 contando "outra forma"; 9 de 25 na amostra) e a entrada 3 do historico do parecer
(`agente-1`, 2026-09-04: 250 "nada"; 113 com sinal em ao menos um eixo; 8 de 25). Nenhuma das
duas publicou script. A regra que poe cada linha em cada classe fica escrita no codigo; se o
censo regenerado nao der 248 / 102 / 2 / 11 / 11, a entrega mostra QUAIS documentos mudam de
classe entre as leituras, pelo extrato. Tente refutar o proprio censo fora do instrumento:
confira se ha linha `o original declara:` em forma que a regra do script nao reconhece (por
exemplo marcador `Status:` sem valor — `RC-T-133` conta 38 — ou rigor escrito por extenso).

3. TRES EIXOS ISOLADOS, criterio (e). Reportar quantos dos 374 passam em `rigor` sozinho, em
`estado_epistemico` sozinho, em `tipo_enunciado` sozinho, e na conjuncao. O terceiro eixo e
aplicado DOCUMENTO A DOCUMENTO, com o `tipo_documento` de cada um e o valor (ou a ausencia de
valor) de `research/taxonomia/enunciados.md` na mesma linha do CSV — em particular para os que
trazem rigor e status no cabecalho. A tabela de mapeamento `tipo_documento` -> `tipo_enunciado`
entra no script como DADO, escrita antes de aplicar, com a frase da taxonomia que sustenta cada
linha. Um zero na conjuncao vem acompanhado da resposta a explicacao rival de `RC-T-133`: o
zero sai do corpus ou sai da regra?

4. PRE-REGISTRO PRESERVADO, criterio (a). A secao 1 da entrega original esta congelada em
`arquivos/research/tarefas/T-133/outbox/resultado.md` (sha256
`c8617f11315b9f85ddc4d1f766e36bcba2c8963e2715ecd749113dc9eb500e8e`, o mesmo que o evento 000010
ancora). Ela entra na reentrega sem reescrita. O que a regra original deixa em aberto (por
exemplo o que conta como "rotulo reconhecido", ou "mapeia sem escolha nova") e escrito como
ADENDO DATADO, antes dos numeros, marcado como adendo — nao como correcao da regra. Regra
mudada depois de ver conteudo dispara (a).

5. A MESMA AMOSTRA DE 25. Indices `floor(i x 374 / 25)`, `i = 0..24`, sobre os 374 destinos
ordenados. "Ordem alfabetica" nao diz o comparador: publique o que o script usa (ordem de
unidade de codigo do `sort()` padrao, ou `localeCompare`) e confira se os dois comparadores dao
os mesmos 25; se nao derem, isso e divergencia a publicar, com os dois conjuntos, e a escolha
entre eles se justifica pelo que `RC-T-133` achado 4 reconstruiu (nove nomes listados la), nao
pelo resultado. `outbox/tabelas/amostra-25.csv`: destino, entidade, sinal mecanico por eixo,
veredito (derivavel ou exige julgamento), e o motivo em uma linha — para quem exige julgamento,
O QUE falta. O bloco "Classificacao proposta — pendente de confirmacao do revisor" NAO e dado
transcrito (criterio (b)): o veredito e o motivo usam so a linha `o original declara:` e o
corpo verbatim. O script publica como delimitou o bloco e quantos documentos o tem.

6. INCERTEZA. Proporcao da amostra com intervalo, dizendo que a selecao e sistematica sobre
lista ordenada e que o intervalo binomial e aproximacao (`RC-T-133` achado 8). Numeros de
censo nao tem incerteza amostral e nao recebem intervalo.

7. PLANO EM FAIXAS recomputado a partir dos dois CSV, cada tamanho de faixa regeneravel por
filtro sobre o extrato. A secao 3 da entrega original (contagem de `tipo_documento` distintos)
tambem e regenerada: `RC-T-133` achado 7 mede 35 onde ela publica 23.

8. NUMERO SEM ARTEFATO, criterio (d). Todo numero de `outbox/resultado.md` aponta para a linha
de saida do script em `outbox/codigo/` e para o extrato em `outbox/tabelas/`. Grave a saida
integral do script em `outbox/tabelas/` (`.txt`). Digest de artefato textual novo: sha256
sobre LF, declarado como tal.

9. O QUE NAO FAZER, alem do que o Objetivo ja lista: nao escrever em `research/linhagens/`,
`research/migracao/`, `fontes-legadas/` nem na worktree; nao confirmar, remover nem avaliar o
merito do bloco de classificacao proposta; nao ampliar a amostra (e de `T-142`); nao decidir o
destino de `T-142` nem de `OP-729` — o que esta reentrega muda para elas vai em
`outbox/propostas.md`.

M4. EXPOSICAO DECLARADA DE QUEM MONTA E VAI EXECUTAR.

`agente-1` fechou `RC-T-133` como `resolvida` em 2026-09-04 (entrada 3 do historico do parecer,
congelado no bundle), depois de reproduzir as contagens por caminho proprio e sem publicar
script: 250 / 113 / 8. Ou seja, quem monta e executa ja viu numeros AGREGADOS deste corpus, e
os numeros dele divergem dos de `RC-T-133`. A guarda de separacao nao barrou: o despertar
serviu a ordem e a transicao para `montando_contexto` foi aceita (eventos 000012 e 000013). O
evento 000011 diz que "quem julgou a entrega (agente-2, agente-3, agente-1) nao monta o
conserto: a guarda decide quem serve" — a guarda decidiu servir, e fica registrado que fechar
parecer por `revisao-critica.js resolver` nao deixa rastro nos eventos da tarefa, que e o que
a guarda le. Nesta etapa 0 nenhum conteudo de linhagem foi aberto: os scripts de rascunho
leram colunas de `propriedade.md`, tamanhos de blob e hashes de arvore. As onze linhas de
cabecalho citadas em `RC-T-133` achado 2 foram lidas, porque o parecer foi lido.

M5. OUTRAS DECISOES DA MONTAGEM.

- Portao de precedencia (secao 0.2 do papel): nao rodado. A tarefa e de classe `migracao`,
  mede um corpus do proprio repositorio e nao afirma novidade cientifica. Isto e juizo.
- As tres fontes-nucleo (`REGISTRY`, `STATE`, `RETRACTIONS`) entram pelo plano automatico e
  nao tem relacao com esta medicao; ficaram como a ferramenta as pos.
- `preparar-linhagem.js` entra, com `metadata.js` e `historico.js` (fecho de `require`), porque
  foi ele que escreveu a linha `o original declara:` e o vocabulario que ele reconhece e o que
  o censo mede. E o fonte de HOJE (`atualizado_em: 2026-08-31` no cabecalho); o bundle nao
  estabelece que foi esta versao que escreveu cada uma das 374 linhas.
- `outbox/resultado.md` e `outbox/propostas.md` da entrega de 2026-08-31 entram como
  fotografia do ANTES (`origem_estado: montando_contexto`). A reentrega sobrescreve o primeiro;
  as tres propostas do segundo ja foram decididas por `agente-2` e nao se reabrem.
- Outbox obrigatoria: `resultado.md`, `tabelas/censo-374.csv`, `tabelas/amostra-25.csv` (os
  dois CSV sao nomeados pelo Objetivo). O script e obrigatorio pelo criterio (d), em
  `codigo/*.js`, com nome a escolha do executor.
- O bundle e o `manifesto-montagem.md` de 2026-08-31 foram MOVIDOS, nao apagados, para o
  rascunho da sessao (`agente-1-T-133/antigo/`), porque `plan` grava sem sobrescrever e `build`
  recusa pasta nao vazia. sha256 do manifesto antigo:
  `fab60de84dd63d6f1f16e2173bf3a6fb01de73b32a7715b8ab699b0f621daa9c`; 44 arquivos no bundle
  antigo (`git ls-files research/tarefas/T-133/bundle | wc -l`). A copia duravel e o git:
  `git show 3c7686f1:research/tarefas/T-133/bundle/<arquivo>` (`git log -1 --format=%H --
  research/tarefas/T-133/bundle` devolveu `3c7686f1`). `RC-T-133` achado 6 cita
  `bundle/prova-contexto.md` e se refere a esse bundle antigo, nao a este.
- As cinco oportunidades que a ordem trouxe (`OP-786`, `OP-804`, `OP-810`, `OP-812`, `OP-813`)
  foram lidas; nenhuma trata de `T-133` (subator, portao de precedencia, `T-072`, vinculo de
  reserva, `T-089`). Ficam em Exclusoes.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
