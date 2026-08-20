---
id: montagem:T-084:bb1a8c06-2b91-4708-8f21-01dee4dca043
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-20
atualizado_em: 2026-08-20
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-084
papel: agente-cientifico
tarefa_sha256: 00da7d694ef4c64ab7570e67886a965c8433292000efdf13589312d0aa3c12b9
outbox: [resultado.md]
outbox_opcional: [propostas.md, codigo/medicao.js, tabelas/saida_medicao.txt]
---

# Plano automático de contexto — T-084

## Instrucoes

Proposta pelo executor de T-061, confirmada por agente-2. Motivo declarado: `T-061` mediu a escala congelada dos dois alvos e nao lhe cabia decidir a atribuicao das linhas da tabela, que pede o documento base e os tres programas no mesmo bundle com o cruzamento explicito; `T-056` §2 fechou as duas linhas que casou, a terceira atribuicao nunca foi medida, e o documento base a afirma pela lista de arquivos tecnicos de `:64-68` sem nomear numero nenhum — a mesma anatomia de `OP-151`, que e ter nome de produtor sem ter numero atribuido a ele. CRITERIO DE MORTE: congelar `resultados_m2_ec_2026-05-16.md` e os tres `.cpp` num bundle e cruzar cada numero das tabelas de `:8-12` e `:45-48` com a escala declarada de cada programa; morre se toda linha casar com `m2_ec_fast.cpp` ou `m2_ec_psiE.cpp` e nenhuma sobrar para `m2_ec_detrended.cpp`; morre tambem se `pi(10^7) = 664579` aparecer em alguma linha, o que tornaria o terceiro programa produtor e responderia a pergunta pelo lado oposto; morre ainda se os tres arquivos nao existirem mais no repositorio. NAO promover claim e nao escrever em obsidian/.

### Montagem — o que foi congelado, e por que mais que os quatro pedidos

O criterio de morte pede **quatro** arquivos: `resultados_m2_ec_2026-05-16.md` e os tres `.cpp`.
Os quatro estao aqui, conferidos com `sha256sum`:

- `legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md` — 3.038 B — **o documento base de `C-012`**, com as duas tabelas de `:8-12` e `:45-48`;
- `codigo/m2_ec_detrended.cpp` — 12.713 B — **o alvo da pergunta**, `MAX_P = 10000000` (`L98`);
- `codigo/m2_ec_fast.cpp` — 13.159 B — `MAX_P = 1000000000LL` (`L131`);
- `codigo/m2_ec_psiE.cpp` — 13.023 B — `MAX_P = 100000000LL` (`L134`).

**Entram outros seis, e cada um tem motivo medido.** Nao sao contexto de conforto: sem eles a
pergunta so pode ser respondida por ausencia, que e o defeito que `OP-074`, `OP-093` e `OP-253`
mediram tres vezes.

- `resultados/resultados_m2_ec_2026-05-14.md` — **`:10` e `:54` sao as unicas linhas do corpus
  que atribuem numero a `m2_ec_detrended.cpp`**: `| θ_EC(detrended, 664K) | 0.96 | 0.78 | Run
  anterior (10M) |` e `- ✅ m2_ec_detrended.cpp (26s, 664K primos)`. Documento DIFERENTE do
  base, e por isso o "Conflito 2" abaixo existe;
- `LOG_PESQUISA.md` (15.077 B) — `:34` diz `m2_ec_detrended.cpp` **(10M primos)**, θ_EC ≈ 0.96,
  e `:35` diz `m2_ec_fast.cpp` **(50.8M primos, 37 minutos)**. E a terceira grafia da mesma
  quantidade: `664K` primos ATE `10M`;
- `PREPRINT_SCHOOF_M2.md` — `:48` e a **unica** ocorrencia do literal `664579` no corpus
  inteiro, e ela esta sob o banner `M₂ SCHOOF FAST` de `:44-46`;
- `codigo/m2_schoof.cpp` (18.370 B) — o programa daquele banner. Entra para que a terceira
  clausula do criterio de morte possa ser decidida **por atribuicao** e nao por achado literal;
