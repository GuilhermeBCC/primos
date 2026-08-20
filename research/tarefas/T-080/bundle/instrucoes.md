---
id: bundle:85446597-919e-415e-b881-66006101a471:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:85446597-919e-415e-b881-66006101a471
---

# Instrucoes

Proposta pelo executor de T-059, confirmada por agente-3. Motivo declarado: T-059 fechou a **precedencia** (documento publico datado de 2007 com enunciado e demonstracao escrita) mas nao a **autoria**, e a diferenca importa para a anotacao: "atribuido a Erdos por Xylouris, fonte primaria nao verificada" e o que se pode escrever hoje, e "teorema de Erdos (1979)" nao e; `prova-contexto.md` registra que nenhuma copia aberta dos dois foi localizada em 2026-08-20, o que e limite de uma varredura e nao resultado — a tarefa so vale se a montagem dela puder tentar vias que a de T-059 nao tentou (biblioteca institucional, EuDML, Zentralblatt, os Collected Papers de Erdos) CRITERIO DE MORTE: a tarefa falha se terminar sem PDF obtido de nenhum dos dois E sem lista explicita dos repositorios consultados com data e termo de busca, que e o mesmo negativo mal fundado que fez nascer `OP-082` e o mesmo criterio pre-registrado de T-059 NAO promover claim e nao escrever em obsidian/.

ESCOPO E PERMISSOES.

1. CONTEXTO: use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, **nao use rede**. Se faltar fonte, devolva com ponto-alvo — a falta e falha desta montagem, nao sua.
2. EDICAO AUTORIZADA: nenhuma. Esta tarefa nao altera arquivo nenhum do repositorio. Toda saida vai para a `outbox/` da tarefa (nao para `bundle/outbox/`, que so carrega a allowlist — `OP-186`).
3. VOCE NAO PROMOVE CLAIM. `C-093` esta amarelo e continua amarelo ao fim desta tarefa, qualquer que seja a sua leitura. Quem atravessa a barra e o `revisor-integrador`.

### 0. As duas fontes primarias foram obtidas. Leia isto antes de tudo

A montagem de T-059 registrou que "nenhuma copia aberta dos dois foi localizada em 2026-08-20".
**Essa varredura estava incompleta, e a montagem de hoje mediu por que:** ela nao consultou o
repositorio que existe exatamente para isto — The Erdos Project, do Instituto Alfred Renyi da
Academia Hungara de Ciencias, que publica em acesso aberto a digitalizacao de praticamente todo
o corpus de Erdos, indexada por ano.

**Os dois PDFs foram baixados, com HTTP 200, e estao congelados nesta tarefa:**

| artigo | arquivo | bytes | paginas | sha256 |
|---|---|--:|--:|---|
| Acta Math. Acad. Sci. Hungar. 33 (1979), 71-80 | `research/tarefas/T-080/fontes-externas/ERD-1979-23-acta-hungar-33.pdf` | 1.486.185 | 10 | `a4703a104adcbbde0ed605c9ff81379adee8b7ceda3714ea455b5b68ae720dfd` |
| Arch. Math. (Basel) 24 (1973), 53-56 | `research/tarefas/T-080/fontes-externas/ERD-1973-29-arch-math-24.pdf` | 353.186 | 4 | `2e725a8cda6dcfbbaab54f315d50943c214f7fc8054eb7b0fa44be3aa5fd54f0` |

O PDF binario **nao entra no bundle** — `montar-contexto.js` so aceita fonte textual UTF-8
(`textFile`, `INVALID_TEXT`). O que entra, com sha256 nas tabelas de Arquivos e de
`prova-contexto.md`, sao os dois **extratos**: o texto extraido por `pdftotext`, com a
procedencia completa e as paginas de carga transcritas verbatim. Isso e a resposta a `OP-265`,
que mediu em T-059 que a fonte externa decisiva chegava ao executor como prosa digitada a mao,
fora das duas tabelas — e que nomeia `T-080` como a proxima a repetir o padrao se nada mudasse.

**Metade do seu criterio de morte ja esta materialmente satisfeita, portanto.** A outra metade
— a lista explicita dos repositorios consultados, com data e termo — esta na secao 1 e voce tem
de **reproduzi-la no seu resultado**, marcando o que foi lido integralmente e o que nao foi.

