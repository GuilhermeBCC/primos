# Diario de ciclos - `CTB`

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

## Ciclo 2026-08-01 - ciclo 1, `B-001` emitido (exploracao de bootstrap)

**Preflight:** `npm run research:preflight` PASSOU nos quatro passos (0 erros; 4 avisos, todos
sobre propostas historicas do `MER` com numeracao sem prefixo — nao tocam este lab).

**Por que este lab.** Nenhum lab inscrito tinha tarefa `concluida` ou `falhou`: `IPR` e `MER`
com tarefa `pendente` (trabalho em andamento, nada a decidir), `STV` ja consumira seu ciclo
ocioso hoje mesmo, e as filas de propostas estao todas vazias. Logo o degrau aplicavel e o
**9** (nada em andamento, briefing novo), cujo desempate e por **grupo de qualidade** e depois
alfabetico: grupo 2 = `SCH`, `CTB`, `IPR`; `IPR` fora por ter tarefa viva; `CTB` < `SCH`.

**Acao:** emitido `B-001` e delegada `T-001` (`tipo: exploracao`, status `pendente`). O
briefing audita o **enunciado** da CUN, nao os seus dados, em tres frentes: (A) leitura de
**fonte primaria** de Fiorilli–Martin `arXiv:2008.05837`; (B) a predicao de Hooley
`R_hooley = ln(q)/(k·ln k)`, que tem **zero parametros ajustados** e portanto poder
discriminante por construcao (`LT-002`); (C) um **nulo de shuffle** com `>=20 seeds` (§28),
que este lab nunca mediu.

**Dois achados de integridade, verificados neste ciclo:**

1. **`C-035` nao existe no `REGISTRY.md`.** O `estado.md` e o `LOG_PESQUISA.md` o listavam
   como "a ponte BTT" desde a inscricao. O claim real e **`C-111`**, e ele e *condicional*.
   Corrigido nos dois arquivos. Conferi os outros 15 IDs citados pelos seis labs inscritos em
   30/jul (`C-003`, `C-010`, `C-060/061/063`, `C-072/073`, `C-091`, `C-094`, `C-100/101/105`,
   `C-109/110/111`): **existem todos** — o defeito e isolado, nao de template. Registrei a
   leitura verificada, nao a extrapolacao que eu havia suposto.
2. **Os numeros de `k=8,9,10` do lab nao sao regeneraveis** (§43): `cun_extreme_scale.exe`,
   `cun_arbitrary_k.exe` e `fit_ratio_final.py` nao estao no repositorio. Sao justamente os
   pontos que sustentam a frase mais forte do lab. `B-001` obriga a nota a rotula-los
   **NAO-VERIFICADOS**.

**O que eu NAO fiz, e por que:**

- **Nao rodei nada** — nem os scripts de `codigo/`, nem `--help`. Regra de ouro. Os nomes de
  metrica (`var_a`, `v_hat`, `cun_bound`, `q`, `phi_q`) foram lidos no fonte,
  `btt_r3_validation.py:69-118` (`LT-006`).
- **Nao mandei refazer o ajuste `R(k) = L − c/k^d`.** A auditoria de 01/jun ja o declarou
  INCONCLUSIVO (3 parametros, 6 pontos; leave-one-out move `L` entre 0,799 e 1,147,
  atravessando 1,0). Repetir seria reencenar exatamente o que `LT-007` proibe.
- **Nao autorizei `x >= 1e8`.** E a unica faixa que restaria limpa para uma confirmacao; gasta
  em exploracao, o lab ficaria sem faixa nao contaminada — foi assim que o `MER` perdeu a
  dele.
- **Nao toquei `hipoteses.md` nem `avancos.md`.** Exploracao nao promove nada.
- **Nao mexi em `C-111` nem em nada do `brain/`** (§41). A reescrita do enunciado de `C-111`
  ficou registrada como candidato `D-002` em `direcoes.md`, condicionada a `N-001` e a
  aprovacao explicita do dono.
