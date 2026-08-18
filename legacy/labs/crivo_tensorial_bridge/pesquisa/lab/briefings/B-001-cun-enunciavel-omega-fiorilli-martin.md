# B-001. A CUN é sequer enunciável na forma "para todo `x >= q^2`"?

Emitido em: 2026-08-01
Executor: Sonnet
Entregavel: nota `N-001` em `pesquisa/lab/notas/`
Tipo: **exploracao** (slot de bootstrap do Artigo 6.1 — primeiro ciclo do lab)

---

## Portao do brain (AGENTS.md §1) — o que o diretor consultou ANTES de emitir

| fonte | termos buscados | achado |
|---|---|---|
| `brain/.research/STATE.md` | `tensorial`, `variancia`, `F-03`, `F-04` | F-01 (Uniformidade Tensorial) **MADURA**; nada que contradiga este briefing |
| `brain/.research/RETRACTIONS.md` (13 retratacoes) | `CUN`, `Parseval`, `C_k`, `variancia` | **Nenhuma retratacao toca a CUN nem a ponte BTT.** A mais proxima e **`R-04`** (retratou `C_k = O(k)` **forte**; a forma correta e `k log k`) — e justamente a forma que `C-003` usa, entao a cadeia esta do lado certo da retratacao. `R-03` retratou uma rota `CLT -> RH`; nao e esta |
| `brain/REGISTRY.md` | `Parseval`, `CUN`, `BTT`, `C-003`, `C-035`, `C-109`, `crivo` | **`C-003`** ✅ (cadeia `C_k ~ k log k`); **`C-109`** ✅ (teorema R4, No-Go de Parseval, `q` FIXO); **`C-110`** ✅ (**CUN Forte e FALSA** — a forma `V̂ <= (k ln k)^2/φ(q)` foi refutada, gap **crescendo** em `k`: 24x, 262x, 3892x para `k`=5,6,7); **`C-111`** ✅ (a reducao condicional BTT — **este e o claim deste lab**) |
| `brain/REGISTRY.md` §F-04 | status da rota de variancia | 🔒 "**RESOLVIDA POR TEOREMA**… nenhum proximo passo na rota de variancia (fechada por `C-109`). Sobrevive como **mapa de obstrucoes** → paper 10" |

### ⚠️ Correcao de referencia que este briefing ja aplica

O `estado.md` e o `LOG_PESQUISA.md` deste lab listam **`C-035` (a ponte BTT)** como ativo do
brain. **`C-035` NAO EXISTE no `REGISTRY.md`** (busca por ID, 01/ago). O claim real da ponte
BTT e **`C-111`**. A referencia foi corrigida nos dois arquivos neste ciclo. Executor: **use
`C-111`, nunca `C-035`.**

### Enquadramento do Artigo 5.3, declarado ANTES de gastar o slot

Este briefing **nao busca descoberta**. Ele e **auditoria de premissa** sobre material que o
proprio projeto ja classificou como conhecido: `C-109` registra que a identidade de Parseval e
sua consequencia sao **publicadas** (Fiorilli–Martin), e que `C-109` vale como *verificacao
independente*, nao contribuicao original. O teto de recompensa aqui e **um resultado negativo
bem fundamentado** — que e exatamente o valor declarado deste lab.

---

## Pergunta aberta

A CUN, como enunciada na proposta deste lab, e:

```
Para q = P_k# e x >= q^2:   V̂(k,x) := Var_a * φ(q) / x  <=  k * ln k
```

O quantificador e **"para todo `x >= q^2`", com `k` fixo**. A pergunta deste briefing e
anterior a qualquer medicao:

> **Existe alguma cota uniforme em `x` para `V̂(k, x)` com `k` fixo — ou o proprio
> enunciado da CUN e insustentavel, independentemente do que os dados mostrem?**

A duvida nasce de dentro do projeto. Duas pecas que nunca foram confrontadas:

1. **`analise_asintotica_cun.md` §5** (deste lab) funda a validade assintotica da CUN na
   **conjectura de Hooley**: `G(x;q) ~ x log q`, donde `V̂ = G/x ~ log q` e
   `lim_{k→∞} R(k) = 1`.
2. **`C-109`** (no `REGISTRY.md`) cita como sua fonte de literatura o artigo
   **Fiorilli–Martin, *Disproving Hooley's Conjecture*, arXiv:2008.05837**, e registra que o
   Teorema 1.2 desse artigo da, **incondicionalmente**, `G(x;q) = Ω(x (log_3 x)^2)` para todo
   `q` **fixo**.

Se essa leitura estiver correta e a normalizacao for a mesma, entao `V̂(k,x) = G(x;q)/x` e
**ilimitada em `x`** para `k` fixo — logo **nenhuma** cota da forma `V̂ <= k ln k` vale para
todo `x >= q^2`, para **nenhum** `k`. A CUN cairia por enunciado, nao por medida, e a hipotese
de `C-111` teria de ser reescrita como cota **num intervalo**, nunca "para todo `x`".

