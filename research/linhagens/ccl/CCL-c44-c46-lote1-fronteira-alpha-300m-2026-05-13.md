---
id: CCL-c44-c46-lote1-fronteira-alpha-300m-2026-05-13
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c44_c46_lote1_fronteira_alpha_300m_2026-05-13.md`
> - **digest da origem:** `bf342fe3415cb616…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c44_c46_lote1_fronteira_alpha_300m.py

---
# C44-C46: Lote 1 da fronteira alpha para horizonte 5 vs 10 em N=300M

## Autor

Guilherme Farias Lima

## Status

Resultado Experimental

## Nivel de Rigor

R2

## Hipotese

Se a transicao entre horizonte local `10` e horizonte local `5` for real, entao uma malha fina em
`alpha = 0.625, 0.650, 0.675` deve aproximar o ponto onde
`loss(mask8, size5) - loss(mask8, size10)` cruza zero. Se a fronteira for robusta, o sinal deve
persistir sob desenhos temporais deslocados.

## Predicao

Esperava-se observar:

- `delta loss 5-10` diminuindo conforme `alpha` aumenta;
- ponto critico perto de `alpha=0.675`, pois C42 mostrou quase empate em `alpha=0.70`;
- desenho deslocado preservando pelo menos o regime de quase empate.

## Criterio de Sucesso

A hipotese seria apoiada se:

- `pi(300M)` passasse no ground truth;
- a ordem operacional dos modelos permanecesse estrita;
- `alpha=0.675` ficasse perto do empate;
- os desenhos deslocados nao contradissessem o regime de fronteira.

## Configuracao

- `N = 300000000`
- `pi(300M)` esperado: `16252325`
- `pi(300M)` obtido: `16252325`
- `lambda = 20`
- janela base: `10M`
- horizontes locais: `5` e `10`
- alphas da malha fina: `0.625`, `0.650`, `0.675`
- desenho base: janelas de teste `20..29`
- C46 desenhos deslocados no ponto critico:
  - `18..27`
  - `15..24`

## Validacao Computacional

- Arquivo: `codigos/c44_c46_lote1_fronteira_alpha_300m.py`
- Comando:

```bash
python3 -B obsidian/brain/pesquisas/coordenadas_primoriais/codigos/c44_c46_lote1_fronteira_alpha_300m.py > /tmp/c44_c46_lote1_fronteira_alpha_300m.json
```

- Checkpoint incremental:
  `/tmp/c44_c46_lote1_fronteira_alpha_300m_checkpoint.json`
- Resultado bruto salvo em:
  `resultados/c44_c46_lote1_fronteira_alpha_300m_2026-05-13.json`
- Status do programa: `C44_C46_LOTE1_OK`

Checks:

| Check | Status |
|---|---|
| `pi(300M) = 16252325` | passou |
| ordem estrita no desenho base | passou |
| janelas completas no desenho base | passou |
| ordem estrita nos desenhos C46 | passou |
| janelas completas nos desenhos C46 | passou |
| `5` vence eficiencia em todos os alphas base | passou |
| `5` vence eficiencia em todos os desenhos C46 | passou |

## C44-C45: Malha Fina no Desenho Base 20..29

| alpha | Q | q_count | loss 5 | loss 10 | delta loss 5-10 | 5 vence loss | delta ganho 5-10 | eff 5 | eff 10 |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 0.625 | 10825 | 1312 | 2.135406 | 2.133625 | 0.001781 | 2/10 | -0.001791 | 0.583327 | 0.289970 |
| 0.650 | 11258 | 1358 | 2.121052 | 2.119912 | 0.001140 | 3/10 | -0.001150 | 0.588839 | 0.292585 |
| 0.675 | 11691 | 1400 | 2.108031 | 2.107515 | 0.000517 | 4/10 | -0.000526 | 0.593838 | 0.294948 |

Resultado: a margem de `10` continua positiva no desenho base, mas cai para `0.000517` bits em
`alpha=0.675`. Nao houve cruzamento dentro de `0.625..0.675`; o ponto mais critico foi `0.675`.

