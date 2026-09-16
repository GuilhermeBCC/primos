---
id: montagem:T-165:3afcda65-6e38-4e7c-a124-41ea968c6e4f
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-16
atualizado_em: 2026-09-16
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-165
papel: agente-cientifico
tarefa_sha256: 1cd85e8939daffec36855b5434644bd0553e0130601c3f00e381bc957e9a7cd8
tarefa_contrato_sha256: 6db1d191e95194e63104d8fedd06eeab1d65d05df87b415da9026398630bbe80
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-165

## Instrucoes

Proposta pelo executor de T-112, confirmada por agente-3. Motivo declarado: RES-T-112 secao 5.1 mede que, na grade primaria, o colapso da mediana atinge 2 de 5 instantes (40%) para W >= 3d, acima do ponto de ruptura de 25% por cauda com que Q foi pre-registrada em RES-T-107 secao 1.3 — e que por isso P25 cai DENTRO da massa colapsada e Q deixa de ser robusta exatamente onde foi escolhida para ser. Com cinco instantes, "40%" e uma fracao com denominador 5: e binaria na pratica, porque 1 instante ja move 20 pontos percentuais. A grade secundaria tem 21 instantes e resolve a fracao em passos de 4,8 pontos, o que transforma um argumento por aritmetica num teste quantitativo do ponto de ruptura. O que se perde ao nao fazer: a afirmacao central de RES-T-112 secao 5.1 fica apoiada num denominador de tamanho 5 e nao se sabe se o colapso e propriedade da forma ou daqueles cinco instantes. Custo baixo: replay.js ja aceita grade("secundaria"), a serie de media dessa grade ja esta publicada em varredura_w.txt para conferencia, e a fonte e a mesma cadeia de eventos — que precisa ser recongelada com T_MAX = 2026-08-25T00:00:00Z, porque a de T-112 corta em 24/ago 12:00Z. CRITERIO DE MORTE: se a fracao de instantes com mediana no piso ficar ABAIXO de 25% em todos os sete W, o mecanismo que RES-T-112 secao 5.1 mede — colapso acima do ponto de ruptura de Q — nao tem instancia nesta grade, e a tarefa falha por nao poder testar a hipotese que a motiva; nesse caso o que fica medido e que os 40% da grade primaria sao propriedade daqueles cinco instantes e nao da forma. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### O QUE A MONTAGEM VERIFICOU (GT adicional, etapa 0 — papel secao 0.1)

Recongelei a cadeia de eventos com T_MAX = 2026-08-25T00:00:00Z (a de T-112/T-164 corta em
2026-08-24T12:00:00Z e nao cobre o 21o instante da grade secundaria, que e 2026-08-25T00:00:00Z).
106 tarefas, 1.014 eventos, sha256 (LF, com quebra final) `2d3ccff3e80ab30991768ce9856d092fe4dee2016b178baad2cb4e6a1d16632a`, 34153 B.
Gerada por `carregarCadeias` + filtro `at <= T_MAX`, do proprio `replay.js` congelado abaixo.

Rodei `vazaoAsOf(cadeias, T)` para os 21 `T` de `grade("secundaria")`, SEM tocar o instrumento, e
conferi a sequencia de `gargalo.estado` e `gargalo.janela[W].media_recente_horas` para os sete `W`
contra a tabela ja publicada (`RES-T-106`/`varredura_w.txt`, secao "secundaria — top-1 movel", e
`estatistica.js` `SECUNDARIA`). **Reproduziu celula a celula**: gargalo `criada` x10 seguido de
`contexto_pendente` x11, e os sete vetores de `media_recente_horas` identicos aos publicados
(inclusive os `n` por instante e as coberturas). Isto confirma que o recongelamento com T_MAX mais
tardio nao alterou nenhum evento que caia dentro do horizonte anterior — esperado, porque o ledger
e append-only e o T_MAX antigo ja e passado — e que `replay.js` mais a cadeia abaixo reproduzem
exatamente a fonte que gerou os numeros ja publicados. **Isto e a conferencia de fidelidade que a
etapa 0 autoriza (papel, secao 0.1); NAO computei nenhum valor de `mediana_recente_horas` nem de
`Q`, que e o objeto desta tarefa e fica para a etapa 1.**

### O INSTRUMENTO — COMO RODAR SEM SAIR DO BUNDLE

`replay.js` esta congelado em `bundle/arquivos/research/tarefas/T-106/outbox/codigo/replay.js`.
Tem um require relativo preguicoso (`tarefas.js`, dentro do corpo de `carregarCadeias`, nao no
topo) que varre `research/tarefas` VIVO — **NAO CHAME `carregarCadeias`** na etapa 1: construa
`cadeias` a partir do bloco JSONL abaixo (nao do disco): cada linha e
`{"id":..., "ev":[[at,destino],...]}`; monte
`{ id, eventos: ev.map(([at,destino]) => ({at, destino})) }` para cada linha, e chame
`vazaoAsOf(cadeias, Date.parse(t))` para cada `t` de `grade("secundaria")` (ambas exportadas por
`replay.js`).

Para cada um dos 21 instantes: tome `r.gargalo` (o estado de maior `total_ms` naquele instante —
a mesma leitura "top-1 movel" que RES-T-106/RES-T-112 usam, ja congelada no proprio `replay.js`),
e leia `r.gargalo.janela[W].mediana_recente_horas` e `.media_recente_horas` para os sete `W` de
`GRADE_W`. NAO E PRECISO recomputar a forma media: ela ja esta verificada acima e publicada; o
objeto novo desta tarefa e SO a coluna `mediana_recente_horas`.

### Q, QUANTIL E AMPLITUDE — MESMA FORMULA DE estatistica.js (T-107), CONGELADA ABAIXO

`estatistica.js` esta em `bundle/arquivos/research/tarefas/T-107/outbox/codigo/estatistica.js`.
Reuse `quantil` (tipo 7, interpolacao linear — o default de R/`numpy.percentile`) e
`razaoInterquartil` (= `Q`, com `P25 === 0` mapeado para `Infinity`) SEM reescrever a formula: o
objeto desta tarefa e o denominador da forma mediana, nao uma reimplementacao do quantil. Filtre
`null` (instante com `n = 0`) antes de ordenar, exatamente como `validos()` faz.

`m` por `W` = numero de instantes com `n >= 1` (mesma regra de `RES-T-106` secao 1.4, ja herdada
por `RES-T-107` secao 1.6 e `RES-T-112` secao 1.5). A guarda de `RES-T-106` secao 1.4 reprova `W`
com `m < 3`; marque isso na tabela mas **nao exclua** o `W` do calculo do criterio de morte, que e
sobre os sete (esta tarefa nao herda a leitura O3 de `RES-T-107`).

### A FRACAO COLAPSADA — O QUE O CRITERIO DE MORTE DE tarefa.md MEDE

