# Direcoes - `SCH`

Candidatos a briefing/proposta, observacoes de acompanhamento, licoes de desenho e
levantamentos bibliograficos. **Nada aqui e briefing oficial nem proposta.**

## Candidatos a briefing/proposta

### D-001. Atribuicao da Lei do Ressonador — ENCERRADA em 02/ago

Despachada como `B-001` (01/ago), executada como `N-001` (02/ago), **arquivada** no ciclo 2.
O criterio de morte disparou com folga: bifurcacao **(A)** em **7/7** discriminantes
(`ratio_real` dentro de `⟨ratio_null⟩ ± 2σ`, maior desvio `0.62σ`), com o valor absoluto
predito por **zero parametro ajustado** em 87/87 pares `(D,q)`. **Nao reabrir:** a linha esta
fechada como descoberta e registrada como validacao numerica da literatura (Artigo 5.3).
Fecha a clausula 2 de `OP-029`.

### D-002. A lei `(D/q)` vale para ordens NAO-MAXIMAIS? — candidato principal

**Classe provavel: D1** (estende, nao refuta). **O que o torna legitimo:** a `N-001` mediu 7
discriminantes **fundamentais, de classe 1**. Ordem de condutor `f > 1` e **objeto novo** —
nao e re-pesquisa de `C-010` nem de `C-106`. E o lab ja **tem** as curvas na mao, por
acidente: as 3 linhas mal-rotuladas de `codigo/conjectura_ressonador.js` sao exatamente
`disc = −27` (condutor 3 sobre `Q(√−3)`) e `disc = −28` (condutor 2 sobre `Q(√−7)`) — ver
`OP-048`.

**Por que vale a pena:** a deducao do item 2 da `N-001` (imagem de Galois no normalizador de
Cartan ⟹ `excesso₊ = q(3q−4)/(2(q−1)²)`, `excesso₋ = q(q+2)/(2(q²−1))`) pressupoe `q ∤ f`. Ela
**preve**, sem parametro novo, que ordens nao-maximais obedecam a **mesma** formula em todo
`q ∤ f`, e que `q | f` seja a excecao. Isso e uma predicao de zero parametro sobre objeto nao
medido — o desenho mais forte que este lab produziu ate agora, e ja validado uma vez.

**Criterio de morte, escrever no briefing:** `excesso_real` fora de `±3 z_binomial` do predito
em qualquer `(D,q)` com `q ∤ f` ⟹ a extensao morre e o enunciado de `C-010` fica **restrito a
discriminantes fundamentais** (o que ja seria resultado, e melhor que o atual).

**Pre-condicoes que o briefing tem de carregar:** (i) a faixa `D` autorizada precisa ser
**ampliada** para `{−27, −28}` — hoje o `estado.md` autoriza so os 7 fundamentais; (ii)
determinar o disc CM **empiricamente** por `4p − a_p² = |D|b²` antes de medir qualquer coisa
(portao de identidade, `LT-003`) — nao confiar em rotulo de tabela, que e justamente o que
falhou; (iii) o ground truth §30 do `s1_ap_cm.js` roda igual e e barato.
**Custo estimado:** baixo — o motor de `pesquisa/lab/scratch/` ja existe e roda `10^6` em
minutos. ⛔ Continua valendo: `p >= 10^8` e `ap_D7_10M.csv` **reservados**; nao editar
`codigo/`; nao reabrir M₂ EC.

### D-003. Class number `h > 1` como celula construida

**Classe provavel: D1.** O `LOG_PESQUISA.md` (Fase 4) afirma que *"curvas com class number
`h > 1` tambem exibem o mesmo comportamento"* — afirmacao **anterior ao loop**, sem
pre-registro e sem nulo. A `N-001` so tocou `h = 1`. E a mesma predicao de zero parametro
(a imagem de Galois nao depende de `h`), logo o teste e barato e o desfecho e informativo nos
dois sentidos. **Candidato a fundir com o D-002 num unico briefing** — as duas sao "a formula
do item 2 sobrevive fora da familia em que foi verificada?", e um so ciclo cobre as duas.

### D-004. Fechar a fragilidade declarada do item 2 (fonte primaria)

