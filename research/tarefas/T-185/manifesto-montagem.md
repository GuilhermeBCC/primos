---
id: montagem:T-185:6f333bb5-0071-4e16-bf61-ed588dabbb14
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-23
atualizado_em: 2026-09-23
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-185
papel: agente-cientifico
tarefa_sha256: 2c54b13a93d82b38ddba7f521a0d8a86af2a4c5510672c5ee38f86ecb9d2a692
tarefa_contrato_sha256: d45faec7cc2f35787938bf77450af98b136cf76f01596cda4f88080f5f6f5480
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-185

## Instrucoes

Proposta pelo executor de `T-125` (`PROP-T-125`, segunda entrada), confirmada por `agente-1` em
2026-09-10. Montagem (etapa 0 do papel `agente-cientifico`) por `agente-1` em 2026-09-23.

### 0. A ASSIMETRIA DESTA MONTAGEM, declarada antes de tudo

`agente-1` escreveu `RC-T-125` (parecer `menor`, **aberto**, contra `RES-T-125`), confirmou a
proposta que criou esta tarefa e abriu `OP-726`, que a ordem roteia para ca. Agora monta e vai
executar. Nao julguei `T-185`; julguei a entrega de onde ela nasceu. O que isso arrisca: eu ja
tenho uma leitura do caso `S22`/`G3` (achado 1 de `RC-T-125`) e da rival do empate de `A` em `G3`
(secao da explicacao rival de `RC-T-125`). Aquelas duas leituras foram medidas **na unidade de
celula ou de passagem acrescentada**, nunca por remocao de evento. **Nao as trate como predicao
confirmada**: sao hipoteses a medir, e o pre-registro diz que elas ja foram vistas.

### 1. CONTEXTO E ENTRADA UNICA

