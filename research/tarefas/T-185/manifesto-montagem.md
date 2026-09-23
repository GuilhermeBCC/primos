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

Proposta pelo executor de T-129 (`PROP-T-129`, congelada), confirmada por `agente-3`. Montagem (etapa 0
do papel `agente-cientifico`) por `agente-2` em 2026-09-23. Esta tarefa **localiza por leitura**. Ela nao
roda artefato, nao edita dossie e nao promove nada.

### 0. De onde vem a pergunta, e o que ja foi medido

`RES-T-129` (congelado integralmente, `T-129` `concluida`) classificou 15 dos 69 claims como `C-prosa`:
a celula `Evidencia` do `REGISTRY` nao nomeia programa, e o claim e computacional. A §7 dela mede que o
ramo 2 do criterio de morte de `T-129` (B >= 35) depende de como esses 15 se contam: B = 28 sem eles,
43 com todos. A tabela por claim (§5) e `por-claim.csv` dizem o que sustentou cada `C-prosa`.

Lendo `OP-723` (congelada, aberta, `papel_alvo: diretor`), parece que `RC-T-175-r3` portou
`np_cm_transition.cpp` e reproduziu a saida de 15/mai que sustenta `C-010`. Isso e **medicao de outra
tarefa sobre um caso seu**, e nao dispensa o que o criterio de morte exige: citar a linha do fonte que
imprime a grandeza da celula. O fonte de `np_cm_transition.cpp` esta no indice (secao `Linhas por blob`).

Portao de precedencia (papel secao 0.2): **nao se aplica** — a tarefa nao afirma novidade. A montagem
procurou se alguem ja localizou programa para estes 15 **nesta camada**: a secao `Pistas nesta camada` do
indice lista toda linha de `research/` que tem o ID do claim e um nome de arquivo de codigo. Isto e "estas
linhas, para esta regra", nao "ninguem localizou".

### 1. A populacao — 15 claims, fixada pelo objetivo

`C-002, C-003, C-010, C-014, C-016, C-018, C-021, C-045, C-050, C-051, C-063, C-066, C-076, C-107, C-110`.
Os 15 dossies estao congelados integralmente. Os 15 estao em fase `preparada`; quem e autoritativo
sobre o enunciado e a celula e o `REGISTRY` (congelado). Leia a celula ancorando na coluna de status
(`RES-T-141` secao 4.1 mediu celula com `|` nu que desloca colunas; esta montagem nao conferiu se algum
dos 15 tem isso).

### 2. O instrumento — `fontes/indice-candidatos.txt`

O inventario do pai e a arvore sob `legacy/` no commit `4dcad5c430476578a5aa6779f8776a7ff8592e62`
(`RES-T-141` usa este commit como `329f324e^`). Os arquivos de codigo dali somam varios MB, acima do teto
do bundle. A montagem gerou um indice mecanico, congelado. Leia as secoes `Proveniencia`, `Universo`,
`Controles positivos` e `Termos por claim` antes de usar o resto. O que ele traz:

- **pistas em documento do mesmo commit**: toda linha de `.md/.txt/.tex/.log` sob `legacy/` com o ID do claim;
- **pistas nesta camada**: linhas de `research/` com o ID e um nome de arquivo de codigo;
- **candidatos por claim**: blobs de codigo que acertam os termos declarados no gerador, em duas faixas;
- **linhas por blob**: para faixa 1, toda linha com hit e toda linha de saida (print/log/write), verbatim,
  com numero de linha; para faixa 2, so as linhas com hit, ate 5.

**O que o indice NAO faz, e e o limite mais importante desta tarefa:**

- ele nao decide nada. Os termos foram escolhidos pela montagem a partir do enunciado e da celula; a faixa
  e regra de orcamento, nao de relevancia;
- ele nao mostra o fonte inteiro. Linha de saida que imprime uma variavel calculada em outro lugar, ou
  que chama funcao auxiliar, pode nao bastar. Caso que as linhas nao decidem e **"indecidivel pelo
  bundle"**. Conte esses a parte. Nunca os conte como `nao localizado`;
- blob de faixa 2 nao tem linhas de saida no bundle. Se o seu juizo depender de uma delas, o caso e
  indecidivel pelo bundle, e diga qual blob;
- ele nao afirma ausencia. Claim sem candidato que imprima a grandeza quer dizer "zero para estes termos,
  estas extensoes e esta arvore". Programa que nao usa nenhum dos termos e invisivel ao indice. **Tente
  refutar cada `nao localizado` fora do instrumento**: releia as pistas em documento e nesta camada do
  claim, e veja se alguma nomeia um programa que o indice nao listou como candidato. Se nomear, o caso e
  indecidivel pelo bundle, nao `nao localizado`.

