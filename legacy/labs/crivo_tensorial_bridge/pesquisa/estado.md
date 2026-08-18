# Estado do loop - Crivo Tensorial Bridge (Ponte BTT) (`CTB`)

Atualizado em: 2026-08-04 (correcao de governanca — execucao suspensa pelo Artigo 7.6)
Prefixo de proposta: `CTB` (registrado em `_governanca/LABS-INSCRITOS.md`)
Script de veredito: `_governanca/ferramentas/veredito.js` (motor compartilhado)
Fase atual: **BLOQUEADA** — `P-ESC-001` exige decisao do usuario pelo Artigo 7.6 antes de qualquer revisao ou experimento
Briefing ativo: nenhum (`B-001` concluido; nota `N-001` entregue e **fechada**)
Proposta ativa: **`CTB-P-001`** — `v̂(k,x)` tende a `O(1)`, nao a `ln q`; a subida de `R(k)` e
efeito de regime `x < q²`. Classe **D3**, Artigo 3 classe **PREDICAO**, teto Artigo 5.3
(validacao numerica de heuristica conhecida)

Governanca: `obsidian/labs/_governanca/` (`constituicao.md` v2.1.0, `protocolo.md`,
`orcamento.md`). **Nao ha copia local dessas regras**; se encontrar uma dentro deste
lab, e copia supersedida.

## O que este lab e

Bound espectral `max_chi |psi(x,chi)| <= k ln k sqrt(x phi(q))` encadeando Parseval incondicional com CUN e `C-003`. R3 condicional local (20 pontos, k=2..8, x ate 5e6); extrapolacao assintotica em aberto.

## Ativos do brain que ja tocam este lab

`C-111` (a ponte BTT — **reducao condicional**), `C-003` (`C_k <= k ln k`), `C-109`
(No-Go de Parseval, R4, `q` FIXO), `C-110` (**CUN Forte e FALSA**).

> ⚠️ **Correcao de 2026-08-01.** Este campo dizia **`C-035` (a ponte BTT)**. **`C-035` NAO
> EXISTE no `REGISTRY.md`** — verificado por busca de ID no portao do brain do ciclo 1. O
> claim real da ponte BTT e **`C-111`**. A referencia fantasma vinha do texto de inscricao
> (30/jul) e foi propagada tambem ao `LOG_PESQUISA.md`, corrigido no mesmo ciclo.
> *Custo real evitado:* uma proposta que citasse `C-035` como precedente seria devolvida por
> referencia inexistente — e, pior, o lab teria concluido que "seu" claim ja estava
> registrado quando o que existe (`C-111`) e **condicional** e carrega a ressalva de que a
> hipotese CUN tem peso de GRH.

**Isto NAO substitui o portao do brain.** Todo briefing e obrigado a consultar `STATE.md`,
`RETRACTIONS.md` e `REGISTRY.md` por **termos tecnicos exatos** (`LT-008`) e declarar o que
achou, citando IDs. A lista acima e ponto de partida, nao conclusao.

## Portao do brain (AGENTS.md §1 — uma linha por ciclo)

| ciclo | termos buscados | IDs achados | ausencias |
|---|---|---|---|
| 01/ago | `Parseval`, `CUN`, `BTT`, `tensorial`, `crivo`, `C-003`, `C-035`, `C-109` | `C-003` ✅, `C-109` ✅ (R4), `C-110` ✅ (CUN Forte refutada), `C-111` ✅ (ponte BTT condicional); F-04 marcada 🔒 "resolvida por teorema, nenhum proximo passo na rota de variancia". `RETRACTIONS`: **nenhuma** das 13 toca CUN/BTT; `R-04` (retratou `C_k = O(k)` forte) deixa `C-003` do lado certo | **`C-035` nao existe** — referencia fantasma dos documentos de inscricao, corrigida neste ciclo |
| 03/ago | `CUN`, `Hooley`, `Fiorilli`, `Parseval`, `variancia`, `C-109/110/111` | `C-111` diz textualmente *"`R(k)` cresce 0.045→0.80 (margem evaporando), assintotico **em aberto**"* — logo a `CTB-P-001` mira algo que o proprio claim declara aberto, **nao** e re-pesquisa. `C-109` esta ✅ mas **ja rebaixado** a "verificacao/reconstrucao independente" por varredura de literatura. `RETRACTIONS`: nenhuma das 13 toca o tema; `R-04` deixa `C-003` do lado certo | nenhum claim fixa o valor limite de `v̂(k,x)` para `k` fixo, `x → ∞` — ausencia **registrada, nao lida como originalidade** (§17). **Defeito achado:** o campo de evidencia de `C-109` atribui a **Thm 1.2** o `Ω` para `q` fixo, que a `N-001` mostrou ser o **Thm 1.4** — pendencia do dono, ver abaixo |

