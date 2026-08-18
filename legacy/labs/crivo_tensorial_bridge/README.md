# Lab: Crivo Tensorial Bridge (Ponte BTT)

> **Objetivo**: Estabelecer um bound espectral $\max_\chi|\psi(x,\chi)| \le k\ln k \cdot \sqrt{x\varphi(q)}$ combinando a identidade de Parseval com a Conjectura de Uniformidade Normalizada (CUN) e o claim C-003 ($C_k \le k\ln k$).
> **Status**: 🟡 Em andamento (R3 condicional local; extrapolação assintótica em aberto)
> **Última atividade**: 01 Jun 2026

## Resumo

A "Ponte BTT" (Claim C-035) encadeia um lema de Parseval incondicional com duas hipóteses verificadas empiricamente (CUN e C-003) para obter um bound espectral a partir de uniformidade de crivo. Verificado em 20 pontos (k=2..8, x até 5×10⁶), com checklist de red-team §33 completo. Uma tentativa de extrapolar a validade da CUN para k→∞ via ajuste de curva foi auditada e considerada inconclusiva.

## Arquivos principais

| Arquivo/Pasta | Descrição |
|---|---|
| `crivo_tensorial_bridge_log_beta.md` | Relatório R3 do Claim C-035, cadeia de prova formal, red-team §33 |
| `analise_asintotica_cun.md` | Análise do comportamento assintótico da CUN |
| `VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md` | Auditoria da extrapolação assintótica — resultado inconclusivo |
| `codigo/btt_r3_validation.py`, `codigo/btt_cun_investigation.py` | Scripts de validação numérica |

## Estado atual

A cadeia de prova formal local (k=2..8) está validada em R3 condicional. A extrapolação para "CUN válida para todo k" (modelo $R(k)\to 0.8408$) foi auditada em 01/06/2026 e classificada como **inconclusiva** para validade assintótica global — o ajuste tem poucos pontos e leave-one-out instável, e os domínios testados (k=9,10) ficam abaixo do regime formal declarado ($x \ge q^2$). Próximo passo documentado: repetir com tabelas reportando x/q e x/q² e modelos teoricamente motivados.
