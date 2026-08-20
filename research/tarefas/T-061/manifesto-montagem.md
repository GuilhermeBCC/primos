---
id: montagem:T-061:f66b1f03-06a3-4609-8a3d-983f250e15f1
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-20
atualizado_em: 2026-08-20
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-061
papel: agente-cientifico
tarefa_sha256: b0fa1fbd58b873d3080b323dd356466479807ed35070818d2a30aedb622c094e
outbox: [resultado.md]
outbox_opcional: [propostas.md, codigo/medicao.js, tabelas/saida_medicao.txt]
---

# Plano automático de contexto — T-061

## Instrucoes

Proposta pelo executor de T-056, confirmada por agente-1. Motivo declarado: `T-056` §6.1 mediu que o bundle traz dois dos quatro arquivos que `resultados_m2_ec_2026-05-16.md:64-68` nomeia, e que um dos ausentes e JS; a identificacao do produtor do `10^8` ficou "alta, nao fechada" por causa disso, e essa e a unica lacuna que impede fechar `T-056` com certeza total em vez de alta. CRITERIO DE MORTE: congelar `hecke_ap.js` e `m2_ec_detrended.cpp` num bundle e ler o tipo da multiplicacao; morre se `hecke_ap.js` nao multiplicar dois residuos `< p` (a formula `4p = L^2 + 27M^2` pode ser resolvida so por soma, comparacao e raiz verificada por igualdade inteira), ou se ele so rodar abaixo de `9,49e7`, ou se nenhum numero da tabela de `C-012` depender dele; morre tambem se os dois arquivos nao existirem mais no repositorio. NAO promover claim e nao escrever em obsidian/.

### Montagem — o que foi congelado, e por que os quatro

Medido com `find . -name` e `sha256sum`: os QUATRO arquivos tecnicos que o documento base
nomeia nas linhas 64-68 estao neste bundle, sob
`arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/`:

- `hecke_ap.js` — 8.626 B — **ALVO 1** do criterio de morte;
- `codigo/m2_ec_detrended.cpp` — 12.713 B — **ALVO 2**;
- `codigo/m2_ec_fast.cpp` — 13.159 B — ja medido em T-056;
- `codigo/m2_ec_psiE.cpp` — 13.023 B — ja medido em T-056.

Os dois ultimos nao sao pedidos pelo criterio de morte. Entram porque, sem eles, comparar o
tipo aritmetico dos quatro produtores exigiria dois bundles, e foi essa fratura que OP-151
registrou. **Atencao ao caminho:** `hecke_ap.js` NAO esta em `codigo/`; esta um nivel acima,
ao lado de `codigo/`. Ler o diretorio errado e confundir ausencia com inexistencia.

Entram tambem `codigo/formula_4p.js` (3.814 B) e `codigo/gerador_ap.js` (3.346 B), como
contraste: o proprio parentese do criterio de morte diz que `4p = L^2 + 27M^2` pode ser
resolvida so por soma, comparacao e raiz verificada por igualdade inteira. Se e assim, a
pergunta "quem multiplica dois residuos < p" tem de ser respondida contra os vizinhos do
mesmo diretorio, e nao so contra o arquivo nomeado.

### Portao de precedencia — C-012 esta RETRATADO

Medido com `grep -nEi "C[^A-Za-z0-9]{0,3}0*12([^0-9]|$)"` (regex de distancia, e nao lista de
grafias — OP-074, OP-093 e OP-253 mediram que lista de grafias produz negativo falso) sobre as
duas fontes-nucleo deste bundle:

- `RETRACTIONS.md` linha 14 — R-09, 17/mai/2026, retrata a soma, alvos `C-012, m2_generic_run.cpp`;
- `REGISTRY.md` linha 22 — "Claims retratados: C-012, C-013 (R-09, R-10)";
- `REGISTRY.md` linha 100 — a linha de C-012 sai riscada, marcada `❌ R-09`.

O papel `montador-contexto` §2 manda nao montar tarefa que **afirme novidade** sobre tema que
toca claim retratado. **A montagem seguiu, e a razao esta aqui para ser contestada:** T-061 nao
afirma novidade nenhuma. Ela le o tipo aritmetico de dois arquivos-fonte para fechar uma
identificacao que T-056 deixou "alta, nao fechada". Nenhuma leitura de `hecke_ap.js` ou de
`m2_ec_detrended.cpp` promove, restaura ou enfraquece R-09.

