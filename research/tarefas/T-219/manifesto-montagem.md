---
id: montagem:T-219:bf7868b6-b10d-4edb-91bc-df2b56f6ca93
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-05
atualizado_em: 2026-10-05
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-219
papel: agente-cientifico
tarefa_sha256: f22bf245c20140adea49242f27ec6526297cb14a640546de5861e4d217f9e267
tarefa_contrato_sha256: 8cef521ba098285b1b5be1b6469eded23ad157b5b7506e7547d476190e8a557b
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-219

## Instrucoes

Proposta pelo executor de T-124, confirmada por agente-2. Motivo declarado: `RES-T-124` sec. 10 (reentrega) deixa a atribuicao INDECIDIDA porque nenhum dos dois antecedentes da regra do `objetivo` esta estabelecido, e registra que a explicacao rival de `RC-T-124` (nenhum mergulho estabelecido em lugar nenhum) **nao** e excluida pelos numeros. `RC-T-124` nomeia a medida que a excluiria: a curva de poder. O piso de 9-bis.1 e o limite analitico dela com ruido zero; a curva real, com o ruido de conjunto (`D = 0,0112` em `fneg2`), so sai de experimento. O que se perde ao nao fazer: toda leitura futura de "nao ha extremo interior" nesta linhagem continua indistinguivel de "o instrumento nao veria". CRITERIO DE MORTE: se a amplitude minima detectada em pelo menos metade das realizacoes ficar **abaixo** de `3,65 %` da amplitude de `fneg2`, o piso analitico de `RES-T-124` sec. 9-bis.1 (`21,55 %`) superestima o limite e a reentrega erra ao declarar o teste cego para a feature; a tarefa falha e esse e o registro. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA E ESCOPO (montagem por `agente-1`, 2026-10-05, etapa 0)

Experimento **novo**, sobre o instrumento **congelado** de `T-124` (`medir-p25.js`, sha256
`b646f2f1...`) e a cadeia congelada de `T-114` (`cadeia_congelada.csv`, sha256 `af09e376...`),
ambos neste bundle. Nada de `medir-p25.js` e reimplementado: o programa novo o importa (ele exporta
`saidaNaoPerturbada`, `rodarEscada`, `extremos`, `ESCADA`, `NSEEDS`, `CONJUNTOS`) e carrega o CSV
pelo **proprio** `__dirname`, como `RES-T-169` fez e explicou (o `carregarCadeiaCongelada` de
`medir-p25.js` resolve o CSV por um caminho relativo que so existe na arvore original de `T-124`).
Confira o `sha256` dos dois **antes** de `require`/ler; divergencia aborta.

Edicao autorizada: somente `research/tarefas/T-219/outbox/`. Obrigatoria: `resultado.md`. Opcionais
previstas: `codigo/curva-poder.js` (o programa; `module.exports` + `require.main === module`),
`tabelas/curva-poder.txt` (saida integral), `propostas.md`.

### 2. DEDUCAO DO BUNDLE, DECLARADA ANTES DE MEDIR (nao e aposta)

A regra dos dois conjuntos, como **implementada** (`medir-p25.js`, funcao `extremos`, e
`RES-T-124` sec. 7 / `medicao.txt` sec. 11), le o `argmin` **global** sobre `k = 0..4` (empate pelo
menor `k`) e declara minimo interior somente se `iMin` for o mesmo `k` em `{1,2,3}` em D1 **e** D2.
O piso analitico de `RES-T-124` sec. 9-bis.1 (`piso_min`, `21,55 %`) e o de um minimo **local**
(vencer o passo que chega em `k`). Numa curva crescente, rebaixar `f(k)` so torna `k` o `argmin`
global quando `f(k) - delta < f(0)`; com ruido zero e as celulas publicadas de D1 isso exige
`delta/A_ref > (f(k) - f(0))/A_ref` = `34,75 %` (`k=1`), `64,74 %` (`k=2`), `86,28 %` (`k=3`) em D1
(`32,02 / 63,47 / 84,37 %` em D2), contra o limiar local `34,75 / 29,99 / 21,54 %` em D1 (fonte:
`node -e` da montagem sobre as contagens `538/1085/1557/1896/2112` e `536/1040/1535/1864/2110` de
`medicao.txt` sec. 9, `/4000`; o `21,55 %` de 9-bis.1 sai das celulas arredondadas). Isto e
leitura de codigo e aritmetica sobre numeros publicados; o experimento mede se o ruido de
conjunto move esses limiares e quanto. As duas leituras vao medidas (sec. 4), e o veredito le a
**implementada**.

