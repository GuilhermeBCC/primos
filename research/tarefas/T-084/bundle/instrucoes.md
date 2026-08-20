---
id: bundle:3ff301b5-0df5-4d5a-9839-c2d46caa0cfb:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:3ff301b5-0df5-4d5a-9839-c2d46caa0cfb
---

# Instrucoes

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

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
