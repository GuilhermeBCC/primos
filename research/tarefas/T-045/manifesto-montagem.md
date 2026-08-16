---
id: montagem:T-045:3ac4dff0-61a5-44d4-b4ee-15e69d36d15d
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-16
atualizado_em: 2026-08-16
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-045
papel: agente-cientifico
tarefa_sha256: 5fe621d012247e531cbb90a80d1b3e0e5e964639e4c2ee9e5c2a9e300178ded5
outbox: [resultado.md]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-045

## Instrucoes

Oportunidade de origem: `research/oportunidades/OP-053-resumo-do-registry-declara-c-013-retratado-por-r-10-mas-a-r-.md`
(`OP-053`), aceita pelo planejador em 2026-08-15. Papel do executor: `agente-cientifico`.

### 1. Objetivo unico e verificavel

Decidir, contra as fontes congeladas em `bundle/arquivos/`, **se o ledger de retratacoes
sustenta a afirmacao de que `C-013` foi retratado por `R-10`** — e, se nao sustenta, qual das
tres saidas de `OP-053` a evidencia congelada autoriza.

O objeto e **bibliografico**: existe, ou nao existe, registro de retratacao para `C-013`. Nao e
a ciencia do `0.894`. Voce nao mede `θ_EC`, nao roda nada, e nao decide se `0.894` esta certo.

As quatro linhas em disputa, todas no bundle:

| fonte congelada | o que declara |
|---|---|
| `obsidian/brain/REGISTRY.md:22` | *"Claims retratados: **C-012, C-013** (R-09, R-10)"* |
| `obsidian/brain/REGISTRY.md:229` (§3) | `R-10 \| "θ_S1=0.363 confirma GRH via soma convergente" \| 17/mai \| Artefato: residual S1(X)-S1(Xmax) decai por construcao \| m2_generic_run.cpp` |
| `obsidian/brain/.research/RETRACTIONS.md:15` | a mesma linha de `R-10`, no ledger append-only |
| `obsidian/brain/REGISTRY.md:101` | `C-013 \| θ_EC(Σa_p/√p, detrend linear) = 0.894 \| ⚠️ \| Drift residual e logaritmico \| 14/mai` |

A comparacao que `OP-053` propoe: `R-09` cita `C-012` na coluna Evidencia, `R-04` cita `C-004`,
`R-03` cita `C-046`. `R-10` cita **so** `m2_generic_run.cpp`.

**Uma quinta linha, que `OP-053` nao nomeia e que o bundle traz de proposito.**
`obsidian/brain/fronteiras/F-02_curvas_elipticas.md` declara `C-013` retratado em **dois**
lugares — o campo `retracted: [C-012, C-013]` do cabecalho (linha 7) e a linha 30, riscada:
*"~~[C-013]~~ 'θ_EC = 0.894 mede GRH' — RETRATADO. Valor reflete variancia trivial de random
walk, nao estrutura espectral."* (o legado escreve o alvo como wikilink de colchete duplo; aqui em colchete simples, para a citacao nao criar referencia) Entao a afirmacao de retratacao **nao esta so no resumo do
`REGISTRY`**, como `OP-053` supoe: esta em dois documentos. Nenhum dos dois nomeia `R-10` ao
lado de `C-013`, e o enunciado que `F-02` risca (*"θ_EC = 0.894 mede GRH"*) **nao e o mesmo**
que o `REGISTRY:101` registra (*"θ_EC(Σa_p/√p, detrend linear) = 0.894"*). Isso muda o mapa da
tarefa e voce tem de tratar: a premissa *"so o resumo afirma"* pode ser falsa.

### 2. Escopo — o que esta autorizado

- ler as fontes congeladas em `bundle/arquivos/` e citar delas **verbatim**, com caminho e
  linha;
- ler a **coluna de referencia e o enunciado das 13 retratacoes** (`R-01`..`R-13`) nos **dois**
  lugares onde elas moram — `RETRACTIONS.md` e `REGISTRY.md` §3 — e dizer se as duas copias
  concordam entre si linha a linha. As duas estao inteiras no bundle;
- responder as duas perguntas literais do criterio de morte: (a) `R-10` menciona `C-013` em
  **algum** campo, ou o enunciado dela e o de `C-013` sob outra redacao? (b) alguma das 13
  menciona `θ_EC`, `0.894` ou `detrend linear`?
