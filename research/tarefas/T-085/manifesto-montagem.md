---
id: montagem:T-085:05510113-3586-4b50-9ce0-8aa1feb80574
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-20
atualizado_em: 2026-08-20
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-085
papel: agente-cientifico
tarefa_sha256: 0abe29df6608121bd70823e5dbca60bdfe5a93c44fb44ca884ccef771b27ecd9
outbox: [resultado.md]
outbox_opcional: [propostas.md, codigo/medicao.js, tabelas/saida_medicao.txt]
---

# Plano automático de contexto — T-085

## Instrucoes

Proposta pelo executor de T-084, confirmada por agente-3. Motivo declarado: `T-084` mediu que `m2_ec_detrended.cpp` (`:67`) nao tem linha nas duas tabelas e que `hecke_ap.js` (`:68`) roda a `LIMIT = 5000n`, mas `T-084` so tinha escopo sobre as tabelas de `:8-12` e `:45-48` — decidir o que a **lista** afirma e outra pergunta, e ela e a que `OP-151` deixa aberta CRITERIO DE MORTE: morre se os quatro arquivos tiverem ao menos um numero atribuivel no documento, o que tornaria a lista proveniencia integral e fecharia a pergunta pelo lado oposto; morre tambem se o documento declarar em algum ponto que a lista e bibliografica, o que dispensa a medicao; morre ainda se `hecke_ap.js` ou `m2_ec_detrended.cpp` deixarem de ser citados em `:64-68` NAO promover claim e nao escrever em obsidian/.

### Montagem — o que foi congelado, e por que passa dos quatro arquivos pedidos

O objetivo nomeia **quatro** arquivos: os de `resultados_m2_ec_2026-05-16.md:64-68`. Os quatro
estao aqui, conferidos com `sha256sum`, junto do documento que os nomeia:

- `legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md` —
  3.038 B — **o documento cuja lista e o objeto da tarefa**. A lista esta em `:65-68`, sob o
  cabecalho `## Arquivos Tecnicos` de `:64`;
- `codigo/m2_ec_fast.cpp` — 13.159 B — item de `:65`, `MAX_P = 1000000000LL` (`L131`);
- `codigo/m2_ec_psiE.cpp` — 13.023 B — item de `:66`, `MAX_P = 100000000LL` (`L134`),
  sobrescrivel por `argv` em `L135`;
- `codigo/m2_ec_detrended.cpp` — 12.713 B — item de `:67`, `MAX_P = 10000000` (`L98`);
- `hecke_ap.js` — 8.626 B — item de `:68`, `const LIMIT = 5000n` (`L57`).

**Entram outros doze, e cada um tem motivo medido.** Nenhum e contexto de conforto: sem eles a
pergunta so pode ser respondida por ausencia, que e o defeito que `OP-074`, `OP-093` e `OP-253`
mediram tres vezes.

- **`legacy/labs/curvas_elipticas_schoof/resultados/resultados_m2_ec_2026-05-16.md`** — a segunda
  copia do documento base, **divergente**, e ela e a evidencia mais direta desta tarefa. Ver
  "Conflito 1". `T-084` a excluiu com razao, porque la a divergencia so deslocava numeracao de
  linha; aqui a divergencia **e** o objeto;
- `LOG_PESQUISA.md` de `brain/` (15.077 B) — duas secoes alcancam a lista. A `## 3` (`:14-22`)
  descreve o **Motor V9** e nomeia como ferramentas dele `carater_cubico_v9.js` e `funcao_L.cpp`
  — e **nao** `hecke_ap.js`, que e o que `:68` afirma. A `## 5` (`:31-36`) atribui numero aos
  tres `.cpp`, inclusive ao de `:67`. Ver "Conflito 2" e "Conflito 3";
- `RESUMO.md` (2.923 B) — `:55` descreve `hecke_ap.js` como "eigenvalues de Hecke", uma
  **terceira** descricao do mesmo arquivo, diferente das outras duas;
- `codigo/formula_4p.js` (3.814 B) — `OP-287` mede que este arquivo implementa soma de Jacobi em
  `Z[omega]`, e que `4p = L^2 + 27M^2` esta em `hecke_ap.js`. Entra para que a metade algebrica da
  descricao de `:68` possa ser decidida contra os **dois** arquivos candidatos, e nao contra um so;
