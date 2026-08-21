---
id: montagem:T-088:b137b8bd-8250-4d29-b9f7-aa5f80644cb8
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-20
atualizado_em: 2026-08-20
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-088
papel: agente-cientifico
tarefa_sha256: 52d1dec6dda2ddd639a80c1333de4f5ace34b04fa103c9a00658ac9f334af093
outbox: [resultado.md]
outbox_opcional: [propostas.md, codigo/medicao.js, tabelas/saida_medicao.txt]
---

# Plano automático de contexto — T-088

## Instrucoes

Proposta pelo executor de T-085, confirmada por agente-3.

### O objetivo e o criterio de morte integrais, porque os de `tarefa.md` estao truncados

O `tarefa.md` que este bundle congela traz o objetivo cortado em *"e sob que teto de"* e o
campo `criterio_de_morte` cortado em *"o que torna a questao"*. Nao foi o executor de T-085
que escreveu curto: `propostas.md` de T-085 (`PROP-T-085`) tem as tres clausulas inteiras. O
corte esta entre a proposta e a criacao da tarefa. Nao editei `tarefa.md`: o `objetivo_sha256`
e o `instrucoes_sha256` dele estao no evento `000001` da cadeia, e reescrever registro datado
nao e rito deste repositorio. Reponho o texto aqui, que e a superficie que voce le.

O corte tem causa medida e achado ja aberto: `research/ferramentas/propor.js`, funcao
`ler`, casa cada campo da proposta com `/^-\s*([a-z_]+)\s*:\s*(.+)$/i` **linha a linha**,
e toda linha de continuacao cai em silencio. Medido agora sobre o bloco
`### tarefa: decidir se m2_ec_fast...` de `propostas.md` de T-085: `objetivo` 81 de 219
chars entregues (37%), `morte` 85 de 433 (20%), `porque` 84 de 491 (17%). E `OP-138`
(**aberta**, `papel_alvo: revisor-critico`), e T-088 e o terceiro caso medido, depois de
T-058 nela e de T-056 em `OP-142` — esta encerrada como duplicata de `OP-138`, nao como
consertada. **Nao abri oportunidade nova**: seria a quarta medicao do mesmo eixo, e abrir
duplicata e o custo que `OP-294` registrou contra si mesma.

**Objetivo integral.** Medir, nos dois fontes congelados, se ambos subtraem `mu*pi(X)` e sob
que teto de `p`, para decidir se `:40` e `:67` de `resultados_m2_ec_2026-05-16.md` descrevem
duas implementacoes reais do mesmo detrend ou se uma das duas linhas erra o nome do programa.

**Criterio de morte integral, tres clausulas** — pre-registrado na proposta, antes de
qualquer leitura dos fontes:

1. morre se **apenas um** dos dois fontes contiver subtracao de drift, o que torna a questao
   um erro de nome e nao uma duplicacao de papel;
2. morre tambem se os dois tetos `MAX_P` forem **iguais**, o que remove a hipotese de serem
   runs de escalas diferentes;
3. morre ainda se qualquer um dos dois fontes **nao compilar o suficiente** para que a rotina
   de detrend seja localizavel por leitura, caso em que a pergunta precisa de execucao e nao
   de leitura.

Se uma clausula disparar, ela e o resultado — nao e falha. Registre qual disparou e com que
medida.

### O que esta congelado, e por que estes arquivos

Os dois objetos da tarefa, na copia `brain/`:

- `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` — 13.159 B,
  `sha256 4a367ad3`;
- `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp` — 12.713 B,
  `sha256 f2c17abe`.

Ambos sao C++ completo com `main()` e so incluem cabecalho de biblioteca padrao
(`cstdio`, `cstdint`, `cmath`, `vector`, `algorithm`, `chrono`) — medido por
`grep -n '#include'` nos dois. Nenhum le arquivo de dados externo. Isto e o que a clausula 3
pergunta, e e por isso que a tarefa cabe em leitura: nada fora destes dois arquivos e preciso
para localizar a rotina de detrend.