- ler `m2_generic_run.cpp` e `m2_ec_psiE.cpp` e declarar **o que cada um calcula e imprime**,
  citando a linha. Os dois estao congelados;
- ler os quatro documentos de resultado `m2_ec` (14/mai, 16/mai, 17/mai, 17/mai-v2) e dizer
  **qual documento se declara base de qual claim**, verbatim;
- comparar as tres redacoes do enunciado de `C-013` que o bundle contem (`REGISTRY:101`,
  `F-02:30`, e a do `OP-053`) e dizer se sao o mesmo enunciado;
- **contradizer a secao 6 deste briefing** sempre que a fonte congelada disser outra coisa;
- escrever `outbox/resultado.md` e, se houver decisao a pedir ao dono, `outbox/propostas.md`.

### 3. O que NAO esta autorizado

- **escrever em `obsidian/`.** As tres saidas de `OP-053` sao edicoes no legado, e edicao no
  legado e ato do dono. Voce mede e diz qual saida a evidencia autoriza; nao a executa;
- **promover, retratar ou reclassificar claim.** A barra e `AGENTS.md` §2.5 e quem a atravessa
  e o `revisor-integrador`. Nao mude o estado de `C-013`, de `C-012`, de `R-10` nem de nada;
- **reabilitar `0.894` como medicao valida de GRH.** Se voce concluir que falta registro de
  retratacao, isso e afirmacao sobre o **ledger**, nao sobre a fisica. Ausencia de retratacao
  registrada nao e evidencia de que o valor esta certo, e o inverso tambem nao vale;
- **decidir a pergunta de `T-049`.** `T-049` (estado `criada`, no bundle) trata da **coluna
  Evidencia** da mesma linha 101: se *"Drift residual e logaritmico"* substitui ou convive com
  `0.894`. E tarefa irma, com criterio de morte proprio. Se a sua leitura tocar nisso, **diga
  que tocou e pare ali** — registrar a adjacencia e certo, decidir por ela nao;
- **escolher entre as opcoes A/B/C de `T-033` §3.8.** Aquela escolha e do dono e esta pendente
  desde 14/ago. `OP-053` e mais estreita: ela pergunta se o **registro** existe;
- **acusar.** Se o registro faltar, o que se conclui e que o registro falta — nao que alguem
  fabricou retratacao;
- ler o repositorio fora do bundle, ou escrever fora da `outbox/`. Se faltar fonte, isso e
  lacuna de montagem: registre e pare, nao procure.

### 4. Entradas — o que esta no bundle e para que serve

| arquivo congelado | serve para |
|---|---|
| `obsidian/brain/.research/RETRACTIONS.md` | **o ledger.** 2.593 B, 22 linhas, cabe inteiro. `R-09` na linha 14, `R-10` na 15 |
| `obsidian/brain/REGISTRY.md` | linha 22 (o resumo), linha 100 (`C-012`), linha 101 (`C-013`), linha 110 (`C-108`), §3 inteira (linhas 216-237), linha 249 (`§4` item 8) |
| `obsidian/brain/fronteiras/F-02_curvas_elipticas.md` | **a quinta linha da secao 1**: `retracted:` no cabecalho e o enunciado riscado, em outra redacao |
| `obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_generic_run.cpp` | **a referencia que `R-10` cita.** Le nele o que ele calcula: ha `θ_S1` **e** `θ_S2`, e a linha 182 rotula `S2 = Σ a_p/√p [detrend linear]` |
| `obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp` | a linha 288 imprime `θ_EC (Σa_p/√p, ANTIGO): 0.894 (era soma ERRADA!)` — o instrumento chamando o `0.894` de errado |
| `obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` | o programa que o documento de 16/mai nomeia como produtor do `0.894` |
| `.../resultados/resultados_m2_ec_2026-05-14.md` | onde `0.894` aparece primeiro, com a data que `REGISTRY:101` carrega |
| `.../resultados/resultados_m2_ec_2026-05-16.md` | declara-se *"Documento base para o claim C-012"*; tambem contem `0.894` |
| `.../resultados/resultados_m2_ec_logdetrend_2026-05-17.md` | declara-se *"Documento base para o claim C-013"* — e o numero dele e `θ_LOG = 0.547`, nao `0.894` |
| `.../resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md` | a v2 da mesma data |
| `obsidian/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md` | a evidencia de `C-108`; a linha 42-43 fala do detrend *"como no R-10"* e diz ser *"a mesma obstrucao estrutural do R-09/R-10"* |
| `obsidian/labs/curvas_elipticas_schoof/resultados/auditoria_m2_ec_2026-05-19.md` | a auditoria de 19/mai que `OP-033` cita |
| `research/tarefas/T-033/outbox/resultado.md` | **§3.7** (por que a ligacao de `C-013` e mais fraca que a de `C-012`) e **§3.8** (as tres opcoes do dono) |
| `research/entregas/T-033-revisao-critica.md` | o parecer sobre aquela entrega |
| `research/oportunidades/OP-053-...md` | a sua oportunidade de origem, com as tres saidas |
| `research/oportunidades/OP-033-...md` | a oportunidade **encerrada** de onde `OP-053` nasceu; a secao `Decisao` traz a varredura das 13 e os dois falso-positivos que o autor confessa |
| `research/oportunidades/OP-057-...md` | a outra metade de `OP-033`, sobre a coluna Evidencia — a que virou `T-049` |
| `research/tarefas/T-049/tarefa.md` | **a fronteira da sua tarefa.** Leia para saber o que **nao** decidir |
| `obsidian/brain/.research/STATE.md` | entidade-nucleo |