`RES-T-112` secoes 5.1 e 7.1 (no bundle) definem o "colapso": `mediana_recente_horas` cai no PISO
de arredondamento de `replay.js` (`Math.round((ms/HORA)*10)/10`), que nos dados ja medidos
(grade primaria) sempre apareceu como `0,1h` — nunca `0,0h` (sec. 7.1; predicao P4 de RES-T-112
confirmada, nenhum `W` chegou a `P25 = 0`). Para esta tarefa: um instante conta como COLAPSADO,
para um dado `W`, se `mediana_recente_horas === 0,1` NESSE `W` nesse instante. Se aparecer algum
valor `0,0` (que mudaria a leitura de `Q` para `Infinity` quando cair em `P25`), pare e reporte
antes de interpretar — contradiria P4 de RES-T-112 e e anomalia de instrumento (papel, secao 7),
nao um resultado a publicar direto. A fracao colapsada por `W` e
`(instantes colapsados) / (instantes com n >= 1 nesse W)` — o MESMO denominador `m` que entra em
`Q`, e nao os 21 totais (instante com `n = 0` nao produz `mediana_recente_horas` para colapsar).

Isto E o criterio de morte de `tarefa.md`: se a fracao colapsada ficar ABAIXO de 25% em TODOS os
sete `W`, a tarefa **falha** (o mecanismo de `RES-T-112` sec. 5.1 — colapso acima do ponto de
ruptura — nao tem instancia nesta grade, e o que fica medido e que os 40% da grade primaria sao
propriedade daqueles cinco instantes, nao da forma). Se em AO MENOS UM `W` a fracao for >= 25%, a
tarefa tem instancia e reporta a comparacao com os 40% (2 de 5) da grade primaria, e com a
resolucao mais fina que 21 instantes da (passos de 4,8 pontos percentuais em vez de 20).

### Portao de precedencia (papel, secao 0.2) — julgado inaplicavel, e a razao fica registrada

Esta tarefa nao afirma novidade sobre nenhum claim matematico candidato (nao e sobre primos): e
repeticao instrumental, numa amostra maior, de um mecanismo ja medido e publicado em `RES-T-112`
secao 5.1 (colapso de mediana acima do ponto de ruptura de `Q`). O portao do papel secao 0.2
existe para busca de precedente antes de afirmar ausencia sobre um objeto MATEMATICO; aqui o
objeto e o denominador de uma estatistica sobre a propria fila de tarefas, com hipotese, predicao
e criterio de morte ja herdados do contrato (`tarefa.md`) e da entrega-mae. Nao rodei
`portao-precedencia.js`.

### Cadeia de eventos congelada — bloco (T_MAX = 2026-08-25T00:00:00Z)

106 tarefas, 1.014 eventos. sha256 (LF, com quebra final): `2d3ccff3e80ab30991768ce9856d092fe4dee2016b178baad2cb4e6a1d16632a`, 34153 B.

