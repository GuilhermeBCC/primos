---
id: montagem:T-079:18d4b02f-3758-4f06-aa73-775497325915
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-20
atualizado_em: 2026-08-20
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-079
papel: agente-cientifico
tarefa_sha256: f95ba9de90cd93e868b504f25ad032a786fc8d8d7cff84d8c39103dc7cf1ae0d
outbox: [resultado.md, PREC-C093-item7-xylouris-2007.md, PREC-C093-item7-xylouris-2007.log.md]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-079

## Instrucoes

Proposta pelo executor de T-059, confirmada por agente-3. Motivo declarado: T-059 decidiu a procedencia mas o papel `agente-cientifico` so escreve na `outbox/`, e um resultado de tarefa nao e superficie citavel; `MED-C093` existe exatamente por essa razao para o valor, e falta o par dele para a procedencia; sem isto a proxima varredura que perguntar "o item 7 e original?" recomeca do zero, que e o ciclo que `melhoria-continua.md` descreve como quebrado (classe correta: `plataforma` ou documental, nao `pesquisa` — ver `OP-212`) CRITERIO DE MORTE: a tarefa falha se a evidencia produzida afirmar autoria de Erdos sem a ressalva de fonte primaria nao lida, ou se promover, rebaixar ou reclassificar `C-093` — que continua amarelo e cuja barra e do `revisor-integrador` NAO promover claim e nao escrever em obsidian/.

ESCOPO E PERMISSOES.

1. CONTEXTO: use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, **nao use rede**. Se faltar fonte, devolva com ponto-alvo — a falta e falha desta montagem, nao sua.
2. EDICAO AUTORIZADA: nenhuma fora da `outbox/` da tarefa. Voce **nao** grava em `research/evidencias/externas/`. Ver a secao 0.2: o arquivo que voce escreve e o mesmo que sera instalado la, mas quem instala e outro ator.
3. VOCE NAO PROMOVE CLAIM. `C-093` esta amarelo, entra amarelo e sai amarelo. Quem atravessa a barra e o `revisor-integrador`.

### 0. O que esta tarefa e, e o que ela nao e

#### 0.1 Ela e documental, e isso e o ponto

`T-059` ja decidiu a procedencia do item 7 de `C-093`. Esta tarefa **nao redecide nada**. Ela
transcreve uma decisao ja tomada para uma superficie citavel, porque `outbox/resultado.md` de
uma tarefa nao e citavel: e entrega de um ator, presa a uma pasta de tarefa, e a proxima
varredura que perguntar *"o item 7 e original?"* nao a encontra.

`MED-C093-omega-central-2ln2.md` existe por essa razao para a metade **valor** do item 7
(`2ln2`, e nao `3/2`). Falta o par dele para a metade **procedencia**. Voce escreve esse par.

**Consequencia direta, e leia com cuidado:** se a sua leitura discordar da de `T-059`, o
caminho **nao** e escrever a sua no lugar. Registre a discordancia em `outbox/propostas.md`
como oportunidade, entregue o `resultado.md` dizendo que a divergencia existe, e **nao**
produza a entidade — devolva a tarefa (papel secao 9). Reabrir o merito aqui seria voce
julgando a entrega de `T-059`, que e papel do `revisor-critico`, e nao seu.

#### 0.2 Onde o arquivo nasce e onde ele vai morar

O destino da entidade e `research/evidencias/externas/`. O seu papel escreve **so** na
`outbox/`. As duas coisas se conciliam assim: voce escreve o arquivo **ja no formato final e
ja com o nome final** dentro da `outbox/`, e a instalacao em `research/evidencias/externas/`
e ato do `revisor-integrador`, depois da barra. A allowlist desta tarefa carrega os dois nomes
exatos:

- `outbox/PREC-C093-item7-xylouris-2007.md`
- `outbox/PREC-C093-item7-xylouris-2007.log.md`

