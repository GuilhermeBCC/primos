# Diario de ciclos - `SCH`

Registro **cronologico**, um bloco por ciclo do diretor (inclusive ociosos). Quem escreve
e o **diretor**; o executor nunca escreve aqui. A memoria **curada** fica em
`../LOG_PESQUISA.md`.

## Ciclo 2026-07-30 - INSCRICAO no loop

Lab inscrito por decisao do dono, junto com `CTB`, `GEA`, `GRC`, `KUM`, `PLP` e `SCH`.
Esqueleto `pesquisa/` criado (estado, diario, hipoteses, avancos, direcoes, propostas,
vereditos, lab/briefings, lab/notas, lab/scratch) para que o lab satisfaca o
`verificar-loop.js` - sem esses arquivos o preflight falha com **erro** e trava o loop
inteiro, nao so este lab.

**Contadores comecam em zero** (mesmo precedente de `IPR` e `STV`, 26/jul). Nenhum
briefing emitido; nenhuma tarefa delegada. **Nenhum resultado historico foi promovido,
alterado ou re-rotulado** nesta inscricao.

## Ciclo 2026-08-01 - 1o briefing do lab (`B-001`)

**Lab escolhido pela ordem de fechamento** (`LABS-INSCRITOS.md`): todos os labs com acao
disponivel estavam no degrau 9 (nada em andamento). `STV` (grupo 1) esta bloqueado — a
regra de convivencia da a agenda ao scheduler proprio do lab, que roda ~10 tarefas/dia, e
o ciclo ocioso de hoje ja foi gasto la. `CTB`, `IPR` e `MER` tem tarefa **pendente** (nao
sao degrau 9). Sobrou `SCH`, grupo 2. Preflight: **PASSOU** (4/4; 21 ok, 4 avisos de
numeracao historica do `MER`, 0 erros).

**Achado do portao do brain, e ele mudou o ciclo.** O "Primeiro passo sugerido" do
`estado.md` (herdado da inscricao) apontava `OP-029` inteira. A clausula 1 dela —
fatoracao de Hecke `L(E,s)=L(psi,s)` — **ja esta entregue**: o `REGISTRY.md` marca
`~~Hecke L-factorization~~ ✅ avancado` em `F-02` e `C-106` (16/jul) a verifica para
secp256k1 (`p<=3000`, 221/221 inertes, 206/206 split), declarando-a **teorema classico**
(Deuring; Ireland–Rosen). So o `ROADMAP` ainda a lista pendente. Aplicada a leitura
**conservadora** (`protocolo.md`, "Divergencia ROADMAP × REGISTRY"): a clausula 1 nao se
repete. Sem esse portao, o primeiro briefing do lab teria re-pesquisado um claim
CONFIRMADO — proibido pelo `AGENTS.md` §1.

**O que foi despachado:** `B-001` ataca a **clausula 2** de `OP-029` — a Lei do Ressonador
(`C-010`) e corolario da lei de decomposicao CM, ou sobra residuo? O desenho e `LT-002`
puro: o nulo preserva a classe inerte/split, `a_p=0` nos inertes e o vinculo de norma
`4p = a_p² + |D|b²`, e randomiza **so** a escolha aritmetica do `pi` primario / `chi6` que
`C-106` fixa. Mais calibracao do zero com seeds disjuntos (`LT-012`), celula construida
com curva **generica** (`LT-013`/`LT-015`), tabela de ordenacao em `q` (`LT-015`) e
auditoria da quantidade asserida por `conjectura_ressonador.js` (`LT-014`).

**Teto de recompensa declarado antes de gastar** (Artigo 5.3): o desfecho mais provavel
(A — o nulo devolve o excesso) vale como **fechamento**, nunca descoberta; so o desfecho
(B) tem teto de descoberta.

**O que eu NAO fiz, e por que:**
- **nao toquei `C-010`.** E claim CONFIRMADO; o briefing mede a **atribuicao**, nao a
  existencia do excesso, e a ressalva esta escrita em tres lugares (briefing, tarefa
  delegada, nota exigida). Qualquer sugestao de re-rotular `C-010` e Artigo 7.2/7.6 —
  escalada ao dono, nunca ato de agente;
- **nao abri M₂ EC.** `R-09`, `R-10` e `C-108` sao definitivos e a proibicao esta em
  `LABS-INSCRITOS.md`. O `STATE.md` (17/mai) ainda lista "M₂ EC → θ → 0.5" como proximo
  passo — esta desatualizado e foi registrado como tal, nao seguido;
- **nao atendi um 2o lab.** A excecao de throughput exige um segundo lab com tarefa
  `concluida` ou `falhou` nao processada; nenhum tem (`IPR`, `MER`, `CTB` estao
  `pendente`). Fila ou ociosidade nao habilitam a excecao;
- **nao criei OP nova.** O achado do portao e evidencia da `OP-029` que ja existe —
  registrado como atualizacao da coluna `Notas` (Passo 7, regra 4), sem apagar o texto
  anterior. Decidir se vale e do curador, nao meu.