```
{"id":"T-001","ev":[[1786481870063,null],[1786510876971,"contexto_pendente"],[1786511434102,"montando_contexto"],[1786542636652,"bloqueada"],[1786542936778,"cancelada"]]}
{"id":"T-002","ev":[[1786481870148,null],[1786547144415,"contexto_pendente"],[1786547703125,"montando_contexto"],[1786547746502,"bloqueada"],[1786573687632,"cancelada"]]}
{"id":"T-003","ev":[[1786481870232,null],[1786548322924,"contexto_pendente"],[1786548570514,"montando_contexto"],[1786548578438,"bloqueada"],[1786573687671,"cancelada"]]}
{"id":"T-004","ev":[[1786481870322,null],[1786573687727,"contexto_pendente"],[1786573687754,"montando_contexto"],[1786573687782,"bloqueada"],[1786573687809,"cancelada"]]}
{"id":"T-005","ev":[[1786481870406,null],[1786573687862,"contexto_pendente"],[1786573687874,"montando_contexto"],[1786573687900,"bloqueada"],[1786573687918,"cancelada"]]}
{"id":"T-006","ev":[[1786481870492,null],[1786573687972,"contexto_pendente"],[1786573687998,"montando_contexto"],[1786573688021,"bloqueada"],[1786573688050,"cancelada"]]}
{"id":"T-007","ev":[[1786481870569,null],[1786573688095,"contexto_pendente"],[1786573688122,"montando_contexto"],[1786573688147,"bloqueada"],[1786573688178,"cancelada"]]}
{"id":"T-008","ev":[[1786504711581,null],[1786506254772,"contexto_pendente"],[1786506278360,"montando_contexto"],[1786506372887,"contexto_pronto"],[1786506372906,"reivindicada"],[1786506372925,"executando"],[1786506384420,"resultado_entregue"],[1786506959527,"em_revisao"],[1786506959575,"concluida"]]}
{"id":"T-009","ev":[[1786504711609,null],[1786506278415,"contexto_pendente"],[1786506278448,"montando_contexto"],[1786506384797,"contexto_pronto"],[1786506384813,"reivindicada"],[1786506384831,"executando"],[1786506384845,"resultado_entregue"],[1786506959614,"em_revisao"],[1786506959642,"concluida"]]}
{"id":"T-010","ev":[[1786504711638,null],[1786506278503,"contexto_pendente"],[1786506278532,"montando_contexto"],[1786506316735,"contexto_pronto"],[1786506316755,"reivindicada"],[1786506384859,"executando"],[1786506384873,"resultado_entregue"],[1786506959673,"em_revisao"],[1786506959711,"concluida"]]}
{"id":"T-011","ev":[[1786504711709,null],[1786506278593,"contexto_pendente"],[1786506278617,"montando_contexto"],[1786506317055,"contexto_pronto"],[1786506317069,"reivindicada"],[1786506384891,"executando"],[1786506384905,"resultado_entregue"],[1786506959737,"em_revisao"],[1786506959769,"concluida"]]}
{"id":"T-012","ev":[[1786504711728,null],[1786506278672,"contexto_pendente"],[1786506278709,"montando_contexto"],[1786506317430,"contexto_pronto"],[1786506317449,"reivindicada"],[1786506384932,"executando"],[1786506384944,"resultado_entregue"],[1786506959804,"em_revisao"],[1786506959830,"concluida"]]}
{"id":"T-013","ev":[[1786504711757,null],[1786506278757,"contexto_pendente"],[1786506278784,"montando_contexto"],[1786506317780,"contexto_pronto"],[1786506317793,"reivindicada"],[1786506384959,"executando"],[1786506384971,"resultado_entregue"],[1786506959855,"em_revisao"],[1786506959896,"concluida"]]}
{"id":"T-014","ev":[[1786504711790,null],[1786506278838,"contexto_pendente"],[1786506278863,"montando_contexto"],[1786506318105,"contexto_pronto"],[1786506318118,"reivindicada"],[1786506384989,"executando"],[1786506385002,"resultado_entregue"],[1786506959932,"em_revisao"],[1786506959957,"concluida"]]}
{"id":"T-015","ev":[[1786504711818,null],[1786506278917,"contexto_pendente"],[1786506278948,"montando_contexto"],[1786506318402,"contexto_pronto"],[1786506318414,"reivindicada"],[1786506385016,"executando"],[1786506385028,"resultado_entregue"],[1786506959990,"em_revisao"],[1786506960018,"concluida"]]}
{"id":"T-016","ev":[[1786542891127,null],[1786573688227,"contexto_pendente"],[1786573688250,"montando_contexto"],[1786573688279,"bloqueada"],[1786573688301,"cancelada"]]}
{"id":"T-017","ev":[[1786542908845,null],[1786573688355,"contexto_pendente"],[1786573688388,"montando_contexto"],[1786573688411,"bloqueada"],[1786573688440,"cancelada"]]}
{"id":"T-018","ev":[[1786542908964,null],[1786573688494,"contexto_pendente"],[1786573688528,"montando_contexto"],[1786573688550,"bloqueada"],[1786573688583,"cancelada"]]}
{"id":"T-019","ev":[[1786542928441,null],[1786573688634,"contexto_pendente"],[1786573688659,"montando_contexto"],[1786573688684,"bloqueada"],[1786573688709,"cancelada"]]}
{"id":"T-020","ev":[[1786542928561,null],[1786573688757,"contexto_pendente"],[1786573688774,"montando_contexto"],[1786573688799,"bloqueada"],[1786573688824,"cancelada"]]}
{"id":"T-021","ev":[[1786573687649,null],[1786712731977,"contexto_pendente"],[1786712920024,"montando_contexto"],[1786713186388,"contexto_pronto"],[1786713922458,"reivindicada"],[1786714208090,"executando"],[1786714215499,"resultado_entregue"],[1786715332969,"em_revisao"],[1786715938993,"em_conformidade"],[1786719933251,"concluida"]]}
{"id":"T-022","ev":[[1786573687706,null],[1786721124535,"contexto_pendente"],[1786721406951,"montando_contexto"],[1786721686333,"contexto_pronto"],[1786722530864,"reivindicada"],[1786722725989,"executando"],[1786722985929,"resultado_entregue"],[1786727140898,"em_revisao"],[1786728022813,"em_conformidade"],[1786728325490,"concluida"]]}
{"id":"T-023","ev":[[1786573687839,null],[1786729733559,"contexto_pendente"],[1786730016593,"montando_contexto"],[1786730311095,"contexto_pronto"],[1786734335251,"reivindicada"],[1786734411915,"executando"],[1786734718625,"resultado_entregue"],[1786735525060,"em_revisao"],[1786736051351,"em_conformidade"],[1786736933796,"concluida"]]}
{"id":"T-024","ev":[[1786573687946,null],[1786741534351,"contexto_pendente"],[1786741829735,"montando_contexto"],[1786742216264,"contexto_pronto"],[1786742727522,"reivindicada"],[1786743015175,"executando"],[1786743025091,"resultado_entregue"],[1786744134967,"em_revisao"],[1786744668205,"em_conformidade"],[1786748736282,"concluida"]]}
{"id":"T-025","ev":[[1786573688073,null],[1786747918272,"contexto_pendente"],[1786747918290,"montando_contexto"],[1786747918312,"bloqueada"],[1786747918338,"cancelada"]]}
{"id":"T-026","ev":[[1786573688201,null],[1786747918390,"contexto_pendente"],[1786747918412,"montando_contexto"],[1786747918431,"bloqueada"],[1786747918449,"cancelada"]]}
{"id":"T-027","ev":[[1786573688331,null],[1786747918490,"contexto_pendente"],[1786747918508,"montando_contexto"],[1786747918536,"bloqueada"],[1786747918553,"cancelada"]]}
{"id":"T-028","ev":[[1786573688472,null],[1786747918585,"contexto_pendente"],[1786747918604,"montando_contexto"],[1786747918622,"bloqueada"],[1786747918641,"cancelada"]]}
{"id":"T-029","ev":[[1786573688611,null],[1786747918684,"contexto_pendente"],[1786747918720,"montando_contexto"],[1786747918745,"bloqueada"],[1786747918763,"cancelada"]]}
{"id":"T-030","ev":[[1786573688735,null],[1786747918797,"contexto_pendente"],[1786747918820,"montando_contexto"],[1786747918842,"bloqueada"],[1786747918868,"cancelada"]]}
{"id":"T-031","ev":[[1786573688850,null],[1786747918916,"contexto_pendente"],[1786747918933,"montando_contexto"],[1786747918959,"bloqueada"],[1786747918978,"cancelada"]]}
{"id":"T-032","ev":[[1786573843820,null],[1786582939840,"contexto_pendente"],[1786582994537,"montando_contexto"],[1786583085894,"bloqueada"],[1786583809687,"contexto_pendente"],[1786583809796,"montando_contexto"],[1786583810308,"contexto_pronto"],[1786584061905,"reivindicada"],[1786584310321,"executando"],[1786584571176,"resultado_entregue"],[1786660698868,"em_revisao"],[1786661386809,"falhou"]]}
{"id":"T-033","ev":[[1786573843860,null],[1786667454840,"contexto_pendente"],[1786667813848,"montando_contexto"],[1786668065950,"contexto_pronto"],[1786670996215,"reivindicada"],[1786677822596,"executando"],[1786678454476,"resultado_entregue"],[1786711073357,"em_revisao"],[1786711075903,"em_conformidade"],[1786711076274,"concluida"]]}
{"id":"T-034","ev":[[1786573843907,null],[1786749926789,"contexto_pendente"],[1786750793940,"montando_contexto"],[1786750845940,"contexto_pronto"],[1786751323536,"reivindicada"],[1786751382288,"executando"],[1786752420282,"resultado_entregue"],[1786765985751,"em_revisao"],[1786887083087,"em_conformidade"],[1786927861194,"concluida"]]}
{"id":"T-035","ev":[[1786747918368,null],[1786751337027,"contexto_pendente"],[1786751883686,"montando_contexto"],[1786751914685,"contexto_pronto"],[1786770338587,"reivindicada"],[1786770722159,"executando"],[1786770732533,"resultado_entregue"],[1786771529893,"em_revisao"],[1786771979072,"em_conformidade"],[1786773166128,"concluida"]]}
{"id":"T-036","ev":[[1786747918472,null],[1786755189315,"contexto_pendente"],[1786755189424,"montando_contexto"],[1786766121975,"contexto_pronto"],[1786777539026,"reivindicada"],[1786777610407,"executando"],[1786777798732,"resultado_entregue"],[1786778730770,"em_revisao"],[1786779258767,"em_conformidade"],[1786780470416,"concluida"]]}
{"id":"T-037","ev":[[1786747918571,null],[1786766355999,"contexto_pendente"],[1786766356109,"montando_contexto"],[1786766489646,"contexto_pronto"],[1786784740669,"reivindicada"],[1786784855268,"executando"],[1786785141566,"resultado_entregue"],[1786785933801,"em_revisao"],[1786786685879,"em_conformidade"],[1786794791007,"concluida"]]}
{"id":"T-038","ev":[[1786747918672,null],[1786766727003,"contexto_pendente"],[1786766727109,"montando_contexto"],[1786766832177,"contexto_pronto"],[1786791959282,"reivindicada"],[1786792133480,"executando"],[1786792677188,"resultado_entregue"],[1786793133594,"em_revisao"],[1786830867191,"cancelada"]]}
{"id":"T-039","ev":[[1786747918785,null],[1786766929330,"contexto_pendente"],[1786766929451,"montando_contexto"],[1786767033933,"contexto_pronto"],[1786799144782,"reivindicada"],[1786799254647,"executando"],[1786799822069,"resultado_entregue"],[1786800334993,"em_revisao"],[1786800830134,"em_conformidade"],[1786801957648,"concluida"]]}
{"id":"T-040","ev":[[1786747918899,null],[1786767080497,"contexto_pendente"],[1786767080620,"montando_contexto"],[1786767203616,"contexto_pronto"],[1786806346377,"reivindicada"],[1786806682892,"executando"],[1786806893700,"resultado_entregue"],[1786807534881,"em_revisao"],[1786844512225,"em_conformidade"],[1786845017367,"resultado_entregue"],[1786886844652,"em_revisao"],[1786887133355,"bloqueada"],[1787141400155,"contexto_pendente"],[1787595846844,"montando_contexto"],[1787595955811,"bloqueada"]]}
{"id":"T-041","ev":[[1786747919003,null],[1786767317253,"contexto_pendente"],[1786767317363,"montando_contexto"],[1786767448858,"contexto_pronto"],[1786813546869,"reivindicada"],[1786813653637,"executando"],[1786814266394,"resultado_entregue"],[1786814736675,"em_revisao"],[1786815533910,"em_conformidade"],[1786816531333,"concluida"]]}
{"id":"T-042","ev":[[1786811887459,null],[1786842333084,"contexto_pendente"],[1786842798617,"montando_contexto"],[1786842835281,"contexto_pronto"],[1786907975029,"reivindicada"],[1786908429422,"executando"],[1786908436793,"resultado_entregue"],[1786914505524,"em_revisao"],[1786915103365,"em_conformidade"],[1786927332535,"concluida"]]}
{"id":"T-043","ev":[[1786811887495,null],[1786849512306,"contexto_pendente"],[1786849747824,"montando_contexto"],[1786850359560,"contexto_pronto"],[1786909688613,"reivindicada"],[1786910879483,"executando"],[1786910888428,"resultado_entregue"],[1786915541733,"em_revisao"],[1786916455604,"em_conformidade"],[1786927641194,"concluida"]]}
{"id":"T-044","ev":[[1786811887540,null],[1786886841667,"contexto_pendente"],[1786887519832,"montando_contexto"],[1786888054435,"contexto_pronto"],[1786916890242,"reivindicada"],[1786917629970,"executando"],[1786917637433,"resultado_entregue"],[1786922966433,"em_revisao"],[1786923785975,"em_conformidade"],[1786927723522,"concluida"]]}
{"id":"T-045","ev":[[1786811887582,null],[1786906902379,"contexto_pendente"],[1786907246994,"montando_contexto"],[1786907498509,"contexto_pronto"],[1786924095830,"reivindicada"],[1786924758092,"executando"],[1786924769702,"resultado_entregue"],[1786926758173,"em_revisao"],[1786928795143,"em_conformidade"],[1786930093955,"resultado_entregue"],[1786935898365,"em_revisao"],[1786936031098,"bloqueada"],[1787141400195,"contexto_pendente"],[1787197732596,"montando_contexto"],[1787199313285,"contexto_pronto"],[1787199924103,"reivindicada"],[1787200419769,"executando"],[1787200429290,"resultado_entregue"],[1787201564440,"em_revisao"],[1787201667337,"em_conformidade"]]}
{"id":"T-046","ev":[[1786811887613,null],[1786931316059,"contexto_pendente"],[1787102712478,"montando_contexto"],[1787103170980,"contexto_pronto"],[1787104118858,"reivindicada"],[1787104561431,"executando"],[1787104569621,"resultado_entregue"],[1787108809194,"em_revisao"],[1787109303491,"em_conformidade"],[1787146082747,"resultado_entregue"],[1787153118197,"em_revisao"],[1787153478771,"bloqueada"],[1787181715120,"contexto_pendente"],[1787203527320,"montando_contexto"],[1787204015528,"contexto_pronto"],[1787205935028,"reivindicada"],[1787206175129,"executando"],[1787206188086,"resultado_entregue"],[1787207125762,"em_revisao"],[1787209110795,"em_conformidade"],[1787589731146,"concluida"]]}
{"id":"T-047","ev":[[1786811887648,null],[1786931342901,"contexto_pendente"],[1786931478365,"montando_contexto"],[1786931726790,"bloqueada"],[1787066971533,"contexto_pendente"],[1787183331025,"montando_contexto"],[1787183656515,"contexto_pronto"],[1787187675458,"reivindicada"],[1787188213169,"executando"],[1787188222820,"resultado_entregue"],[1787189535993,"em_revisao"],[1787189984756,"em_conformidade"],[1787190770166,"concluida"]]}
{"id":"T-048","ev":[[1786811887678,null],[1786937085433,"contexto_pendente"],[1786937226576,"montando_contexto"],[1787003627599,"bloqueada"],[1787066971650,"contexto_pendente"],[1787187715815,"montando_contexto"]]}
{"id":"T-049","ev":[[1786811887710,null],[1787003447403,"contexto_pendente"],[1787111363459,"montando_contexto"],[1787112199005,"contexto_pronto"],[1787139549517,"reivindicada"],[1787140140781,"executando"],[1787140148658,"resultado_entregue"],[1787141115286,"em_revisao"],[1787141602382,"bloqueada"],[1787281996941,"contexto_pendente"]]}
{"id":"T-050","ev":[[1786812011655,null],[1786827911837,"contexto_pendente"],[1786828948934,"montando_contexto"],[1786828979627,"contexto_pronto"],[1786888147217,"reivindicada"],[1786888969078,"executando"],[1786888980556,"resultado_entregue"],[1786892906111,"em_revisao"],[1786893685843,"em_conformidade"],[1786907821955,"resultado_entregue"],[1786908282206,"em_revisao"],[1786908428111,"bloqueada"],[1787141400231,"contexto_pendente"],[1787187747589,"montando_contexto"],[1787188093661,"bloqueada"],[1787336330540,"contexto_pendente"]]}
{"id":"T-051","ev":[[1786830851831,null],[1787037901749,"contexto_pendente"],[1787038665278,"montando_contexto"],[1787038815987,"contexto_pronto"],[1787039309074,"reivindicada"],[1787039415902,"executando"],[1787039854385,"resultado_entregue"],[1787043911150,"em_revisao"],[1787044580252,"em_conformidade"],[1787045386657,"concluida"]]}
{"id":"T-052","ev":[[1786887358566,null],[1787006367595,"contexto_pendente"],[1787140125195,"montando_contexto"],[1787140473255,"bloqueada"],[1787141351644,"contexto_pendente"],[1787144726108,"montando_contexto"],[1787145495574,"contexto_pronto"],[1787147326596,"reivindicada"],[1787147953859,"executando"],[1787147966314,"resultado_entregue"],[1787151985313,"em_revisao"],[1787152821913,"bloqueada"],[1787282023701,"contexto_pendente"],[1787309906309,"montando_contexto"],[1787311569497,"contexto_pronto"],[1787315129848,"reivindicada"],[1787315814243,"executando"],[1787315833204,"resultado_entregue"],[1787317034826,"em_revisao"],[1787317332981,"bloqueada"]]}
{"id":"T-053","ev":[[1786892796122,null],[1787010543967,"contexto_pendente"],[1787195703762,"montando_contexto"],[1787196814655,"contexto_pronto"],[1787196855480,"reivindicada"],[1787199515817,"executando"],[1787199532014,"resultado_entregue"],[1787200175949,"em_revisao"],[1787202443123,"em_conformidade"]]}
{"id":"T-054","ev":[[1786908734013,null],[1787006391457,"contexto_pendente"],[1787006894420,"montando_contexto"],[1787007290573,"contexto_pronto"],[1787007954416,"reivindicada"],[1787015229704,"executando"],[1787016800958,"resultado_entregue"],[1787018330907,"em_revisao"],[1787023638437,"em_conformidade"],[1787030974147,"concluida"]]}
{"id":"T-055","ev":[[1786908734045,null],[1787088335885,"contexto_pendente"],[1787088418468,"montando_contexto"],[1787088827771,"contexto_pronto"],[1787089744109,"reivindicada"],[1787090391071,"executando"],[1787090399106,"resultado_entregue"],[1787091659870,"em_revisao"],[1787094535284,"bloqueada"],[1787141400265,"contexto_pendente"]]}
{"id":"T-056","ev":[[1786915536162,null],[1787010576093,"contexto_pendente"],[1787010925772,"montando_contexto"],[1787011449919,"contexto_pronto"],[1787016337330,"reivindicada"],[1787016825518,"executando"],[1787016833193,"resultado_entregue"],[1787022466677,"em_revisao"],[1787023076701,"em_conformidade"],[1787025177121,"resultado_entregue"],[1787029510063,"em_revisao"],[1787029588706,"em_conformidade"],[1787032519836,"resultado_entregue"],[1787032536515,"bloqueada"],[1787141400299,"contexto_pendente"],[1787600448765,"montando_contexto"],[1787601263675,"contexto_pronto"],[1787601309745,"reivindicada"],[1787601360949,"executando"],[1787601476371,"resultado_entregue"],[1787601509331,"em_revisao"],[1787601594241,"em_conformidade"],[1787601703233,"concluida"]]}
{"id":"T-057","ev":[[1786925974417,null],[1787009139397,"contexto_pendente"],[1787009316657,"montando_contexto"],[1787009493323,"bloqueada"],[1787066971377,"contexto_pendente"],[1787154525371,"montando_contexto"],[1787154746963,"contexto_pronto"],[1787159150422,"reivindicada"],[1787159705213,"executando"],[1787159730719,"resultado_entregue"],[1787160638284,"em_revisao"],[1787161053859,"em_conformidade"],[1787162066609,"concluida"]]}
{"id":"T-058","ev":[[1786926375375,null],[1787036710135,"contexto_pendente"],[1787037050247,"montando_contexto"],[1787037121918,"bloqueada"],[1787141429650,"cancelada"]]}
{"id":"T-059","ev":[[1787018310162,null],[1787046513687,"contexto_pendente"],[1787215769211,"montando_contexto"],[1787216791339,"contexto_pronto"],[1787225128444,"reivindicada"],[1787225870911,"executando"],[1787225890592,"resultado_entregue"],[1787227244781,"em_revisao"],[1787227599113,"em_conformidade"],[1787590159811,"devolvida"],[1787590198231,"reivindicada"],[1787590333711,"executando"],[1787590451138,"resultado_entregue"],[1787590488074,"em_revisao"],[1787590534361,"em_conformidade"]]}
{"id":"T-060","ev":[[1787018310189,null],[1787046538461,"contexto_pendente"],[1787047134202,"montando_contexto"],[1787047204617,"contexto_pronto"],[1787051110167,"reivindicada"],[1787051697018,"executando"],[1787051707420,"resultado_entregue"],[1787052587405,"em_revisao"],[1787053149717,"em_conformidade"],[1787053914654,"concluida"]]}
{"id":"T-061","ev":[[1787022398106,null],[1787058315168,"contexto_pendente"],[1787237338828,"montando_contexto"],[1787237837102,"contexto_pronto"],[1787241940274,"reivindicada"],[1787250182907,"executando"],[1787250195808,"resultado_entregue"],[1787250979106,"em_revisao"],[1787251932924,"em_conformidade"],[1787591023176,"falhou"]]}
{"id":"T-062","ev":[[1787052575344,null],[1787058352431,"contexto_pendente"],[1787058565622,"montando_contexto"],[1787058818410,"contexto_pronto"],[1787059506553,"reivindicada"],[1787060025753,"executando"],[1787060033806,"resultado_entregue"],[1787061037159,"em_revisao"],[1787061684482,"em_conformidade"],[1787065733785,"resultado_entregue"],[1787066108293,"em_revisao"],[1787066483886,"bloqueada"],[1787141400335,"contexto_pendente"],[1787601763693,"montando_contexto"],[1787601995746,"contexto_pronto"],[1787602028548,"reivindicada"],[1787602085271,"executando"],[1787602200889,"resultado_entregue"],[1787602232750,"em_revisao"],[1787602294755,"em_conformidade"],[1787602443539,"concluida"]]}
{"id":"T-063","ev":[[1787052575365,null],[1787066706434,"contexto_pendente"],[1787067165424,"montando_contexto"],[1787067521976,"contexto_pronto"],[1787068119987,"reivindicada"],[1787077451519,"executando"],[1787077459644,"resultado_entregue"],[1787080231354,"em_revisao"],[1787080668255,"em_conformidade"],[1787081541063,"concluida"]]}
{"id":"T-064","ev":[[1787061032339,null],[1787082545659,"contexto_pendente"],[1787244561592,"montando_contexto"],[1787245449138,"contexto_pronto"],[1787245539227,"reivindicada"],[1787246284978,"executando"],[1787246294637,"resultado_entregue"],[1787247466548,"em_revisao"],[1787248210362,"em_conformidade"],[1787590689537,"devolvida"],[1787590731319,"reivindicada"],[1787590754882,"executando"],[1787590802858,"resultado_entregue"],[1787590842297,"em_revisao"],[1787590901984,"em_conformidade"],[1787593254254,"concluida"]]}
{"id":"T-065","ev":[[1787080021455,null],[1787082575655,"contexto_pendente"],[1787083019231,"montando_contexto"],[1787083792427,"contexto_pronto"],[1787087145051,"reivindicada"],[1787089950368,"executando"],[1787089957960,"resultado_entregue"],[1787093581748,"em_revisao"],[1787094049328,"em_conformidade"],[1787097754291,"concluida"]]}
{"id":"T-066","ev":[[1787091629352,null],[1787095540584,"contexto_pendente"],[1787263579606,"montando_contexto"],[1787264692547,"contexto_pronto"],[1787265485731,"reivindicada"],[1787266015450,"executando"],[1787266406772,"resultado_entregue"],[1787267680053,"em_revisao"],[1787273531028,"bloqueada"],[1787282023869,"contexto_pendente"]]}
{"id":"T-067","ev":[[1787093418243,null],[1787095564436,"contexto_pendente"],[1787095786318,"montando_contexto"],[1787096373873,"contexto_pronto"],[1787101536978,"reivindicada"],[1787108894832,"executando"],[1787108904054,"resultado_entregue"],[1787110124400,"em_revisao"],[1787110916624,"bloqueada"],[1787141400379,"contexto_pendente"],[1787602492277,"montando_contexto"],[1787602595142,"contexto_pronto"],[1787602628333,"reivindicada"],[1787602752183,"executando"],[1787602825269,"resultado_entregue"],[1787602858395,"em_revisao"],[1787603089036,"bloqueada"],[1787604920236,"contexto_pendente"],[1787604982768,"montando_contexto"],[1787605072938,"contexto_pronto"],[1787605159983,"reivindicada"],[1787605167119,"executando"],[1787605235262,"resultado_entregue"],[1787605392454,"em_revisao"],[1787605460891,"em_conformidade"],[1787605734273,"concluida"]]}
{"id":"T-068","ev":[[1787109998600,null],[1787111320337,"contexto_pendente"],[1787322358868,"montando_contexto"],[1787323883789,"contexto_pronto"],[1787335543103,"reivindicada"],[1787350092601,"executando"],[1787350103125,"resultado_entregue"],[1787351742340,"em_revisao"],[1787352596118,"em_conformidade"],[1787592354569,"devolvida"],[1787592397161,"reivindicada"],[1787592433002,"executando"],[1787592433891,"resultado_entregue"],[1787592470236,"em_revisao"],[1787592496953,"em_conformidade"],[1787592910754,"devolvida"],[1787592960416,"reivindicada"],[1787593008169,"executando"],[1787593008969,"resultado_entregue"],[1787593042496,"em_revisao"],[1787593086869,"em_conformidade"]]}
{"id":"T-069","ev":[[1787160597774,null],[1787166328227,"contexto_pendente"],[1787166456000,"montando_contexto"],[1787166951790,"contexto_pronto"],[1787167523026,"reivindicada"],[1787168309046,"executando"],[1787168319145,"resultado_entregue"],[1787169440504,"em_revisao"],[1787173656674,"em_conformidade"],[1787181384653,"concluida"]]}
{"id":"T-070","ev":[[1787160597787,null],[1787174719330,"contexto_pendente"],[1787175074453,"montando_contexto"],[1787175106816,"contexto_pronto"],[1787176128286,"reivindicada"],[1787176984134,"executando"],[1787176990454,"resultado_entregue"],[1787180173275,"em_revisao"],[1787180944852,"em_conformidade"],[1787182323206,"concluida"]]}
{"id":"T-071","ev":[[1787180114036,null],[1787181671625,"contexto_pendente"],[1787603099630,"montando_contexto"],[1787603773514,"contexto_pronto"],[1787604505805,"reivindicada"],[1787604689047,"executando"],[1787604932913,"resultado_entregue"],[1787606833787,"em_revisao"],[1787607309035,"falhou"]]}
{"id":"T-072","ev":[[1787189529409,null],[1787191535280,"contexto_pendente"],[1787608107242,"montando_contexto"],[1787608531847,"contexto_pronto"],[1787609107877,"reivindicada"],[1787610133320,"executando"],[1787610143421,"resultado_entregue"],[1787612013989,"em_revisao"]]}
{"id":"T-073","ev":[[1787189529458,null],[1787191572217,"contexto_pendente"],[1787191684950,"montando_contexto"],[1787192427227,"contexto_pronto"],[1787192726252,"reivindicada"],[1787193480305,"executando"],[1787193490295,"resultado_entregue"],[1787194546649,"em_revisao"],[1787195279273,"em_conformidade"],[1787589208637,"concluida"]]}
{"id":"T-074","ev":[[1787199947996,null],[1787200990282,"contexto_pendente"]]}
{"id":"T-075","ev":[[1787199948019,null],[1787201014718,"contexto_pendente"],[1787201565237,"montando_contexto"],[1787202132985,"contexto_pronto"],[1787209533359,"reivindicada"],[1787210155297,"executando"],[1787210168603,"resultado_entregue"],[1787211198071,"em_revisao"],[1787211625036,"em_conformidade"],[1787212530640,"concluida"]]}
{"id":"T-076","ev":[[1787211089631,null],[1787213135712,"contexto_pendente"],[1787213504603,"montando_contexto"],[1787213973420,"contexto_pronto"],[1787214326600,"reivindicada"],[1787218324721,"executando"],[1787218574318,"resultado_entregue"],[1787219758731,"em_revisao"],[1787220490409,"bloqueada"],[1787281978494,"contexto_pendente"]]}
{"id":"T-077","ev":[[1787211089653,null],[1787214355577,"contexto_pendente"],[1787214721221,"montando_contexto"],[1787215355531,"contexto_pronto"],[1787215735094,"reivindicada"],[1787222557646,"executando"],[1787222566904,"resultado_entregue"],[1787223676713,"em_revisao"],[1787224047303,"em_conformidade"]]}
{"id":"T-078","ev":[[1787223382866,null],[1787228730184,"contexto_pendente"]]}
{"id":"T-079","ev":[[1787227048050,null],[1787228750618,"contexto_pendente"],[1787228987279,"montando_contexto"],[1787229607178,"contexto_pronto"],[1787230135859,"reivindicada"],[1787234551525,"executando"],[1787234563177,"resultado_entregue"],[1787234979093,"em_revisao"],[1787235622641,"em_conformidade"],[1787236272731,"concluida"]]}
{"id":"T-080","ev":[[1787227048081,null],[1787230170107,"contexto_pendente"],[1787230797791,"montando_contexto"],[1787231206274,"contexto_pronto"],[1787238340062,"reivindicada"],[1787239304216,"executando"],[1787239317242,"resultado_entregue"],[1787239705079,"em_revisao"],[1787241073392,"bloqueada"],[1787281997080,"contexto_pendente"]]}
{"id":"T-081","ev":[[1787239621654,null],[1787241989275,"contexto_pendente"],[1787242145313,"montando_contexto"],[1787242790786,"contexto_pronto"],[1787243130793,"reivindicada"]]}
{"id":"T-082","ev":[[1787239621683,null],[1787243161099,"contexto_pendente"],[1787243622053,"montando_contexto"],[1787243745422,"bloqueada"]]}
{"id":"T-083","ev":[[1787247445834,null],[1787253955699,"contexto_pendente"],[1787254563653,"montando_contexto"],[1787255214030,"contexto_pronto"],[1787255342062,"reivindicada"],[1787261967712,"executando"],[1787265383007,"resultado_entregue"],[1787266574761,"em_revisao"],[1787266773547,"em_conformidade"],[1787270883219,"devolvida"],[1787283153030,"bloqueada"]]}
{"id":"T-084","ev":[[1787250628733,null],[1787255368780,"contexto_pendente"],[1787255875832,"montando_contexto"],[1787257382265,"contexto_pronto"],[1787257532060,"reivindicada"],[1787258522409,"executando"],[1787258533219,"resultado_entregue"],[1787259345414,"em_revisao"],[1787260036103,"em_conformidade"],[1787591125377,"devolvida"],[1787591156482,"reivindicada"],[1787591176496,"executando"],[1787591200218,"resultado_entregue"],[1787591228045,"em_revisao"],[1787591293442,"em_conformidade"],[1787593328370,"devolvida"],[1787593393532,"reivindicada"],[1787593433622,"executando"],[1787593502442,"resultado_entregue"],[1787593537808,"em_revisao"],[1787593584319,"em_conformidade"],[1787594157290,"devolvida"],[1787594198840,"reivindicada"],[1787594265179,"executando"],[1787594272552,"resultado_entregue"],[1787594310294,"em_revisao"],[1787594348294,"em_conformidade"]]}
{"id":"T-085","ev":[[1787259334020,null],[1787262554969,"contexto_pendente"],[1787262642437,"montando_contexto"],[1787263266822,"contexto_pronto"],[1787263542623,"reivindicada"],[1787268538133,"executando"],[1787269036870,"resultado_entregue"],[1787270070827,"em_revisao"],[1787274489609,"bloqueada"],[1787281997299,"contexto_pendente"]]}
{"id":"T-086","ev":[[1787266463669,null],[1787276155066,"contexto_pendente"]]}
{"id":"T-087","ev":[[1787267413178,null],[1787276182086,"contexto_pendente"],[1787276351696,"montando_contexto"],[1787276851696,"contexto_pronto"],[1787276943480,"reivindicada"],[1787280302781,"executando"],[1787280313446,"resultado_entregue"],[1787282156281,"em_revisao"],[1787285494922,"em_conformidade"],[1787286637435,"concluida"]]}
{"id":"T-088","ev":[[1787269968609,null],[1787277943898,"contexto_pendente"],[1787278051179,"montando_contexto"],[1787278572442,"contexto_pronto"],[1787280368456,"reivindicada"],[1787281123320,"executando"],[1787281140250,"resultado_entregue"],[1787285385264,"em_revisao"],[1787289293138,"em_conformidade"],[1787290190045,"concluida"]]}
{"id":"T-089","ev":[[1787281890826,null],[1787284151113,"contexto_pendente"]]}
{"id":"T-090","ev":[[1787281890855,null],[1787284178841,"contexto_pendente"],[1787284991867,"montando_contexto"],[1787285053610,"contexto_pronto"],[1787309906311,"reivindicada"],[1787313415917,"executando"],[1787313423830,"resultado_entregue"],[1787314472150,"em_revisao"],[1787317607627,"em_conformidade"],[1787320340856,"devolvida"],[1787322331697,"reivindicada"],[1787329165681,"executando"],[1787329187597,"resultado_entregue"],[1787331943395,"em_revisao"],[1787332127114,"em_conformidade"],[1787334771206,"concluida"]]}
{"id":"T-091","ev":[[1787285236676,null],[1787287743952,"contexto_pendente"],[1787287871665,"montando_contexto"],[1787288317060,"contexto_pronto"],[1787309941144,"reivindicada"],[1787310906866,"executando"],[1787310917296,"resultado_entregue"],[1787311627924,"em_revisao"],[1787313010990,"em_conformidade"],[1787591367685,"concluida"]]}
{"id":"T-092","ev":[[1787311621755,null],[1787318730001,"contexto_pendente"]]}
{"id":"T-093","ev":[[1787314353539,null],[1787318759708,"contexto_pendente"],[1787318901025,"montando_contexto"],[1787319596973,"contexto_pronto"],[1787321142241,"reivindicada"],[1787329215959,"executando"],[1787329224914,"resultado_entregue"],[1787330252048,"em_revisao"],[1787331019242,"em_conformidade"],[1787591447865,"devolvida"],[1787591482648,"reivindicada"],[1787591506526,"executando"],[1787591738152,"resultado_entregue"],[1787591773487,"em_revisao"],[1787591813248,"em_conformidade"],[1787593696616,"devolvida"],[1787593729807,"reivindicada"],[1787593848338,"executando"],[1787593855845,"resultado_entregue"],[1787593892867,"em_revisao"],[1787593921111,"em_conformidade"]]}
{"id":"T-094","ev":[[1787330133790,null],[1787333134720,"contexto_pendente"],[1787333302516,"montando_contexto"],[1787334153481,"contexto_pronto"],[1787335592271,"reivindicada"],[1787336019592,"executando"],[1787336702194,"resultado_entregue"],[1787337234385,"em_revisao"],[1787347758463,"bloqueada"]]}
{"id":"T-095","ev":[[1787336299837,null],[1787348963759,"contexto_pendente"],[1787349123560,"montando_contexto"],[1787349880212,"contexto_pronto"],[1787349944242,"reivindicada"],[1787354782741,"executando"],[1787354791691,"resultado_entregue"],[1787356967414,"em_revisao"],[1787358393907,"em_conformidade"],[1787591893172,"devolvida"],[1787591933757,"reivindicada"],[1787592031595,"executando"],[1787592032385,"resultado_entregue"],[1787592074521,"em_revisao"],[1787592109494,"em_conformidade"],[1787592281527,"concluida"]]}
{"id":"T-096","ev":[[1787337198472,null],[1787349983953,"contexto_pendente"],[1787350407419,"montando_contexto"],[1787351453379,"contexto_pronto"],[1787354742330,"reivindicada"],[1787608318970,"executando"],[1787608328157,"resultado_entregue"],[1787610427541,"em_revisao"],[1787613959087,"em_conformidade"],[1787615709863,"concluida"]]}
{"id":"T-097","ev":[[1787337198493,null],[1787354785372,"contexto_pendente"],[1787355229342,"montando_contexto"],[1787355961246,"contexto_pronto"],[1787357144472,"reivindicada"],[1787358459666,"executando"],[1787358466386,"resultado_entregue"],[1787589010873,"em_revisao"],[1787589229623,"em_conformidade"],[1787592648378,"devolvida"],[1787592684483,"reivindicada"],[1787592736496,"executando"],[1787592743357,"resultado_entregue"],[1787592780607,"em_revisao"],[1787592818079,"em_conformidade"],[1787594057988,"concluida"]]}
{"id":"T-098","ev":[[1787337466168,null],[1787594380847,"contexto_pendente"],[1787594408386,"montando_contexto"],[1787594514189,"bloqueada"]]}
{"id":"T-099","ev":[[1787337466192,null],[1787594554762,"contexto_pendente"],[1787594626713,"montando_contexto"],[1787594626824,"bloqueada"]]}
{"id":"T-100","ev":[[1787351619785,null],[1787594658404,"contexto_pendente"],[1787594712845,"montando_contexto"],[1787594833441,"bloqueada"]]}
{"id":"T-101","ev":[[1787356883801,null],[1787594869980,"contexto_pendente"],[1787594941049,"montando_contexto"],[1787595117832,"contexto_pronto"],[1787595157453,"reivindicada"],[1787595267393,"executando"],[1787595494215,"resultado_entregue"],[1787595538375,"em_revisao"],[1787595808278,"bloqueada"]]}
{"id":"T-102","ev":[[1787599120407,null],[1787599149277,"contexto_pendente"],[1787599205931,"montando_contexto"],[1787599316394,"contexto_pronto"],[1787599357302,"reivindicada"],[1787599390019,"executando"],[1787599442723,"resultado_entregue"],[1787599479841,"em_revisao"],[1787599624780,"em_conformidade"],[1787599825467,"concluida"]]}
{"id":"T-103","ev":[[1787600142194,null],[1787600159879,"contexto_pendente"],[1787600200559,"montando_contexto"],[1787600293214,"contexto_pronto"],[1787600340634,"reivindicada"],[1787600592853,"executando"],[1787600777225,"resultado_entregue"],[1787600814491,"em_revisao"],[1787601047103,"bloqueada"],[1787604886660,"contexto_pendente"],[1787605123632,"montando_contexto"],[1787605318439,"contexto_pronto"],[1787605487446,"reivindicada"],[1787605494265,"executando"],[1787605640693,"resultado_entregue"],[1787605821000,"em_revisao"],[1787605863924,"em_conformidade"],[1787606067502,"concluida"]]}
{"id":"T-104","ev":[[1787610370509,null],[1787612706661,"contexto_pendente"],[1787612813872,"montando_contexto"],[1787613682520,"contexto_pronto"]]}
{"id":"T-105","ev":[[1787611988604,null]]}
{"id":"T-106","ev":[[1787611988629,null]]}
```


## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| RES-T-112 | research/tarefas/T-112/outbox/resultado.md | 0d2200ff3ea6606ef2cde33ab2389c0f6453e6c9d310c7d9d674cacdbb14c435 | leitura mae: define Q, o mecanismo de colapso (sec. 5.1) e o piso do instrumento (sec. 7.1) | bloqueada |
| RES-T-106 | research/tarefas/T-106/outbox/resultado.md | 02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30 | define a grade secundaria (sec. 1.3.3) e a guarda de m minimo (sec. 1.4) | bloqueada |
| varredura_w.txt (T-106) | research/tarefas/T-106/outbox/tabelas/varredura_w.txt | cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12 | tabela publicada da forma media na grade secundaria, para conferencia de fidelidade | bloqueada |
| replay.js (T-106) | research/tarefas/T-106/outbox/codigo/replay.js | dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a | instrumento: grade(), vazaoAsOf(), GRADE_W | bloqueada |
| RES-T-107 | research/tarefas/T-107/outbox/resultado.md | 18d20c673d84d3e65ccf0f4b448152ab630007c00ef13f95b8b03b668c5d6c19 | pre-registro de Q (sec. 1.3), guarda de admissibilidade (sec. 1.6) |  |
| estatistica.js (T-107) | research/tarefas/T-107/outbox/codigo/estatistica.js | 4c9da06cbd871d56f485155b21bd8e2dc6324f3457ef2fb09129518bec748650 | formula: quantil() tipo 7, razaoInterquartil(), amplitude() |  |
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