**O prefixo `PREC-` e escolha deste montador, e e reversivel.** As entidades ja existentes em
`research/evidencias/externas/` usam `MED-` (medicao), `AUD-` (auditoria) e `ZETA23-`; nenhuma
norma do bundle fixa prefixo para procedencia, e nenhuma entidade do repositorio usa
`tipo_enunciado: afirmacao_precedencia` ainda — esta seria a primeira. Se voce julgar o nome
errado, isso e defeito **desta montagem**: diga qual nome e por que, em `resultado.md`, e
registre a oportunidade. Nao renomeie por conta propria — a allowlist recusaria a escrita e
voce perderia a entrega.

#### 0.3 A classe da tarefa esta errada, e isso e conhecido

`tarefa.md` carrega `classe: pesquisa`. Esta tarefa nao mede nada e nao propoe estatistica: a
classe correta e documental/plataforma. O carimbo vem de `propor.js confirmar`, que grava
`classe: pesquisa` em toda tarefa criada, e o defeito ja esta registrado como `OP-212`. Nao
abra oportunidade nova por isto, e **nao** tente inventar experimento para casar com a classe.

**Nao ha modelo nulo exigido** (papel do montador, secao 4): esta tarefa nao propoe estatistica
candidata. Ela registra procedencia de um enunciado que ja foi medido em `MED-C093` e ja teve a
ponte demonstrada e medida em `T-059`.

### 1. A decisao que voce vai registrar, e de onde ela vem

Verbatim de `arquivos/research/tarefas/T-059/outbox/resultado.md`, secao 1:

> O item 7 de `C-093` tem duas metades, e **as duas são teorema conhecido**:
>
> | metade do item 7 | estado de procedência | quem decidiu |
> | a identidade exata `Ω(C(2n,n)) = Σ_{p≤2n} (2s_p(n) − s_p(2n))/(p−1)` | **conhecida** — Legendre aplicado duas vezes | `T-054` §6.1, já decidido |
> | a assintótica `lim Ω(C(2n,n))/π(n) = 2ln2` | **conhecida** — Xylouris (2007), Teorema 2, mais a ponte `ω → Ω` da §3 | **esta tarefa** |

As duas metades tem origem diferente e as duas estao no bundle:

- a **identidade** foi decidida em `T-054` secao 6.1 — o texto esta em
  `arquivos/research/tarefas/T-054/outbox/resultado.md`;
- a **assintotica** foi decidida em `T-059` — a citacao nomeada esta na secao 2 daquele
  resultado, e a ponte `Omega - omega = O(sqrt n / log n)` que faz a citacao alcancar o item 7
  esta na secao 3, com demonstracao (secao 3.2) e medicao em seis pontos ate `n = 10^8`
  (secao 3.3).

A ponte importa e voce tem de registra-la, porque sem ela a citacao **nao** alcanca o item 7:
`Theorem 2` de Xylouris e enunciado para `omega` (primos distintos) e o item 7 fala de `Omega`
(primos com multiplicidade). Quem ler a entidade que voce escrever e vir so "coberto por
Xylouris" nao tem como saber que a lacuna foi fechada.

### 2. A fonte externa, e a cadeia de custodia dela

#### 2.1 O que mudou nesta montagem, e por que

`OP-265` — que esta congelada em `arquivos/research/oportunidades/OP-265-....md` e que voce
deve ler — mediu o seguinte sobre `T-059`: os 42 sha256 do bundle apontavam todos para arquivo
interno, a busca por `xylouris` e `0709.4676` em `bundle/arquivos/` devolvia vazio, e o artigo
que sustentava a decisao inteira existia apenas como prosa transcrita a mao em `instrucoes.md`,
que nao tem hash. A tabela de Exclusoes registrava as duas fontes de Erdos, que nao sustentam
carga, e omitia Xylouris, que sustenta tudo.

Nesta montagem isso nao se repete. A fonte externa entra no bundle como arquivo com sha256:

    arquivos/research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md

