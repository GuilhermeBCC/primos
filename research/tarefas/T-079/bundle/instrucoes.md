---
id: bundle:a7159b53-35cb-4709-93e6-eab863aa1cb3:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:a7159b53-35cb-4709-93e6-eab863aa1cb3
---

# Instrucoes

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

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
