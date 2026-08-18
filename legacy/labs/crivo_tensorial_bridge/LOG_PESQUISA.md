# LOG DE PESQUISA - Crivo Tensorial Bridge (Ponte BTT) (`CTB`)

> **Regra:** todo agente DEVE ler este arquivo ANTES de propor qualquer experimento neste
> lab (`AGENTS.md` §1 e §45.3). E a **memoria entre despertares** - cada sessao do loop
> comeca sem contexto, e este arquivo e a unica defesa contra repetir tecnica ja marcada
> como falha.
>
> **Quem escreve:** o **diretor**, ao processar um resultado. O executor nunca escreve
> aqui nem no diario.
>
> **Diferenca para o `diario.md`:** o diario e cronologico e registra *cada ciclo*; este e
> **curado** e responde *"o que ja sabemos e o que nao repetir"*.

## Onde a pesquisa esta

Bound espectral `max_chi |psi(x,chi)| <= k ln k sqrt(x phi(q))` encadeando Parseval incondicional com CUN e `C-003`. R3 condicional local (20 pontos, k=2..8, x ate 5e6); extrapolacao assintotica em aberto.

**Criado em 2026-07-30, na inscricao do lab no loop.** O conteudo cientifico anterior a
esta data esta nos demais arquivos do lab e **nao** foi produzido sob o rito do loop.

## Ativos do brain que tocam este lab

`C-111` (a ponte BTT — reducao condicional), `C-003` (`C_k <= k ln k`), `C-109` (No-Go de
Parseval, R4, `q` FIXO), `C-110` (**CUN Forte e FALSA**: `V̂ <= (k ln k)^2/φ(q)` refutada,
gap crescendo — 24x, 262x, 3892x em `k`=5,6,7).

> ⚠️ **Corrigido em 2026-08-01.** Esta linha dizia `C-035`. **`C-035` nao existe no
> `REGISTRY.md`** — ver item 4 de "O que NAO fazer".

## O que NAO fazer

> Cada item declara o **custo real** da licao. Sem o custo, um agente futuro trata como
> opiniao e repete o erro. **Teto: 15 itens** - ao chegar la, funda ou retire antes de
> acrescentar (`_governanca/protocolo.md`, passe de consolidacao).

1. **`C-109` fechou por teorema a rota de variancia CRT/primorial para `q` FIXO.** Briefing nesse regime e re-pesquisa de claim confirmado (Artigo 5.3). O regime de `q` CRESCENTE pode escapar - mas isso precisa ser **declarado e justificado**, nao assumido (ver `OP-024`, nota de curadoria). *Custo real:* uma tentativa de extrapolar a CUN por ajuste de curva ja foi auditada e considerada **INCONCLUSIVA** - nao repetir a mesma rota (`LT-007`).
2. **Nao inserir nada no `brain/`.** Exige Proposta e aprovacao explicita do dono
   (§41/§42). Vale para todo resultado deste lab, sem excecao.
3. **Nao tratar ausencia de precedente como originalidade** (§17), e **nao buscar
   precedencia so na literatura externa** - o `REGISTRY.md` interno tambem e precedencia
   (`LT-008`). *Custo real, pago pelo lab `STV`:* ~2 meses tratando como "sem precedente"
   uma cadeia que ja era o claim `C-075`, confirmado, dentro do proprio projeto.
4. **Nao citar `C-035`. Ele NAO EXISTE no `REGISTRY.md`.** O claim da ponte BTT e
   **`C-111`** (reducao condicional), e ele e **condicional** — carrega a ressalva explicita
   de que "por `C-109` a hipotese CUN carrega peso de GRH; nao e rota nao-circular para RH".
   O ID fantasma estava no `estado.md` e neste LOG desde a inscricao (30/jul) e foi corrigido
   em 01/ago. *Custo real:* baixo porque foi pego no 1o ciclo, e o custo evitado e que
   importa — o lab acreditava ter um claim proprio ja registrado no brain quando o que existe
   e condicional; uma proposta citando `C-035` seria devolvida por referencia inexistente.
   *Verificado e nao generalizavel:* os outros 15 IDs de claim citados pelos labs inscritos
   em 30/jul (`C-003`, `C-010`, `C-060/061/063`, `C-072/073`, `C-091`, `C-094`,
   `C-100/101/105`, `C-109/110/111`) **existem todos** — o defeito e isolado, nao sistemico.
5. **Nao citar como evidencia os numeros de `k=8,9,10` de `analise_asintotica_cun.md`
   sem o rotulo NAO-VERIFICADO** (§43). Os binarios que os geraram —
   `cun_extreme_scale.exe`, `cun_arbitrary_k.exe`, `fit_ratio_final.py` — **nao existem no
   repositorio** (busca em 01/ago; `pesquisa/lab/scratch/` tem so um `README.md`). Numero sem
   script regeneravel nao e evidencia. *Custo real:* a tabela desses tres `k` e exatamente a
   que sustenta a frase "CUN assintoticamente valida para todo `k`" — a conclusao mais forte
   do lab repousa nos unicos pontos que ninguem consegue reproduzir hoje.