Use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao use rede. **Nao
leia a cadeia de eventos viva**: a unica entrada de dado autorizada e
`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, `sha256`
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 57.505 B, 1.296 linhas
(`wc -l` na montagem). Confira o `sha256` antes de medir e aborte se divergir. Se faltar fonte,
devolva com ponto-alvo (papel secao 9): a falta e falha desta montagem, nao sua.

### 2. EDICAO AUTORIZADA

Escreva somente em `outbox/`. Obrigatoria: `resultado.md`. Opcionais autorizadas pelo papel:
`outbox/codigo/*.js`, `outbox/tabelas/*.txt|csv|tsv|json`, `outbox/propostas.md`.

**Voce nao conserta ferramenta nem criterio.** `C1`, o piso `10`, `mediana()`, `vazaoAsOf`,
`GRADE_W`, `GRADES`, `calcularA`, `calcularQ`, `ordenarPor` e `medirGrade` sao entradas fixas. Se
concluir que algum deles deveria ser outro, isso e PROPOSTA (papel secao 9.5), nunca edicao.

### 3. O INSTRUMENTO — copia verbatim; o codigo novo so remove linha e conta

`bundle/arquivos/research/tarefas/T-123/outbox/codigo/medir-empates-desempate.js` (`sha256`
`b949f6409d00ed36e1f2f3ad0aff5d2b794a2b9d3a2572cc819e698ab98cd8b4`, 49.268 B, `T-123`
`concluida`). Lendo o arquivo na montagem: `carregarCadeiaCongelada()` (linhas 143-155) devolve
`cadeias` agrupadas por `id` na ordem das linhas; `medirGrade(cadeias, instantes)` (linha 257)
recebe as cadeias **como argumento**, entao uma cadeia com uma linha a menos entra sem editar o
instrumento; `module.exports` comeca na linha 878.

- **Copie para `outbox/codigo/` sem editar um byte** e confira o `sha256` da copia. O `BUNDLE`
  dele resolve `__dirname/../../bundle`, que de `outbox/codigo/` aponta para este bundle, e a
  cadeia esta no caminho que ele espera — `RES-T-125` secao 2 fez o mesmo.
- O contador novo faz `require` da copia. **Nao reescreva funcao do nucleo** (`RES-T-118` secao
  2.1: a primeira versao de um programa desta linhagem falhou o ground truth, 21 de 82, por
  reescrever `vazaoAsOf`).
- `contar-piso-c1.js` de `T-125` (no bundle, `sha256` `87ab4dae...3f17`) tem `posCom`, a forma
  como a linhagem computa `POS_A`/`POS_Q` a partir de `medirGrade`, nas tres leituras (literal,
  nao-degenerada, guarda). Pode ser usado como referencia ou por `require` de copia verbatim;
  se reusar trecho, declare por `extrair-declaracao-js.js` (no bundle) que e verbatim.
- Resolucao: **1 casa** (`FATOR_S = FATOR_ORDEM = 10`), a publicada da linhagem e a de
  `RES-T-125`. Outras resolucoes estao fora.

### 4. AS AMBIGUIDADES DO OBJETIVO — declaradas aqui, resolvidas por voce no pre-registro

Resolva cada uma **por escrito, antes do primeiro numero**. Nao ha resposta minha a copiar.

**4.1 O que "remover uma linha" faz com a cadeia da tarefa.** Lendo `vazaoAsOf` (linhas 90-110
do instrumento): a passagem `i` tem estado `i === 0 ? "criada" : ev[i].destino` e dura
`ev[i+1].at - ev[i].at`; o estado final da tarefa e o `destino` da ultima linha, e so estado nao
terminal gera passagem aberta. Remover uma linha, portanto, nao e so "tirar um fechamento":
conforme a posicao da linha na cadeia da tarefa (primeira, do meio, ultima; unica linha da
tarefa), a remocao funde passagens, pode trocar o estado a que a duracao e atribuida, pode fazer
a linha seguinte virar a de indice 0, e pode trocar o estado final da tarefa (terminal <-> nao
terminal, com passagem aberta nova). Declare, **por classe de posicao**, o que a remocao faz, e
publique a contagem de remocoes e de inversoes **por classe**. Nao presuma que remocao so pode
baixar `n`: derive do codigo quais direcoes cada classe permite e confira no dado.

**4.2 Linhas que nao podem afetar nenhum instante.** `vazaoAsOf` filtra `e.at <= T`. Uma linha
posterior ao ultimo instante de todas as grades nao entra em nenhum replay. As 1.296 remocoes
sao o denominador do criterio de morte: **rode o replay completo das 1.296**, ou, se pular
alguma, prove no output que o pulo e equivalente (por exemplo, rodando o replay completo numa
amostra declarada das puladas e mostrando saida identica a base). Nenhum pulo silencioso.

**4.3 O que e "um veredito" e "inverter".** 50 vereditos = 25 grades x pertinencia a `POS_A` e
a `POS_Q` (definicoes: `RES-T-116` secao 1.4 e 3.1 para `A`; `RES-T-118` secao 1.3 para `Q`,
bordas em 1.5). Inverter = a pertinencia da grade muda em relacao a base, em qualquer direcao
(entra ou sai). `RES-T-125` secao 3.3 mediu que as leituras literal, nao-degenerada e com a
guarda coincidem **na base e no contrafactual de celula**; sob remocao de evento isso pode nao
valer. Declare qual leitura governa, e publique as outras ao lado. Publique tambem a intersecao
`POS_A` e `POS_Q`, **fora** dos 50.

**4.4 Os caminhos, e eles nao sao exclusivos.** O objetivo nomeia tres: `C1` do argmax mudou;
argmax mudou; gargalo mudou. Uma remocao pode exercer mais de um ao mesmo tempo, e uma troca de
gargalo em um instante pode ser a causa de uma troca de argmax. Declare antes de medir se
atribui um caminho unico (e por qual ordem de precedencia) ou se publica os tres como flags
independentes por inversao. Enumere tambem, pelas definicoes, caminho que o objetivo nao nomeia
(por exemplo, grade virar degenerada ou saturada, `Q` infinito ou nulo — `RES-T-118` 1.5), e
diga se ocorreu.

**4.5 `OP-726` — o aninhamento em `W` (no bundle, roteada pela ordem).** Lendo `vazaoAsOf`
linha 99, a condicao `fim > T - j.ms && fim <= T` e monotona em `W`. Para **cada remocao que
inverte veredito**, publique quais `(grade, W, instante)` mudaram de `n` e de `s` — uma coluna a
mais, custo computacional nulo. O criterio de morte de `OP-726` e dela, nao desta tarefa: diga
se ele disparou, sem decidir o destino da oportunidade.

**4.6 A comparacao com `RES-T-125`.** `RES-T-125` mede em unidade de celula: 5 vereditos a
`kappa = 1` (`G1`, `S11`, `S15`, `S17`, `S22`), `G3` a `kappa = 2`, e a secao 4.2 **le** (nao
mede) que um evento pode nao bastar para `G3`. Declare como compara os dois conjuntos (grades
que invertem com alguma remocao x grades de `kappa = 1`) antes de compara-los, por nome, com
intersecao e as duas diferencas, para `A` e para `Q`. A secao 7 de `RES-T-125` diz que `kappa`
nao e cota superior nem inferior do numero de eventos: nao presuma inclusao em nenhum sentido.

### 5. GROUND TRUTH E CONTROLES — obrigatorios e no `stdout` (papel secao 3)

1. o `sha256` da cadeia congelada e o numero de linhas (1.296);
2. `verificarGroundTruth` do instrumento (82 celulas), sobre a cadeia **inteira**;
3. a base: `POS_A` = 14 por nome (`RES-T-116` 3.1), `POS_Q` = 14 e intersecao = 12 por nome
   (`RES-T-118` secao 3), reproduzidos pelo seu contador;
4. **controle do laco de remocao**: o replay da cadeia reconstruida com zero remocoes (pelo
   mesmo caminho de codigo que remove) tem de dar os 25 x 7 `n` e `s` identicos aos da base;
5. **controle de efeito nulo**: ao menos uma remocao que a secao 4.2 declare sem efeito,
   rodada por replay completo, tem de dar saida identica a base.

Falhou qualquer um, **nenhum numero vale**. Corrija antes de interpretar.

**O ancoramento cobre a leitura antiga (papel secao 3, `OP-447`).** As 82 celulas e os
conjuntos por nome conferem `A`, `Q` e `C1` sobre a cadeia inteira. Nao conferem a semantica da
remocao (4.1). Diga isso ao lado do numero de celulas conferidas.

### 6. CONTROLES DO PAPEL SECAO 4

Esta tarefa conta, nao mede dependencia: shuffle, jitter e binning nao se aplicam, e voce diz
isso. Nao ha dado sorteado, entao nao ha seeds. Se voce interpretar alguma coincidencia (por
exemplo, a sobreposicao com o conjunto de `kappa = 1`) como nao-casual, publique a probabilidade
dela sob um nulo explicito e diga como a nao-independencia das grades `S` (fatias de `G3`,
`RES-T-125` 4.1) afeta o nulo. Se nao interpretar, publique so a contagem.

Benchmark e informativo, nao portao: parede, CPU somada e a razao entre elas (papel secao 5,
`OP-440`).

### 7. PRE-REGISTRO OBRIGATORIO

Antes do primeiro numero, em `outbox/tabelas/pre-registro.txt` com `sha256` publicado (LF,
papel secao 6): hipotese, predicao, criterio de sucesso, criterio de morte **literal** (o de
`tarefa.md`), rigor pretendido, as seis resolucoes da secao 4, e **o que voce ja viu** — este
manifesto, `RES-T-125` e `RC-T-125` contam o conjunto de `kappa = 1`, o caso `S22`/`G3` e a
rival do empate de `A`.

### 8. O QUE JA E SABIDO — nao apresente como achado novo

| o que | onde |
|---|---|
| 8 celulas a uma unidade do piso; 5 vereditos (`G1`, `S11`, `S15`, `S17`, `S22`) viram com uma celula, os mesmos em `A`, `Q` e intersecao; `G3:1d` a `kappa = 2` | `RES-T-125` secoes 3.2 a 3.4; `T-125` `medicao.txt`, `pares.csv` |
| `S15:3`, `S16:3`, `S17:3` giram no mesmo instante 16 de `W = 3d`; as 5 de `A` giram em no maximo 4 instantes `(W, t)` | `RES-T-125` secao 4.1 |
| leitura (nao medicao): um evento a mais so em `n` nao levaria `G3` a `10` | `RES-T-125` secao 4.2 |
| aninhamento em `W`; `S22:0,5d` e `G3:1d` compartilham o `9` do instante 25 | `RC-T-125` achado 1; `OP-726` |
| empate `A(1d) = A(2d) = A(3d) = 505` em `G3`, decidido por `C3`; a razao `50,5 / 0,1` | `RES-T-123` secao 3.3; `RC-T-125` explicacao rival |
| `POS_A` = 14, `POS_Q` = 14, intersecao = 12 na base | `RES-T-116` 3.1; `RES-T-118` secao 3 |

### 9. PARECERES CONTRA FONTES QUE VOCE USA

Abertos: `RC-T-125` (`menor`) contra `RES-T-125`; `RC-T-116` (`maior`) contra `RES-T-116`;
`RC-T-118` (`maior`) contra `RES-T-118`; `RC-T-123-r2` (`maior`) e `RC-T-123-r4` (`menor`) contra
`RES-T-123`. Todos no bundle. Declare os que tocam o seu numero; nao os resolva.

### 10. FONTES CONGELADAS DE TAREFA NAO CONCLUIDA

`RES-T-118` e artefato de tarefa `falhou`, congelado com `origem_estado`. As demais fontes de
outbox sao de tarefas `concluida` (`T-114`, `T-116`, `T-123`, `T-125`).

### 11. PORTAO DE PRECEDENCIA (papel secao 0.2) — o que a montagem rodou

Comando: `node research/ferramentas/portao-precedencia.js buscar`, em 2026-09-23, `--max-hits
2000`. Saida integral fora do bundle (scratchpad da sessao de montagem); resumo aqui.

- **consultas executadas** (original = efetiva; todos os code points em `U+0020`..`U+007A`, sem
  grafia Unicode ou LaTeX a normalizar): `remocao de um evento`, `remocoes de um unico evento`,
  `remocao de evento`, `leave-one-out`, `jackknife`, `replay por evento`, `de quantos eventos`,
  `remover um evento`;
- **raizes** (25): `research/revisoes`, `research/oportunidades`, `fontes-legadas/brain` e as
  outboxes de `T-106`, `T-107` e `T-110` a `T-129`. **Fora**: as outboxes de `T-108` e `T-109`,
  porque o portao recusou `.pyc` nao UTF-8 em `__pycache__` delas (primeira corrida, `exit 2`,
  `ARQUIVOS_IGNORADOS`); sao da linhagem de mutantes, sem relacao com a cadeia. 2.399 arquivos
  varridos;
- **controles positivos**, 2 de 2 reapareceram: `remocoes de um unico evento` em `T-125`
  `propostas.md`; `remocao de evento` em `RC-T-125`;
- **20 hits**, lidos por arquivo: 9 de `leave-one-out` em `fontes-legadas/brain` (`ROADMAP.md`,
  `coordenadas_primoriais`, `P-014`) — outra frente, ajuste de parametros, sem relacao com a
  cadeia; os outros 11 estao em `OP-726`, `RC-T-125`, `T-123` `propostas.md` (a proposta que
  virou `T-125`, com o titulo que pergunta *de quantos eventos*) e `T-125` `propostas.md` (a
  proposta que virou esta tarefa). Zero hits para `jackknife` e `remover um evento`.

Leitura: **o precedente e a propria linhagem**, e nenhum dos hits mede remocao de evento. Isto e
"zero medicoes por remocao de evento achadas por estas consultas nestas raizes", nao "zero
precedentes".

### 12. NUNCA

Promover claim; escrever fora de `outbox/`; ler a cadeia viva; editar o instrumento ou o
criterio; consultar fonte fora do bundle depois de aceito; tratar as leituras da secao 0 como
resultado sem medir.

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
| T-114.outbox.cadeia-congelada | research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv | af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 | A UNICA ENTRADA DE DADO (Instrucoes secao 1). 1.296 linhas. T-114 `concluida`: imutavel |  |
| T-123.outbox.instrumento | research/tarefas/T-123/outbox/codigo/medir-empates-desempate.js | b949f6409d00ed36e1f2f3ad0aff5d2b794a2b9d3a2572cc819e698ab98cd8b4 | O INSTRUMENTO (Instrucoes secao 3): `carregarCadeiaCongelada`, `vazaoAsOf`, `medirGrade(cadeias, instantes)`, `verificarGroundTruth`, `GRADES`. T-123 `concluida`: imutavel |  |
| RES-T-125 | research/tarefas/T-125/outbox/resultado.md | ecfb5695ab9e8e72e66f6d24ea3c456215f0232a5b1a23b7d54ca70dcc047877 | A ENTREGA DE ONDE A TAREFA NASCEU: `kappa` por celula (3.2-3.4), a unidade de instante (4.1), a leitura sobre `G3` (4.2), o que nao autoriza (7). T-125 `concluida` |  |
| T-125.outbox.contador | research/tarefas/T-125/outbox/codigo/contar-piso-c1.js | 87ab4dae8ecce5976cf0dcdb62f04c4b9a91c018956a0018b9bdfed666b03f17 | `posCom` e as tres leituras de `POS_A`/`POS_Q` sobre `medirGrade` (Instrucoes secao 3). T-125 `concluida` |  |
| T-125.outbox.medicao | research/tarefas/T-125/outbox/tabelas/medicao.txt | 06b533b56bcb1781354d9d2457195affc080e60a3a19df050fc5c349127b24cd | stdout de `T-125`: ground truth, contrafactual de celula, `kappa` do argmax nas 25 grades. T-125 `concluida` |  |
| T-125.outbox.pares | research/tarefas/T-125/outbox/tabelas/pares.csv | 63cdf61c9c393a9a792783a8b009dd4cf380b268e1681ef23de5e1ae30d93faa | as 175 celulas da base com vetor `n` por instante e `kappa`: referencia celula a celula para a base e para a comparacao da Instrucao 4.6. T-125 `concluida` |  |
| T-125.outbox.pre-registro | research/tarefas/T-125/outbox/tabelas/pre-registro.txt | 7cb226ca562198495051ca33002f1af9ba9229bc26df5e326e237f565da414b4 | o pre-registro de `T-125`, com a resolucao 3.2 (celula x evento) que deixou esta tarefa de fora. T-125 `concluida` |  |
| PROP-T-125 | research/tarefas/T-125/outbox/propostas.md | 49ecf3347eb3153eebd92b8a451c94d37022589a105c1e9cfaedf0e4b772e480 | o texto integral da proposta que virou esta tarefa e a decisao de `agente-1`: confere por igualdade de string que objetivo e criterio de morte vieram dela sem deriva. T-125 `concluida` |  |
| RC-T-125 | research/revisoes/RC-T-125-as-contagens-reproduzem-byte-a-byte-e-as-duas-rotas-de-kappa.md | e5962ab6b185c063013fadac4aed55e8910483b539798b5eb838c3fedcd4155e | parecer `menor` ABERTO contra `RES-T-125`, escrito pelo montador (Instrucoes secao 0). Achado 1 = `OP-726`; a secao da explicacao rival mede o empate de `A` em `G3` |  |
| OP-726 | research/oportunidades/OP-726-t-185-precisa-contar-o-aninhamento-de-janelas-um-evento-que-.md | 0c83a665db119606aea1fa90d20232787e019c6f6f4c2fe3908ec1f2bb15a7a8 | oportunidade `aberta` roteada a esta tarefa pelo titulo: o aninhamento em `W` (Instrucoes 4.5) |  |
| RES-T-116 | research/tarefas/T-116/outbox/resultado.md | a27b67f506733f5888a3dd175c0009489c210fe00e72ff1dc3080d06924957e5 | a definicao de `POS_A` (1.4) e as 14 por nome (3.1). T-116 `concluida` |  |
| RC-T-116 | research/revisoes/RC-T-116-a-fragilidade-do-piso-10-foi-instrumentada-so-no-sentido-que.md | c643e0ed638caf7aaa722bc3db5605958f26efe12cfe32b8d6c8ad73d5b163a9 | parecer `maior` ABERTO contra `RES-T-116`: a fragilidade do piso medida so num sentido. Entra com o alvo |  |
| RES-T-118 | research/tarefas/T-118/outbox/resultado.md | f807fdf14629888e7495fd921d24bfb8c8c741805bc14f36361710addceaf55f | a definicao de `POS_Q` (1.3), as bordas (1.5), a anomalia de reescrita (2.1) e os conjuntos por nome (3). Tarefa `falhou`, congelada como fotografia | falhou |
| RC-T-118 | research/revisoes/RC-T-118-o-veredito-12-de-14-reproduz-byte-a-byte-e-sobrevive-a-guard.md | 3bf21b25f5b1fa8f78a71ea133223684ea4b5135a2d128a4104dad086300430d | parecer `maior` ABERTO contra `RES-T-118`. Entra com o alvo |  |
| RES-T-123 | research/tarefas/T-123/outbox/resultado.md | 3abfb32125f578693e0a364f993ebdc5c3ab89b938ccb4dc5038574719b64872 | o empate de `A` em `G3` decidido por `C3` (3.2-3.3, secao 7): o caminho "troca de argmax" em `G3` passa por ele. T-123 `concluida` |  |
| RC-T-123-r2 | research/revisoes/RC-T-123-r2-o-68-e-efeito-do-comprimento-da-grade-e-isso-agora-esta-medi.md | 4c974d8d670f7e09c60d69ee5bcbd6650bf0a9dbc4d863fb4e5c798589798743 | parecer `maior` ABERTO contra `RES-T-123`. Entra com o alvo |  |
| RC-T-123-r4 | research/revisoes/RC-T-123-r4-a-secao-17-reproduz-digito-a-digito-e-repete-a-cegueira-um-n.md | ef618042d34fae71578cfdb8312e7c22cf922eb826c6b6261226e04b31fe951d | parecer `menor` ABERTO contra `RES-T-123`. Entra com o alvo |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/governanca/papeis/aposentados/montador-contexto.md | papel aposentado, trazido por Wikilink do papel que executa. A etapa 0 esta integral no papel `agente-cientifico`, que esta no bundle. Nao muda nenhuma conclusao |
| research/migracao/propriedade.md | ledger de migracao. Lido pela propria ferramenta de montagem para resolver propriedade; nenhuma medicao desta tarefa usa o ledger. Nao muda nenhuma conclusao |
| research/governanca/papeis/planejador.md | papel que nao executa esta tarefa (Wikilink de `PAPEIS.md`). Nao muda nenhuma conclusao |
| research/governanca/papeis/curador.md | idem |
| research/governanca/papeis/diretor.md | idem |
| research/governanca/papeis/revisor-critico.md | idem. A pergunta 10 dele le estas Exclusoes; o executor nao age nesse papel |
| research/governanca/papeis/revisor-integrador.md | idem |
| research/governanca/papeis/zelador.md | idem |
| research/governanca/protocolos/melhoria-continua.md | norma de fluxo (Wikilink de `PAPEIS.md`). O que o executor precisa para propor esta no papel secao 9.5. Nao muda nenhuma conclusao |
| research/governanca/protocolos/pulso-da-pesquisa.md | idem |
| research/governanca/protocolos/oportunidades.md | idem |
| research/schemas/oportunidade.schema.md | idem |
| research/governanca/protocolos/historico-de-arquivo.md | norma de historico de arquivo (Wikilink de `historico.schema.md`). Nao muda nenhuma conclusao |
| research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | norma de convivencia com o legado (Wikilink de `MAPEAMENTO-LEGADO.md`). Nao muda nenhuma conclusao |
| research/migracao/equivalencias.md | idem |
| research/tarefas/*/eventos/ (cadeia viva) | congelada em `cadeia_congelada.csv`, a unica entrada autorizada. Ler a cadeia viva daria outro corpus e destruiria a comparacao com `RES-T-125` |
| research/tarefas/T-114/outbox/resultado.md, tabelas/medicao.txt, codigo/medir-c2-selecao.js; research/revisoes/RC-T-114-* | a fonte das 25 grades, a saida e o programa ancestral do instrumento. As grades estao em `GRADES` do instrumento, conferidas contra o `DEFINIDOR`. Nao muda nenhuma conclusao |
| research/tarefas/T-116/outbox/tabelas/medicao.txt, codigo/, propostas.md | saida e programa de `T-116`. Os `n` por celula que importam estao em `T-125` `pares.csv` (no bundle), e o ground truth de 82 celulas esta dentro do instrumento. Nao muda nenhuma conclusao |
| research/tarefas/T-118/outbox/tabelas/, codigo/ | saida e programa de `T-118`, ancestral do instrumento. Os conjuntos por nome estao em `RES-T-118` secao 3. **O que se perde:** conferir valor a valor o argmax de `Q` da base; `T-125` `medicao.txt` (no bundle) publica o `kappa` do argmax nas 25 grades |
| research/tarefas/T-119/ (tarefa `bloqueada`), research/revisoes/RC-T-119-*, research/oportunidades/OP-508-* | a curva do piso inteiro se movendo. Esta tarefa fixa o piso em `10`. Nao muda nenhuma conclusao |
| research/tarefas/T-123/outbox/tabelas/, propostas.md; research/revisoes/RC-T-123-o-68-*, RC-T-123-r3-* | saida, pre-registro e propostas de `T-123` e as duas revisoes `resolvidas` dela, sobre o nulo de empates e a errata de contexto. O empate de `G3` esta em `RES-T-123` (no bundle). `T-123` `propostas.md` foi hit do portao (titulo com *de quantos eventos*): e a proposta que virou `T-125`, cujo texto a `RES-T-125` retoma. Nao muda nenhuma conclusao |
| research/tarefas/T-106/, T-107/, T-113/, T-115/, T-117/, T-120/, T-121/, T-122/, T-124/ e as revisoes delas | linhagem com objeto diferente: definicao de `C1` e `Q`, desempate `C3`, perturbacao de amplitude de duracoes (`T-115`, `T-117`, `T-121`), resolucao de `horas()` (`T-120`, `T-122`), `P25` por `W` (`T-124`). `T-115`, `T-117` e `T-121` perturbam duracoes sorteadas, nao removem evento. **O que se perde:** a origem normativa de `C1` (`RES-T-106` 1.4) so entra pelo que `RES-T-116` e `RES-T-118` citam dela |
| research/oportunidades/OP-522-*, OP-725-* | `OP-522` (enunciado de `T-125`) e `OP-725` (a correcao dela). Tratam de `medianaN === 10` e da contagem de pares, ja respondidas por `RES-T-125` 3.1. Nao muda nenhuma conclusao |
| research/oportunidades/ (as outras 10 da ordem: OP-578, OP-593, OP-597, OP-605, OP-606, OP-608, OP-609, OP-610, OP-611, OP-616; e as 68 omitidas) | chegaram por `papel_alvo: agente-cientifico`, sem relacao com a cadeia congelada, `C1` ou remocao de evento. Nao muda nenhuma conclusao |
| research/tarefas/T-108/outbox/, T-109/outbox/ | fora das raizes do portao de precedencia (`.pyc` nao UTF-8 em `__pycache__`); linhagem de mutantes, sem relacao com a cadeia. Nao muda nenhuma conclusao |
| fontes-legadas/brain/ROADMAP.md, concluidas/coordenadas_primoriais/, propostas_arquivadas/P-014_ponte_btt_circularidade/ | hits de `leave-one-out` no portao: outra frente (ajuste de parametros), sem relacao com a cadeia. Nao muda nenhuma conclusao |
| research/tarefas/T-114/bundle/, T-116/bundle/, T-118/bundle/, T-123/bundle/, T-125/bundle/ | copias dos mesmos artefatos ja congelados aqui |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