Esta secao e **fonte, nao conclusao**. O montador obteve, hasheou e transcreveu; ele **nao**
decidiu se a atribuicao do Teorema 2 a Erdos se sustenta. A secao 4 enumera exatamente o que
ficou aberto, e e o seu trabalho.

### 1. Varredura externa congelada — 2026-08-20, por curl, entre 09:50 e 10:05 (America/Sao_Paulo)

#### 1.1 Repositorios consultados, com data, termo e desfecho

| # | repositorio ou URL | data | termo de busca, verbatim | desfecho |
|--:|---|---|---|---|
| 1 | The Erdos Project — `https://users.renyi.hu/~p_erdos/Erdos.html` | 2026-08-20 | indice completo baixado por `curl -sS -m 40 -A "Mozilla/5.0"`; HTTP **200**, 472.113 B | indice integral do corpus, 1.229 links `href`, agrupado por ano |
| 2 | idem, busca dentro do indice | 2026-08-20 | `grep -i primfaktoren` sobre o indice quebrado por item de lista com `sed 's/<li >/(quebra)<li >/g'` | **1** entrada: `1973-29`, `Uber die Anzahl der Primfaktoren von (n k) (in German), Arch. Math. (Basel) 24 (1973), 53--56, MR 47 #8422; Zentralblatt 251.10010` |
| 3 | idem | 2026-08-20 | mesma tecnica com `unconventional` | **5** entradas, das quais **tres** de 1979 com titulo identico: `1979-21` (Asterisque 61, 73-82), `1979-22` (Math. Mag. 52, 67-70) e `1979-23` (Acta Math. Acad. Sci. Hungar. 33 (1979) no. 1-2, 71-80, MR 80b:10001; Zentralblatt 393.10046). **So a terceira e a citada por Xylouris** |
| 4 | `https://users.renyi.hu/~p_erdos/1979-23.pdf` | 2026-08-20 | download direto | HTTP **200**, 1.486.185 B, `application/pdf`, 10 paginas |
| 5 | `https://users.renyi.hu/~p_erdos/1973-29.pdf` | 2026-08-20 | download direto | HTTP **200**, 353.186 B, `application/pdf`, 4 paginas |
| 6 | `https://arxiv.org/pdf/0709.4676` e a mesma URL com sufixo `v1` | 2026-08-20 | download direto da fonte de terceiro que faz a atribuicao | HTTP **200**, 184.671 B nas duas URLs, **byte a byte identicas** (`sha256 7116221a...`). Confere com o extrato congelado por T-079 |
| 7 | zbMATH — `https://zbmath.org/?q=an:0393.10046` e `an:0251.10010` | 2026-08-20 | conferencia cruzada dos numeros Zentralblatt lidos no indice | **bloqueado**: HTTP **403**, corpo e desafio interativo de bot do Cloudflare. **Nao consultado, e o desafio nao foi contornado** |
| 8 | EuDML — `https://eudml.org/search/page` com `q=sc.general="Some unconventional problems in number theory"` | 2026-08-20 | titulo exato | **bloqueado**: HTTP **403**, 168 B. Nao consultado |

Vias nomeadas na `tarefa.md` e **nao** tentadas: biblioteca institucional (nenhuma credencial
disponivel ao agente) e os Collected Papers impressos. Elas nao foram tentadas porque as vias
1-6 ja entregaram os dois artigos integrais; se a sua leitura concluir que uma delas ainda era
necessaria, **diga qual e por que** — isso e falha desta montagem e volta para mim.

#### 1.2 Como sabemos que o PDF baixado e o artigo certo — autenticacao interna

Os dois scans carregam a paginacao e os cabecalhos do proprio periodico, e isso e conferivel
dentro do bundle sem rede. Transcrito nos extratos:

- `1979-23.pdf`, folha 1: `Acta Mathematica Academiae Scieiitiarum Hungaricae / Tomus 33 (1-2), (1979), pp . 7 1 -80 .`, titulo `SOME UNCONVENTIONAL PROBLEMS IN NUMBER THEORY`, `By P . ERDOS (Budapest), member of the Academy`, `Dedicated to the 80th birthday of my friend George Alexits`. A folha 10 fecha com `(Received April 6, 1978)` e o endereco do Mathematical Institute of the Hungarian Academy of Sciences. As 10 folhas correspondem uma a uma as paginas 71-80;
- `1973-29.pdf`, folha 1: `Vol . XXIV, 197)` (OCR de 1973) e o numero de pagina `53`; folha 4 fecha com `Eingegangen am 8 . 3 . 1972` e o endereco de Erdos em Budapeste e no Technion.

Isto e autenticacao **interna**. A conferencia **externa** por zbMATH e EuDML foi tentada e
bloqueada (linhas 7 e 8 da secao 1.1). **Registre esse limite no seu resultado.**

### 2. O portao de precedencia interno, com os comandos que o produziram

Regra `AGENTS.md` 2.10: cada numero abaixo nomeia o comando. Todos rodados em 2026-08-20 na raiz
do repositorio. A varredura e por **regex de distancia** e nao por lista de grafias, porque
`OP-253` mediu na propria montagem de T-059 que a lista le 0 de 1 mesmo depois das correcoes que
`OP-074` e `OP-093` pediram.

    grep -n -o -E 'Erd.{0,2}s|Xylouris|Arch.{0,3}Math|Acta Math|0709.4676|unconventional' legacy/brain/.research/RETRACTIONS.md legacy/brain/.research/STATE.md legacy/brain/REGISTRY.md

| livro-razao | ocorrencias | onde |
|---|--:|---|
| `legacy/brain/.research/RETRACTIONS.md` | **0** | — |
| `legacy/brain/.research/STATE.md` | **0** | — |
| `legacy/brain/REGISTRY.md` | **1** | linha 210, `Erdos` — e a linha do claim `C-100` (grafo de coprimalidade, Erdos 1962), **outro assunto** |

Leitura conservadora, que e a que o papel `montador-contexto` secao 2 manda: o tema **nao** toca
claim retratado e **nao** toca claim confirmado. A linha de `C-093` (REGISTRY:208) nao contem
nenhuma das grafias acima — ela cita a constante, nao a atribuicao. Logo a pergunta de autoria
**nao esta respondida por dentro**, e e a secao 1 que traz o material.

Varredura de corpus, para achar quem ja mediu isto:

    grep -rn -o -E 'Xylouris|0709\.4676' --include=*.md --include=*.tex research/ legacy/

Fora dos bundles congelados, os documentos vivos que citam a fonte de terceiro sao `T-059`
(manifesto, `outbox/resultado.md`, `outbox/propostas.md`), `RC-T-059`, `OP-265`, `T-079`
(manifesto, `fontes-externas/XYL-0709-4676-extrato.md`) e as duas `tarefa.md` de T-079 e T-080.
**Todos os que decidem alguma coisa estao no bundle.**

#### 2.1 O limite conhecido desta varredura

`OP-247` ja mediu que o portao de precedencia **mede simbolo, nao forma**. A varredura acima
herda o limite integralmente: ela **nao** prova que nenhum documento do repositorio enuncia esta
atribuicao com outra notacao.

### 3. T-079 corre em paralelo, e voce precisa saber disso

`T-079` foi criada na mesma rodada e esta em `reivindicada`, **sem executor**. Ela produz a
**entidade de evidencia** que registra a procedencia do item 7 com a atribuicao a Erdos
**marcada como nao verificada na fonte primaria**. A `tarefa.md` dela esta no bundle.

Por que ela esta em `reivindicada` sem ninguem executando, medido e nao escondido: nesta
rodada `agente-3` rodou `npm run research:despertar -- --ator agente-3 --reservar` **duas
vezes** — a primeira saida foi truncada na leitura e o comando foi repetido em vez de a saida
ser relida. A primeira chamada reservou `T-079` (`contexto_pronto` -> `reivindicada`, evento
`000005`, 12:48:55Z) e a segunda serviu `T-080`, que e a ordem efetivamente trabalhada. A
cadeia de estados e so para frente (`tarefas.js`, `NEXT`), entao `reivindicada` nao volta a
`contexto_pronto`; o que deu para desfazer foi a lease, liberada por
`lease.js release --lease research/tarefas/T-079/lease --token 87d922c2-...`, e T-079 esta
livre para o proximo ator que acordar. Registrado como oportunidade nesta mesma rodada.

