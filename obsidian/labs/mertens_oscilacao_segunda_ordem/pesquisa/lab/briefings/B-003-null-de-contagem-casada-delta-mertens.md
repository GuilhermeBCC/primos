# B-003. O null que absorve π(x) exato — δ_Mertens e o resíduo de estrutura multiplicativa

Emitido em: 2026-08-01
Executor: Sonnet
Entregavel: nota `N-003-null-de-contagem-casada-delta-mertens.md` em `pesquisa/lab/notas/`

Autorizacao: nao ha mais teto de ritmo (removido pelo dono em 2026-07-30) nem
proporcao exploracao:confirmacao (removida em 26/07). Este briefing executa a
**DECISAO DE DIRECAO delegada pelo dono em 2026-07-30** (`estado.md`, topo):
abrir a linha `D-005` (`pesquisa/direcoes.md`), a "ultima carta viavel" do
lab antes do arquivamento. `D-005` tem 2 tentativas proprias sob o Artigo 6.3,
independentes das duas linhas ja esgotadas (residual absoluto; erro de
contagem). Contador do Artigo 7.4: **0 de 5** (zerado pela decisao do dono de
que refutacao e ganho).

**Declaracao de consulta ao brain (AGENTS.md §1), feita pelo diretor em
2026-08-01:** consultados `obsidian/brain/.research/STATE.md`,
`obsidian/brain/.research/RETRACTIONS.md` (as 13 retratacoes) e
`obsidian/brain/REGISTRY.md`, com busca por "mertens", "produto de mertens",
"δ_mertens" e "delta_mertens". **Nenhuma ocorrencia em nenhum dos tres.**
Nenhuma retratacao toca o produto de Mertens ou nulls de contagem casada;
nenhum claim confirmado cobre o objeto. Ausencia registrada — **nao prova
originalidade** (§17), mas fica documentado que foi verificado.

**Levantamento bibliografico previo (Artigo 5):** `L-004` (`direcoes.md`) ja
identificou o mecanismo real da oscilacao (corrida de Chebyshev, zeros da
zeta, Lamzouri/Rubinstein-Sarnak) e RETRATOU o mecanismo de "lacunas". Este
briefing nao reabre essa questao; a hipotese aqui e estrutural (existe
assinatura de estrutura multiplicativa ALEM da contagem?), nao sobre lacunas.

## Portao obrigatorio (D-005, `direcoes.md`) — declaracao ANTES de qualquer computacao

A estatistica central e

```
deltaMertens(x) = restante_real(x) / media_replicas( restante_null(x) )
```

onde `restante(x) = prod_{q<=x} (1 - 1/q)` (campo `restante` de
`gerarTabelaNumerica`, `lib/pesquisa.js`) e o `null` e uma sequencia sintetica
construida para ter **exatamente o mesmo π(x)** que os primos reais, mas
**so nos pontos de checkpoint** (ver desenho abaixo) — nao em toda escala.

**Por que isto nao pode dar o mesmo valor por identidade (LT-001), ao
contrario de `MER-P-004`:** em `P-004` o candidato e o nulo compartilhavam
so a MESMA relacao algebrica `ln(restante) = -sum(1/q) - ...`, que vale para
QUALQUER sequencia de mesma densidade — por isso a vantagem "real" apareceu
igual nas replicas (percentil 45,9-65,3, LD-001). Aqui a comparacao e
diferente em tipo: **igualar π(x) exatamente nos checkpoints NAO iguala
`restante(x)` exatamente**, porque `restante(x) = prod(1-1/q)` depende dos
VALORES de `q` escolhidos dentro de cada bloco entre checkpoints, nao so de
QUANTOS existem. Dois conjuntos com a mesma cardinalidade em cada bloco podem
ter produtos `prod(1-1/q)` diferentes se a distribuicao fina dos `q` dentro
do bloco for diferente (elementos concentrados perto do inicio do bloco vs
perto do fim mudam `sum(1/q)` de segunda ordem, mesmo com a mesma contagem
total). A posicao fina dos primos reais dentro de cada bloco correlaciona
com estrutura aritmetica (a mesma corrida de Chebyshev que `L-004`
documentou); a posicao fina de um sorteio i.i.d. dentro do bloco nao tem essa
correlacao. **Se `deltaMertens` divergir de 1 de forma estavel atraves de
`>=2` esquemas de sorteio diferentes, isso mede especificamente essa
correlacao fina — nao a contagem, que ja foi absorvida.**