Os itens de `F-02` em diante entraram **a mao**. O cruzamento automatico do registro nao
alcancou nenhum deles. Estao aqui pela licao de `OP-027` — em `T-032` o bundle omitiu a entrega
que localizava o artefato e o executor concluiu que ele nao existia.

### 5. Saidas

- **`outbox/resultado.md`** (obrigatoria) — o registro da medicao;
- **`outbox/propostas.md`** (opcional) — se houver decisao a pedir ao dono, use o canal proprio
  (`propor.js`), nao paragrafo dentro do resultado. Em `T-033` tres propostas foram escritas
  dentro do `resultado.md`, a porta `PROPOSTAS_PENDENTES` nunca disparou, e as propostas viraram
  texto que ninguem era obrigado a decidir.

### 6. O que o montador mediu no repositorio, e que voce NAO pode refazer

O que segue e **medicao minha**, com o metodo exposto para voce julgar o quanto ela vale. **Nao
e verdade conferida por voce, e nenhum criterio de aceitacao abaixo te obriga a repeti-la nem a
concordar com ela** — foi criterio que obrigava a repetir um negativo mal fundado que fez nascer
`OP-082`.

**O que voce PODE refazer, e deve:** as duas perguntas do criterio de morte sao sobre as 13
linhas de retratacao, e as 13 estao no bundle, nos dois lugares. Faca essa leitura voce mesmo. A
varredura abaixo e redundante de proposito: se ela discordar da sua leitura, a sua leitura das
fontes congeladas manda.

**Varredura dos dois ledgers.** `RETRACTIONS.md` inteiro (22 linhas) e `REGISTRY.md` §3 (linhas
216-237). Termos dobrados em unicode, ASCII e LaTeX por licao de `OP-074` e `OP-093` — lista
numa grafia so produz negativo que e propriedade da lista, nao do arquivo:

| termo (todas as grafias buscadas) | em `RETRACTIONS.md` | em `REGISTRY` §3 |
|---|--:|--:|
| `C-013` | **0** | **0** |
| `θ_EC` / `theta_EC` / `\theta_{EC}` / `θ_{EC}` | **0** | **0** |
| `0.894` / `0,894` | **0** | **0** |
| `detrend linear` / `linear detrend` / `Linear (μ·π)` | **0** | **0** |
| `detrend` (qualquer, sem qualificador) | **0** | **0** |
| `C-012` | 1 | 1 |
| `R-09` / `R-10` | 1 / 1 | 1 / 1 |
| `0.363` (o enunciado de `R-10`) | 1 | 1 |
| `Σa_p/√p` (unicode, ASCII e LaTeX) | 1 | 1 |
| `m2_generic_run` | 2 | 2 |

Os dois arquivos dao **contagens identicas em todos os termos**, o que e consistente com serem
duas copias do mesmo ledger — mas **contagem igual nao prova texto igual**, e a comparacao linha
a linha das 13 e sua, nao minha.