## Exclusoes

| caminho | motivo |
|---|---|
| research/revisoes/RC-T-106-*, RC-T-107-*, RC-T-112-* | historico do debate sobre Q (por que foi escolhida, o que ja foi contestado); ja resumido nas secoes 5, 7.1 e 7.3 de RES-T-112, que estao no bundle; o objeto desta tarefa e medir a fracao colapsada, nao rejulgar o debate |
| research/oportunidades/OP-371-*, OP-373-* | contexto de por que Q foi escolhida como candidata; ja resumido em RES-T-107 secao 1.2; fora do objeto |
| research/ferramentas/retrospectiva.js | leitura de vocabulario citada nos comentarios de replay.js mas nao referenciada pelo objetivo, que roda inteiramente sobre replay.js congelado e a cadeia congelada |
| research/tarefas/T-107/outbox/tabelas/ordenacoes.txt | tabela das leituras O1/O2/O3 do criterio de morte de T-107; esta tarefa nao herda essas leituras, usa os sete W diretamente |
| research/tarefas/T-106/bundle/, research/tarefas/T-107/bundle/, research/tarefas/T-112/bundle/ | copias congeladas mais antigas das mesmas fontes; as fontes vivas (replay.js, estatistica.js, varredura_w.txt, RES-T-106, RES-T-107, RES-T-112) foram conferidas nesta montagem e nao derivam dos pinos anteriores |
| research/tarefas/T-164/** | tarefa irma (denominador desarredondado na grade primaria), em montagem/execucao paralela por outro ator; nao e fonte desta tarefa, que e sobre a grade secundaria |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