- `codigo/carater_cubico_v9.js` (8.818 B) e `codigo/funcao_L.cpp` (14.980 B) — as duas
  ferramentas que `LOG_PESQUISA.md:22` atribui ao Motor V9. Entram para que a metade "(Motor V9)"
  de `:68` seja decidida **por leitura de fonte**, e nao por qual documento se acredita;
- `research/tarefas/T-084/outbox/resultado.md` (26.428 B), `codigo/medicao.js` (23.398 B) e
  `tabelas/saida_medicao.txt` (10.941 B) — a entrega imediatamente a montante, que **produziu
  esta tarefa**. A secao 7.3 dela e a semente literal de `T-085`. **Nao remeca o cruzamento linha
  x programa: ele esta feito, com codigo e saida congelados aqui**;
- `research/tarefas/T-061/outbox/resultado.md` (22.588 B) — a secao 5 fecha `hecke_ap.js` e
  declara indecidivel a proveniencia dele;
- `research/tarefas/T-056/outbox/resultado.md` (15.516 B) e `contador-primos.md` (4.411 B) — o
  crivo ja verificado contra tabela conhecida: `pi(10^6) = 78498`, `pi(10^7) = 664579`,
  `pi(10^8) = 5761455`. **Nao remeca isto tambem**;
- `legacy/brain/fronteiras/F-02_curvas_elipticas.md` — a fronteira que hospeda `C-012`;
- `OP-151`, `OP-153`, `OP-287`, `OP-289` e `OP-290` — achados abertos que alcancam esta ordem.

Os tres `outbox` de tarefa entram **dentro** do bundle, e nao como referencia no manifesto, porque
`OP-196` mediu que tabela de cruzamento que vive fora do bundle so alcanca o montador, e `OP-027`
mediu o custo: o executor de `T-032` concluiu que um artefato nao existia enquanto a entrega que o
localizava estava no repositorio ha dois dias.

### Portao de precedencia — `C-012` esta RETRATADO

Medido nesta montagem com regex de **distancia** sobre o identificador do claim, e nao com lista de
grafias, porque `OP-074`, `OP-093` e `OP-253` mediram tres vezes que lista de grafias produz
negativo falso:

- `legacy/brain/.research/RETRACTIONS.md:14` — R-09, 17/mai/2026, retrata a afirmacao de que
  Sigma a_p/sqrt(p) e a soma correta para M2 EC, alvos `C-012, m2_generic_run.cpp`;
- `legacy/brain/REGISTRY.md:22` — "Claims retratados: C-012, C-013 (R-09, R-10)";
- `legacy/brain/REGISTRY.md:100` — a linha de `C-012` sai riscada, marcada `R-09`;
- `legacy/brain/.research/STATE.md` — zero linhas (exit 1).

O papel `montador-contexto` §2 manda nao montar tarefa que **afirme novidade** sobre tema que toca
claim retratado. **A montagem seguiu, e a razao esta aqui para ser contestada:** `T-085` nao afirma
novidade nenhuma. Ela decide o que uma lista de nomes de arquivo **afirma** — producao ou
parentesco tematico —, por leitura de texto congelado. Nenhum veredito sobre a lista promove,
restaura ou enfraquece `R-09`.

**O que isso obriga voce a fazer: o `resultado.md` fala da lista, dos arquivos e dos numeros, nunca
do merito de `C-012`.** Se a medicao sugerir qualquer coisa sobre `R-09` estar certo ou errado,
isso e achado para `oportunidades.js` — nunca conclusao na entrega.

Busquei tambem pelo termo tecnico exato da tarefa, e nao pelo tema: o cabecalho `Arquivos Tecnicos`
(com e sem acento) sobre o corpus legado devolve `:64` nas duas copias do documento base, e nada
mais que decida a natureza da lista. Ausencia de precedente **nao** prova nada aqui, e esta
declarada em vez de calada.

### Conflito 1 — as duas copias do documento base citam a MESMA lista em formas diferentes

Medido, verbatim, com `diff`. A copia de `brain/` (autoritativa por `propriedade.md`, entidade
`PSQ-RESULTADOS-M2-EC-2026-05-16`, fase `validada`, hash `26ed0e49` conferido) cita os quatro itens
como wikilink de nome nu; a copia de `labs/` cita tres deles como **caminho relativo** e o quarto
como nome nu, os quatro em crase:

| item | copia `brain/` (`:65-68`) | copia `labs/` (`:64-67`) |
|---|---|---|
| 1 | wikilink de `m2_ec_fast.cpp` | crase de `codigo/m2_ec_fast.cpp` |
| 2 | wikilink de `m2_ec_psiE.cpp` | crase de `codigo/m2_ec_psiE.cpp` |
| 3 | wikilink de `m2_ec_detrended.cpp` | crase de `codigo/m2_ec_detrended.cpp` |
| 4 | wikilink de `hecke_ap.js` | crase de `hecke_ap.js` |

Os colchetes duplos foram desfeitos nesta tabela porque `validar.js` resolve wikilink dentro de
citacao verbatim e reprova o preflight (`OP-120`); a forma real esta nos bytes congelados.

**Por que isto e evidencia e nao ruido:** os tres prefixos `codigo/` da copia de `labs/` **casam
com o disco**. Os tres `.cpp` estao em `codigo/` e `hecke_ap.js` esta um nivel acima, exatamente
como a copia de `labs/` escreve e exatamente como esta montagem os congelou. Uma lista cujos
caminhos resolvem contra a arvore real se comporta como ponteiro; uma bibliografia nao precisa
resolver. Isto **nao decide** a tarefa — decidir e seu —, mas e material congelado que alcanca a
pergunta e que `T-084` nao tinha.

A copia de `labs/` diverge tambem no titulo: perde o "C-012:" e a linha "Documento base para o
claim C-012" de `:2`, e por isso **toda a numeracao de linha dela esta deslocada em 1** em relacao
a autoritativa. **Cite sempre qual das duas voce esta lendo, com o sha256.** A autoritativa e a de
`brain/`; a de `labs/` entra como evidencia de forma, nao como fonte de numero.

### Conflito 2 — a descricao de `:68` tem duas metades, e elas nao tem o mesmo lastro

A linha `:68` afirma duas coisas sobre `hecke_ap.js`: que ele e a formula algebrica
`4p = L^2 + 27M^2`, e que ele e o "(Motor V9)". Medi as duas nesta montagem:

- **metade algebrica — casa.** `hecke_ap.js` implementa `decompor4p(p)` em `L42-L55`, que procura
  `M` tal que `4p - 27M^2` seja quadrado perfeito e normaliza `L` congruente a 1 modulo 3. O
  cabecalho do arquivo (`L1-L6`) enuncia `4p = L^2 + 27M^2`. E o que `OP-287` mede, e a direcao da
  correcao dela importa: quem **nao** implementa isso e `formula_4p.js`, apesar do nome — aquele
  faz soma de Jacobi em `Z[omega]`. Os dois estao congelados aqui para que voce confira, e nao
  acredite;
- **metade "(Motor V9)" — nao casa com as outras duas fontes.** `LOG_PESQUISA.md:22` nomeia como
  ferramentas do Motor V9 `carater_cubico_v9.js` e `funcao_L.cpp`. E `LOG_PESQUISA.md:16-20`
  descreve o procedimento do Motor V9 — decomposicao de Eisenstein, Tonelli-Shanks para achar
  **um** ponto, e ate 6 multiplicacoes escalares — que **nao** e o procedimento de `hecke_ap.js`.
  `RESUMO.md:55` da uma **terceira** descricao: "eigenvalues de Hecke".

Tres documentos do mesmo corpus descrevem o mesmo arquivo de tres maneiras. Isto nao bloqueia a
montagem: e material da tarefa, e esta registrado (papel §5) para que voce nao o descubra tarde e o
leia como erro seu. **Se a natureza da lista depender de qual descricao esta certa, diga isso
explicitamente em vez de escolher uma em silencio.**

`OP-289` e `OP-290` estao congeladas porque medem defeitos **internos** de `hecke_ap.js`
(`L216-L219` escolhe o candidato comparando com a propria resposta; `L117` testa `Number.isInteger`
sobre divisao `BigInt`, que trunca). Elas nao decidem a natureza da lista, e voce nao deve usa-las
para isso — entram para que voce nao as redescubra e as reporte como achado novo.

### Conflito 3 — "no documento" e "no corpus" dao respostas opostas para `:67`