**Varredura do repositorio inteiro**, para responder onde mais estes simbolos vivem. Universo:
**8.076 arquivos** sob `obsidian/` e `research/`; **384 pulados** por extensao binaria; **7.692
lidos como texto**, dos quais **261 estao em UTF-16** e foram decodificados explicitamente —
`grep` os trata como binarios e os pula em silencio, que e o defeito de `OP-098`:

| padrao | ocorrencias | arquivos |
|---|--:|--:|
| `θ_EC` em toda grafia | 570 | 137 |
| `0.894` / `0,894` | 368 | 113 |
| `detrend linear` em toda grafia | 184 | 101 |

**O que a varredura NAO cobre, e e limite conhecido:**

1. **grafia que eu nao previ.** Se algum documento escrever o simbolo de um quarto jeito, o
   negativo do quadro acima o perde. Cobri unicode, ASCII e LaTeX porque foram as tres que
   `OP-074` e `OP-093` mediram no corpus; nao provei que sao todas;
2. **`obsidian/data/brain.db`** e binario e ficou fora da leitura textual. Ele e regenerado do
   `REGISTRY`, entao e copia, nao fonte — mas eu **nao** o abri;
3. **sinonimo semantico.** Uma retratacao poderia derrubar `C-013` **sem** nomear nenhum dos
   quatro termos, descrevendo o mesmo objeto por outras palavras. Isso e leitura de enunciado,
   nao busca de string, e e exatamente o que o criterio de morte manda **voce** fazer.

**Um fato que nem `OP-053` nem `OP-033` nomeiam, e que eu achei ao localizar as fontes.**
`m2_generic_run.cpp` — o arquivo que `R-10` cita como referencia — calcula **duas** estatisticas
e imprime as duas no mesmo quadro final: `θ_S1` (linha 180) e `θ_S2` (linha 183), sendo que a
linha 182 rotula `S2` como `Σ a_p/√p [detrend linear]`. Esse rotulo e, palavra por palavra, o
objeto do enunciado de `C-013` no `REGISTRY:101`. **Registro o fato da fonte; o que ele decide,
se e que decide algo, e seu.** Duas leituras opostas cabem no mesmo fato — que a referencia de
`R-10` alcanca `C-013` por conter o calculo dele (saida 1 de `OP-053`), ou que conter o calculo
nao e retratar o claim, porque o enunciado retratado por `R-10` continua sendo outro (saidas 2 e
3). Eu nao escolho entre elas.

### 7. Portao de precedencia

**Tema toca claim declarado RETRATADO — e por isso a montagem prossegue, nao para.**
`montador-contexto` §2 manda registrar e nao montar quando o tema **ressuscita** uma linha morta.
Nao e o caso: o objeto e a **existencia do registro de retratacao**, e a secao 3 proibe
explicitamente reabilitar `0.894`. Leitura conservadora — a que nao promove: se a tarefa
concluir que falta retratacao registrada, isso **nao** devolve `C-013` a vida; devolve o ledger
a uma pendencia que o dono decide.

**Adjacencias registradas, para voce nao cruzar:**

- **`R-09` (linha 14 / 228) nao e `R-10`.** `R-09` retrata *"Σa_p/√p e soma correta para M₂ EC"*
  e cita `C-012`. O simbolo `Σa_p/√p` aparece nas duas historias e e a colisao mais provavel
  desta tarefa. `R-09` ja esta aplicada a `C-012` (linha 100, riscada, `❌ R-09`) — nao a
  reaproveite para `C-013`;
- **`C-108` (linha 110) e `✅` e diz *"Explica R-09/R-10"*.** E o **sucessor**, nao o retratador:
  `T-033` §3.8 registra que a relacao e a mesma de `R-07`→`C-051`. Nao o leia como evidencia de
  que `C-013` caiu;
- **`REGISTRY:249`** (`§4`, item 8) risca *"M₂ EC: detrend logaritmico + escala 10¹⁰"* com
  `❌ RETRATADO`. Isso e **proximo passo abandonado**, nao retratacao de claim, e o metodo que
  ele nomeia (**logaritmico**) nao e o de `C-013` (**linear**). Nao conte como 14ª retratacao;
- **`R-12`/`C-044` e `R-07`/`C-051`** sao os dois casos em que a coluna de referencia **nao**
  significa "claim retratado" — `OP-033` §Decisao os documenta como falso-positivos confessados.
  Leia essa secao antes de concluir por contagem de colunas;