Ele carrega, no front matter e na secao 1: a URL baixada, a data do download, a ferramenta, o
sha256 do **PDF** (`7116221a689c32756064db60edc03514249b32b3c054b467bbd4903dd1245495`, 184.671
bytes), a ferramenta de extracao (`pdftotext -raw -enc UTF-8`) e a licenca declarada pelo arXiv.
Na secao 3 ele carrega quatro blocos **verbatim**, copiados mecanicamente do texto extraido, com
o numero de linha da extracao a esquerda.

#### 2.2 Por que sao trechos e nao o artigo inteiro

Licenca. O arXiv declara `assumed-1991-2003` para esta submissao: ela autoriza o arXiv a
distribuir, e nao autoriza terceiro a redistribuir. O PDF integral **nao** entra no repositorio
e esta na tabela de Exclusoes deste manifesto, com o motivo e com o sha256 — que e a saida que
`OP-265` nomeia para o caso em que copiar nao e possivel. Quem auditar baixa a mesma URL,
computa o mesmo digest e reproduz os mesmos trechos pelos numeros de linha.

#### 2.3 O que voce pode e o que voce nao pode afirmar a partir dele

O proprio extrato tem uma secao 4 que separa as duas coisas, e ela e normativa para voce.
**Estabelece:** que existe documento publico datado de 28/set/2007 que enuncia a assintotica e
**escreve a demonstracao** dela; que o caso `m=1, n=2` com a constante `2 log 2` e nomeado pelo
proprio artigo; que a funcao do enunciado e `omega`; que o artigo **atribui** o Teorema 2 a
Erdos citando `[Erd79]`. **Nao estabelece:** que a atribuicao a Erdos seja verificavel na fonte
primaria — os dois artigos de Erdos nao foram lidos por ninguem nesta cadeia, nem por este
montador; que o Teorema 2 alcance `Omega` (isso e a ponte de `T-059`, secao 3); que o artigo
tenha sido publicado em periodico revisado por pares.

**A primeira dessas tres e metade do seu criterio de morte.** Leia a secao 5.

#### 2.4 A transcricao de T-059 confere com a fonte

Este montador comparou os blocos verbatim do extrato com a prosa transcrita a mao em
`arquivos/research/tarefas/T-059/bundle/instrucoes.md` secao 1.2 — que tambem esta no bundle,
agora com sha256. As frases conferem; o que difere e formatacao, porque `pdftotext -raw` quebra
formula em varias linhas e `T-059` reescreveu para leitura. **Nao ha divergencia de conteudo
medida.** Registre isso como leitura deste montador, nao como medicao sua: voce nao pode rodar
o `pdftotext`, e o extrato ja e o objeto congelado.

A unica discrepancia descritiva encontrada e inocua e esta explicada no extrato: `T-059` diz
"15 paginas" e o arquivo PDF tem 6 paginas fisicas. As duas leituras estao certas — 15 e a
paginacao interna do artigo (e o numero que o proprio arXiv declara na pagina de abstract), 6 e
o numero de folhas do PDF.

### 3. O portao de precedencia interno, com o comando que o produziu

Regra `AGENTS.md` 2.10: numero nomeia comando. Rodado em 2026-08-20 na raiz do repositorio, por
este montador, sobre os tres livros-razao — regex de distancia cobrindo `2 ln 2` em qualquer
grafia, `1,386`, `Xylouris`, `0709.4676` e `Erdos` com as tres acentuacoes.

Saida completa, duas linhas:

    legacy/brain/REGISTRY.md:208:2·ln2
    legacy/brain/REGISTRY.md:210:Erdős

| livro-razao | ocorrencias |
|---|--:|
| `legacy/brain/REGISTRY.md` | 2 (linha 208 e linha 210) |
| `legacy/brain/.research/RETRACTIONS.md` | 0 |
| `legacy/brain/.research/STATE.md` | 0 |

A linha 208 e a linha do claim `C-093` — a copia congelada esta em
`arquivos/legacy/brain/REGISTRY.md`. A linha 210 e `C-100` (limite espectral da coprimalidade)
e cita "Erdős 1962", grafo de coprimalidade: **outro objeto**, sem relacao com o item 7.

