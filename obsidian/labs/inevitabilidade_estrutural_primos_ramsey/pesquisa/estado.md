# Estado do loop — Inevitabilidade Estrutural (IPR)

Atualizado em: 2026-08-02 (ciclo do diretor, ciclo 10 — **`PP-001` processado**; passo 2 do
plano do dono CUMPRIDO; **`B-009` despachado como o conserto minimo que o pre-parecer nomeou**;
`N-005` arquivada pelo Artigo 6.4; historico movido para `estado-historico.md`)

> **⚠️ Ciclo 2 dos 3 do teto do dono foi este. Resta 1.** No ciclo 3, com a `N-008` na mao,
> o diretor **escreve a `IPR-P-002`** (desfecho B da tabela do `B-009`) **ou arquiva a linha
> `δ_k` com nota** (desfechos A, C, D). **Nao ha terceira saida, e nenhum desfecho do `B-009`
> pede mais exploracao** — isso foi desenhado assim de proposito.

> **Divida de higiene — PAGA EM PARTE neste ciclo.** O `estado.md` saiu de ~1280 para ~230
> linhas: todo o historico foi movido **verbatim** para `estado-historico.md` (§43, nada
> reescrito). Continua acima do teto de **150** por causa da secao "Tarefa delegada", que e
> viva. O "O que NAO fazer" do `LOG_PESQUISA.md` segue com **17 itens** contra o teto de 15 —
> **nao acrescentei item novo neste ciclo** porque o teto manda fundir antes. O passe de
> consolidacao continua marcado para o **primeiro** ciclo depois que a `IPR-P-002` sair ou a
> linha for arquivada.
Prefixo de proposta: `IPR` (registrado em `_governanca/LABS-INSCRITOS.md`)
Fase atual: **exploracao — ultimo braco da linha `δ_k`.** O pre-parecer `PP-001` respondeu que
o esboco de `IPR-P-002` **seria devolvido**, nomeou o defeito mais grave (`LT-005`, reciclagem
de metrica queimada — **corrigivel, nao fatal**) e fixou o menor conserto em tres partes,
nesta ordem: **(a)** portao de literatura de custo zero (arXiv:2508.18731, pode encerrar a
linha sozinho); **(b)** UMA medida — fixar o **alvo de mistura convergido** do ensemble `F`,
porque o `20·` herdado nao esta convergido e mover esse parametro por um fator 5 desloca
`z(F)` em +0,342/+0,386/+0,435, **comparavel ao valor inteiro alegado** (0,826/0,960/1,115);
**(c)** correcoes de redacao (declarar a classe do Artigo 3; trocar "ensemble" por "componente
alcancavel a partir de `B(n)`"). O `B-009` executa (a) e (b); (c) e do diretor, na proposta.
Briefing ativo: `pesquisa/lab/briefings/B-009-portao-de-literatura-e-alvo-de-mistura-convergido.md`
Briefings encerrados: `B-008-*` (cumprido, custo zero, gerou N-007); `B-007-*` (cumprido na
integra, 170,9s, 3,2% do teto, zero celulas puladas, gerou N-006); `B-006-*` (cumprido na
integra, 4/4 itens, zero escalas puladas, gerou N-005); `B-005-*` (cumprido na integra, 5/5
itens, gerou N-004); `B-004-*` (cumprido na integra, 4/4 itens, gerou N-003); `B-003-*`
(cumprido, gerou N-002); `B-002-*` (cumprido, gerou N-001); `B-001-*` (superado, nao executar)
Proposta ativa: nenhuma. **`IPR-P-001` retirada em 28/jul sem ter sido escrita** —
motivo completo em `propostas/fila.md`. A proxima proposta deste lab sera
`IPR-P-002`; o numero 001 fica queimado de proposito, para que a linha nao seja
ressuscitada por engano.

Governança: `obsidian/labs/_governanca/` (`constituicao.md` v2.0.0, `protocolo.md`,
`orcamento.md`). Não há cópia local dessas regras.

## 🔴 DECISÃO DE ESCOPO (2026-07-30, delegada pelo dono) — a linha `δ_k` tem TETO DE CICLOS

**A linha continua, com prazo.** São **3 ciclos não-ociosos** a partir de 30/jul para
produzir **proposta escrita** (`IPR-P-002`). Não saindo, a linha `δ_k` é **arquivada com
nota**, e o lab volta a H1/H2/H4 ou é encerrado. Este teto existe porque o Artigo 7.4
**nunca vai disparar aqui** — cada ciclo entrega negativo de qualidade, logo tem ganho —
e sem um prazo explícito a esteira de confundidores gira para sempre com trabalho
impecável (7 ciclos, 0 propostas até aqui).

**O teto de recompensa da linha CAIU duas vezes e isso é decisivo para o que fazer:**

- o **numerador** de `δ_k` é **literatura**: a contagem de `k`-uplas duas a duas coprimas
  tem fórmula fechada (Tóth 2002, produto de Euler `A_k`), e ela **já estava citada no
  próprio código do lab** desde antes (`codigo/exp03_euler_product_dk.js`, linhas 8 e 11).
  O resíduo **não pode viver no numerador** (`N-006` §7c);
- logo **só resta o denominador** `⟨N_k(null grau-preservado)⟩`. E é exatamente aí que
  está o vão registrado como **`OP-037`**: não há assintótica para grafos com graus que
  desviam `Θ(n)`.

⚠️ **CORREÇÃO À "Pergunta 0" DA `N-006` — leia antes de gastar um ciclo com ela.** A
`N-006` §14 recomenda perguntar se Isaev–McKay (`arXiv:1801.09813`) cobre a faixa do
`TCG_n`. **Isso já foi respondido, três vezes, e a resposta é NÃO:** `L-001` (via `N-002`),
`L-002` (via `N-003`, com a violação **medida**: `‖Δ‖_∞/n` = 0,351–0,372, **não
decrescente**, contra o `≤ n^{−1/2+ε}` que a condição (1.2) exige) e `L-003` (d), que leu
a condição verbatim e mostrou que ela tem duas metades. **Não re-derive pela quarta vez.**
O que **é** legítimo e ainda não foi feito: procurar **extensões posteriores** de
Isaev–McKay que relaxem (1.2) — outro artigo, não este. Custo: um abstract.

**Como gastar os 3 ciclos, em ordem de fechamento:** (1) a extensão bibliográfica acima
(custo zero, pode fechar a linha sozinha); (2) se não fechar, **pré-parecer** (`MU-003`)
sobre um esboço de `IPR-P-002` — pare de adivinhar se seria devolvida, **meça**; (3) o
conserto que o pré-parecer apontar, ou o arquivamento.

**A `IPR-P-002` agora tem forma declarável.** A constituição v2.1.0 (30/jul) tipou o
Artigo 3: a afirmação do lab é de classe **ESTIMATIVA**, e o 3.1 para estimativa pede
*valor estável sob ≥2 métodos independentes com discrepância menor que o efeito* — que é
o que o `Exp07` já fez. O 3.2 continua exigindo **dois nulos distintos**, e "distintos"
agora está definido: **diferem no que preservam**. O β canônico **não** conta.

---

## Onde este lab está (resumo — a fonte é `../LOG_PESQUISA.md`)

Linha ativa: **H5**, o déficit `δ_graus(k,n) = N_k(TCG)/⟨N_k(null grau-preservado)⟩`
no grafo de coprimalidade. As hipóteses H1, H2 e H4 do README nunca foram testadas.

Melhor resultado: **R2** (Exp07 — universais exatos + β-model no core,
`δ_∞(3) ≈ 0,9293`, dois métodos independentes concordando a ~1%).
Resultado mais forte: **Exp09** — `δ_Paley = 1,0000` (q≥53) contra `δ_TCG < 1`,
contraste de 436× sob protocolo idêntico, ~~e o déficit é assinatura de heterogeneidade
aritmética de graus~~.

> **Correção de 2026-08-02 (ciclo 10), e ela estava vencida.** A frase riscada acima é
> **proibida sem qualificador** desde 29/jul (item 12 do "O que NÃO fazer", `LT-015`) e
> continuava aqui como "resultado mais forte". Está **refutada por medida**, não por cautela:
> `K(P,2)` tem `cvGraus = 0` **exato** e mesmo assim `δ_k < 1` a 15,4–51,9 σ (heterogeneidade
> **não é necessária**), e no par melhor casado em densidade o **regular** tem o déficit
> **maior** (`cvGraus` **não ordena** o efeito). O contraste de 436× também é **específico de
> k=3**: cai para 4,6× (k=4) e 1,9× (k=5) e **inverte** em q=101 (`LT-010`). Nenhum número do
> `Exp09` é invalidado; o que cai é o que eles podem significar.

Pendências declaradas para R3 (do Exp07): referências ✅ verificadas no Exp09;
🟡 reprodução por método independente; 🟡 prova formal do limite.

## ⚠️ Portao do brain — tabela condensada (a partir do ciclo 8, teto de tamanho do protocolo)

> Secoes dos ciclos 4-7 ficam em `estado-historico.md`, na integra (§43). Uma linha por ciclo.

| ciclo | termos buscados | achados/IDs | ausencias novas |
|---|---|---|---|
| 8 (30/jul) | `Isaev`, `McKay`, `subgraph`, `dense random`, `specified degree`, `forbidden edge`, `Kubilius`, `Toth`, `Erdos-Kac`, `Ryser` (objetos do B-008) | nenhum hit em `STATE.md`/`REGISTRY.md`/`RETRACTIONS.md` | zero ocorrencias de todos os termos acima — consistente com os portoes dos ciclos 4-7 (nenhum precedente interno alem de `C-074`/`C-075`/`C-100`/`C-101`/`C-105`, ja registrados) |
| 9 (01/ago) | `coprimal`, `clique`, `grau-preserv`, `degree sequence`, `Paley`, `δ_k` (objetos da T-009) | `F-09`: `C-074`/`C-075` (contagem de clique em Paley — **nao** e razao real/nulo); `F-03`: `P-005` (coprimalidade espectral) | `δ_k` **ausente do REGISTRY sob qualquer nome**; nenhuma retratacao toca a linha (`R-04` e homonimo do `GRC`) |
| **10 (02/ago)** | `Isaev`, `McKay`, `enumerat`, `degree sequence`, `grau-preserv`, `coprimal`, `delta_k`/`δ_k`, `mixing`, `swap`, `mistura` (objetos do B-009) | so `coprimal` devolve: `C-100` (limite espectral λ₁/N do grafo de coprimalidade, ✅ 16/jul) e `F-03`/`P-005` — **objetos distintos** (espectro, nao razao de contagens) | zero hits para os outros nove termos em `STATE.md`/`REGISTRY.md`/`RETRACTIONS.md`. Confirma o ciclo 9: **`δ_k` nao aparece**, nenhuma retratacao toca o objeto |

## Contadores

- ciclos concluidos: 7   (T-002/B-002→N-001; T-003/B-003→N-002; T-004/B-004→N-003;
  T-005/B-005→N-004; T-006/B-006→N-005; T-007/B-007→N-006; T-008/B-008→N-007, as sete
  entregues e aceitas) **+ `T-009` (pre-parecer, entregue como `PP-001`; nao e exploracao e
  nao entra nesta contagem — protocolo 3b)**
- **ciclos gastos do teto do dono (3, a partir de 30/jul): 2** — ciclos 9 e 10. Resta **1**.
- **ciclo 11 (03/ago): ganho.** O diretor leu o disco antes de aceitar o `status: falhou`, e a
  `T-010` **estava completa** — desfecho **C** determinado, linha `δ_k` a arquivar, `grauMin`
  reconciliado (a `N-005` esta certa; a `N-006` nao e reproduzida por nenhuma convencao). Um
  ciclo que teria sido lido como perdido entregou o **fechamento** da linha principal do lab.
- ciclos sem ganho consecutivos: **0**   (o ciclo 10 **teve ganho** por duas vias do
  `protocolo.md`: o `PP-001` **decidiu entre explicacoes rivais** sobre por que o esboco
  travava — a resposta e `LT-005` provisoria, nao defeito fatal — e a `N-005` foi
  **arquivada com motivo** pelo Artigo 6.4; gatilho do Artigo 7.4 = 5)
- notas abertas (Artigo 6.4): **2** — `N-006` (2 notas posteriores) e `N-007` (1 nota
  posterior). **`N-005` ARQUIVADA neste ciclo.** As duas abertas continuam sendo a base
  numerica declarada da futura `IPR-P-002` e fecham no ciclo 3 do teto do dono, junto com a
  proposta escrita ou com o arquivamento da linha.
- exploracoes desde a ultima confirmacao: 8   (SEM teto de proporcao — Artigo 6.1 reescrito
  em 26/jul; vale o slot de bootstrap, que devolucao NAO consome). **O pre-parecer `T-009`
  NAO conta aqui** — protocolo 3b.
- confirmacoes concluidas: 0
- tentativas gastas na linha `δ_k` (Artigo 6.3, teto 2): **1** — timeout de T-001, inalterado
  neste ciclo. O `B-009` e tratado como **a mesma linha** `δ_k`, nao como linha nova.
  **A tentativa restante so pode ser gasta pelo desfecho B do `B-009`** (`F` fora da faixa no
  alvo de mistura convergido, com o portao de literatura fechado em "nao cobre"). Nos
  desfechos A, C e D a linha e arquivada e a tentativa **nao** se gasta.
- ciclos nao-ociosos gastos nesta semana: 9   (**informativo, NAO e trava — teto de ciclos
  REMOVIDO pelo dono em 2026-07-30, por inteiro, nem global nem por lab**;
  `_governanca/orcamento.md` e `protocolo.md` confirmam. B-001..B-009. O que trava um lab
  agora e conclusao pendente — Artigo 6.4, 6.3, 7 — nao relogio.)

> Nota de correcao (30/jul): as duas linhas acima desta ("teto: 10, restam 3") citavam um
> teto de ciclos que **ja foi removido** pelo dono na mesma data — o contador continuava
> sendo tratado como trava neste arquivo mesmo depois da mudanca de governanca, o que e
> exatamente o tipo de defasagem entre Markdown e regra vigente que a regeneracao do
> preflight existe para prevenir no `brain.db`, mas que nao tem equivalente automatico para
> `estado.md` de lab. Corrigido neste ciclo; nenhuma decisao anterior foi invalidada porque
> nenhuma dependia do teto (o lab nunca chegou perto dele).

> Nota de contagem: os Exp01–Exp09 **não** entram nestes contadores. Foram feitos
> antes da inscrição, fora do protocolo do loop, e contá-los retroativamente
> falsearia tanto o orçamento quanto o teto de exploração. O histórico deles fica
> em `../LOG_PESQUISA.md` e `../LOG.md`.

## T-009 (pre-parecer) — PROCESSADA em 2026-08-02

Entregue: `pesquisa/lab/notas/PP-001-pre-parecer-esboco-ipr-p-002.md`. Custo zero de
computacao, nenhuma faixa tocada, faixa limpa intacta. **Texto integral do despacho preservado
em `estado-historico.md`** (§43).

**Parecer ACEITO integralmente.** Resumo do que ele decidiu, porque e o que governa o ciclo 3:

- **seria DEVOLVIDO.** Defeito mais grave: **`LT-005`, reciclagem de metrica queimada** — a
  `zTriagem_k` produziu o negativo ("`δ_k` **nao separa** o `TCG_n` do ensemble `F`", 12/12) e
  o esboco a trazia de volta como evidencia positiva com o alvo trocado. **Corrigivel, nao
  fatal**, e a razao e medida: a queima ocorreu no alvo `20·`, que a propria `N-006` §4.2 mede
  como **nao convergido**. Terminar o red team no alvo certo **nao e reciclar** — e completar
  o teste interrompido;
- **oito defeitos secundarios**, dos quais dois devolvem sozinhos: **D9** (o esboco declara
  teto apoiado numa referencia que ele mesmo nomeia e nao leu) e **D3** (o desenho nao pode
  satisfazer o Artigo 3.2 nem em principio — com 20 realizacoes por celula **nao existe**
  percentil 99 empirico; a resolucao e ~p95). Ver `LICOES-TRANSFERIVEIS.md` `LT-017` e
  `ROADMAP` `OP-045`, criados neste ciclo;
- **menor conserto, em tres partes e nesta ordem:** (a) portao de literatura de custo zero
  (arXiv:2508.18731) — **logicamente anterior a tudo, pode encerrar a linha sozinho**;
  (b) **UMA** medida: fixar o alvo de mistura convergido do `F`; (c) redacao — declarar a
  classe do Artigo 3, trocar a tese da ordenacao pelo **binario** `tcgDentroDaFaixa_k`, e
  trocar "ensemble" por "componente alcancavel a partir de `B(n)`".

**Decisao do diretor:** (a) e (b) viraram o `B-009`, sem acrescentar nada; (c) e do diretor e
entra na `IPR-P-002` no ciclo 3, se ela for escrita.

**Ressalva de governanca que o parecer sinalizou e nao decidiu — DECIDIDA AQUI:** a medida do
item (b) e **calibracao de parametro, nao confirmacao**, e por isso roda em **faixa ja
contaminada** (`n ≤ 60`) e **nao** conta como faixa nao contaminada para efeito do Artigo 3 /
passo 5 do `protocolo.md`. A faixa limpa (`INT`/`COMP` `n ∈ {80,100,120}`, `TCG_n` `n > 60`)
fica **integralmente reservada a confirmacao**, se houver. Gastar holdout antes de fixar o
alvo produziria resultado nao-interpretavel.

**Tres pendencias registradas do ciclo anterior, e o que este ciclo fez com cada uma:**

1. **`grauMin(TCG_n)` divergente entre `N-005` §3.1 (8/10/14/16) e `N-006` §5.1 (7/9/11/13)**,
   4/4 escalas. Continua sendo **trava declarada da `IPR-P-002`**. **Enderecada:** virou o
   item 2 do `B-009` (recontagem inteira exata, custo de segundos). Se nao for reconciliada, a
   proposta **nao pode citar `grauMin`**;
2. **arXiv:2508.18731 nao lido** — virou o item 0 do `B-009`, com condicao de aborto;
3. **frase "δ discrimina heterogeneidade aritmetica de graus"** ainda constava como "resultado
   mais forte" no topo deste arquivo, apesar de proibida desde 29/jul. **Corrigida neste ciclo**
   (ver "Onde este lab esta").

## Tarefa delegada

- id: T-011
- tipo: exploracao
- referencia: `pesquisa/lab/briefings/B-009-portao-de-literatura-e-alvo-de-mistura-convergido.md`
- instrucoes: **REDACAO DA `N-008` A PARTIR DO CHECKPOINT QUE JA ESTA EM DISCO. ZERO COMPUTACAO
  NOVA. NAO RODE O `B009-alvo-convergido.js` NEM NADA.** A `T-010` **nao falhou
  cientificamente**: o plano do `B-009` foi **concluido dentro do orcamento** (`parede total:
  87,7s` de 1 800s; `celulas puladas: 0`; `parou por: plano concluido dentro do orcamento`). O
  que faltou foi **so a nota**. Fontes, ja em disco:
  `pesquisa/lab/scratch/B009-parcial.json` (325 KB, checkpoint completo) e
  `pesquisa/lab/scratch/B009-run.log` (26 KB).
  **O desfecho JA ESTA DETERMINADO e voce NAO o reabre** — a nota **documenta**, nao decide. Os
  tres itens do `B-009` voltaram assim, e os numeros abaixo sao para voce conferir contra o
  checkpoint, nao para recalcular:
  **Item 0 (portao de literatura):** **NAO COBRE** (`B009-run.log` linha 6 — decidido antes do
  script, custo zero). Logo **nao** e o desfecho A.
  **Item 1 (alvo de mistura):** o ensemble **`F` CONVERGIU**; `ALVO DE OPERACAO = 500x`, o menor
  da cadeia `100x→500x→2500x` com `|driftDeltaEmErrosPadrao_k| < 1` em **3/3** de `k`
  (`100x→500x`: −0,213 / +0,018 / +0,282; `500x→2500x`: −0,599 / −0,426 / −0,288). E no alvo
  convergido **`tcgDentroDaFaixa_k = true` em 3/3**: `k=3` `z=1,288`; `k=4` `z=1,398`; `k=5`
  `z=1,510` (idem em 2500x: 1,210 / 1,396 / 1,580).
  **Item 1b (`R`):** **NAO CONVERGIU** em 2500x (drift de −1,849 a +1,992 e.p.). `R` era o
  ultimo da fila e **cortavel**; registre como limitacao declarada, **nao extrapole**, nao
  ajuste curva, nao escolha alvo por conveniencia.
  **Item 2 (`grauMin`):** reconciliado por recontagem inteira exata — **a `N-005` esta certa**
  (8/10/14/16 em `n=30/40/50/60`, convencao **A canonica `1..n`**); a `N-006` (7/9/11/13) **nao
  e reproduzida por nenhuma das quatro convencoes testadas** (A/B/C/D), 0/4 escalas. Registre
  qual convencao cada uma usou.
  **Ground truth (§30):** passou antes de qualquer numero novo — `K_10`/`K_12` exatos;
  `mIncidencia = mTcg = mGcd` em 4/4 escalas; `d3/d4/d5` do `TCG_n` **BIT-EXATOS** contra
  `B004-parcial.json` em 4/4.
  **=> Bifurcacao pre-declarada do `B-009`: desfecho C** (nao cobre **e** `F` continua dentro da
  faixa no alvo convergido). A nota deve **dizer isso explicitamente** e recomendar
  **`arquivar a linha δ_k`** — negativo limpo. **Refutacao pre-registrada e GANHO**, nao
  fracasso; escreva-a como resultado, sem linguagem de derrota e sem "vitoria parcial"
  (Artigo 2.3).
  **Obrigatorio na nota:** as faixas tocadas (todas ja contaminadas, `n ≤ 60`; **a faixa limpa
  `INT`/`COMP` `n ∈ {80,100,120}` e `TCG_n` `n > 60` NAO foi tocada** — confirme no log);
  leitura **por celula**, `k=3,4,5` nunca agregados (`LT-010`); mediana e assimetria como
  **sensibilidade declarada** ao lado da media, sem trocar o baseline (`LT-011`); a secao
  **"Achado nao previsto"** preenchida (ou "nenhum"); e a secao **`## Desfecho`** com esse
  cabecalho **exato, sem numero** — o `verificar-loop.js` casa `/^##\s+Desfecho/i` e a forma
  numerada nao e reconhecida (ver `OP-051`).
  **PROIBIDO:** rodar qualquer script; tocar a faixa limpa; escrever bloco de criterios ou
  qualquer arquivo em `propostas/` (Artigo 1); alterar `hipoteses.md`, `avancos.md`,
  `diario.md`, `LOG_PESQUISA.md` ou `estado.md`; reabrir a bifurcacao.
  **Onde gravar:** `pesquisa/lab/notas/N-008-portao-de-literatura-e-alvo-de-mistura-convergido.md`.
  Teto de parede 30 min (e redacao).
- status: concluida
- resultado: `pesquisa/lab/notas/N-008-portao-de-literatura-e-alvo-de-mistura-convergido.md` — desfecho C confirmado (item 0 NAO COBRE; F convergiu no alvo 500x, tcgDentroDaFaixa_k=true em 3/3 de k, tambem 3/3 em 2500x; grauMin reconciliado, N-005 correta pela convencao A). Recomendacao: arquivar a linha δ_k como GANHO (refutacao pre-registrada). Ground truth passou. Faixa limpa intacta. Duas discrepancias numericas menores contra o texto de estado.md registradas na nota (drift min do R e convencao B do grauMin), nenhuma altera o desfecho.

## Historico de tarefas encerradas

- **`T-010`** (exploracao, ref. `B-009`) — marcada `falhou (timeout)` pelo executor em
  02/ago, **reclassificada como falha FORMAL em 03/ago pelo diretor**, ao ler o disco. A
  computacao **terminou** (`87,7s` de um teto de `1 800s`, `celulas puladas: 0`, `parou por:
  plano concluido dentro do orcamento`), com checkpoint completo em `B009-parcial.json` e log
  em `B009-run.log`; o executor morreu **depois** de concluir e **antes** de escrever a
  `N-008`. **NAO consome tentativa do Artigo 6.3** — falha de camada de entrega, nao de
  ciencia (mesmo tratamento do desfecho E do `B-009`). Redespachada como `T-011`, so redacao.

## Texto historico da T-010 (auditoria — NAO e tarefa, NAO e delegacao)

> Preservado apenas para auditoria (§43). O conteudo integral tambem esta no proprio `B-009`.

- id: T-010 (ENCERRADA)
- instrucoes originais: **Execute o `B-009` na integra e na ordem que ele fixa.** Ele e o conserto
  minimo que o `PP-001` nomeou, e nada alem dele. Resumo operacional (o briefing manda; isto
  aqui e so o indice):
  **Item 0 — PORTAO DE LITERATURA, custo ZERO, e a PRIMEIRA coisa.** Ler o **enunciado do
  teorema** (nao so o abstract) de Isaev-McKay, *"Asymptotic enumeration of graph factors by
  cumulant expansion"*, **arXiv:2508.18731**, e responder **uma** pergunta: cobre o regime do
  `TCG_n` (densidade 0,6220-0,6368; `cvGraus` ≈ 0,39; `‖Δ‖_∞/n` = 0,351-0,372 nao decrescente;
  `n ∈ {30,40,50,60}`)? **Se COBRE: PARE, nao rode nada, e recomende o arquivamento da linha
  `δ_k`** — o denominador vira literatura, o numerador ja e (Toth 2002) e o teto vai a zero.
  **NAO releia** arXiv:1801.09813 nem arXiv:2510.24276: os dois ja fecharam NEGATIVO por
  medida propria do lab (`OP-037`, `N-007`).
  **Item 1 — ALVO DE MISTURA CONVERGIDO** (so se o item 0 nao abortar): `zTriagem_k` e
  `tcgDentroDaFaixa_k` do ensemble **`F`**, **n = 60**, **k ∈ {3,4,5}**, alvos **`500·`** e
  **`2 500·`** incidencias, 20 realizacoes, **partindo do `scratch/B007-desconfundir-F.js`**
  (o `fatorAlvo` ja e parametro de `triagem()`; **nao reescreva o construtor**). Ground truth
  bit-exato obrigatorio antes de qualquer numero novo: reproduzir `F`, n=60, `fatorAlvo=20`
  contra `B006-parcial.json`/`B007-parcial.json` pelas tres variaveis por `k`
  (`deltaTriagemMedio_k`, `deltaTriagemStd_k`, `zTriagem_k`) — falhou, **aborte e reporte como
  FORMAL**. **Criterio de convergencia PRE-DECLARADO no briefing, nao o reinvente:** cadeia
  `100· → 500· → 2 500·`; alvo de operacao = o **menor** alvo com
  `|driftDeltaEmErrosPadrao_k| < 1` para **todos** os `k`. Nao convergiu ⟹ declare
  "nao convergiu em 2 500·" e **nao extrapole**.
  **Item 1b — o mesmo para o ensemble `R`**, e ele e o **ultimo da fila**: se o teto de parede
  cortar, corte o `R`, registre em `puladas` com motivo, e entregue o `F` completo.
  **Item 2 — reconciliar `grauMin(TCG_n)`** por recontagem inteira exata em `n ∈ {30,40,50,60}`
  (`N-005` §3.1 diz 8/10/14/16, `N-006` §5.1 diz 7/9/11/13). Diga qual esta certa **e por qual
  definicao**.
  **Obrigatorios transversais:** checkpoint em `B009-parcial.json` apos CADA
  `(item, ensemble, escala, alvo)` (`LT-009` — a `T-001` deste lab rodou >6h e entregou zero
  artefato); ordem do barato para o caro; teto de parede **1 800 s**; mediana
  (`delta3/4/5Mediana`) e `assimetriaNull3/4/5` como **sensibilidade declarada**, sem trocar o
  baseline da media (`LT-011`); leitura **por celula**, nunca agregando `k` (`LT-010`); secao
  **"Achado nao previsto"** na nota (se nada, escreva "nenhum").
  **PROIBIDO:** abrir a faixa limpa (`INT`/`COMP` `n ∈ {80,100,120}`; `TCG_n` `n > 60`); criar
  seed novo, ensemble novo (`M2`, `W2`), invariante nova ou escala nova — **o eixo deste
  briefing e um so, o alvo de mistura**; escrever bloco de criterios ou qualquer arquivo em
  `propostas/` (Artigo 1); rodar o item 1 antes de decidir o item 0.
  **Declaracao de consulta ao brain (AGENTS.md §1), feita pelo diretor em 2026-08-02:** esta
  na secao 1 do `B-009`, com os dez termos buscados e o resultado nos tres arquivos. Resumo:
  **zero hits** exceto `coprimal` (→ `C-100`, espectro — objeto distinto); **`δ_k` nao aparece
  no REGISTRY sob nenhum nome**; **nenhuma retratacao toca o objeto**.
  **Licoes vinculantes:** `LT-005` (metrica queimada — este briefing a **completa**, nao a
  recicla), `LT-009`, `LT-010`, `LT-011`, `LT-012`, `LT-014` (nao inferir cobertura do
  abstract), `LT-016`, e a nova `LT-017` (o orcamento de amostragem e parametro livre do
  pre-registro).
  **Onde gravar:** nota em
  `pesquisa/lab/notas/N-008-portao-de-literatura-e-alvo-de-mistura-convergido.md`; script em
  `pesquisa/lab/scratch/B009-alvo-convergido.js`; checkpoint `B009-parcial.json`; log
  `B009-run.log`.
- status historico: `falhou (timeout)`, marcado pelo executor em 2026-08-02T16:53:38Z.
  **RECLASSIFICADO em 03/ago como falha FORMAL** — ver "Historico de tarefas encerradas".
- resultado historico: a linha dizia "(nenhum — timeout sem entrega)" e **estava errada**: o
  checkpoint `B009-parcial.json` e o `B009-run.log` estavam completos em disco desde
  02/ago 00:51 (local). Nenhuma nota foi escrita, so isso.

---


## Ciclo 3 do teto do dono — RESOLVIDO EM 03/ago: desfecho **C**

**Ja aconteceu; nao reabra julgamento.** As cinco bifurcacoes da `N-008` estavam pre-decididas
na secao "Leitura pre-declarada" do `B-009`, **todas terminais**, e os tres itens voltaram
(fonte: `scratch/B009-run.log`, `scratch/B009-parcial.json`):

- item 0 = **NAO COBRE** ⟹ nao e A;
- `F` **convergiu**, alvo de operacao **500x**, e `tcgDentroDaFaixa_k = true` em **3/3**
  (`z` = 1,288 / 1,398 / 1,510) ⟹ **desfecho C**;
- `R` nao convergiu, mas `R` e o item cortavel 1b e nao entra na bifurcacao (que e sobre `F`).

**Acao determinada: ARQUIVAR a linha `δ_k` com nota.** Executa-se no proximo ciclo, com a
`N-008` na mao (`T-011` e so redacao). **A tentativa restante do Artigo 6.3 NAO se gasta** — ela
so se gastaria no desfecho B. **O teto do dono nao foi estourado: ele foi RESOLVIDO** — a linha
fecha por refutacao pre-registrada, que e **ganho**, nao expiracao de prazo.

Tabela original preservada (§43):

| desfecho da `N-008` | acao do diretor no ciclo 3 |
|---|---|
| **A** — item 0 diz COBRE | **arquiva a linha `δ_k`** com nota (Artigo 6.4); Artigo 5.3 para qualquer numero reaproveitado |
| **B** — nao cobre **e** `F` sai da faixa no alvo convergido | **escreve a `IPR-P-002`** (classe do Artigo 3 declarada; tese = o **binario** `tcgDentroDaFaixa_k(F)` no alvo pre-registrado, **por celula**; "componente alcancavel a partir de `B(n)`" no lugar de "ensemble"; **SEM bloco de criterios**, Artigo 1.1) e despacha revisao adversarial |
| **C** — nao cobre **e** `F` continua dentro no alvo convergido | **arquiva a linha** — negativo limpo, e refutacao pre-registrada e ganho |
| **D** — nao convergiu em `2 500·` | **arquiva a linha**, motivo = limitacao de metodo, e registra a pergunta no `ROADMAP` |
| **E** — ground truth falhou | defeito **FORMAL**, nao conta tentativa; redespacha so o construtor |

Antes de escrever a proposta no desfecho B, releia: `LT-007` (features vs pontos — sao 4
escalas), `LT-010` (declarar em que `k`, **nao** agregar), `LT-012`, `LT-016`, `LT-017`, e os
itens 12, 14, 15, 16 e 17 do "O que NAO fazer". **A tentativa restante do Artigo 6.3 so se
gasta no desfecho B.** E se a proposta sair: `grauMin` **nao pode** ser citado enquanto o item
2 do `B-009` nao o reconciliar.

**Depois disso, em qualquer dos desfechos: o proximo ciclo e o PASSE DE CONSOLIDACAO** —
fundir o "O que NAO fazer" (17 itens contra o teto de 15) e terminar de encolher este arquivo.

## Pendencias de escalada ao usuário

(nenhuma)