- **`RETRACTIONS.md:19`** diz *"REGRA: Para adicionar, APENAS adicionar nova linha no final.
  NUNCA editar linhas existentes."* A saida (1) de `OP-053` — acrescentar `C-013` a coluna de
  referencia de `R-10` — **e edicao de linha existente**. Se voce recomendar (1), diga como ela
  convive com essa regra, ou diga que nao convive.

### 8. Modelo nulo

**Nao se aplica, e a ausencia e deliberada.** `montador-contexto` §4 exige modelo nulo quando a
tarefa propoe **estatistica candidata**. Esta nao propoe nenhuma: a medicao e documental. Nao ha
R² a reproduzir por replica de mesma densidade. Se durante a execucao a tarefa virar estatistica,
ela saiu do escopo montado — registre e pare.

### 9. Criterio de morte — pre-registrado, nao negociavel depois de ver o resultado

Vem de `OP-053` e esta no `tarefa.md`. Repetido aqui porque e vinculante:

> Ler a coluna de referencia das 13 retracoes e o enunciado de cada uma. Se `R-10` mencionar
> `C-013` em qualquer campo, ou se seu enunciado for o de `C-013` sob outra redacao, esta
> oportunidade **morre** como erro de leitura e o conserto e a saida **(1)**.
> Se, alem disso, nenhuma das 13 mencionar `θ_EC`, `0.894` ou `detrend linear`, entao nenhuma
> retrata `C-013` e a saida e **(2)** ou **(3)** — e a escolha entre elas depende de o `0.894`
> estar ou nao derrubado, **que e medicao e nao bibliografia**.

As tres saidas, de `OP-053`:

1. `R-10` cobre `C-013` e a coluna de referencia esta incompleta — conserto: acrescentar `C-013`
   ali, e entao marcar o claim;
2. `R-10` **nao** cobre `C-013` e falta retratacao propria — conserto: registrar `R-14`;
3. `C-013` nao esta retratado e o resumo e que erra — conserto: tirar `C-013` da linha 22.

**A clausula final e uma barreira, e ela e do seu escopo.** A escolha entre (2) e (3) depende de
`0.894` estar derrubado, e isso e **medicao**, que esta fora desta tarefa (secao 3). Entao
fechar em *"e (2) ou (3), e o bundle nao me da como escolher"* **e um resultado**, nao uma falha
— desde que voce diga o que **falta** para escolher e quem pode produzi-lo. Morrer pelo criterio
(`--por-criterio-de-morte`) e o caso em que voce nao consegue nem responder as duas perguntas
literais.

**Tentativas antes de pivotar: uma.** As fontes estao congeladas e a leitura decide ou nao decide
na primeira passada. Se nao decidir, isso e a resposta — registre a indecisao e o porque.

### 10. Criterios de aceitacao

1. a entrega responde, com caminho e linha, as **duas perguntas literais** do criterio de morte:
   `R-10` menciona `C-013` em algum campo? alguma das 13 menciona `θ_EC`, `0.894` ou `detrend
   linear`?
2. a entrega compara as **13 retratacoes nos dois lugares** (`RETRACTIONS.md` e `REGISTRY` §3) e
   diz se as duas copias concordam — ou declara que nao conseguiu comparar e por que;
3. a entrega cita **verbatim** as tres redacoes do enunciado de `C-013` que o bundle contem
   (`REGISTRY:101`, `F-02:30`, `OP-053`) e diz se sao o mesmo enunciado;
4. a entrega declara o que `m2_generic_run.cpp` calcula e imprime, citando a linha do arquivo
   congelado — ou declara que nao conseguiu ler e por que;
5. a entrega diz **por qual saida** de `OP-053` a evidencia congelada fecha — (1), (2), (3), ou
   "(2) ou (3) sem meio de escolher" — e, nos dois ultimos casos, o que faltaria medir e quem
   pode medir;
6. a entrega **avalia** a varredura da secao 6 em vez de repeti-la: diga se o metodo sustenta o
   negativo que reporta, qual dos tres limites declarados mais pesa, e o que ainda faltaria.
   Discordar do montador aqui e resposta valida e **nao** reprova a entrega;
7. a entrega declara **o que mediu, o que nao mediu, e o limite do que afirma** — inclusive que
   nao promove, nao retrata, nao classifica, nao acusa, e que nao decidiu a pergunta de `T-049`
   nem a escolha A/B/C de `T-033` §3.8;
