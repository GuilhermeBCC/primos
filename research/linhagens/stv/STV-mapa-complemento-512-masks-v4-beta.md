---
id: STV-mapa-complemento-512-masks-v4-beta
tipo_documento: formal.derivacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v4_beta.md`
> - **digest da origem:** `a72a357be1276fd7…`
> - **o original declara:** *"Status: Mapa de cobertura atualizado. A contabilidade dos blocos R3 foi auditada; o"* · *"Nivel de Rigor: R2 para o mapa global de cobertura; R3 apenas para os blocos explicitamente"* · *"Status: `PASSOU`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R3`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_mapa_complemento_512_v4.py

---
# Mapa beta v4 do complemento das 512 masks

## Autor

Guilherme Farias Lima

## Status

Mapa de cobertura atualizado. A contabilidade dos blocos R3 foi auditada; o
saldo complementar permanece diagnostico.

## Nivel de Rigor

R2 para o mapa global de cobertura; R3 apenas para os blocos explicitamente
provados e auditados.

## Resumo

Esta versao atualiza `mapa_complemento_512_masks_v3_beta.md` incorporando o
bloco R3 da assinatura `(4,1)`:

```txt
bloco central T5/corretivos:        36 masks, R3
bloco risco (4,2),(5,3),(6,3):      52 masks, R3
bloco triangulo com bordas:         42 masks, R3
bloco L0 (2,1)/(3,1):              105 masks, R3
bloco L0 (4,1):                     45 masks, R3
```

Os cinco blocos sao disjuntos e cobrem:

```txt
280 masks dos 512.
```

O saldo ainda nao fechado e:

```txt
232 masks.
```

## Formula dos Blocos Fechados

```txt
S_central = 15T5 - 42u - 84
S_risco_52 = 45p - 315 + 2up - 44u
S_triangulo_bordas = 36p - 252 + 4u(p-10)
S_L0(2,1)/(3,1) = -6p^2 + 198p - 822
S_L0(4,1) = 6up + 30p - 60u - 246
```

Somando:

```txt
S_R3_280 = 15T5 - 6p^2 + 309p - 1719 + 12up - 186u.
```

## Cobertura Auditada

- Arquivo: `validacoes/auditoria_mapa_complemento_512_v4.py`
- Resultado: `resultados/auditoria_mapa_complemento_512_v4.txt`
- Status: `PASSOU`

Controles:

```txt
central_masks=36
risco_masks=52
triangulo_bordas_masks=42
l0_21_31_masks=105
l0_41_masks=45
covered_total=280
covered_unique=280
unresolved_total=232
overlap_ok=True
counts_ok=True
```

A auditoria verifica, para 14 primos, que a soma direta dos 280 masks no
dominio `D` coincide com:

```txt
15T5 - 6p^2 + 309p - 1719 + 12up - 186u.
```

## Saldo por Assinatura

O saldo ainda pendente deve ser tratado como R1/R2:

```txt
sig=(0, 0): 1
sig=(0, 1): 3
sig=(0, 2): 3
sig=(1, 0): 6
sig=(1, 1): 18
sig=(1, 2): 18
sig=(2, 0): 15
sig=(2, 2): 45
sig=(3, 0): 20
sig=(3, 2): 60
sig=(4, 0): 15
sig=(5, 0): 6
sig=(5, 1): 18
sig=(6, 0): 1
sig=(6, 1): 3
```

As assinaturas `(2,1)`, `(3,1)` e `(4,1)` foram removidas do saldo.

## Interpretacao

O mapa v4 reduz o complemento aberto de `277` para `232` masks pendentes. A
cobertura R3 total passa de `235/512` para `280/512`.

## Red Team

**Risco de dupla contagem:** controlado por `covered_unique=280`.

**Risco de soma agregada incorreta:** controlado por soma direta dos 280 masks
via Hadamard.

**Risco de promocao indevida:** o mapa global permanece R2; apenas os blocos com
provas dedicadas sao R3.

**Risco de saldo mal interpretado:** os 232 masks restantes nao estao provados.

## Proximo Passo

Pelo saldo v4, o maior bloco pendente e:

```txt
(3,2): 60 masks
```

Alternativa de custo potencialmente menor:

```txt
(2,2): 45 masks
```

Recomendacao tecnica: atacar `(3,2)` se o objetivo for reduzir o maior saldo;
atacar `(2,2)` se o objetivo for procurar uma classe mais simples antes do
maior bloco.