## Restricoes herdadas - leia ANTES de desenhar o 1o briefing

**`C-109` fechou por teorema a rota de variancia CRT/primorial para `q` FIXO.** Briefing nesse regime e re-pesquisa de claim confirmado (Artigo 5.3). O regime de `q` CRESCENTE pode escapar - mas isso precisa ser **declarado e justificado**, nao assumido (ver `OP-024`, nota de curadoria). *Custo real:* uma tentativa de extrapolar a CUN por ajuste de curva ja foi auditada e considerada **INCONCLUSIVA** - nao repetir a mesma rota (`LT-007`).

## Onde a pergunta viva esta (03/ago — o "primeiro passo" ja foi dado)

O `B-001` decidiu a bifurcacao herdada: a CUN **cai por enunciado** (teorema publicado), entao nao ha o que "extrapolar para `k → ∞`". A pergunta viva virou **de regime**: a subida de `R(k)` que sustenta a ressalva "margem evaporando" de `C-111` foi medida majoritariamente com `x < q²`. `CTB-P-001` testa isso.

**Exigencias permanentes:** teste nulo **na exploracao**, nao so na confirmacao (`LT-001`);
poder discriminante contra a nula **por construcao** (`LT-002`); nomes de metrica conferidos no
fonte antes de escrever proposta (`LT-006`); checkpoint por escala em qualquer varredura
(`LT-009`); orcamento de amostragem **declarado** (`LT-017`); secao **"Achado nao previsto"**
obrigatoria em briefing e nota. Alerta local desta linha: **medida fora do regime em que a cota
e enunciada nao e evidencia sobre a cota** (`LT-019`).

## Contadores

- ciclos concluidos: 2   (ciclo 1 = 01/ago, `B-001` emitido; ciclo 2 = 03/ago, `N-001` fechada
  e `CTB-P-001` escrita)
- ciclos sem ganho consecutivos: **0**   (gatilho do Artigo 7.4 = 5). Zerado no ciclo 2:
  *"nota convertida em proposta"* **e** ganho pela definicao do `protocolo.md` — e fechamento,
  nao informacao. O ciclo 1 continua contado como sem ganho (briefing e despacho)
- confirmacoes concluidas: 0
- exploracoes desde a ultima confirmacao: 1   (slot de bootstrap do Artigo 6.1, **ja gasto** em
  `B-001`; devolucao na revisao **nao** o reabre — so uma confirmacao executada o consome)
- tentativas gastas por linha (Artigo 6.3, teto 2 por linha):
  - linha "enunciado da CUN" — **encerrada**, nao por tentativa: resolvida por teorema
    publicado (Fiorilli–Martin Thm 1.4). Nao consumiu tentativa; nao reabrir
  - linha "regime de `v̂`: `O(1)` vs `ln q`" — **1 de 2** (`CTB-P-001`, em revisao)
- notas abertas (Artigo 6.4): **0** (`N-001` fechada em 03/ago — `## Desfecho` preenchido)
- ciclos nao-ociosos gastos nesta semana: 2   (**informativo** — nao ha teto de ritmo)
- **Nao ha teto de ciclos** (removido pelo dono em 30/jul). O que trava e conclusao
  pendente: Artigos 6.3, 6.4 e 7.

> **Contadores comecam em ZERO.** Todo o historico cientifico deste lab e **anterior a
> inscricao** e foi produzido fora do rito do loop (sem pre-registro legivel por maquina,
> sem revisao adversarial em contexto limpo, sem veredito mecanico). Conta-lo
> retroativamente falsearia os contadores. O historico permanece nos arquivos proprios do
> lab e continua valendo como conhecimento - so nao conta como ciclo do loop.

## Tarefa delegada

