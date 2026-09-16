---
id: montagem:T-162:f163f73f-54ce-424f-af94-0098da768bcd
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-15
atualizado_em: 2026-09-15
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-162
papel: agente-cientifico
tarefa_sha256: 72cd889608986cfcfac28235ee8fe5f70ce282d2b24e072a96679594ca119b39
tarefa_contrato_sha256: 0e50a7a4b642f848e8e44291108767bafd979434c7fa0efeec49fad15b2aacb6
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-162

## Instrucoes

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
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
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
| T-105.outbox.instrumento | research/tarefas/T-105/outbox/codigo/varredura-estados.js | 88994fcb81ad7f7d8a9ba25960aacd87f99917d25f61cedf2c9b79e1edc1cf84 | O INSTRUMENTO, copia verbatim do bloco `vazaoAsOf`/`mediana`/`horas`/`GRADE_W` de `replay.js` (T-106), mais `cadeiasDoCsv`, `passagensAsOf`, `kEmbaralhado`, `xorshift`, `razao`, `cruza` (proprios de T-105) e as constantes `PONTOS`, `W=2`, `RAZAO_MIN=1.5`, `N_MIN=5`. `horas` (por volta da linha 47) e a UNICA linha que esta tarefa varia. Confere `sha256` da cadeia e de `replay.js` antes de qualquer conta e ABORTA se divergir. Escreve so em `stdout`. NAO roda de dentro de `bundle/arquivos/`: copie para `outbox/codigo/` de T-162 (Instrucoes secao 3) | bloqueada |
| RES-T-105 | research/tarefas/T-105/outbox/resultado.md | 5d23ec909c1900c5c41ecf9bb9b43f092209c810d7efff91aa19627b13bae000 | a entrega-mae, fonte do `14` do objetivo e do criterio de morte. Secao 5 as 14 travessias por nome; **7.1 e a razao desta tarefa existir** — 8 das 14 com `media_horas <= 1h`; 3.3 a afirmacao de ausencia que `RC-T-105` mede como falsa (nao corrigida no texto); 8.2 a leitura parcial do efeito de `RC-T-072`. MUTAVEL (`bloqueada`) | bloqueada |
| PROP-T-105 | research/tarefas/T-105/outbox/propostas.md | 10741369d371c7a7295a92424834956361fdfe0ba3249c99e107fd5a90536377 | o texto integral da proposta 1 que virou T-162, e a decisao de `agente-3` que **cita `RC-T-105` e adverte sobre o erro de `T` de 15/ago** (Instrucoes secao 3.2) | bloqueada |
| RC-T-105 | research/revisoes/RC-T-105-a-3-3-afirma-que-os-numeros-dos-outros-nove-estados-nunca-fo.md | 7ec8b1d7227b47b0cdc10534512f437f953f527c61a55b50daaf43a90045e461 | o parecer contra a entrega-mae. Achado 1 (bloqueante, resolvida): o `T` de 15/ago esta 12h01 adiantado, 30/204 celulas divergem, `T` correto `2026-08-15T16:16:00Z` (Instrucoes secao 3.2). Achado 2 (maior): `media_horas_fechadas` computado e nunca lido, denominador simetrico muda o conjunto em 4/8 pontos (secao 3.3). Achado 3 (menor): explicacao da secao 7.5 |  |
| OP-648 | research/oportunidades/OP-648-res-t-105-secao-3-3-declara-que-os-numeros-dos-outros-nove-e.md | 653481861c116de8c99d37feb82f08c4251c0b80433ec8934c5c64a90dca2689 | carrega o achado 1 de `RC-T-105` para a fila (o `T` de 15/ago e a afirmacao de ausencia falsa). Entra porque `RC-T-105` cita-a e um achado sem carregador morre na pasta (mesmo principio de `OP-133`) |  |
| OP-650 | research/oportunidades/OP-650-res-t-105-secao-8-2-afirma-que-o-efeito-do-parecer-ancestral.md | c92497ab5a9325738d238a9e3ac6b539240f305b0279d3b60f47f861738446f7 | carrega o achado 2 de `RC-T-105` para a fila (`media_horas_fechadas` nunca lido). Citada nas Instrucoes secao 3.3 como fragilidade ortogonal, nao medida por esta tarefa |  |
| RES-T-047 | research/tarefas/T-047/outbox/resultado.md | 80399416c8c55347f70d5fd7ced6811af276c1385d3b370ec1f8e5b411921155 | fonte normativa dos oito pontos (`horas`, `passagens`, `media_horas` por data). Secao 4 e citada por `PONTOS` no instrumento congelado |  |
| RC-T-047 | research/revisoes/RC-T-047-a-medicao-de-res-t-047-reproduz-integralmente-e-a-leitura-de.md | a718d0f9984abed1bddd1f670ef6842a30d442533b885c47ab883cfbd12b6e5f | parecer `maior` ABERTO contra a fonte dos oito pontos. Entra porque `RES-T-047` esta no bundle e parecer sem alvo fica nao-avaliavel por construcao (`OP-133`) |  |
| RES-T-072 | research/tarefas/T-072/outbox/resultado.md | 3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f | fonte normativa do `T` calibrado por minuto (secao 2, inclusive o `T` de 15/ago que `RC-T-105` mede como errado) e do limiar de producao. MUTAVEL (`bloqueada`) | bloqueada |
| RC-T-072 | research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md | e856368c350869857027a8fe4a9444a7efc3a503627b3134ff50173a172d71ec | parecer bloqueante contra `RES-T-072`, hoje `resolvida`. Achado 1 (media x mediana) e achado 2 (denominador) sao a origem do que `OP-650` mede em cima de T-105 |  |
| RES-T-114 | research/tarefas/T-114/outbox/resultado.md | 85e57edee21c448d0ba4608185f8462cacf06d7c31c8425c3e7c875c68f09bfc | a fonte da cadeia congelada e da sua proveniencia (primeiro/ultimo evento, 114 tarefas) |  |
| RC-T-114 | research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.md | fd56207dbf29cda20d685182a07d7f084dc3025d4dcd4e3dae4e61275c84599e | parecer `maior` ABERTO contra a fonte da cadeia. Achado 1 corrige a caracterizacao do regime (backlog drenando, nao fila inundando) |  |
| T-114.outbox.cadeia-congelada | research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv | af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 | A UNICA ENTRADA DO REPLAY. 1.296 linhas, 57.505 B, 114 tarefas, MESMA cadeia que T-105 usou. Confira o `sha256` antes de medir e aborte se divergir |  |
| T-106.outbox.replay | research/tarefas/T-106/outbox/codigo/replay.js | dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a | o ANCESTRAL do instrumento: `vazaoAsOf`/`mediana`/`horas`/`GRADE_W` copiados verbatim de dentro dele para `varredura-estados.js`. `varredura-estados.js` confere isso por extrator canonico na sua propria secao 0.2 de saida. MUTAVEL (`bloqueada`) | bloqueada |
| RC-T-106 | research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md | 04b8e27d70e99ad49a1027ebff9be8844093be728e0b38a5c793f39ad8e6ef00 | parecer bloqueante contra `RES-T-106`/`replay.js`, hoje `resolvida`. Entra porque `replay.js` esta no bundle e parecer sem alvo fica nao-avaliavel (`OP-133`) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/retrospectiva.js | e o codigo VIVO onde `horas()` nasce de fato. Entra por LEITURA em T-105/T-106 para dizer o que ele significa; aqui a semantica ja esta congelada em `vazaoAsOf` dentro do instrumento (`varredura-estados.js`), que e o que a tarefa varia. Ele tem `require` relativos que o congelamento nao fecha e grava projecao no fim de `main()` — nunca poderia rodar de dentro do bundle. **Nao muda nenhuma conclusao:** nenhum numero desta tarefa vem dele, e trocar a resolucao NELE seria implementacao, de outra tarefa e de outro papel (Instrucoes secao 2) |
| research/tarefas/T-105/outbox/tabelas/medicao.txt | 17.338 B, saida bruta de T-105 a 1 casa. Sai porque P1 (Instrucoes secao 3.1) **recomputa** exatamente esse conteudo a partir da cadeia congelada e confere por `sha256` (`621c8570ef60b9867930cf2353b0769192053c449a10470e0a1bc6a8a44c3827`, ja citado por `RC-T-105` e reproduzido aqui) em vez de por leitura visual. **O que se perde:** o executor nao tem tabela congelada independente para conferir P1 celula a celula alem do digest inteiro; se isso for julgado insuficiente, a resposta e devolver com ponto-alvo (papel, secao 9), nao alargar o bundle |
| research/projecoes/retrospectiva-2026-08-{12,13,14,15,16,18,19}.md | as sete projecoes congeladas que `RC-T-105` usou para PROVAR o erro de `T` de 15/ago (as linhas exatas que refutam a secao 3.3 estao citadas verbatim dentro de `RC-T-105`, que esta no bundle). Esta tarefa nao re-audita esse achado — ele ja esta medido e `RC-T-105` basta como fonte da correcao (`T = 2026-08-15T16:16:00Z`, Instrucoes secao 3.2); re-incluir as sete custaria orcamento sem acrescentar medicao nova |
| research/tarefas/T-105/bundle/, research/tarefas/T-047/bundle/, research/tarefas/T-072/bundle/, research/tarefas/T-114/bundle/, research/tarefas/T-106/bundle/ | os bundles das cinco ancestrais contem copias dos mesmos artefatos ja congelados aqui. Incluir os dois lados duplicaria centenas de kB e criaria duas copias da mesma fonte no mesmo bundle |
| research/tarefas/*/eventos/ e research/tarefas/*/lease/ | historico operacional das tarefas. Nao e insumo cientifico |
| research/oportunidades/OP-*.md (exceto OP-648 e OP-650) | as demais oportunidades citadas em prosa (`OP-133`, `OP-225`, `OP-336`, `OP-371`, `OP-446`, `OP-642`) entram por ID e pelo que este manifesto declara delas; sao arquivos que nao acrescentam medicao |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