**Risco simetrico, e ele TEM de ser testado (LT-002, "risco de falsa
analogia"):** se os checkpoints forem densos demais (ex.: um checkpoint a
cada primo), `π(x)` fica casado em toda escala e `deltaMertens ≡ 1` **por
construcao** — o teste perde poder trivialmente. Este briefing exige medir
esse colapso deliberadamente (item 3 abaixo) para calibrar onde a granularidade
deixa de ser informativa.

**Se a frase acima nao puder ser sustentada apos a exploracao — ou seja, se
`deltaMertens` colapsar para 1 em QUALQUER granularidade de checkpoint que
ainda deixe liberdade de posicionamento —, a linha `D-005` NAO esta pronta
para virar proposta.** Registrar isso e um desfecho valido (ver "Formato da
nota", recomendacao "descartar").

## Pergunta aberta

Construir, sem hipotese fixa sobre o resultado, um null de "contagem casada"
e medir `deltaMertens` contra ele, em faixa CONTAMINADA. Concretamente:

1. **Checkpoints.** Defina um conjunto de cortes `x_1 < x_2 < ... < x_k` (pelo
   menos as decadas `10^2, 10^3, 10^4, 10^5, 10^6, 10^7`, mais uma grade fina
   adicional — ex. meias-decadas `3*10^2, 3*10^3, ...` — para o controle de
   binning do item 3). Em cada `x_i`, o null deve conter **exatamente**
   `indice` primos reais ate `x_i` (campo `indice` de `gerarTabelaNumerica`
   e o proprio `π(x_i)`).
2. **Esquemas de sorteio (>=2, para servir de controle de robustez por
   construcao, alem dos controles do item 3):**
   - **Uniforme dentro do bloco:** dentro de cada intervalo `(x_{i-1}, x_i]`,
     sortear `π(x_i) - π(x_{i-1})` posicoes inteiras uniformemente (sem
     reposicao) — ignora a densidade decrescente `1/ln(n)` dentro do bloco.
   - **Ponderado por densidade local:** dentro do mesmo intervalo, sortear as
     mesmas `π(x_i) - π(x_{i-1})` posicoes com peso `~1/ln(n)` (rejection
     sampling ou inversao da CDF local), preservando o gradiente de densidade
     mas nao a estrutura fina.
   Se os dois esquemas concordarem em `deltaMertens != 1` de forma estavel,
   a leitura fica mais forte (o resultado nao depende de qual "ruido dentro
   do bloco" voce escolheu).
3. **Controles obrigatorios (`AGENTS.md` §27, minimo 2 de 3 — faca os 3, sao
   baratos aqui):**
   - **shuffle:** permute aleatoriamente a atribuicao dos GAPS reais entre os
     primos dentro de cada bloco (preserva o multiset de gaps, destroi a
     ordem/posicao), recalcule `deltaMertens`. Se o efeito sobreviver ao
     shuffle dos gaps, ele nao vem so do tamanho dos gaps;
   - **jitter (σ=0.1):** perturbe as fronteiras dos checkpoints
     multiplicativamente, `x_i -> x_i*(1+N(0,0.1))`, recompute `π(x_i)` real
     nesse ponto perturbado e refaca o sorteio casado. Se o sinal desaparecer
     sob esse jitter, e artefato da posicao exata dos cortes;
   - **sensibilidade a binning:** compare `deltaMertens` com a grade de
     checkpoints "so decadas" contra a grade "decadas + meias-decadas" (item
     1). Registre em qual granularidade (se alguma) o sinal colapsa para 1
     por absorcao excessiva (o risco simetrico do portao acima).
4. **Seeds:** `>= 20` seeds por esquema de sorteio (`AGENTS.md` §28); reporte
   `⟨deltaMertens⟩ ± σ` por esquema, nao um unico numero.

Perguntas de forma:

- `deltaMertens` e establemente `!= 1` (fora do intervalo `⟨⟩ ± 2σ` das
  replicas nulas) em todos os checkpoints testados, ou so nalgumas escalas?
- o desvio cresce, encolhe ou fica plano com `x`?
- o desvio tem o MESMO SINAL nos dois esquemas de sorteio, ou eles discordam?

## Faixas de dados autorizadas

**Ate `10^7`, INTEIRO — faixa ja contaminada** (tocada por B-002/N-002 e por
`MER-P-004`/T-007). Explorar aqui nao gasta faixa nova. **PROIBIDO estender
alem de `10^7`**: isso exigiria aprovacao do dono (`_governanca/orcamento.md`)
e e recurso reservado para uma eventual confirmacao futura desta linha — nao
gaste-o na exploracao. Se a exploracao concluir que precisa de faixa nova
para ter poder, registre isso na nota em vez de tocar.

## Orcamento da exploracao

- 1 sessao de executor;
- script(s) descartaveis SOMENTE em `pesquisa/lab/scratch/` (ex.:
  `B003-null-contagem-casada.js`); **nenhum script permanente em `codigo/`**
  — isso e fase de exploracao, o script permanente (se a linha virar
  proposta) e tarefa da confirmacao, como foi em T-007;
- reuse `gerarPrimosAteCrivo`, `gerarTabelaNumerica` (campos `indice`,
  `primo`, `restante`) de `lib/pesquisa.js` — NAO reimplemente o crivo;
- `research:nulos`/`research:oraculo` NAO se aplicam aqui (medem outra
  estatistica, de outra proposta ja arquivada) — nao rode nem cite metricas
  de la para este null;
- **DECLARE no scratch e na nota os nomes EXATOS das variaveis/colunas que o
  seu script emite** (§43) — por exemplo (sugestao, nao obrigatoria manter o
  nome, mas manter a pratica): `deltaMertensObservado`,
  `deltaMertensNuloMedia<Esquema>`, `deltaMertensNuloDesvio<Esquema>`,
  `deltaMertensControleShuffle`, `deltaMertensControleJitter`,
  `deltaMertensSensibilidadeBinning`.

## Formato da nota esperada

Siga `TEMPLATE-nota.md`. Alem do padrao:

1. **Tabela `⟨deltaMertens⟩ ± σ` por checkpoint, por esquema de sorteio**,
   lado a lado com os 3 controles do item 3. Nao um numero unico.
2. **Leitura explicita do portao**: a divergencia de 1 sobrevive aos 3
   controles e aos 2 esquemas, ou colapsa em algum deles? Se colapsar,
   diga em qual e por que isso derruba (ou nao) a linha.
3. **Leitura explicita do risco simetrico**: em que granularidade de
   checkpoint (se alguma, dentro do testado) `deltaMertens` vira 1 por
   absorcao excessiva? Isso calibra o "ponto certo" de granularidade para uma
   proposta futura.
4. **Recomendacao explicita**, com base no criterio de morte de `D-005`
   (`direcoes.md`): se `deltaMertens ≡ 1` dentro do ruido em toda
   granularidade util (nem colapso trivial, nem sinal) -> **recomendar
   arquivamento do lab com resultado negativo forte** (LD-001 confirmada em
   definitivo: "o produto de Mertens e funcao da contagem, nada mais"); se
   `deltaMertens` diverge de forma estavel sob os controles -> **recomendar
   propor**, com a pergunta exata que a proposta pre-registraria (qual
   granularidade, qual esquema, qual faixa de confirmacao); caso ambiguo ->
   **explorar mais**, dizendo exatamente qual controle faltou.

## Achado nao previsto (secao obrigatoria — a nota TEM de responde-la)

As bifurcacoes acima sao pre-decididas de proposito e continuam valendo. Esta
secao existe porque a imaginacao do diretor limita o que pode ser reconhecido
no ciclo seguinte, e o desfecho que ninguem listou nao tem casa. Descoberta
costuma chegar assim.

Executor: se medir algo que nao cabe em nenhuma bifurcacao, escreva aqui —
numero, onde aparece, e nada mais. Nao interprete, nao promova, nao mude o
curso do ciclo. Se nao houver, escreva "nenhum". Ver `_governanca/protocolo.md`,
"Orientacao a resultado".
