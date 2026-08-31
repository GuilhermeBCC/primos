---
id: CCL-sintese-explicacao-residual-restante-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/sintese_explicacao_residual_restante_2026-05-10.md`
> - **digest da origem:** `2f853837cef8c5d7…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_sintese_explicacao_residual_restante.py

---
# Sintese de Explicadores do Residual Restante

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.
> Assistencia tecnica: Codex, organizando validacao de sintese a partir de resultados locais.
> Validacao: `../codigos/validar_sintese_explicacao_residual_restante.py`

---

## Fontes verificadas

- `residual_condicionado`: `pesquisas/dominios_primoriais_amplos/resultados/residual_corrigido_p2_condicionado_2026-05-10.md`
- `p9_gap_sqfree`: `pesquisas/relacao_quadrado_primo/resultados/p9_deep_gap_sqfree_2026-05-10.md`
- `p14_bacias`: `pesquisas/relacao_quadrado_primo/resultados/p14_ponte_crt_2026-05-10.md`
- `c10_hiperplanos`: `pesquisas/contadores_primoriais/resultados/c10_assinatura_hiperplanos_2026-05-10.md`
- `c11_parcial`: `pesquisas/contadores_primoriais/resultados/c11_assinatura_parcial_2026-05-10.md`
- `roda_correlacao`: `pesquisas/ponte_mat_cs/resultados/resultado_roda_vs_correlacao.md`
- `fase1_decomp`: `pesquisas/ponte_mat_cs/resultados/resultado_fase1_decomposicao.md`

## Metricas extraidas

| metrica | valor | leitura |
|---|---:|---|
| cos condicionado Q2310 | 0.107385 | densidade local ainda fraca |
| cos condicionado Q30030 | 0.127403 | lupa amplia, mas nao estabiliza |
| erro medio P9 gap-squarefree | 0.006300 | gaps explicam contaminacao squarefree |
| C10 corr load vs primos/giro | -0.661635 | hiperplanos/ponteiros explicam fertilidade local |
| C10 ganho gap com load+collision+gap anterior | 12.89% | gaps dependem de geometria local |
| C11 giros exatos com Q=223 | 59.92% | assinatura parcial ja captura muita estrutura |
| C11 melhoria dead Q=223 | 6.62% | hiperplanos parciais sao explicador util |
| correlacoes extras alem da roda | 24.30% | residual nao vem so da roda |
| limite R_crivo | -0.034000 | crivo progressivo deixa assinatura persistente |

## Checks

| check | status |
|---|---|
| densidade_local_insuficiente | OK |
| gap_explica_squarefree | OK |
| hiperplanos_fortes | OK |
| hiperplanos_melhoram_gap | OK |
| assinatura_parcial_util | OK |
| correlacao_extra_estavel | OK |

## Conclusao operacional

A sintese e sustentada pelos resultados existentes: o residual restante nao deve ser modelado apenas por densidade local; os candidatos mais fortes sao gaps, hiperplanos parciais e acoplamento entre niveis.