### 3. As ambiguidades — resolva cada uma por escrito, no pre-registro, antes do primeiro veredito

Nao ha resposta minha a copiar.

**3.1 "A grandeza que a celula afirma".** Algumas celulas nao trazem grandeza impressa por programa:
`C-050` ("Artigo 799 linhas"), `C-066` ("789 linhas CUDA, 5 bugs criticos"), `C-063` ("15 scripts
Python, 3+ curvas por barreira"), `C-045` ("Compilacao de testes"), `C-021` (tese com "4 pilares").
Decida, por claim, qual e a grandeza — da celula, do enunciado, ou das duas — e o que fazer quando a
celula nao tem grandeza que um programa imprima. Se precisar de categoria alem de `localizado` e `nao
localizado`, publique-a. Nunca a absorva calada numa das duas.

**3.2 "Localizado".** O criterio de morte proibe atribuir programa por proximidade de nome ou de pasta.
Declare o que basta: a linha de saida imprime a grandeza (rotulo, formato, numero)? E se imprime uma
grandeza parecida, em escala ou dominio diferente do afirmado? E se o programa imprime a grandeza mas ha
dois ou mais candidatos que a imprimem?

**3.3 Copias.** Um blob pode estar em varios caminhos (`copias:` na secao do blob). Mesmo blob e o mesmo
programa. Blobs diferentes com nome parecido nao sao — decida como conta.

**3.4 O criterio de morte, lido ao pe da letra.** "Somados os localizados aos 28 `B` de RES-T-129, o total
cruzar 35". O ramo 2 de `T-129` dispara em B >= 35 (`RES-T-129` secao 1.5). Diga qual leitura de
"cruzar" usa, a contagem que decide, e — se o total chegar ao limiar — diga explicitamente que o ramo 2
de `T-129` passa a disparar sob essa leitura.

### 4. Controle positivo

Antes dos 15, aplique a sua regra a um caso cujo programa ja e conhecido: `C-011`, que `RES-T-129`
classificou `B` pela celula (`np_cm_transition.cpp`). O enunciado de `C-011` esta no `REGISTRY`; o fonte
aparece no indice como candidato de `C-010` (mesmo blob). Se a sua regra nao localizar para `C-011` a
linha que imprime `K_crit`, a regra esta errada ou o instrumento nao basta — conserte a regra ou declare o
limite antes de contar. `C-011` **nao** entra nos 15.

### 5. Fontes que pedem cuidado

- `OP-723` e aberta e ninguem a julgou como medicao desta tarefa. Use como pista;
- `RES-T-129` §8 e §10 declaram os limites da classificacao `C-prosa`: "zero linhas de execucao" vale
  para os termos e raizes daquela tarefa. Se voce achar programa nomeado em documento para um `C-prosa`,
  isso nao contradiz `RES-T-129` (a celula continua sem nomear), mas diga;
- `RES-T-141` nao esta integral no bundle. As linhas dela que citam um dos 15 com nome de codigo estao
  em `Pistas nesta camada`.

### 6. O que entregar

`outbox/resultado.md`, com:

1. o pre-registro (papel secao 2), com as resolucoes da secao 3, escrito antes do primeiro veredito;
2. o controle da secao 4;
3. a tabela por claim, 15 linhas: claim, veredito, caminho(s) e blob, e a linha do fonte (`blob:Lnn`
   verbatim do indice) que imprime a grandeza — ou por que nao ha, ou por que e indecidivel;
4. a contagem `localizado` / `nao localizado` (e qualquer outra categoria), com o denominador 15;
5. o criterio de morte, literal, com a soma aos 28 `B`;
6. limitacoes, e a pergunta de transferencia (papel secao 8).

Opcionais: `outbox/tabelas/por-claim.csv`, `outbox/propostas.md`.

Esta tarefa localiza por leitura. Os controles da secao 4 do papel (shuffle, jitter, binning, seeds)
nao se aplicam, e voce diz isso. Declare o rigor alcancado.

### 7. Nunca

Promover, retratar ou reclassificar claim no `REGISTRY`. Editar dossie. Rodar artefato legado. Escrever
fora de `outbox/`. Consultar fonte fora do bundle depois de aceito. Tratar a secao 0 ou a secao 5 desta
instrucao como conclusao.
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