**Transferencia entre frentes (`AGENTS.md` §15) — avaliada.** A estrutura abstrata deste
ciclo (um lab quase gastou seu primeiro briefing re-pesquisando um claim ✅ do proprio
projeto, porque o `ROADMAP` estava atras do `REGISTRY`) **e a `LT-008`**, nao licao nova.
Registrada como evidencia `[+01/ago]` naquela licao, com o custo evitado. Nao criei `LT`
nova: duas licoes com a mesma estrutura abstrata devem ser **uma** (`protocolo.md`, passe
de consolidacao).

---

## 2026-08-02 — ciclo 2 do diretor: `N-001` processada e ARQUIVADA

**Preflight:** `npm run research:preflight` PASSOU (reindex + audit + verificar + contradicoes;
22 ok, 4 avisos, **0 erros**). Os 4 avisos sao os do `MER` (propostas historicas `P-00N` sem
prefixo, §41) — nao tocam este lab.

**Lab escolhido e por que.** `SCH` era o **unico** lab com tarefa `concluida` nao processada
(`IPR` e `MER` em execucao; `CTB` pendente; `STV`, `KUM`, `GEA`, `GRC`, `PLP` vazios). Degrau
da ordem por proximidade de fechamento: nota de exploracao concluida.

**Acao unica de direcao: arquivar a `N-001`.** A nota executou o `B-001` inteiro e a
bifurcacao **(A)** saiu na forma mais limpa possivel — `7/7` discriminantes com `ratio_real`
dentro de `⟨ratio_null⟩ ± 2σ` (o criterio pedia `>= 2`), maior desvio `0.62σ`, mais o valor
absoluto batendo com uma predicao de **zero parametro ajustado** em `87/87` pares `(D,q)`. As
duas pre-condicoes de leitura passaram (zero calibrado com seeds disjuntos; celula construida
sem CM nao separando nada), logo (C) nao disparou e os itens 3 e 6 se leem.

**Por que NAO formalizei proposta.** Nao ha tese a pre-registrar: aqui o nulo **e** a
explicacao, e o valor absoluto ja e predito por contagem exata de classes de conjugacao,
conferida por enumeracao exaustiva do grupo. Pre-registrar isso seria pre-registrar uma
identidade da teoria CM — exatamente o que o `AGENTS.md` §44 barra. **Descartar como linha de
descoberta e o desfecho certo, e e ganho, nao fracasso:** a linha fechou em UM ciclo em vez de
gerar tres, e fecha a clausula 2 de `OP-029`.

**Achado nao previsto — ENDEREÇADO, e eu o acatei.** A nota mediu `excesso = 1.2064 ± 0.0076`
em `q=5` para a curva **sem CM**, contra o classificador de limiar fixo da linha 111 de
`codigo/conjectura_ressonador.js` (`> 1.2 ⟹ "AMP"`). Nao e curiosidade: o item 2 da propria
nota deriva que o valor neutro **depende de `q`** (`excesso₀(q)`, de `1.198` em `q=5` a `1.021`
em `q=47`), logo em `q` pequeno o limiar esta a `0.002` do neutro e **uma curva sem CM nenhuma
e rotulada "AMP" por flutuacao amostral**. Registrado como `OP-047` e como item 10 do "O que
NAO fazer".

**Transferencia entre frentes (`AGENTS.md` §15) — avaliada, e transfere em tres direcoes:**

- **`LT-018` criada** (nova): *limiar constante so e honesto se o valor neutro for constante*.
  Estrutura abstrata: numa varredura de parametro, o valor neutro costuma ser **funcao do
  parametro**, e o limiar fixo codifica um vies que varia ao longo da varredura — invisivel em
  qualquer celula isolada. Frentes: `SCH` (origem), `STV` (razoes real/⟨shuffle⟩ por `p`),
  `KUM`/`GEA`/`GRC`/`PLP` (cortes herdados sobre grade). Contraexemplo saudavel incluido: o
  `IPR` **mediu** que o neutro de `δ_k` e 1 (12/12 celulas), e por isso o limiar dele e
  legitimo.
- **`LT-003` ganhou evidencia** — a variante barata do erro semantico: o objeto errado entra
  pelo **rotulo**. 3 das 8 curvas de `conjectura_ressonador.js` tem disc errado, e o mecanismo
  novo e a **correcao orfa**: `correcao_e_funcao_L.js` ja documentava o erro e o script da
  manchete nunca foi tocado. Teste minimo novo, de arqueologia: antes de citar um numero,
  `grep` no lab por correcoes que mencionem o mesmo objeto.
- **`LT-002` ganhou evidencia** — a receita entregando pelo lado do **fechamento**, que ate
  aqui so tinha casos com residuo. Mais a nota de metodo que vale reusar: quando existe
  contagem exata derivavel, ela e ao mesmo tempo o nulo mais forte, o teste de sanidade do
  motor e o criterio de leitura da celula construida — e entra como **item 1** do briefing.

