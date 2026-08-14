---
id: REV-CRITICA-T-021
tipo_documento: avaliacao.revisao_critica
estado_documental: final
autoria: Guilherme Farias Lima
tarefa_id: T-021
lab: LAB-CURVAS-ELIPTICAS-SCHOOF
ator: agente-3
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# Parecer de mérito — T-021 (linhagem CES)

Postura: refutar. Tudo abaixo foi remedido do disco por este ator, sem reusar o script de
auditoria de `agente-2` e sem confiar na asserção interna do `preparar-linhagem.js`.

## Contrato e execução

| prometido | medido | lacuna |
|---|---|---|
| 13 `migrar=sim` preparados | inventário: 74 arquivos, 13 `sim` / 2 `talvez` / 59 `nao`; 13 preparados; conjunto origem↔`sim` idêntico, sem sobra nem falta | nenhuma |
| corpo verbatim (`dest.endsWith(orig)`) | 13/13 — sufixo comparado byte a byte, `Buffer.equals` | nenhuma |
| digest SHA-256 da origem registrado e conferido | 13/13 — os 64 hex de `propriedade-pendente.md` batem exatamente com a origem recalculada hoje | o que **gateia** a integração não é esse digest (achado 2) |
| nenhum ID histórico renumerado | verdadeiro, mas por construção: o corpo é o mesmo buffer (achado 3) | evidência não independente |
| nenhum campo epistemológico no front matter | 13/13 — as 6 chaves são exatamente os campos universais de `research/schemas/cabecalho.schema.md` §1; `tipo_enunciado`/`rigor`/`estado_epistemico` ausentes | nenhuma no front matter — mas a atribuição vazou no cabeçalho de migração (achado 1) |
| nenhuma escrita em `obsidian/` | 15/15 origens idênticas às cópias congeladas do bundle | nenhuma |
| escrita restrita à outbox | `research/linhagens/ces/` não existe; `propriedade.md` tem 0 ocorrências de `CES-` | nenhuma |

O núcleo da entrega — fidelidade byte a byte e proveniência — **sobreviveu à tentativa de
derrubá-lo**. O que não sobreviveu foi o escopo da conclusão sobre o critério 4.

## Achados

### 1. `substantivo` — o cabeçalho de migração afirma sobre a origem, e erra em 3 de 13

O `preparar-linhagem.js` prepende um bloco que diz **"o original declara: nada sobre status
ou rigor"**. Essa linha é uma afirmação sobre o legado, escrita pela preparação — o único
ponto em que a preparação produz prosa própria — e o critério 1 (`endsWith`) não a alcança
por construção: ele confere a **cauda**, e ninguém conferiu a **cabeça**.

Três originais declaram status ou rigor, e os três preparados os desservem:

| origem | o que a origem declara | o que o preparado diz |
|---|---|---|
| `resultados/auditoria_m2_ec_2026-05-19.md` L6–L10 | `## Status` → *Auditoria R1 / Bloqueio de interpretacao*; `## Nivel de Rigor` → *R1* | **"nada sobre status ou rigor"** |
| `resultados/resultados_schoof_256bit_secp256k1_2026-05-22.md` L3 | `Status: ✅ Validado` | **"nada sobre status ou rigor"** |
| `resultados/resultados_curve_profiles_2026-05-18.md` L6–L9 | `## Status` → *Resultado Experimental*; `## Nivel de Rigor` → *R1* | cita a L32 (`status: PASSOU para JS…`), um veredito por teste, **no lugar** da declaração do documento |

Causa, verificada no código: `PADROES_DECLARACAO` (`preparar-linhagem.js:44-50`) exige
rótulo **com dois-pontos e no início da linha**. Declaração em forma de cabeçalho Markdown
com o valor na linha seguinte não casa, e rótulo no meio da linha também não. Em `N-001` o
padrão casou `Validade: 3 ciclos`, que é janela de validade, não status nem rigor — o
mesmo mecanismo erra nas duas direções.

O agravante é direcional e não é sorteio: o documento cujo bloqueio foi apagado é a
auditoria **M2-EC**, a linha retratada (`R-09`/`R-10`) que o próprio briefing do bundle
nomeia. O corpo verbatim preserva o `R1` — nada se perdeu do legado — mas o cabeçalho que
o leitor encontra primeiro nega o que o corpo afirma logo abaixo.