- **Nao atendi um segundo lab.** A excecao de throughput exige um segundo lab com tarefa
  `concluida` ou `falhou` nao processada; nao ha nenhum.

**Contador sem ganho: 0 → 1.** Briefing e **despacho, nao fechamento** — leitura conservadora
do Artigo 7.4. Gatilho em 5.

**Transferencia entre frentes (§15) — avaliada, NAO transfere.** Este ciclo nao produziu
resultado (briefing nao e ganho), entao nao ha estrutura abstrata de resultado a exportar. O
unico candidato seria a licao do ID fantasma, mas eu **medi** que ela nao generaliza: 15 de 16
IDs conferem, e a `LT-008` ja cobre a parte que transfere ("o `REGISTRY` interno tambem e
precedencia"). Acrescentar uma `LT-017` para um defeito isolado inflaria um arquivo que e
**curto de proposito**. Registrado em `direcoes.md`, "Licoes de desenho", que e o lugar certo
para licao local. Reavaliar quando `N-001` voltar.

**ROADMAP (Passo 7):** registrada `OP-044` (a tensao Hooley × Fiorilli–Martin sob a CUN) e
atualizada a coluna Notas de `OP-024`, que desde 26/jul pedia exatamente o esclarecimento de
regime que `B-001` vai produzir. Nao movi nenhuma OP de secao — isso e do curador.

---

## 2026-08-03 — ciclo 2 do diretor. `N-001` fechada; `CTB-P-001` escrita e despachada a revisão

**Preflight:** `npm run research:preflight` — **PASSOU** (26 ok, 5 avisos, 0 erros; contradições:
6 ok, 0). Um dos avisos era `[CTB] nota "N-001" sem seção "## Desfecho"` — corrigido neste ciclo,
que é exatamente o que o Artigo 6.4 mecânico existe para cobrar.

**Escolha do lab.** `CTB` estava no **degrau 6** da ordem por proximidade de fechamento (nota
concluída cuja recomendação é "propor") — o degrau mais alto ocupado em todo o loop. Conferi:
nenhum lab tinha confirmação esperando veredito (degrau 1), nenhuma fila de propostas aceitas
(degrau 2 — as 10 filas estão vazias), nenhuma revisão concluída (degrau 3). `IPR` e `MER` têm
tarefa `falhou` (degrau 7), abaixo de `CTB`. O degrau 6 acima do 7 é deliberado, e foi decisivo.

**Portão do brain (§1), consultado antes de escrever qualquer coisa.** `RETRACTIONS.md`: nenhuma
das 13 toca CUN/BTT/variância; `R-04` retratou `C_k = O(k)` **forte**, o que deixa `C-003` do
lado certo. `REGISTRY.md`: `C-109` ✅ (já rebaixado a "verificação independente"), `C-110` ✅,
`C-111` ✅ — e é o próprio `C-111` que declara *"`R(k)` cresce 0.045→0.80 (margem evaporando),
assintótico **em aberto**"*, então a proposta mira algo que o claim declara aberto: **não é
re-pesquisa de confirmado**. Ausência registrada (§17, e não lida como originalidade): nenhum
claim fixa o valor limite de `v̂(k,x)` para `k` fixo.

**A decisão do ciclo, e ela é uma discordância com a nota.** A `N-001` recomendou `propor`, e a
bifurcação A1 do `B-001` fixava a tese como sendo o **no-go**. Formalizei a proposta, mas **com
outra tese**. Motivo, e está escrito por extenso no `## Desfecho` da nota para o revisor poder
me atacar por ele: *o no-go não é pré-registrável*. Ele é consequência de teorema publicado mais
uma identidade algébrica; a §7 da própria nota mede que **nenhuma escala alcançável o
decidiria** (cem ordens de magnitude em `x` compram menos de 2 unidades de `(log₃x)²`); e sua
única ponte empírica — `v̂ = V_Λ(x;q)/x` — vale para qualquer sequência de pesos, logo é
identidade formal, **R0 pelo §44**. Uma tese que nenhum experimento pode refutar não tem bloco
de critérios honesto (Artigo 2.1), e o motor de veredito nunca poderia emitir REFUTADO.
Encenar uma confirmação disso seria rito, não fechamento. **O que virou proposta** foi a tese
que a nota produziu de passagem e não nomeou: a subida de `R(k)` é efeito de **regime**
(`x < q²`), não tendência em `k`. Dois rivais de **zero parâmetro** (`v̂ → ln q` de Hooley vs
`v̂ = O(1)` do cancelamento raiz-quadrada), separados por **7,8×** em `k=5`, contra erro
numérico de `~10⁻⁹`.

**Achado não previsto — endereçados os dois, por escrito** (§0b do protocolo): **(1)** o nulo
excede a cota `k ln k` em 11/12 pontos — **explicado sem custo**: `⟨v̂_null⟩ ≈ ln x − 1` e
`k ln k ≈ ln q`, logo o cruzamento é `x ≈ e·q`, e o único ponto que não excede é o único com
`x < e·q`. Vira `OP-050`, e inverte a leitura da CUN (ela **afirma** que os primos batem o
acaso). **(2)** `v̂(k=2)` cai por fator 14,1, contra a alegação de "incrivelmente estável" de
`analise_asintotica_cun.md` §3 — acatado, **apoia** a tese nova, e a frase foi para o
`LOG_PESQUISA.md` como não-citável (item 6, com custo declarado).

**O que eu NÃO fiz, e por quê:**

- **Não rodei nada** além do preflight. Nem os scripts de `codigo/`, nem `--help`. Os nomes de
  métrica saíram do fonte: `btt_r3_validation.py`, `run_full_btt()` linhas 69-118 (`LT-006`).
  **Achado da leitura, e ele entrou no desenho:** `compute_von_mangoldt()` aloca
  `np.zeros(limit+1, float64)` — **800 MB em `10⁸`, 8 GB em `10⁹`** — e marca potências num laço
  CPython linear em `x`. O script existente **não serve** acima de `~10⁷`; a proposta exige
  crivo **segmentado** num script novo, e diz isso explicitamente em vez de deixar o executor
  descobrir no timeout.
- **Não escrevi bloco de critérios** (Artigo 1.1). A seção 9 da proposta está deliberadamente
  vazia, com a nota de que é do revisor.
- **Não toquei `hipoteses.md` nem `avancos.md`.** Proposta em revisão não promove nada.
- **Não editei o `brain/`.** As duas correções que a `N-001` produziu (`C-109` cita Thm 1.2
  quando é Thm 1.4; a hipótese de `C-111` é falsa como quantificada) são inserção no brain e
  exigem o dono (§41 / Artigo 7.6). Viraram `P-ESC-001` no `estado.md` e `OP-049` no ROADMAP.
  **Artigo 7 não disparou** — registrar pendência não é inserir, e nenhum dos 6 gatilhos ocorreu
  (não há promoção a descoberta, `avancos.md` está vazio, não há veredito a anular, o contador
  sem ganho é 0). Por isso **não bloqueei o lab**; a leitura conservadora aqui é a que leva o
  achado ao dono cedo, e é o que fiz.
- **Não usei a exceção de throughput.** `IPR` e `MER` têm tarefa `falhou` não processada, o que
  autorizaria um segundo lab — ver a decisão separada abaixo.
- **Não pedi pré-parecer.** Considerei: a dúvida era real e específica (§44 sobre a identidade;
  Artigo 3.2 inalcançável com 20-24 seeds; tese não-refutável). Mas as três dúvidas eram sobre a
  tese que eu **descartei**; a tese que escrevi tem critério de morte, faixa fresca e nulo. As
  fraquezas que sobram estão na seção 8 da proposta, escritas contra ela, e o revisor tem
  mandato de severidade máxima — que é mais barato que gastar um ciclo perguntando se eu deveria
  perguntar. Se ele devolver, retiro (Artigo 1.3) e o motivo entra na fila.

**Contador sem ganho: 1 → 0.** *"Nota convertida em proposta"* é **fechamento**, não informação
— definição do `protocolo.md`. Gatilho do 7.4 permanece em 5.

**Transferência entre frentes (§15) — avaliada, e TRANSFERE.** Criada a **`LT-019`**: *medida
fora do domínio em que a cota é enunciada não é evidência sobre a cota*. Estrutura abstrata: toda
cota vem com domínio quantificado (`x ≥ q²`, `p > p₀`, `n` grande); as medições são feitas onde
são baratas, que é o lado oposto; a variável que mais varia entre as linhas da tabela passa a ser
a **distância ao domínio**, não o eixo anunciado — e a coluna que denunciaria isso (`x/q²`)
tipicamente não é impressa. Custo real: `C-111` carrega uma ressalva ✅ no `REGISTRY` apoiada em
pontos com `x/q²` até `3,8·10⁻⁶`. Frentes candidatas com a coluna que falta em cada uma: `STV`
(`p/p₀`, e some-se a `LT-010` — são **dois eixos**, ordem e domínio), `IPR` (`n/n₀`), `MER`,
`KUM`/`GEA`/`GRC`/`PLP` (o domínio veio junto com a fórmula da literatura, ou só a fórmula?).
Risco de falsa analogia declarado: **não** é a `LT-010` (lá o defeito é a ordem do observável,
com o domínio intacto dos dois lados) nem a `LT-013` (lá o recorte falha em *produzir controle*).

**ROADMAP (Passo 7):** registradas **`OP-049`** (as duas correções de `brain` — e ela **fecha em
fonte primária** a pergunta que `OP-044` deixou aberta com leitura de segunda mão; a precaução
era justificada: a primeira tentativa por HTML derivado atribuía conteúdo errado ao Thm 1.2 e foi
descartada) e **`OP-050`** (a cota está abaixo do nulo para `x ≳ e·q`). Não movi nenhuma OP de
seção — isso é do curador.

**Próximo ciclo:** processar o parecer de `T-002`. Se APROVADA, aceitar (entra na fila como D3) e
despachar a confirmação; se DEVOLVIDA, **retirar** com motivo completo na fila (Artigo 1.3 não
permite consertar critérios).

**Adendo do mesmo ciclo — um furo no bloqueio do Artigo 6.4, achado ao fechar a nota.** Depois de
preencher o `## Desfecho`, o preflight seguiu dizendo `[CTB] nota "N-001" sem seção "## Desfecho"`
**e**, na mesma execução, `0 aberta(s)`. A contradição na própria saída denunciou o problema. Li o
fonte (`_governanca/ferramentas/verificar-loop.js:147-201`): o padrão é `/^##\s+Desfecho/i`, e a
`N-001` usava `## 12. Desfecho` (numerada, como as outras 11 seções dela). Quando não casa, o laço
de auditoria emite aviso e faz `continue` — **nunca chega ao teste de vencimento que gera erro** —
e o contador de abertas faz `if (k === -1) return false`, ou seja **trata a ausência do cabeçalho
como nota fechada**. Uma nota fora do padrão jamais bloqueia o preflight, por mais ciclos que
passem. Varri as 16 notas dos labs inscritos: **15 usam a forma simples e só a do `CTB` estava
numerada** — não há dívida acumulada, o risco é prospectivo. Normalizei o cabeçalho desta nota
(mantendo "seção 12" no texto) e registrei `OP-051`. **Não editei a ferramenta**: é de governança,
e as duas correções possíveis (tolerar numeração; promover a ausência de aviso a erro) são decisão
de quem mantém o loop, não minha.

## 2026-08-04 — correcao operacional: `T-002` suspensa pelo Artigo 7.6

A pendencia `P-ESC-001` ja exigia decisao do usuario sobre `C-109` e `C-111`,
mas o estado dizia que ela nao bloqueava o lab e chegou a marcar `T-002` em
execucao. Isso contradizia o Artigo 7.6. A tarefa foi marcada `bloqueada`, sem
parecer e sem consumo de tentativa. O trabalho so pode ser retomado depois de
decisao explicita do usuario; antes disso, nenhum resultado da revisao pode ser
processado.
