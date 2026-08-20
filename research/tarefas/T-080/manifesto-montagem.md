---
id: montagem:T-080:f3e9dee2-a119-4abc-9c45-91fca33cad1e
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-20
atualizado_em: 2026-08-20
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-080
papel: agente-cientifico
tarefa_sha256: b50981061aba1b6e03d883d7928945c1ac945c26500751ed3ce5dea6fab4ae41
outbox: [resultado.md]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-080

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 66a2fc0d49eca0ff1044cb763f7f240fbc4e929ec5138ff223935dcad9562864 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 7d48ba5dcc613a7e44342ae89e4d8f56b92d2254e5de90b935cf7866b6f3d4ff | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | efe2bff40086d9312a1d738f4ad499511d849bc53113ee449210d07e53a26aea | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | bda68d6995a32d8af2aef074bed80ca0511d4bb70dbaf75500b43624fa8f1f46 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 6107f18ff7e9f251bfda77aab1bdd6710c756fa4625070c65fc77d3ae940ab92 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 4e115eae6c177ec711ae809634e3706345c22d245834b12510ea4b912a909e1a | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| ERD-1979-23-acta-hungar-33-extrato | research/tarefas/T-080/fontes-externas/ERD-1979-23-acta-hungar-33-extrato.md | fce03a689c1cf998f3fce566a081ec2c4a4ca54239c1784623564d58b390f3c0 | FONTE PRIMARIA [Erd79]: Acta Math. Acad. Sci. Hungar. 33 (1979), 71-80, obtida do Erdos Project com HTTP 200; p. 77 e p. 80 verbatim, seis medicoes com comando |
| ERD-1973-29-arch-math-24-extrato | research/tarefas/T-080/fontes-externas/ERD-1973-29-arch-math-24-extrato.md | 0ff4b557622c8a4d59ee1cd64f738a3156bfc0b357ee01ee84ee35551f005f94 | FONTE PRIMARIA [Erd73]: Arch. Math. (Basel) 24 (1973), 53-56, integral verbatim, com o Satz, o Literaturverzeichnis e a definicao de V como primos DISTINTOS |
| XYL-0709-4676-extrato | research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md | 3bf5f8b8587a6732998b04342b5b41c9e7ab382515bf950b4acd7be8b1f7bde3 | a fonte de terceiro que faz a atribuicao, congelada por T-079; o mesmo PDF baixado de forma independente por esta montagem e conferido byte a byte |
| T-059 | research/tarefas/T-059/tarefa.md | f9928a969a78d4ef8629c7b3077e3bbd69f8f515763cea59c52eb9603c511f4d | a tarefa-mae: contrato, criterio de morte e o escopo que fechou precedencia e nao autoria |
| T-059-resultado | research/tarefas/T-059/outbox/resultado.md | c2ff5dba0482fd59f7ba8cc8715bc1f815aa41ab6f860d0054d65a8eab0b2201 | a ORIGEM DIRETA de T-080: a decisao de precedencia, a lacuna omega x Omega, e a secao 9 item 1 que declara o risco da transcricao a mao |
| PROP-T-059 | research/tarefas/T-059/outbox/propostas.md | c7fecd7bd22fd29bfd8427a7432db5947797ee31a4423844ef2f3b3e0a16106d | a proposta que criou esta tarefa, com as vias de busca sugeridas |
| RC-T-059 | research/revisoes/RC-T-059-a-precedencia-do-item-7-sobrevive-mas-repousa-em-fonte-ausen.md | 6283c7ee9e83058faa738beda9b061819a80a5edf13e7badd4a11c798cd4617b | o parecer de merito sobre T-059; o achado 2 dele gerou OP-265, que esta montagem responde |
| OP-265 | research/oportunidades/OP-265-a-fonte-externa-que-decide-a-precedencia-nao-entra-no-bundle.md | b474997a98452ad65cf6215aa849fff9bd19c1a5ea79598b9485814e7dc4b424 | o achado roteado para esta ordem: fonte externa sem hash nem Exclusoes; nomeia T-080 como a proxima a repetir o padrao |
| OP-082 | research/oportunidades/OP-082-montagem-declara-verdade-conferida-o-zero-de-declaracoes-de-.md | f955f7e5258e338d9f22ea1c6af6a76ba58486490af50d9e232b6c9de388f9a1 | o defeito que o criterio de morte de T-080 cita por nome: negativo declarado sem rastro do que foi procurado |
| MED-C093-omega-central-2ln2 | research/evidencias/externas/MED-C093-omega-central-2ln2.md | 410aa05a5bf83503032eaa080e4abf0ae4b959fcbabad54df0ea2704f81e5013 | a medicao do valor ate n=10^8 e a derivacao de 2ln2-1 |
| T-079 | research/tarefas/T-079/tarefa.md | d6027d1c14818d8ead6ceb80f3d0a767949a91d8621966c329c8ff30c6c45e07 | a tarefa irma, em reivindicada com outro ator, que escreve a ressalva de fonte primaria nao lida |
| PRP-PROPOSTAS-ARQUIVADAS-P-012-KUMMER-CARRIES-FATORACAO-BIPARTIDA-PROPOSTA | legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md | 3c27edfa8cd1d5ed4cb628a2b12d5ce7a27aee0e461b3e533927dbe93434e13b | o item 7 como escrito, linha 62 |
| LEG-ROTA-24-FATORACAO-CENTRAL-PREPRINT | legacy/labs_archive/relacao_primo_quadrado_avancado/24_Rota_Fatoracao_Central_Kummer_Preprint.md | 00d9e54b204f4c174485232a493e6a0de21ecd0324ca512e49e04acf26f49d13 | o enunciado da assintotica 2ln2 e a demonstracao pela particao de intervalos |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-080/fontes-externas/ERD-1979-23-acta-hungar-33.pdf | **o PDF primario, obtido com HTTP 200 e hasheado**; nao entra no bundle porque montar-contexto.js so aceita fonte textual UTF-8 (textFile, INVALID_TEXT). Congelado ao lado da tarefa; o extrato correspondente ESTA na tabela de Arquivos, com a procedencia e as paginas de carga verbatim |
| research/tarefas/T-080/fontes-externas/ERD-1973-29-arch-math-24.pdf | idem, para o artigo de 1973. As quatro paginas estao integralmente transcritas no extrato |
| paginas 71-76, 78 e 79 de Acta Math. Acad. Sci. Hungar. 33 (1979) | lidas na extracao integral (sha256 registrado no extrato) e nao transcritas: tratam de barreiras de funcoes aritmeticas, q(n,k), inteiros consecutivos e densidades, sem relacao com o numero de fatores primos de binomial. Transcrever 10 paginas de periodico com direito autoral vivo seria redistribuicao, nao citacao. O PDF esta ao lado, com hash, para quem precisar de outra pagina |
| https://zbmath.org/ (dois registros Zentralblatt) | tentado em 2026-08-20, HTTP 403 com desafio interativo de bot; o desafio NAO foi contornado. A conferencia cruzada externa da referencia fica em aberto, e a autenticacao dos scans e apenas interna |
| https://eudml.org/ | tentado em 2026-08-20, HTTP 403. Nao consultado |
| biblioteca institucional e Collected Papers impressos | vias nomeadas pela tarefa.md e nao tentadas: as vias 1-6 da secao 1.1 ja entregaram os dois artigos integrais, e o agente nao tem credencial institucional |
| research/oportunidades/OP-253-varredura-de-precedencia-por-lista-de-grafias-le-0-de-1-na-m.md | achado sobre o INSTRUMENTO da montagem (portao de precedencia por lista contra regex de distancia); foi aplicado aqui, na secao 2 das Instrucoes, mas nao altera criterio de aceitacao nenhum do executor e custaria contexto |
| research/tarefas/T-079/manifesto-montagem.md e o bundle de T-079 | o que decide esta tarefa e o extrato de Xylouris, que esta na tabela de Arquivos; o manifesto irmao inteiro duplicaria contexto sem acrescentar fonte |
| legacy/labs_archive/relacao_primo_quadrado_avancado/paper_kummercarries.tex e .pdf | a superficie publicavel; T-059 ja mediu o que ela enuncia e esta tarefa decide autoria, nao redacao. O .pdf e binario de 2.168.581 B, acima do teto e nao textual |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