O que isso obriga voce a fazer: **o `resultado.md` fala de arquivos, nunca do merito de C-012.**
Se a medicao sugerir qualquer coisa sobre R-09 estar certo ou errado, isso e achado para
`oportunidades.js` — nunca conclusao na entrega.

### Proveniencia — o limite conhecido deste congelamento

Medido com `git log --oneline --follow`: o historico de `hecke_ap.js` tem dois commits —
`9110195` ("Commit inicial: baseline versionado do projeto primos", 2026-07-14) e `425706c`
(o autocommit de 2026-08-18 que renomeou `obsidian/` para `legacy/`, rename puro). Medido com
`ls -la`: os `.cpp` e `.js` daquele diretorio tem mtime 2026-08-12; os binarios `.exe` do
mesmo diretorio tem mtime 2026-05-16 e 2026-05-17.

Logo: **os bytes congelados aqui sao os de hoje, e o repositorio nao prova que sao os bytes que
rodaram em 16/mai/2026**, data do documento base de C-012. O baseline versionado e dois meses
POSTERIOR as corridas. E o que OP-153 mede, e alcanca este bundle em cheio.

Consequencia direta sobre o criterio de morte: a clausula "ou se ele so rodar abaixo de
`9,49e7`" so pode ser lida sobre a versao congelada aqui. Escreva
"na versao congelada neste bundle, sha256 `6ece5c5f...`" — e nao "na versao que produziu a
tabela". As duas frases nao sao a mesma, e so a primeira tem lastro.

### Copias duplicadas no legado, e qual prevaleceu

`find` acha DUAS copias de cada alvo: uma em `legacy/brain/...` e outra em
`legacy/labs/curvas_elipticas_schoof/codigo/...`. `diff` das duas e vazio e o `sha256sum`
coincide, nos dois arquivos — nao ha divergencia de conteudo a arbitrar.

O documento base, porem, **diverge** entre as duas copias: a de `brain/` tem H1
"C-012: M2 para L(E,s)" e a linha "Documento base para o claim C-012", e nomeia os quatro
arquivos por wikilink; a de `labs/` perde o H1 e os nomeia por caminho relativo. Foi congelada
a de `brain/`, que e a registrada em `propriedade.md` como `PSQ-RESULTADOS-M2-EC-2026-05-16`,
fase `validada`, com `hash_legado` conferido contra o arquivo vivo. As de `labs/` estao na
tabela de Exclusoes, com motivo.

### O que ja mediu estas fontes — leia antes de medir

`research/tarefas/T-056/outbox/resultado.md` esta congelado em `arquivos/`: e a entrega que
mediu `m2_ec_fast.cpp`, `m2_ec_psiE.cpp` e `m2_generic_run.cpp` e declarou a lacuna que T-061
fecha. `.../propostas.md` tambem esta, e e a proposta confirmada que gerou esta tarefa.

Os dois entram DENTRO do bundle, e nao como referencia no manifesto, porque OP-196 mediu que a
tabela de cruzamento vive fora do bundle e so alcanca o montador — o executor de T-032 concluiu
que um artefato nao existia enquanto a entrega que o localizava estava no repositorio ha dois
dias (OP-027). Remedir o que T-056 ja mediu e exatamente esse defeito.

### Modelo nulo (papel `montador-contexto` §4)

Esta tarefa nao propoe estatistica candidata: ela le tipo aritmetico e constantes de escala em
codigo-fonte. Por isso o bundle nao exige modelo nulo. Se voce produzir qualquer numero novo —
uma contagem, uma razao, um ajuste —, a exigencia de §4 volta a valer, e a tarefa deve parar e
registrar oportunidade em vez de entregar o numero sem nulo.

### Saidas — a allowlist deste bundle e maior que o padrao

Obrigatoria: `resultado.md`. Opcionais, e **ja autorizadas**: `propostas.md`,
`codigo/medicao.js` e `tabelas/saida_medicao.txt`. A lista esta em
`bundle/outbox/MANIFESTO.md`, marcada com "(opcional)".

Isto e dito explicitamente porque OP-251 mediu o contrario acontecendo: o montador PODE ampliar
a allowlist pelo front matter do manifesto, e as instrucoes de T-076 disseram ao executor que
nao podia. Voce pode. Se a medicao pedir um script, escreva-o em `codigo/medicao.js` e a saida
em `tabelas/saida_medicao.txt` — e melhor que prosa afirmando o que um script teria dito.

**Escreva em `research/tarefas/T-061/outbox/`, e nao em `bundle/outbox/`.** A allowlist mora em
`bundle/outbox/MANIFESTO.md`, mas a entrega e resolvida em `outbox/`, irma de `bundle/`; OP-179
mediu que escrever no caminho errado e indistinguivel de outbox vazia.