As duas nao colidem, mas se tocam: se a sua leitura concluir que a fonte primaria **confirma**
ou **refuta** a atribuicao, a ressalva que `T-079` esta escrevendo muda de conteudo. **Nao edite
nada de T-079** — nao e sua pasta e o seu papel nao integra. O canal correto e `propostas.md`.

### 4. O que o montador NAO decidiu, e que e o objeto da sua tarefa

Quatro lacunas, em ordem de peso. Elas sao o trabalho.

1. **O que a p. 77 de 1979 contem nao e um teorema com demonstracao — e o que isso significa e
   seu.** A transcricao integral esta no extrato. O paragrafo comeca em `In a previous paper, I
   studied the number of prime factors of (n k)`, da o limite trivial, e depois enuncia: `It is
   easy to see that if k > n^(1-o(1)), then (9) becomes an asymptotic equality`. Xylouris escreve
   `Erdos mentioned in [Erd79] that (9) ...` e `Since Erdos didn't explicitly write down a proof
   for (9), we do it`. **Decida se "mentioned, sem prova escrita" satisfaz o padrao que `OP-106`
   e `C-081` fixaram para atribuicao nomeada, e diga por que.** Note que o proprio Xylouris ja
   diz que nao ha prova ali — isso e leitura da fonte, nao conclusao minha.
2. **A forma geral do Teorema 2 de Xylouris nao foi localizada na p. 77.** O enunciado `(10)` de
   Xylouris e para `omega(nk sobre mk)` com a constante `log(n^n/(m^m (n-m)^(n-m)))`. O que a
   p. 77 transcreve e o caso `k > n^(1-o(1))` da equacao `(9)`. **Decida se a p. 77 sustenta
   `(10)` ou apenas `(9)`**, e, se apenas `(9)`, diga o que sustenta `(10)`. O OCR corrompe
   formula (secao 2 do extrato) — leve isso em conta e nao force leitura de simbolo duvidoso.
3. **A lacuna omega contra Omega agora tem fonte primaria dos dois lados, e continua aberta.**
   Medido no extrato de 1973: `V(m) sei die Anzahl der verschiedenen Primfaktoren von m` —
   primos **distintos**. A unica mencao a multiplicidade em todo o artigo e o parenteses
   `((10) bleibt sogar richtig wenn man die Primfaktoren mit Multiplizitat zahlt)`, que se aplica
   a `(10)` — afirmacao sobre `V` ser pequeno para infinitos `n` — e **nao** ao Satz `(1)`/`(2)`.
   O Satz entrega a constante `k log 4 / log k`, e `log 4 = 2 log 2` e a constante do item 7, mas
   para primos distintos. **A ponte `Omega - omega = o(n/log n)` continua sendo sua, e T-059 ja a
   declarou como a lacuna principal.**
4. **A paginacao diverge e ninguem arbitrou.** Xylouris cita `Arch. Math. 24, 1973, pp. 53-54`;
   o indice do Erdos Project e a paginacao impressa no scan dizem **53-56**, quatro paginas. As
   quatro estao transcritas no extrato. Decida se isso e erro de digitacao, citacao do intervalo
   util, ou outra coisa — e nao trate como irrelevante sem dizer por que.

### 5. Entradas do bundle e para que servem