### 3. DESENHO PRE-REGISTRADO

- **Realizacoes do ruido de conjunto:** `R = 100` pares de conjuntos disjuntos de `NSEEDS = 4.000`
  seeds, novos e disjuntos de D1..I4 (`1..16.000`): par `r = 1..100` usa `desloc(D1_r) = 16000 +
  8000*(r-1)` e `desloc(D2_r) = desloc(D1_r) + 4000` (seeds `16.001..816.000`). Cada conjunto passa
  por `rodarEscada(S19.instantes, S19.porW, desloc, NSEEDS, false)` (modelo `M1`, escada de cinco
  degraus, sem `refinar`), e a curva usada e o campo `fneg2`. `R = 100` > piso de 20 (papel sec. 4);
  percentil extremo resolvivel `0,99`. O par publicado (D1, D2, `desloc 0` e `4000`) entra como
  **ancora** `r = 0`, reportado a parte e **fora** das contagens de fracao;
- **Injecao:** `A_ref = 0,3935` = amplitude de `fneg2` em D1 publicado (`(2112 - 538)/4000`), fixa
  para todas as realizacoes. Para cada `k_inj` em `{1, 2, 3}` e cada `a` na grade `a = 0,0000,
  0,0025, ..., 1,2000` (481 valores), `delta = a * A_ref` e subtraido de `fneg2(k_inj)` nos **dois**
  conjuntos do par (mesmo `delta`; o ruido de cada conjunto fica o medido). Nenhum outro `k` muda;
- **Deteccao primaria (veredito):** `extremos()` de `medir-p25.js` aplicada as duas curvas
  injetadas; detectado se `interiorMin` nos dois **e** `iMin` igual nos dois **e** `iMin = k_inj`.
  Conte a parte quando a regra declara minimo interior num `k != k_inj` (atribuicao errada);
- **Deteccao secundaria (sensibilidade, nao muda veredito):** leitura **local** que corresponde ao
  `piso_min` de 9-bis.1: em cada conjunto `f'(k_inj) < f'(k_inj - 1)` e `f'(k_inj) < f'(k_inj + 1)`,
  detectado se valer nos dois;
- **Grandezas publicadas:** fracao de deteccao `F(k_inj, a)` sobre as 100 realizacoes, para as duas
  leituras; `a50(k)` = menor `a` da grade com `F >= 0,5` (tambem `a10`, `a90`); se nunca alcancar
  ate `1,20`, publique `> 1,20`. `a50_min` = `min_k a50(k)`. Publique tambem `delta` absoluto e
  `a50` em multiplos da fracao de `f19` (`3,65 %` D1, `4,27 %` D2), e os limiares de ruido zero das
  duas leituras calculados das celulas publicadas de D1 e de D2;
- **Ruido de conjunto realizado:** para cada par, `D_r = max_k |fneg2(D1_r,k) - fneg2(D2_r,k)|`;
  publique mediana, p90, max e quantos `D_r >= 0,0112` (o `D` publicado). Isto confere que o ruido
  das realizacoes e o "ja medido", e nao outro;
- **Controle de falso positivo:** `a = 0` (sem injecao): quantas das 100 realizacoes ja declaram
  minimo interior, nas duas leituras. Esperado `0`; diferente de `0` e anomalia (papel sec. 7).

### 4. CRITERIO DE MORTE (o da `tarefa.md`, operacionalizado aqui antes de medir)

"Amplitude minima detectada em pelo menos metade das realizacoes" = `a50_min` da **leitura
primaria**. **A tarefa falha se `a50_min < 0,0365`.** Leitura de sensibilidade publicada sem mudar o
veredito: o mesmo contra `0,0427` (D2) e o `a50_min` da leitura local. Nao troque a leitura depois
de ver os numeros.