- id: T-002
- tipo: revisao-adversarial
- referencia: `CTB-P-001` (`pesquisa/propostas/CTB-P-001-v-hat-tende-a-O1-nao-a-ln-q.md`)
- instrucoes: revisar a `CTB-P-001` com **mandato de maxima severidade** (Artigo 1.2) e
  escrever, no arquivo da proposta, (a) o bloco ```json criterios``` na secao 9 e (b) o parecer
  na secao 10, terminando em **APROVADA** ou **DEVOLVIDA** — sem terceira opcao.
  **Contexto limpo:** nao leia o `diario.md` nem o `LOG_PESQUISA.md` antes de formar juizo;
  leia a proposta, a `N-001`, `_governanca/constituicao.md` e `_governanca/LICOES-TRANSFERIVEIS.md`.
  **Ataque prioritariamente a secao 8** (pre-mortem do diretor) — os cinco pontos estao escritos
  contra a propria proposta e nenhum deles esta resolvido. Em particular decida, por escrito:
  (i) se 8 % de queda em **uma** celula in-regime (`k=4`) sustenta uma tese direcional;
  (ii) como fechar a **zona morta** de `H_B` (que valor de `v̂` decide o que — hoje `2,5` nao
  decide nada); (iii) se `Artigo 3.2` (real alem do **p99** em 2 nulos distintos) e alcancavel
  com o orcamento de amostragem declarado — com `M = 20..24` a resolucao para em `~p95`
  (`LT-017`): ou exija `M >= 100`, ou exija a rota parametrica declarada ANTES com a assimetria
  medida; (iv) se o bloco D (`k=6`, `x=1e9`) e obrigatorio ou descartavel.
  **Confira no fonte os nomes de metrica** (`LT-006`): as herdadas em
  `codigo/btt_r3_validation.py`, `run_full_btt()` linhas 69-118; as **novas** estao listadas na
  §3.3 da proposta e **nenhum script do lab as emite hoje** — se o criterio citar metrica fora
  dessa lista, ele e inexequivel. Confira tambem `_governanca/ferramentas/veredito.js` para os
  comparadores realmente suportados.
  ⛔ **Nao rode nada** (nem os scripts de `codigo/`, nem `--help`); ⛔ nao toque `x >= 1e8`;
  ⛔ nao edite a tese, o desenho ou qualquer secao 0-8 da proposta — se estiverem erradas,
  **devolva**; ⛔ nada em `brain/`; ⛔ nao altere `hipoteses.md`, `avancos.md`, `diario.md`,
  `LOG_PESQUISA.md` nem `estado.md`. Teto de parede 45 min.
- status: bloqueada
- bloqueio: Artigo 7.6 — `P-ESC-001` questiona os claims `C-109` e `C-111`; aguardar decisao explicita do usuario
- resultado: execucao suspensa sem parecer; nao contar como tentativa nem como veredito

## Historico de tarefas encerradas

- **`T-001`** (exploracao, ref. `B-001`) — **concluida** em 02/ago. Resultado:
  `pesquisa/lab/notas/N-001-cun-enunciavel-omega-fiorilli-martin.md`, recomendacao `propor`
  (bifurcacao A1). Processada no ciclo 2 (03/ago): nota **fechada**, virou `CTB-P-001` — com a
  tese trocada do **no-go** (nao pre-registravel: nenhum experimento pode refuta-lo, e a sua
  unica ponte empirica e identidade formal, R0 pelo §44) para a **tese de regime**, que a
  propria nota produziu. Justificativa completa no `## Desfecho` da nota.

## Pendencias de escalada ao usuario

**`P-ESC-001` (aberta em 2026-08-03) — duas correcoes no `brain/` que so o dono aprova
(§41 / Artigo 7.6). Nenhuma foi aplicada; elas bloqueiam este lab ate decisao explicita.**

1. **`C-109` atribui o teorema errado.** O campo de evidencia diz *"F–M Thm 1.2 da,
   incondicionalmente, `G(x;q)=Ω(x(log₃x)²)` para todo `q` fixo"*. A `N-001` leu o PDF primario
   (`arXiv:2008.05837`, extracao arquivada em `lab/scratch/fm_2008.05837_extracao.txt`) e
   mostrou que esse e o **Theorem 1.4**; o **Theorem 1.2** tem `q` amarrado a `x` por
   `q ≍ h(x_q)` e portanto **nao** fala sobre `q` fixo. A conclusao de `C-109` **nao muda** — o
   Thm 1.4 e incondicional (prova bifurca em GRH(χ) falsa/verdadeira, p. 17) e entrega o mesmo
   `Ω`. So a citacao esta errada.
2. **A hipotese CUN, sobre a qual `C-111` e condicional, e FALSA como quantificada.** Pelo Thm
   1.4 mais a identidade `v̂(k,x) = V_Λ(x;q)/x`, `v̂` e **ilimitada em `x`** para `q = P_k#`
   fixo; logo **nenhuma** cota `v̂ ≤ C(k)` vale "para todo `x ≥ q²`", para nenhum `k ≥ 2`.
   `C-111` continua **correto como implicacao**, mas a sua hipotese precisa virar cota **num
   intervalo** `x ∈ [q², X₀(k)]` (ou cota em media sobre `log x`, que e a forma com suporte —
   Hooley provou a versao integrada sob GRH). **Sem essa reescrita, `C-111` esta condicionado a
   uma hipotese conhecidamente falsa.**