6. **Nao citar `analise_asintotica_cun.md` §3, Observacao 1 ("`V̂(k,x)` e incrivelmente estavel
   conforme `x → ∞`") — a frase esta MEDIDA COMO FALSA.** A `N-001` mediu `v̂(k=2)` caindo por
   fator **14,1** entre `x=10⁶` (0,2561) e `x=10⁷` (0,0182), pelo mesmo caminho aritmetico que
   reproduz `run_full_btt()` a `2,45·10⁻¹²`. Nao e instabilidade numerica: com `φ(q) = 2` ha um
   unico caractere nao-principal e `v̂` e essencialmente `|ψ(x,χ)|²/(2x)`, quantidade
   **oscilante** — comportamento esperado de `O(1)`, nao de constante. *Custo real:* a frase
   sustenta a leitura de que bastaria medir `v̂` num `x` para saber o valor dele em todos; foi
   sobre essa leitura que a tabela `k=8..10` (hoje NAO-VERIFICAVEL, item 5) foi apresentada como
   evidencia assintotica. Custo **evitado**: a `CTB-P-001` teria nascido com duas escalas
   frescas alegando resolver uma tendencia, quando o proprio lab ja tinha um contraexemplo de
   fator 14 em disco.
7. **Nao tentar pre-registrar o no-go da CUN — ele nao e refutavel por experimento.** O no-go e
   consequencia de teorema publicado (Fiorilli–Martin Thm 1.4) mais uma identidade algebrica, e
   a `N-001` §7 mediu que **nenhuma escala alcancavel o decidiria**: entre `x=10⁷` e `x=10⁹`,
   `(log₃x)²` sobe de `1,045` para `1,230` — **ganho aditivo de 0,18** contra os `13,6`
   necessarios em `k=7`; cem ordens de magnitude em `x` compram menos de **2 unidades**. Alem
   disso a sequencia de `x` que realiza a oscilacao **depende de `q`** e o artigo nao a
   localiza. Tese que nenhum experimento pode refutar viola o Artigo 2.1 (nao ha bloco de
   criterios honesto para ela) e a sua unica ponte empirica — `v̂ = V_Λ(x;q)/x` — vale para
   **qualquer** sequencia de pesos, logo e identidade formal, **R0 pelo §44**. *Custo real:*
   zero, porque foi pego ao converter a nota; o custo **evitado** e uma confirmacao inteira
   encenada sobre um teorema, mais a faixa limpa `x ≥ 10⁸` gasta numa pergunta que ela nao
   responde. **Corolario operacional:** a faixa limpa nao deve ser gasta com o no-go — foi
   reservada para a `CTB-P-001`, que e uma pergunta de **regime**, onde a alavanca e alta.
8. **Nao refazer o ajuste multiparametrico `R(k) = L − c/k^d`.** Ja foi auditado em
   `VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md`: 3 parametros para 6 pontos, e o leave-one-out
   move `L` entre **0,799 e 1,147** — **atravessa 1,0**, que e justamente o limiar que decide
   se a CUN sobrevive. Veredito de la: **INCONCLUSIVO** (`LT-007`). *Custo real:* um ciclo de
   red team ja gasto; repetir a rota nao muda o resultado, so o recontabiliza.

## Linhas abandonadas

(nenhuma sob o loop)

## O que ja sabemos (curado)

- **A CUN nunca foi comparada a um nulo.** Em nenhum documento do lab `V̂` e confrontada com
  uma atribuicao aleatoria dos mesmos `Λ(n)` aos mesmos `φ(q)` residuos. Sem isso nao se sabe
  se `R(k)` crescer com `k` e aritmetica ou e o comportamento de qualquer atribuicao
  (`LT-001`). `B-001` fecha essa lacuna.
- **A CUN Forte ja e falsa** (`C-110`, confirmado no brain): `V̂ <= (k ln k)^2/φ(q)` foi
  refutada com gap **crescendo** — 24x, 262x, 3892x em `k`=5,6,7. Sobrevive so a CUN simples
  (`V̂ <= k ln k`), que e a hipotese de `C-111`.
- **O dominio formal nunca foi atingido.** A CUN e enunciada para `x >= q^2`, mas o ponto mais
  extremo medido (`k=10`, `x=2e9`) tem `x/q ≈ 0,31` — ainda `x < q`, e `q^2 ≈ 4,2e19`. A
  auditoria de 01/jun ja registrava isso; nenhum ponto do lab valida a CUN no dominio em que
  ela e afirmada.
- **Tensao nao resolvida entre duas fontes internas.** `analise_asintotica_cun.md` §5 funda a
  validade assintotica na **conjectura de Hooley**; `C-109` cita como sua propria fonte
  Fiorilli–Martin, ***Disproving* Hooley's Conjecture** (`arXiv:2008.05837`), e registra dela
  um `Ω(x (log_3 x)^2)` incondicional para `q` fixo. Se a leitura se confirmar na fonte
  primaria, `V̂` e ilimitada em `x` para `k` fixo e a CUN **cai por enunciado**. Registrado
  como `OP-044`; e a pergunta de `B-001`.

## O que ficou SABIDO em 02-03/ago (`N-001`, fonte primaria + medida)

- **A CUN "para todo `x ≥ q²`" e FALSA para todo `k ≥ 2`, por teorema publicado.** Fonte
  primaria lida (PDF de `arXiv:2008.05837`; extracao em `lab/scratch/fm_2008.05837_extracao.txt`).
  `v̂(k,x) = V_Λ(x;q)/x` e identidade exata contra a definicao literal de Fiorilli–Martin, e o
  **Theorem 1.4** — nao o 1.2, ver item 4 abaixo — da `V_Λ(x;q) = Ω(x(log₃x)²)` para `q ≥ 3`
  **fixo**, **incondicionalmente**. A linha "enunciado da CUN" esta **encerrada por teorema**,
  nao por tentativa gasta. **O que sobrevive:** a CUN como cota **num intervalo**
  `x ∈ [q², X₀(k)]`, ou em media sobre `log x` (a forma que Hooley de fato provou, sob GRH).
- **Correcao de atribuicao, e ela e do `brain`:** o `Ω` incondicional para `q` fixo e o
  **Theorem 1.4**; o **Theorem 1.2** tem `q` amarrado a `x` por `q ≍ h(x_q)`. O campo de
  evidencia de `C-109` diz "Thm 1.2". Pendencia `P-ESC-001` em `estado.md` e `OP-049` no
  ROADMAP. **Nao editar o `brain` — so o dono aprova (§41 / Artigo 7.6).**
- **Os primos sao mais uniformes que o acaso, e a margem estreita com `k`.**
  `v̂_real/⟨v̂_null⟩` sobe monotonicamente de `0,0038` (`k=2, x=10⁷`) a `0,5714`
  (`k=7, x=10⁶`), consistente entre as duas escalas. Separacao resolvida so de `k ≥ 4`
  (`−3,43 σ`) em diante; em `k = 2,3` o nulo e dispersissimo (`φ(q) = 2, 8`) e **nao** se alega
  separacao.
- **O nulo tem forma fechada e ela e `ln x − 1`:** `(1−1/φ(q))·(Σ Λ(n)²)/x` reproduz as 24
  seeds a `0,01–0,28 σ` para `k ≥ 4`. Consequencia que ninguem tinha juntado: o nulo **excede a
  cota `k ln k`** sempre que `x ≳ e·q` (11 dos 12 pontos; a unica excecao e o unico ponto com
  `x < e·q`). Ver `OP-050`.
- **O regime em que a CUN e enunciada mal foi tocado.** So **7 dos 12** pontos tem `x ≥ q²`, e
  **nenhum** deles tem `k ≥ 6`. Os `R_medido` mais altos (`0,52–0,60`, de `k=6,7`) vem de
  `x/q² ≤ 1,1·10⁻²`. **A ressalva "margem evaporando" de `C-111` esta apoiada em pontos que nao
  falam sobre `C-111`** — e essa e a tese da `CTB-P-001`. Generalizado em `LT-019`.
- **`k ln k` e `ln(P_k#)` sao o mesmo preditor no intervalo testado** (diferem por menos de 5
  partes em 100 para `k ≥ 4`), entao dados de `k ≤ 7` **nao tem poder** para distinguir "cota
  CUN" de "heuristica de Hooley". Os dois superestimam `v̂` em **todos** os 12 pontos, por
  fatores de `1,6` a `98,7`.

## Estado atual (2026-08-03)

**Ciclo 2 (03/ago):** `N-001` processada e **fechada** (Artigo 6.4, `## Desfecho` preenchido).
Virou **`CTB-P-001`**, com a tese **trocada** em relacao a recomendacao da nota — do *no-go*
(nao pre-registravel; ver "O que NAO fazer" item 7) para a **tese de regime**: `v̂(k,x)` tende a
`O(1)`, nao a `ln q`, e a subida de `R(k)` e efeito de `x < q²`. Dois preditores rivais de
**zero parametro** separados por `7,8×` em `k=5`, dois nulos distintos (embaralhamento e
replica pseudo-prima estilo `MER`), faixa fresca `x ∈ {10⁸, 3·10⁸}`. Revisao adversarial
despachada (`T-002`). **`hipoteses.md` e `avancos.md` seguem vazios** — corretamente: proposta
em revisao nao promove nada. Contador sem ganho **zerado** (nota convertida = fechamento).

## Estado anterior (2026-08-01)

Lab inscrito no loop em 2026-07-30 (`_governanca/LABS-INSCRITOS.md`, prefixo `CTB`, veredito
pelo motor compartilhado). **Contadores comecam em zero.**

**Ciclo 1 (01/ago):** emitido `B-001` — auditoria do **enunciado** da CUN (fonte primaria
Fiorilli–Martin + predicao sem parametro livre + nulo de shuffle com >=20 seeds). Tarefa
`T-001` delegada, `pendente`. Nenhuma hipotese pre-registrada ainda; `avancos.md` segue vazio
— corretamente, porque exploracao nao promove nada (faixa contaminada).