**A busca por lista de grafias foi deliberadamente nao usada.** `OP-074`, `OP-093`, `OP-149` e
`OP-253` mediram, cada uma, a mesma falha: lista literal de termos nao alcanca a grafia real
(`2·ln2`, com ponto medio U+00B7), e classe de bytes tambem falha em multibyte. Em `T-059` a
lista de 17 grafias leu **zero** onde a regex de distancia le 1. Aqui a varredura e por regex de
distancia desde o inicio.

Leitura conservadora, que e a que o papel manda em divergencia: o tema **nao** toca claim
retratado (`RETRACTIONS` le 0) e **nao** toca claim confirmado (`C-093` esta amarelo). Note que
o portao existe para tarefa que afirma **novidade**, e esta afirma o contrario — que o item e
conhecido. O portao e reportado por completude, nao porque decida algo aqui.

**Limite conhecido, herdado integralmente** (`OP-179`, `OP-247`): o portao mede **simbolo, nao
forma**. Esta varredura nao prova que nenhum documento do repositorio enuncia esta assintotica
com outra notacao. Declare esse limite na entidade.

### 4. O que a entidade tem de conter

O formato e o de `arquivos/research/evidencias/externas/MED-C093-omega-central-2ln2.md`, que
esta no bundle junto com o `.log.md` dele — os dois sao o seu modelo de forma, nao de conteudo.
O schema esta em `arquivos/research/schemas/evidencia.schema.md` e os vocabularios canonicos em
`arquivos/research/taxonomia/enunciados.md` (campo `tipo_enunciado`),
`arquivos/research/taxonomia/estados.md` (campos `estado_epistemico`, `originalidade`, `rigor`)
e `arquivos/research/taxonomia/relacoes.md` (campos `relacoes`, `modo_sustentacao`).

**Todo valor de campo classificatorio tem de sair desses arquivos congelados.** Valor fora do
vocabulario e defeito que o validador pega, e escolher valor "parecido" e o mesmo erro que o
papel proibe em constante numerica.

Duas restricoes que **nao** sao escolha sua:

1. `originalidade: originalidade_aprovada` e **proibido**. `estados.md` diz, verbatim: *"Somente
   decisão humana autorizada após busca de precedência pode registrar `originalidade_aprovada`.
   Busca sem resultado não prova originalidade."* Voce nao e decisao humana autorizada;
2. o campo que aponta para `C-093` **nao muda o estado dele**. Escrever uma entidade sobre um
   claim nao move o claim. Se qualquer frase sua puder ser lida como promocao, rebaixamento ou
   reclassificacao de `C-093`, o criterio de morte disparou.

O `.log.md` companheiro e **obrigatorio** e nao e opcional por gosto: `historico-de-arquivo.md`
(no bundle) exige um companheiro para todo `.md` sob `research/`, criado **no mesmo ato**, e o
`motivo` da entrada 1 tem de responder *por que o arquivo precisou existir*, nao descrever o
ato. `motivo` com menos de 20 caracteres e recusado pelo validador; "criacao do documento" e
descricao do ato e sera recusado pelo revisor.

O `digest_depois` da entrada 1 e os 12 primeiros caracteres do sha256 do arquivo alvo **depois**
de escrito. Escreva o `.md` primeiro, compute, depois escreva o `.log.md`.

### 5. O criterio de morte, e como nao disparar nenhum dos dois ramos

Verbatim do front matter de `tarefa.md`, que vale como escrito la:

> a tarefa falha se a evidencia produzida afirmar autoria de Erdos sem a ressalva de fonte
> primaria nao lida, ou se promover, rebaixar ou reclassificar `C-093` — que continua amarelo e
> cuja barra e do `revisor-integrador`

E uma disjuncao: **qualquer** dos dois ramos derruba a tarefa.