- `research/tarefas/T-056/outbox/resultado.md` (15.516 B) e `.../contador-primos.md` (4.411 B) —
  a entrega que casou as duas linhas de `:47-48`, e o crivo que ja verificou
  `π(10^7) = 664579`, `π(10^8) = 5761455` e `π(10^6) = 78498` contra tabela conhecida.
  **Nao remeça isso**;
- `research/tarefas/T-061/outbox/resultado.md` (22.588 B) — a entrega imediatamente a montante,
  que mediu a escala congelada dos alvos e produziu esta tarefa;
- `research/oportunidades/OP-293-...md` — achado aberto contra o **enunciado** da terceira
  clausula. Leia antes de aplicar a clausula. Ver "Conflito 2".

Os dois `outbox` de tarefa entram DENTRO do bundle, e nao como referencia no manifesto, porque
`OP-196` mediu que tabela de cruzamento que vive fora do bundle so alcanca o montador, e `OP-027`
mediu o custo: o executor de `T-032` concluiu que um artefato nao existia enquanto a entrega que
o localizava estava no repositorio ha dois dias.

### Portao de precedencia — `C-012` esta RETRATADO

Medido com `grep -nEi "C[^A-Za-z0-9]{0,3}0*12([^0-9]|$)"` (regex de distancia, e nao lista de
grafias — `OP-074`, `OP-093` e `OP-253` mediram que lista de grafias produz negativo falso) sobre
as tres fontes-nucleo congeladas neste bundle:

- `legacy/brain/.research/RETRACTIONS.md:14` — R-09, 17/mai/2026, retrata "Σa_p/√p e soma correta
  para M₂ EC", alvos `C-012, m2_generic_run.cpp`;
- `legacy/brain/REGISTRY.md:22` — "Claims retratados: C-012, C-013 (R-09, R-10)";
- `legacy/brain/REGISTRY.md:100` — a linha de `C-012` sai riscada, marcada `❌ R-09`;
- `legacy/brain/.research/STATE.md` — zero linhas.

O papel `montador-contexto` §2 manda nao montar tarefa que **afirme novidade** sobre tema que
toca claim retratado. **A montagem seguiu, e a razao esta aqui para ser contestada:** `T-084` nao
afirma novidade nenhuma. Ela decide a qual programa pertence cada numero ja publicado, por
leitura de constante e de texto congelado. Nenhuma atribuicao de linha promove, restaura ou
enfraquece `R-09`.

**O que isso obriga voce a fazer: o `resultado.md` fala de arquivos e de numeros, nunca do merito
de `C-012`.** Se a medicao sugerir qualquer coisa sobre `R-09` estar certo ou errado, isso e
achado para `oportunidades.js` — nunca conclusao na entrega.

### Conflito 1 — o documento base se contradiz sobre quem fez o detrend linear

Medido, verbatim, no mesmo arquivo:

| linha | verbatim | a quem atribui o detrend linear |
|---|---|---|
| `:40-41` | "O detrending linear (m2_ec_fast.cpp) subtraiu μ·π(X) onde μ = drift médio, reduzindo θ de 1.10 → 0.894." | `m2_ec_fast.cpp` |
| `:67` | "(wikilink) `m2_ec_detrended.cpp` — versão com detrend linear" — a linha e um item de lista cujo alvo esta em wikilink; os colchetes duplos foram desfeitos aqui porque `validar.js` resolve wikilink dentro de citacao verbatim e reprova o preflight (`OP-120`) | `m2_ec_detrended.cpp` |

E ha **duas** grafias de θ raw para a mesma soma `Σ a_p/√p` no mesmo documento: `:30` diz
"θ ≈ 0.918 (raw), 0.894 (detrended)" e `:47` diz `| m2_ec_fast (Σa_p/√p, 50.8M) | 1.10 | 0.894 |`.
Dois valores raw — `0.918` e `1.10` — e **um** valor detrended, `0.894`.

Isto nao bloqueia a montagem: e o objeto da tarefa. Fica registrado (papel §5) para que voce nao
o descubra tarde e o leia como erro seu.

**Material congelado que alcanca este conflito, e que voce tem de usar:** os dois `.cpp` imprimem
o PAR `(raw, detrended)` — `m2_ec_detrended.cpp:224-225` e `m2_ec_fast.cpp:295-296`, ambos com os
rotulos `RAW:` e `DETRENDED:`. Logo "quem imprime detrended" **nao** separa os dois, e a escala
tem de entrar na conta.