### Regra geral

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 66a2fc0d49eca0ff1044cb763f7f240fbc4e929ec5138ff223935dcad9562864 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 7d48ba5dcc613a7e44342ae89e4d8f56b92d2254e5de90b935cf7866b6f3d4ff | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | efe2bff40086d9312a1d738f4ad499511d849bc53113ee449210d07e53a26aea | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | bda68d6995a32d8af2aef074bed80ca0511d4bb70dbaf75500b43624fa8f1f46 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 6107f18ff7e9f251bfda77aab1bdd6710c756fa4625070c65fc77d3ae940ab92 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 4e115eae6c177ec711ae809634e3706345c22d245834b12510ea4b912a909e1a | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| PSQ-RESULTADOS-M2-EC-2026-05-16 | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | 26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae | documento base de C-012; as linhas 64-68 nomeiam os quatro arquivos tecnicos |
| LEG-PCE-HECKE-AP-JS | legacy/brain/codigo/pesquisas/primos_curva_eliptica/hecke_ap.js | 6ece5c5fdbe0206291c89f579e444fc106255be4f90aeca5b030a6d33bebc48f | ALVO 1 do criterio de morte: ler se multiplica dois residuos < p e em que escala roda |
| LEG-PCE-M2-EC-DETRENDED-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp | f2c17abe7cdf0489186c98458b391ccde1f970adceb74e0b0ea7d6e8d376f210 | ALVO 2 do criterio de morte: o quarto arquivo tecnico, ausente do bundle de T-056 |
| LEG-PCE-M2-EC-FAST-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | ja medido em T-056; entra para que os quatro produtores caibam no MESMO bundle (OP-151) |
| LEG-PCE-M2-EC-PSIE-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | b8b6ea9a7fea1113e893452096dfabfbfa4953be4da0093b7c819e30b45383ab | ja medido em T-056; entra pelo mesmo motivo que m2_ec_fast.cpp |
| LEG-PCE-FORMULA-4P-JS | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/formula_4p.js | db7164bebba8b572a57f5d034517b71caa2b3d6e2f83e97570480403cf80cfaa | contraste: o parentese do criterio de morte diz que 4p = L^2 + 27M^2 pode ser resolvida sem multiplicacao |
| LEG-PCE-GERADOR-AP-JS | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/gerador_ap.js | 45cc46901460794cfa598f3959fa34978fdb46f8d709e65cb557bb55b7baae54 | contraste: segundo produtor possivel de a_p em JS no mesmo diretorio |
| F-02 | legacy/brain/fronteiras/F-02_curvas_elipticas.md | 9dc44baf573f0e3f93f9629ced987ba9234aee10eedcf5d12e99744df9d67ae7 | a fronteira que hospeda C-012 |
| T-056/outbox/resultado | research/tarefas/T-056/outbox/resultado.md | 795003be70857261a6759ee6518caab77a61f3ee587d0cc7a00aaf95142cd7af | a entrega que mediu os dois .cpp e declarou a lacuna que T-061 fecha (OP-027, OP-196) |
| PROP-T-056 | research/tarefas/T-056/outbox/propostas.md | 841563eebe4421489767bdb93176f892b170540e93a9b46fd17d0ca9bb610090 | a proposta confirmada que originou esta tarefa |

## Exclusoes

| caminho | motivo |
|---|---|
| legacy/labs/curvas_elipticas_schoof/codigo/hecke_ap.js | copia byte-identica (diff vazio, mesmo sha256 6ece5c5f) da fonte congelada em legacy/brain/; congelar as duas seria caminho duplo sem ganho |
| legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_detrended.cpp | copia byte-identica (diff vazio, mesmo sha256 f2c17abe) da fonte congelada em legacy/brain/ |
| legacy/labs/curvas_elipticas_schoof/resultados/resultados_m2_ec_2026-05-16.md | copia DIVERGENTE do documento base: perde o H1 que diz C-012 e troca os quatro wikilinks por caminhos relativos; prevalece a copia de brain/, que e a registrada em propriedade.md como PSQ-RESULTADOS-M2-EC-2026-05-16, fase validada, hash conferido |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/*.exe | binarios compilados (mtime 2026-05-16/17) nao sao UTF-8 e o congelador os recusa; sao a unica marca de tempo proxima das corridas de C-012, e essa ausencia esta dita nas Instrucoes |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