**Nao e briefing — e levantamento (Artigo 5), cabe em ciclo ocioso.** A `N-001` declara, com
todas as letras, que o enunciado de imagem de Galois esta apoiado em **ficha conferida, nao
lida**: Serre, *Invent. Math.* **15** (1971/72), 259-331; Lang & Trotter, Springer LNM **504**
(1976); Deuring, *Abh. Math. Sem. Hamburg* **14** (1941), 197-272. A enumeracao exaustiva do
grupo verifica a **aritmetica da deducao**, nao o enunciado. Enquanto isso nao fechar, todo
resultado que descenda do item 2 carrega a ressalva por escrito. ⚠️ Resumo de motor de busca
**nao vale** (`AGENTS.md` §5 e o precedente de dois ciclos perdidos por atribuir a dois
artigos um mecanismo que nenhum continha).

## Observacoes de acompanhamento

- **2026-07-30** - lab inscrito no loop. Esqueleto `pesquisa/` criado; contadores em zero.
- **2026-08-01** - `B-001` emitido; `T-001` delegada. Faixa limpa `p >= 10^8` reservada e
  intacta.
- **2026-08-02** - `T-001` **concluida**. `N-001` entregue e arquivada. Novos em
  `pesquisa/lab/scratch/`: `lib_cm.js`, `s0_diag_curvas.js`, `s1_ap_cm.js`, `s2_predicao.js`,
  `s3_nulo.js`, `s4_generica.js`, `s5_manchete.js`, checkpoints `ck_*.json` e saidas
  `out_s3_1e6.txt`, `out_s3_1e5.txt`, `out_s4_1e6.txt`. **Faixa limpa `p >= 10^8` continua
  intacta** e `codigo/ap_D7_10M.csv` **nao foi lido** (declarado na nota). Nada em `codigo/`
  foi editado.

## Licoes de desenho

> Como desenhar o **proximo** experimento — nao sobre a hipotese encerrada.

- **2026-08-01 (do portao do brain, nao de veredito).** Antes de aceitar o "primeiro passo
  sugerido" herdado de uma inscricao, conferir cada **clausula** dele contra o `REGISTRY`
  separadamente. `OP-029` tinha duas: a primeira ja entregue por `C-106`, a segunda viva.
  Aceitar a OP inteira teria gastado o slot de bootstrap re-pesquisando claim CONFIRMADO. O
  `ROADMAP` estava atras do `REGISTRY` — caso que o `protocolo.md` manda resolver pela leitura
  **conservadora**.

- **2026-08-02 (da `N-001`) — quando existir contagem exata, DERIVE ANTES DE RODAR.** O item
  que mais rendeu no ciclo nao foi o nulo: foi a predicao de **zero parametro ajustado**
  obtida por contagem de classes de conjugacao, conferida por **enumeracao exaustiva do grupo**
  em `q ∈ {5,7,11,13}` antes de qualquer medida em primos. Ela serviu a **tres** propositos de
  uma vez — nulo mais forte possivel, teste de sanidade do motor, e criterio de leitura da
  celula construida (a curva sem CM nao da `1`, da `excesso₀(q)`, e o medido acompanhou em
  13/13). **Regra para este lab:** se o objeto tem grupo por tras, a contagem exata entra no
  briefing como **item 1**, antes do item caro.

- **2026-08-02 (da `N-001`) — o portao de identidade vem antes do observavel, e vale para
  CONSTANTE de tabela.** A nota determinou o discriminante CM de cada curva **empiricamente**
  (`j`-invariante + `4p − a_p² = |D|b²` em ate 40 primos) antes de medir, e foi so por isso que
  o defeito de rotulo apareceu. Todo briefing futuro deste lab que nomeie uma curva por
  discriminante **mede o discriminante**; nao confia na tabela.

- **2026-08-02 (da `N-001`) — declare o que o nulo arrasta junto, com numero.** Preservar
  `|a_p|` fixa a paridade de `N_p` e **toda** estatistica que dependa so de `a_p²` (medido
  identico ate 6 casas). Consequencia operacional: um teste com `q=2` sob esse nulo seria
  **vazio por construcao**, e nenhum controle estatistico avisaria. `LT-016`.

## Levantamentos bibliograficos

(vazio - o Artigo 5 exige **fonte primaria verificada**; resumo de motor de busca nao vale.
Ver `D-004`: ha tres referencias com **ficha conferida, nao lida**, e elas sustentam o item 2
da `N-001`.)