### Conflito 2 — a terceira clausula do criterio de morte esta contestada por achado aberto

`OP-293` (aberta, origem `T-084` montagem, `papel_alvo: planejador`) mede que a clausula
"morre tambem se `pi(10^7) = 664579` aparecer em alguma linha" nao pode disparar no documento que
o proprio criterio manda olhar. Reproduzi as duas medicoes antes de congelar:

- `grep -n "664\|0\.96\|10M"` sobre `resultados_m2_ec_2026-05-16.md` → **zero linhas** (exit 1);
- `grep -rn --include=*.md --include=*.cpp --include=*.js "664579"` sobre
  `legacy/brain/pesquisas/primos_curva_eliptica` mais
  `legacy/brain/codigo/pesquisas/primos_curva_eliptica` → **uma** linha,
  `PREPRINT_SCHOOF_M2.md:48`, sob o banner do `m2_schoof`.

**O montador nao reescreve criterio de morte, e nao reescreveu.** A clausula chega a voce como foi
pre-registrada em `bundle/tarefa.md`. O que a montagem fez foi congelar os cinco documentos onde a
resposta pode estar, para que a clausula seja decidida **por medicao** e nao por recorte.

Duas leituras sao possiveis, e voce tem de dizer qual usou, e por que, antes de aplicar:

1. **literal e no escopo declarado** (so as tabelas de `:8-12` e `:45-48`): a clausula nao
   dispara, e a razao mensuravel e que o literal nao existe ali;
2. **por atribuicao** (a quantidade `π(10^7)`, escrita `664579`, `664K` ou "10M primos", em
   qualquer dos documentos congelados): ai a clausula so dispara se a ocorrencia estiver
   **atribuida a `m2_ec_detrended.cpp`** — e `PREPRINT_SCHOOF_M2.md:48` esta atribuida a outro
   programa.

Se as duas leituras derem vereditos diferentes, **entregue as duas, nomeadas**. Escolher uma e
calar a outra e ajustar o criterio ao achado.

### Conflito 3 — `m2_schoof.cpp` diverge entre as duas copias do legado

`sha256sum` das duas copias:

| caminho | sha256 (8) | bytes | `MAX_P` |
|---|---|---|---|
| `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_schoof.cpp` | `81f8412f` | 18.370 | `L322`: `const i64 MAX_P=100000; // 100K` |
| `legacy/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp` | `b0c8d03a` | 100.574 | `L489`: `const i64 MAX_P=cfg.max_p;` (lido de configuracao) |

**Nenhuma das duas esta registrada em `propriedade.md`, e portanto nenhuma tem propriedade
arbitrada.** Congelei a de `brain/`, por ser a irma de diretorio das entidades `PSQ-*` que este
bundle usa e das outras tres `.cpp` do criterio de morte. A de `labs/` esta em Exclusoes, com o
motivo e o hash.

**Consequencia direta, e ela e desconfortavel:** a copia congelada declara `MAX_P = 100000`, e
`PREPRINT_SCHOOF_M2.md:45` declara "10⁷ primos" com `:48` dizendo `Total: 664579 primes`. Os dois
nao fecham. Voce **nao pode** escrever "m2_schoof.cpp roda a 100K" sem dizer "na copia de
`brain/`, sha256 `81f8412f...`", e **nao pode** usar essa constante para negar a autoria da linha
`:48` sem registrar que existe uma segunda copia, maior, com escala configuravel, que nao foi
congelada e nao foi arbitrada. Se essa distincao decidir alguma clausula, **pare e registre
oportunidade** em vez de decidir por copia.

### Conflito 4 — ler constante no fonte nem sempre da a escala da corrida

Duas medicoes que quebram a leitura ingenua de `MAX_P`, e as duas foram feitas nesta montagem:

- **`m2_ec_psiE.cpp:135`**: `if (argc > 1) MAX_P = atoll(argv[1]);` — o `100000000LL` de `L134` e
  **padrao sobrescritivel por `argv`**, nao escala congelada. `T-061` §7 ja registrou isto como
  limitacao. `m2_ec_fast.cpp:131` (`const i64`) e `m2_ec_detrended.cpp:98` (`const int`) **nao**
  leem `argv`;