**Existe uma segunda copia viva de cada um, byte a byte identica.**
`legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_fast.cpp` da o mesmo
`4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e` e
`legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_detrended.cpp` o mesmo
`f2c17abe7cdf0489186c98458b391ccde1f970adceb74e0b0ea7d6e8d376f210`, medido com `sha256sum`
sobre os quatro arquivos. Congelei a copia `brain/` porque o documento que a tarefa arbitra
(`resultados_m2_ec_2026-05-16.md`) e o de `brain/`. **A escolha nao muda resposta nenhuma**:
os bytes sao os mesmos. Registro para que voce nao gaste rodada decidindo qual copia vale.

O documento que a tarefa arbitra, e o vizinho que da a outra escala:

- `resultados_m2_ec_2026-05-16.md` — 3.038 B — as linhas `:40`, `:47` e `:67` sao o objeto;
- `resultados_m2_ec_2026-05-14.md` — o `"26s, 664K primos"` de `:54`.

### O que ja foi medido nestes mesmos arquivos — leia antes de remedir

Isto esta aqui por `OP-027`: em T-032 o executor concluiu que um artefato nao existia
enquanto a entrega que o localizava estava no repositorio ha dois dias. Seis documentos ja
mediram os fontes ou o documento desta tarefa, e os seis estao congelados em `arquivos/`:

- `research/tarefas/T-061/outbox/resultado.md` — **ja leu `m2_ec_detrended.cpp` linha a
  linha**, por script, para tipo aritmetico. A secao 3.2 registra `L98`,
  `const int MAX_P = 10000000;`, e o mapa de `mulmod` / `powmod` / `modinv` / `sqrt_mod` /
  `padd` / `find_point`. O `MAX_P` de `:98` que a proposta manda reconferir **ja foi medido
  ali por execucao**. Reconfira, como a proposta pede — mas reconferir e barato quando se
  sabe onde olhar, e divergir de T-061 e achado, nao ruido;
- `research/tarefas/T-085/outbox/resultado.md` — a secao 5.1 que nomeou esta tarefa. Traz as
  7 linhas de `/detrend/i` do documento base e a atribuicao dupla que voce vai arbitrar;
- `research/oportunidades/OP-288-...md` — mede que `compute_ap` de
  `m2_ec_detrended.cpp:79-89` devolve `0` em cinco caminhos de falha, num codominio onde
  `a_p=0` tambem e o valor certo do primo inerte. Importa aqui porque o que entra na soma
  detrendada vem desse retorno;
- `research/oportunidades/OP-309-...md` e `OP-151-...md` — os dois achados abertos que esta
  tarefa fecha ou nao fecha;
- `research/revisoes/RC-T-061-...md` e `RC-T-085-...md` — os pareceres criticos das duas
  medicoes acima. Voce herda o que eles ja barraram.

### Portao de precedencia — resultado, e a cerca que ele impoe

Varri `REGISTRY.md` (285 linhas), `RETRACTIONS.md` (22) e `STATE.md` (71) por **constante e
termo exato**, com duas leituras independentes: lista de 12 grafias (`m2_ec_fast`,
`m2_ec_detrended`, `detrend`, `drift`, `mu`, `μ`, `θ_EC`, `theta_EC`, `0.894`, mais as tres
grafias LaTeX `\mu`, `\pi`, `\theta`) **e** regex de distancia
(`(μ|mu|\mu)[^A-Za-z0-9]{0,6}(π|pi|\pi)` e `(π|pi|\pi)\s*\(\s*X\s*\)`). A segunda leitura
existe porque `OP-074`, `OP-093` e `OP-253` mediram tres vezes o negativo falso de lista de
grafias. Contagens: 6/1/2 linhas por grafia, 1/0/0 por distancia, e **zero linhas alcancadas
so pela distancia** — aqui as duas leituras concordam, e o negativo nao e artefato da lista.

O que a varredura achou, e que voce precisa saber:

- `REGISTRY.md:101` — `C-013 | θ_EC(Σa_p/√p, detrend linear) = 0.894 | ⚠️ | Drift residual é
  logarítmico`. O simbolo e `⚠️`, **nao** `✅`: o valor que os dois programas disputam nunca
  foi claim confirmado;
- `RETRACTIONS.md`, linha `R-09` (17/mai/2026) — retrata *"Σa_p/√p é soma correta para M₂
  EC"*, com motivo *"Variância trivial O(X/ln X), não sinal GRH"*, evidencia `C-012` e
  `m2_generic_run.cpp`. **Os dois fontes desta tarefa computam exatamente essa soma.**
  `REGISTRY.md:110` (`C-108`, ✅) e o muro R-09 registrado como resultado negativo citavel;
- `REGISTRY.md:249` e `STATE.md:57` — *"M₂ EC: detrend logaritmico + escala 10¹⁰"* consta
  **RETRATADO** (`F-02`). Esse e o detrend **logaritmico** (`m2_ec_logdetrend*.cpp`), que nao
  e nenhum dos dois arquivos desta tarefa. Nao confunda os dois detrends;
- `OP-294` (aberta) mede que `REGISTRY.md:21-22` afirma `C-013` retratado enquanto `:101` o
  marca so com aviso, e que nenhuma linha de `RETRACTIONS.md` cita `C-013`. O proprio
  registro discorda de si sobre o estado de `C-013`.

**A cerca, e ela e a leitura conservadora do papel — a que nao promove.** A sua pergunta e
documental: *que rotina cada fonte implementa*. Ela sobrevive a R-09, porque ler o que um
programa faz nao depende de o programa medir o que dizia medir. Mas qualquer **numero** que
esses programas produzam — `0.894` inclusive — esta sob R-09 e sob a divergencia de `OP-294`.
Logo:

- **nao** conclua nada sobre o valor de `θ_EC`, sobre GRH, nem sobre a soma ser o estimador
  certo. Isso ja foi retratado e nao e sua pergunta;
- **nao** promova claim, e `C-013` em particular: a barra e outra, e quem a atravessa e o
  `revisor-integrador`;
- se a sua leitura tocar o estado de `C-013`, registre oportunidade e aponte `OP-294`, que ja
  esta aberta sobre isso.

### Modelo nulo — por que este bundle nao exige um

O papel `montador-contexto` §4 exige modelo nulo quando a tarefa propoe **estatistica
candidata**. Esta nao propoe: o objeto e a presenca ou ausencia de uma rotina em dois fontes
e o valor de duas constantes literais. Nao ha R² a inflar nem replica de mesma densidade que
possa reproduzir o efeito. O analogo honesto do controle, aqui, e a clausula 2 do criterio de
morte — dois `MAX_P` iguais matariam a hipotese das duas escalas —, e ela ja esta
pre-registrada. Registro a decisao para que a ausencia nao se leia como esquecimento.

### Fronteira desta tarefa