**Ramo 1 — autoria.** O que esta estabelecido e **precedencia** (documento publico de 2007 com
enunciado e demonstracao escrita), nao **autoria**. A formula que `T-059` secao 2.1 fixa, e que
voce deve usar, verbatim: *"atribuído a Erdős ([Erd79]) por Xylouris (2007); fonte primária não
verificada"*. "Teorema de Erdős" liso dispara o criterio. "Teorema de Erdős (1979)" dispara o
criterio. A ressalva anda **junto** da atribuicao, no mesmo lugar em que ela aparece — nao
apenas numa secao de limitacoes no fim.

Registre tambem que `T-080` existe e foi criada para exatamente isso: obter e ler as duas fontes
primarias, ou registrar o negativo com rastro. A entidade que voce escreve e o que se pode
afirmar **hoje**; ela nao fecha a pergunta de autoria.

**Ramo 2 — o claim.** Nao escreva que `C-093` deva ser promovido, rebaixado ou reclassificado,
e nao escreva que ele foi. O item 7 deixar de ser candidato a originalidade e um fato sobre o
**item 7**, e a consequencia — anotar `[Teorema conhecido]` no preprint — e proposta, nao ato.
Se voce quiser propor, o canal e `outbox/propostas.md`; quem decide e o revisor.

### 6. Entradas do bundle e para que servem

- `arquivos/research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md` — **a fonte
  externa congelada**, com cadeia de custodia e quatro blocos verbatim. E a novidade desta
  montagem em relacao a de `T-059`, por `OP-265`;
- `arquivos/research/tarefas/T-059/outbox/resultado.md` — **a origem direta**. Secao 1 (a
  decisao), secao 2 (a citacao nomeada), secao 2.1 (a cadeia de atribuicao de tres elos e a
  formula da ressalva), secao 3 (a ponte `omega -> Omega`, demonstrada e medida), secao 4 (as 14
  buscas com data e termo, e as 6 fontes nao lidas), secao 8 (por que a consequencia e anotacao
  e nao promocao), secao 9 (as nove limitacoes);
- `arquivos/research/tarefas/T-059/bundle/instrucoes.md` — a varredura externa congelada por
  aquele montador: secao 1.1 (as 14 buscas), 1.2 (a transcricao verbatim de Xylouris), 1.3 (os
  registros OEIS A023816 e A022559). Agora com sha256, que era o que faltava;
- `arquivos/research/tarefas/T-059/outbox/propostas.md` — a proposta que criou **esta** tarefa,
  com o motivo declarado e o criterio de morte como foi escrito antes do carimbo;
- `arquivos/research/tarefas/T-059/tarefa.md` — o contrato de `T-059`;
- `arquivos/research/tarefas/T-054/outbox/resultado.md` — a avo. Secao 6.1 e onde a metade
  **identidade** do item 7 foi decidida como Legendre [conhecido]; secao 6.4 registra a acao de
  auditoria da P-012 que nunca foi aplicada;
- `arquivos/research/tarefas/T-054/tarefa.md` — o contrato da avo;
- `arquivos/research/evidencias/externas/MED-C093-omega-central-2ln2.md` e o `.log.md` dele —
  **o modelo de forma**, e o par desta entidade do lado do valor;
- `arquivos/research/evidencias/_templates/evidencia.md` — o template canonico;
- `arquivos/research/oportunidades/OP-119-....md` — a oportunidade que gerou `T-054`, com a
  contradicao `3/2` x `2ln2` que abriu toda a linha;
- `arquivos/research/oportunidades/OP-265-....md` — a oportunidade de custodia de fonte externa,
  que e a razao de o extrato existir. Leia antes de escrever a secao de proveniencia;
- `arquivos/legacy/brain/REGISTRY.md` — linha 208: `C-093`, o status amarelo, a auditoria P-012
  e a acao "Citar `[Teorema conhecido]` no preprint";
- `arquivos/legacy/brain/propostas_arquivadas/P-012_.../PROPOSTA.md` — linha 62, o item 7 como
  escrito;
