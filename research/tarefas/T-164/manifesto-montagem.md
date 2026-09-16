---
id: montagem:T-164:62e0934e-5d90-457a-9d0c-775f6256d49f
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-16
atualizado_em: 2026-09-16
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-164
papel: agente-cientifico
tarefa_sha256: f751120727f637e887aaa919ef6752e9b5fe1e4b31a569fb8b1f187a8013fc78
tarefa_contrato_sha256: 2731ce307ced107b6c1273db41a74b0b4543b3b83dceb8a813d1e784164f892a
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-164

## Instrucoes

Proposta pelo executor de T-112, confirmada por agente-3. Motivo declarado: RES-T-112 secao 7.1 mede que P25 vale exatamente 0,10 nos quatro W de m = 5, e que 0,1h e o PISO do arredondamento de replay.js (Math.round(h*10)/10), nao um valor medido com essa precisao — o verdadeiro esta em [0,05h; 0,15h). Consequencia medida: Q = 10 x P75 nesses W, o fator 10 e 1/0,1, e P75(7d) = 5,3 esta a apenas 7,5% de P75(10d) = 5,7. Se os denominadores verdadeiros dos dois W diferirem em mais de 7,5%, o argmax vira 7d. O que se perde ao nao fazer: RES-T-112 publica argmax 10d com uma ressalva que ninguem consegue resolver lendo a entrega, e a proxima tarefa herda um numero que nao se sabe se e do fenomeno ou do instrumento. Custo baixo e o instrumento existe: a alteracao e uma linha de replay.js (expor o valor pre-arredondamento ao lado do arredondado), e a fonte e a mesma cadeia de eventos ja congelada em bundle/instrucoes.md de T-112, com sha256 publicado. ATENCAO DE ESCOPO: a alteracao de replay.js muda o instrumento congelado de T-106 e nao pode ser feita no lugar — a tarefa derivada grava uma copia na propria outbox e declara a diferenca, ou o resultado deixa de ser comparavel com RES-T-106 secao 8.2 e RES-T-112. CRITERIO DE MORTE: se, com o denominador desarredondado, o argmax de Q permanecer em 10d E os quatro postos de m >= 5 continuarem [4,3,2,1], entao o limite de resolucao que RES-T-112 secao 7.1 levanta nao move nenhuma conclusao daquela entrega e a tarefa falha por nao acrescentar decisao — o aviso fica como nota de precisao e nao como fragilidade. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### ANOMALIA ACHADA NA MONTAGEM: A LINHA CITADA POR tarefa.md E POR RES-T-112 SECAO 7.1 ESTA ERRADA

`tarefa.md` e `RES-T-112` secao 7.1 citam "replay.js linha 39" para o arredondamento
`Math.round((ms/HORA)*10)/10`. Conferido nesta montagem, no arquivo congelado (`sha256`
`dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a`, o MESMO digest que o
bundle de T-112 pinou): a funcao `horas` que faz esse arredondamento esta na **linha 34**, nao
39. Nao ha ambiguidade sobre qual funcao e — so existe uma ocorrencia de `Math.round((ms /
HORA) * 10) / 10` no arquivo inteiro (conferido por busca literal nesta montagem) — mas o
numero da linha que duas fontes distintas citam esta errado. Registro aqui em vez de corrigir
`tarefa.md` (que e o contrato e nao e meu para editar) ou `RES-T-112` (fora do bundle,
mutavel, nao e desta tarefa mexer). **Use a linha 34** ao localizar o ponto de alteracao na
sua copia de outbox; se citar a linha no resultado, cite 34 e registre a divergencia com a
fonte (papel, secao 6, "todo numero cita sua fonte").

### O INSTRUMENTO, A FONTE, E COMO RODAR SEM SAIR DO BUNDLE

`replay.js` esta congelado em `bundle/arquivos/research/tarefas/T-106/outbox/codigo/replay.js`.
Ele tem um require relativo preguicoso (`tarefas.js`, dentro do corpo de `carregarCadeias`, nao
no topo) — **NAO CHAME `carregarCadeias`**: ela varre `research/tarefas` vivo, fora do bundle.
Use `vazaoAsOf(cadeias, T)` com `cadeias` vindo do bloco congelado abaixo e `T` de
`grade("primaria")`, ambas tambem exportadas por `replay.js`.

