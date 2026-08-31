---
id: STV-diario
tipo_documento: operacao.diario
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/pesquisa/diario.md`
> - **digest da origem:** `1943dc943f00daa0…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** documento processual/de governança — não carrega afirmação científica testável; classificação aqui é só para consistência de schema

---
# Diario de ciclos — sato_tate_vertical_cliques

> Cronologico: UMA entrada por ciclo do diretor, inclusive ociosos.
> Curadoria (o que ja sabemos / o que nao repetir) fica em `../LOG_PESQUISA.md`.
> Escrito SO pelo diretor; o executor nunca escreve aqui.

(sem ciclos ainda — lab inscrito em 2026-07-26)

## 2026-07-27 — Ciclo do diretor: briefing B-001 (redirecionado pelo portão do brain)

**Escolha do lab:** único candidato com "sem trabalho em andamento" nesta
rodada (`IPR` tinha T-001 em execução há >6h, ainda não marcada `falhou` pelo
executor — não processável pelo diretor; `MER` pausado, orçamento 10/10).
Preflight (`npm run research:preflight`) passou limpo (0 erros) antes de
qualquer ação.

**Portão do brain (obrigatório, AGENTS.md §1):** consultei `STATE.md`,
`RETRACTIONS.md` e `REGISTRY.md`. Achado: o item 1 da fila do scheduler
(`S1-228`, "redigir normalização v2 de S_512→c₃(Γ)→K₅ para candidata R3
local") tratava como inédita uma fórmula que **já é o claim C-075**,
confirmado ✅ em 24/mai/2026 (lab arquivado `ramsey_paley_clique`, F-09) —
mesmas constantes, mesma construção via Frobenius. A busca de precedência do
`STV` só olhou literatura externa, nunca o `REGISTRY` interno.

**Ação tomada:** NÃO despachei o item 1 como estava enquadrado (violaria
AGENTS.md §1 — claim confirmado não se re-pesquisa). Em vez disso, redirecionei
o mesmo item da fila do scheduler para o briefing `B-001`: verificar
formalmente a identidade com C-075, checar concordância numérica cruzada
(leitura/comparação de dados já existentes dos dois lados, sem experimento
novo), e redigir a nota como "validação numérica de C-075" (Artigo 5.3), nunca
descoberta — com recomendação de correção de linguagem de originalidade no
lab (não editei README/LOG_PESQUISA diretamente — protegidos; a correção é
sugerida na nota, aplicada pelo diretor depois).

**Registros feitos:** `pesquisa/estado.md` (seção "Achado do portão do brain"
+ pendência de escalada informativa, não-bloqueante — não é gatilho do
Artigo 7); `LOG_PESQUISA.md` item 9 de "O que NÃO fazer" com custo real
declarado; `obsidian/brain/ROADMAP.md` `OP-034` (oportunidade: auditar se há
mais duplicação silenciosa entre labs e o REGISTRY); `LICOES-TRANSFERIVEIS.md`
`LT-008` (busca de precedência só externa não basta).

**Transferência entre frentes (AGENTS.md §15):** avaliei — sim, a estrutura
abstrata transfere. Registrada como `LT-008`: qualquer lab que declare "sem
precedente localizado" sem ter feito grep de constantes/termos técnicos
exatos contra o `REGISTRY.md` inteiro está exposto ao mesmo furo. Candidatos
diretos: `IPR` (déficit δ, nomenclatura própria) e `MER` (resíduo absoluto de
Mertens) — nenhum dos dois foi auditado neste ciclo por estar fora do escopo
de "um lab por despertar"; registrado em `OP-034` como possível levantamento
sistemático futuro (decisão do curador, não do diretor).

**O que NÃO fiz:** não toquei `IPR` (tarefa em execução, não processável) nem
`MER` (orçamento esgotado). Não editei README/LOG_PESQUISA do STV diretamente.
Não reabri o gate de tautologia para `c₆`/`W₃` (fora de escopo; não tocado).
Não tratei isto como gatilho do Artigo 7 — não é promoção, não contradiz
`avancos.md` (vazio), não anula veredito.

---

## 2026-07-29 — ciclo do diretor (lab escolhido: `STV`) — `N-001` processada, `B-001` encerrado

**Preflight:** `npm run research:preflight` — **exit 0**, 4/4 passos PASSOU
(reindex · audit do brain 10 ok/0 erros · verificar-loop 6 ok/4 avisos/0 erros ·
contradicoes 6 ok/0 contradicoes). Os 4 avisos sao do `MER` (propostas
historicas `P-00N` sem prefixo), nao deste lab.

**Escolha do lab:** `STV` pela prioridade 1 da ordem de atendimento — unico lab
com tarefa **`concluida` nao processada** (`T-001`). `IPR` estava com tarefa
`pendente` (prioridade 3); `MER` com tarefa vazia e orcamento da semana
esgotado. Um lab por despertar.

**Travas checadas antes de decidir:** orcamento do `STV` na semana ISO
27/jul–02/ago = **1 de 10** antes deste ciclo (este e o #2). Sem gatilho do
Artigo 7 (nao e promocao final, nao contradiz `avancos.md` — vazio —, nao anula
veredito, 0 ciclos sem ganho, nao altera a constituicao, nada inserido no
`brain/`). Sem impasse estrutural. `LOG_PESQUISA.md` e
`LICOES-TRANSFERIVEIS.md` lidos antes de qualquer decisao; nada do "O que NAO
fazer" foi violado.

**A UMA acao de direcao:** processar a `T-001` (exploracao concluida). Decisao
das tres possiveis (descartar / explorar mais / formalizar proposta):
**nao formalizar** — a linha `c₅`/`S_512`/`K₅` fica **encerrada** como objeto de
pesquisa do loop, mantida como registro informativo.

**Por que nao formalizar.** A `N-001` fechou a questao em vez de abri-la: a
identidade com `C-075` e exata e algebrica (12 termos conferidos um a um contra
o **codigo** dos dois lados, 0 divergencias de sinal/constante/termo/limite), e
a concordancia numerica e **erro absoluto 0** em 15 primos (`13..149`), pelos
tres caminhos independentes do lab. Nao sobrou pergunta. Abrir `STV-P-001`
gastaria uma confirmacao para revalidar um claim ja ✅ R3 no `REGISTRY` desde
24/mai — exatamente o que o `AGENTS.md` §1 proibe ("claim CONFIRMADO nao se
re-pesquisa"). Homologada a classificacao da nota: **validacao numerica de
C-075** (Artigo 5.3), nunca descoberta.

**Achado proprio deste ciclo, que a nota nao tinha como ver.** Lendo o
`SCHEDULER_PESQUISA.md` para saber o que citar num eventual proximo briefing,
constatei que a trilha T1 do lab rodou `S1-229`–`S1-233` (27–28/jul) procurando
precedencia **externa** para `K₄(G₂(q))`/`K₅` e fechou em
`referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md` com *"originalidade
nao provada"* — documento que **nao cita `C-075`**, embora o precedente interno
estivesse em `pesquisa/estado.md` desde 27/jul. Verificado por `grep`: `C-075`
nao aparece em nenhum arquivo de `referencias/`. Para esta cadeia a originalidade
nao esta "nao provada", esta **resolvida negativamente**. Nao invalida as buscas
(a colisao de notacao `G₂(q)` achada em `S1-231` e resultado real), mas o
enquadramento das 3 tarefas de 28/jul ficou sob uma pergunta ja respondida.

**Transferencia entre frentes (AGENTS.md §15) — avaliada, e SIM, transfere.**
Criada **`LT-014`** em `_governanca/LICOES-TRANSFERIVEIS.md`: *`N/N PASS` cobre
so o que entra na assercao — variavel calculada e nao testada vale zero.* A
estrutura abstrata veio da ressalva §43 da propria nota: `c5_final_verify.js`
**calcula** `c5_formula` mas o criterio de aprovacao compara **apenas**
`c3_formula` contra `d.c3`; logo `147/147 PASS, p≤1997` e cobertura de `c₃(Γ)` e
so dela, enquanto o elo `c₅ = p(p−1)/40·c₃(Γ)` esta verificado em **4 primos**
por dupla contagem. Citar a manchete como cobertura da cadeia inteira
superestimaria o elo mais fragil por ~37×. Transfere para **todos** os labs
porque a exposicao e criada pelo proprio §30, que *manda* reusar ground truth:
o `IPR` reusa `c4_corrected.js` como oraculo de `N₄(Paley)` no `B-002`; o `MER`
reusa `pesquisa-oraculo-exato.js`. Custo real **zero** — pego na primeira
reutilizacao, por leitura do fonte, antes de virar frase de proposta.

**Oportunidades registradas no `ROADMAP.md` (Passo 7 — registro, nao julgamento;
quem decide e o curador):**

- **`OP-039` (nova)** — `C-075` e um claim confirmado **sem derivacao**: as duas
  metades da prova existem em labs diferentes e ninguem as compos. O `STV` ja
  provou o fator `/40` por dupla contagem (`S1-220`) e tem a maquinaria de
  decomposicao termo a termo rodando *hoje* no objeto vizinho `c₄(Γ_e)`
  (`S1-239`–`S1-247`); o lado C-075 tem a faixa numerica larga. Registrei com
  criterio de morte explicito, teto de recompensa conservador ("rota de prova",
  nunca resultado novo) e a cautela §44 — e formula fechada com ingrediente
  aritmetico, logo nao avaliavel fora do dominio (vao conhecido, `T-001` das
  direcoes transversais).
- **`OP-034` (atualizada, sem apagar o anterior)** — terceira evidencia do mesmo
  padrao, e a pior: o achado nao se propaga nem **dentro** do lab que o fez. O
  escopo do levantamento cresce: alem de labs × REGISTRY, verificar se lab com
  **fluxo duplo** (loop + scheduler proprio — hoje so o `STV`) propaga achados de
  um lado para o outro.
- **`OP-035` (atualizada)** — requisito de desenho novo: o catalogo de oraculos
  precisa de uma coluna **"quantidade asserida"** separada de "script" e "faixa
  verificada", senao propaga manchetes. Catalogo de oraculo errado e pior que
  nenhum, porque parece autoritativo.

**Registros aplicados:** `LOG_PESQUISA.md` — corrigida a tabela da linha 39
(fórmula ✅ como C-075 / derivacao formal do lab 🟡 beta) e o **item 6**, que
contradizia o item 9 desde 27/jul; acrescentados os itens **10** (cobertura do
`c5_final_verify.js`) e **11** (achado do portao do brain nao chegou ao
scheduler), ambos com custo real declarado. `estado.md` — tarefa esvaziada,
historico movido para cabecalho **separado** (o `verificar-loop` existe por causa
disso), contadores atualizados, proximo passo com as duas saidas e a recomendacao.
`N-001` — secao "Desfecho" preenchida.

**O que eu NAO fiz, e por que:**

- **Nao editei o `README.md`.** `AGENTS.md` §11 exige autorizacao explicita do
  dono, e o item 4 do "O que NAO fazer" reforca. Os 3 trechos ficam listados com
  a redacao pronta e **escalados** em `estado.md` — basta o dono responder
  "aplicar". Aceitei deixar o `README` em contradicao **declarada** com o
  `LOG_PESQUISA.md` corrigido: contradicao conhecida e registrada e melhor que
  edicao nao autorizada.
- **Nao delegei nova tarefa.** Uma acao de direcao por despertar. E, mais que
  isso: o item 1 da fila do scheduler (`S1-248`) esta **READY** e a trilha vem
  sendo executada pelo proprio lab a ~10 tarefas/dia — despachar um briefing ali
  seria concorrer com o scheduler e arriscar refazer trabalho ja feito, que e o
  custo que a `OP-034` documenta. Recomendei ao proximo diretor **verificar
  antes de gastar**.
- **Nao toquei `c₆`/`W₃`/`c₇` nem `exploratorio_c6/`.** Gates.
- **Nao promovi nada** em `hipoteses.md` / `avancos.md` — exploracao nao promove
  (faixa contaminada), e nada foi inserido no `brain/` (§41). Em particular,
  **nao** mudei o status 🟡 beta da cadeia para ✅ no `LOG_PESQUISA.md`: o que
  esta confirmado e a **formula** (como C-075), nao a **derivacao formal deste
  lab**. Separei as duas coisas na mesma linha da tabela — leitura conservadora.
- **Nao toquei `IPR` nem `MER`** — um lab por despertar.

---

## 2026-08-01 — ciclo OCIOSO do diretor (saida (b) do ciclo de 29/jul, executada)

**Preflight:** `npm run research:preflight` PASSOU (21 ok, 4 avisos, 0 erros;
os 4 avisos sao a numeracao historica `P-00N` do `MER`, nao deste lab).
Detector de contradicoes: 6 ok, 0 contradicoes.

**Escolha do lab.** Nenhum lab tinha tarefa `concluida` ou `falhou` nao
processada. O `IPR` estava com `T-008` `em execucao` havia menos de um minuto;
os outros oito, com "Tarefa delegada" vazia. Logo todos no degrau 9 da ordem de
`LABS-INSCRITOS.md` (nada em andamento), e o desempate e por grupo de qualidade
do dono: **`STV`, grupo 1**. Um lab por despertar — a excecao de 30/jul exige um
segundo lab com **resultado esperando**, e nao havia nenhum.

**A acao: ciclo ocioso, e foi decisao, nao ausencia de opcao.** O ciclo de 29/jul
condicionou o proximo despertar a uma verificacao barata: *`S1-248` ainda esta
`READY`?* Verificado no `SCHEDULER_PESQUISA.md`: **esta `DONE`**. O scheduler
proprio avancou de `S1-248` para `S1-296` entre 29/jul e hoje — **48 tarefas** —,
fechou os blocos `B3`, `B4`, `B5` e `B6` da decomposicao de `c₄(Γ_e)` e esta no
diagnostico do grau 7, com uma anomalia aberta em `p=41` (residuo `24 mod 36` nas
orbitas sem-baseline, `S1-295`). A "Fila atual priorizada" e hoje o red team dessa
anomalia (`S1-296`, READY) e o adiamento do subtotal setimo; o item 4 e `c₆`/`W₃`,
bloqueado pelos gates. **Pela regra de convivencia, o loop nao tem onde emitir
briefing sem competir** com uma trilha que roda a ~10 tarefas/dia — que e
exatamente o custo documentado na `OP-034`.

**Contribuicao entregue (uma, como manda o ciclo ocioso): `direcoes.md` `D-003`.**
Lendo os artefatos ja produzidos pelo scheduler — **sem rodar nada**, so
`Read`/`grep` no fonte e nos CSVs pequenos —, encontrei que toda a derivacao
orbital de `c₄(Γ_e)`, dos graus 3 ao 7, treina **e** faz holdout no mesmo conjunto
`p ∈ {13,17,29,37,41,53}` (`teorias/diagnostico_setimas_tamanho48_c4_gamma_v1.md`,
secao "Predicao"; idem `S1-265`, `S1-276`, `S1-278`, `S1-281`, `S1-283`,
`S1-288`–`S1-292`). E em `resultados/tabela_bruta_c4_gamma_k6.csv` (38 linhas,
`p` de 5 a 401) a coluna `c4_gamma_edge_01` vale **0 em 11 primos** —
`{5,13,17,29,37,41,53,61,73,89,101}` — com `M4 = 393216·c₄` por definicao em
`validacoes/auditoria_prefixo_quintico_c4_gamma.py`. **Os seis primos da derivacao
inteira estao todos dentro do conjunto onde o alvo agregado e identicamente zero**,
e os **27** primos onde ele nao e (`p = 97…401`, primeiro `c₄=70` em `p=97`) ja
estao em disco e nunca entraram em nenhum ajuste orbital.

Enquadrei com cuidado para nao superestimar, e isso esta escrito na propria `D-003`:
(i) **nao** e defeito das auditorias de prefixo — `S1-253`/`S1-261`/`S1-272` rodam
sobre as 38 linhas (`linhas=38` no `.txt` de saida), logo o residuo **agregado** ja
e avaliado fora do regime degenerado; o vao e no nivel **orbital**; (ii) **nao** e
alegacao de erro — os valores por orbita sao nao-nulos mesmo com soma zero, entao
os ajustes sao genuinamente restringidos. E **cobertura**, nao sinal. Escrevi
tambem o pre-mortem (Passo 5.3): o teste pode ser **vacuamente forte** se os blocos
forem identidades algebricas derivadas termo a termo — quem executar tera de
separar o **derivado** do **ajustado contra a biblioteca baseline**, e as `35`
`SEM_AJUSTE_BASELINE` do grau 7 (`S1-292`) sao o marcador honesto dessa fronteira.

**Portao do brain (§1), feito antes de escrever qualquer coisa.** `STATE.md`,
`RETRACTIONS.md` (R-01..R-13) e `REGISTRY.md`, com grep por `c4`, `c_4`,
`Gamma_e`, `M4`, `c₄`. Achado: **C-074** (`c₄(P_p)` via somas de Jacobi, ✅
23/mai) — objeto **vizinho**, nao o mesmo; e **R-13**, que retratou a formula
"exata" de `c₅(Γ)`/`c₇` **deste mesmo lab** por erro semantico, delimitando a
classe de erro que a `D-003` tem de evitar. `c₄(Γ_e)` **nao aparece** no REGISTRY
sob nenhum nome — ausencia registrada, que nao prova originalidade (§17,
`LT-008`). Anotado na tabela do portao em `estado.md`, uma linha, como manda o
teto.

**Oportunidade registrada (Passo 7): `OP-043`** em `brain/ROADMAP.md` §1, com
origem rastreavel (`STV / ciclo ocioso do diretor 01/ago`), criterio de morte
explicito (encerra se o grau 7 nao fechar, ou se a separacao derivado × ajustado
mostrar que nenhum bloco depende de escolha de familia), teto de recompensa
declarado como **higiene de metodo, nunca resultado novo**, e a cautela §44 /
`LT-003` — `P_total` contem `u_p` e portanto **nao** e avaliavel fora do dominio,
o mesmo vao que a `D-001` deste lab e o `T-001` das direcoes transversais querem
fechar. Registro, nao julgamento: quem decide se vale e o curador.

**Transferencia entre frentes (§15 / Passo 6) — avaliada, e a decisao foi NAO
criar licao agora.** A estrutura abstrata candidata seria *"toda a faixa de treino
e holdout de uma derivacao cai no regime onde o alvo e degenerado, e o regime
nao-degenerado ja esta em disco"*. Ela e real e transferiria (o `MER` varre faixas
de `x`; o `IPR`, escalas de `n`), mas **este ciclo nao produziu resultado** — nao
houve veredito, devolucao, nota entregue nem metodo validado, e o gatilho do §15 e
resultado, nao observacao. Some-se o freio explicito do passe de consolidacao: a
`LICOES-TRANSFERIVEIS.md` ja tem 16 entradas e ~709 linhas, e a regra e que ela
**pode encolher**, nao so crescer. Fica assim: se a `D-003` virar confirmacao e o
teste out-of-sample rodar, **ai** vira `LT-017`, com custo real medido em vez de
custo hipotetico. Registrado aqui para nao se perder.

**Higiene aplicada (teto de tamanho, `protocolo.md`).** O `estado.md` estava com
**300 linhas**, o dobro do teto de 150. Movi o "Achado do portao do brain" de
27/jul e o "Historico de tarefas processadas" **integralmente, sem editar
conteudo**, para `pesquisa/estado-historico.md` (§43: registro datado se clarifica
com nota, nao se reescreve), e condensei o resto. Resultado: **142 linhas**. O
`estado-historico.md` traz no topo o aviso de que o diretor nao o le.

**O que eu NAO fiz, e por que:**

- **Nao emiti briefing.** Nao ha item na fila do scheduler que o loop possa tomar
  sem competir, e inventar agenda para o `STV` e proibido pela regra de
  convivencia. Ciclo ocioso e a acao correta, nao a acao de desistencia.
- **Nao rodei nada** — nem os scripts do lab, nem `--help`. Todo numero desta
  entrada saiu de `Read`/`grep` no fonte e nos CSVs pequenos, e cada um nomeia o
  arquivo que o gera (§43). As duas unicas execucoes do ciclo foram o preflight e
  o detector de contradicoes, que sao atos de diretor.
- **Nao toquei `c₆`/`W₃`/`c₇` nem `exploratorio_c6/`.** Gates.
- **Nao promovi nada** em `hipoteses.md`/`avancos.md`; nada inserido no `brain/`
  alem da linha de oportunidade no `ROADMAP.md`, que e o Passo 7 e nao e claim.
- **Nao escrevi no `LOG_PESQUISA.md`.** Ele registra resultado entregue (nota,
  devolucao, veredito, linha arquivada); este ciclo nao produziu nenhum. A
  observacao da `D-003` vira item do LOG **se e quando** o teste rodar — antes
  disso seria opiniao sem custo real declarado, que e exatamente o que o proprio
  LOG proibe.
- **Nao atendi um segundo lab.** A excecao de throughput de 30/jul exige um
  segundo lab com tarefa `concluida` ou `falhou` nao processada; nao havia
  nenhum, e fila ou ociosidade nao habilitam a excecao.

---

## 2026-08-04 — ciclo do diretor, OCIOSO (a condicao pre-registrada respondeu CONTRA o briefing)

**Escolha do lab.** Preflight `PASSOU` (26 ok, 4 avisos historicos de numeracao no
`MER`, 0 erros; detector de contradicoes 6 ok / 0). Varri os 10 labs inscritos:
**nenhum** tem tarefa `concluida` ou `falhou` nao processada e **nenhuma** fila de
propostas tem item — `CTB` (`T-002`, revisao adversarial) e `ICG` (`T-006`,
exploracao) estao com tarefa `pendente`, e os outros oito estao no **degrau 9**
(nada em andamento). Empate no degrau 9 se resolve por **grupo de qualidade do
dono**, e o `STV` e o unico do grupo 1. Logo: `STV`.

**A condicao herdada, e ela e o ponto do ciclo.** O ciclo de 01/ago nao deixou o
proximo em aberto: pre-registrou que *se o subtotal setimo tivesse fechado
(`R_ge7 → 0`), a `D-003` viraria briefing/pre-parecer; se nao, ocioso com
throttle*. **Nao fechou — foi refutado**, e a refutacao e mais informativa que o
adiamento que eu esperava encontrar. Entre 01/ago e hoje o scheduler avancou de
`S1-296` para `S1-311` (15 tarefas):

- `S1-298`/`S1-299` estabeleceram `grau7+grau8 ≡ 0 (mod p−5)` nos **mesmos** seis
  primos `{13,17,29,37,41,53}` de sempre;
- `S1-302` estendeu para `p=61` e **refutou** (`e7_res=40`, `e8_res=0`,
  `e7+e8_res=40 mod 56`, `d4_ok=True`); a contra-auditoria P0 `S1-303`
  **confirmou** o contraexemplo; `S1-304` reproduziu em `p=73` e `p=89`;
- `S1-305` mostrou que o agregado sobrevivente `sum_{d≥1} e_d` e **tautologico**:
  em `p=61,73,89` todo padrao tem `zeros=0` e `negs>0`, logo `prod(1+s_i)−1 = −1`
  ponto a ponto e a soma e `−|D4|` por algebra, nao por aritmetica;
- `S1-306` mediu em `p=97` — **o primeiro primo com `c₄(Γ_e) > 0`** — e o produto
  global **falha** (`8 mod 92`);
- `S1-307` fixou um gate novo: *sobreviver a `p=61,73,89,97` e declarar dependencia
  de `|D4|`/`c₄`*. `S1-308` = `PIVOT`, `S1-309` reprovou 5 agrupamentos em `29/29`.

**O que decidi.** (a) A `D-003` esta **morta na forma enunciada** — o criterio de
morte (a) que o diretor de 01/ago escreveu contra ela esta satisfeito ao pe da
letra, e a leitura conservadora e mata-la, nao adia-la. Registrei isso na propria
`D-003` como bloco datado (§43: clarifica, nao reescreve). (b) O que **sobrevive** e
o criterio de cobertura, e ele ficou mais forte: `p=61,73,89` sao **tambem**
degenerados (`c₄=0`), entao a refutacao aconteceu ainda **dentro** do estrato do
treino, e o unico ponto nao-degenerado ja tocado (`p=97`) tambem reprovou.
(c) Notei que o `S1-307` chegou sozinho, tres dias depois e pelo lado do scheduler,
ao mesmo criterio de cobertura da `D-003` — convergencia independente, que e o
melhor argumento a favor da observacao original **e** a melhor evidencia da
pendencia aberta de 29/jul (loop e scheduler nao se veem).

**Transferencia (Passo 6 / §15) — SIM, e virou `LT-021`.** Pergunta obrigatoria:
*a estrutura abstrata deste resultado se aplica a outro lab inscrito?* Aplica-se a
todos. A estrutura e: **uma regularidade medida sobre um conjunto onde o alvo (ou
um ingrediente estratificador) e constante nao e sinal — e identidade induzida pela
degenerescencia do conjunto.** Custo real declarado: 9 tarefas (`S1-300`–`S1-308`)
para desmontar o que a distribuicao de `(zeros, negs)` decidia na primeira delas.
A licao inclui o corolario que faltava explicito no projeto: **um holdout so e
out-of-sample se estiver fora do estrato do treino** — sortear ponto do mesmo
estrato da `PASSOU` de graca. Distinta de `LT-007` (aqui pode nao haver ajuste
nenhum), de `LT-019` (la se mede **fora** do dominio; aqui **dentro** de uma
sub-regiao degenerada dele) e de `LT-003` (aqui o objeto esta certo).

**Passo 7 — ROADMAP.** `OP-043` ja existia e cobria a face (1): **atualizei a coluna
`Notas`** com a evidencia nova, sem apagar a anterior, e registrei que o criterio de
morte dela disparou. Registrei **`OP-052`** nova em §1 (reli o maior ID
imediatamente antes de gravar: `OP-051`): o gate do §44 nao alcanca formula com
ingrediente aritmetico (`u_p`, `T₅`) porque ela nao e avaliavel fora do dominio —
mas o teste de **constancia de estrato** alcanca, roda **dentro** do dominio e custa
uma coluna. Promove-lo a §44.b e do dono; eu so registro.

**Passo 4-bis — §4 do ROADMAP.** Li. Ha uma linha deste lab, `OP-039`. **Deixei-a
intacta**, por instrucao explicita da excecao `STV`: linha encaminhada a este lab e
recomendacao **ao dono**, e o diretor nao a converte em briefing nem a recusa.

**Achado nao previsto (item 0b do encerramento).** Nao havia nota deste ciclo, logo
nao havia secao "Achado nao previsto" a enderecar. O analogo — o achado que ninguem
pediu — foi o `S1-305`: enderecado, virou `LT-021` e `OP-052`.

**O que eu NAO fiz, e por que:**

- **Nao emiti briefing.** Os itens 1-2 da fila do scheduler estao sendo executados
  pelo proprio lab; os 3-5 sao bloqueios de `c₆`/`W₃`. Inventar agenda para o `STV`
  e proibido pela regra de convivencia. Ocioso e a acao correta, nao desistencia.
- **Nao rodei nada.** Nem script do lab, nem `--help`. Todo numero desta entrada
  saiu de `Read`/`grep` no `SCHEDULER_PESQUISA.md` e nomeia a tarefa `S1-NNN` e o
  script que a produziu (§43). As unicas execucoes foram o preflight e o detector
  de contradicoes, que sao atos de diretor.
- **Nao redespachei a `D-003`.** O pre-requisito dela foi refutado, nao adiado;
  redespachar seria tratar uma refutacao como atraso.
- **Nao toquei `c₆`/`W₃`/`c₇` nem `exploratorio_c6/`.** Gates.
- **Nao promovi nada** em `hipoteses.md`/`avancos.md`. Nada inserido no `brain/`
  alem do `ROADMAP.md`, que e o Passo 7 e nao e claim.
- **Nao movi `OP-043` de §1** nem fechei nenhuma OP — isso e do curador. Registrei
  que o criterio de morte dela disparou; quem decide fechar e ele.
- **Nao atendi um segundo lab.** A excecao de 30/jul exige um segundo lab com
  tarefa `concluida` ou `falhou` nao processada; nao havia nenhum em nenhum dos dez.

**Escrevi no `LOG_PESQUISA.md`, ao contrario do ciclo de 01/ago**, e o motivo e a
diferenca de custo declarado: o ciclo de 01/ago registrou uma **observacao** sem
custo medido e corretamente a deixou fora do LOG; hoje ha uma rota **refutada** com
custo real de 9 tarefas, que e exatamente o que a secao "O que NAO fazer" existe
para impedir que se repita (item 12). Refresquei tambem o "Fila atual (resumo)", que
estava em 29/jul — esse resumo ja mandou um ciclo do loop para linha fechada uma
vez, e envelhecer e o modo de falha conhecido dele.

**Higiene (teto de tamanho, `protocolo.md`).** O `estado.md` passou de 143 para 163
linhas com as atualizacoes; movi as **duas pendencias de escalada ja resolvidas**
(27/jul e 29/jul) na integra para `estado-historico.md` e condensei secoes sem
apagar conteudo. Resultado: **150 linhas**, no teto.