- `arquivos/legacy/brain/.research/RETRACTIONS.md` e `.../STATE.md` — os dois livros-razao onde
  a varredura da secao 3 leu zero.

### 7. Saidas e criterios de aceitacao

Obrigatorias, as tres na `outbox/` da tarefa:

- `resultado.md`;
- `PREC-C093-item7-xylouris-2007.md`;
- `PREC-C093-item7-xylouris-2007.log.md`.

Opcional: `propostas.md`.

Uma entrega e aceita se, e somente se:

1. **a entidade existe e passa no schema** — front matter completo, todo valor classificatorio
   vindo dos vocabularios congelados no bundle, e `.log.md` companheiro com `alvo` correto,
   entrada 1 do tipo `criacao`, `motivo` que responde *por que* e `digest_depois` batendo com o
   sha256 curto do arquivo alvo;
2. **a entidade registra as duas metades do item 7** — a identidade (Legendre, via `T-054` 6.1)
   e a assintotica (Xylouris 2007 Teorema 2 mais a ponte) — e **nomeia a ponte**
   `Omega - omega = O(sqrt n / log n)` explicitamente, com o motivo de ela ser necessaria
   (`omega` conta distintos, o item 7 conta com multiplicidade);
3. **a atribuicao a Erdos aparece sempre com a ressalva** de fonte primaria nao lida, na forma
   da secao 5, e `T-080` e nomeada como a tarefa que pode fecha-la;
4. **a proveniencia da fonte externa e citavel sem o bundle** — a entidade carrega a URL, a data
   do download, o sha256 do PDF e o modo de extracao, de modo que um terceiro reproduza o
   material sem acesso a esta pasta. Este e o ponto que `OP-265` existe para cobrar;
5. **nao promove, rebaixa nem reclassifica `C-093`**, e nao propoe promocao;
6. **cita verbatim, com caminho e linha das copias congeladas em `arquivos/`**, toda afirmacao
   sobre o que uma fonte diz;
7. **declara limitacoes** — no minimo: a autoria nao verificada; `Xylouris` ser preprint arXiv
   sem verificacao de publicacao revisada por pares; o limite simbolo-contra-forma do portao
   (secao 3); e que nenhuma pessoa nesta cadeia leu os artigos de Erdos.

### 8. O que este montador NAO decidiu

1. **A classificacao epistemologica da entidade.** Eu dou o schema, os vocabularios congelados e
   as duas restricoes da secao 4. Qual `tipo_enunciado`, `estado_epistemico`, `rigor` e
   `originalidade` a entidade carrega e leitura sua, justificada por citacao — nao minha;
2. **O nome do arquivo, em definitivo.** Escolhi `PREC-` e travei a allowlist nele para que a
   entrega nao seja recusada por nome. Se estiver errado, e defeito meu: secao 0.2;
3. **Se a transcricao de `T-059` secao 1.2 e fiel.** Comparei e nao achei divergencia de
   conteudo (secao 2.4), mas isso e leitura, nao medicao com comando reproduzivel dentro do seu
   bundle. O objeto que vale e o extrato hasheado;
4. **Nada sobre os itens 5 e 6 de `C-093`.** `T-059` decidiu o item 7 e so ele. Os outros
   continuam onde a auditoria P-012 os deixou.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| PRP-PROPOSTAS-ARQUIVADAS-P-012-KUMMER-CARRIES-FATORACAO-BIPARTIDA-PROPOSTA | legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md | 3c27edfa8cd1d5ed4cb628a2b12d5ce7a27aee0e461b3e533927dbe93434e13b | fonte cientifica autoritativa |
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