A cadeia de eventos e a MESMA que o bundle de T-112 congelou — mesmo `T_MAX =
2026-08-24T12:00:00Z`, mesmos 101 tarefas e 836 eventos, `sha256` (LF, com a quebra final)
`9366cc84dbbc6210081f7bc01d463b70e0b3bc6710d1bb6ffc6371331b17f8bd`, 28.428 B. Reuso em vez de
retranscrever porque e literalmente a mesma fonte para o mesmo instrumento sobre a mesma grade
primaria — nenhuma tarefa entre T-112 e esta gravou evento com `at <= T_MAX` (impossivel, por
construcao: `T_MAX` e passado e a cadeia e append-only). **Verificado nesta montagem, duas
vezes**: (1) a copia abaixo foi extraida byte a byte de `bundle/instrucoes.md` de T-112 e o
`sha256` bate; (2) a **regenerei do zero** contra o ledger VIVO de hoje (2026-09-16) pela
receita abaixo, e o `sha256` produzido e **identico**, `101` tarefas e `836` eventos nos dois
casos — confirma que nenhum evento novo caiu em `at <= T_MAX` nos 13 dias desde a montagem de
T-112, exatamente como a propriedade append-only do ledger garante.

Receita para o critico regenerar (nao rode na etapa 1 — fora do bundle):

```js
const R = require("research/tarefas/T-106/outbox/codigo/replay.js");
const T_MAX = Date.parse("2026-08-24T12:00:00Z");
R.carregarCadeias("research/tarefas", "research/ferramentas")
  .map((c) => ({ id: c.id, eventos: c.eventos.filter((e) => Number.isFinite(e.at) && e.at <= T_MAX) }))
  .filter((c) => c.eventos.length > 0)
  .sort((a, b) => a.id.localeCompare(b.id))
  .map((c) => JSON.stringify({ id: c.id, ev: c.eventos.map((e) => [e.at, e.destino]) }))
  .join("\n") + "\n";
```

**Adicional a esta montagem, alem do que T-112 verificou**: rodei `vazaoAsOf(cadeias,
Date.parse(t))` para os cinco `t` de `grade("primaria")`, com o instrumento SEM MODIFICACAO
NENHUMA (nao toquei a linha 34), e a serie de `mediana_recente_horas` por `W` e por instante
saiu **identica, celula a celula**, a `RES-T-112` secao 3.1 — incluindo os estados de gargalo
(`criada / criada / criada / contexto_pendente / contexto_pendente`). Isto confirma que a fonte
congelada e o instrumento congelado juntos reproduzem exatamente a tabela publicada, antes de
qualquer alteracao de arredondamento. Isto **NAO** e o experimento desta tarefa — nao alterei a
linha 34 nem computei nada desarredondado; e a conferencia de fidelidade que a etapa 0
autoriza (papel, secao 0.1) e que corresponde a um GT adicional (equivalente ao GT1 de T-112,
mas sobre a serie de mediana inteira, nao so a de media).

### CADEIA DE EVENTOS CONGELADA — BLOCO

