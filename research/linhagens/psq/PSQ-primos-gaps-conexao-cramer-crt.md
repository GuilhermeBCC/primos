---
id: PSQ-primos-gaps-conexao-cramer-crt
tipo_documento: estudo.relatorio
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
> - **origem legada:** `obsidian/brain/pesquisas/primos_gaps/conexao_cramer_crt.md`
> - **digest da origem:** `bf77b9593619e4d0…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Conexão: Bacias CRT ↔ Gaps Maximais (Cramér)

> Data: 2026-05-10 | Origem: ponte_mat_cs/cramer_crt*.cpp

---

## Resumo

A pesquisa de Bacias CRT construiu gaps compostos por otimização de fases modulares.
A pesquisa de ponte_mat_cs encontrou gaps maximais naturais até 10¹¹.

**Esta sessão demonstrou que gaps maximais naturais SÃO bacias CRT naturais.**

---

## Teorema Descoberto

$$R(g, p) = \sum_{q \leq \sqrt{g}} \frac{1}{q} + \delta_{\text{seleção}}$$

- R = redundância CRT (média de primos pequenos que cobrem cada posição)
- Σ(1/q) = previsão incondicional (Mertens)
- δ > 0 em **100% dos 24 gaps** testados → viés de sobrevivência

RMSE do modelo Σ(1/q): **0.022**

---

## Mapa de equivalências

| Conceito Bacia CRT | Gap Maximal Natural |
|---------------------|---------------------|
| K (janela-alvo) | g (tamanho do gap) |
| B (bound de primos) | √p |
| Fases r_i = X mod p_i | r_i = p mod p_i (determinadas) |
| Cobertura central = 100% | Definição de gap |
| Redundância R_K | **R = Σ(1/q) + δ** |
| Fragilidade F | **~23%** |
| Amplificação A_c | gap_real / Jacobsthal ≈ 12.5× |
| Energia (annealing) | G/(ln p)² (Cramér ratio) |

---

## O que isso muda para a pesquisa de Bacias

1. **Benchmark natural:** gaps maximais dão o R_K natural para cada escala
2. **Limite inferior:** R > Σ(1/q) é condição necessária para gap existir
3. **Fragilidade ~23%:** baseline natural para comparar com bacias construídas
4. **Meta:** o basin annealing deveria produzir R > R_natural para superar gaps naturais
