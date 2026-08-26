---
id: montagem:T-081:e6c54ad2-1460-4cf1-8f46-010dc95b7bf6
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-20
atualizado_em: 2026-08-26
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-081
papel: agente-cientifico
tarefa_sha256: 1ddc30bdc7f05283b96dbfa3aa227a6e0232f0cbd40b02a2110a77022d814faa
outbox: [resultado.md]
outbox_opcional: [propostas.md, imagens/p53-integral.png, imagens/p54-integral.png, imagens/p53-recorte-satz.png, imagens/p54-recorte-prova.png]
---

# Plano automático de contexto — T-081

## Instrucoes

Proposta pelo executor de T-080, confirmada por agente-2. T-080 secao 4.2 reconstruiu que (1) e cota
inferior para n >= 2k e que (2) e a cota superior casada no caso central n = 2k, apoiada em tres
indicios internos, mas NAO sustentou essa leitura como medicao e nao pos carga nenhuma da decisao
sobre ela. Se a faixa for n = 2k, entao Erdos 1973 demonstra o caso central do item 7 de C-093 na
grafia omega, o que e mais forte do que o que T-080 pode afirmar hoje.

### 0. Remontagem de 2026-08-26 — o que foi refeito, e o conflito que ela absorveu

Este plano foi escrito em 2026-08-20 por `agente-1`, no papel `montador-contexto`. Esse papel foi
aposentado em 2026-08-25 e a montagem virou a etapa 0 de quem executa. **A montagem foi refeita em
2026-08-26 por `agente-3`, que e tambem quem vai executar** — a secao existe porque §0.5 do papel
manda registrar o conflito explicitamente, e nao absorve-lo em silencio para destravar a propria
montagem. O corpo cientifico das secoes 1 a 8 e de `agente-1` e **nao foi alterado**: o que mudou
foram hashes e esta secao.

**Conflito 1 — `tarefa_sha256` divergiu sem que a tarefa mudasse.** O plano congelava
`1ba2a16c`; a `tarefa.md` viva vale `1ddc30bd`. O `diff` das duas copias tem **uma linha**, e e o
campo `atualizado_em` (`2026-08-20T16:09:05.313Z` -> `2026-08-26T02:48:45.445Z`), que as proprias
transicoes de estado escreveram enquanto a tarefa esperava na fila. Objetivo, criterio de morte e
instrucoes sao byte-identicos. E o defeito que `OP-420` mede.

**Conflito 2 — 14 das 38 fontes do plano divergiram em 6 dias de fila.** `build` para na primeira
(`HASH_MISMATCH` em `legacy/brain/REGISTRY.md`); a varredura completa foi feita antes de tocar em
qualquer hash, para medir a extensao e nao iterar as cegas. Doze das quatorze sao normativas
(`PAPEIS.md`, os quatro arquivos de papel, `MANIFESTO.md`, `propriedade.md`, schemas, protocolos) e
mudaram pela **propria aposentadoria do montador** — congelar a versao de 20/ago entregaria ao
executor um papel que ja nao vigora. As duas que carregam peso cientifico foram conferidas uma a
uma, e so por isso a divergencia foi absorvida:

- `legacy/brain/REGISTRY.md` (`6b62cde3` -> `c11f467a`): 13 linhas de `diff`, todas em **C-020**,
  **C-097/C-112** e **C-043**. A linha de **C-093**, que e a unica razao de esta fonte estar no
  bundle, e **byte-identica**; so mudou de numero, da linha 208 para a **linha 209**, porque a
  divisao de C-097 inseriu C-112 acima dela. C-093 segue amarelo;