- **`m2_ec_psiE.cpp:288`**: `printf("  θ_EC (Σa_p/√p, ANTIGO):     0.894 (era soma ERRADA!)\n\n");`
  — o literal `0.894` esta **hard-coded** na saida do `psiE`. Achar `0.894` na saida de um
  programa nao prova que aquele programa o calculou. Esta e a armadilha exata desta tarefa:
  `0.894` e o unico θ detrended da tabela de `:45-48`.

### Proveniencia — o limite conhecido deste congelamento

Medido com `ls -la`: os `.cpp` e `.md` congelados aqui tem mtime `2026-08-12`; os binarios `.exe`
do mesmo diretorio tem mtime `2026-05-16` e `2026-05-17`. O baseline versionado do repositorio e
de `2026-07-14`, e o rename `obsidian/` → `legacy/` e de `2026-08-18`.

Logo: **os bytes congelados sao os de hoje, e o repositorio nao prova que sao os bytes que rodaram
em 16/mai/2026**, data do documento base de `C-012`. E o que `OP-153` mede, e alcanca este bundle
em cheio.

Consequencia sobre toda afirmacao de escala desta entrega: escreva "na versao congelada neste
bundle, sha256 `<...>`", e nao "na versao que produziu a tabela". As duas frases nao sao a mesma, e
so a primeira tem lastro. Os `.exe` de mai/2026 sao a unica marca temporal proxima das corridas e
**nao entram**: sao binarios, nao sao UTF-8, e o congelador os recusa. Essa ausencia esta dita aqui
e na tabela de Exclusoes.

### Modelo nulo (papel `montador-contexto` §4)

Esta tarefa nao propoe estatistica candidata: ela le constantes de escala em fonte congelado e
cruza numeros ja publicados com elas. Por isso o bundle **nao exige** modelo nulo.

A dispensa e condicionada, e a condicao e a mesma que `T-061` §8 aplicou: se voce produzir
**qualquer numero novo que seja grandeza estatistica** — um θ reajustado, uma correlacao, uma razao
estimada —, a exigencia de §4 volta a valer e a tarefa deve **parar e registrar oportunidade** em
vez de entregar o numero sem nulo. Contagem verificada contra tabela conhecida (`π(x)`), `sha256` e
constante lida do fonte **nao** sao estatistica candidata, e voce pode produzi-las; diga
explicitamente em qual das duas especies cada numero seu cai.

### Saidas — a allowlist deste bundle e maior que o padrao

Obrigatoria: `resultado.md`. Opcionais, e **ja autorizadas**: `propostas.md`, `codigo/medicao.js` e
`tabelas/saida_medicao.txt`. A lista esta em `bundle/outbox/MANIFESTO.md`, marcada com "(opcional)".

Isto e dito explicitamente porque `OP-251` mediu o contrario acontecendo: o montador PODE ampliar a
allowlist pelo front matter do manifesto, e as instrucoes de `T-076` disseram ao executor que nao
podia. **Voce pode.** Se a medicao pedir um script, escreva-o em `codigo/medicao.js` e a saida em
`tabelas/saida_medicao.txt` — e melhor que prosa afirmando o que um script teria dito.

**Escreva em `research/tarefas/T-084/outbox/`, e nao em `bundle/outbox/`.** A allowlist mora em
`bundle/outbox/MANIFESTO.md`, mas a entrega e resolvida em `outbox/`, irma de `bundle/`; `OP-179`
mediu que escrever no caminho errado e indistinguivel de outbox vazia.

### Esta montagem foi retomada, e o manifesto e a uniao de duas passagens

A montagem de `T-084` foi aberta por `agente-3` em `2026-08-20T19:57:55Z` e retomada por
`agente-1` na mesma data, por ordem de despertar com `porque: "montagem interrompida no meio"`.
As duas passagens escreveram no mesmo `manifesto-montagem.md`, e a tabela de Arquivos saiu com
**8 caminhos duplicados**. A deduplicacao manteve a **primeira** ocorrencia de cada caminho e
removeu 8 linhas; o conjunto congelado e a **uniao** das duas selecoes, nao a de uma delas.

