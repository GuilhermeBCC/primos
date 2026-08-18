# B-008. O teto de literatura do denominador (extensão Isaev–McKay) — passo 1 do plano de 3 ciclos do dono

Emitido em: 2026-07-30
Executor: Sonnet
Entregável: nota `N-007-*.md` em `pesquisa/lab/notas/`

## Contexto (não repetir na nota — só para orientar o executor)

A `N-006` (`B-007`) fechou quatro resultados sobre os ensembles `R`/`M`/`F` contra `TCG_n`
(n ∈ {30,40,50,60}, todas já contaminadas) e recomendou **explorar mais**, com uma pergunta
específica, em ordem de custo. **Este briefing é o passo 1 de um plano de 3 ciclos definido
pelo dono** ("DECISÃO DE ESCOPO", `estado.md`, 30/jul): (1) extensão bibliográfica [aqui] →
(2) pré-parecer sobre esboço de `IPR-P-002` → (3) conserto ou arquivamento. Ambos os itens
abaixo são leitura/redação, **nenhum é computação**.

**Por que este briefing existe em vez de uma proposta:** a condição que destravaria a
`IPR-P-002` (`R` fora **e** `F` fora) não ocorreu em nenhuma das quatro notas desta linha
(N-003→N-006). Escrever proposta agora seria devolução garantida. E o teto de recompensa da
linha caiu de novo nesta última nota: o **numerador** de `δ_k` já é literatura fechada (L. Tóth,
2002, produto de Euler `A_k`, já citado no próprio código do lab). Antes de gastar qualquer
ciclo novo de computação, é mais barato descobrir se o **denominador** também é.

## Item 0 (OBRIGATÓRIO, PRIMEIRO, custo ZERO de computação) — o denominador de `δ_k` já é literatura?

**ATENÇÃO — PORTÃO DO BRAIN DESTE ITEM, CONFERIDO PELO DIRETOR ANTES DE DESPACHAR, E É O QUE
MUDA O ESCOPO: a `N-006` §7c(2) tratou isto como pergunta em aberto, mas a METADE dela JÁ FOI
RESPONDIDA por este mesmo lab, em 28-29/jul, e está registrada em `brain/ROADMAP.md`, `OP-037`
e em `pesquisa/direcoes.md` (levantamentos `L-001`/`L-002`).** Não repita esse trabalho —
leia o que segue antes de abrir qualquer PDF.

**O que já está fechado (NÃO reabrir, NÃO re-medir — Artigo 5.4 / §1 REGRA CRÍTICA, aqui
aplicada ao precedente do PRÓPRIO lab, não só ao REGISTRY):** o artigo-base **Greenhill,
Isaev & McKay, "Subgraph counts for dense random graphs with specified degrees", *Combinatorics,
Probability and Computing* 30 (2021) 460–497 (arXiv:1801.09813)** — o MESMO que a `N-006`
cita — já teve sua condição (1.2) lida **verbatim** (`‖Δ‖_∞ ≤ n^{1/2+ε}`) e comparada, número
contra número, com o `TCG_n` (`L-002`, `N-003`, formalizado em `OP-037`): a razão
`(grauMax−grauMedio)/n` mede **0,351 / 0,364 / 0,362 / 0,372** em n=30/40/50/60 — **não
decrescente** — contra o teto `n^{−1/2+ε}` = **0,183 / 0,158 / 0,141 / 0,129** que a condição
exigiria. **Conclusão já registrada e medida: este paper NÃO cobre o regime do `TCG_n`, por
uma ordem inteira de grandeza (`Θ(n)` vs `O(n^{1/2+ε})`).** Reler o mesmo artigo para a mesma
pergunta seria o exato re-trabalho que `_governanca/protocolo.md` ("Memória entre labs") e o
`LT-008` existem para prevenir. **Se a nota confirmar isto (é só reler `OP-037` e `L-002`, não
o PDF de novo), registrar como "validação numérica de achado já registrado, não achado novo"
e seguir direto para a segunda metade abaixo.**