O criterio de morte diz "ao menos um numero atribuivel a ele **no documento**". As duas leituras do
escopo dao vereditos diferentes, e as duas estao congeladas aqui:

1. **dentro de `resultados_m2_ec_2026-05-16.md`**: `:65` traz `50.8M` e `0.894` no proprio item;
   `:66` traz `1.5`; `:67` e `:68` nao trazem numero nenhum no item. `T-084` §4.2 ja mediu, com
   codigo congelado nesta pasta, que **nenhuma** linha das tabelas de `:8-12` e `:45-48` sobra para
   `m2_ec_detrended.cpp`;
2. **no corpus legado**: `LOG_PESQUISA.md:34` diz `m2_ec_detrended.cpp` (10M primos),
   theta em torno de 0.96, e `resultados_m2_ec_2026-05-14.md:10` e `:54` dizem `664K`. Ha numero
   atribuido — em **outro** documento.

**O montador nao reescreve criterio de morte, e nao reescreveu.** A clausula chega a voce como foi
pre-registrada em `bundle/tarefa.md`. O que a montagem fez foi congelar os documentos onde as duas
leituras podem ser medidas. Diga qual usou, e por que, **antes** de aplicar; se as duas derem
vereditos diferentes, entregue as duas, nomeadas. Escolher uma e calar a outra e ajustar o criterio
ao achado.

