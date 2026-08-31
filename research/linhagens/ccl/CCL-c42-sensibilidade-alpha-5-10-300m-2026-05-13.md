---
id: CCL-c42-sensibilidade-alpha-5-10-300m-2026-05-13
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c42_sensibilidade_alpha_5_10_300m_2026-05-13.md`
> - **digest da origem:** `276812a38c346173…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c42_sensibilidade_alpha_5_10_300m.py

---
# C42 -- Sensibilidade a Alpha da Regra 5 vs 10 em 300M

## Autor

Guilherme Farias Lima

## Status

Resultado experimental: regra sensivel a `alpha`.

## Nivel de Rigor

R2.

## Objetivo

Testar se a regra operacional obtida em C40/C41:

- `5` janelas como candidato custo-beneficio;
- `10` janelas como candidato conservador para menor log-loss;

permanece estavel quando o corte de hiperplanos muda para `alpha = 0.28` e `alpha = 0.70`.

## Contexto Teorico Usado

T7 formaliza `mask8/dead_Q` como assinatura parcial da uniao de hiperplanos. T8 mede a informacao
removida por assinaturas finitas. T10 mostra que `mask8` refina `dead_count`, portanto pode carregar
mais informacao. C39 mostrou que a degradacao temporal esta nos contadores condicionais locais.

C42 testa se o horizonte local desses contadores condicionais depende do corte `Q`.

## Hipotese

Se a regra `10` para menor log-loss e `5` para custo-beneficio for estavel em relacao a `alpha`,
entao `10` deve vencer `5` em log-loss de `mask8` tanto em `alpha=0.28` quanto em `alpha=0.70`,
enquanto `5` deve manter maior eficiencia.

## Predicao

Para cada alpha e cada horizonte, espera-se preservar:

```txt
mask8 < pair_mask4 < dead_count < spoke_only < marginal
```

em log-loss.

## Criterio de Sucesso

A regra sera apoiada se:

- `pi(300M)` bater com o ground truth;
- a ordem estrita persistir;
- `10` vencer `5` em log-loss de `mask8` nos dois alphas;
- `5` vencer `10` em eficiencia nos dois alphas.

## Criterio de Fracasso

A regra sera sensivel a `alpha` se o vencedor em log-loss mudar ou empatar dentro de margem muito
pequena quando `alpha` muda.

## Configuracao

- Arquivo de validacao: `codigos/c42_sensibilidade_alpha_5_10_300m.py`
- Resultado bruto: `resultados/c42_sensibilidade_alpha_5_10_300m_2026-05-13.json`
- Limite: `N = 300_000_000`
- Testes: janelas `20..29` (`200M..300M`)
- Tamanho da janela: `10_000_000`
- Tamanhos de treino: `5, 10`
- Alphas: `0.28, 0.70`
- Lambda: `20`
- Ground truth usado no output: `pi(300M) = 16252325`

## Comando

```bash
python3 -B obsidian/brain/pesquisas/contadores_primoriais/codigos/c42_sensibilidade_alpha_5_10_300m.py
```

## Saida de Validacao

```txt
[VALIDACAO]
hipotese: regra 5 vs 10 e estavel sob variacao de alpha
arquivo_teorico: resultados/c42_sensibilidade_alpha_5_10_300m_2026-05-13.md
arquivo_teste: codigos/c42_sensibilidade_alpha_5_10_300m.py
entrada: N=300M; alpha=0.28,0.70; lambda=20; treino local 5 e 10 janelas
resultado_esperado: 10 vence log-loss de mask8 nos dois alphas; 5 vence eficiencia
resultado_obtido: 10 vence em alpha=0.28; em alpha=0.70 ha empate pratico com leve vantagem media de 5
status: INCONCLUSIVO para regra uniforme; PASSOU para deteccao de sensibilidade
nivel_rigor: R2
observacoes: resultado experimental; nao constitui prova geral
```

## Checks