8. nenhuma escrita fora de `outbox/`.

O criterio 6 e a forma que `OP-082` deixou: pedir **medicao e julgamento**, nunca concordancia.
Se a secao 6 estiver errada em algo que voce possa conferir pelo bundle, contradiga-a e diga
onde.

### 11. Exclusoes desta montagem, e por que

- **as copias em `obsidian/labs/curvas_elipticas_schoof/codigo/` ficam de fora.** Os cinco `.cpp`
  existem em dois caminhos e eu **comparei byte a byte** (`cmp`): os cinco pares sao
  **identicos**. Congelei o caminho de `obsidian/brain/codigo/...` porque e o que a arvore
  `pesquisas/primos_curva_eliptica` acompanha, e a duplicata nao acrescenta informacao. Se voce
  precisar afirmar algo sobre a duplicacao em si, **nao a afirme pelo bundle** — ele so te deu
  um lado;
- **`research/linhagens/psq/PSQ-resultados-m2-ec-*.md` e `research/linhagens/ces/*` ficam de
  fora.** Fase `validada`/`preparada` em `research/migracao/propriedade.md` — nessas fases o
  lado autoritativo e `obsidian/`, e os originais **estao** no bundle. Incluir os dois lados
  seria **dual-write**, o defeito que esta arquitetura existe para impedir;
- **`research/migracao/propriedade.md` foi removido do plano automatico, e nao em silencio.**
  Ele entrou por Wikilink de `MAPEAMENTO-LEGADO.md` e mede **181.935 B**. Esta e a rota dupla
  que `OP-103` mede, e eu a confirmo viva na ferramenta de hoje: `OP-095` o tirou da soma do
  teto alegando que *"nao vai para `arquivos/`"*, e por esta segunda rota ele vai. **O teto NAO
  foi o motivo** — o bundle fecha com folga larga. O motivo e relevancia: voce nao decide
  propriedade de entidade nenhuma nesta tarefa, e a resolucao ja esta feita e provada em
  `prova-contexto.md`;
- **os 137 arquivos que citam `θ_EC` e os 113 que citam `0.894` nao entraram.** Sao, na maioria,
  `.txt` de saida de execucao de um lab de 2026-05, e replicas documentais. Se voce precisar
  **contar** onde o simbolo aparece, **nao conte pelo bundle** — declare que o bundle nao te deu
  esse universo, e use os numeros da secao 6 como medicao minha, com os limites que ela declara;
- **`obsidian/data/brain.db`** nao entrou: binario, `montar-contexto.js` recusa nao-UTF-8
  (`INVALID_TEXT`), e e regenerado do `REGISTRY` — copia, nao fonte.

### 12. Nota de montagem