**Esta e uma leitura de segunda mao e pode estar errada.** E precisamente por isso que a
Frente A abaixo existe.

---

## Frente A — fonte primaria (Artigo 5; prioritaria; custo computacional ZERO)

Ler o **artigo primario** `arXiv:2008.05837` (Fiorilli–Martin). **Nao vale resumo de motor de
busca, nao vale citar `C-109` de volta** — *custo real ja pago pelo projeto: um levantamento
atribuiu a dois artigos um mecanismo que nenhum continha, porque copiou resumo automatico;
foram dois ciclos para retratar.*

Extrair e transcrever **literalmente** na nota:

1. o enunciado exato do **Teorema 1.2** (e de qualquer resultado Ω vizinho);
2. a **definicao exata** de `G(x;q)` usada por eles: peso (`Λ` / `θ` / contagem), se a soma e
   restrita a `(a,q)=1`, e qual media e subtraida;
3. o **quantificador em `q`**: "para todo `q` fixo", "para `q` numa familia", ou condicional;
4. o **quantificador em `x`**: e `limsup` ao longo de uma sequencia esparsa, ou vale para `x`
   suficientemente grande?

Depois compare, celula a celula, com a definicao operacional deste lab, lida **no
codigo-fonte**, nao nos documentos:

```
codigo/btt_r3_validation.py, funcao run_full_btt()   (linhas 69-118)
  var_a  = Σ_{a coprimo} (spoke_sums[a] − avg_psi)^2 / φ(q)     # media aritmetica, divide por φ(q)
  v_hat  = var_a * φ(q) / x
  spoke_sums[a] = Σ_{n <= x, n ≡ a (mod q)} Λ(n)                 # von Mangoldt, so n coprimo a q
```

**Bifurcacoes da Frente A (pre-decididas):**

- **A1 — normalizacao IDENTICA e o Ω vale para `q` fixo, `x` grande.** Entao a CUN "para todo
  `x >= q^2`" e **FALSA para todo `k >= 2`, por teorema publicado**. Recomendacao obrigatoria
  da nota: `propor` — uma proposta cuja tese e o **no-go**, e a reescrita honesta de `C-111`
  como cota em intervalo. *Nao promova nada voce mesmo; so recomende.*
- **A2 — normalizacao DIFERE** (peso, restricao, ou media subtraida). Transcreva a diferenca e
  diga qual das duas normalizacoes o Ω-resultado cobre. Recomendacao: `propor` se a diferenca
  for reparavel; `explorar mais` se exigir outra fonte primaria.
- **A3 — o Ω e um `limsup` esparso.** Entao a CUN pode valer "em media" mas nunca
  "para todo `x`". Registre a forma exata do enunciado que sobrevive.
- **A4 — nao foi possivel acessar a fonte primaria.** Diga isso, **nao substitua por resumo**,
  e a nota se encerra com `explorar mais` — a Frente B continua valendo.

---

## Frente B — a predicao SEM PARAMETRO LIVRE (custo baixo)

O ajuste `R(k) = 0.8408 − 9.2724/k^1.8927` ja foi auditado em
`VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md` e o veredito de la e **INCONCLUSIVO**: 3
parametros para 6 pontos, e o leave-one-out move `L` entre **0.799 e 1.147** — atravessa 1.0.
**`LT-007` proibe reencenar essa rota.** Nao refaça ajuste multiparametrico.

O que a Frente B faz e o oposto: a heuristica de Hooley da uma predicao com **zero parametros
ajustados**,

```
R_Hooley(k) = ln(P_k#) / (k * ln k)
```

que nao pode ser sintonizada aos dados — logo tem poder discriminante **por construcao**
(`LT-002`). Emita a tabela, para `k = 2..10`:

| coluna | como obter |
|---|---|
| `k`, `q = P_k#`, `phi_q` | `run_full_btt()` (chaves `'q'`, `'phi_q'`) |
| `v_hat`, `cun_bound` | `run_full_btt()` (chaves `'v_hat'`, `'cun_bound'`; `cun_bound = k·ln k`) |
| `R_medido = v_hat / cun_bound` | derivada |
| `R_hooley = ln(q) / (k·ln k)` | derivada, **sem ajuste** |
| `x_sobre_q = x/q` e `x_sobre_q2 = x/q^2` | derivadas — **obrigatorias em toda linha** (`LT-010`: contraste medido num regime nao se estende ao seguinte; declare em que regime voce mediu) |

**Bifurcacoes da Frente B:**

- **B1 — `R_hooley` fica longe de `R_medido` em todo `k` testado.** Entao a fundamentacao
  teorica de `analise_asintotica_cun.md` §5 **nao descreve o regime medido**, e o unico suporte
  restante para "CUN assintoticamente valida" e o ajuste ja declarado INCONCLUSIVO. Registre a
  discrepancia numerica; nao conclua que a CUN e falsa por isso.
- **B2 — `R_hooley` acompanha `R_medido`.** Entao a §5 descreve o regime, e o valor do limite
  passa a depender inteiramente da Frente A.

---