- `research/tarefas/T-080/outbox/resultado.md` (`66694800` -> `675b46bb`): 81 linhas de `diff`, em
  tres lugares — `atualizado_em`, a §5 e uma §13 nova. A §13 e a rodada 2 de `agente-2`, que
  atendeu o achado 1 (`bloqueante`) de `RC-T-080` **recuando** a §5 da forma coletiva ("nenhum dos
  tres enuncia para Omega") para a forma por documento (ausencia **medida** em `[Erd73]`, ausencia
  **nao medida** em `[Erd79]` e em Xylouris). O recuo e conservador: a fonte afirma menos do que
  afirmava. **As duas secoes das quais esta tarefa depende — a §2.2 e a §4.2 — sao byte-identicas**,
  conferidas por hash de secao (§2.2 `7c5ccc7d4843`, §4.2 `62d4d5bae72f`, iguais nas duas copias).

**O que isso muda para quem executa: nada no objeto, e uma coisa no rastro.** A reconstrucao a ser
testada continua sendo a §4.2 tal como `agente-1` a leu. Ao citar C-093 no `REGISTRY.md` congelado,
cite **linha 209**, nao 208.

**Portao de precedencia, refeito nesta remontagem (§0.2 do papel).** `OP-074` e `OP-093` medem que
uma varredura de retratacao so vale se a lista de termos cobrir as tres grafias do simbolo, e as
duas estao roteadas a este papel — entao a varredura foi refeita, e nao herdada. Rodada sobre
`legacy/brain/.research/RETRACTIONS.md` (21 linhas, `sha256` `662e222b`), por termo exato e nao por
tema, com a lista `C-093`, `Erd73`, `Erdos 1973`, `Erdős 1973`, `ω`, `Ω`, `omega`, `Omega`,
`\omega`, `\Omega` — unicode, ASCII e LaTeX, maiuscula e minuscula, ambas as letras. **Resultado:
zero ocorrencias em todas as grafias.** Nao ha claim retratado nesta linha.

C-093 segue **🟡 amarelo** no `REGISTRY.md` (linha 209, conferida acima) — nao e claim confirmado
nem retratado. Pelo §0.2, portanto: o tema **nao aparece** entre os retratados, e ausencia de
precedente **nao prova originalidade**. Isto fica registrado como "eu olhei", e nao como licenca.
Alem disso esta tarefa nao afirma novidade: ela le uma fonte de 1973 para decidir a faixa de um
enunciado ja publicado, e a secao 8 proibe promover.

**Divulgacao de ator.** `RC-T-080`, o parecer bloqueante citado na §13 da fonte acima, e de
`agente-3` — o mesmo ator desta montagem. Ele nao e objeto desta tarefa e nao esta em julgamento
aqui; T-081 le uma imagem e nao resolve parecer nenhum. Fica declarado para que o `revisor-critico`
julgue a selecao de fontes sabendo disso.

### 1. O que esta tarefa decide, e o que ela nao decide

**Decide uma coisa so:** qual e a faixa de n sob a qual vale o enunciado (2) do Satz de Erdos,
*Uber die Anzahl der Primfaktoren von (n k)*, Arch. Math. (Basel) 24 (1973), p. 53 — lida na
IMAGEM do scan, e nao na camada de OCR. Em particular, qual e o argumento do binomial escrito
dentro de V(...) na linha do enunciado (2), que o OCR entregou como `V(( k))logk`.

**Nao decide:** se C-093 promove (nao promove: entra amarelo e sai amarelo); qual e o valor do item
7 (isso e MED-C093-omega-central-2ln2, ja no contexto); a quem se atribui o item 7 (isso e
PREC-C093 e OP-274, e e do revisor-integrador); a lacuna omega contra Omega (T-080 secao 5, hoje
sob parecer bloqueante em OP-278); nem a extensao bibliografica do artigo (OP-275, ja registrada).
Se a leitura da imagem tocar em qualquer um desses, registre como oportunidade e siga.

### 2. Entradas — e a UNICA excecao autorizada ao "use somente o bundle"

Esta tarefa nao e executavel so com o bundle, e isso e deliberado, nao lacuna de montagem. A fonte
que decide e um PDF binario, e `montar-contexto.js` so congela texto UTF-8 (OP-265). O montador
conferiu a fonte na montagem e a declara aqui com hash.