A auditoria mediu isto como *"apenas 2 dos 13 originais trazem linha de status ou nível de
rigor **reconhecível pelos padrões da ferramenta**"*. A ressalva está lá e é honesta; a
conclusão tirada dela não é: *"Isso é transcrição, não atribuição"* trata a saída da
ferramenta como se fosse a medição da origem. A verificação declarada como independente
releu bytes e digests e **nunca conferiu a prosa que a ferramenta escreveu** — que é
exatamente onde o único risco de atribuição morava.

**Menor conserto:** corrigir os 3 cabeçalhos (transcrever `## Status`/`## Nivel de Rigor`
nos dois, e a declaração real no terceiro) e trocar, na auditoria §3, *"apenas 2 dos 13
originais trazem"* por *"3 dos 13 declaram; os padrões da ferramenta reconheceram 1"*. Não
exige reexecução: origens e preparados já estão no bundle.

### 2. `menor` — o que gateia a proveniência na integração são 64 bits, não SHA-256

`aplicar` lê o digest **do documento preparado** e compara com `startsWith`
(`preparar-linhagem.js:242,247`). O documento carrega `digest.slice(0, 16)` (linha 134) —
16 hex, 64 bits. Os 64 hex completos existem em `propriedade-pendente.md`, são parseados,
e **não são comparados**. Conferi os 13 completos contra a origem: batem exatamente. O
fato está certo; a descrição — *"digest SHA-256 da origem registrado e conferido"*, e
*"se algum digest declarado não bater com a origem, o comando para"* — declara uma força
de garantia que o gate não tem. Suficiente contra corrupção acidental, não contra
substituição dirigida.

**Menor conserto:** uma frase na auditoria dizendo que o gate compara prefixo de 16 hex e
que os 64 hex vivem no pedido de integração. O conserto da ferramenta é oportunidade
registrada, não condição deste parecer.

### 3. `menor` — o critério 3 não é evidência independente do critério 1

"Nenhum ID histórico renumerado" é **implicado** por "corpo verbatim": conjuntos extraídos
do mesmo buffer coincidem necessariamente. Reportado como `13/13` ao lado dos outros, faz
6 critérios parecerem 6 medições quando são 5. Não é falso — é redundante apresentado como
corroboração.

**Menor conserto:** marcar o critério 3 como consequência do 1.

### 4. `observacao` — o diagnóstico do gerador de tarefas estava certo, e maior do que o declarado

A entrega diagnostica *"o defeito parece estar no gerador de tarefas de migração"* a partir
de vê-lo duas vezes na mesma tarefa — n=1 tarefa, o que sustenta hipótese, não defeito
medido. Medi: **11 de 11** tarefas `classe: migracao` (T-021…T-031) carregam o mesmo
critério `auditoria registrada em research/migracao/auditorias/`, fora da outbox. As outras
10 estão em `criada`. O diagnóstico não só se sustenta como subdeclara o alcance.

**Menor conserto:** nenhum na entrega — vira oportunidade.

### 5. `observacao` — o nome do arquivo de auditoria foge da convenção já existente

`research/migracao/auditorias/` usa `<pfx>-<fase>-<data>.md` (`ctb-preparada-2026-08-05.md`,
`mer-validada-2026-08-05.md`, `ipr-validada-2026-08-05.md`). A entrega escreveu
`auditoria-fidelidade-ces.md`. Quando o integrador mover, deveria pousar como
`ces-preparada-2026-08-14.md`.

## Explicação rival

A explicação mais barata para *"6 critérios, 13/13, tudo verde"*: **5 dos 6 são propriedades
que a ferramenta garante por construção** — ela copia bytes, calcula o digest que ela mesma
grava, e escreve só onde `--destino` aponta. Um resultado verde nesses 5 mede o determinismo
da ferramenta, não a fidelidade da preparação à intenção. O único critério que a ferramenta
**não** garante — que nada epistêmico seja atribuído — é o único que depende da prosa que ela
inventa, e é exatamente o que falhou.

