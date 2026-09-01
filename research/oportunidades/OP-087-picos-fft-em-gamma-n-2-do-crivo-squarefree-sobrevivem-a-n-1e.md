---
id: OP-087
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: objeto do LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA; baseline SNR 7,71 em N=2e6; dono mandou por ciencia na esteira, 2026-08-15
criado_em: 2026-08-15
medido_em:
  - research/labs/unificacao-fine-structure-alpha/lab.md@685151970ee0
atualizado_em: 2026-08-31
---

# OP-087 — picos FFT em gamma_n/2 do crivo squarefree sobrevivem a N=1e7, seeds e detrend, ou sao artefato

## Oportunidade

Os picos da FFT de `E(e^u)·e^{-u/2}` em `γ_n/2` sobrevivem a N=10⁷, múltiplos seeds e
detrend logarítmico — ou são artefato de discretização/drift?

## Por que vale

Objeto declarado do `LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA`
(`research/labs/unificacao-fine-structure-alpha/lab.md:20`), com baseline já medido:
γ=6,9786 vs alvo 7,0673, SNR 7,71 em N=2·10⁶, e script pronto
(`obsidian/labs/unificacao_fine_structure_alpha/validar_acoplamento_alpha_beta.py`).
Separar sinal de artefato é a refutação barata que a barra pede antes de qualquer claim.
**Escopo contido**: não toca a analogia `α↔X` (retratada como não falseável) nem Selberg
Duplication (`R-11`).

## Custo estimado

Pequeno: reexecutar o script em N=10⁷ com seeds múltiplos e detrend; entrega na `outbox/`.

## Critério de morte

Bin Sensitivity/Jitter Test indicar artefato, ou violação da convergência monotônica de
Goldston–Montgomery — negativo limpo que encerra a linha do pico como enunciada.

## Busca de duplicata

Buscado "FFT", "gamma", "squarefree", "alpha" na fila e em `research/oportunidades/`:
nenhuma OP viva sobre os picos. As retratações vizinhas (`R-11`, analogia α↔X) delimitam o
que esta OP não reivindica.

## Decisão

**Recusada pelo planejador em 2026-08-31.** A fila de tarefas está no teto (22/12): nenhuma
oportunidade pode virar tarefa nesta rodada. A oportunidade passa bem nas seis perguntas
(script pronto, custo pequeno, critério de morte por teste de artefato, escopo contido, sem
duplicata). Recomendo reabrir quando houver vaga.
