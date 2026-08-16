---
id: bundle:79092394-dc62-490f-a0ec-3f7fa68153f2:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:79092394-dc62-490f-a0ec-3f7fa68153f2
---

# Instrucoes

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

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
