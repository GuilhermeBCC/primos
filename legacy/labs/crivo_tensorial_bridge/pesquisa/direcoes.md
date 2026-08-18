# Direcoes - `CTB`

Candidatos a briefing/proposta, observacoes de acompanhamento, licoes de desenho e
levantamentos bibliograficos. **Nada aqui e briefing oficial nem proposta.**

## Candidatos a briefing/proposta

### D-001. O enunciado da CUN e insustentavel em `x`? — **RESPONDIDO: sim, por teorema (02/ago)**

Despachado como `B-001` em 01/ago; `N-001` caiu na bifurcacao **A1**. O criterio de morte escrito
abaixo foi **atingido**: Fiorilli–Martin vale com a mesma normalizacao (`v̂ = V_Λ(x;q)/x`,
identidade exata) e para `q` fixo com `x` grande, **incondicionalmente** — so que pelo
**Theorem 1.4**, nao pelo 1.2 como este texto supunha. A CUN "para todo `x ≥ q²`" e falsa para
todo `k ≥ 2`. **Linha encerrada por teorema, sem consumir tentativa do Artigo 6.3.** Nao reabrir.

- **classe provavel: D3** — pode **refutar a hipotese** que sustenta `C-111`. Nao aperta
  parametro (D2) nem confirma na mesma escala (D1): decide entre "CUN e cota valida para todo
  `x >= q^2`" e "CUN so pode ser cota **num intervalo**".
- **custo estimado:** baixo. A Frente A e leitura de fonte primaria (computacao **zero**); a
  Frente B e derivada de numeros que os scripts existentes ja emitem; o nulo e `k=2..7`,
  `x <= 1e7`, faixa ja contaminada. Teto de parede 60 min.
- **criterio de morte:** se Fiorilli–Martin (`arXiv:2008.05837`, Thm 1.2) valer com a **mesma
  normalizacao** de `V̂` e para `q` fixo com `x` grande, entao `V̂(k,·)` e ilimitada em `x` e a
  CUN "para todo `x >= q^2`" e **falsa para todo `k >= 2`** — sem apelo numerico possivel.
- **enquadramento (Artigo 5.3):** auditoria de premissa sobre material que o proprio projeto
  ja classificou como conhecido. Teto de recompensa = **resultado negativo bem fundamentado**,
  que e o valor declarado deste lab. **Nunca descoberta.**

### D-002. Reescrita honesta de `C-111` como cota em intervalo — **ESCALADA AO DONO em 03/ago**

`N-001` caiu em **A1** (com o componente esparso de A3), entao esta direcao nasceu. Desfecho:
**nao virou briefing nem proposta**, porque mexer em `C-111` e insercao no `brain/` (§41 /
Artigo 7.6). Registrada como `P-ESC-001` em `estado.md` e `OP-049` no ROADMAP, com os dois itens
que o dono precisa decidir (corrigir a citacao Thm 1.2 → Thm 1.4 em `C-109`; dar intervalo
explicito a hipotese CUN de `C-111`). **Fechada como direcao do lab** — nao ha acao de agente
aqui.

### D-003. Regime: `v̂` tende a `O(1)` ou a `ln q`? — **convertida em `CTB-P-001` em 03/ago**

Nasceu da §3/§8.5 da `N-001`: os `R_medido` mais altos vieram de `x/q² ≤ 1,1·10⁻²`. Classe
**D3**. E a proposta ativa; nada a fazer aqui ate o parecer de `T-002` voltar.

### D-004. Backlog — so depois que `CTB-P-001` tiver veredito

- **`k=6` in-regime** (`q² = 9,018·10⁸`): o bloco D da `CTB-P-001` e a primeira tentativa. Se
  cair por teto de parede, vira candidato proprio — e o unico `k` alcancavel onde a cota e a
  medida ficam a menos de um fator 2.
- **Regenerar `k=8,9,10`** com o crivo segmentado novo, para tirar o rotulo NAO-VERIFICADO dos
  unicos pontos que sustentam a frase mais forte do lab (item 5 de "O que NAO fazer"). **Nao e
  urgente e nao e evidencia enquanto nao for feito** — mas o script da `CTB-P-001` deixa isso
  barato, e essa e a hora de fazer.
- ⛔ **Nao** reabrir a extrapolacao da CUN para `k → ∞` por ajuste: `LT-007`, e itens 7 e 8 de
  "O que NAO fazer".

## Observacoes de acompanhamento

- **2026-07-30** - lab inscrito no loop. Esqueleto `pesquisa/` criado; contadores em zero.
  Nenhuma tarefa delegada ainda.
- **2026-08-01** - ciclo 1. `B-001` emitido, `T-001` delegada (`pendente`). `pesquisa/dados/`
  nao existe e `pesquisa/lab/scratch/` tem so `README.md` — nada foi executado neste lab sob
  o loop ate agora.

## Licoes de desenho

- **2026-08-01 — o ID do claim se confere por busca, nao por confianca no cabecalho.** O campo
  "Ativos do brain" deste lab citava `C-035` desde a inscricao; **`C-035` nao existe** no
  `REGISTRY.md`. O ID era plausivel — cai bem no meio da faixa `C-030..C-033`, que sao claims
  reais da mesma fronteira — e foi propagado a dois arquivos. Um `grep "^| C-035 "` custa
  segundos. **Verificado que o defeito e isolado:** os outros 15 IDs citados pelos seis labs
  inscritos em 30/jul existem todos, entao isto **nao** e defeito de template.

## Levantamentos bibliograficos

- **Pendente, delegado em `B-001` (Frente A):** Fiorilli, D. e Martin, G., *Disproving
  Hooley's Conjecture*, `arXiv:2008.05837`. **Ainda NAO lido em fonte primaria pelo diretor** —
  a unica leitura disponivel hoje e de segunda mao, pelo campo de evidencia de `C-109` no
  `REGISTRY.md`. Nao citar como verificado ate `N-001` transcrever o Teorema 1.2 literalmente.
  *Precaucao explicita do Passo 5.4: um levantamento deste projeto ja atribuiu a dois artigos
  um mecanismo que nenhum continha, por copiar resumo automatico — dois ciclos para retratar.*
