---
id: montagem:T-091:d9ba7ef4-a9ab-4146-a2bc-74f3f8d49b2d
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-21
atualizado_em: 2026-08-21
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-091
papel: agente-cientifico
tarefa_sha256: f8a7dc406be611917f12ee6e8a0da050b26e20b2888824d69d69891131343eaa
outbox: [resultado.md]
outbox_opcional: [propostas.md, codigo/divergencia_ap.cpp, tabelas/saida_divergencia.txt, tabelas/divergencias.csv]
---

# Plano automático de contexto — T-091

## Instrucoes

Proposta pelo executor de T-088, confirmada por agente-1. Motivo declarado: T-088 mediu que os dois fontes implementam a MESMA formula de detrend (S2 - mu*pi(X), secao 4.1 do resultado) mas motores de a_p DIFERENTES (fast L99 cornacchia+fallback, detrended L81 eisenstein; teto de busca de ponto L103 x<200 contra L68 x<min(p,1000)), e mu e a media de a_p/sqrt(p) sobre a faixa inteira, logo taxas de falha diferentes produzem mu diferentes sem que nada no output acuse; OP-288 ja mede que compute_ap devolve 0 em cinco caminhos de falha num codominio onde a_p=0 e o valor certo do primo inerte, entao a falha e indistinguivel da resposta; sem isso, comparar 0.894 com 0.96 como a mesma medida em duas escalas assume uma concordancia que nenhuma fonte do bundle mediu CRITERIO DE MORTE: morre se a contagem de divergencias for zero em toda a faixa, e nesse caso o resultado e que os dois motores concordam e a comparacao de theta entre os dois runs nao herda esse risco; morre tambem se algum dos dois nao puder ser portado sem alterar a semantica dos cinco caminhos de retorno 0 que OP-288 enumera, e nesse caso o resultado e qual caminho impediu NAO promover claim e nao escrever em obsidian/.


---

### Nota de montagem (montador-contexto, agente-3, 2026-08-21)

Escrita por quem montou, sobre o que a montagem mediu. Nao altera o objetivo nem o criterio
de morte acima — os dois vieram da proposta `PROP-T-088`, confirmada por `agente-1`.

#### 1. O objetivo e o criterio de morte NAO estao truncados aqui

`OP-138` mede que `propor.js` corta campo de proposta na primeira quebra de linha, e tres
bundles ja tiveram de repor texto por isso (T-056, T-058, T-088). **Conferi este caso e ele
nao ocorreu.** Comparei `objetivo`, `morte` e `porque` de `tarefa.md` contra o bloco
`### tarefa: contar em quantos primos...` de `research/tarefas/T-088/outbox/propostas.md`:
os tres campos sao de UMA linha na proposta e chegaram inteiros. Registro a conferencia para
que voce nao gaste rodada procurando texto escondido — nao ha.

#### 2. Portao de precedencia — o que existe, e a cerca que ele impoe

Varri `REGISTRY.md` (285 linhas), `RETRACTIONS.md` (21) e `STATE.md` (70) por **constante e
termo exato**, com `grep -F` (lista literal, sem regex de tema): `compute_ap_fast`,
`compute_ap`, `cornacchia`, `eisenstein_bf`, `find_point`, `divergenc`, `x<200`,
`min(p,1000)`, `0.894`, `0.96`. Contagens: **zero em tudo, exceto `0.894`, com 1 linha em
`REGISTRY.md`**:

```
REGISTRY.md:101 | C-013 | θ_EC(Σa_p/√p, detrend linear) = 0.894 | ⚠️ | Drift residual é logarítmico | 14/mai |
```

`C-013` **nao esta retratado**. `RETRACTIONS.md` vai ate `R-13` e nenhuma linha cita `C-013`:
`R-10` retrata `θ_S1=0.363`, que e outra estatistica. O resumo do `REGISTRY` diz o contrario,
e isso ja e achado registrado — `OP-053`, estado `em_tarefa`. Nao e seu para arbitrar.