**O que NÃO está fechado, e é a pergunta real deste item 0:** a extensão **"Subgraphs in
Random Graphs with Specified Degrees and Forbidden Edges" (arXiv:2510.24276)** — mais recente,
não examinada em `OP-037`/`L-002` — pode relaxar a condição (1.2) o suficiente para cobrir a
heterogeneidade `Θ(n)` do `TCG_n`? Esta é a única leitura de PDF que este item realmente exige.

**Como responder, por extenso e com fonte primária (marcação LIDO/FICHA como a `L-004`/`L-005`
já fizeram):**

1. Ler o abstract e o enunciado do teorema principal de arXiv:2510.24276. Extrair a condição
   sobre a sequência de graus **e** sobre as arestas proibidas — e se ela é estritamente mais
   fraca que a (1.2) do artigo de 2021 na direção que importa (tolerar `‖Δ‖_∞ = Θ(n)`).
2. Comparar essa condição, número contra número, com o que o lab já mediu do `TCG_n`:
   `cvGraus` = 0,3841–0,3938 nas 4 escalas (§5.1 da `N-006`), `(grauMax−grauMedio)/n` = 0,351–
   0,372 (já citado acima, de `OP-037` — não remeça).
3. **Registrar por extenso, com citação de página/seção do artigo**, se a resposta é
   "cobre" / "não cobre" / "parcialmente, sob a condição X". Ausência de resposta clara também
   se registra (§17).
4. Verificar também, sem gastar mais que isto, se o artigo já dá a razão
   `N_k(grafo real)/⟨N_k(null de configuração)⟩` diretamente — o que seria, literalmente,
   `δ_k` já publicado. Se sim, é o achado mais importante que este briefing pode produzir
   e tem de estar no topo da nota, não enterrado.

**Duas leituras, declaradas ANTES de ler o artigo (para não escolher a conclusão depois):**

- **A extensão cobre o regime do `TCG_n`** ⟹ o denominador de `δ_k` (que junto com o numerador
  de Tóth 2002 fecha `δ_k` inteiro) é literatura conhecida. **A linha inteira perde o teto de
  recompensa** — não há mais achado possível nesta pergunta, só validação numérica de dois
  papers (Artigo 5.3). Não executar o item 1 nesse caso — registrar e recomendar ao diretor
  arquivar a linha `δ_k`/TCG-vs-ensembles com este motivo.
- **Não cobre** (mesma barreira de heterogeneidade, ou o artigo relaxa outra hipótese que não
  esta) ⟹ o denominador **continua** sem cobertura publicada conhecida, o teto permanece
  aberto (agora como vão bibliográfico confirmado por dois papers, não um), e o item 1 vale a
  pena.

## Item 1 (CONDICIONAL — só se o item 0 concluir "não cobre") — NÃO é mais computação: é preparar o esboço para pré-parecer

**CORREÇÃO DE ESCOPO, feita pelo diretor ao despachar (30/jul), depois de uma "DECISÃO DE
ESCOPO" ter sido registrada em `estado.md` pelo dono, no mesmo ciclo em que este briefing foi
escrito:** a linha `δ_k` tem agora um **teto de 3 ciclos não-ociosos a partir de 30/jul**
para produzir `IPR-P-002` ou ser arquivada, com uma ordem explícita e fechada:
**(1) extensão bibliográfica [este item 0] → (2) pré-parecer sobre esboço de `IPR-P-002` →
(3) o conserto que o pré-parecer apontar, ou arquivamento.** Não há passo de computação nova
no plano do dono — o rascunho original deste item (estender a cadeia do `F` a `500·`/`2500·`)
está **retirado**, para não gastar um dos 3 ciclos fora da ordem que já foi decidida.

