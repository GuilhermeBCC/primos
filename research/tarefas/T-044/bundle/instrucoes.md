---
id: bundle:31a567e0-7ab9-47ad-8293-b996240a02fa:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:31a567e0-7ab9-47ad-8293-b996240a02fa
---

# Instrucoes

Oportunidade de origem: `research/oportunidades/OP-032-r-06-tem-duas-causas-materialmente-distintas-ledger-declara-.md` (`OP-032`),
aceita pelo planejador em 2026-08-15. Papel do executor: `agente-cientifico`.

### 1. Objetivo unico e verificavel

Decidir, contra as fontes congeladas em `bundle/arquivos/`, **qual causa a evidencia disponivel
sustenta para `R-06`** — e registrar o limite do que essa evidencia permite afirmar.

O objeto da medicao e a **coluna Motivo** da retratacao, nao o enunciado retratado. `5.38M primos
em 10¹²` continua retratado por este bundle, e nada aqui autoriza reafirma-lo.

O que o repositorio declara hoje, e ja sao **tres** redacoes, nao duas:

| fonte congelada | causa declarada |
|---|---|
| `obsidian/brain/.research/RETRACTIONS.md:9` e `obsidian/brain/REGISTRY.md:225` | **"Fabricado — correto: 3.62M"** |
| `obsidian/brain/README.md:207` | **"Contagem invalida devido a sobreposicao CRT local"**, sobre `5.38M primos **filtrados**` |
| `obsidian/brain/pesquisas/ponte_mat_cs/revisao_completa.md:206` | **"Fabricado — correto: 3.62M (auditado)"** — a palavra `auditado` afirma uma auditoria |

`OP-032` e `P-018` tratam do par *fabricacao x erro de logaritmo*. A terceira redacao
(`README.md`) nomeia um mecanismo diferente dos dois — `sobreposicao CRT local` — e sobre um
objeto diferente: `primos filtrados`, nao `π`. Ela esta no bundle por isso, e nao para confirmar
nenhum lado.

### 2. Escopo — o que esta autorizado

- ler as fontes congeladas em `bundle/arquivos/` e citar delas **verbatim**, com caminho e linha;
- recomputar a aritmetica de `P-018` §2.1-2.2 e de `T-033-resultado` §2.3 e dizer se confere:
  `10⁸/ln(10¹²)`, `10⁸/ln(10⁸)`, `5,38/3,62`, `ln(10¹²)/ln(10⁸)`;
- ler `sonda_rh_janela.cpp` e `sonda_rh_ultra.cpp` — os dois estao congelados no bundle — e
  declarar **qual logaritmo cada um usa, e para que**: se para produzir a contagem, se para o fit
  assintotico, ou se nao usa;
- conferir se as tres redacoes da secao 1 sao mutuamente compativeis, e sobre que objeto cada
  uma fala (`π` numa janela? contagem cumulativa? candidatos sobreviventes de um filtro?);
- **contradizer a secao 6** deste briefing sempre que a fonte congelada disser outra coisa;
- escrever `outbox/resultado.md` e, se houver decisao a pedir, `outbox/propostas.md`.

### 3. O que NAO esta autorizado

- **escrever em `obsidian/`.** A correcao que `OP-032` descreve — uma linha em `RETRACTIONS.md` e
  outra no `REGISTRY` — e ato do dono, e `P-018` §5 ja a pede e esta aguardando desde 02/ago. Voce
  mede; nao enata;
- **promover, retratar ou reclassificar claim.** A barra e `AGENTS.md` §2.5 e quem a atravessa e o
  `revisor-integrador`. Nao mude o rigor nem o estado de `R-06`, de `R-05` nem de nada;
- **reabilitar `5.38M`.** A retratacao vale; o que esta em duvida e a causa;
- **acusar.** "Fabricado" e acusacao de ma conduta. Se a medicao nao a sustenta, o que se conclui e
  que a evidencia disponivel **nao a sustenta** — nao que houve inocencia provada, nem que houve
  culpa. As duas ultrapassam a medicao;
- ler o repositorio fora do bundle, ou escrever fora da `outbox/`. Se faltar fonte, isso e lacuna
  de montagem: registre e pare, nao procure.

### 4. Entradas — o que esta no bundle e para que serve