Registro tambem, porque cala-lo seria omitir conflito: a segunda clausula ("morre se o documento
declarar que a lista e bibliografica") foi verificada nesta montagem sobre a copia autoritativa —
o cabecalho de `:64` e `## Arquivos Tecnicos` e nenhuma linha do documento declara natureza
bibliografica. A verificacao e minha e e do escopo da **montagem**; refaca-a antes de decidir, e
nao a herde de mim.

### Proveniencia — o limite conhecido deste congelamento

Medido com `ls -la`: os `.cpp`, `.js` e `.md` congelados aqui tem mtime `2026-08-12`; o baseline
versionado do repositorio e de `2026-07-14`, e o rename de `obsidian/` para `legacy/` e de
`2026-08-18`. O documento base e datado de `16/mai/2026`.

Logo: **os bytes congelados sao os de hoje, e o repositorio nao prova que sao os bytes que estavam
em disco quando a lista de `:64-68` foi escrita.** E o que `OP-153` mede, e alcanca este bundle em
cheio. Consequencia sobre toda afirmacao desta entrega: escreva "na versao congelada neste bundle,
sha256 `<...>`", e nao "na versao que o documento nomeava". As duas frases nao sao a mesma, e so a
primeira tem lastro. Isso vale em dobro para a metade "os caminhos resolvem contra a arvore" do
Conflito 1: eles resolvem contra a arvore **de hoje**.

### Modelo nulo (papel `montador-contexto` §4)

Esta tarefa nao propoe estatistica candidata: ela le texto congelado e decide o que uma lista
afirma. Por isso o bundle **nao exige** modelo nulo.

A dispensa e condicionada, e a condicao e a mesma que `T-084` §8.4 aplicou: se voce produzir
**qualquer numero novo que seja grandeza estatistica** — um theta reajustado, uma correlacao, uma
razao estimada —, a exigencia de §4 volta a valer e a tarefa deve **parar e registrar
oportunidade** em vez de entregar o numero sem nulo. Contagem de ocorrencias, `sha256` e constante
lida do fonte **nao** sao estatistica candidata, e voce pode produzi-las; diga explicitamente em
qual das duas especies cada numero seu cai.

### Saidas — a allowlist deste bundle e maior que o padrao

Obrigatoria: `resultado.md`. Opcionais, e **ja autorizadas**: `propostas.md`, `codigo/medicao.js` e
`tabelas/saida_medicao.txt`. A lista esta em `bundle/outbox/MANIFESTO.md`, marcada com "(opcional)".

Isto e dito explicitamente porque `OP-251` mediu o contrario acontecendo: o montador PODE ampliar a
allowlist pelo front matter do manifesto, e as instrucoes de `T-076` disseram ao executor que nao
podia. **Voce pode.** Se a medicao pedir um script — e esta pede, porque contar ocorrencia por
leitura e o defeito que `OP-147` mediu —, escreva-o em `codigo/medicao.js` e a saida em
`tabelas/saida_medicao.txt`.

**Escreva em `research/tarefas/T-085/outbox/`, e nao em `bundle/outbox/`.** A allowlist mora em
`bundle/outbox/MANIFESTO.md`, mas a entrega e resolvida em `outbox/`, irma de `bundle/`; `OP-179`
mediu que escrever no caminho errado e indistinguivel de outbox vazia.

### Esta montagem foi feita por um ator so, e sem lease

`despertar --reservar` serviu esta ordem a `agente-3` em `2026-08-20T21:49:14Z` com
`proximo_estado: contexto_pendente`, e `OP-232` e `OP-295` medem que nesse caso **nenhum lease e
adquirido**: em `T-053` e em `T-084` a mesma ordem de montagem saiu para dois atores e a segunda
escrita destruiu a primeira. Conferi `research/tarefas/T-085/lease/` antes de escrever: vazia.
A transicao para `montando_contexto` foi feita por `agente-3` antes do `build`, como `OP-101`
manda, e `manifesto-montagem.md` teve **uma** passagem so. Se voce encontrar caminho duplicado na
tabela de Arquivos, isto aqui esta errado e e achado.

### O seu papel NAO esta em `bundle/papel.md`, e voce precisa saber disso antes de comecar

`bundle/papel.md` deste bundle tem **312 B** e diz uma frase: "Papel autorizado:
agente-cientifico". O papel integral tem **7.484 B** e esta em
`arquivos/research/governanca/papeis/agente-cientifico.md`, congelado com sha256
`9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566`. **Leia esse, e nao o
ponteiro.** E o que `OP-143` mede, e vale em todos os bundles ja montados, nao so neste.

Pela mesma varredura, `arquivos/research/governanca/papeis/` traz cinco papeis —
`agente-cientifico`, `curador`, `diretor`, `planejador` e `revisor-critico` — e **nao** traz
`revisor-integrador` nem `montador-contexto`, porque `PAPEIS.md` so faz wikilink para quatro dos
sete e a varredura do montador nunca os alcanca (`OP-217`). Voce nao precisa deles para executar;
esta dito para que a ausencia nao seja lida como recorte desta montagem.

### Duas fontes estao congeladas por copia direta, fora do digest automatico

`research/tarefas/T-084/outbox/codigo/medicao.js` (23.398 B) e
`research/tarefas/T-084/outbox/tabelas/saida_medicao.txt` (10.941 B) sao o instrumento e a saida
do cruzamento linha x programa que `T-084` ja fez. O congelador os recusa: `researchFrameworkSource`
so resolve fonte sob `research/` cujo front matter markdown traga `id` igual ao da entidade, e nem
`.js` nem `.txt` tem front matter. E a mesma causa que `OP-141` mede para as ferramentas de
`research/ferramentas/` e que `OP-174` mede para `.py` e `.csv` de outbox — nao registrei achado
novo por isso, porque seria a terceira grafia do mesmo defeito ja enfileirado.

Estao no bundle assim mesmo, copiados a mao:

| caminho no bundle | sha256 | bytes |
|---|---|---|
| `arquivos/research/tarefas/T-084/outbox/codigo/medicao.js` | `cdf8407b4abe1f50860ff43c7a0b16d86e1c66f7b50071e8ab447eb639c1117b` | 23.398 |
| `arquivos/research/tarefas/T-084/outbox/tabelas/saida_medicao.txt` | `ecc34f4055e9c14d4b039845533be8bd4e9edee82420d6ba54fde82403765f2a` | 10.941 |

Os dois **nao** aparecem em `prova-contexto.md` nem em `contexto.md`, porque nao passaram pelo
congelador. Se voce citar qualquer numero ou linha deles, cite o `sha256` desta tabela, e nao o
digest do bundle — ele nao os cobre.

### Regra geral

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| PSQ-RESULTADOS-M2-EC-2026-05-16 | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | 26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae | fonte cientifica autoritativa |
| PSQ-RESULTADOS-M2-EC-2026-05-14 | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md | 3bcd27e773f61a61513d76a78b0ad639e151c5a6ae16daa219c0739edc8fd9c8 | fonte cientifica autoritativa |
| PSQ-PREPRINT-SCHOOF-M2 | legacy/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md | 1cb0139d06fa6aad65565262851fd03428db5a42f83925e00e4cd4b072a69bb6 | fonte cientifica autoritativa |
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
| LEG-PCE-M2-EC-FAST-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | item de :65, o unico da lista que traz numero e escala no proprio item (50.8M, theta=0.894). Escala const em L131; par raw/detrended em L295-296 |
| LEG-PCE-M2-EC-PSIE-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | b8b6ea9a7fea1113e893452096dfabfbfa4953be4da0093b7c819e30b45383ab | item de :66, traz numero no item (theta=1.5) mas nao escala. Escala PADRAO em L134 e sobrescrita por argv em L135; o literal 0.894 esta hard-coded no printf de L288 |
| LEG-PCE-M2-EC-DETRENDED-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp | f2c17abe7cdf0489186c98458b391ccde1f970adceb74e0b0ea7d6e8d376f210 | item de :67 e METADE do alvo da pergunta: item sem numero nenhum. Escala const 10^7 em L98; banner de escala em L95; drift mu x pi(X) em L136 |
| LEG-PCE-HECKE-AP-JS | legacy/brain/codigo/pesquisas/primos_curva_eliptica/hecke_ap.js | 6ece5c5fdbe0206291c89f579e444fc106255be4f90aeca5b030a6d33bebc48f | item de :68 e a outra metade do alvo: item sem numero. decompor4p em L42-L55 confirma a metade algebrica da descricao; const LIMIT = 5000n em L57 |
| LEG-PCE-FORMULA-4P-JS | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/formula_4p.js | db7164bebba8b572a57f5d034517b71caa2b3d6e2f83e97570480403cf80cfaa | o arquivo que o NOME anuncia como 4p mas que implementa soma de Jacobi em Z[omega] (OP-287). Congelado para que a metade algebrica de :68 seja decidida contra os dois candidatos |
| LEG-PCE-CARATER-CUBICO-V9-JS | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/carater_cubico_v9.js | 52f4f45aad22aa89b98a1e6ee69f70345ea8683dd551aa48f7142d2c24e887b2 | primeira das duas ferramentas que LOG_PESQUISA.md:22 atribui ao Motor V9, contra a atribuicao de :68 a hecke_ap.js. Conflito 2 |
| LEG-PCE-FUNCAO-L-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/funcao_L.cpp | 044b189ab94681bc4041daaecaebc085ba67e744caf782179527017eb13881f7 | segunda ferramenta do Motor V9 segundo LOG_PESQUISA.md:22. Conflito 2 |
| LEG-CES-RESULTADOS-M2-EC-2026-05-16 | legacy/labs/curvas_elipticas_schoof/resultados/resultados_m2_ec_2026-05-16.md | 18b482a770cd46e2437b86bd7e0e29bc404da3ba1dac13847fd92bc4c7a54797 | copia DIVERGENTE e NAO autoritativa do documento base: cita a mesma lista com caminho relativo em crase em vez de wikilink, e os caminhos resolvem contra a arvore. Numeracao deslocada em 1. Evidencia de FORMA, nunca fonte de numero. Conflito 1 |
| LEG-PCE-LOG-PESQUISA | legacy/brain/pesquisas/primos_curva_eliptica/LOG_PESQUISA.md | f65578820a015a75f5fdba9f9ae80ecea0630929b538ab2d914f0ef4e3372821 | secao 3 (:14-22) nomeia carater_cubico_v9.js e funcao_L.cpp como Motor V9, contra :68; secao 5 (:31-36) atribui numero aos tres .cpp, inclusive ao de :67. Conflitos 2 e 3 |
| LEG-PCE-RESUMO | legacy/brain/pesquisas/primos_curva_eliptica/RESUMO.md | 6fef54fa1efe7ceb9daa8eb19f396152a72f2ba6819d166b3d76308fc3a4fa88 | terceira descricao de hecke_ap.js no corpus: :55 o chama de eigenvalues de Hecke. Conflito 2 |
| F-02 | legacy/brain/fronteiras/F-02_curvas_elipticas.md | 9dc44baf573f0e3f93f9629ced987ba9234aee10eedcf5d12e99744df9d67ae7 | a fronteira que hospeda C-012 |
| RES-T-084 | research/tarefas/T-084/outbox/resultado.md | 3f6f8ff2e7b2073c44eb427b1f1acbf5e4500eb5c53d9951f1ff226b19b1f052 | a entrega imediatamente a montante, que PRODUZIU esta tarefa: secao 4.2 fecha o cruzamento linha x programa, 4.4 explica por que nenhuma linha sobra para :67, e 7.3 e a semente literal de T-085. Nao remeca o cruzamento |
| T-061/outbox/resultado | research/tarefas/T-061/outbox/resultado.md | 24441a97ba618712620345ad26a4a7fdcad763ad8b3037c64afef4c1656f9282 | a secao 5 fecha hecke_ap.js (LIMIT = 5000n) e declara indecidivel a proveniencia dele; a 3.2 mede a escala de m2_ec_detrended.cpp |
| T-056/outbox/resultado | research/tarefas/T-056/outbox/resultado.md | 795003be70857261a6759ee6518caab77a61f3ee587d0cc7a00aaf95142cd7af | a secao 2 fechou as duas linhas que casou e a 6.1 nomeia os dois arquivos que faltavam: e a primeira leitura registrada da lacuna que T-085 decide |
| T-056/outbox/contador-primos | research/tarefas/T-056/outbox/contador-primos.md | 8088aeb1770d05239bec9a86ee8b5f871daf94aa0f1733f2b18e4b32ef2f881a | crivo ja verificado contra tabela conhecida: pi(10^6)=78498, pi(10^7)=664579, pi(10^8)=5761455. Congelado para que o cruzamento escala x quantidade nao dependa de contagem sua |
| OP-151 | research/oportunidades/OP-151-bundle-congelou-o-documento-base-de-um-claim-sem-congelar-os.md | dcf8dec0308bb08572ccc6218e9fbfcd81e6c8df0a60a49662deeff49c080eb4 | o achado que esta tarefa existe para fechar: nome de produtor sem numero atribuido a ele |
| OP-153 | research/oportunidades/OP-153-bundle-congela-o-fonte-de-um-produtor-sem-congelar-provenien.md | 4e65692d18eeed0b30013519bee2e6ef5a99e40252bcb9a5871a1e81336c717f | o limite duro deste bundle: os bytes congelados sao os de hoje, e a lista de :64-68 foi escrita em mai/2026 |
| OP-287 | research/oportunidades/OP-287-formula-4p-js-implementa-soma-de-jacobi-em-z-omega-l44-l107-.md | 89757a719b04bf4e9238266d0b7106694d98a54f563570230fb440a975a4b62d | mede que 4p = L^2 + 27M^2 esta em hecke_ap.js e nao em formula_4p.js: alcanca a metade algebrica da descricao de :68 em cheio |
| OP-289 | research/oportunidades/OP-289-hecke-ap-js-216-219-escolhe-o-candidato-v1-v4-comparando-com.md | 7df82f39a93aff5d7bb0962d1ad42385b0af295808d216251c818b3500d9309c | defeito INTERNO de hecke_ap.js ja enfileirado. Nao decide a natureza da lista; entra para que voce nao o reporte como achado novo |
| OP-290 | research/oportunidades/OP-290-hecke-ap-js-117-testa-number-isinteger-sobre-resultado-de-di.md | e2b9ec9ae93af72ddb1013851b1635e47e17454379e2be8f61b48f1d67dc5551 | segundo defeito INTERNO de hecke_ap.js ja enfileirado. Mesma regra do OP-289 |

## Exclusoes

| caminho | motivo |
|---|---|
| legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_fast.cpp, m2_ec_psiE.cpp, m2_ec_detrended.cpp, hecke_ap.js, formula_4p.js e carater_cubico_v9.js | copias byte-identicas (mesmos sha256 4a367ad3, b8b6ea9a, f2c17abe, 6ece5c5f, db7164be, 52f4f45a) das fontes congeladas em legacy/brain/. Congelar as duas seria caminho duplo sem ganho. Conferido com cmp nesta montagem |
| legacy/labs/curvas_elipticas_schoof/LOG_PESQUISA.md | documento DIFERENTE de mesmo nome (102.756 B contra 15.077 B do de brain/). A secao 3 dele (:89-...) repete o texto do Motor V9 que o de brain/ ja traz em :14-22, e o de brain/ e o irmao de diretorio das entidades PSQ-* que este bundle usa. Excluido para nao dar duas fontes de mesmo nome ao executor; se voce precisar cita-lo, isto aqui e a declaracao de que ele existe e nao foi congelado |
| legacy/labs/curvas_elipticas_schoof/RESUMO.md e README.md | as outras duas ocorrencias de hecke_ap.js no corpus, do lado labs/. RESUMO.md de brain/ esta congelado e traz a terceira descricao; as copias de labs/ nao acrescentam descricao nova e acrescentariam bytes |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend*.cpp | produtores dos quatro theta de C-013, nao de C-012. Nenhum e nomeado em :64-68, e a pergunta desta tarefa e sobre os quatro que SAO nomeados |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/*.exe e *_results.txt | binarios compilados e saidas em UTF-16LE que o congelador recusa com INVALID_TEXT (OP-098). Os .exe tem mtime de mai/2026 e sao a unica marca temporal proxima das corridas; essa ausencia esta dita nas Instrucoes, secao Proveniencia, e nao omitida |
| legacy/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md | entrou pelo pedido de entidade e permanece congelado na tabela de Arquivos como PSQ-PREPRINT-SCHOOF-M2; esta linha existe so para dizer que ele NAO e fonte da lista de :64-68 e nao deve ser usado para atribuir item nenhum dela |
| AGENTS.md | OP-176: o resolvedor so aceita fonte sob research/ ou raiz legada, e AGENTS.md nao esta em nenhuma das duas. Nenhum dos 34 bundles ja montados o contem. A norma que o executor precisa chega por instrucoes.md e pelo papel congelado |
| research/ferramentas/*.js | OP-141: montar-contexto.js nao congela nenhuma das 21 ferramentas, porque o metadado delas vive em // research-meta e parseMarkdownFile devolve null. Esta tarefa nao roda ferramenta de fluxo, entao a ausencia nao a bloqueia; declarada aqui por ser limite conhecido do congelador e nao escolha desta montagem |
| Ireland-Rosen, Silverman AEC e a literatura de somas de Jacobi | referencias externas citadas no cabecalho de hecke_ap.js; nenhuma copia esta no repositorio e portanto nenhuma tem hash. A precedencia desta tarefa e decidida por fonte interna, e o limite disso e o que OP-265 e OP-266 medem — declarado, nao omitido |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| T-084/outbox/codigo/medicao.js | OP-141 e OP-174 medem a causa e ela vale aqui: researchFrameworkSource so resolve fonte sob research/ cujo front matter markdown traz id igual ao da entidade, e arquivo .js nao tem front matter — parseMarkdownFile devolve null e a fonte cai como nao resolvida. E o instrumento que produziu o cruzamento linha x programa de T-084, e sem ele o executor reescreve do zero o que ja esta medido. Congelado por COPIA DIRETA em bundle/arquivos/research/tarefas/T-084/outbox/codigo/medicao.js, sha256 cdf8407b4abe1f50860ff43c7a0b16d86e1c66f7b50071e8ab447eb639c1117b, 23.398 B. O digest automatico do bundle NAO o cobre; se voce citar qualquer linha dele, cite este sha256 |
| T-084/outbox/tabelas/saida_medicao.txt | mesma causa: .txt nao tem front matter markdown. E a saida bruta daquele instrumento — BLOCO 2 traz a escala declarada por programa e BLOCO 4 a varredura de atribuicao de 664K e 10M primos. Congelado por COPIA DIRETA em bundle/arquivos/research/tarefas/T-084/outbox/tabelas/saida_medicao.txt, sha256 ecc34f4055e9c14d4b039845533be8bd4e9edee82420d6ba54fde82403765f2a, 10.941 B. O digest automatico do bundle NAO o cobre |
| a intencao de quem escreveu a lista de :64-68 | nao existe artefato no repositorio que declare por que a lista foi escrita nem o que ela pretendia afirmar. A tarefa decide o que a lista AFIRMA por evidencia textual e estrutural; ela nao pode decidir o que o autor QUIS afirmar, e nenhuma fonte congelada aqui fecha essa lacuna. Se a sua medicao depender da intencao, pare e registre oportunidade em vez de inferi-la |
| os bytes dos quatro arquivos em 16/mai/2026 | OP-153: o baseline versionado do repositorio e de 2026-07-14, posterior a data do documento base. Nao ha copia datada de mai/2026 de nenhum dos quatro, e portanto nenhuma afirmacao desta entrega pode ser sobre a versao que a lista nomeava |
