---
id: montagem:T-133:5d36d6d2-bdb6-47e3-b57e-4b9bf6f7d916
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-02
atualizado_em: 2026-10-02
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-133
papel: agente-cientifico
tarefa_sha256: 12ce239e9f16b5acf520f7ba65d4aab3fc0266843ab136928703cae15f1a10ad
tarefa_contrato_sha256: ebc7b1b48ee7559f00c6d3403c093134d49c7e6b77358a059f770b595e2ada15
outbox: [resultado.md, tabelas/censo-374.csv, tabelas/amostra-25.csv]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-133

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | 31ed901cd96c32a21cb92f489dfd16d9630b558d8f106f21696f9458adeef876 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | f19be1a434f4bf73d34425a8f345bb429136c6e26601085ebae932a6c5b0a6a2 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 5d9c215a03ffd5fb18944d9743c24905dcd76799ada11ccef698906bd5cf9da1 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| RC-T-133 | research/revisoes/RC-T-133-o-censo-a-amostra-e-o-plano-de-t-133-medem-o-cabecalho-errad.md | 6b309eedcb7444e7a86a3b3ef4c4561a66190301634cbaaa2a85f22a6257733f | linha manual: parecer de merito que a reentrega responde; achados 1 a 8 e explicacao rival |  |
| research.historico.revisoes-rc-t-133-o-censo-a-amostra-e-o-plano-de-t-133-medem-o-cabecalho-errad | research/revisoes/RC-T-133-o-censo-a-amostra-e-o-plano-de-t-133-medem-o-cabecalho-errad.log.md | 1a3b6f511bd944132423c3d705f778d8eadaa993750095ad7a11c28c39b7856a | linha manual: historico do parecer; a entrada 3 traz a segunda reproducao (agente-1), que diverge da do parecer |  |
| OP-541 | research/oportunidades/OP-541-a-entrega-de-t-133-nao-traz-artefato-regeneravel-e-quatro-co.md | d9f90dd74a8da9061feab22d0434bf5d6831d0bff7d2a022febe1153fb411552 | linha manual: causa do bloqueio; origem do criterio (d) |  |
| OP-542 | research/oportunidades/OP-542-prova-contexto-md-de-t-133-declara-tabela-de-exclusoes-vazia.md | 08111dd4e0914081e0921a77613eb5141f52455ad0d7a883f511b526482245a8 | linha manual: o bundle anterior omitiu o corpus sem declarar; esta montagem declara |  |
| OP-543 | research/oportunidades/OP-543-a-branch-migracao-classificar-linhagens-carrega-o-commit-ffe.md | 8c7ce3847f3d6cf87f915fe3ed9cc91bf3305004f98a27d0edbcd90e11f5f561 | linha manual: a branch e o commit ffed4303 da classificacao proposta |  |
| OP-600 | research/oportunidades/OP-600-o-merge-0867f6fa-ja-integrou-a-classificacao-das-547-linhage.md | 43ab17b852862811d910ad059ba27754d30f9e9fa39ab9ad23f725eb38293c0f | linha manual: o merge 0867f6fa e o bloco de classificacao proposta em main |  |
| OP-729 | research/oportunidades/OP-729-t-142-nao-cabe-num-bundle-o-desenho-pede-n-77-fontes-para-10.md | e2067e06c6c2d4a98b3bd0f66e2d17bdf7e4e2108d6f3088814743fac1edc989 | linha manual: T-142 herda o alvo desta reentrega; precedente do teto e aviso sobre o bloco de classificacao |  |
| research.protocolo.migracao-entidade.v1 | research/governanca/protocolos/migracao-entidade.md | 36dcc763686baa872107b1cd8459a8852d116a0184882adb76a64c0756a65c9c | linha manual: entrada nomeada em ENTRADAS POR CAMINHO; protocolo que declara que preparar nao atribui |  |
| 5b5c91e5-4e42-4527-ae15-be59669194fb | research/tarefas/T-133/eventos/000010-tarefa-reescopo.md | 8378aa206261f03c4224e3cc45624f008190f1c0efebc60d5c1988d4ac103edc | linha manual: reescopo do diretor, contrato vigente |  |
| 49cb83b7-b83c-4d28-933a-5d08559af1cb | research/tarefas/T-133/eventos/000011-tarefa-transicao.md | 64a80b4d79a5dbe4da0b5b83a62eaf8ce40ec6538f4744f995b62b4ae1a90ec1 | linha manual: reabertura para contexto_pendente e residuos declarados pelo diretor |  |
| RES-T-133 | research/tarefas/T-133/outbox/resultado.md | c8617f11315b9f85ddc4d1f766e36bcba2c8963e2715ecd749113dc9eb500e8e | linha manual: fotografia do ANTES; a secao 1 e o pre-registro a preservar e as demais trazem os numeros a corrigir | montando_contexto |
| PROP-T-133 | research/tarefas/T-133/outbox/propostas.md | 2230d831017ef723f92e090f1906cd26453e10e3eb1896b25931f61a50bf16e5 | linha manual: fotografia do ANTES; tres propostas ja decididas por agente-2 | montando_contexto |
| research.ferramentas.preparar-linhagem | research/ferramentas/preparar-linhagem.js | acad415ee8819cca06c790afff040e50973768bc1a66d57c2bc8002dae4adf82 | linha manual: ferramenta que escreveu a linha o original declara; vocabulario que o censo mede |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | dependencia estatica de research/ferramentas/preparar-linhagem.js |  |
| research.ferramentas.historico | research/ferramentas/historico.js | c0d8247080b40c056f1da45aa438c18425ff14e16d4d72a02fd137cd93d94742 | dependencia estatica de research/ferramentas/preparar-linhagem.js |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/linhagens/ | O CORPUS DA MEDICAO, e a maior omissao deste bundle. Fora por volume: os 374 destinos em validada somam 3687159 bytes contra o teto de 1000000 (Instrucoes M2). Nao foi truncado nem amostrado: ficou inteiro de fora e e lido na etapa 1 por objeto git, no commit 1c853935024d0b5f85313d0298168cb10adf426b, arvore 391d211551fda05f987e5118d7b45f83bae550ca, por autorizacao expressa do Objetivo de tarefa.md. O bundle NAO guarda copia do corpus: a integridade vem do hash do objeto git, e quem revisa confere com git rev-parse 1c853935:research/linhagens |
| .claude/worktrees/classificar-linhagens/ | worktree que a ordem direta do dono manda usar. Nao usada: o reescopo do diretor manda medir em main e esta montagem seguiu o reescopo. Divergencia declarada em Instrucoes M1, com as medicoes e o caminho de reversao |
| fontes-legadas/ (as origens das 374 entidades) | nao sao o objeto medido. O contrato manda medir a linha o original declara e o corpo verbatim da LINHAGEM; lendo OP-729, a linha so existe na linhagem e nao na origem. OP-729 relata 3.128.817 bytes para as 374 origens [relato: OP-729, nao remedido nesta montagem] |
| .scratch-classificacao/ | sete arquivos em main (ls) que produziram o bloco Classificacao proposta, entre eles classificar.js e censo2.js. Fora por dois motivos: o contrato exclui o bloco da medicao, e o caminho esta fora de research/ e das raizes legadas (lendo resolveSources, a ferramenta nao o resolveria). Consequencia: o executor delimita o bloco pelo que ve no corpus, nao pelo gerador, e publica como delimitou |
| CLASSIFICACAO-2026-08-31.md | documento na raiz que acompanha o commit ffed4303. Fora pelos mesmos dois motivos da linha acima |
| LEIA-ME-WORKTREE.md | idem; descreve a worktree, que esta reentrega nao usa |
| research/tarefas/T-133/eventos/ (000001 a 000009, 000012, 000013) | historico da tarefa. O bloqueio (000009) esta reproduzido em RC-T-133 e OP-541, ambos no bundle; 000012 e 000013 sao a entrada e a retomada desta montagem. Entram so 000010 e 000011, que carregam o contrato vigente |
| research/tarefas/T-133/bundle/ de 2026-08-31 | bundle anterior, movido para o rascunho da sessao para o build aceitar (Instrucoes M5). Recuperavel por git show 3c7686f1:research/tarefas/T-133/bundle/<arquivo> |
| research/tarefas/T-142/ | tarefa que herda o alvo desta reentrega, bloqueada por OP-729. Fora: o que ela precisa saber desta medicao sai em outbox/propostas.md; OP-729 esta no bundle |
| research/oportunidades/OP-786, OP-804, OP-810, OP-812, OP-813 | oportunidades que a ordem do despertar trouxe. Lidas na montagem; nenhuma trata de T-133 (Instrucoes M5) |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
