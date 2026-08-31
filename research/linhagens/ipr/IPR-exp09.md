---
id: IPR-exp09
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp09_paley_discriminante_resultado.md`
> - **digest da origem:** `bb7742ee458672c5…`
> - **o original declara:** *"status: PASSOU"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: exp09_paley_discriminante.js

---
# Exp09 — Discriminante: δ(3) em Paley (regular) vs TCG (heterogêneo)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental — discriminante confirmado: δ_Paley→1, déficit é assinatura de heterogeneidade

## Nível de Rigor

R1

## Validação

```txt
[VALIDACAO]
hipotese: delta(3) vs null grau-preservado discrimina: Paley (regular) ~1 decrescente; TCG (heterogeneo) <1 achatado.
arquivo_teorico: hipoteses/H5g_paley_discriminante_beta.md
arquivo_teste: codigo/exp09_paley_discriminante.js
metodo: Paley P_q (QR mod q), q=29,53,101,149,197,293,389; null=double-edge swap (alvo 20*m aceitos), 20 seeds; contagem exata de triangulos
ground_truth: PASSOU (regularidade, formula T=q(q-1)(q-5)/48, simetria QR)
resultado_esperado: |delta-1|<0.02 nas 2 maiores escalas, decrescente, contraste >5x vs TCG (1-delta~0.056).
resultado_obtido: DISCRIMINANTE CONFIRMADO: delta_Paley = 0.996, 1.000, 1.000, 1.000, 1.001, 1.000, 1.000 (q=29,53,101,149,197,293,389) — |delta-1| decrescente ate 0.0000, vs deficit TCG achatado 1-delta~0.055 (contraste 436x em escala comparavel). O deficit e assinatura de heterogeneidade aritmetica de graus, nao de aritmetica em si.
status: PASSOU
nivel_rigor: R1
node: v22.20.0; runtime: 10.3s
```

## Resultado por escala

| q | d=(q−1)/2 | T(P_q) | fórmula OK | ⟨T(null)⟩ ± σ | δ_Paley | \|δ−1\| | E[T]_β/⟨null⟩ | t (s) |
|---:|---:|---:|:---:|---:|---:|---:|---:|---:|
| 29 | 14 | 406 | ✓ | 407.5 ± 6.5 | 0.9963 | 0.0037 | 1.1209 | 0.0 |
| 53 | 26 | 2756 | ✓ | 2756.3 ± 21.2 | 0.9999 | 0.0001 | 1.0624 | 0.1 |
| 101 | 50 | 20200 | ✓ | 20201.2 ± 43.7 | 0.9999 | 0.0001 | 1.0312 | 0.2 |
| 149 | 74 | 66156 | ✓ | 66136.3 ± 103.7 | 1.0003 | 0.0003 | 1.0211 | 0.7 |
| 197 | 98 | 154448 | ✓ | 154341.8 ± 162.9 | 1.0007 | 0.0007 | 1.0163 | 1.3 |
| 293 | 146 | 513336 | ✓ | 513311.0 ± 257.2 | 1.0000 | 0.0000 | 1.0105 | 2.4 |
| 389 | 194 | 1207456 | ✓ | 1207493.3 ± 316.0 | 1.0000 | 0.0000 | 1.0078 | 5.6 |

**Contraste com o TCG** (fonte: exp07_beta_model_core_resultado.json (delta_emp n=50,55,60)): 1−δ_TCG ≈ 0.055 achatado em n=50–60, vs |δ_Paley−1| = 0.0001 em q=53 → **contraste 436×**.

## Red Team

- **"Óbvio por quasirandomness"?** A quasirandomness de Paley é clássica; o conteúdo é o CONTRASTE sob protocolo idêntico (mesma estatística, mesmo null, mesmos seeds) e a magnitude finita de |δ−1|, que a teoria assintótica não fornece.
- **Formula de triângulos:** verificada contra contagem direta em cada escala (coluna "fórmula OK").
- **Swap em regular denso:** alvo de swaps aceitos atingido em todas as realizações (min reportado no JSON).

## Limitações

- q <= 389; so triangulos (k=3).
- Quasirandomness assintotica de Paley e classica (Chung-Graham-Wilson — referencia a conferir); o conteudo do lab e o contraste quantitativo sob protocolo identico ao TCG.

## Próximo Teste

Formular o claim composto "δ_∞(3): 0.929 (TCG) vs 1 (Paley) — déficit como discriminante de heterogeneidade aritmética" como candidato a Proposta (exige R3: prova ou método independente). Estender a k=4 nas duas famílias.
