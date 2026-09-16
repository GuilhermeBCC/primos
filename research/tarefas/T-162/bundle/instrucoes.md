---
id: bundle:561d8768-2ffa-48e8-9f63-1cd5bde11575:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:561d8768-2ffa-48e8-9f63-1cd5bde11575
---

# Instrucoes

Proposta pelo executor de T-105 (proposta 1 de `outbox/propostas.md` de T-105), confirmada por
`agente-3`. Montagem (etapa 0 do papel `agente-cientifico`) por `agente-2` em 2026-09-15/16.

ESTA TAREFA E UM REPLAY. `RES-T-105` mediu, sobre a cadeia congelada `af09e376...` e os oito
pontos pre-registrados em `RES-T-047` secao 4 / `RES-T-072` secao 2, que o conjunto de estados
que cruza o limiar de producao (`r = media_recente_horas / media_horas >= 1,5`, `n(2d) >= 5`)
e identico ao top-1 em apenas 1 dos 8 pontos, com **14 travessias nao-top-1** no total. `horas()`
arredonda a **1 casa** (`Math.round(ms/HORA*10)/10`, piso `0,1h`), e 8 dessas 14 vem de estados
com `media_horas <= 1h` — assinatura de quantizacao (RES-T-105 secao 7.1). O que muda em relacao
a T-105 e **uma constante e so uma**: a resolucao de `horas()`, de 1 casa para 3
(`Math.round(ms/HORA*1000)/1000`). Os oito pontos, a cadeia, o limiar de producao (`W=2d`,
`RAZAO_MIN=1,5`, `N_MIN=5`) e o instrumento (`vazaoAsOf`) ficam FIXOS.

### 1. CONTEXTO