`obsidian/brain/REGISTRY.md` e legado **vivo** e o repositorio tem autocommit em curso: em
`T-044` o arquivo foi reescrito entre o `plan` e o `build` e derrubou a montagem inteira
(`OP-113`). O `REGISTRY.md` congelado no seu bundle e um **retrato datado de 2026-08-16**, nao um
invariante. Se voce precisar afirmar algo sobre o estado *atual* do registro, marque como retrato
datado. A integridade do que voce recebeu vem do digest em `prova-contexto.md`, nao do
`Hash legado` do manifesto de propriedade (`montador-contexto` §1).

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | obsidian/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | obsidian/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | obsidian/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | b274433a52faf0287502589110bd62195d53d41f9213a58994ff5616600b31e6 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 23f69c66722dd48d5975bbafaa75b65d025ebcdee570c502ff45e44519853734 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | e4a3bcc33b141fed052591eee9fa92c9c51e83b395a6568c05db92837581d9f4 | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | e2d66730edf54ef9185202e6aa46b9d3a3ffc1d22dd5f70ba75e28917caea0f1 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | bda68d6995a32d8af2aef074bed80ca0511d4bb70dbaf75500b43624fa8f1f46 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 4f9f9dfd6a6da2c085c98371cd6ff4dcaabbe09b7d75030c6ec4df9cc62eaf49 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| LEG-F-02-CURVAS-ELIPTICAS | obsidian/brain/fronteiras/F-02_curvas_elipticas.md | 9dc44baf573f0e3f93f9629ced987ba9234aee10eedcf5d12e99744df9d67ae7 | quinta linha: cabecalho retracted: [C-012, C-013] e a linha 30 riscada, em outra redacao do enunciado |
| LEG-PCE-M2-GENERIC-RUN-CPP | obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_generic_run.cpp | fa48294e73e699f0bce0da6edc6fd9f0acad837631d379946d37912dc5c1ce7c | a referencia que R-10 cita; calcula theta_S1 e theta_S2, e rotula S2 como Sigma a_p/sqrt p [detrend linear] na linha 182 |
| LEG-PCE-M2-EC-PSIE-CPP | obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | b8b6ea9a7fea1113e893452096dfabfbfa4953be4da0093b7c819e30b45383ab | linha 288: imprime theta_EC (Sigma a_p/sqrt p, ANTIGO): 0.894 (era soma ERRADA!) |
| LEG-PCE-M2-EC-FAST-CPP | obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | o programa que o documento de 16/mai nomeia como produtor do 0.894 |
| PSQ-RESULTADOS-M2-EC-2026-05-14 | obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md | 3bcd27e773f61a61513d76a78b0ad639e151c5a6ae16daa219c0739edc8fd9c8 | onde 0.894 aparece primeiro, com a data que REGISTRY:101 carrega |
| PSQ-RESULTADOS-M2-EC-2026-05-16 | obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | 26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae | declara-se Documento base para o claim C-012; tambem contem 0.894 |
| PSQ-RESULTADOS-M2-EC-LOGDETREND-2026-05-17 | obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md | d0eaecbc0d3ef217b76c504c9edc4b7449298f9b0f2440013981a95a9eb2e3d3 | declara-se Documento base para o claim C-013, e o numero dele e theta_LOG = 0.547 |
| PSQ-RESULTADOS-M2-EC-LOGDETREND-V2-2026-05-17 | obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md | a05e0051a470d48a2ed6c5e44b0b6802a0500fad8fe10caa23a03d6fe16eda1a | a v2 da mesma data |
| CES-VERIFY-R09-WALL-RESULTADO | obsidian/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md | 62a1e2b203458f32eda4da9353ba8fad22d19d2571914f088ab53e36cef34549 | evidencia de C-108; linhas 42-43 falam do detrend como no R-10 e da mesma obstrucao R-09/R-10 |
| CES-AUDITORIA-M2-EC-2026-05-19 | obsidian/labs/curvas_elipticas_schoof/resultados/auditoria_m2_ec_2026-05-19.md | 9d129774652b196561bc01164374e3aab8cd1ec7229d35adba1e156379819dfe | a auditoria de 19/mai que OP-033 cita |
| T-033-resultado | research/tarefas/T-033/outbox/resultado.md | bd8c7c80886d79e531907f41bc9e5468118507f00ca6adc910565b4080c5d966 | secao 3.7 (a ligacao de C-013 e mais fraca) e secao 3.8 (as tres opcoes do dono) |
| REV-T-033 | research/entregas/T-033-revisao-critica.md | 3ab7a20cf930f2815938f2a5aab6a5321007b5ef61105325b5359e4cf692a510 | o parecer sobre aquela entrega |
| OP-053 | research/oportunidades/OP-053-resumo-do-registry-declara-c-013-retratado-por-r-10-mas-a-r-.md | a988c3ff40514ac32c56d4a4634da8a971f0295f790ff0c04e6f259e6d7391f2 | oportunidade de origem, com as tres saidas e o criterio de morte |
| OP-033 | research/oportunidades/OP-033-registry-linha-101-c-013-e-incoerente-com-seu-proprio-docume.md | d6c5bc63fdec1efaac2157974ef0f8ac12a8eb0c8e741ba493ba118cd9b6e646 | a oportunidade encerrada de onde OP-053 nasceu; a secao Decisao traz a varredura das 13 e os dois falso-positivos confessados |
| OP-057 | research/oportunidades/OP-057-linha-101-do-registry-cita-como-evidencia-o-achado-que-inval.md | da1273a4cf74657d10d8fe5006814f9417f82634739c324a06689bc2f6b68366 | a outra metade de OP-033, sobre a coluna Evidencia; virou T-049 |
| T-049 | research/tarefas/T-049/tarefa.md | 4ca18c6c7df28a9ff18ce48af4b76a91e623bb9a77277a949beea747377d063d | a fronteira da tarefa: o que NAO decidir |