Voce decide **uma** coisa: se os dois fontes implementam subtracao de drift e sob que teto de
`p`, e o que isso diz sobre `:40` e `:67`. Nao remeca o cruzamento escala x quantidade de
T-085, nao rearbitre a lista de `:64-68` (isso e `OP-151`), e nao execute os binarios — a
pergunta e por leitura, e a clausula 3 e justamente o que voce dispara se leitura nao bastar.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto,
registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| PSQ-RESULTADOS-M2-EC-2026-05-16 | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | 26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae | fonte cientifica autoritativa |
| PSQ-RESULTADOS-M2-EC-2026-05-14 | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md | 3bcd27e773f61a61513d76a78b0ad639e151c5a6ae16daa219c0739edc8fd9c8 | fonte cientifica autoritativa |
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
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| SRC-M2-EC-FAST-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | objeto da tarefa: fonte 1 dos dois cujo detrend deve ser lido |
| SRC-M2-EC-DETRENDED-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp | f2c17abe7cdf0489186c98458b391ccde1f970adceb74e0b0ea7d6e8d376f210 | objeto da tarefa: fonte 2 dos dois cujo detrend deve ser lido |
| T-061/outbox/resultado | research/tarefas/T-061/outbox/resultado.md | 24441a97ba618712620345ad26a4a7fdcad763ad8b3037c64afef4c1656f9282 | medicao anterior linha a linha de m2_ec_detrended.cpp (MAX_P em L98) |
| RES-T-085 | research/tarefas/T-085/outbox/resultado.md | 015153ab50b41266d459829b1cc20aa761ddf6b0a2c8026444a089743c9c31c1 | secao 5.1 que nomeou esta tarefa e as 7 linhas de /detrend/i |
| OP-288 | research/oportunidades/OP-288-compute-ap-de-m2-ec-detrended-cpp-79-89-devolve-0-em-5-camin.md | 6bdd598a87ee5cfb5762397f782b475ac2df8988a44f7a843779b1f934cef65e | achado aberto sobre compute_ap de m2_ec_detrended.cpp:79-89 |
| OP-309 | research/oportunidades/OP-309-resultados-m2-ec-2026-05-16-md-atribui-o-detrend-linear-a-do.md | 5edf7adb3254f04c47308324b7d1b592d23a3ef006f8694cc97e3352106d3972 | achado aberto: a atribuicao dupla do detrend linear |
| OP-151 | research/oportunidades/OP-151-bundle-congelou-o-documento-base-de-um-claim-sem-congelar-os.md | dcf8dec0308bb08572ccc6218e9fbfcd81e6c8df0a60a49662deeff49c080eb4 | achado aberto sobre a proveniencia da lista de :64-68 |
| RC-T-061 | research/revisoes/RC-T-061-o-nenhum-dos-tres-cpp-implementa-4p-l-2-27m-2-de-secao-0-e-s.md | 34867b50b3fd5deb5c73a5857169803a7cd87818d1ed2b66637eed192ac38c64 | parecer critico da leitura de fontes .cpp de T-061 |
| RC-T-085 | research/revisoes/RC-T-085-a-regua-escala-x-quantidade-nao-distingue-proveniencia-de-re.md | 1bac427e8091776656013bceaca96467a17fc1f5e0489b4d1d2bae19a9be871d | parecer critico da medicao de T-085 que originou esta tarefa |

## Exclusoes

| caminho | motivo |
|---|---|
| research/migracao/propriedade.md | excluido deliberadamente pelo montador: 188.923 B (43% do que o bundle carregaria) de ledger de migracao que esta tarefa nao consulta. Chegou por Wikilink de research/migracao/MAPEAMENTO-LEGADO.md, nao por escolha. O sha256 4e115eae6c177ec711ae809634e3706345c22d245834b12510ea4b912a909e1a segue pinado em prova-contexto.md (manifesto_propriedade_sha256), entao a resolucao de propriedade continua auditavel sem os bytes |
| legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_fast.cpp | segunda copia viva, byte a byte identica a congelada (mesmo sha256 4a367ad3...); congelar as duas seria dual-copy sem ganho |
| legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_detrended.cpp | segunda copia viva, byte a byte identica a congelada (mesmo sha256 f2c17abe...); congelar as duas seria dual-copy sem ganho |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend*.cpp | fora do escopo: sao o detrend LOGARITMICO, retratado em REGISTRY.md:249 e STATE.md:57 (F-02). A tarefa arbitra o detrend LINEAR, e confundir os dois e o erro que a instrucao adverte |
| research/tarefas/T-085/outbox/propostas.md | o texto integral do objetivo e das tres clausulas de morte foi transcrito na secao Instrucoes deste manifesto, que o executor le em instrucoes.md; congelar o arquivo inteiro repetiria o mesmo texto |
| research/revisoes/RC-T-084-a-exclusao-de-m2-ec-detrended-cpp-das-duas-unicas-linhas-can.md | 18.338 B sobre a proveniencia das TABELAS de :8-12 e :45-48, nao sobre os fontes; a fronteira desta tarefa exclui rearbitrar aquelas tabelas |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