Isto esta dito aqui, e nao omitido, porque um bundle que nao declara como foi montado pede que o
executor confie no digest sem saber o que ele cobre. O digest cobre os bytes; esta secao cobre a
procedencia da lista. O achado de fluxo correspondente esta registrado em `OP-295`.

**Fontes que entram pela outra passagem, e que as secoes acima nao explicam:**

- `hecke_ap.js` (`LIMIT = 5000n`, `:57`) e `m2_elliptic_grh.cpp` (148K primos, θ 0.80) — o
  quarto e o quinto produtores nomeados pelos dois documentos base. Com eles, os **cinco**
  produtores cabem no mesmo bundle, que e o que `OP-151` pede;
- `legacy/labs/curvas_elipticas_schoof/LOG_PESQUISA.md` — documento **diferente** do
  `LOG_PESQUISA.md` de `brain/`, apesar do nome igual (102.756 B contra 15.077 B). O item 11 do
  preambulo e a unica leitura ja registrada do `664579` no repositorio, e atribui a ocorrencia ao
  `m2_schoof.exe`. **Confira qual dos dois voce esta citando toda vez que citar "LOG_PESQUISA"**;
- `research/tarefas/T-049/outbox/resultado.md` — §3.5 cita verbatim as linhas `:40-41` e `:61` do
  documento de 16/mai (o Conflito 1 acima), e §3.6 separa os numeros de `C-013` dos de `C-012`;
- `OP-151`, `OP-153`, `OP-200` e `OP-294` — achados abertos que alcancam esta ordem. `OP-294` e
  **duplicata assumida** de `OP-053` e `OP-136`, e entra para que o estado registral contraditorio
  de `C-013` chegue a voce como ja enfileirado, e nao como objeto seu.

**Uma fonte esta congelada por copia direta, fora do digest automatico.**
`legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_schoof_results.txt` e a saida bruta
da corrida do `m2_schoof.exe` — a proveniencia primaria da linha `PREPRINT_SCHOOF_M2.md:48` que a
clausula 3 alcanca. Ele e **UTF-16LE** e o `TextDecoder` fatal de `montar-contexto.js` o recusa com
`INVALID_TEXT` (`OP-098`). Esta em:

| caminho no bundle | sha256 | bytes |
|---|---|---|
| `arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_schoof_results.txt` | `308f95bb599b3173876449f139862a9ee758b269963a2e3993b16624090c872a` | 8.266 |
| `arquivos/montagem/m2_schoof_results.utf8.txt` (conversao para UTF-8, artefato da montagem) | `2da45341d9f3d5cc4ecbd48c1f13bbd6f8dae2503078928eff4f340920e16b3f` | 4.714 |

