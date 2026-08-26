---
id: bundle:5d26ff5b-066f-4bd7-828b-c6af328ed553:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:5d26ff5b-066f-4bd7-828b-c6af328ed553
---

# Instrucoes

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

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.