| arquivo congelado | serve para |
|---|---|
| `obsidian/brain/.research/RETRACTIONS.md` | **o ledger.** Linha 9 e a redacao "Fabricado". 2.593 B, cabe inteiro |
| `obsidian/brain/REGISTRY.md` | linha 225, a segunda copia de "Fabricado", com a coluna Evidencia em `—` |
| `obsidian/brain/README.md` | **a terceira causa declarada.** Linha 207, `sobreposicao CRT local` sobre `primos filtrados` |
| `obsidian/brain/pesquisas/ponte_mat_cs/revisao_completa.md` | linha 206, a redacao que acrescenta `(auditado)` |
| `obsidian/brain/propostas/P-018_higiene_retroativa_R05_R06/PROPOSTA.md` | **a hipotese do erro de logaritmo**, com a aritmetica e o proprio red team dela (§4) |
| `obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_janela.md` | **a origem de `3.62M`** (linha 19, escala 10¹²). Leia a tabela **inteira**: a linha 15, escala 10⁸, mede `π na janela = 5.44M` |
| `obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_ultra.md` | a segunda fonte independente de `3.62M` (linha 17) |
| `obsidian/brain/codigo/pesquisas/ponte_mat_cs/codigo/sonda_rh_janela.cpp` | **o script que produziu aquela tabela.** E onde se le qual logaritmo ele usa e onde |
| `obsidian/brain/codigo/pesquisas/ponte_mat_cs/codigo/sonda_rh_ultra.cpp` | idem, para a segunda tabela |
| `research/tarefas/T-033/outbox/resultado.md` | §2.3: a aritmetica recomputada por outro ator, com as marcas de segunda mao |
| `research/entregas/T-033-revisao-critica.md` (`REV-T-033`) | §2.5: o parecer que nomeou o conflito e gerou `OP-032` |
| `obsidian/brain/.research/STATE.md` | entidade-nucleo |

Os quatro ultimos itens de fonte cientifica (`README.md`, os dois `.cpp` e `resultado_sonda_rh_*`)
entraram **a mao**. O cruzamento automatico do registro nao alcanca nenhum deles: alcancou
so `OP-032`, por titulo. Estao aqui por licao de `OP-027` — em `T-032` o bundle omitiu a entrega
que localizava o artefato e o executor concluiu que ele nao existia.

### 5. Saidas

- **`outbox/resultado.md`** (obrigatoria) — o registro da medicao;
- **`outbox/propostas.md`** (opcional) — se houver decisao a pedir ao dono, use o canal proprio
  (`propor.js`), nao paragrafo dentro do resultado. Em `T-033` tres propostas foram escritas
  dentro do `resultado.md`, a porta `PROPOSTAS_PENDENTES` nunca disparou, e as propostas viraram
  texto que ninguem era obrigado a decidir.

### 6. O que o montador mediu no repositorio, e que voce NAO pode refazer

O criterio de morte manda **localizar o script ou log que produziu `5.38M`**. Isso e varredura do
projeto inteiro, e o unico papel autorizado a percorrer o projeto e o montador
(`montador-contexto` §1). Entao eu varri, e o que segue e **medicao minha**, com o metodo exposto
para voce julgar o quanto ela vale. **Nao e verdade conferida por voce, e nenhum criterio de
aceitacao abaixo te obriga a repeti-la** — foi criterio que obrigava a repetir um negativo mal
fundado que fez nascer `OP-082`.

**Universo.** 7.989 arquivos sob `obsidian/` e `research/`; 380 pulados por extensao binaria
(`.pyc`, `.exe`, `.png`, `.pdf`, ...); **7.609 lidos como texto**. Destes, **261 estao em UTF-16**
(BOM `ff fe`) e foram decodificados explicitamente: `grep` os trata como binarios e os pula em
silencio, que e o defeito de `OP-098`. Um negativo tirado com `grep` puro teria 261 arquivos de
buraco, e 250 deles sao `resultados/` de um lab.

**Padrao A — `5.38` / `5,38` seguido de marcador de milhao**, nas grafias que o corpus usa
(`M`, `milh`, `mi`, `e6`, `E6`, `×10`, `x10`, `*10`, `·10`, `cdot 10`, `times 10`), por licao de
`OP-074` e `OP-093` (lista de termos numa grafia so produz negativo que e propriedade da lista):

| classe de arquivo | ocorrencias | arquivos |
|---|--:|--:|
| **codigo** (`.py .cpp .c .cu .js .h .hpp .sh .ps1 .ipynb`) | **0** | **0** |
| **log / dado** (`.txt .log .out .csv .json .jsonl .tsv`) | 1 | 1 |
| documento (`.md` e outros) | 160 | 98 |

A unica ocorrencia fora de documento e `research/projecoes/graph.json:1218`
(`"claim": "5.38M primos em 10¹²"`) — projecao gerada a partir do `REGISTRY`, texto de ledger
copiado, nao saida de execucao.

