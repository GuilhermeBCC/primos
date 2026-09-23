---
id: montagem:T-184:da7c41f0-8660-4321-a8f2-c953eb30057a
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-23
atualizado_em: 2026-09-23
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-184
papel: agente-cientifico
tarefa_sha256: eb59d7fe145dd491b5eae749ddb7157376df02f1f1272546ab7e92ad9a6dc630
tarefa_contrato_sha256: 174d63917b8b14ab17852dedc88f566495c4b71202196812f6378e37e895d405
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-184

## Instrucoes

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

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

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
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.tarefas.t-184.indice-candidatos | research/tarefas/T-184/fontes/indice-candidatos.txt | fe6e5539c18165879be997f49d653facbcca8a5e9fffb288514f328522391c85 | O INSTRUMENTO (Instrucoes secao 2): derivado da montagem, candidatos em 4dcad5c4 por claim, com linhas de hit e de saida |  |
| RES-T-129 | research/tarefas/T-129/outbox/resultado.md | c48778814aa0ce24eb0acdc77fe69ce9f61fb36648d59a8048d4c3bec2ee9a4e | ORIGEM: a classificacao C-prosa dos 15 (secoes 1.3, 5, 7, 8, 10). T-129 `concluida`: imutavel |  |
| PROP-T-129 | research/tarefas/T-129/outbox/propostas.md | 10d69d37e243c4a7423b45e8c99923d023bab4ebe857dbbbf888bac655a85a22 | ORIGEM: texto integral da proposta que virou T-184. T-129 `concluida` |  |
| T-129.outbox.por-claim | research/tarefas/T-129/outbox/tabelas/por-claim.csv | db38be179721450a4a65d19bbb7eaa5ffa5e368587a69f6b1431ab2c2febdf39 | ORIGEM: a razao de cada categoria, sem encurtamento. T-129 `concluida` |  |
| OP-723 | research/oportunidades/OP-723-c-010-e-c-011-citam-a-saida-de-15-mai-de-np-cm-transition-cp.md | 76495ef4747b962678b5bec5990257ab3c9590adc88c76b4565a09712da75cb8 | CUIDADO (Instrucoes secao 5): medicao de RC-T-175-r3 sobre a saida que sustenta C-010; aberta |  |
| EVD-A-BRAIN-C-002 | research/evidencias/brain/C-002/evidencia.md | 70195b73c42082efb5e445c985798383aebf76d45feae6111ebd51e14087004e | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-003 | research/evidencias/brain/C-003/evidencia.md | a1c0d8041b4ba14a145886cebf952b4391c728af40fe6243aea21bbe8d53c840 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-010 | research/evidencias/brain/C-010/evidencia.md | 1225ffc3c38d6d6eadcb75bb0c3ba6cc341b370665272c8f69b535d5e250b9be | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-014 | research/evidencias/brain/C-014/evidencia.md | 47a48e835652b172da0ccdafc3912c7ebcad80b197e1c5e26ad9b8d74fc108b2 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-016 | research/evidencias/brain/C-016/evidencia.md | 5fd44b79d76feed09823c4d61992c3bbdc44c0e58e1ca847d293825df6b63e38 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-018 | research/evidencias/brain/C-018/evidencia.md | fefdecf53f03cadfe4d09d9b7172e941c8181a30fa8172d38b46bafd2e77c511 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-021 | research/evidencias/brain/C-021/evidencia.md | f346a352a02baa7c4cc4f987d5bb6c6568678041a9de158433c9b4ed9c01d7b3 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-045 | research/evidencias/brain/C-045/evidencia.md | 69a77c6ab4fc5afe022283838df758d24a2cc03efc0d45444a6d699c26bc8d5e | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-050 | research/evidencias/brain/C-050/evidencia.md | 6f0751a8cd975ffb99ebcb41d1029db3a43821a6e1f5d6ac209a6fa7941eb136 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-051 | research/evidencias/brain/C-051/evidencia.md | 526df8b604fbedea02a594eb9d4f75eeeeab9ffa624b048b4982ed4f1466c915 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-063 | research/evidencias/brain/C-063/evidencia.md | e03a9c283d53c61a1eb2f054f6ff9440658b72d5575199ecc03d65360621a5e5 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-066 | research/evidencias/brain/C-066/evidencia.md | a108d85e71bc1c1e36535fc591c0765b62ea12cf70501e58f811fa98a7b7e25d | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-076 | research/evidencias/brain/C-076/evidencia.md | 5f869fc0ec097458bbd73576d0be4785c9000087594cde8ef7cef012f7585c5a | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-107 | research/evidencias/brain/C-107/evidencia.md | 9d72e5195b6bb9ce31e2ff8492254d9cf7d8bf1130d061cd52a6a812ae7bcabb | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-110 | research/evidencias/brain/C-110/evidencia.md | e2f81661d1c7089f25e703b07625cc6476fa13f2a000c5e965d225cdab920c10 | O OBJETO: dossie da populacao |  |

