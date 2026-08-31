---
id: CCL-residual-corrigido-p2-condicionado-2026-05-10
tipo_documento: estudo.registro_execucao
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/residual_corrigido_p2_condicionado_2026-05-10.md`
> - **digest da origem:** `fb45e9768ecc9ca9…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: testar_residual_corrigido_p2_condicionado.py

---
# Residual Corrigido p2 Condicionado por Densidade Local

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.
> Assistencia tecnica: Codex, organizando validacao computacional e documentacao.
> Validacao: `../codigos/testar_residual_corrigido_p2_condicionado.py`

---

## Protocolo

- Limite: `30000000`.
- Corte: `24000`.
- Sub-bloco: `300000`.
- Dominios: `Q210`, `Q2310`, `Q30030`.
- Condicionamento: tercis de densidade local de primos em cada dominio.
- Residual: `dist(primos) - dist(squarefree_compostos)`, corrigido pelo componente alinhado a resposta `p2` prevista.

## Comparativo global contra condicionado

| dominio | classes Q | sub-blocos | alpha | cos global | dist global | amp global | cos condicionado | dist condicionada | ganho cos | ganho dist | dist alta-baixa | cos alta-baixa |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Q210 | 6 | 100 | -0.124409 | 0.008712 | 0.005039 | 0.000062 | 0.077053 | 0.005018 | 0.068341 | 0.000021 | 0.000281 | 0.230246 |
| Q2310 | 30 | 100 | -0.147810 | 0.041732 | 0.015638 | 0.000622 | 0.107385 | 0.015560 | 0.065653 | 0.000078 | 0.002502 | -0.000040 |
| Q30030 | 180 | 100 | 0.018294 | 0.056733 | 0.041587 | 0.002472 | 0.127403 | 0.041319 | 0.070670 | 0.000268 | 0.007913 | -0.137901 |

## Faixas de densidade

| dominio | faixa | sub-blocos | dens min | dens media | dens max | amp residual | dist media | cos medio | cos min | amp p2 corr | cos p2 corr |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Q210 | baixa | 33 | 0.253675 | 0.256863 | 0.260343 | 0.000291 | 0.005729 | 0.046935 | -0.811421 | 0.000017486 | 0.223625 |
| Q210 | media | 33 | 0.260489 | 0.264912 | 0.270475 | 0.000434 | 0.004628 | 0.133877 | -0.717961 | 0.000022675 | 0.240734 |
| Q210 | alta | 34 | 0.271000 | 0.289902 | 0.368246 | 0.000266 | 0.004706 | 0.051132 | -0.810530 | 0.000049431 | 0.480639 |
| Q2310 | baixa | 33 | 0.279052 | 0.282549 | 0.286370 | 0.002078 | 0.016149 | 0.114396 | -0.438370 | 0.000024251 | 0.192222 |
| Q2310 | media | 33 | 0.286539 | 0.291404 | 0.297523 | 0.001744 | 0.015689 | 0.112157 | -0.212909 | 0.000020583 | 0.162012 |
| Q2310 | alta | 34 | 0.298096 | 0.318893 | 0.405072 | 0.001442 | 0.014864 | 0.095949 | -0.337575 | 0.000036655 | 0.262799 |
| Q30030 | baixa | 33 | 0.302301 | 0.306095 | 0.310248 | 0.005879 | 0.041843 | 0.136838 | -0.137273 | 0.000046768 | 0.182884 |
| Q30030 | media | 33 | 0.310417 | 0.315687 | 0.322315 | 0.005790 | 0.042254 | 0.133506 | -0.024842 | 0.000046662 | 0.186733 |
| Q30030 | alta | 34 | 0.322935 | 0.345467 | 0.438843 | 0.004521 | 0.039902 | 0.112323 | -0.042173 | 0.000060057 | 0.253122 |

## Leitura computacional

- `Q210`: condicionamento por densidade local melhora a estabilidade (cos `0.008712` -> `0.077053`, dist `0.005039` -> `0.005018`).
- `Q2310`: condicionamento por densidade local melhora a estabilidade (cos `0.041732` -> `0.107385`, dist `0.015638` -> `0.015560`).
- `Q30030`: condicionamento por densidade local melhora a estabilidade (cos `0.056733` -> `0.127403`, dist `0.041587` -> `0.041319`).
- A distancia alta-baixa mede se as zonas de maior densidade local de primos mudam a forma do residual corrigido.
- Se o condicionamento melhora pouco, a instabilidade do residual nao e explicada apenas pela densidade local de primos nesta escala.

## Conclusao

O condicionamento por densidade local nao revelou estabilidade forte do residual corrigido nesta escala.
A ideia de zonas locais continua relevante para o fundo quadratico, mas o residual especifico dos primos ainda precisa de outro condicionador ou escala.
