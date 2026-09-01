---
id: OP-122
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: recusada
origem: T-042
papel_alvo: revisor-integrador
criado_em: 2026-08-16
medido_em:
  - AGENTS.md@73823f83c34b
  - research/tarefas/T-042/outbox/resultado.md@e085d1a333bc
atualizado_em: 2026-08-31
---

# OP-122 — o Gap 3 do fronteira3_limite_crt.md carrega tres status incompativeis no mesmo arquivo

## Oportunidade

O mesmo Gap 3 de `obsidian/brain/objetivos/obj_6_riemann_hypothesis/analises/fronteira3_limite_crt.md` recebe tres status distintos e incompativeis no proprio arquivo: `FECHADO via Number Variance` no cabecalho da secao 6 (linha 194), `⚠️ Empirico ($10^{10}$)` na tabela de Status Formal (linha 248), e "nao provado para todo $N$ ... requer a Montgomery Pair Correlation Conjecture" no bloco `[!IMPORTANT]` (linha 252).

## Por que vale

Medido na secao 5.1 do `research/tarefas/T-042/outbox/resultado.md`, por leitura direta do arquivo congelado no bundle de T-042. Nao e ambiguidade de notacao: sao tres afirmacoes distintas sobre o mesmo item. O ganho concreto e que o cabecalho — a linha que um leitor de indice ve — e a mais forte das tres, e portanto a que mais engana. O que se perde ao nao fazer: o arquivo continua servindo `FECHADO` a quem le rapido e `requer conjectura em aberto` a quem le ate o fim, e nenhuma das duas leituras e detectavel sem abrir as tres linhas. `AUD-ZETA23` errata 2 acrescenta uma quarta leitura (a PCC nao seria necessaria, por Landau/Phragmen), o que torna o item ainda menos auto-resolvivel. **Nao se propoe conserto em `obsidian/`** — o legado e intocavel; propoe-se o registro do defeito e a decisao de qual status vale, que e de `revisor-integrador`.

## Custo estimado

Baixo para medir (as tres linhas ja estao citadas verbatim em T-042). Alto para **decidir**: escolher qual status vale exige julgar o merito do Gap 3, o que atravessa a barra de `AGENTS.md` 2.5.

## Critério de morte

Reler as linhas 194, 248 e 252 do arquivo congelado. Se as tres forem reconciliaveis — por exemplo se o cabecalho da secao 6 estiver escopado a um sub-caso que a tabela nao cobre, ou se `FECHADO` ali tiver significado declarado diferente de `✅ Incondicional` — entao nao ha divergencia, e o registro fica como leitura errada de quem abriu esta oportunidade.

## Busca de duplicata

Rodado `grep -ril` sobre `research/oportunidades/` para `gap 3`, `fronteira3` e `number variance`. `gap 3` retorna `OP-022` e `OP-024`; `fronteira3` retorna `OP-022`, `OP-024` e `OP-088`; `number variance` retorna so este arquivo. Nenhum e duplicata: `OP-024` (origem de T-042) mede a rota CRT das linhas 104-107, nao o Gap 3; `OP-022` (encerrada) compara claims de F-01/F-04 contra a fronteira externa de 2/3 na linha critica; `OP-088` trata do crescimento de $\hat V_k(x)$. `AUD-ZETA23` errata 2 toca a linha 252, mas mede se a PCC e necessaria — nao a divergencia entre os tres status. Nenhuma duplicata encontrada.

## Decisão

**Recusada pelo planejador em 2026-08-31.** Decidir qual dos três status vale exige julgar o mérito do Gap 3, o que a própria oportunidade reconhece atravessar a barra de AGENTS.md 2.5 — não é um conserto que o fluxo executa, é uma decisão de mérito fora do alcance de uma tarefa agendável agora, e a fila de tarefas também está no teto (22/12).