## Exclusoes

| caminho | motivo |
|---|---|
| research/migracao/propriedade.md | removido do plano automatico: 181.935 B por rota dupla (OP-103 confirmada viva na ferramenta de hoje); irrelevante para esta medicao. O teto NAO foi o motivo - ver Instrucoes secao 11 |
| obsidian/labs/curvas_elipticas_schoof/codigo/m2_generic_run.cpp | copia byte a byte identica (cmp) da que esta no bundle sob obsidian/brain/codigo/...; duplicata nao acrescenta informacao |
| obsidian/labs/curvas_elipticas_schoof/codigo/m2_ec_psiE.cpp | copia byte a byte identica (cmp) da congelada |
| obsidian/labs/curvas_elipticas_schoof/codigo/m2_ec_fast.cpp | copia byte a byte identica (cmp) da congelada |
| obsidian/labs/curvas_elipticas_schoof/codigo/m2_ec_detrended.cpp | copia byte a byte identica; nao citada por R-09 nem R-10 |
| obsidian/labs/curvas_elipticas_schoof/codigo/m2_ec_logdetrend.cpp | copia byte a byte identica; metodo logaritmico, que nao e o de C-013 |
| obsidian/labs/curvas_elipticas_schoof/resultados/resultados_m2_ec_2026-05-14.md | segunda copia do resultado de 14/mai ja congelado por obsidian/brain/pesquisas/... |
| obsidian/labs/curvas_elipticas_schoof/resultados/resultados_m2_ec_2026-05-16.md | segunda copia do resultado de 16/mai ja congelado |
| research/linhagens/psq/PSQ-resultados-m2-ec-2026-05-14.md | fase validada em propriedade.md; lado autoritativo e obsidian/. Incluir os dois lados seria dual-write |
| research/linhagens/psq/PSQ-resultados-m2-ec-2026-05-16.md | fase validada; lado autoritativo e obsidian/. O original esta no bundle |
| research/linhagens/psq/PSQ-resultados-m2-ec-logdetrend-2026-05-17.md | fase validada; lado autoritativo e obsidian/. O original esta no bundle |
| research/linhagens/psq/PSQ-resultados-m2-ec-logdetrend-v2-2026-05-17.md | fase validada; lado autoritativo e obsidian/. O original esta no bundle |
| research/linhagens/ces/CES-verify-r09-wall-resultado.md | fase preparada; lado autoritativo e obsidian/. O original esta no bundle |
| research/linhagens/ces/CES-auditoria-m2-ec-2026-05-19.md | fase preparada; lado autoritativo e obsidian/. O original esta no bundle |
| obsidian/data/brain.db | binario; montar-contexto.js recusa nao-UTF-8 (INVALID_TEXT). Regenerado do REGISTRY: copia, nao fonte. Declarado como limite da varredura na secao 6 |
| os 137 arquivos com theta_EC e os 113 com 0.894 (secao 6) | saidas .txt de execucao de lab e replicas documentais; nao sao o ledger. O bundle NAO da o universo delas - ver Instrucoes secao 11 |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-053-resumo-do-registry-declara-c-013-retratado-por-r-10-mas-a-r-.md | C-013, R-10 | titulo | OP-053 - resumo do REGISTRY declara C-013 retratado por R-10, mas a R-10 retrata outra frase e nao o cita |
| research/oportunidades/OP-033-registry-linha-101-c-013-e-incoerente-com-seu-proprio-docume.md | C-013 | titulo | OP-033 (encerrada) - REGISTRY linha 101 (C-013) e incoerente com seu proprio documento-base |
| research/oportunidades/OP-057-linha-101-do-registry-cita-como-evidencia-o-achado-que-inval.md | C-013 | titulo | OP-057 (em_tarefa, virou T-049) - linha 101 cita como evidencia o achado que invalida o metodo do proprio valor |
| research/tarefas/T-049/tarefa.md | C-013 | busca por 0.894 e detrend linear | T-049 (criada) - tarefa irma sobre a coluna Evidencia da MESMA linha 101 |
| research/tarefas/T-033/outbox/resultado.md | C-012, C-013, R-09, R-10 | busca por 0.894 e detrend linear | T-033-resultado secao 3.7 e 3.8 - as tres opcoes A/B/C instruidas ao dono, pendentes desde 14/ago |