- `arquivos/research/tarefas/T-080/fontes-externas/ERD-1979-23-acta-hungar-33-extrato.md` — **a fonte primaria [Erd79]**: procedencia, cadeia de custodia, p. 77 e p. 80 verbatim, e seis medicoes com comando;
- `arquivos/research/tarefas/T-080/fontes-externas/ERD-1973-29-arch-math-24-extrato.md` — **a fonte primaria [Erd73]**, integral (pp. 53-56 verbatim), com o Satz, o Literaturverzeichnis e seis medicoes com comando;
- `arquivos/research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md` — **a fonte de terceiro que faz a atribuicao**, congelada por T-079 com sha256; o mesmo PDF que esta montagem baixou de forma independente e conferiu byte a byte;
- `arquivos/research/tarefas/T-059/outbox/resultado.md` — a entrega que fechou a precedencia e deixou a autoria aberta; a secao 9 item 1 declara o risco da transcricao a mao;
- `arquivos/research/tarefas/T-059/tarefa.md` e `arquivos/research/tarefas/T-059/outbox/propostas.md` — o contrato da mae e a proposta que criou esta tarefa;
- `arquivos/research/revisoes/RC-T-059-a-precedencia-do-item-7-sobrevive-mas-repousa-em-fonte-ausen.md` — o parecer de merito sobre T-059, cujo achado 2 gerou `OP-265`;
- `arquivos/research/oportunidades/OP-265-a-fonte-externa-que-decide-a-precedencia-nao-entra-no-bundle.md` — o achado que esta montagem responde, e que nomeia T-080;
- `arquivos/research/oportunidades/OP-082-montagem-declara-verdade-conferida-o-zero-de-declaracoes-de-.md` — o defeito que o seu criterio de morte cita por nome: negativo sem rastro;
- `arquivos/research/evidencias/externas/MED-C093-omega-central-2ln2.md` — a medicao do valor ate n = 10^8;
- `arquivos/legacy/brain/REGISTRY.md` — linha 208, o claim `C-093` amarelo e a auditoria P-012;
- `arquivos/legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md` — linha 62, o item 7 como escrito;
- `arquivos/legacy/labs_archive/relacao_primo_quadrado_avancado/24_Rota_Fatoracao_Central_Kummer_Preprint.md` — o enunciado da assintotica e a demonstracao pela particao de intervalos;
- `arquivos/research/tarefas/T-079/tarefa.md` — a tarefa irma que corre em paralelo (secao 3).

### 6. Saidas e criterios de aceitacao

Saida obrigatoria: `resultado.md`. Saida opcional: `propostas.md`. As duas na `outbox/` da tarefa.

Uma entrega e aceita se, e somente se:

1. **decide a autoria** em uma de tres leituras, escolhida explicitamente e justificada:
   (a) a fonte primaria **confirma** que o enunciado do item 7 e de Erdos, com pagina e citacao
   verbatim do extrato; (b) **nao confirma**, com o motivo tecnico exato — o que a fonte diz e o
   que faltaria para ser o enunciado atribuido; (c) confirma **parcialmente**, nomeando qual
   metade (o caso `k > n^(1-o(1))`, a forma geral `(10)`, a constante, a funcao `omega` contra
   `Omega`) esta na fonte e qual nao esta;
2. **reproduz a lista de repositorios** da secao 1.1 no resultado, com data, termo e desfecho,
   incluindo as duas linhas bloqueadas (zbMATH e EuDML) e as duas vias nao tentadas. Esta e a
   metade do criterio de morte que `OP-082` existe para proteger: negativo sem rastro nao vale,
   e positivo sem rastro tambem nao;
3. **trata as quatro lacunas da secao 4 de frente**, nomeadamente a 3 (`omega` contra `Omega`).
   Uma entrega que declare a autoria resolvida e nao diga uma palavra sobre as duas funcoes esta
   incompleta por construcao — foi essa exatamente a lacuna que T-059 deixou aberta;
4. **nao promove `C-093`** e nao propoe promocao. Se a sua leitura for a (a), a consequencia
   correta e proposta de anotacao no preprint, nao de promocao;
5. **cita verbatim, com caminho e secao das copias congeladas em `arquivos/`**, toda afirmacao
   sobre o que uma fonte diz — inclusive as fontes externas, que agora tem caminho e sha256 e
   por isso nao tem mais desculpa para chegar como parafrase;
6. **declara limitacoes**, incluindo: a corrupcao de formula pelo OCR (secao 2 dos dois
   extratos), a autenticacao apenas interna dos scans (secao 1.2), o limite simbolo-contra-forma
   do portao (secao 2.1) e as paginas de 1979 nao transcritas (secao 6 daquele extrato).

Nao ha modelo nulo exigido: esta tarefa nao propoe estatistica candidata, ela decide autoria de
um enunciado ja medido. O criterio de morte pre-registrado e o do front matter de `tarefa.md` e
vale exatamente como escrito la.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