### 5. HIPOTESE E PREDICAO (aposta do executor, escrita agora)

- **Hipotese:** se o piso de 9-bis.1 (ruido zero) descreve a regra, entao com o ruido de conjunto
  o `a50` fica perto do limiar de ruido zero (dentro de alguns `D/A_ref`, `0,0112/0,3935 = 2,85 %`),
  porque o ruido so borra a borda da transicao;
- **Predicao:** primaria `a50(1) ~ 0,35`, `a50(2) ~ 0,65`, `a50(3) ~ 0,86`, `a50_min ~ 0,35`; local
  `a50_min ~ 0,22` (em `k = 3`); falso positivo `0` nas duas; o criterio de morte **nao** dispara;
- **Rigor pretendido:** `R2` (uma cadeia, uma grade, um modelo de ruido; injecao na estatistica e
  nao na serie). **Limitacao de desenho a declarar:** a injecao rebaixa `fneg2` diretamente; como
  uma anomalia da **serie** se projeta em `fneg2` nao e medido aqui (`RC-T-124-r2` achado 2).

### 6. GROUND TRUTH DO PROGRAMA (papel sec. 3), impresso antes de qualquer curva

(a) `sha256` de `medir-p25.js` e de `cadeia_congelada.csv`; (b) as **20 contagens** inteiras de
`fneg2` (D1, D2, I3, I4 x cinco degraus) de `medicao.txt` sec. 9 de `T-124`, reproduzidas por
`rodarEscada` nos `desloc 0/4000/8000/12000` com igualdade exata (D1 `538/1085/1557/1896/2112`,
D2 `536/1040/1535/1864/2110`, I3 `555/1140/1597/1944/2192`, I4 `542/1112/1553/1882/2122`);
(c) `D = 0,0112`, `k_D = 1` recomputados de D1/D2; (d) `extremos()` das curvas publicadas de D1 e D2
da `iMin = 0` (borda), sem minimo interior. Qualquer divergencia: nenhum numero do programa vale.
O ancoramento confere a **reproducao do instrumento**, nao a injecao (`OP-447`).

### 7. PORTAO DE PRECEDENCIA (papel sec. 0.2)

Nao se aplica: a tarefa nao afirma novidade; mede o poder de um teste interno desta linhagem.
Nenhuma busca de precedencia foi rodada e nenhuma afirmacao de ausencia de precedente sai dela.

### 8. PROMOCAO, CLASSIFICACAO, TEMPO