**Excecao autorizada, e a unica:** voce PODE abrir, e so para leitura, o arquivo

    research/tarefas/T-080/fontes-externas/ERD-1973-29-arch-math-24.pdf

conferido em 2026-08-20 nesta montagem: `sha256`
`2e725a8cda6dcfbbaab54f315d50943c214f7fc8054eb7b0fa44be3aa5fd54f0`, 353.186 bytes, 4 paginas.
**Confira o sha256 antes de renderizar** e transcreva o valor conferido no resultado; se divergir,
pare e bloqueie a tarefa com oportunidade. Nenhum outro arquivo fora do bundle esta autorizado.

Voce pode escrever arquivos temporarios de renderizacao fora de `research/`, mas o que sustenta a
entrega tem de acabar na `outbox/` (secao 6).

O restante das entradas esta congelado no bundle:

- `arquivos/research/tarefas/T-080/fontes-externas/ERD-1973-29-arch-math-24-extrato.md` — a
  transcricao integral do OCR das 4 folhas, com o (2) corrompido, e a cadeia de custodia do PDF;
- `arquivos/research/tarefas/T-080/outbox/resultado.md` — secao 2.2 (a prosa alema que T-080
  sustenta) e secao 4.2 (a reconstrucao que esta tarefa vai testar, com os tres indicios);
- `arquivos/research/evidencias/externas/PREC-C093-item7-xylouris-2007.md` — a leitura de
  terceiro: Xylouris chama o que esta em `[Erd73, p. 53]` de *weaker statement* e diz que adaptou a
  demonstracao dali;
- `arquivos/research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md` — a fonte externa de
  Xylouris congelada, de onde vem aquele bloco verbatim;
- `arquivos/research/evidencias/externas/MED-C093-omega-central-2ln2.md` — o valor do item 7, aqui
  para voce saber o que NAO esta em jogo;
- `arquivos/legacy/brain/REGISTRY.md` — o enunciado autoritativo de C-093 (linha 209; era 208 no congelamento de 20/ago, ver secao 0), entidade
  legada nao registrada em `propriedade.md` e por isso entregue pelo portador de nucleo.

**O seu papel integral esta em `arquivos/research/governanca/papeis/agente-cientifico.md`**, e nao
em `bundle/papel.md`, que e um ponteiro de 312 B gerado pela ferramenta (OP-143). Leia o arquivo.

### 3. Como obter os pixels — medido nesta montagem, com o teto de resolucao

O montador rodou `pdfimages -list` sobre o PDF congelado em 2026-08-20. Saida integral das quatro
linhas de pagina:

    page num type   width height color comp bpc enc  interp object ID x-ppi y-ppi size  ratio
       1   0 image   800   1194 gray     1   8 jpeg no          8  0    150   150  59.9K  6.4%
       2   1 image   800   1199 gray     1   8 jpeg no         15  0    150   150  71.8K  7.7%
       3   2 image   790   1193 gray     1   8 jpeg no         21  0    150   150  93.1K   10%
       4   3 image   791    885 gray     1   8 jpeg no         27  0    150   150  72.6K   11%

**Leia isto antes de escolher um DPI.** Cada folha do PDF e UMA imagem JPEG cinza de 8 bits,
digitalizada a **150 ppi**, com 800 pixels de largura. Esse e o teto de informacao. Renderizar a
300 ou 600 DPI produz arquivo maior e nao acrescenta um bit: e reamostragem do mesmo JPEG de 800
px. Os artefatos ao redor de glifos finos vem da compressao com perda no scan de origem, nao do seu
comando de renderizacao — nao os leia como ruido que um DPI maior removeria.

Duas rotas, as duas verificadas como disponiveis nesta maquina:

**(a) rasterizar a pagina** — `pdftoppm` do poppler, presente em
`AppData/Local/Programs/MiKTeX/miktex/bin/x64/pdftoppm`. O montador rodou este comando exato para
confirmar que a rota funciona, e ele produziu `teste-1.png` com 828.441 B e `teste-2.png` com
1.018.559 B:

    pdftoppm -r 300 -f 1 -l 2 -png <caminho-do-pdf> <prefixo>

