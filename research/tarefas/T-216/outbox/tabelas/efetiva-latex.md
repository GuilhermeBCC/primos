---
id: T-216-efetiva-latex
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-216
ator: agente-2
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# T-216 — consulta efetiva para termos com comando LaTeX (passo 6, so reporte)

Fonte: `node research/tarefas/T-216/outbox/codigo/efetiva.js <V1> <V2>`.

| termo | JSON.stringify | efetiva V1 (107a90fe) | efetiva V2 |
|---|---|---|---|
| `k\ln k` | `"k\\ln k"` | `kln k` | `k ln k` |
| `\ln` | `"\\ln"` | `ln` | `ln` |
| `b\zeta_3` | `"b\\zeta_3"` | `bzeta 3` | `b zeta 3` |
| `\Omega\left` | `"\\Omega\\left"` | `omegaleft` | `omega left` |
| `\max\|\psi\|` | `"\\max\\|\\psi\\|"` | `max psi` | `max psi` |
| `\frac{1}{2}` | `"\\frac{1}{2}"` | `1 2` | `1 2` |
| `x\log x` | `"x\\log x"` | `xlog x` | `x log x` |
| `\sqrt{p}` | `"\\sqrt{p}"` | `sqrt p` | `sqrt p` |
| `\theta_{EC}` | `"\\theta_{EC}"` | `theta ec` | `theta ec` |
| `a_p/\sqrt{p}` | `"a_p/\\sqrt{p}"` | `a p sqrt p` | `a p sqrt p` |