| Check | Resultado |
|---|---:|
| `pi_300m_reference_ok` | `true` |
| `all_alpha_strict_order` | `true` |
| `all_alpha_complete_windows` | `true` |
| `size10_wins_mask8_loss_all_alphas` | `false` |
| `size5_wins_efficiency_all_alphas` | `true` |

Status computacional: `C42_INCONCLUSIVO`, porque a regra uniforme "`10` vence log-loss em todos os
alphas" nao passou.

## Resultado Agregado

| alpha | Q | q_count | treino | mask8 loss | mask8 ganho | slope loss | slope ganho | eff |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 0.28 | 4850 | 647 | 5 | 2.360766 | 1.293887 | 0.007781 | -0.004395 | 0.496799 |
| 0.28 | 4850 | 647 | 10 | 2.355052 | 1.299610 | 0.007663 | -0.004294 | 0.247758 |
| 0.70 | 12124 | 1449 | 5 | 2.092777 | 1.561876 | 0.011936 | -0.008550 | 0.599695 |
| 0.70 | 12124 | 1449 | 10 | 2.092897 | 1.561766 | 0.010953 | -0.007584 | 0.297735 |

## Comparacao 5 vs 10

`delta loss 5-10 > 0` significa que `10` teve menor log-loss. `delta loss 5-10 < 0` significa que
`5` teve menor log-loss.

| alpha | delta loss 5-10 | 5 vence loss | delta ganho 5-10 | 5 vence ganho | eff 5 | eff 10 |
|---:|---:|---:|---:|---:|---:|---:|
| 0.28 | 0.005714 | 0/10 | -0.005723 | 0/10 | 0.496799 | 0.247758 |
| 0.70 | -0.000120 | 4/10 | 0.000110 | 4/10 | 0.599695 | 0.297735 |

## Interpretacao

O resultado mostra que a regra `5` vs `10` e sensivel a `alpha`.

Em `alpha=0.28`, o horizonte `10` vence `5` de forma consistente para `mask8`: menor log-loss em
10/10 janelas e ganho medio maior.

Em `alpha=0.70`, os horizontes ficam praticamente empatados. A media favorece levemente `5`
(`-0.000120` bits de delta loss 5-10), mas a margem e pequena e `5` vence apenas 4/10 janelas. A
leitura operacional e empate estatistico/pratico, com vantagem de custo para `5`.

Assim, a regra refinada fica:

- em corte menor/intermediario (`alpha=0.28` e tambem C41 `alpha=0.50`), usar `10` para menor
log-loss de `mask8`;
- em corte maior (`alpha=0.70`), `5` e `10` sao quase indistinguiveis em log-loss, entao `5` e mais
atraente por custo-beneficio.

## Red Team

**Possivel contraexemplo:** outro alpha intermediario pode inverter a decisao ou mostrar transicao
gradual.

**Risco de artefato:** moderado. O resultado usa uma unica escala `N=300M` e uma unica suavizacao
`lambda=20`.

**Risco de benchmark injusto:** parcial. O horizonte `10` usa mais dados; por isso eficiencia deve
ser considerada junto com log-loss.

**Metrica mede o avanco real?** Parcialmente. Log-loss mede calibracao operacional de classes de gap,
nao prova estrutura geral dos primos.

**Explicacao alternativa:** em `alpha=0.70`, a assinatura pode estar suficientemente rica para que
5 janelas ja capturem a calibracao local necessaria, enquanto 10 adiciona pouco.

**Conclusao:** manter como R2. A regra uniforme foi enfraquecida; a regra dependente de `alpha` e a
melhor leitura atual.

## Limitacoes

- Apenas dois alphas adicionais.
- Nao testa `lambda` diferente de `20`.
- Nao inclui barras de erro por bootstrap ou reamostragem.
- Nao testa escala acima de `300M`.

## Proximo Passo

C43 deve mapear a transicao em `alpha`: testar `alpha = 0.40, 0.50, 0.60` em `N=300M` para localizar
onde `10` deixa de ter vantagem clara sobre `5`, ou fazer uma versao leve focada apenas em `mask8`.