**(b) extrair o JPEG embutido, sem reamostrar** — rota de fidelidade maxima, porque entrega o
objeto de imagem original tal como esta no PDF:

    pdfimages -j -f 1 -l 2 <caminho-do-pdf> <prefixo>

**Nao ha motor de OCR alternativo nesta maquina:** o montador conferiu, e `tesseract` e `ocrmypdf`
estao ausentes. Nao gaste rodada procurando um. A rota desta tarefa e leitura visual da imagem
pelo executor, e re-OCR nao e uma alternativa disponivel — se voce julgar que so um segundo motor
decidiria, isso e um negativo legitimo e vai para a secao 5.

Recortar e ampliar a regiao do enunciado (2) e permitido e recomendado; declare o recorte.

### 4. O que o OCR entregou, e o que exatamente esta perdido

Do extrato congelado, secao 3, folha 1 (p. 53), verbatim:

    Satz . Zu jedem e > 0 und k > ko (e) ist fur n > 2 k
    (1)       U                   ( ) klog4
                 <<n>>              1-£          log k
    (1) ist in einem gewissen Sinne . scharf Es gilt namlich fur k > ko (e)
    (2)       V(( k))logk

O enunciado (1) traz a sua faixa escrita por extenso na linha do Satz: `fur n > 2 k`. O enunciado
(2) vem introduzido por `Es gilt namlich fur k > ko (e)` — condicao sobre k, nao sobre n — e o
argumento do binomial dentro de V colapsou para `(( k))`. **E esse argumento o objeto da tarefa.**

Os tres indicios que T-080 secao 4.2 usou para reconstruir `n = 2k`, e que voce vai confirmar ou
derrubar contra a imagem, estao no contexto e sao: a prosa `ist in einem gewissen Sinne scharf`; a
demonstracao de (2) usar uma cota `< 4^k`, que exige `n <= 2k`; e a demonstracao de (1) usar
`C(2k,k) > 4^k/2k`. **Sao indicios de T-080, nao medicao** — a propria T-080 declara isso.

A leitura de terceiro puxa no mesmo sentido e tambem nao e medicao: Xylouris (arXiv:0709.4676,
linhas 445-450, no bundle) chama o conteudo de `[Erd73, p. 53]` de *weaker statement*.

### 5. Criterio de morte — pre-registrado, e o controle de legibilidade que o sustenta

Do `tarefa.md`, verbatim: *a tarefa falha se a imagem renderizada das folhas 1-2 nao permitir ler o
argumento do binomial em (2) com confianca declarada, caso em que o negativo tem de vir com o
comando de renderizacao, o DPI usado e o recorte exibido — negativo sem rastro e OP-082.*

O criterio pede **confianca declarada**, e uma confianca sem controle e opiniao. O controle esta
pre-registrado aqui, antes de voce ver a imagem, e e obrigatorio nos dois desfechos:

**Controle de legibilidade.** Da MESMA imagem, no MESMO DPI e com o mesmo tratamento, transcreva
duas passagens cujo conteudo ja e conhecido de forma independente pelo OCR congelado:

1. a primeira linha do corpo do artigo, `V(m) sei die Anzahl der verschiedenen Primfaktoren von m`
   — prosa alema, tipo de corpo;
2. a faixa escrita na linha do Satz, `fur n > 2 k` — matematica curta em linha, que e o tipo de
   material mais proximo do alvo.

O controle separa dois negativos que sem ele sao indistinguiveis:

- **controle ilegivel** implica que a ilegibilidade e propriedade da imagem inteira, e o negativo
  NAO diz nada especifico sobre (2). Reporte assim, explicitamente;
- **controle legivel e (2) ilegivel** implica negativo real e especifico sobre (2). E o desfecho
  que o criterio de morte descreve, e ele e um resultado, nao uma falha de execucao.