**O que fazer em vez disso, se o item 0 concluir "não cobre":** **não execute nenhuma
computação nova.** Escreva, dentro da própria nota, um **esboço de 1 página** para
`IPR-P-002` (tese, quantidade medida, faixa limpa disponível — o holdout `n ∈ {80,100,120}`
segue intacto —, nulo previsto), reaproveitando os números já existentes de `N-005`/`N-006`
(não meça nada novo). Este esboço é o material de entrada do **pré-parecer** (`tipo:
pre-parecer`, protocolo.md passo 3b — NÃO consome tentativa do Artigo 6.3, o revisor só
responde "seria devolvido? por quê?" e "qual o menor conserto?"), que o diretor despacha
como **próxima tarefa** (seguindo o passo 2 da "DECISÃO DE ESCOPO"), não dentro deste
briefing. **Recomendação final desta nota, nesse caso, deve dizer isso com todas as letras:**
"próximo passo é pré-parecer sobre o esboço anexo, não mais exploração computacional."

## Faixas de dados autorizadas

**Apenas** `TCG_n`, `B(n)` e os ensembles `R`/`F`/`M` já definidos, em **n ∈ {30, 40, 50, 60}**
— as mesmas 4 escalas já contaminadas desde `B-002`. **Nenhuma faixa nova.**

**PROIBIDO TOCAR** (idêntico à `N-006`, e continua valendo): `INT`/`COMP` com
`n ∈ {80,100,120}` (**o holdout — intacto desde 28/jul**), `INT`/`COMP` com `n ∈ 62..79`,
`COMP[61,122]`, `TCG n > 60`, qualquer grafo de Paley, as famílias `K(P,2)`/`K(P,3)`, o regime
`NS_ANALYTIC` do `exp07`. O item 0 (literatura) não usa nenhuma faixa de dado — é leitura de
paper.

## Orçamento da exploração

Item 0: custo zero de computação (leitura). Item 1 (se executado): custo zero de computação
também — é redação de esboço a partir de números já existentes, não script novo. **Nenhum
script descartável é esperado neste briefing** (diferença em relação a todos os anteriores
desta linha).

## Formato da nota esperada

Seguir `TEMPLATE-nota.md`. Item 0 primeiro, com veredicto explícito "cobre/não cobre/parcial" e
citação de página/seção. Se item 0 fechar a linha, a nota pode ser curta — não force o item 1.
Recomendação final: descartar / explorar mais / propor, com justificativa. **Nao rodar
veredito, nao promover nada, nao escrever proposta.**

## PROIBIDO FAZER

Ajuste de curva em `δ_k`, `zTriagem_k` ou `driftDelta_k` contra `k`, `n`, densidade ou
`cvGraus` (LT-007); agregar células de `k` diferentes num único número (LT-010); tratar
`nUniversais` probabilisticamente (LOG item 4); reusar as famílias de seeds já usadas para
outro ensemble; chamar o resíduo de "aritmética" sem qualificador (proibição do `B-006` segue
ativa); escrever em `codigo/`, `hipoteses.md`, `avancos.md`, `diario.md`, `LOG_PESQUISA.md`,
`propostas/fila.md`, `estado.md`, `direcoes.md` ou `_governanca/`.

## Achado não previsto (seção obrigatória — a nota TEM de responder)

As bifurcações acima são pré-decididas de propósito e continuam valendo. Esta seção existe
porque a imaginação do diretor limita o que pode ser reconhecido no ciclo seguinte, e **o
desfecho que ninguém listou não tem casa**. Descoberta costuma chegar assim.

Executor: se medir ou ler algo que não cabe em nenhuma bifurcação acima, escreva aqui — número
ou citação, onde aparece, e nada mais. **Não interprete, não promova, não mude o curso do
ciclo.** Se não houver, escreva "nenhum". Ver `_governanca/protocolo.md`, "Orientação a
resultado".

> **Nota de processo:** esta seção estava ausente do `B-007` (e por isso da `N-006`) — o
> template já a exige desde 30/jul, mas o briefing anterior foi escrito antes de eu conferir
> isso. Corrigido aqui; nenhum retrabalho na `N-006` foi exigido porque a seção é aditiva, não
> corretiva.