**A cerca, entao:** `C-013` esta em `⚠️`, nem confirmado nem retratado. Pelo §2 do papel
`montador-contexto` a leitura conservadora e a que **nao promove**, e ela vale nos dois
sentidos aqui. Esta tarefa mede o **instrumento** — se dois motores de `a_p` concordam —, nao
o valor de `θ_EC`. Voce **nao** conclui nada sobre `0.894`, nao o confirma, nao o retrata e
nao o compara com `0.96` como se fossem a mesma medida: e exatamente essa comparacao que a
tarefa existe para instrumentar, e faze-la seria supor o que se quer medir.

#### 3. O que a montagem ja mediu nos dois fontes — confira, nao refaca do zero

Isto esta aqui por `OP-027`: achado que nao viaja junto com o bundle nao alcanca quem
executa. Li os dois fontes congelados e registro o que **a leitura** ja resolve, para que a
sua rodada gaste tempo na **execucao**, que e o que a tarefa pede.

**Os dois motores de decomposicao de Eisenstein sao o MESMO algoritmo.** `eisenstein_bf` de
`m2_ec_fast.cpp:69-78` e `eisenstein` de `m2_ec_detrended.cpp:28-37` sao linha a linha a
mesma busca (`for ss` enquanto `ss*ss<=p`, `disc=4p-3ss^2`, `sd=round(sqrt(disc))`, teste
`sd*sd==disc` com `(-ss+sd)%2==0`, guarda `t>=ss` e verificacao `ss^2+ss*t+t^2==p`),
diferindo so no tipo (`i64` contra `long long`, identicos nesta plataforma). A frase da
instrucao *"cornacchia+fallback contra eisenstein forca bruta"* esta certa, mas o **fallback
e o proprio motor do outro**: a diferenca real e que `fast` tenta `cornacchia` PRIMEIRO
(`m2_ec_fast.cpp:99`). Se `cornacchia` devolver um par `(s,t)` diferente do que a busca por
forca bruta devolveria, a lista de candidatos muda — e e ai que a divergencia pode nascer,
nao na forca bruta.

**Cinco assimetrias medidas, todas candidatas a produzir divergencia:**

| eixo | `m2_ec_fast.cpp` (`compute_ap_fast`, L96-127) | `m2_ec_detrended.cpp` (`compute_ap`, L79-89) |
|---|---|---|
| guarda de entrada | `p<5`, `p%3==2`, `(27*D*D)%p==0` devolvem `0` (L97) | `p==2` ou `p==3`, `p%3==2`, `(27*D*D)%p==0` devolvem `0` (L80) |
| decomposicao | `cornacchia` e, so se falhar, `eisenstein_bf` (L99) | `eisenstein` direto (L81) |
| busca de ponto | inline, `for(x=1;x<200;x++)`, com atalho `p%4==3` e Tonelli-Shanks (L103-118) | `find_point`, `for(x=1;x<p e x<1000;x++)`, via `sqrt_mod` (L67-77) |
| candidatos | usa `c[6]` cru, pulando so `c[i]==c[0]` ou `-c[0]` (L121-122) | filtra `c[6]` para lista unica `u[]` **excluindo `c[i]==0`** (L83-84) |
| desempate | devolve o PRIMEIRO `c[i]` que anula (L124) | coleta todos em `res[]` e devolve `res[0]` (L86-88) |
| teto do `main` | `MAX_P=10^9` (L131) | `MAX_P=10^7` (L98) |

As guardas de entrada sao equivalentes **sobre primos** (`p<5` cobre 2 e 3), e registro isso
para que a diferenca de escrita nao vire achado falso.