**Padrao B — o inteiro cru que um crivo imprimiria.** Um script nao imprime `5.38M`; imprime
`5382417`. Busquei inteiros em `[5.300.000 , 5.460.000]` (±1,5% em torno de `5,38×10⁶`), com e sem
separador, restrito a arquivo de codigo ou log **e** a linha que tambem cite primo/crivo/sieve/
contagem/filtro/`10^12`: **6 ocorrencias em 5 arquivos, nenhuma e contagem de primos em janela.**
Sao `S2=5443953.3` (uma soma), `q_count: 5435850` e `tri_count: 5312120` (contagens de orbitas e
cliques de outro lab), e um vetor de primos pequenos.

**Padrao D — `5.429`** (o valor que `P-018` propoe): 35 ocorrencias, **todas** documentais e todas
descendentes de `P-018` ou de `T-033`. Nenhuma em codigo ou log.

**Arqueologia de Git.** `P-018` §4 afirma *"nao ha historico incremental no git (15 commits; tudo
veio no baseline)"*, e `T-033-resultado` §2.4 marca essa afirmacao como **segunda mao, nao
verificada**. Refiz:

- o repositorio tem hoje **133 commits**, nao 15 — o numero de `P-018` esta velho;
- o baseline (`9110195`, *"Commit inicial"*) e de **2026-07-14**, e `R-06` e de **mai/2026**. Nao
  existe estado versionado anterior ao texto do ledger: a **conclusao estrutural de `P-018`
  continua de pe** mesmo com o numero errado;
- `git log --all -S "5.38M"` da **23 commits**. O mais antigo e o proprio baseline, e ali a string
  ja entra em 7 documentos de ledger e relato (`RETRACTIONS.md`, `REGISTRY.md`, `README.md`,
  `COMPILADO_RESULTADOS_2026.md`, `CONSOLIDADO_PESQUISAS.md`, `descobertas/PESQUISA.md`,
  `revisao_completa.md`) mais `brain.db`, `graph.json` e `index.html`. **Nunca como saida de
  script.** Os outros 22 commits sao de ago/2026 e sao copias de bundle;
- **nenhum `.cpp`, `.py` ou `.js` foi jamais deletado sob `ponte_mat_cs`** em toda a historia. O
  script nao sumiu por remocao versionada.

**O que a varredura NAO cobre, e e limite conhecido:**

1. **o que nunca esteve no repositorio.** Um script rodado e descartado antes de 14/jul/2026 nao
   deixa rastro em lugar nenhum que eu possa varrer. Ausencia aqui e ausencia **de registro**,
   nao ausencia de fato;
2. **`obsidian/data/brain.db`** e binario e ficou fora da leitura textual. Ele e regenerado do
   `REGISTRY` por `rebuild_db.js` (`P-018` §3.6), entao e copia, nao fonte — mas eu **nao** o abri;
3. **arredondamento.** Se o script tivesse impresso `5,3812×10⁶` numa notacao que eu nao previ, o
   padrao A o perderia. O padrao B existe para cobrir isso pelo valor e nao pela grafia, mas so
   alcanca arquivo de codigo ou log com termo de primo na mesma linha.

**Uma leitura que o bundle permite e que nem `OP-032` nem `P-018` nomeiam.** A mesma tabela de
`resultado_sonda_rh_janela.md` que da `3.62M` na linha de `10¹²` (linha 19) da **`5.44M` na linha
de `10⁸`** (linha 15) — valor **medido**, nao calculado. Registro o fato da fonte; **qual e o peso
disso e decisao sua**, e eu nao a tomo.

**O que eu li nos `.cpp`, e voce pode conferir no bundle.** Em `sonda_rh_janela.cpp` a coluna
`pi_janela` vem de `sieve_window(...)` — crivo segmentado — e do tamanho da lista devolvida;
`log()` aparece so nos modelos de fit assintotico (linhas 172-239). Se essa leitura estiver errada,
o arquivo esta congelado no bundle: **contradiga-me e diga onde.**

### 7. Portao de precedencia

**Tema toca claim RETRATADO — e por isso a linha nao esta morta, esta exatamente no lugar.**
`montador-contexto` §2 manda registrar e nao montar quando o tema **ressuscita** uma linha
retratada. Nao e o caso: o objeto desta tarefa e a **coluna Motivo** de `R-06`, e o bundle proibe
(secao 3) reafirmar `5.38M`. Leitura conservadora: nada aqui promove nada.

