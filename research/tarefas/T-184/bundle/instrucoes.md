---
id: bundle:bd8dedae-e81c-4e5e-8e80-812123797ce2:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:bd8dedae-e81c-4e5e-8e80-812123797ce2
---

# Instrucoes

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

## Equivalencias de caminhos legados

- `legacy/brain/.research/RETRACTIONS.md` -> `fontes-legadas/brain/.research/RETRACTIONS.md` (sha256 `662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d`)
- `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp` -> `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp` (sha256 `f2c17abe7cdf0489186c98458b391ccde1f970adceb74e0b0ea7d6e8d376f210`)
- `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` -> `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` (sha256 `4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e`)
- `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp` -> `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp` (sha256 `56570a3d12a93bceb86aed18fa55b28c4e571b5872bdc17ca21465e583706d9f`)
- `legacy/brain/codigo/pesquisas/primos_curva_eliptica/hecke_ap.js` -> `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/hecke_ap.js` (sha256 `6ece5c5fdbe0206291c89f579e444fc106255be4f90aeca5b030a6d33bebc48f`)
- `legacy/brain/pesquisas/complexidade_np_bacias_crt/C-021_isomorfismo_crivo_clique.md` -> `fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/C-021_isomorfismo_crivo_clique.md` (sha256 `db298e8951ea1927490a696db362ae51ba6a8d3b576e8135952c1ad69f58d7cf`)
- `legacy/brain/pesquisas/ponte_mat_cs/17_fatos.md` -> `fontes-legadas/brain/pesquisas/ponte_mat_cs/17_fatos.md` (sha256 `3cc43c39321e417d3d94fb01d348676ec84fcc81dfd5b57b8be636c481eca3c1`)
- `legacy/brain/pesquisas/primos_curva_eliptica/CONSOLIDADO_FASE7_SCHOOF.md` -> `fontes-legadas/brain/pesquisas/primos_curva_eliptica/CONSOLIDADO_FASE7_SCHOOF.md` (sha256 `55ca0a202e68e01a4f39b4919e58fced50ce7677a7782caa13df881745060767`)
- `legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md` -> `fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md` (sha256 `39a031f72f649c7a8d992218ab21f67f3b10d08b077c78e4b2bb58a78f553390`)
- `legacy/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md` -> `fontes-legadas/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md` (sha256 `c13bf897bd0dacb0c77fc7b7ba13489cc64cdb9bbb50554a39263ce46ed2f5ca`)
- `legacy/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/prova_quarto_momento_2026-05-14.md` -> `fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/prova_quarto_momento_2026-05-14.md` (sha256 `1810d46bed122b53fb5d481234eba3989aa1d8800eeb51f2410a1d2dd181ca15`)
- `legacy/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/PROPOSTA.md` -> `fontes-legadas/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/PROPOSTA.md` (sha256 `2931559a0023d787d58e9b9e130eda5d656472912fcf87c3989a715cc5d40b5d`)
- `legacy/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/PROPOSTA.md` -> `fontes-legadas/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/PROPOSTA.md` (sha256 `1e21583d08e64079bb4651f025525d873039e70bf115a0e9c793ef4c7e979e20`)
- `legacy/brain/propostas/P-017_retratacao_preprint_coordenadas_primoriais/PROPOSTA.md` -> `fontes-legadas/brain/propostas/P-017_retratacao_preprint_coordenadas_primoriais/PROPOSTA.md` (sha256 `5a55516495610475b64d01d4ad5257d167111c508feec13ad9ce8fb6c6b647f0`)
- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)
- `legacy/brain/ROADMAP.md` -> `fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)
- `legacy/labs/crivo_tensorial_bridge/crivo_tensorial_bridge_log_beta.md` -> `fontes-legadas/labs/crivo_tensorial_bridge/crivo_tensorial_bridge_log_beta.md` (sha256 `38b9cfd0ad0060cc9c3d97c42b333e31a94c166580501b9c0f90ae64b1404f36`)
- `legacy/labs/crivo_tensorial_bridge/pesquisa/propostas/CTB-P-001-v-hat-tende-a-O1-nao-a-ln-q.md` -> `fontes-legadas/labs/crivo_tensorial_bridge/pesquisa/propostas/CTB-P-001-v-hat-tende-a-O1-nao-a-ln-q.md` (sha256 `14b803aaf28255e85147f8cddd84fe835c743b463929f69a5f9e8b64149f7364`)
- `legacy/labs/crivo_tensorial_bridge/VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md` -> `fontes-legadas/labs/crivo_tensorial_bridge/VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md` (sha256 `2bab6b2fd57fb3729768cb67ba09e16f2b408035d72bfe76451ff552a8e91e31`)
- `legacy/labs/curvas_elipticas_schoof/pesquisa/lab/notas/N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md` -> `fontes-legadas/labs/curvas_elipticas_schoof/pesquisa/lab/notas/N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md` (sha256 `6abde4423378382198996ba0d1b558da9928f695917af56b78fe04bb5faaf00d`)
- `legacy/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md` -> `fontes-legadas/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md` (sha256 `62a1e2b203458f32eda4da9353ba8fad22d19d2571914f088ab53e36cef34549`)
- `legacy/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-003-e6-varredura-y-pipeline-original.md` -> `fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-003-e6-varredura-y-pipeline-original.md` (sha256 `17dca15ae7625a37074674028e09949ce4abc6de377070f265e38b4310a59172`)
- `legacy/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-004-e7-primos-versus-p2.md` -> `fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-004-e7-primos-versus-p2.md` (sha256 `12b333c6bc6da6e8c3d18627074364d75bd7a5f6e6811ac214ffcd9dd167bb1e`)
- `legacy/labs/langlands_geometric_bridge/impacto_gaitsgory_completo.md` -> `fontes-legadas/labs/langlands_geometric_bridge/impacto_gaitsgory_completo.md` (sha256 `4d79d2dc33088cdde3dd0c38b211d6df9e44c7a506cd614d309fbad251d4aae5`)
- `obsidian/brain/pesquisas/complexidade_np_bacias_crt/C-021_isomorfismo_crivo_clique.md` -> `fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/C-021_isomorfismo_crivo_clique.md` (sha256 `db298e8951ea1927490a696db362ae51ba6a8d3b576e8135952c1ad69f58d7cf`)
- `obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md` -> `fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md` (sha256 `39a031f72f649c7a8d992218ab21f67f3b10d08b077c78e4b2bb58a78f553390`)
- `obsidian/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
