---
id: CCL-c51-decomposicao-mask8-horizonte-2026-05-14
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c51_decomposicao_mask8_horizonte_2026-05-14.md`
> - **digest da origem:** `fcf0cae35e781d88…`
> - **o original declara:** *"Status: `C51_DECOMPOSICAO_MASK8_HORIZONTE_OK`"*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c51_decomposicao_mask8_horizonte.py

---
# C51: Decomposicao entre informacao de mask8 e vantagem de horizonte 10

## Autor

Guilherme Farias Lima

## Status

Resultado Experimental / Nota Tecnica

## Nivel de Rigor

R2 para a decomposicao sobre C50/C44-C46. A parte de horizonte permanece limitada pela amostra
estratificada do C50.

## Objetivo

Separar formalmente dois efeitos que estavam misturados:

1. **Ganho informacional real de `mask8`** contra controles negativos embaralhados.
2. **Vantagem operacional do horizonte `10`** por usar mais massa estatistica de treino.

## Definicoes

Seja:

- `L_spoke(k)` = log-loss do modelo `spoke_only` com horizonte `k`;
- `L_real(k)` = log-loss de `mask8` real com horizonte `k`;
- `L_ctrl(k)` = log-loss de `mask8` embaralhada com horizonte `k`;
- `G_real(k) = L_spoke(k) - L_real(k)`;
- `G_ctrl(k) = L_spoke(k) - L_ctrl(k)`.

Definimos:

```txt
Excesso informacional da assinatura:
I_excesso(k) = G_real(k) - E[G_ctrl(k)]

Delta real de horizonte:
H_real = L_real(5) - L_real(10)

Componente generico de massa estatistica:
H_massa = E[L_ctrl(5) - L_ctrl(10)]

Residuo estrutural de horizonte:
H_residuo = H_real - H_massa
```

O controle primario para `H_massa` e o shuffle pareado por `spoke`, porque preserva a marginal
`mask8 | spoke` e quebra a associacao da assinatura com o alvo.

## Validacao Computacional

- Script: `codigos/c51_decomposicao_mask8_horizonte.py`
- Entradas:
  - `resultados/c50_controle_negativo_mask8_300m_2026-05-14.json`
  - `resultados/c44_c46_lote1_fronteira_alpha_300m_2026-05-13.json`
- Comando:

```bash
python3 -B obsidian/brain/pesquisas/coordenadas_primoriais/codigos/c51_decomposicao_mask8_horizonte.py > /tmp/c51_decomposicao_mask8_horizonte.json
```

- Resultado salvo:
  `resultados/c51_decomposicao_mask8_horizonte_2026-05-14.json`
- Status: `C51_DECOMPOSICAO_MASK8_HORIZONTE_OK`

Checks:

| Check | Status |
|---|---|
| C50 OK | passou |
| C44-C46 OK | passou |
| mesmo alpha critico (`0.675`) | passou |
| ganho real acima do maximo do shuffle pareado em horizonte 5 | passou |
| ganho real acima do maximo do shuffle pareado em horizonte 10 | passou |
| controle pareado explica mais de 90% do delta amostrado 5 vs 10 | passou |

## Efeito A: Informacao Real de mask8

Controle primario: shuffle pareado por `spoke`.

| horizonte | ganho real vs spoke | ganho controle medio | excesso informacional | z-score |
|---:|---:|---:|---:|---:|
| 5 | 1.443462 | -0.119942 | 1.563403 | 1843.4 |
| 10 | 1.487089 | -0.078390 | 1.565478 | 2312.7 |

Interpretacao: o sinal de `mask8` nao e explicado pela cardinalidade da assinatura nem pela marginal
condicional `mask8 | spoke`. O excesso informacional fica em torno de `1.56` bits nos dois horizontes.

## Efeito B: Horizonte 10 como Massa Estatistica

Controle primario: shuffle pareado por `spoke`.

| componente | valor |
|---|---:|
| `H_real = L_real(5) - L_real(10)` | 0.045089 |
| `H_massa = E[L_ctrl(5) - L_ctrl(10)]` | 0.043014 |
| `H_residuo = H_real - H_massa` | 0.002075 |
| parcela explicada por massa | 95.40% |
| parcela residual | 4.60% |
| z-score de `H_real` contra controle | 3.05 |

Interpretacao: na amostra do C50, quase toda a vantagem do horizonte `10` sobre `5` e reproduzida
por uma assinatura pareada e embaralhada. Isso indica que a maior parte da diferenca `5` vs `10`
mede massa estatistica de treino, nao uma propriedade estrutural especifica da `mask8`.

O residuo positivo de `0.002075` bits sugere que pode haver uma pequena componente especifica, mas
ela e muito menor que o ganho informacional absoluto da assinatura.

## Contexto Full-Data C44-C46

No C44-C46 full-data, o mesmo `alpha=0.675` apresentou:

| desenho | delta loss 5-10 | 5 vence loss |
|---|---:|---:|
| `20..29` | 0.000517 | 4/10 |
| `18..27` | -0.001291 | 6/10 |
| `15..24` | -0.002792 | 9/10 |

Isso reforca a conclusao de que a fronteira `5` vs `10` e operacional e sensivel ao recorte temporal.
O resultado mais robusto nao e "horizonte 10 revela estrutura", mas sim:

> `mask8` carrega informacao real; a escolha entre horizonte `5` e `10` e majoritariamente uma troca
> entre custo estatistico, tamanho de treino e estabilidade local.

## Red Team

**Possivel contraexemplo:** uma avaliacao C50 full-data poderia alterar a proporcao `95.4% / 4.6%`
do efeito de horizonte.

**Risco de artefato:** baixo para a existencia de informacao em `mask8`; medio para a decomposicao do
horizonte por causa da amostra estratificada.

**Risco de benchmark injusto:** parcial. `10` usa mais registros de treino. A decomposicao mostra que
isso e justamente o principal componente do ganho de horizonte.

**Metrica mede o avanco real?** Parcial. Log-loss supervisionado mede utilidade preditiva de classes
de gap, mas nao prova um teorema geral sobre primos.

**Conclusao:** manter `mask8` como sinal informacional real R2; rebaixar a interpretacao forte da
fronteira `5` vs `10` para decisao operacional/custo-beneficio, nao mecanismo estrutural central.

## Decisao Operacional

- Para medir **informacao da assinatura**, usar `mask8` real contra shuffle pareado por `spoke`.
- Para escolher **horizonte de treino**, preferir `5` quando custo-beneficio importar, pois `10`
  captura principalmente massa adicional.
- Usar `10` apenas quando o objetivo for minimizar log-loss absoluto e o custo extra for aceitavel.

## Proximo Passo

C52 deve consolidar a rota em uma sintese tecnica: "assinatura parcial como estatistica informativa,
horizonte como parametro operacional". Depois, escolher entre:

- C53: repetir C50 em `alpha=0.70`;
- C54: preparar versao full-data se houver `numpy`/compilador;
- C55: conectar a decomposicao C51 com T8/T9 em termos de bits removidos por assinatura e por massa
  estatistica.