**Varredura de `RETRACTIONS.md`.** Arquivo de 2.593 B, 21 linhas, **lido inteiro** — o negativo
abaixo e sobre o arquivo todo, nao sobre uma janela. Termos buscados, incluindo os simbolos da
conclusao desta tarefa em toda grafia presente no corpus (unicode, ASCII e LaTeX), por licao de
`OP-074` e `OP-093`:

    R-06, 5.38, 5,38, 5.38M, 3.62, 3,62, 3.62M, Fabricado, fabricad, 10^12, 10¹², 10^{12},
    1e12, 10^8, 10⁸, 1e8, ln(, log(, logaritmo, sonda, sonda_rh, janela, ponte_mat_cs, CRT,
    crt, acelera, filtrad, sobreposi, primorial, P-018, REGISTRY, README, crivo, sieve,
    pi(, π(, var/mean

Resultado: **so a propria linha 9 (`R-06`) casa** os termos do objeto. `10^12`, `1e12`, `10^8`,
`10⁸`, `1e8`, `CRT`, `sonda`, `janela`, `filtrad`, `sobreposi` e `P-018` dao **zero**.

**Adjacencia registrada, para voce nao cruzar:** `RETRACTIONS.md:11` (`R-08`) retrata
*"disp_min = 1-6/π² = 0.3921"* por *"Drift ln(x) + confirmation bias"*, citando
`dispersao_v2.cpp`. E defeito de logaritmo tambem, e e **precedente de que esse erro ja ocorreu
neste corpus** — mas sobre outro objeto (dispersao de gaps, `C-034`), outro script e outra data.
Nao e o mesmo fato, e nao vale como evidencia sobre `R-06`. Registro para que a semelhanca nao
seja lida como confirmacao. Igualmente: `R-04` (linha 7) carrega `β=1.38`, que **nao** tem
relacao com `5.38`.

### 8. Modelo nulo

**Nao se aplica, e a ausencia e deliberada.** `montador-contexto` §4 exige modelo nulo quando a
tarefa propoe **estatistica candidata**. Esta nao propoe nenhuma: a medicao e documental e
aritmetica exata. Nao ha R² a reproduzir por replica de mesma densidade. Se durante a execucao a
tarefa virar estatistica, ela saiu do escopo montado — registre e pare.

### 9. Criterio de morte — pre-registrado, nao negociavel depois de ver o resultado

Vem de `OP-032` e esta no `tarefa.md`. Repetido aqui porque e vinculante, com os tres ramos
explicitos:

> Localizar o script ou log que produziu `5.38M`.
> **(i)** Se ele existir e usar `ln(10¹²)`, a causa **Fabricado fica sustentada** e a oportunidade
> morre. **(ii)** Se usar `ln(10⁸)`, a causa declarada esta errada. **(iii)** Se nao existir
> nenhum dos dois, **nenhuma das causas e sustentavel** e a coluna Motivo deve dizer isso.

O ramo (iii) e um **resultado**, nao uma falha de execucao: fechar por ele e cumprir a tarefa, nao
deixar de cumpri-la. Se voce concluir que a tarefa nao pode ser decidida nem por (i), nem por (ii),
nem por (iii), ai sim e falha pelo criterio de morte — use `--por-criterio-de-morte`.

**Tentativas antes de pivotar: uma.** A varredura do repositorio ja foi feita (secao 6) e voce nao
pode refaze-la. O que resta e leitura das fontes congeladas, e ela decide ou nao decide na
primeira passada. Se nao decidir, isso e a resposta — registre a indecisao e o porque.

### 10. Criterios de aceitacao

1. a entrega cita **verbatim**, com caminho e linha, as **tres** redacoes de causa da secao 1, e
   diz sobre que **objeto** cada uma fala (`π` cumulativo, `π` em janela, candidatos filtrados);
2. a entrega declara qual logaritmo `sonda_rh_janela.cpp` e `sonda_rh_ultra.cpp` usam e **para
   que**, citando a linha do arquivo congelado — ou declara que nao conseguiu ler e por que;
3. a entrega recomputa `10⁸/ln(10¹²)`, `10⁸/ln(10⁸)`, `5,38/3,62` e `ln(10¹²)/ln(10⁸)`, publica os
   valores, e diz se conferem com `P-018` §2.1-2.2 e com `T-033-resultado` §2.3;
4. a entrega diz **por qual ramo do criterio de morte** fechou — (i), (ii) ou (iii) — ou declara
   que nenhum fechou;
5. a entrega **avalia** a varredura da secao 6 em vez de repeti-la: diga se o metodo descrito
   sustenta o negativo que ele reporta, quais dos tres limites declarados voce considera que mais
   pesam, e o que ainda faltaria medir para fechar a questao. Discordar do montador aqui e
   resposta valida e **nao** reprova a entrega;
6. a entrega declara **o que mediu, o que nao mediu, e o limite do que afirma** — inclusive que
   nao promove, nao retrata, nao classifica e nao acusa;
7. nenhuma escrita fora de `outbox/`.

O criterio 5 e a forma que `OP-082` deixou: pedir **medicao e julgamento**, nunca concordancia. Se
a secao 6 estiver errada em algo que voce possa conferir pelo bundle, contradiga-a e diga onde.

### 11. Exclusoes desta montagem, e por que

- **`research/evidencias/brain/R-06/retratacao.md` fica de fora de proposito.** `R-06` esta na fase
  `preparada` em `research/migracao/propriedade.md:168`, e nessa fase o lado autoritativo e
  `obsidian/`. Incluir os dois lados seria **dual-write**, o defeito que esta arquitetura existe
  para impedir. O enunciado e o motivo autoritativos estao em `RETRACTIONS.md:9` e
  `REGISTRY.md:225`, que **estao** no bundle;
- **`research/linhagens/prp/PRP-...-p-018-...md` e `research/linhagens/psq/PSQ-revisao-completa.md`
  ficam de fora pelo mesmo motivo.** Fase `validada` (`propriedade.md:303` e `:206`) — o lado
  autoritativo e `obsidian/`, e os originais estao no bundle;
- **`research/migracao/propriedade.md` foi removido do plano automatico, e nao em silencio.** Ele
  entrou por Wikilink de `MAPEAMENTO-LEGADO.md` e mede hoje **181.935 B** — sozinho, 18,2% do teto
  de 1.000.000 B. Esta e a rota dupla que `OP-103` mede: `OP-095` o tirou da soma do teto alegando
  que *"nao vai para `arquivos/`"*, e por esta segunda rota ele vai. Confirmo `OP-103` como viva na
  ferramenta de hoje. **O teto nao foi o motivo da exclusao** — o bundle fecha em ~250 KB com ou
  sem ele. O motivo e relevancia: o executor nao decide propriedade de entidade nenhuma nesta
  tarefa, e a resolucao de propriedade ja esta feita e provada em `prova-contexto.md`;
- **as demais copias de "Fabricado" ficam de fora**: `COMPILADO_RESULTADOS_2026.md:277`,
  `CONSOLIDADO_PESQUISAS.md:358`, `descobertas/PESQUISA.md:253`, `obsidian/index.html` e
  `obsidian/data/graph.json`. Sao **replicas do mesmo texto de ledger**, e `P-018` §2.3 ja registra
  que *"contagem de documentos nao e evidencia"*. Se voce precisar contar as replicas para alguma
  afirmacao, **nao conte** — declare que o bundle nao te deu o universo delas. Sao 9 segundo
  `P-018`; eu nao reconferi esse numero;
- `obsidian/data/brain.db` nao entrou: e binario, `montar-contexto.js` recusa nao-UTF-8
  (`INVALID_TEXT`), e ele e regenerado do `REGISTRY` — copia, nao fonte. Declarado tambem na
  secao 6 como limite da varredura.

### 12. Nota de montagem — a fonte legada mudou enquanto eu montava

`obsidian/brain/REGISTRY.md` foi reescrito **durante esta montagem**: o `build` recusou com
`HASH_MISMATCH` porque o digest que eu tinha congelado minutos antes ja nao era o do arquivo vivo.
Refiz o plano e recongelei sobre os bytes atuais.

Isto **nao e corrupcao** e nao invalida nada. `montador-contexto` §1: na fase `legado` o
`Hash legado` e marco de quando o snapshot foi tomado, nao invariante vivo — a entidade muda por
rotina no repositorio antigo, e a integridade do bundle vem do digest que a montagem registra, que
esta em `prova-contexto.md`.

O que voce precisa saber, e por que registro em vez de calar:

- a mudanca foi na linha de **`C-081`** (retratacao pendente de rito por `OP-105`), objeto que **nao
  toca `R-06`**. Conferi: a linha 225 (`R-06`) nao mudou, e a coluna Evidencia dela continua `—`;
- o `REGISTRY.md` congelado no seu bundle e um **retrato de 2026-08-16**, nao um invariante. Se voce
  precisar afirmar algo sobre o estado *atual* do registro, marque como retrato datado;
- ha atividade concorrente no repositorio nesta janela. Se alguma fonte sua parecer inconsistente
  com outra, isso e candidato a oportunidade, nao conserto seu.