## Controle obrigatorio — o nulo, NA EXPLORACAO (`LT-001`, §27/§28)

Sem isto a nota **nao e aceita**. `V̂` nunca foi comparada a um nulo neste lab; sem nulo, nao
se sabe se `R(k)` crescer com `k` diz algo aritmetico ou e so o comportamento de qualquer
atribuicao.

**Nulo de embaralhamento (shuffle):** mantenha o **multiconjunto exato** dos valores
`Λ(n) > 0` com `gcd(n,q)=1` e `n <= x`, e redistribua-os **uniformemente ao acaso** entre os
`φ(q)` residuos coprimos. Recompute `var_a` e `v_hat` pelo mesmo caminho de codigo.

- **`>= 20 seeds`** (§28), reportando **`⟨v̂_null⟩ ± σ`** por `(k, x)`;
- faixa do nulo: `k = 2..7`, `x = 1e6` e `x = 1e7` (barato; o real ja foi medido ai);
- reporte tambem `v_hat_real / ⟨v̂_null⟩`.

**Leitura pre-decidida — e ela e simetrica:**

- **C1 — `v_hat_real ≈ ⟨v̂_null⟩`** (dentro de ~2σ): entao `V̂` mede o nivel de ruido de uma
  atribuicao qualquer, e a CUN e uma afirmacao sobre o nulo, nao sobre aritmetica. **Isso e
  achado forte, nao fracasso.**
- **C2 — `v_hat_real ≪ ⟨v̂_null⟩`**: os primos sao **mais uniformes** que o acaso, e a CUN tem
  conteudo aritmetico real. Reporte a razao, por `k`.
- **C3 — `v_hat_real ≫ ⟨v̂_null⟩`**: reporte e **pare**; e o cenario que mais merece um segundo
  olhar antes de qualquer interpretacao.

Adicionalmente, reporte a **estabilidade em `x`** de `⟨v̂_null⟩` entre `1e6` e `1e7`. Se o nulo
crescer com `x` e o real nao, isso e um contraste mensuravel e barato — e fala diretamente ao
Ω-resultado da Frente A.

---

## Faixas de dados autorizadas (tudo que for tocado fica CONTAMINADO)

- **Autorizado:** `k = 2..7`, `x <= 1e7` (real e nulo). Ja contaminado por
  `btt_r3_validation.py`; nao se perde nada.
- **Autorizado como leitura secundaria, sem regenerar:** a tabela `k = 8..10`,
  `x <= 2e9` de `analise_asintotica_cun.md`.
  ⚠️ **§43 — marque esses numeros como NAO-VERIFICADOS na nota.** Os binarios que os geraram
  (`cun_extreme_scale.exe`, `cun_arbitrary_k.exe`, `fit_ratio_final.py`) **nao existem no
  repositorio** (verificado em 01/ago). Numero sem script regeneravel nao e evidencia; cite-os
  como *reportados por documento*, com o nome do documento.
- ⛔ **RESERVADO — nao tocar:** `x >= 1e8`. E a unica faixa limpa que restaria para uma
  confirmacao futura. Nao rode nada ali.
- ⛔ **PROIBIDO:** rota de variancia CRT/primorial com `q` **fixo** como se fosse pergunta
  aberta — `C-109` a fechou por teorema; refazer e re-pesquisa de claim confirmado
  (Artigo 5.3). Auditar o **enunciado** da CUN, como aqui, nao e isso.
- ⛔ **PROIBIDO:** qualquer insercao ou edicao em `obsidian/brain/` (§41).

## Orcamento da exploracao

- teto de parede: **60 min**; scripts descartaveis **so** em `pesquisa/lab/scratch/`;
- **checkpoint por escala obrigatorio** (`LT-009`): grave resultado parcial a cada `(k, x)`
  concluido. Timeout sem checkpoint = zero informacao;
- **nao modifique** `codigo/btt_r3_validation.py` nem `codigo/btt_cun_investigation.py` —
  importe deles ou copie para `scratch/`.

## Formato da nota esperada

Observacoes numericas concretas com o script que as gera (§43); a transcricao literal da
Frente A; as tabelas das Frentes B e do nulo; quais faixas foram tocadas; e **uma**
recomendacao explicita: `descartar` / `explorar mais` / `propor`.

**Nao escreva bloco de criterios** (Artigo 1.1 — isso e do revisor adversarial, nunca do
executor nem do diretor). **Nao altere** `hipoteses.md`, `avancos.md`, `diario.md` nem
`LOG_PESQUISA.md` — sao do diretor.

## Achado nao previsto (secao obrigatoria — a nota TEM de responde-la)

As bifurcacoes acima sao pre-decididas de proposito e continuam valendo. Esta secao existe
porque a imaginacao do diretor limita o que pode ser reconhecido no ciclo seguinte, e **o
desfecho que ninguem listou nao tem casa**.

Executor: se medir algo que nao cabe em nenhuma bifurcacao, escreva aqui — numero, onde
aparece, e nada mais. **Nao interprete, nao promova, nao mude o curso do ciclo.** Se nao
houver, escreva "nenhum".