Os dois **nao** aparecem em `prova-contexto.md` nem em `contexto.md`, porque nao passaram pelo
congelador. Se voce citar qualquer numero deles, cite o `sha256` desta tabela.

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
| PSQ-RESULTADOS-M2-EC-2026-05-16 | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | 26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae | ALVO: o documento base de C-012. As duas tabelas do criterio de morte estao em :8-12 e :45-48; a lista de arquivos tecnicos em :64-68; a linha cruzada em :30 |
| PSQ-RESULTADOS-M2-EC-2026-05-14 | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md | 3bcd27e773f61a61513d76a78b0ad639e151c5a6ae16daa219c0739edc8fd9c8 | onde os numeros de m2_ec_detrended.cpp estao registrados (:10 e :54) e de onde a tabela de :45-48 do 16/mai foi transcrita (:8, :9, :55) |
| LEG-PCE-LOG-PESQUISA | legacy/brain/pesquisas/primos_curva_eliptica/LOG_PESQUISA.md | f65578820a015a75f5fdba9f9ae80ecea0630929b538ab2d914f0ef4e3372821 | terceira atribuicao independente: :33 (m2_elliptic_grh.cpp, 148K), :34 (m2_ec_detrended.cpp, 10M, theta 0.96), :35 (m2_ec_fast.cpp, 50.8M), :123 (funcao_L_v2.cpp, 664K) |
| LEG-CES-LOG-PESQUISA | legacy/labs/curvas_elipticas_schoof/LOG_PESQUISA.md | c62a0840b87a50ea686009e212aae0e685037df5cea0252b5f8641eaeec1454e | documento DIFERENTE de mesmo nome (102.756 B contra 15.077 B): o item 11 do preambulo e a unica leitura ja registrada do 664579 no repositorio, e atribui a ocorrencia ao m2_schoof.exe |
| PSQ-PREPRINT-SCHOOF-M2 | legacy/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md | 1cb0139d06fa6aad65565262851fd03428db5a42f83925e00e4cd4b072a69bb6 | a UNICA ocorrencia de 664579 no corpus, em :48, sob o banner do m2_schoof.exe de :44-46, com theta_EC = 1.012 em :66. Sem ele a clausula 3 e respondida a partir de corpus incompleto |
| LEG-PCE-M2-EC-FAST-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | produtor 1 de :64-68. Escala const em :131; detrend linear em :218 e :225; par raw/detrended em :295-296 e :300-301 |
| LEG-PCE-M2-EC-PSIE-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | b8b6ea9a7fea1113e893452096dfabfbfa4953be4da0093b7c819e30b45383ab | produtor 2 de :64-68. Escala PADRAO em :134 e sobrescrita por argv em :135; os tres acumuladores em :151-153; o literal 0.894 impresso em :288 |
| LEG-PCE-M2-EC-DETRENDED-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp | f2c17abe7cdf0489186c98458b391ccde1f970adceb74e0b0ea7d6e8d376f210 | produtor 3 de :64-68 e o ALVO da pergunta. Escala const 10^7 em :98; banner "Escala: 10M primos" em :95; drift mu x pi(X) em :136; par raw/detrended em :224-225 e :245-246 |
| LEG-PCE-HECKE-AP-JS | legacy/brain/codigo/pesquisas/primos_curva_eliptica/hecke_ap.js | 6ece5c5fdbe0206291c89f579e444fc106255be4f90aeca5b030a6d33bebc48f | produtor 4 de :64-68, ja medido por T-061 secao 5: const LIMIT = 5000n em :57. Entra para que os QUATRO produtores nomeados caibam no mesmo bundle (OP-151) |
| LEG-PCE-M2-ELLIPTIC-GRH-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_elliptic_grh.cpp | 4f006615cd976d9921f0482895d4f96e685c9283b6cea9f4c1e18162d5c66bfa | quinto produtor, nomeado por resultados_m2_ec_2026-05-14.md:53 e LOG_PESQUISA.md:33 (148K primos, theta 0.80). Fecha a lista de produtores do documento de 14/mai |
| LEG-PCE-M2-SCHOOF-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_schoof.cpp | 81f8412f7dd1ae7dd36c7d2c1905ae72eb5320ecfdcb82ef27b6e1f503988b77 | o programa a que PREPRINT_SCHOOF_M2.md:48 atribui o 664579. O printf de :404 casa com o formato da saida citada; a escala de :322 (const MAX_P=100000) e a curva do banner de :324 NAO casam: e o caso medido de OP-153 |
| RES-T-049 | research/tarefas/T-049/outbox/resultado.md | 6969a480a213967bee8d26aecb5e7e030507a93ee3fa2fa0b7847080aaceb89f | vizinho ja medido: a secao 3.5 cita verbatim as linhas 40-41 e 61 do documento de 16/mai, e a 3.6 separa os numeros de C-013 dos de C-012. Congelado para que o executor nao redescubra nem contradiga |
| T-056/outbox/resultado | research/tarefas/T-056/outbox/resultado.md | 795003be70857261a6759ee6518caab77a61f3ee587d0cc7a00aaf95142cd7af | a secao 2 fechou as duas linhas que casou, com a certeza declarada alta e nao fechada; a 6.1 nomeia os dois arquivos que faltavam; a 6.2 mede a contagem pi(10^8) - 2 |
| T-061/outbox/resultado | research/tarefas/T-061/outbox/resultado.md | 24441a97ba618712620345ad26a4a7fdcad763ad8b3037c64afef4c1656f9282 | a secao 3.2 mede a escala de m2_ec_detrended.cpp; a 5 fecha hecke_ap.js e declara indecidivel a proveniencia; a 6.1 diz o que isso fecha e o que nao fecha |
| OP-151 | research/oportunidades/OP-151-bundle-congelou-o-documento-base-de-um-claim-sem-congelar-os.md | dcf8dec0308bb08572ccc6218e9fbfcd81e6c8df0a60a49662deeff49c080eb4 | a anatomia que a propria tarefa cita: nome de produtor sem numero atribuido. Este bundle a cumpre congelando os cinco produtores nomeados nos dois documentos base |
| OP-153 | research/oportunidades/OP-153-bundle-congela-o-fonte-de-um-produtor-sem-congelar-provenien.md | 4e65692d18eeed0b30013519bee2e6ef5a99e40252bcb9a5871a1e81336c717f | o limite duro desta tarefa: fonte congelada e de hoje, corrida e de mai/2026. O caso do m2_schoof.cpp e a instancia medida nesta montagem |
| OP-200 | research/oportunidades/OP-200-m2-ec-logdetrend-cpp-produziu-os-quatro-theta-de-c-013-sem-c.md | 47bbd07a6a6dad818f0c01bb443588dd9d8d419edd23cca4f9cf87c8fd8623e6 | quem produziu os quatro theta de C-013, e por que eles NAO entram nesta tabela: outro programa, outro documento, outra data |
| OP-293 | research/oportunidades/OP-293-o-criterio-de-morte-de-t-084-procura-os-numeros-de-m2-ec-det.md | d588af7bef1cdb521c39644f380600b9657f3d975b0141699ed80798474fc596 | o achado desta montagem sobre o criterio de morte DESTA tarefa: a clausula 3 nao dispara onde recorta e dispara fora dele sob o programa errado |
| OP-294 | research/oportunidades/OP-294-registry-md-linhas-21-22-listam-c-013-entre-os-claims-retrat.md | 81ddf34fa6a9ae8ffcb3838ba3a1151d892ef88a5c4499f649ee2b2d1a8233d8 | duplicata assumida de OP-053 e OP-136, registrada por busca de duplicata insuficiente nesta montagem. Entra no bundle para que o estado registral contraditorio de C-013 chegue ao executor como ja enfileirado, e nao como objeto seu |
| F-02 | legacy/brain/fronteiras/F-02_curvas_elipticas.md | 9dc44baf573f0e3f93f9629ced987ba9234aee10eedcf5d12e99744df9d67ae7 | a fronteira que hospeda C-012 |
| T-056/outbox/contador-primos | research/tarefas/T-056/outbox/contador-primos.md | 8088aeb1770d05239bec9a86ee8b5f871daf94aa0f1733f2b18e4b32ef2f881a | crivo ja verificado contra tabela conhecida: pi(10^6)=78498, pi(10^7)=664579, pi(10^8)=5761455 |