Esta explicação rival **não foi excluída pela entrega; foi confirmada por ela.** É por isso
que o achado 1 é `substantivo` e não `menor`: não é um erro de digitação em duas linhas, é
a demonstração de que a verificação apontou para onde o risco não estava. Verde em 13/13
não protegeu contra erro semântico — pela mesma razão que erro zero out-of-sample não
protegeu no R3 que este projeto já pagou.

Testei a rival concorrente — *"o executor mediu certo e eu é que estou exigindo experimento
novo"* — e ela não se sustenta: origens e preparados estavam ambos no bundle, e conferir
uma frase contra o arquivo que ela descreve é leitura, não experimento.

## O que não caiu

Declarado como resultado, não como endosso:

- **verbatim 13/13.** Refiz `dest.slice(-len).equals(orig)` nos 13. Passou;
- **digest 13/13.** Os 64 hex de `propriedade-pendente.md` conferem com a origem hoje;
- **cobertura exata.** 13 `sim` no inventário, 13 preparados, nenhum fora, nenhum faltando.
  A exclusão dos 2 `talvez` é da ferramenta (`filter(o => o.migrar === "sim")`,
  `preparar-linhagem.js:308`), como a entrega afirma — não é julgamento do executor;
- **`obsidian/` intacto.** 15/15 origens idênticas às cópias congeladas;
- **superfície canônica não tocada.** `research/linhagens/ces/` não existe; 0 `CES-` em
  `propriedade.md`;
- **critério 4, na letra.** Tentei derrubá-lo pelo front matter: as 6 chaves são exatamente
  os campos universais obrigatórios de `cabecalho.schema.md` §1, e os campos que o schema
  nomeia como epistemológicos (`tipo_enunciado`, `rigor`, `estado_epistemico`) estão
  ausentes nos 13. Os originais **não têm front matter algum**, então todo o cabeçalho é
  novo — mas `tipo_documento` sai idêntico ao do inventário nos 13 (conferi um a um), logo
  é rastreável, não atribuído pelo executor. **O achado 1 não vale para o front matter**;
- **o conflito da auditoria fora da outbox não é desculpa inventada.** Os 8 arquivos já em
  `research/migracao/auditorias/` foram escritos pelo papel `arquiteto` (consta nos `.log.md`),
  que não é papel do fluxo. Nenhum precedente contradiz a recusa do executor em escrever lá;
- **não promoveu claim.** Nenhuma transição canônica, nenhum `estado_epistemico`, e as
  citações a `C-106`, `C-108`, `R-09`, `R-10` saem como o legado as escreve.

## Oportunidades

Registradas na fila, não tratadas aqui:

1. **defeito** — `preparar-linhagem.js`: `PADROES_DECLARACAO` só casa rótulo com
   dois-pontos no início da linha, e erra nas duas direções (falso negativo em cabeçalho
   Markdown e em rótulo no meio da linha; falso positivo em `Validade:`). Atinge as 10
   migrações ainda em `criada`, não só T-021;
2. **defeito** — `preparar-linhagem.js aplicar` gateia proveniência em 16 hex (64 bits) e
   ignora os 64 hex que já estão no pedido de integração;
3. **defeito** — o gerador de tarefas de migração emite, em 11/11 tarefas, um critério de
   aceitação que o papel executor não pode cumprir sem violar o critério vizinho.

## Severidade e efeito

| # | achado | severidade |
|--:|---|---|
| 1 | cabeçalho afirma sobre a origem e erra em 3 de 13 | `substantivo` |
| 2 | gate de proveniência em 64 bits, descrito como SHA-256 | `menor` |
| 3 | critério 3 implicado pelo critério 1 | `menor` |
| 4 | diagnóstico do gerador correto e subdeclarado (11/11) | `observacao` |
| 5 | nome do arquivo de auditoria fora da convenção | `observacao` |

Nenhum `bloqueante`: a conclusão central — fidelidade byte a byte e proveniência dos 13 —
**se sustenta como escrita**, e foi reverificada por ator distinto. O que exige reescrita é
o escopo do critério 4 e a descrição do critério 2. O integrador não pode rebaixar estas
severidades: aceita, devolve, ou escala ao dono.