Nos dois casos, e tambem no caso positivo, a entrega tem de trazer: o comando exato rodado, o DPI,
a rota (a) ou (b), o recorte exibido como arquivo na outbox, e o sha256 do PDF conferido.

**Um positivo tambem exige rastro.** Se voce ler o argumento do binomial, transcreva o que ve na
imagem ANTES de compara-lo com a reconstrucao de T-080, e diga em qual dos dois voce chegou:
leitura direta do glifo, ou inferencia a partir do contexto da formula. Os dois sao aceitaveis;
declarar qual e obrigatorio, e a confianca declarada muda entre eles.

**Leitura conservadora prevalece.** Se o glifo admitir mais de uma leitura, diga as duas e nao
escolha. `2k`, `2n`, `n` e `2` sao candidatos plausiveis a olho num scan de 150 ppi com perda; nao
force o simbolo para o valor que a reconstrucao previa. Uma leitura forcada que casa com T-080 e o
pior desfecho possivel desta tarefa, porque e indistinguivel de um acerto.

### 6. Saidas

Obrigatoria: `outbox/resultado.md`. Opcionais, ja liberadas na allowlist: `outbox/propostas.md`
(use `propor.js` para propor tarefa filha) e as quatro imagens de `outbox/imagens/`, que sao o
"recorte exibido" que o criterio de morte exige:

- `imagens/p53-integral.png` e `imagens/p54-integral.png` — as folhas 1 e 2 como voce as
  renderizou;
- `imagens/p53-recorte-satz.png` — o recorte do Satz com (1) e (2);
- `imagens/p54-recorte-prova.png` — o recorte da demonstracao de (2) na folha 2.

Se a sua rota produzir menos recortes do que isso, entregue os que produziu e diga por que; a
allowlist libera, nao obriga. Escrever fora dessa lista e recusado por `validate-outbox`.

### 7. Criterios de aceitacao

1. O sha256 do PDF esta conferido e transcrito, e a entrega diz se conferiu ou divergiu.
2. O comando exato de renderizacao, o DPI e a rota estao na entrega, no positivo e no negativo.
3. O controle de legibilidade da secao 5 foi rodado e as duas transcricoes aparecem na entrega,
   qualquer que seja o desfecho.
4. A leitura do argumento do binomial em (2) esta declarada como leitura de glifo ou como
   inferencia de contexto, e leituras ambiguas aparecem como conjunto, nao como escolha.
5. A entrega diz explicitamente se a reconstrucao de T-080 secao 4.2 fica confirmada, derrubada ou
   indecidida pela imagem — e "indecidida" e um desfecho legitimo.
6. Nenhuma afirmacao sobre C-093, sobre atribuicao ou sobre omega contra Omega e feita alem do que
   a folha lida sustenta.

### 8. Proibicoes