| XYL-0709-4676-extrato | research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md | 3bf5f8b8587a6732998b04342b5b41c9e7ab382515bf950b4acd7be8b1f7bde3 | A FONTE EXTERNA CONGELADA: arXiv:0709.4676 com cadeia de custodia (URL, data, sha256 do PDF, extracao) e quatro blocos verbatim. Existe por OP-265 |
| T-059-resultado | research/tarefas/T-059/outbox/resultado.md | c2ff5dba0482fd59f7ba8cc8715bc1f815aa41ab6f860d0054d65a8eab0b2201 | A ORIGEM DIRETA: secao 1 (a decisao), 2 (a citacao), 2.1 (a cadeia de atribuicao e a formula da ressalva), 3 (a ponte omega->Omega, demonstrada e medida), 4 (as 14 buscas), 8 (anotacao e nao promocao), 9 (limitacoes) |
| bundle:dfd8aae3-f2c4-4d6e-9d44-5c7623fa0e63:instrucoes | research/tarefas/T-059/bundle/instrucoes.md | 95af21515026f57c5b43ed463e47589939b2ac07fa624a623d5443a3f7ef9809 | a varredura externa congelada em T-059: secao 1.1 (14 buscas com data e termo), 1.2 (a transcricao verbatim de Xylouris), 1.3 (OEIS A023816 e A022559). Agora com sha256, que era o que OP-265 mediu faltar |
| PROP-T-059 | research/tarefas/T-059/outbox/propostas.md | c7fecd7bd22fd29bfd8427a7432db5947797ee31a4423844ef2f3b3e0a16106d | a proposta que criou ESTA tarefa, com o motivo declarado e o criterio de morte antes do carimbo, mais a nota de classe de OP-212 |
| T-059 | research/tarefas/T-059/tarefa.md | f9928a969a78d4ef8629c7b3077e3bbd69f8f515763cea59c52eb9603c511f4d | o contrato da tarefa-mae |
| T-054-resultado | research/tarefas/T-054/outbox/resultado.md | 76c217b9314074606e2000a6a1907ee0b93283de1bb9a4699999a3e0b2b33a50 | a avo: secao 6.1 decide a metade IDENTIDADE do item 7 como Legendre [conhecido]; 6.4 registra a acao de auditoria da P-012 nunca aplicada |
| T-054 | research/tarefas/T-054/tarefa.md | da8615ecbdd9fbaaffa570d081717bdea14994d45304e5cd411862310a88d025 | o contrato da avo |
| MED-C093-omega-central-2ln2 | research/evidencias/externas/MED-C093-omega-central-2ln2.md | 410aa05a5bf83503032eaa080e4abf0ae4b959fcbabad54df0ea2704f81e5013 | O MODELO DE FORMA, e o par desta entidade do lado do VALOR: a medicao ate n=1e8 que decide 2ln2 contra 3/2 |
| research.historico.evidencias-externas-med-c093-omega-central-2ln2 | research/evidencias/externas/MED-C093-omega-central-2ln2.log.md | 10f43d4eb02c13cba3ed3cce0dfc76ae1d3adaf13c14ab328be7244da823842d | o modelo de forma do .log.md companheiro que a entrega desta tarefa tambem exige |
| research.template.evidencia.v1 | research/evidencias/_templates/evidencia.md | a4cbde86007dc38bc78d2f51bc5917b086bb6577dc5cc33baf520ae4311071cc | o template canonico de dossie de evidencia |
| OP-119 | research/oportunidades/OP-119-rota-22-prova-lim-omega-c-2n-n-pi-n-3-2-mas-o-item-7-do-prop.md | 0f8c7750d9d44726bd4e3466e7a3a933da908f8f979ff682e34033a2526d8a85 | a oportunidade que abriu toda a linha: a contradicao 3/2 x 2ln2 entre a Rota 22 e o item 7 |
| OP-265 | research/oportunidades/OP-265-a-fonte-externa-que-decide-a-precedencia-nao-entra-no-bundle.md | b474997a98452ad65cf6215aa849fff9bd19c1a5ea79598b9485814e7dc4b424 | a oportunidade de custodia de fonte externa: a razao de o extrato XYL existir e o que a entidade tem de carregar de proveniencia |
## Exclusoes

| caminho | motivo |
|---|---|

