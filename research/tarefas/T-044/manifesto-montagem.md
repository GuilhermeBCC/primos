---
id: montagem:T-044:fa7c20ab-5d3c-4134-b285-9dfc8ef448c8
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-16
atualizado_em: 2026-08-16
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-044
papel: agente-cientifico
tarefa_sha256: 616d9b09a775f24c7519de52fcf325580f0914476efa2822085a2f60799204e0
outbox: [resultado.md]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-044

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | obsidian/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | obsidian/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | obsidian/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| PRP-PROPOSTAS-P-018-HIGIENE-RETROATIVA-R05-R06-PROPOSTA | obsidian/brain/propostas/P-018_higiene_retroativa_R05_R06/PROPOSTA.md | a81b626ebeddec471fad0bc812d9f08b089f384d56affee66544e304906dcae7 | fonte cientifica autoritativa |
| PSQ-RESULTADO-SONDA-RH-JANELA | obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_janela.md | 746576c1e5c903b69f48807260641a35d5456a909b448ab1e3afc6204f3364a7 | fonte cientifica autoritativa |
| PSQ-RESULTADO-SONDA-RH-ULTRA | obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_ultra.md | e0c3e7723d381056c2747b8fd4780e7381067cf456b9fbcd7ea3afa8583130eb | fonte cientifica autoritativa |
| PSQ-REVISAO-COMPLETA | obsidian/brain/pesquisas/ponte_mat_cs/revisao_completa.md | bb822e0a540fce3283736cff7e21424b62407e3c50ca1378aefb7b4ebdf3f834 | fonte cientifica autoritativa |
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
| LEG-BRAIN-README | obsidian/brain/README.md | 1d12a42a41eb014a5706b4af8bdc5860a7d9954def3cc4e75c6debfce079b139 | terceira causa declarada: linha 207, sobreposicao CRT local sobre primos filtrados |
| LEG-PONTE-SONDA-RH-JANELA-CPP | obsidian/brain/codigo/pesquisas/ponte_mat_cs/codigo/sonda_rh_janela.cpp | 90f863abd43180469af75e2d5cf2e2e7265e140dd7b3ee32eb033423ed6d8986 | o script que produziu a tabela de 3.62M; onde se le qual logaritmo ele usa |
| LEG-PONTE-SONDA-RH-ULTRA-CPP | obsidian/brain/codigo/pesquisas/ponte_mat_cs/codigo/sonda_rh_ultra.cpp | eb911f7aa44facdd10f395dd971deb6405572a55338bc7f07e459a25a462bab8 | o segundo script; mesma leitura, fonte independente |
| T-033-resultado | research/tarefas/T-033/outbox/resultado.md | bd8c7c80886d79e531907f41bc9e5468118507f00ca6adc910565b4080c5d966 | aritmetica recomputada por outro ator (secao 2.3), com as marcas de segunda mao |
| REV-T-033 | research/entregas/T-033-revisao-critica.md | 3ab7a20cf930f2815938f2a5aab6a5321007b5ef61105325b5359e4cf692a510 | parecer que nomeou o conflito de causas (secao 2.5) e gerou OP-032 |

## Exclusoes

| caminho | motivo |
|---|---|
| research/migracao/propriedade.md | removido do plano automatico: 181.935 B (18,2% do teto) por rota dupla (OP-103 confirmada viva); irrelevante para esta medicao. O teto NAO foi o motivo - ver Instrucoes secao 11 |
| research/evidencias/brain/R-06/retratacao.md | R-06 esta na fase preparada; lado autoritativo e obsidian/. Incluir os dois lados seria dual-write |
| research/linhagens/prp/PRP-propostas-p-018-higiene-retroativa-r05-r06-proposta.md | fase validada; lado autoritativo e obsidian/. O original esta no bundle |
| research/linhagens/psq/PSQ-revisao-completa.md | fase validada; lado autoritativo e obsidian/. O original esta no bundle |
| obsidian/brain/.research/COMPILADO_RESULTADOS_2026.md | replica do mesmo texto de ledger; contagem de documentos nao e evidencia (P-018 secao 2.3) |
| obsidian/brain/.research/CONSOLIDADO_PESQUISAS.md | replica do mesmo texto de ledger |
| obsidian/brain/descobertas/PESQUISA.md | replica do mesmo texto de ledger |
| obsidian/data/brain.db | binario; montar-contexto.js recusa nao-UTF-8 (INVALID_TEXT). E regenerado do REGISTRY: copia, nao fonte. Declarado como limite da varredura |
| obsidian/index.html + obsidian/data/graph.json | copias de dado de retratacao fora da SSoT; replicas, nao fontes |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-032-r-06-tem-duas-causas-materialmente-distintas-ledger-declara-.md | R-06 | titulo | OP-032 — R-06 tem duas causas materialmente distintas: ledger declara Fabricado, aritmetic |