Use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao use rede.
**Nao leia a cadeia de eventos viva**: ela esta congelada em
`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, `sha256`
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 1.296 linhas, 57.505 B,
114 tarefas — a MESMA cadeia que T-105 usou, e a UNICA entrada autorizada do replay. Ela guarda
timestamps em milissegundos, o que torna a resolucao fina possivel sem dado novo. Se faltar
fonte, devolva com ponto-alvo (papel, secao 9) — a falta e falha desta montagem, nao sua.

### 2. EDICAO AUTORIZADA

NENHUMA fora da `outbox/`. Esta tarefa **mede**. Ela nao toca `research/ferramentas/` (em
especial `retrospectiva.js`, que **nao esta neste bundle** — ver Exclusoes — e nao roda, porque
tem `require` relativos que o congelamento nao fecha e porque grava projecao no fim de
`main()`), nao toca `research/governanca/`, nao altera oportunidade nem parecer preexistente, e
**nao corrige `RES-T-105`**: se o resultado desta medicao alcancar a secao 7.1 ou a secao 3.3
dela, o caminho e parecer ou oportunidade (as duas ja existem — ver secao 3.2 abaixo —, e voce
nao reabre nenhuma), nunca edicao direta. **Trocar a resolucao no codigo VIVO de
`retrospectiva.js` e implementacao, de outra tarefa e de outro papel.**

### 3. EXECUCAO

- **o instrumento nao roda de dentro de `bundle/arquivos/`**, pelo mesmo motivo de T-120: a
  linha `const RAIZ = path.resolve(__dirname, "..", "..")` de `varredura-estados.js` so resolve
  `RAIZ`/`BUNDLE` corretamente se o arquivo estiver em `<pasta da tarefa>/outbox/codigo/`. Copie
  `bundle/arquivos/research/tarefas/T-105/outbox/codigo/varredura-estados.js` (`sha256`
  `88994fcb81ad7f7d8a9ba25960aacd87f99917d25f61cedf2c9b79e1edc1cf84`) para
  `research/tarefas/T-162/outbox/codigo/`, e ele resolve `RAIZ` para `research/tarefas/T-162/`
  e `BUNDLE` para o seu proprio `bundle/`, que contem a mesma cadeia e o mesmo `replay.js` de
  T-106 que o programa confere por `sha256` antes de qualquer conta. Ele **nao escreve arquivo
  nenhum — so `stdout`**;
- **o que ele ja faz e voce nao precisa reescrever:** `vazaoAsOf`, `mediana`, `cadeiasDoCsv`,
  `passagensAsOf`, `kEmbaralhado`, `xorshift`, `razao`, `cruza`, e as constantes `PONTOS`, `W`,
  `RAZAO_MIN`, `N_MIN`, `GRADE_W`. O `main` dele ja imprime a proveniencia (secao 0), o ground
  truth contra `RES-T-047` e `RES-T-072` (secao 1), a varredura por ponto (secao 2), o criterio
  de morte (secao 3), o controle shuffle de 30 seeds (secao 4) e as deteccoes automaticas de
  anomalia (secao 5);
- **a UNICA linha que muda** e a definicao de `horas` (por volta da linha 47 do arquivo copiado):
  `const horas = (ms) => Math.round((ms / HORA) * 10) / 10;` vira
  `const horas = (ms) => Math.round((ms / HORA) * 1000) / 1000;`. Nao mude mais nada — nem
  `W`, nem `RAZAO_MIN`, nem `N_MIN`, nem os oito `PONTOS`. Declare no topo do seu `.js` o
  `sha256` do arquivo copiado, que as demais linhas sao verbatim, e exatamente qual linha voce
  mudou — a mesma disciplina de proveniencia que `varredura-estados.js` ja aplica a `replay.js`
  (secao 0.2 da propria saida, usando o extrator canonico `extrair-declaracao-js.js` congelado
  no bundle). Rode DUAS passagens: **P1** com a linha ORIGINAL (1 casa) e **P2** com a linha
  TROCADA (3 casas). Redirecione cada uma para `outbox/tabelas/medicao-p1.txt` e
  `outbox/tabelas/medicao-p2.txt` se optar por gravar (opcional; a saida tambem pode ir soh para
  o corpo de `resultado.md`).

### 3.1 GROUND TRUTH DE P1 ANTES DE QUALQUER NUMERO NOVO (papel, secao 3)

**P1 tem de reproduzir `RES-T-105` byte a byte antes de voce tocar em P2.** `RC-T-105` (no
bundle) ja reproduziu a entrega e publicou os dois digests: `outbox/tabelas/medicao.txt` de
T-105 tem `sha256 621c8570ef60b9867930cf2353b0769192053c449a10470e0a1bc6a8a44c3827` (17.338 B)
e o programa que a gera tem `sha256 88994fcb81ad7f7d8a9ba25960aacd87f99917d25f61cedf2c9b79e1edc1cf84`
(o mesmo arquivo que voce esta copiando). Rode P1, compare a saida contra esses dois valores —
**por digest, nao por leitura visual** — e declare o resultado da comparacao antes de mostrar
qualquer numero de P2. **`medicao.txt` de T-105 nao esta neste bundle** (ver Exclusoes): a
conferencia e por `sha256` da sua PROPRIA saida de P1 contra o valor citado acima, e nao por
diff de arquivo. Falhou essa conferencia, **nenhum resultado deste programa vale** (papel,
secao 3) e a causa e a sua copia ou a sua montagem, nao a resolucao.

### 3.2 O ERRO DE `T` EM 15/AGO E CONHECIDO, E ESTA NO SEU CAMINHO — LEIA `RC-T-105` ANTES DE CONTAR

`RC-T-105` (bloqueante, hoje `resolvida` — nao por conserto, por transporte para a fila; o texto
de `RES-T-105` continua byte-identico) mede, achado 1, que o `T` de 15/ago em `PONTOS`
(`2026-08-15T04:15:00Z`) esta **12h01 adiantado**: das 30 celulas dos nove estados que nao sao
`criada` naquele ponto, so 9 batem com as projecoes congeladas de `retrospectiva-2026-08-15.md`
no `T` declarado, contra 30 de 30 em `2026-08-15T16:16:00Z`. A ancoragem de `RES-T-105` nao pegou
o erro porque ela audita SO `criada`, cujos tres valores sao estaveis nessa janela e batem nos
dois instantes.

**Isto e citado por extenso na propria confirmacao das propostas que criaram esta tarefa** —
`outbox/propostas.md` de T-105, decisao de `agente-3`, cita `RC-T-105` e adverte: *"as duas
[T-162 e T-163] recontam travessias a partir das tabelas por ponto, e a de 15/ago esta no
instante errado. Corrigir `T` antes de contar, ou as duas herdam o erro."* Ignorar o aviso aqui,
na montagem, seria exatamente o que o papel secao 0.5 proibe — "omitir conflito para tornar a
propria tarefa executavel".

**Como isso se resolve sem alargar o escopo desta tarefa (que e sobre RESOLUCAO, nao sobre
calibracao de `T`):**

- **P2 GOVERNA o criterio de morte**, e usa os OITO `PONTOS` exatamente como
  `varredura-estados.js` os declara — **incluindo o `T` de 15/ago original,
  `2026-08-15T04:15:00Z`.** O `objetivo` desta tarefa e "recomputar a MESMA varredura", e "a
  mesma varredura" significa os mesmos oito pontos que `RES-T-105` mediu, nao pontos novos.
  Trocar `T` seria medir uma varredura diferente, e essa e outra tarefa;
- **P3, declarado e obrigatorio, mas NAO governante:** rode uma TERCEIRA passagem, com `horas()`
  a 3 casas (a mesma troca de P2) e o `T` de 15/ago corrigido para `2026-08-15T16:16:00Z` (a
  UNICA mudanca adicional — os outros sete pontos ficam como estao). Publique a tabela do
  ponto de 15/ago sob P3 ao lado da de P2, e diga por nome quais estados passam a cruzar ou
  deixam de cruzar em 15/ago quando as duas correcoes (resolucao + `T`) sao aplicadas juntas.
  Isto responde, com dado e nao com suposicao, ao aviso que `RC-T-105` deixou nomeando esta
  tarefa — sem decidir por voce se `RES-T-105` secao 7.1 muda a contagem de "8 das 14" (isso e
  mérito, e não é seu a decidir; **reporte** o numero corrigido de 15/ago sob P3 e deixe o
  `revisor-critico` julgar o que ele faz com a contagem publicada);
- **se P2 e P3 divergirem na identidade do conjunto que cruza em 15/ago, isso NAO e anomalia
  de resolucao** — e o efeito, ja medido por `RC-T-105`, do erro de calibracao de `T` herdado de
  `RES-T-072` secao 2. Nomeie as duas causas separadamente na entrega, na ordem: primeiro o
  efeito da resolucao (P1 -> P2, `T` fixo), depois o efeito do `T` (P2 -> P3, resolucao fixa).

### 3.3 A OUTRA FRAGILIDADE JA MEDIDA CONTRA A BASELINE, E O QUE VOCE NAO REFAZ

`RC-T-105` achado 2 (`OP-650`, aberta, no bundle) mede que `varredura-estados.js:124` ja calcula
`media_horas_fechadas` (denominador simetrico: so passagens FECHADAS, excluindo o intervalo
aberto de tarefa viva) e **nunca le esse campo** — nem em `medicao.txt`, nem em `resultado.md`.
Rodando a varredura com esse denominador em vez do publicado, o conjunto que cruza muda em 4 dos
8 pontos, e um oitavo estado invisivel (`contexto_pendente`) passa a cruzar. **Isto e ortogonal
a resolucao de `horas()` e esta tarefa NAO o mede** — trocar o denominador seria outra variavel,
e `OP-650` ja carrega o achado para quem for medi-la. Cite a existencia dela ao discutir a
robustez da baseline de "14 travessias", mas nao recompute o denominador simetrico aqui.

### 3.4 O CONFUNDIMENTO QUE T-120 MEDIU EM OUTRO INSTRUMENTO, E POR QUE ELE NAO SE APLICA DA MESMA FORMA AQUI

Em T-120, `horas()` decidia tanto a serie medida quanto a CHAVE DE ORDENACAO que escolhia o
`gargalo` (T-120, Instrucoes secao 3.1) — e como o `sort` e estavel, um empate a 1 casa podia
esconder uma troca de identidade que a 3 casas deixava de ser empate. Neste instrumento,
`espera_por_estado` tambem e ordenado por um campo que passa por `horas()` —
`.sort((a, b) => b.horas - a.horas)`, onde `.horas = horas(x.total_ms)` e a soma **vitalicia**,
nao a janela recente — e `gargalo = espera[0]` e o TOP-1 que a secao 3 (criterio de morte)
compara contra o conjunto que cruza. **Isto e uma chave de ordenacao candidata ao mesmo
confundimento**, e eu (montagem) NAO decido sozinho que ele nao ocorre: as somas vitalicias
observadas nos oito pontos (por exemplo 785h de `criada` contra 33,5h do segundo colocado em
14/ago — `medicao.txt` de T-105 secao 2) tem folgas de dezenas a centenas de horas entre o
primeiro e o segundo colocado, muito acima do piso de `0,1h` que a resolucao move. **Verificacao
obrigatoria e barata, e nao dispensada por esta leitura:** compare, ponto a ponto, se
`espera_por_estado[0].estado` (o TOP-1) e o MESMO em P1 e em P2. Publique a comparacao nos oito
pontos. Se for identico nos oito — o esperado, dada a folga — diga isso por extenso; se mudar em
algum ponto, isso e anomalia (papel, secao 7) e vem ANTES de qualquer leitura da secao 5.
`paradas.sort((a, b) => b.horas - a.horas)` tambem usa `horas()`, mas `paradas` nao alimenta
`cruza`, `razao` nem `gargalo` em lugar nenhum do programa — confirme isso lendo o `main` antes
de assumir, e nao precisa medir nada sobre `paradas`.

### 4. SAIDA

`outbox/resultado.md` (obrigatoria); `outbox/codigo/*.js` e `outbox/tabelas/*.txt` (opcionais e
autorizadas). O caminho valido da entrega e `research/tarefas/T-162/outbox/`, nao
`bundle/outbox/` (que so contem a allowlist).

### 5. PRE-REGISTRO OBRIGATORIO (papel, secao 2), ANTES DO PRIMEIRO NUMERO DE P2

- **Hipotese:** se as 14 travessias nao-top-1 de `RES-T-105` sao, ao menos em parte, artefato do
  piso de `0,1h` de `horas()`, entao recomputar com `horas()` a 3 casas faz pelo menos uma delas
  deixar de cruzar o limiar, **porque** uma razao `r = 2,00` exata construida por dois valores no
  piso (`0,2 -> 0,4`) e sensivel ao arredondamento de um jeito que uma razao entre valores
  distantes do piso nao e;
- **Predicao:** das 8 travessias com `media_horas <= 1h` (nomeadas na secao 6 abaixo), pelo
  menos uma deixa de cruzar sob P2; das 6 restantes (`media_horas > 1h`), nenhuma deveria mudar
  de lado, porque a mudanca relativa que a resolucao fina introduz num valor ja distante do piso
  e pequena demais para cruzar `RAZAO_MIN = 1,5`;
- **Contaminacao do pre-registro, declarada:** os nomes e os valores das 14 travessias e dos 8
  no piso ja estao publicados em `RES-T-105` secao 5 e 7.1 (fonte deste bundle) — a predicao
  acima não é cega quanto a QUAIS travessias são candidatas, só quanto ao resultado de cada uma.
  Isto e a mesma contaminacao estrutural que T-120 declarou na sua secao 5, pela mesma razao:
  `RES-T-105` e a definicao do objeto, e o `objetivo` desta tarefa cita o `14` dela;
- **Criterio de sucesso:** apoiada se ao menos uma das 14 deixar de cruzar sob P2;
- **Criterio de morte:** o pre-registrado em `tarefa.md`, integral — se as 14 sobreviverem TODAS,
  a hipotese de artefato cai; se ZERO sobreviverem, `RES-T-105` mediu piso de instrumento e nao
  fluxo. Isto e sobre P2 (governante, secao 3.2). A tarefa em si so falha se P1 ou P2 nao
  rodarem sob a mesma cadeia congelada;
- **Rigor pretendido:** R2 — mesmo nivel de `RES-T-105`, medicao sobre cadeia congelada com
  ground truth no output.

### 6. AS 14 TRAVESSIAS NAO-TOP-1, NOMEADAS (RES-T-105 secao 5 e `medicao.txt` secao 2 — pre-registro fechado, nao recalculado aqui)

| ponto | estado | `media_horas` (1 casa, P1) | no piso (`<= 1h`)? |
|---|---|--:|---|
| 14/ago | resultado_entregue | 2,4 | nao |
| 14/ago | contexto_pronto | 0,2 | **sim** |
| 14/ago | reivindicada | 0,2 | **sim** |
| 15/ago | resultado_entregue | 2,5 | nao |
| 15/ago | reivindicada | 0,2 | **sim** |
| 16/ago | contexto_pronto | 3,7 | nao |
| 16/ago | em_revisao | 2,4 | nao |
| 18/ago | em_conformidade | 1,5 | nao |
| 18/ago | montando_contexto | 0,6 | **sim** |
| 18/ago | reivindicada | 0,2 | **sim** |
| 19/ago | montando_contexto | 0,5 | **sim** |
| 19/ago | reivindicada | 0,3 | **sim** |
| 19/ago (vivo) | bloqueada | 11,6 | nao |
| 19/ago (vivo) | reivindicada | 0,3 | **sim** |

8 no piso, 6 fora — confere com "8 das 14" de `RES-T-105` secao 7.1. **Esta tabela e
pre-registro, derivado por leitura de `medicao.txt` secao 2 de T-105 na montagem: o seu P1 tem
de reproduzi-la por digest (secao 3.1), nao celula a celula contra esta tabela — ela existe para
que voce saiba, ANTES de medir, qual travessia e candidata a cair.**

### 7. CONTROLES DO PAPEL SECAO 4 — NAO SE APLICAM, E DIGA ISSO

Nao ha medicao de dependencia aqui (nem correlacao, nem informacao mutua, nem R², nem
qui-quadrado): a pergunta e se uma razao pre-definida cruza um limiar fixo sob duas resolucoes
do mesmo instrumento sobre a mesma entrada determinista. Shuffle, jitter e sensibilidade a
binning nao tem objeto aqui. O controle que se aplica e o de identidade do TOP-1 entre
resolucoes (secao 3.4 acima), que e dedutivo e sem seed — nao e um dos tres do papel secao 4, e
isso tambem vai dito na entrega para que o leitor nao procure os tres e ache que faltaram.

### 8. PORTAO DE PRECEDENCIA (papel, secao 0.2) — o que a montagem olhou

Busca por constante e termo tecnico exato, nao por tema, sobre `fontes-legadas/brain/REGISTRY.md`
(285 linhas), `fontes-legadas/brain/.research/STATE.md` (70) e
`fontes-legadas/brain/.research/RETRACTIONS.md` (21), os tres congelados neste bundle. Termos:
`horas()`, `Math.round`, `arredond`, `quantiza`, `resolucao`/`resolução`, `piso`,
`media_recente_horas`, `gargalo-espera-recente`, `vazao.gargalo` — **ZERO ocorrencias nas tres**
fontes. Controle positivo `floor()` em `RETRACTIONS.md`: **passou**. Ausencia de precedente **nao**
prova originalidade, e esta tarefa nao afirma originalidade nenhuma — ela replica um instrumento
ja publicado (`vazaoAsOf`, de T-106) sobre um limiar ja publicado (`retrospectiva.js`),
trocando a resolucao de uma constante. No lado `research/`, a montagem conferiu que T-162 nao e
duplicata de T-120: T-120 troca a mesma constante `horas()` no MESMO instrumento, mas sobre um
OUTRO objeto (`C1`/`A`/`Q`, selecao de grade por janela `W`, T-114/T-116/T-118); T-162 mede o
alarme `gargalo-espera-recente` (top-1 por soma vitalicia contra a janela recente, T-047/T-072/
T-105). As duas tarefas movem a mesma variavel de resolucao sobre objetos cientificos
diferentes, e nenhuma decide a outra.

### 9. FONTES MUTAVEIS, DECLARADAS (`OP-336`)

Cada uma esta congelada por `sha256` neste bundle, com `origem_estado` na linha de `## Arquivos`
quando aplicavel. **CITE SECAO E VALOR em todo numero que vier delas.**

| fonte | tarefa produtora | estado na montagem | parecer/oportunidade aberta relevante |
|---|---|---|---|
| `RES-T-105`, instrumento, `PROP-T-105` | T-105 | `bloqueada` (MUTAVEL) | `RC-T-105` (bloqueante, **resolvida** — nao por conserto, por transporte a fila; texto de `RES-T-105` continua byte-identico); `OP-648` (o achado 1, aberta); `OP-650` (o achado 2, aberta) |
| `RES-T-047` | T-047 | `concluida` (imutavel) | `RC-T-047`, `maior`, **aberta** |
| `RES-T-072` | T-072 | `bloqueada` (MUTAVEL) | `RC-T-072`, bloqueante, **resolvida** (2026-09-03) |
| `RES-T-114`, cadeia congelada | T-114 | `concluida` (imutavel) | `RC-T-114`, `maior`, **aberta** |
| replay.js (instrumento, T-106) | T-106 | `bloqueada` (MUTAVEL) | `RC-T-106`, bloqueante, **resolvida** (2026-09-04) |

**Nenhum parecer bloqueante permanece ABERTO** contra nenhuma das cinco fontes acima — todos os
bloqueantes historicos (`RC-T-105`, `RC-T-072`, `RC-T-106`) estao `resolvida`. As duas `maior`
abertas (`RC-T-047`, `RC-T-114`) nao bloqueiam a montagem (papel, secao 1), mas alcancam o objeto:
se qualquer uma delas derrubar sua fonte, os oito `PONTOS` ou a cadeia mudam de definicao e este
resultado cai junto. Declare isso na secao 1 da entrega, antes de qualquer numero — nao enterre
nas limitacoes.

### 10. NUNCA

Escrever em `legacy/`, `obsidian/` ou `fontes-legadas/`; promover claim; integrar a propria
entrega; confirmar as proprias propostas; criar tarefa ou oportunidade direto — voce **PROPOE**
(papel, secao 9.5). Recalibrar `W`, `RAZAO_MIN`, `N_MIN` ou os oito `PONTOS` (isso e outra
tarefa). Tratar o `T` corrigido de 15/ago (secao 3.2) como resultado desta tarefa — ele e um
FATO ja medido por `RC-T-105`, e voce so o aplica em P3.

### 11. LEASE

A claim lease nasce com 5 min e a transicao para `executando` a renova por 4h no mesmo token
(`OP-446`). A medicao e deterministica sobre a cadeia congelada; a expiracao da lease invalida
a transicao, nao a medicao.

### SE O CRITERIO DE MORTE DISPARAR (em qualquer direcao)

Registre a medicao de P2 (governante) e pare ali; nao troque para P3 porque o numero e mais
conveniente, e nao tire conclusao de arquitetura sobre `retrospectiva.js` ou sobre o alarme —
isso e de outro papel. A transicao terminal com `--por-criterio-de-morte` e do
`revisor-critico`.

SENTINELA-T-162-INSTRUCOES-COMPLETAS



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