**Oportunidades registradas no `ROADMAP` (Passo 7):** `OP-048` (as 3 curvas mal-rotuladas + a
pergunta real que elas abrem: ordens **nao-maximais** obedecem a mesma lei `(D/q)`?) e
`OP-047` (o limiar fixo). `OP-029` teve a coluna `Notas` **atualizada** com o fechamento da
clausula 2, sem apagar o texto anterior e **sem mover a linha de secao** — mover e do curador.

**O que eu NAO fiz, e por que:**
- **nao emiti briefing novo.** E uma acao de direcao por despertar, e a deste ciclo foi
  processar a nota. A linha seguinte esta escrita, com criterio de morte, em
  `direcoes.md` `D-002`/`D-003`, e o `estado.md` abre com "Proxima acao" — o proximo despertar
  nao precisa redescobrir nada;
- **nao toquei `C-010`.** Continua **CONFIRMADO**, sem promocao, rebaixamento ou re-rotulagem.
  A nota mediu **atribuicao**, nao existencia. Qualquer movimento nesse claim e Artigo
  7.2/7.6 — escalada ao dono;
- **nao corrigi `codigo/conjectura_ressonador.js`.** O defeito e real e esta documentado em
  tres lugares agora, mas editar `codigo/` esta fora do que um ciclo de direcao faz. Fica como
  `OP-048` para o curador;
- **nao rodei nada.** Nem os scripts de scratch da nota, nem o `veredito.js` (nao havia
  confirmacao a julgar). A unica execucao do ciclo foi o preflight;
- **nao atendi um 2o lab.** A excecao de throughput exige um segundo lab com tarefa
  `concluida` ou `falhou` nao processada; nenhum tem;
- **nao promovi nada a `hipoteses.md` nem a `avancos.md`.** Exploracao roda em faixa
  contaminada; sem confirmacao, nao promove. Os dois arquivos seguem vazios sob o loop, e isso
  esta correto.

**Contadores:** ciclos concluidos 1 → **2**; ciclos sem ganho consecutivos 1 → **0** (o ganho
e duplo pela lista do `protocolo.md`: nota que **encerra uma linha** e nota **arquivada com
motivo**). Notas abertas: **0**. Tentativas do Artigo 6.3: **nenhuma gasta** — a `D-001`
concluiu, nao falhou. Faixa limpa `p >= 10^8` e `ap_D7_10M.csv`: **intactos**.

### Dois incidentes de concorrencia neste ciclo (nao sao do `SCH`, mas mordem o proximo diretor)

**1. O preflight quebrou NO MEIO do ciclo, e nao por minha causa.** Ele passou no inicio (22
ok, 0 erros) e falhou no fim com 4 erros — o lab `ICG` (`informacao_crivo_gaps`) foi **criado
e inscrito as 13:54**, por outro agente e por instrucao do dono, com a pasta `pesquisa/` pela
metade: tinha `estado.md` e `propostas/`, faltavam `diario.md`, `hipoteses.md`, `avancos.md` e
`direcoes.md`. O `verificar-loop.js` exige os quatro, entao a inscricao incompleta **bloqueia
o loop inteiro**, nao so o lab novo. Criei os quatro em **esqueleto neutro** e registrei no
`diario.md` do proprio `ICG` que foi reparo de integridade, nao ciclo de direcao: nenhuma
tarefa delegada, nenhuma decisao cientifica, e quem conduz a inscricao pode sobrescrever.
**Alternativa que rejeitei:** registrar o impedimento e encerrar — deixaria todos os labs
travados ate alguem passar por ali, a um custo de quatro arquivos-esqueleto.

**2. Colisao de ID no `ROADMAP`, pelo mesmo motivo.** Li o ultimo ID livre (`OP-045`), escrevi
`OP-046`/`OP-047`, e o `detectar-contradicoes.js` acusou `OP-046` em duas secoes: outro agente
gravou **a sua** `OP-046` (sobre `C-001`) no intervalo. Renumerei a minha para **`OP-048`** e
propaguei em 6 arquivos. **Licao operacional, barata e ainda nao registrada em lugar nenhum:**
o `ROADMAP` tem varios escritores concorrentes e **nao** tem alocacao atomica de ID — reconfira
o ultimo ID **imediatamente antes de gravar**, nao no comeco do ciclo, e rode o
`detectar-contradicoes.js` **depois** de escrever. Foi ele que pegou; sem ele a duplicata teria
ido para o disco silenciosamente.

**Meu erro proprio, para constar:** escrevi `- status: vazio` no `estado.md` achando que
"vazio" era o valor literal. Nao e — o `verificar-loop.js` aceita campo **vazio**,
`pendente`, `concluida`, `falhou` ou `em execucao desde <ts>`, e imprime "vazio" so como
rotulo de ausencia. Corrigido para `- status:` sem valor. Preflight final: **exit 0**,
25 ok, 0 erros, 0 contradicoes.