Combinando este resultado com C42 em `alpha=0.70`, onde o delta medio foi aproximadamente
`-0.000120`, uma interpolacao linear simples sugere cruzamento perto de `alpha ~= 0.695`. Essa
estimativa e apenas operacional, pois usa pontos de experimentos separados.

## C46: Desenhos Temporais Deslocados no Alpha Critico

Alpha critico escolhido automaticamente: `0.675`.

| desenho | janelas teste | delta loss 5-10 | 5 vence loss | loss 5 | loss 10 | eff 5 | eff 10 |
|---|---:|---:|---:|---:|---:|---:|---:|
| baseline_20_29 | 20..29 | 0.000517 | 4/10 | 2.108031 | 2.107515 | 0.593838 | 0.294948 |
| shift_minus2_18_27 | 18..27 | -0.001291 | 6/10 | 2.083706 | 2.084997 | 0.597448 | 0.296127 |
| shift_minus5_15_24 | 15..24 | -0.002792 | 9/10 | 2.040050 | 2.042842 | 0.604189 | 0.298602 |

Resultado: o desenho deslocado contradiz a ideia de uma fronteira unica e fixa. No recorte mais
recente `20..29`, `10` ainda vence por margem residual. Em recortes anteriores, o mesmo
`alpha=0.675` ja favorece `5`.

## Interpretacao

O lote localiza a fronteira operacional como uma faixa, nao como um ponto universal:

- para o desenho base `20..29`, o cruzamento parece estar entre `0.675` e `0.70`;
- para desenhos deslocados, `alpha=0.675` ja esta no regime em que `5` vence ou empata;
- a margem absoluta perto da fronteira e muito pequena, entao a decisao pratica deve considerar
  custo-beneficio, nao apenas log-loss medio.

Conclusao operacional atual: em `alpha >= 0.675`, horizonte `5` deve ser tratado como candidato
principal por custo-beneficio, enquanto `10` so justifica uso quando a meta for extrair a menor
melhora residual no recorte mais recente.

## Red Team

**Possivel contraexemplo:** um desenho posterior diferente, por exemplo `21..29` ou uma escala maior,
pode recolocar `10` como vencedor em `alpha=0.675`.

**Risco de artefato:** baixo para erro de crivo, pois `pi(300M)` passou. Medio para dependencia de
recorte temporal, pois C46 mostrou mudanca de sinal entre desenhos.

**Risco de benchmark injusto:** parcial. O horizonte `10` usa cerca do dobro dos registros de treino,
logo a comparacao por log-loss absoluto favorece `10`. A eficiencia por registro favorece `5` em
todos os desenhos.

**Metrica mede o avanco real?** Parcial. Log-loss fora da amostra mede utilidade operacional para
classes de gaps, mas nao demonstra uma lei geral dos primos.

**Explicacao alternativa:** a assinatura `mask8` em alpha alto pode saturar informacao local, reduzindo
a necessidade de memoria temporal. A mudanca de sinal em desenhos deslocados tambem pode refletir
deriva marginal/local das classes de gap.

**Conclusao:** manter R2. A evidencia apoia uma fronteira operacional dependente de desenho temporal,
com ponto critico perto de `alpha=0.675..0.70`.

## Limitacoes

- Escala unica: `N=300M`.
- Suavizacao fixa: `lambda=20`.
- Testa apenas tres pontos finos e dois deslocamentos.
- Nao inclui controle negativo de features aleatorias nesta etapa.
- A estimativa `alpha ~= 0.695` depende de interpolacao linear e de comparacao com C42.

## Proximo Teste

C47 deve testar o ponto critico em escala/desenho alternativo. Duas opcoes:

- repetir `alpha=0.675` e `0.70` em `N=500M`, se o custo for aceitavel;
- ou fazer controle negativo C50 antes, com `mask8` embaralhada/pareada em `N=300M`, para verificar
  se a vantagem perto da fronteira nao vem apenas da cardinalidade da assinatura.