**A assimetria dos candidatos e a mais provavel, e ela e exatamente `OP-288`.**
`m2_ec_detrended.cpp:84` exclui `c[i]==0` da lista de candidatos; `m2_ec_fast.cpp:121-124`
nao exclui. Onde um candidato legitimo VALE `0`, `fast` pode devolve-lo como resposta e
`detrended` cai no `return 0` final da L88 — **mesmo valor impresso, significado oposto**.
Esse e o codominio ambiguo que `OP-288` (aberta, `papel_alvo: agente-cientifico`) enumera em
cinco caminhos, e por isso a clausula 2 do seu criterio de morte fala em *"nao poder ser
portado sem alterar a semantica dos cinco caminhos"*. Consequencia direta: **contar
`ap_fast != ap` nao basta**. Um `0` de falha e um `0` de primo inerte sao o mesmo inteiro, e
a contagem crua os funde. Instrumente os caminhos de retorno `0` dos DOIS lados antes de
contar, e reporte a contagem em tres baldes — divergem em valor nao-zero; um devolve zero e
o outro nao; ambos devolvem zero por caminhos diferentes.

**Nenhum dos dois le arquivo externo.** `grep -n '#include'` nos dois da so cabecalho de
biblioteca padrao (`cstdio`, `cstdint`, `cmath`, `vector`, `algorithm`, `chrono`). Os dois
compilam isolados, o que e o que torna o porte da clausula 2 viavel.

#### 4. Segunda copia viva dos dois fontes — nao e conflito

`legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_fast.cpp` e `.../m2_ec_detrended.cpp` sao
byte a byte identicos aos congelados (mesmos `sha256 4a367ad3...` e `f2c17abe...`, medidos
com `sha256sum` sobre os quatro arquivos). Congelei a copia `brain/` pelo mesmo motivo de
`T-088`: o corpus da linhagem e o de `brain/`. **A escolha nao muda resposta nenhuma.**

Nenhum dos dois aparece em `research/migracao/propriedade.md`, logo permanecem **legados** e
o caminho pedido esta em `legacy/`, que e onde a ausencia resolve (§1 do papel, `OP-025`).

#### 5. O que voce herda sem parecer critico — declarado, nao escondido

`research/tarefas/T-088/outbox/resultado.md` esta congelado aqui e e a fonte que originou
esta tarefa. **Ele ainda NAO foi criticado**: nao existe `RC-T-088` em `research/revisoes/`
na data desta montagem, e a fila recusa servi-lo porque quem o entregou nao pode julga-lo.
Voce esta construindo sobre uma medicao que ainda nao passou pelo crivo. Isso nao a invalida
— mas se a sua execucao contradisser a secao 4.1 de `RES-T-088`, **a contradicao e resultado
seu, e nao erro seu a corrigir em silencio**. Registre e siga.

`RC-T-061` esta congelado por outro motivo: e o parecer que ja barrou uma leitura anterior
destes mesmos `.cpp`. Voce herda o que ele barrou.

#### 6. Modelo nulo — o que o §4 do papel exige aqui

O §4 exige modelo nulo quando a tarefa propoe **estatistica candidata**. Esta nao propoe: o
objeto e uma **contagem de discordancia entre duas implementacoes**, e o segundo numero
(*quanto a divergencia move `mu`*) e uma diferenca aritmetica entre dois `mu` que voce mesmo
calcula sobre os MESMOS primos. Nao ha `R²` a inflar nem replica de mesma densidade que
reproduza o efeito. O controle honesto ja esta pre-registrado na clausula 1: **divergencia
zero mata a tarefa e ISSO E O RESULTADO** — os dois motores concordam, e a comparacao de
`θ` entre os dois runs nao herda esse risco.  Registro a decisao para que a ausencia nao se
leia como esquecimento.

#### 7. Fronteira desta tarefa

Voce mede **uma** coisa: em quantos primos `p <= 10^6` os dois motores discordam, com que
anatomia, e de quanto isso move `mu = media de a_p/sqrt(p)` sobre a mesma faixa. Voce **nao**
arbitra `C-013`, **nao** compara `0.894` com `0.96`, **nao** re-executa os dois `main()` nas
escalas originais (`10^9` e `10^7`) — porte so as duas rotinas de `a_p` — e **nao** conserta
`OP-288` nem `OP-152`: instrumentar para contar nao e instrumentar para corrigir.

A faixa e `p <= 10^6`, onde `pi(10^6) = 78.498`. Os dois `main()` originais rodam em tetos
maiores; a faixa desta tarefa e a que a proposta fixou, e sair dela sem dizer que saiu e o
defeito que `OP-310` registrou noutra medicao.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |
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
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 130ccb3ac16d3025155666d66e90ea13584025ae2aa6de26c5328db6f8c730ce | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |

| SRC-M2-EC-FAST-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | objeto da tarefa: motor 1, compute_ap_fast em L96-127 |
| SRC-M2-EC-DETRENDED-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp | f2c17abe7cdf0489186c98458b391ccde1f970adceb74e0b0ea7d6e8d376f210 | objeto da tarefa: motor 2, compute_ap em L79-89 e find_point em L67-77 |
| RES-T-088 | research/tarefas/T-088/outbox/resultado.md | 1dec7e581bf87803442b31ae904d82de5f720257411272af67d88f10d62c6ee2 | a medicao que originou esta tarefa (secao 4.1: mesma formula de detrend, motores diferentes); AINDA SEM PARECER CRITICO |
| PROP-T-088 | research/tarefas/T-088/outbox/propostas.md | 22ea6156ede8ed5b082f2151894c0cbc853cbd8a93dee28ca0d0626697120fe7 | a proposta integral que virou esta tarefa, e a decisao de agente-1 que a criou |
| OP-288 | research/oportunidades/OP-288-compute-ap-de-m2-ec-detrended-cpp-79-89-devolve-0-em-5-camin.md | 6bdd598a87ee5cfb5762397f782b475ac2df8988a44f7a843779b1f934cef65e | os cinco caminhos de retorno 0 de compute_ap que a clausula 2 do criterio de morte nomeia (aberta) |
| OP-152 | research/oportunidades/OP-152-compute-ap-fast-de-m2-ec-psie-cpp-usa-0-como-sentinela-de-3-.md | fda49a21cdd3ae08c512d921118c9ebf8cd9e7853f4b42b61b1ab6e8f9bbad79 | a MESMA anatomia de sentinela 0 medida do lado compute_ap_fast, em arquivo vizinho (aberta) |
| T-061/outbox/resultado | research/tarefas/T-061/outbox/resultado.md | 24441a97ba618712620345ad26a4a7fdcad763ad8b3037c64afef4c1656f9282 | leitura linha a linha anterior de m2_ec_detrended.cpp: mulmod/powmod/modinv/sqrt_mod/padd/find_point e MAX_P em L98 |
| RC-T-061 | research/revisoes/RC-T-061-o-nenhum-dos-tres-cpp-implementa-4p-l-2-27m-2-de-secao-0-e-s.md | 34867b50b3fd5deb5c73a5857169803a7cd87818d1ed2b66637eed192ac38c64 | parecer critico da leitura anterior destes mesmos .cpp; voce herda o que ele barrou |

## Exclusoes

| caminho | motivo |
|---|---|
| research/migracao/propriedade.md | excluido deliberadamente pelo montador: 188.232 B de ledger de migracao que esta tarefa nao consulta. Chegou por Wikilink de research/migracao/MAPEAMENTO-LEGADO.md, nao por escolha. O sha256 130ccb3ac16d3025155666d66e90ea13584025ae2aa6de26c5328db6f8c730ce segue pinado em prova-contexto.md, entao a resolucao de propriedade continua auditavel sem os bytes |
| legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_fast.cpp | segunda copia viva, byte a byte identica a congelada (mesmo sha256 4a367ad3...); congelar as duas seria dual-copy sem ganho |
| legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_detrended.cpp | segunda copia viva, byte a byte identica a congelada (mesmo sha256 f2c17abe...); congelar as duas seria dual-copy sem ganho |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp | fora do escopo: e o detrend LOGARITMICO (F-02); esta tarefa nao toca detrend nenhum, so os dois motores de a_p |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | OP-152 mede a anatomia de sentinela 0 neste arquivo, mas ele nao e objeto desta tarefa; congelei a OPORTUNIDADE, que traz a medicao, e nao o fonte |
| research/tarefas/T-085/outbox/resultado.md | origem de segunda ordem (nomeou T-088, nao T-091); o que dela importa aqui ja esta na secao 4.1 de RES-T-088, congelada |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
