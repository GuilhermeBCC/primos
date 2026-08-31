---
id: IPR-h5g-paley-discriminante-beta
tipo_documento: investigacao.hipoteses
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
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5g_paley_discriminante_beta.md`
> - **digest da origem:** `3cbb3cf47c8e214d…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `hipotese_experimental`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: exp09_paley_discriminante.js

---
# H5g — O déficit de triângulos como discriminante: Paley (regular) tem δ≈1, TCG tem δ<1 (beta)

## Autor

Guilherme Farias Lima

## Status

~~Hipótese (predição registrada ANTES do experimento — §33)~~
**CONFIRMADA (2026-07-17) — R1 forte.** δ_Paley = 1.0000 (4 casas) para q≥53; contraste
436× com o déficit achatado do TCG. Ver desfecho no fim e
`validacoes/exp09_paley_discriminante_resultado.md`.

## Nível de Rigor

R1 (transferência de frente §15; contagens exatas + null por swap, 20 seeds)

## Transferência de Descoberta (§15)

**Descoberta original:** δ(3,n) = N₃/⟨N₃(null grau-preservado)⟩ ≈ 0.945 (finito) / δ_∞(3) ≈ 0.929
no TCG_n — a coprimalidade suprime triângulos dado os graus (Exp04–08).
**Frente de origem:** inevitabilidade_estrutural (H5).
**Estrutura abstrata:** déficit de subgrafos contra ensemble grau-preservado como estatística
de "estrutura além dos graus".
**Frente candidata:** grafos de Paley (F-09) — aritméticos, mas **regulares** (grau (q−1)/2)
e quasirandom (Chung–Graham–Wilson).
**Risco de falsa analogia:** quasirandomness de Paley é conhecida; o claim aqui NÃO é "Paley
é quasirandom" — é que **δ separa as duas famílias aritméticas**: heterogênea (TCG, δ<1
persistente) vs homogênea (Paley, δ→1). O déficit seria assinatura de heterogeneidade de
graus aritmética, não de aritmética em si.

## Hipótese Central

Se o déficit do TCG nasce da interação entre a restrição aritmética e a heterogeneidade de
graus (hubs/universais), **então** no grafo de Paley — onde não há heterogeneidade nenhuma —
o mesmo protocolo (triângulos vs null por double-edge swap) deve dar δ_Paley(3,q) ≈ 1 com
|δ−1| **decrescente** em q, **porque** grafos regulares quasirandom são estatisticamente
indistinguíveis do seu ensemble de graus no nível de triângulos.

## Predição

1. δ_Paley(3,q) = T(P_q)/⟨T(swap)⟩ satisfaz |δ−1| < 0.02 nas maiores escalas, com tendência
   decrescente em q — contraste com o TCG, onde 1−δ ≈ 0.05–0.07 é achatado.
2. Ground truth interno: T(P_q) bate a fórmula exata conhecida T = q(q−1)(q−5)/48 para
   q ≡ 1 (mod 4) primo (a conferir contra contagem direta — se a fórmula de memória estiver
   errada, vale a contagem direta e a fórmula é descartada).
3. β-model em grafo regular reduz a p = d/(n−1) constante (sem solver); E[T]_β = C(q,3)p³
   também deve ficar a O(1/q) de ⟨T(swap)⟩.

## Critério de Sucesso

|δ_Paley−1| < 0.02 nas 2 maiores escalas E tendência |δ−1| decrescente E o contraste com o
TCG (1−δ ≈ 0.056 em n=50–60) exceder 5× nas escalas comparáveis (q ≈ 53–61).

## Critério de Morte da Hipótese

**Critério de morte:** se δ_Paley apresentar déficit persistente (δ < 0.98 achatado, sem
tendência a 1), o déficit NÃO discrimina heterogeneidade — seria genérico de grafos
aritméticos, e a interpretação do δ_∞(3) do TCG como "assinatura de heterogeneidade" cai.
**Número máximo de tentativas:** 1.
**Sinal mínimo:** |δ−1| < 0.05 nas maiores escalas com tendência correta.
**Custo:** baixo (minutos).

## Validação Computacional

- Arquivo: `codigo/exp09_paley_discriminante.js`
- Escalas: q ∈ {29, 53, 101, 149, 197, 293, 389} (primos ≡ 1 mod 4); 20 seeds de swap (§28).
- Ground truth (§30): regularidade d=(q−1)/2 conferida; T(P_q) direto vs fórmula; simetria
  QR (i~j ⟺ j~i, requer q≡1 mod 4).
- Resultado: `validacoes/exp09_paley_discriminante_resultado.md` (+ `.json`)

## Red Team (antecipado)

- **Resultado "óbvio" por quasirandomness:** conhecido que T(P_q) ~ q³/48 como G(q,1/2).
  O conteúdo novo está no CONTRASTE quantitativo com o TCG sob o MESMO protocolo (mesma
  estatística, mesmo null, mesmos seeds) — e na medição de |δ−1| em q finito, que a teoria
  assintótica não dá.
- **Swap em grafo regular denso:** taxa de aceitação pode diferir; monitorar swaps aceitos.
- **Precedência:** quasirandomness de Paley é literatura clássica (Chung–Graham–Wilson 1989
  — a conferir); o uso de δ como discriminante entre famílias aritméticas não foi encontrado
  em busca de 2026-07-17 (não encontrar não prova originalidade, §17).

## Limitações

- q ≤ 389 (contagem O(q³) por realização × 20 seeds).
- Só triângulos (k=3); o discriminante em k≥4 fica para depois.

## Próximos Testes

- Se confirmar: formular o claim composto "δ_∞(3) = 0.929 (TCG) vs 1 (Paley)" como candidato
  a Proposta (R2→R3 exigirá prova ou método independente).
- Se morrer: investigar de onde vem o déficit de Paley (seria descoberta maior que a hipótese).

---

## Desfecho (2026-07-17) — CONFIRMADA

Exp09 (`codigo/exp09_paley_discriminante.js`, q=29..389, 20 seeds, mesmo protocolo do TCG):

| q | δ_Paley | \|δ−1\| |
|---:|---:|---:|
| 29 | 0.9963 | 0.0037 |
| 53 | 0.9999 | 0.0001 |
| 101–389 | 1.0000–1.0007 | ≤0.0007 |

- Ground truth: fórmula exata T(P_q) = q(q−1)(q−5)/48 conferida contra contagem direta
  nas 7 escalas; regularidade d=(q−1)/2 conferida.
- **Contraste: 436×** — |δ_Paley−1| = 0.0001 em q=53 vs 1−δ_TCG ≈ 0.055 achatado em n=50–60.
- Bônus: E[T]_β/⟨null⟩ = 1.12→1.008 decrescente — o erro grand-canônico O(1/q) do β-model
  replica o padrão do Exp07 em família independente.

**Conclusão (R1 forte):** o déficit de triângulos vs null grau-preservado é assinatura de
**heterogeneidade aritmética de graus** (TCG: hubs φ-induzidos + universais), não de
"aritmeticidade" em si (Paley, aritmético mas homogêneo, tem δ=1). O claim composto
"δ_∞(3): 0.929 vs 1" é candidato a Proposta quando atingir R3 (§41/§42 — requer aprovação
do Guilherme; nada foi injetado no REGISTRY).
