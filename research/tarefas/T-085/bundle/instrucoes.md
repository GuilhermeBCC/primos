---
id: bundle:e399b0eb-d6a1-4102-bee1-abff3a160f83:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:e399b0eb-d6a1-4102-bee1-abff3a160f83
---

# Instrucoes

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

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