**NAO promover claim**; nao tocar REGISTRY; nao escrever em `fontes-legadas/`. Declare
`passou | falhou | inconclusivo | erro` e o rigor. `RC-T-124-r2` (`menor`, aberto) e citado, nao
resolvido. Tempo de parede e informativo (papel sec. 5, `OP-440`): publique `%CPU`/carga se puder
e nao use como denominador. Claim token: `pasta/lease/lease.md`, unica leitura operacional fora do
bundle.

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
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 10e3a28e0dbe2062632443d8c255f3f7f9e1240095b07f488b3f0276a6009dbb | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 7ec6767b47386bef7e17a34b58fce39b7b18407553b95c96edd8bf698f127b0d | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| COD-T-124 | research/tarefas/T-124/outbox/codigo/medir-p25.js | b646f2f14a5a80f5a4046e1f5a99107a0868cc341d37046aa209b0a8fe87f347 | O INSTRUMENTO. Importado (nao reimplementado) pelo programa desta tarefa: saidaNaoPerturbada, rodarEscada, extremos, ESCADA, NSEEDS, CONJUNTOS. T-124 concluida, artefato imutavel |  |
| T-114.cadeia-congelada | research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv | af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 | A UNICA ENTRADA DE DADO: a cadeia de eventos congelada que medir-p25.js le. T-114 concluida |  |
| MED-T-124 | research/tarefas/T-124/outbox/tabelas/medicao.txt | 0b6ddd6dba8cf4e6dce6d4bab1b5f65cd12354d386ca86f15d6ea1339503949e | ground truth: sec. 9 (as 20 contagens de fneg2 em D1..I4), sec. 11 (regra dos dois conjuntos), sec. 12 (D = 0,0112, k_D = 1) |  |
| RES-T-124 | research/tarefas/T-124/outbox/resultado.md | be2c20dd97ecfbd0868cb5fa159ceb7785babbc2837c83308f7a2a742b31582b | a entrega-mae (reentrega): sec. 7 (regra), 9-bis.0 (fracao de f19 3,65 / 4,27 %), 9-bis.1 (piso analitico 21,55 %), 10 (rival de RC-T-124 nao excluida), 13 (limitacao em amplitude) |  |
| TAB-T-124-piso | research/tarefas/T-124/outbox/tabelas/piso-e-argmin.txt | 0b9e60b5b328ed48fcabbae1bb4566bb252e8c64c537fdba2a1cb961c487392f | os pisos por curva (piso_min, piso_max, global) em D1 e D2, para comparar com a curva de poder |  |
| RC-T-124 | research/revisoes/RC-T-124-o-piso-de-deteccao-de-q1-e-fixado-pela-tendencia-e-nao-pelo-.md | 8fe35545916fba1e1245e6fb8e153ccc00bb743c664b4deeac3743cdc748b0f2 | o parecer que nomeia a curva de poder como a medida que excluiria a explicacao rival |  |
| RC-T-124-r2 | research/revisoes/RC-T-124-r2-reentrega-reproduz-byte-a-byte-e-indecidida-se-sustenta-o-re.md | 233aa77c66ae1f5170d2d8e7992c5d49e6f65b7103bab5b6e1a1ddbb2da624f7 | parecer menor ABERTO contra a reentrega: achado 2 (normalizacao fixada, nao transferencia medida) delimita o que esta tarefa mede; citado, nao resolvido |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-124/outbox/propostas.md | a proposta 7 (origem desta tarefa) esta transcrita no objetivo e no criterio de morte de tarefa.md; as demais propostas ja foram decididas e nao tocam a curva de poder |
| research/tarefas/T-124/outbox/codigo/derivar-piso-e-argmin.js e pino-preregistro.js | derivam tabelas ja congeladas aqui (piso-e-argmin.txt) e o pino da v1; esta tarefa nao os reroda |
| research/tarefas/T-124/bundle/ e research/tarefas/T-124/manifesto-montagem.md | montagem da reentrega de T-124; o que vincula esta tarefa (regra, definicoes, numeros) esta no resultado e nas tabelas congelados |
| research/oportunidades/OP-663-*.md e OP-672-*.md (e .log.md) | OP-663 esta encerrada e tem modificacao nao commitada de outro ator no instante da montagem (git status); seu conteudo operativo (criterios dos achados 1 e 2, definicao de piso_min de OP-672) esta transcrito em RES-T-124 sec. 9-bis.1 e 9-bis.2, congelado |
| research/oportunidades/OP-838-*.md | residuo afim (RES-T-124 sec. 9-bis.3); nao entra na curva de poder |
| research/tarefas/T-169/ e research/revisoes/RC-T-169-*.md | f19 em I3/I4; a fracao de f19 que esta tarefa usa (D1, D2) esta em RES-T-124 sec. 9-bis.0. T-169 falhou; a montagem nao a congela para nao misturar leitura do 2x2 contestada por RC-T-169 |
| research/tarefas/T-114/ (exceto cadeia_congelada.csv), T-115/, T-117/, T-121/ | cadeia de verbatimidade do instrumento; medir-p25.js ja foi conferido em T-124 (sec. 3 de RES-T-124) e entra por sha256. Esta tarefa usa so funcoes exportadas e nao reconfere a verbatimidade herdada |
| research/tarefas/T-125/ a T-218/ (a serie inteira) e T-220+ | regra de serie (OP-367): nenhuma mede fneg2 nem a regra dos dois conjuntos sobre esta escada alem de T-124 e T-169 |
| research/revisoes/RC-T-124*.log.md | historicos editoriais dos pareceres; vincula o texto vigente |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