101 tarefas, 836 eventos, `at <= 2026-08-24T12:00:00Z`. `sha256` (LF, com a quebra final):
`9366cc84dbbc6210081f7bc01d463b70e0b3bc6710d1bb6ffc6371331b17f8bd`, 28.428 B. Identico ao que
T-112 congelou e ao que esta montagem regenerou do ledger vivo hoje (ver acima).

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
{"id":"T-040","ev":[[1786747918899,null],[1786767080497,"contexto_pendente"],[1786767080620,"montando_contexto"],[1786767203616,"contexto_pronto"],[1786806346377,"reivindicada"],[1786806682892,"executando"],[1786806893700,"resultado_entregue"],[1786807534881,"em_revisao"],[1786844512225,"em_conformidade"],[1786845017367,"resultado_entregue"],[1786886844652,"em_revisao"],[1786887133355,"bloqueada"],[1787141400155,"contexto_pendente"]]}
{"id":"T-041","ev":[[1786747919003,null],[1786767317253,"contexto_pendente"],[1786767317363,"montando_contexto"],[1786767448858,"contexto_pronto"],[1786813546869,"reivindicada"],[1786813653637,"executando"],[1786814266394,"resultado_entregue"],[1786814736675,"em_revisao"],[1786815533910,"em_conformidade"],[1786816531333,"concluida"]]}
{"id":"T-042","ev":[[1786811887459,null],[1786842333084,"contexto_pendente"],[1786842798617,"montando_contexto"],[1786842835281,"contexto_pronto"],[1786907975029,"reivindicada"],[1786908429422,"executando"],[1786908436793,"resultado_entregue"],[1786914505524,"em_revisao"],[1786915103365,"em_conformidade"],[1786927332535,"concluida"]]}
{"id":"T-043","ev":[[1786811887495,null],[1786849512306,"contexto_pendente"],[1786849747824,"montando_contexto"],[1786850359560,"contexto_pronto"],[1786909688613,"reivindicada"],[1786910879483,"executando"],[1786910888428,"resultado_entregue"],[1786915541733,"em_revisao"],[1786916455604,"em_conformidade"],[1786927641194,"concluida"]]}
{"id":"T-044","ev":[[1786811887540,null],[1786886841667,"contexto_pendente"],[1786887519832,"montando_contexto"],[1786888054435,"contexto_pronto"],[1786916890242,"reivindicada"],[1786917629970,"executando"],[1786917637433,"resultado_entregue"],[1786922966433,"em_revisao"],[1786923785975,"em_conformidade"],[1786927723522,"concluida"]]}
{"id":"T-045","ev":[[1786811887582,null],[1786906902379,"contexto_pendente"],[1786907246994,"montando_contexto"],[1786907498509,"contexto_pronto"],[1786924095830,"reivindicada"],[1786924758092,"executando"],[1786924769702,"resultado_entregue"],[1786926758173,"em_revisao"],[1786928795143,"em_conformidade"],[1786930093955,"resultado_entregue"],[1786935898365,"em_revisao"],[1786936031098,"bloqueada"],[1787141400195,"contexto_pendente"],[1787197732596,"montando_contexto"],[1787199313285,"contexto_pronto"],[1787199924103,"reivindicada"],[1787200419769,"executando"],[1787200429290,"resultado_entregue"],[1787201564440,"em_revisao"],[1787201667337,"em_conformidade"]]}
{"id":"T-046","ev":[[1786811887613,null],[1786931316059,"contexto_pendente"],[1787102712478,"montando_contexto"],[1787103170980,"contexto_pronto"],[1787104118858,"reivindicada"],[1787104561431,"executando"],[1787104569621,"resultado_entregue"],[1787108809194,"em_revisao"],[1787109303491,"em_conformidade"],[1787146082747,"resultado_entregue"],[1787153118197,"em_revisao"],[1787153478771,"bloqueada"],[1787181715120,"contexto_pendente"],[1787203527320,"montando_contexto"],[1787204015528,"contexto_pronto"],[1787205935028,"reivindicada"],[1787206175129,"executando"],[1787206188086,"resultado_entregue"],[1787207125762,"em_revisao"],[1787209110795,"em_conformidade"]]}
{"id":"T-047","ev":[[1786811887648,null],[1786931342901,"contexto_pendente"],[1786931478365,"montando_contexto"],[1786931726790,"bloqueada"],[1787066971533,"contexto_pendente"],[1787183331025,"montando_contexto"],[1787183656515,"contexto_pronto"],[1787187675458,"reivindicada"],[1787188213169,"executando"],[1787188222820,"resultado_entregue"],[1787189535993,"em_revisao"],[1787189984756,"em_conformidade"],[1787190770166,"concluida"]]}
{"id":"T-048","ev":[[1786811887678,null],[1786937085433,"contexto_pendente"],[1786937226576,"montando_contexto"],[1787003627599,"bloqueada"],[1787066971650,"contexto_pendente"],[1787187715815,"montando_contexto"]]}
{"id":"T-049","ev":[[1786811887710,null],[1787003447403,"contexto_pendente"],[1787111363459,"montando_contexto"],[1787112199005,"contexto_pronto"],[1787139549517,"reivindicada"],[1787140140781,"executando"],[1787140148658,"resultado_entregue"],[1787141115286,"em_revisao"],[1787141602382,"bloqueada"],[1787281996941,"contexto_pendente"]]}
{"id":"T-050","ev":[[1786812011655,null],[1786827911837,"contexto_pendente"],[1786828948934,"montando_contexto"],[1786828979627,"contexto_pronto"],[1786888147217,"reivindicada"],[1786888969078,"executando"],[1786888980556,"resultado_entregue"],[1786892906111,"em_revisao"],[1786893685843,"em_conformidade"],[1786907821955,"resultado_entregue"],[1786908282206,"em_revisao"],[1786908428111,"bloqueada"],[1787141400231,"contexto_pendente"],[1787187747589,"montando_contexto"],[1787188093661,"bloqueada"],[1787336330540,"contexto_pendente"]]}
{"id":"T-051","ev":[[1786830851831,null],[1787037901749,"contexto_pendente"],[1787038665278,"montando_contexto"],[1787038815987,"contexto_pronto"],[1787039309074,"reivindicada"],[1787039415902,"executando"],[1787039854385,"resultado_entregue"],[1787043911150,"em_revisao"],[1787044580252,"em_conformidade"],[1787045386657,"concluida"]]}
{"id":"T-052","ev":[[1786887358566,null],[1787006367595,"contexto_pendente"],[1787140125195,"montando_contexto"],[1787140473255,"bloqueada"],[1787141351644,"contexto_pendente"],[1787144726108,"montando_contexto"],[1787145495574,"contexto_pronto"],[1787147326596,"reivindicada"],[1787147953859,"executando"],[1787147966314,"resultado_entregue"],[1787151985313,"em_revisao"],[1787152821913,"bloqueada"],[1787282023701,"contexto_pendente"],[1787309906309,"montando_contexto"],[1787311569497,"contexto_pronto"],[1787315129848,"reivindicada"],[1787315814243,"executando"],[1787315833204,"resultado_entregue"],[1787317034826,"em_revisao"],[1787317332981,"bloqueada"]]}
{"id":"T-053","ev":[[1786892796122,null],[1787010543967,"contexto_pendente"],[1787195703762,"montando_contexto"],[1787196814655,"contexto_pronto"],[1787196855480,"reivindicada"],[1787199515817,"executando"],[1787199532014,"resultado_entregue"],[1787200175949,"em_revisao"],[1787202443123,"em_conformidade"]]}
{"id":"T-054","ev":[[1786908734013,null],[1787006391457,"contexto_pendente"],[1787006894420,"montando_contexto"],[1787007290573,"contexto_pronto"],[1787007954416,"reivindicada"],[1787015229704,"executando"],[1787016800958,"resultado_entregue"],[1787018330907,"em_revisao"],[1787023638437,"em_conformidade"],[1787030974147,"concluida"]]}
{"id":"T-055","ev":[[1786908734045,null],[1787088335885,"contexto_pendente"],[1787088418468,"montando_contexto"],[1787088827771,"contexto_pronto"],[1787089744109,"reivindicada"],[1787090391071,"executando"],[1787090399106,"resultado_entregue"],[1787091659870,"em_revisao"],[1787094535284,"bloqueada"],[1787141400265,"contexto_pendente"]]}
{"id":"T-056","ev":[[1786915536162,null],[1787010576093,"contexto_pendente"],[1787010925772,"montando_contexto"],[1787011449919,"contexto_pronto"],[1787016337330,"reivindicada"],[1787016825518,"executando"],[1787016833193,"resultado_entregue"],[1787022466677,"em_revisao"],[1787023076701,"em_conformidade"],[1787025177121,"resultado_entregue"],[1787029510063,"em_revisao"],[1787029588706,"em_conformidade"],[1787032519836,"resultado_entregue"],[1787032536515,"bloqueada"],[1787141400299,"contexto_pendente"]]}
{"id":"T-057","ev":[[1786925974417,null],[1787009139397,"contexto_pendente"],[1787009316657,"montando_contexto"],[1787009493323,"bloqueada"],[1787066971377,"contexto_pendente"],[1787154525371,"montando_contexto"],[1787154746963,"contexto_pronto"],[1787159150422,"reivindicada"],[1787159705213,"executando"],[1787159730719,"resultado_entregue"],[1787160638284,"em_revisao"],[1787161053859,"em_conformidade"],[1787162066609,"concluida"]]}
{"id":"T-058","ev":[[1786926375375,null],[1787036710135,"contexto_pendente"],[1787037050247,"montando_contexto"],[1787037121918,"bloqueada"],[1787141429650,"cancelada"]]}
{"id":"T-059","ev":[[1787018310162,null],[1787046513687,"contexto_pendente"],[1787215769211,"montando_contexto"],[1787216791339,"contexto_pronto"],[1787225128444,"reivindicada"],[1787225870911,"executando"],[1787225890592,"resultado_entregue"],[1787227244781,"em_revisao"],[1787227599113,"em_conformidade"]]}
{"id":"T-060","ev":[[1787018310189,null],[1787046538461,"contexto_pendente"],[1787047134202,"montando_contexto"],[1787047204617,"contexto_pronto"],[1787051110167,"reivindicada"],[1787051697018,"executando"],[1787051707420,"resultado_entregue"],[1787052587405,"em_revisao"],[1787053149717,"em_conformidade"],[1787053914654,"concluida"]]}
{"id":"T-061","ev":[[1787022398106,null],[1787058315168,"contexto_pendente"],[1787237338828,"montando_contexto"],[1787237837102,"contexto_pronto"],[1787241940274,"reivindicada"],[1787250182907,"executando"],[1787250195808,"resultado_entregue"],[1787250979106,"em_revisao"],[1787251932924,"em_conformidade"]]}
{"id":"T-062","ev":[[1787052575344,null],[1787058352431,"contexto_pendente"],[1787058565622,"montando_contexto"],[1787058818410,"contexto_pronto"],[1787059506553,"reivindicada"],[1787060025753,"executando"],[1787060033806,"resultado_entregue"],[1787061037159,"em_revisao"],[1787061684482,"em_conformidade"],[1787065733785,"resultado_entregue"],[1787066108293,"em_revisao"],[1787066483886,"bloqueada"],[1787141400335,"contexto_pendente"]]}
{"id":"T-063","ev":[[1787052575365,null],[1787066706434,"contexto_pendente"],[1787067165424,"montando_contexto"],[1787067521976,"contexto_pronto"],[1787068119987,"reivindicada"],[1787077451519,"executando"],[1787077459644,"resultado_entregue"],[1787080231354,"em_revisao"],[1787080668255,"em_conformidade"],[1787081541063,"concluida"]]}
{"id":"T-064","ev":[[1787061032339,null],[1787082545659,"contexto_pendente"],[1787244561592,"montando_contexto"],[1787245449138,"contexto_pronto"],[1787245539227,"reivindicada"],[1787246284978,"executando"],[1787246294637,"resultado_entregue"],[1787247466548,"em_revisao"],[1787248210362,"em_conformidade"]]}
{"id":"T-065","ev":[[1787080021455,null],[1787082575655,"contexto_pendente"],[1787083019231,"montando_contexto"],[1787083792427,"contexto_pronto"],[1787087145051,"reivindicada"],[1787089950368,"executando"],[1787089957960,"resultado_entregue"],[1787093581748,"em_revisao"],[1787094049328,"em_conformidade"],[1787097754291,"concluida"]]}
{"id":"T-066","ev":[[1787091629352,null],[1787095540584,"contexto_pendente"],[1787263579606,"montando_contexto"],[1787264692547,"contexto_pronto"],[1787265485731,"reivindicada"],[1787266015450,"executando"],[1787266406772,"resultado_entregue"],[1787267680053,"em_revisao"],[1787273531028,"bloqueada"],[1787282023869,"contexto_pendente"]]}
{"id":"T-067","ev":[[1787093418243,null],[1787095564436,"contexto_pendente"],[1787095786318,"montando_contexto"],[1787096373873,"contexto_pronto"],[1787101536978,"reivindicada"],[1787108894832,"executando"],[1787108904054,"resultado_entregue"],[1787110124400,"em_revisao"],[1787110916624,"bloqueada"],[1787141400379,"contexto_pendente"]]}
{"id":"T-068","ev":[[1787109998600,null],[1787111320337,"contexto_pendente"],[1787322358868,"montando_contexto"],[1787323883789,"contexto_pronto"],[1787335543103,"reivindicada"],[1787350092601,"executando"],[1787350103125,"resultado_entregue"],[1787351742340,"em_revisao"],[1787352596118,"em_conformidade"]]}
{"id":"T-069","ev":[[1787160597774,null],[1787166328227,"contexto_pendente"],[1787166456000,"montando_contexto"],[1787166951790,"contexto_pronto"],[1787167523026,"reivindicada"],[1787168309046,"executando"],[1787168319145,"resultado_entregue"],[1787169440504,"em_revisao"],[1787173656674,"em_conformidade"],[1787181384653,"concluida"]]}
{"id":"T-070","ev":[[1787160597787,null],[1787174719330,"contexto_pendente"],[1787175074453,"montando_contexto"],[1787175106816,"contexto_pronto"],[1787176128286,"reivindicada"],[1787176984134,"executando"],[1787176990454,"resultado_entregue"],[1787180173275,"em_revisao"],[1787180944852,"em_conformidade"],[1787182323206,"concluida"]]}
{"id":"T-071","ev":[[1787180114036,null],[1787181671625,"contexto_pendente"]]}
{"id":"T-072","ev":[[1787189529409,null],[1787191535280,"contexto_pendente"]]}
{"id":"T-073","ev":[[1787189529458,null],[1787191572217,"contexto_pendente"],[1787191684950,"montando_contexto"],[1787192427227,"contexto_pronto"],[1787192726252,"reivindicada"],[1787193480305,"executando"],[1787193490295,"resultado_entregue"],[1787194546649,"em_revisao"],[1787195279273,"em_conformidade"]]}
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
{"id":"T-084","ev":[[1787250628733,null],[1787255368780,"contexto_pendente"],[1787255875832,"montando_contexto"],[1787257382265,"contexto_pronto"],[1787257532060,"reivindicada"],[1787258522409,"executando"],[1787258533219,"resultado_entregue"],[1787259345414,"em_revisao"],[1787260036103,"em_conformidade"]]}
{"id":"T-085","ev":[[1787259334020,null],[1787262554969,"contexto_pendente"],[1787262642437,"montando_contexto"],[1787263266822,"contexto_pronto"],[1787263542623,"reivindicada"],[1787268538133,"executando"],[1787269036870,"resultado_entregue"],[1787270070827,"em_revisao"],[1787274489609,"bloqueada"],[1787281997299,"contexto_pendente"]]}
{"id":"T-086","ev":[[1787266463669,null],[1787276155066,"contexto_pendente"]]}
{"id":"T-087","ev":[[1787267413178,null],[1787276182086,"contexto_pendente"],[1787276351696,"montando_contexto"],[1787276851696,"contexto_pronto"],[1787276943480,"reivindicada"],[1787280302781,"executando"],[1787280313446,"resultado_entregue"],[1787282156281,"em_revisao"],[1787285494922,"em_conformidade"],[1787286637435,"concluida"]]}
{"id":"T-088","ev":[[1787269968609,null],[1787277943898,"contexto_pendente"],[1787278051179,"montando_contexto"],[1787278572442,"contexto_pronto"],[1787280368456,"reivindicada"],[1787281123320,"executando"],[1787281140250,"resultado_entregue"],[1787285385264,"em_revisao"],[1787289293138,"em_conformidade"],[1787290190045,"concluida"]]}
{"id":"T-089","ev":[[1787281890826,null],[1787284151113,"contexto_pendente"]]}
{"id":"T-090","ev":[[1787281890855,null],[1787284178841,"contexto_pendente"],[1787284991867,"montando_contexto"],[1787285053610,"contexto_pronto"],[1787309906311,"reivindicada"],[1787313415917,"executando"],[1787313423830,"resultado_entregue"],[1787314472150,"em_revisao"],[1787317607627,"em_conformidade"],[1787320340856,"devolvida"],[1787322331697,"reivindicada"],[1787329165681,"executando"],[1787329187597,"resultado_entregue"],[1787331943395,"em_revisao"],[1787332127114,"em_conformidade"],[1787334771206,"concluida"]]}
{"id":"T-091","ev":[[1787285236676,null],[1787287743952,"contexto_pendente"],[1787287871665,"montando_contexto"],[1787288317060,"contexto_pronto"],[1787309941144,"reivindicada"],[1787310906866,"executando"],[1787310917296,"resultado_entregue"],[1787311627924,"em_revisao"],[1787313010990,"em_conformidade"]]}
{"id":"T-092","ev":[[1787311621755,null],[1787318730001,"contexto_pendente"]]}
{"id":"T-093","ev":[[1787314353539,null],[1787318759708,"contexto_pendente"],[1787318901025,"montando_contexto"],[1787319596973,"contexto_pronto"],[1787321142241,"reivindicada"],[1787329215959,"executando"],[1787329224914,"resultado_entregue"],[1787330252048,"em_revisao"],[1787331019242,"em_conformidade"]]}
{"id":"T-094","ev":[[1787330133790,null],[1787333134720,"contexto_pendente"],[1787333302516,"montando_contexto"],[1787334153481,"contexto_pronto"],[1787335592271,"reivindicada"],[1787336019592,"executando"],[1787336702194,"resultado_entregue"],[1787337234385,"em_revisao"],[1787347758463,"bloqueada"]]}
{"id":"T-095","ev":[[1787336299837,null],[1787348963759,"contexto_pendente"],[1787349123560,"montando_contexto"],[1787349880212,"contexto_pronto"],[1787349944242,"reivindicada"],[1787354782741,"executando"],[1787354791691,"resultado_entregue"],[1787356967414,"em_revisao"],[1787358393907,"em_conformidade"]]}
{"id":"T-096","ev":[[1787337198472,null],[1787349983953,"contexto_pendente"],[1787350407419,"montando_contexto"],[1787351453379,"contexto_pronto"],[1787354742330,"reivindicada"]]}
{"id":"T-097","ev":[[1787337198493,null],[1787354785372,"contexto_pendente"],[1787355229342,"montando_contexto"],[1787355961246,"contexto_pronto"],[1787357144472,"reivindicada"],[1787358459666,"executando"],[1787358466386,"resultado_entregue"]]}
{"id":"T-098","ev":[[1787337466168,null]]}
{"id":"T-099","ev":[[1787337466192,null]]}
{"id":"T-100","ev":[[1787351619785,null]]}
{"id":"T-101","ev":[[1787356883801,null]]}
```

### A FORMULA: O QUE ESTATISTICA.JS EXPORTA E O QUE NAO EXPORTA

`estatistica.js` esta congelado em
`bundle/arquivos/research/tarefas/T-107/outbox/codigo/estatistica.js`. `module.exports` (linha
242 do arquivo congelado) so entrega `{ amplitude, quantil, razaoInterquartil, comparar,
GRADE_W, OITO_PONTOS, PRIMARIA, SECUNDARIA }`. **`postos`, `vetorDePostos`, `r1` e `r2` NAO
estao exportados** — conferido nesta montagem lendo o arquivo inteiro, e e uma lacuna real do
instrumento, nao uma escolha sua. Se precisar de posto (para comparar contra o vetor
`[4,3,2,1]` do criterio de morte), copie o CODIGO dessas quatro funcoes verbatim (linhas 97-120
do arquivo congelado) para dentro do seu proprio `outbox/codigo/*.js` — nao reimplemente do
zero, e declare que copiou. `quantil` e `razaoInterquartil` VOCE PODE `require()` diretamente
do arquivo congelado, sem copiar.

`quantil(ordenados, p)` usa interpolacao tipo 7 (`h = (m-1)*p`). **Para `m = 5` e `p ∈ {0,25;
0,75}`, `h` sai inteiro (`1` e `3`) nos dois casos** — sem interpolacao: `P25` e exatamente o
segundo menor valor da serie ordenada (`ordenados[1]`), e `P75` e exatamente o quarto
(`ordenados[3]`). Isso vale para os quatro `W` desta tarefa (`m = 5` em todos, por RES-T-106
secao 1.3.2 e conferido na serie do GT acima). Uteis para conferir a mao sem reimplementar o
quantil.

### A TABELA DE REFERENCIA (RES-T-112 secao 3.2, forma mediana, os quatro `W` de `m = 5`)

Com o arredondamento de uma casa decimal (instrumento como publicado):

| `W` (d) | serie de `mediana_recente_horas` (arredondada, 5 instantes) | `P25` | `P75` | `Q = P75/P25` | posto |
|--:|---|--:|--:|--:|--:|
| 3 | 3,9 / 0,9 / 0,9 / 0,1 / 0,1 | 0,10 | 0,90 | 9,00 | 4 |
| 5 | 7,8 / 1,8 / 1,6 / 0,1 / 0,1 | 0,10 | 1,80 | 18,00 | 3 |
| 7 | 10,2 / 5,3 / 2,3 / 0,1 / 0,1 | 0,10 | 5,30 | 53,00 | 2 |
| 10 | 8,5 / 5,4 / 5,7 / 0,1 / 0,1 | 0,10 | 5,70 | 57,00 | 1 |

Vetor de postos publicado: `[4,3,2,1]` (`3d,5d,7d,10d`), `argmax = 10d`. **Reproduza esta
tabela primeiro, com o instrumento SEM alteracao**, antes de desarredondar — se nao reproduzir,
pare: a divergencia esta na sua leitura do instrumento ou da grade, e a comparacao do criterio
de morte fica sem chao (mesma logica de RES-T-112 secao 3.2 para a forma media).

Em cada `W`, os dois menores da serie de 5 arredondam para `0,1` (a "colapsada" que a secao 7.1
de RES-T-112 mede) — e `P25` **e** o maior desses dois colapsados (`ordenados[1]`), nunca o
menor. Ao desarredondar, o que muda e o valor exato desse elemento, nao qual elemento e
selecionado (a ordem entre os 5 pontos de cada `W` e outra pergunta — verifique se ela se
preserva; RES-T-106 secao 7.1 da o mecanismo: a mediana da janela cai perto do piso do
instrumento exatamente quando a janela contem o lote de represamento do fim de agosto).

### PORTAO DE PRECEDENCIA (papel, secao 0.2) — NAO SE APLICA, E O MOTIVO E ESPECIFICO

Esta tarefa nao afirma novidade matematica nem testa constante, correlacao ou dependencia
contra a literatura: ela mede uma propriedade de resolucao de UM instrumento interno
(`replay.js`) sobre UMA fonte interna ja congelada, respondendo a um criterio de morte
pre-registrado sobre dois artefatos do proprio repositorio (T-106, T-107, via T-112) — a mesma
classificacao que T-112 fez de si mesma (bundle de T-112, secao "O negativo dos outros 20
termos..."). Nao ha "termo tecnico exato" de literatura cientifica a buscar aqui: o objeto e a
diferenca entre `Math.round(h*10)/10` e `h` sem arredondar, sobre uma serie que so este
instrumento produz. Precedencia contra literatura de primos nao alcanca o objeto.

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
| RES-T-112 | research/tarefas/T-112/outbox/resultado.md | 0d2200ff3ea6606ef2cde33ab2389c0f6453e6c9d310c7d9d674cacdbb14c435 | a fonte direta de tarefa.md: secao 7.1 e a anomalia que esta tarefa mede (P25=0,10 e piso de arredondamento); secao 3.2 publica a tabela de Q sob a forma mediana e o vetor de postos [4,3,2,1] que o criterio de morte compara; secao 3.1 publica a serie de mediana_recente_horas ja conferida nesta montagem. MUTAVEL — T-112 esta bloqueada | bloqueada |
| RES-T-106 | research/tarefas/T-106/outbox/resultado.md | 02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30 | secao 1.3.2 fixa a grade primaria (5 instantes, 12:00Z 20-24/ago); secao 1.4 define a guarda de 3 instantes (nao reprova nenhum dos quatro W de m=5 desta tarefa); secao 7.1 e o mecanismo candidato do colapso da mediana perto do lote de represamento, citado pela propria RES-T-112 secao 7.1. MUTAVEL — T-106 esta bloqueada; digest identico ao pino de 2026-08-26 conferido tambem por T-112 | bloqueada |
| varredura_w.txt (T-106) | research/tarefas/T-106/outbox/tabelas/varredura_w.txt | cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12 | GT1: serie publicada de n e media_recente_horas por instante e por W, grade primaria, contra a qual o replay do executor se confere antes de desarredondar. MUTAVEL — T-106 esta bloqueada; digest identico ao pino de 2026-08-26 | bloqueada |
| replay.js (T-106) | research/tarefas/T-106/outbox/codigo/replay.js | dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a | O INSTRUMENTO. exporta grade, GRADE_W, carregarCadeias, vazaoAsOf, mediana, horas. O arredondamento que esta tarefa mede esta na funcao horas, linha 34 do arquivo congelado (tarefa.md cita linha 39; ver anomalia registrada em Instrucoes). MUTAVEL — T-106 esta bloqueada; digest identico ao pino de 2026-08-26 e ao congelado por T-112 | bloqueada |
| estatistica.js (T-107) | research/tarefas/T-107/outbox/codigo/estatistica.js | 4c9da06cbd871d56f485155b21bd8e2dc6324f3457ef2fb09129518bec748650 | A FORMULA: quantil (tipo 7) e razaoInterquartil exportados e reutilizaveis por require; postos, vetorDePostos, r1, r2 NAO exportados (ver Instrucoes) e precisam ser copiados verbatim do codigo congelado se o executor precisar de posto. T-107 concluida: imutavel |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/*/eventos/ (1.788+ arquivos) | a fonte que carregarCadeias le. SUPRIDA pela mesma transcricao truncada em T_MAX que T-112 congelou, reproduzida e reconferida nesta montagem contra o ledger vivo de hoje (sha256 identico, ver Instrucoes) |
| research/ferramentas/tarefas.js | o require preguicoso de carregarCadeias. Excluido de proposito: congela-lo convidaria o executor a chamar carregarCadeias e varrer o ledger vivo na etapa 1, que o bloco congelado existe para tornar desnecessario |
| research/revisoes/RC-T-106-*, research/revisoes/RC-T-107-*, research/oportunidades/OP-371-*, research/oportunidades/OP-373-* | contexto de historico de T-112 (por que Q foi escolhida, para quem o resultado de T-112 se destina). Nao alcancam o objeto desta tarefa, que e puramente a resolucao do denominador sobre um par (grade, W) ja fixado; RES-T-112 ja resume o que deles importa nas secoes 5, 7.1 e 7.3, que estao no bundle |
| research/tarefas/T-107/outbox/resultado.md (RES-T-107) e outbox/tabelas/ordenacoes.txt | fonte da forma MEDIA e da comparacao entre formas — e o objeto de T-112, nao desta tarefa, que so mede a forma mediana com denominador desarredondado. O vetor de referencia [4,3,2,1] ja vem publicado em RES-T-112 secao 3.2, sem precisar da forma media |
| research/ferramentas/retrospectiva.js | leitura de contexto do vocabulario/LIMIARES, citada no bundle de T-112 mas nao referenciada pelo objetivo desta tarefa, que roda inteiramente sobre replay.js e a cadeia congelada |
| research/ferramentas/portao-precedencia.js | secao 0.2 do papel nao se aplica a esta tarefa — ver Instrucoes, "Portao de precedencia" |
| research/tarefas/T-106/bundle/, research/tarefas/T-107/bundle/, research/tarefas/T-112/bundle/ | copias congeladas mais antigas das mesmas fontes. As fontes vivas (replay.js, estatistica.js, varredura_w.txt, RES-T-106, RES-T-112) foram conferidas nesta montagem e nao derivaram dos pinos anteriores |
| fontes-legadas/ | nenhuma fonte legada e necessaria: o objeto e resolucao de instrumento interno, nao corpus de primos |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| serie de mediana_recente_horas DESARREDONDADA por instante e por W, para os quatro W de m=5 | e o objeto da tarefa, e por definicao nao existe antes dela. O bundle entrega a FONTE (cadeia de eventos) e o INSTRUMENTO (replay.js, linha 34) para o executor produzi-la em outbox/codigo/, sem tocar o congelado |
| valor verdadeiro de P25 e P75 sob a forma mediana em qualquer fonte externa | RES-T-112 secao 7.1 declara a caixa [0,05h; 0,15h) para os denominadores colapsados, e o bundle de T-112 (secao "O que fecha parcialmente a lacuna") ja registrava que a serie de mediana_recente_horas por instante "nunca foi publicada em fonte nenhuma". Nao refiz essa busca nesta montagem — herdo a afirmacao da fonte que a mede, e nao a reafirmo por conta propria (papel, secao 6) |
| serie de mediana_recente_horas em qualquer instante posterior a 2026-08-24T12:00:00Z | a cadeia congelada esta truncada em T_MAX de proposito; fora do criterio de morte desta tarefa, que e sobre a grade primaria pre-registrada |