## Exclusoes

| caminho | motivo |
|---|---|
| C-002, C-003, C-010, C-014, C-016, C-018, C-021, C-045, C-050, C-051, C-063, C-066, C-076, C-107, C-110 (como entidade) | o planejador as registra como entidade legada fora de `propriedade.md` sob o nome `EVD-A-BRAIN-C-NNN`; o enunciado e a celula autoritativos entram pelo `REGISTRY` (nucleo), e o dossie preparado de cada uma entra por linha propria em `Arquivos` |
| research/governanca/PAPEIS.md | norma dos papeis do fluxo (Wikilink de `MANIFESTO.md`). O executor age so como `agente-cientifico`, cujo papel esta integral e e autossuficiente. Nao muda nenhuma conclusao |
| research/ferramentas/busca-literal.js | ferramenta do papel para busca literal no repositorio (37 kB). Na etapa 1 o executor nao busca no repositorio; a busca desta tarefa ja esta congelada no indice. Nao muda nenhuma conclusao |
| research/ferramentas/extrair-declaracao-js.js | ferramenta do papel para comparar codigo copiado verbatim. Esta tarefa nao compara codigo. Nao muda nenhuma conclusao |
| research/governanca/papeis/aposentados/montador-contexto.md | papel aposentado (Wikilink do papel). A etapa 0 esta integral no papel `agente-cientifico`. Nao muda nenhuma conclusao |
| research/migracao/propriedade.md | ~193 kB. Os 15 claims estao em fase `preparada` (cada dossie diz isso; `propriedade.md` linha de `C-002` conferida pela montagem com `grep -n "C-002"`). Lido pela ferramenta de montagem para resolver propriedade. **O que se perde:** conferir a fase linha a linha |
| research/governanca/papeis/planejador.md, curador.md, diretor.md, revisor-critico.md, revisor-integrador.md, zelador.md | papeis que nao executam esta tarefa (Wikilinks de `PAPEIS.md`). A pergunta 10 do `revisor-critico` le estas Exclusoes; o executor nao age nesse papel. Nao muda nenhuma conclusao |
| research/governanca/protocolos/melhoria-continua.md, pulso-da-pesquisa.md, oportunidades.md, historico-de-arquivo.md; research/schemas/oportunidade.schema.md | norma de fluxo. O que o executor precisa para propor esta no papel secao 9.5. Nao muda nenhuma conclusao |
| research/governanca/PROTOCOLO-DE-CONVIVENCIA.md, research/migracao/equivalencias.md | norma de convivencia com o legado (Wikilinks de `MAPEAMENTO-LEGADO.md`). Nao muda nenhuma conclusao |
| research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md | Wikilink de cada um dos 15 dossies: instantaneo verbatim do `REGISTRY` de onde o dossie foi preparado. O `REGISTRY` vivo esta no bundle. **O que se perde:** conferir se a celula mudou entre o instantaneo e o `REGISTRY` vivo (os dossies trazem `legado_evidencia_sha256` para quem quiser) |
| os arquivos de codigo sob `legacy/` em `4dcad5c4` (contagem e bytes na secao `Universo` do indice) | varios MB, acima do teto. Entram so pelas linhas com hit e de saida (faixa 1) ou com hit (faixa 2, ate 5), verbatim, com numero de linha e blob. **O que se perde:** o fonte inteiro — caso que as linhas nao decidem e "indecidivel pelo bundle" (Instrucoes secao 2) |
| os documentos `.md/.txt/.tex/.log` sob `legacy/` em `4dcad5c4` | entram so pelas linhas que citam o ID de um dos 15 (secao `Pistas em documento` do indice). **O que se perde:** documento que descreve o programa sem citar o ID |
| research/tarefas/T-184/fontes/gerar-indice-candidatos.js | o gerador do indice. Caminho e `sha256` estao na `Proveniencia` do indice, e os termos efetivos na secao `Termos por claim`. O executor nao regenera; o revisor pode |
| research/tarefas/T-141/ (resultado, `.tsv`, `fontes/arvore-329f324e-pai.txt`, geradores) | inventario do pai e estado por artefato. O inventario e regenerado pelo indice direto do git (`git ls-tree` de `4dcad5c4`); os 15 sao `C-prosa` justamente porque a celula nao nomeia artefato, e o `.tsv` e por artefato citado. As linhas de `RES-T-141` com um dos 15 e nome de codigo estao em `Pistas nesta camada`. **O que se perde:** reconferir o universo contra `arvore-329f324e-pai.txt` |
| research/tarefas/T-129/fontes/indice-linhas.txt, research/tarefas/T-129/bundle/ | instrumento e bundle de T-129 (424 kB e ~900 kB). A classificacao que eles sustentaram esta em `RES-T-129` e `por-claim.csv`. **O que se perde:** as linhas de `research/` que citam um dos 15 sem nome de codigo (o indice deste bundle so pega linha com ID **e** nome de codigo) |
| research/tarefas/T-175/, research/revisoes/RC-T-175-*, research/revisoes/RC-T-032-* | onde a medicao citada por `OP-723` foi feita. `OP-723` esta integral; as linhas dessas fontes com `C-010` e nome de codigo estao em `Pistas nesta camada`. **O que se perde:** a porta fiel de `np_cm_transition.cpp` e a saida dela |
| research/oportunidades/OP-718-36-dossies-preparados-estao-em-confirmado-no-escopo-com-rigo.md | cita `C-010, C-011` na mesma linha que OP-723, sobre o estado epistemico de 36 dossies, nao sobre programa. Nao muda nenhuma conclusao |
| research/oportunidades/ (as 12 da ordem de despertar: OP-522, OP-578, OP-593, OP-597, OP-605, OP-606, OP-608, OP-609, OP-610, OP-611, OP-616, OP-622; e as 68 omitidas) | chegaram por `papel_alvo: agente-cientifico`, nenhuma pelo titulo de T-184. Lidas pelo titulo na ordem: tratam de outras tarefas e ferramentas. `OP-605`/`OP-606` (busca literal com `-i -F`, reconferencia por segundo matcher) nao se aplicam ao indice, que usa `RegExp` do node sem `grep`. Nao muda nenhuma conclusao |
| research/tarefas/*/bundle/, research/linhagens/src/, research/projecoes/, */eventos/, research/rodadas/ | fora da varredura de `Pistas nesta camada`: copias congeladas, instantaneos verbatim do `REGISTRY`, saida gerada e ledger. **O que se perde:** pista que so exista numa copia congelada |
| artigos/, fontes-legadas/ (exceto `brain/REGISTRY.md` e `brain/.research/`) | fora do inventario pedido (`legacy/` em `4dcad5c4`). `fontes-legadas/` e copia das origens declaradas, que sao documentos, nao o codigo. **O que se perde:** programa que so exista em `artigos/` |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