| https://arxiv.org/pdf/0709.4676 (PDF integral, 184.671 B, sha256 7116221a689c32756064db60edc03514249b32b3c054b467bbd4903dd1245495) | LICENCA. O arXiv declara `assumed-1991-2003` para esta submissao: autoriza o arXiv a distribuir, nao autoriza terceiro a redistribuir. Redistribuir os 26.649 caracteres do texto extraido seria copia integral. O que entrou no bundle foi citacao: quatro blocos verbatim em `XYL-0709-4676-extrato.md`, com URL, data, digest do PDF e numeros de linha da extracao, de modo que a auditoria seja reproduzivel sem a copia. Esta linha existe porque OP-265 exige que a fonte externa apareca OU com sha256 OU nas Exclusoes com o motivo — aqui aparece nas duas |
| Erdos P., Some unconventional problems in number theory, Acta Math. Acad. Sci. Hungar. 33 (1979), 71-80, teorema na p. 77 | artigo primario da ATRIBUICAO do Teorema 2. Sem copia aberta localizada em 2026-08-20 pela varredura de T-059; este montador nao repetiu a busca, que e o objeto de T-080. Chega ao bundle apenas por citacao de terceiro nomeada, congelada no bloco 3.4 do extrato XYL. E a razao de a ressalva de autoria ser metade do criterio de morte |
| Erdos P., Uber die Anzahl der Primfaktoren von (n k), Arch. Math. 24 (1973), 53-54 | artigo do enunciado mais fraco que Xylouris usa como base da demonstracao. Mesma razao: sem copia aberta localizada, chega so por citacao de terceiro, congelada no mesmo bloco 3.4 |
| research/revisoes/RC-T-059-*.md (parecer de merito sobre T-059) | parecer sobre o MERITO de T-059. Esta tarefa nao rejulga T-059 — ela transcreve a decisao dela para superficie citavel (Instrucoes 0.1). Incluir o parecer convidaria o executor a reabrir merito que nao e papel dele, e o achado 2 daquele parecer ja chegou aqui pelo canal certo, como OP-265, que esta no bundle |
| research/oportunidades/OP-263-*.md (coeficientes de pi(sqrt 2n) divergentes entre MED-C093 e o preprint da Rota 24) | divergencia de redacao no modelo de `n` finito, medida em T-059 secao 6.1 como 1,115e-4 em unidades de pi(n) contra 0,1076 que separa 2ln2 de 3/2. Nao toca procedencia: move numero de modelo, nao decide quem enunciou primeiro |
| legacy/labs_archive/relacao_primo_quadrado_avancado/paper_kummercarries.tex e 24_Rota_..._Preprint.md | as duas superficies onde a assintotica esta escrita, e onde a anotacao `[Teorema conhecido]` acabaria caindo. Ficam fora de proposito: incluir o alvo de uma edicao futura num bundle cuja tarefa nao pode editar nada convida a edicao que o escopo proibe. A linha 47 do .tex e a 195 do preprint estao citadas verbatim dentro de T-059-resultado, que esta no bundle |
| legacy/labs_archive/relacao_primo_quadrado_avancado/paper_kummercarries.pdf | binario de 2.168.581 B, nao textual e acima do teto. Limite herdado de T-054 secao 6.3 e de T-059: divergencia entre o PDF compilado e o .tex ficaria invisivel. Nao resolvido aqui |
| Sander (Monthly 102, 1995), Erdos-Graham-Ruzsa-Straus (Math. Comp. 29, 1975), Hassani (arXiv:math/0606316), Cambridge `on_the_prime_factorization_of_binomial_coefficients.pdf` | as quatro fontes que a varredura de T-059 nomeou e nao leu (paywall JSTOR, escopo diferente, nao lido, servidor devolveu HTML). Estao listadas com desfecho em T-059-resultado secao 4, que esta no bundle. Nenhuma sustenta carga na decisao de procedencia |
## Referencias nao resolvidas

| referencia | motivo |
|---|---|