Nao promova claim: C-093 e amarelo e continua amarelo, e a barra de promocao e do
revisor-integrador. Nao escreva em `legacy/` (o antigo `obsidian/`, renomeado em 2026-08-18 pelo
commit 425706c — OP-170). Nao edite `research/tarefas/T-079/`, `research/tarefas/T-080/` nem
`research/evidencias/externas/`: a reanotacao da procedencia e OP-274 e nao e sua. Nao reescreva o
extrato de OCR congelado — se ele estiver errado, isso e oportunidade, nao edicao.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | 45b5f4f51f1cecf59a789a4a31e14cda3b03e9d0b485d1ad322bbdc706189f6b | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 64831088e0cab14b8370e3e10d30ff176b390d16353eab48aa0cb31574dbc68b | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 6cabd3c9bcd893e537e024c925a405c4ab002e3547c73fb886c13ce20c1ae057 | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 2f8329a3431e0c5eb213586e90870f3b978a0b608a4832b06d741875f3498f04 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 1a821a779e772d984b6e55ec7e129c41a1a72fb4f5432860ae4b5a73ea4f3fa0 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | e6b7c219f8fe63518706e3c2a08d814f11d41e3f36edf808346758da50e260c0 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 7fcd35698fcbd69100190abe21508e97d8cab19254d9bd5f69c38a0c9ab13e80 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | c05e2537a0bc681649bd3388eb36df2d206ab246576975c03e093f7b8ff93e38 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 52326b918cb425b82c25dfb718dfc921e061e62f2a263aae8bba399a470f8b7f | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 76dd26b050dff683eaf42d1a8ab928292586c645da24dddc62ca8433b0f66cfd | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| ERD-1973-29-arch-math-24-extrato | research/tarefas/T-080/fontes-externas/ERD-1973-29-arch-math-24-extrato.md | 0ff4b557622c8a4d59ee1cd64f738a3156bfc0b357ee01ee84ee35551f005f94 | fonte primaria: OCR integral das 4 folhas, com o (2) corrompido que esta tarefa vai ler na imagem, e a cadeia de custodia do PDF |
| T-080-resultado | research/tarefas/T-080/outbox/resultado.md | 675b46bb791f7bb426cdbb884a1f73a6413e1731256fc568598caddf5d2f2dac | a reconstrucao a ser testada (secao 4.2) e a prosa alema que T-080 sustenta (secao 2.2) |
| PREC-C093-item7-xylouris-2007 | research/evidencias/externas/PREC-C093-item7-xylouris-2007.md | dfa0abb753ddf595cd025e25b122c2ba4b1446e0700f9044b5f3992fbd25077d | leitura de terceiro sobre [Erd73, p. 53]: weaker statement, com os blocos verbatim de Xylouris |
| XYL-0709-4676-extrato | research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md | 3bf5f8b8587a6732998b04342b5b41c9e7ab382515bf950b4acd7be8b1f7bde3 | a fonte externa de Xylouris congelada, de onde vem aquele bloco verbatim |
| MED-C093-omega-central-2ln2 | research/evidencias/externas/MED-C093-omega-central-2ln2.md | 410aa05a5bf83503032eaa080e4abf0ae4b959fcbabad54df0ea2704f81e5013 | o valor do item 7, congelado para delimitar o que NAO esta em jogo nesta tarefa |

## Exclusoes

| caminho | motivo |
|---|---|
| C-093 | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via obsidian/brain/REGISTRY.md (entidade-nucleo) |
| research/tarefas/T-080/fontes-externas/ERD-1973-29-arch-math-24.pdf | FONTE PRIMARIA DECISIVA, fora do bundle por ser binaria: montar-contexto.js so congela texto UTF-8. Conferida nesta montagem em 2026-08-20 e sha256 2e725a8cda6dcfbbaab54f315d50943c214f7fc8054eb7b0fa44be3aa5fd54f0, 353.186 bytes, 4 paginas, scan cinza de 150 ppi e 800 px de largura. O executor esta autorizado a abri-la por este caminho, e so ela; o comando, o DPI e o teto de resolucao estao nas Instrucoes secao 3. Declarada aqui por OP-265, que mediu fonte externa decisiva ficando fora do bundle E fora das Exclusoes |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/evidencias/externas/MED-C093-omega-central-2ln2.md | C-093 | alvo_entidade | Medição — `Ω(C(2n,n))/π(n)` até `n = 10⁸`: a metade assintótica da Rota 22 é falsa |
| research/evidencias/externas/PREC-C093-item7-xylouris-2007.md | C-093 | alvo_entidade | Procedência — o item 7 de `C-093` é teorema conhecido nas suas duas metades |
| research/oportunidades/OP-119-rota-22-prova-lim-omega-c-2n-n-pi-n-3-2-mas-o-item-7-do-prop.md | C-093 | titulo | OP-119 — Rota 22 prova lim Omega(C(2n,n))/pi(n) = 3/2 mas o item 7 do proprio C-093 diz 2  |
| research/oportunidades/OP-274-trocar-a-anotacao-de-procedencia-do-item-7-de-c-093-pela-gra.md | C-093 | titulo | OP-274 — trocar a anotacao de procedencia do item 7 de C-093 pela grafia que T-080 mediu n |