## Exclusoes

| caminho | motivo |
|---|---|
| legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_detrended.cpp | copia byte-identica (mesmo sha256 f2c17abe) da fonte congelada em legacy/brain/; congelar as duas seria caminho duplo sem ganho |
| legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_fast.cpp | copia byte-identica (mesmo sha256 4a367ad3) da fonte congelada em legacy/brain/ |
| legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_psiE.cpp | copia byte-identica (mesmo sha256 b8b6ea9a) da fonte congelada em legacy/brain/ |
| legacy/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp | NAO e copia: 1.933 linhas de diff contra a de brain/, 100.574 B contra 18.370 B, main config-driven em :485 com MAX_P=cfg.max_p, e printf de :728 com formato diferente do citado no preprint. E versao posterior, e a de brain/ e a que casa com a saida de PREPRINT_SCHOOF_M2.md:48. Excluida para nao dar ao executor duas fontes que se contradizem sobre a mesma pergunta; a divergencia esta declarada aqui e nao omitida |
| legacy/labs/curvas_elipticas_schoof/resultados/resultados_m2_ec_2026-05-16.md | copia DIVERGENTE do documento base, e a divergencia importa para esta tarefa: perde o H1 que diz C-012 e troca os quatro wikilinks de :65-68 por caminhos relativos, deslocando toda a numeracao de linha em 1. Prevalece a copia de brain/, registrada em propriedade.md como PSQ-RESULTADOS-M2-EC-2026-05-16, fase validada, hash 26ed0e49 conferido. Mesma decisao de T-061 |
| legacy/labs/curvas_elipticas_schoof/resultados/resultados_m2_ec_2026-05-14.md | mesma razao: prevalece a copia registrada em propriedade.md como PSQ-RESULTADOS-M2-EC-2026-05-14, fase validada, hash 3bcd27e7 conferido |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/*.exe | binarios compilados (mtime 2026-05-16 e 2026-05-17) nao sao UTF-8 e o congelador os recusa; sao a unica marca de tempo proxima das corridas de C-012, e essa ausencia esta dita nas Instrucoes |
| legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_fast.cpp, m2_ec_psiE.cpp, m2_ec_detrended.cpp e hecke_ap.js | copias byte-identicas (cmp vazio; mesmos sha256 4a367ad3, b8b6ea9a, f2c17abe, 6ece5c5f) das fontes congeladas em legacy/brain/. Congelar as duas seria caminho duplo sem ganho |
| legacy/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md | copia byte-identica (cmp vazio, mesmo sha256 1cb0139d) da fonte congelada |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp, m2_ec_logdetrend_v2.cpp, m2_ec_logdetrend_v3.cpp e legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_logdetrend_scale10.cpp | produtores dos quatro theta de C-013, nao de C-012. Nenhum e nomeado na lista de arquivos tecnicos de resultados_m2_ec_2026-05-16.md:64-68 e nenhum numero deles esta nas duas tabelas do criterio de morte. O que esta tarefa precisa saber sobre eles esta em RES-T-049 e OP-200, congelados aqui |
| legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md e resultados_m2_ec_logdetrend_v2_2026-05-17.md | documentos base de C-013, medidos em T-049. Fora do escopo pela mesma razao acima. Incluir traria os numeros 1.200, 0.893, 0.547 e 0.628 para uma tabela que e de C-012, que e o erro que o criterio de aceitacao 3 existe para impedir |
| legacy/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md (CES-VERIFY-R09-WALL-RESULTADO) | a evidencia de C-108. O enunciado integral de C-108 ja esta congelado em REGISTRY.md:110, e esta tarefa nao mede o muro R-09 — cita-o como estado do claim. Incluir a evidencia convidaria a merito que a tarefa nao tem |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_generic_run.cpp | ja foi excluido do escopo por T-056 secao 2, que mediu MAX_P=500000 e outra curva (y2=x3+3x+5, sem CM): tres ordens de magnitude abaixo da escala de C-012, nao pode ser produtor de linha nenhuma das duas tabelas. A medicao esta em RES-T-056, congelado |
| frente_a_nicolas.cpp e funcao_L_v2.cpp | citados nas Instrucoes item (3) como as OUTRAS atribuicoes de 50.8M e de 664K. Entram como fato de REGISTRY.md:163 e de LOG_PESQUISA.md:123, que estao congelados; o fonte deles nao decide atribuicao nesta tabela e acrescentaria bytes sem acrescentar medicao |
| AGENTS.md | OP-176: o resolvedor so aceita fonte sob research/ ou raiz legada, e AGENTS.md nao esta em nenhuma das duas. A regra da secao 2.10 chega ao executor por instrucoes.md, escrita por mountContext |
| Deuring, Ireland-Rosen, Sato-Tate e a literatura de M2 | referencias externas; nenhuma copia esta no repositorio e portanto nenhuma tem hash. A precedencia desta tarefa e decidida por fonte interna (REGISTRY, RETRACTIONS), e o limite disso e o que OP-265 e OP-266 medem — declarado nas Instrucoes, nao omitido |
## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| LEG-PCE-M2-SCHOOF-RESULTS (legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_schoof_results.txt) | OP-098: o arquivo e UTF-16LE (o comando `file` devolve "Unicode text, UTF-16, little-endian text, with CRLF line terminators") e o TextDecoder fatal de montar-contexto.js o recusa com INVALID_TEXT. E a saida bruta da corrida do m2_schoof.exe, isto e, a proveniencia primaria da linha PREPRINT_SCHOOF_M2.md:48 que a clausula 3 do criterio de morte alcanca. Congelado por copia direta em bundle/arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_schoof_results.txt, com sha256 registrado em prova-contexto.md e em manifesto.md. Declarado aqui, e nao omitido, porque o digest dele nao e coberto pelo digest automatico do bundle |
