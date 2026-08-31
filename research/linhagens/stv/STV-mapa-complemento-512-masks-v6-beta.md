---
id: STV-mapa-complemento-512-masks-v6-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v6_beta.md`
> - **digest da origem:** `055a8c7dedd49064…`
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_mapa_complemento_512_v6.py

---
# Mapa beta v6 do complemento das 512 masks

## Autor

Guilherme Farias Lima

## Status

Mapa de cobertura atualizado. A contabilidade dos blocos R3 foi auditada; o
saldo complementar permanece diagnostico.

## Nivel de Rigor

R2 para o mapa global de cobertura; R3 apenas para os blocos explicitamente
provados e auditados.

## Resumo

Esta versao atualiza `mapa_complemento_512_masks_v5_beta.md` incorporando o
bloco R3 da assinatura `(2,2)`:

```txt
bloco central T5/corretivos:        36 masks, R3
bloco risco (4,2),(5,3),(6,3):      52 masks, R3
bloco triangulo com bordas:         42 masks, R3
bloco L0 (2,1)/(3,1):              105 masks, R3
bloco L0 (4,1):                     45 masks, R3
bloco (3,2):                        60 masks, R3
bloco (2,2):                        45 masks, R3
```

Os sete blocos sao disjuntos e cobrem:

```txt
385 masks dos 512.
```

O saldo ainda nao fechado e:

```txt
127 masks.
```

## Formula dos Blocos Fechados

```txt
S_central = 15T5 - 42u - 84
S_risco_52 = 45p - 315 + 2up - 44u
S_triangulo_bordas = 36p - 252 + 4u(p-10)
S_L0(2,1)/(3,1) = -6p^2 + 198p - 822
S_L0(4,1) = 6up + 30p - 60u - 246
S_(3,2) = 60p - 396 - 24u
S_(2,2) = -6p^2 + 105p - 369
```

Somando:

```txt
S_R3_385 = 15T5 - 12p^2 + 474p - 2484 + 12up - 210u.
```

## Cobertura Auditada

- Arquivo: `validacoes/auditoria_mapa_complemento_512_v6.py`
- Resultado: `resultados/auditoria_mapa_complemento_512_v6.txt`
- Status: `PASSOU`

Controles:

```txt
central_masks=36
risco_masks=52
triangulo_bordas_masks=42
l0_21_31_masks=105
l0_41_masks=45
bloco_32_masks=60
bloco_22_masks=45
covered_total=385
covered_unique=385
unresolved_total=127
overlap_ok=True
block_22_sig_ok=True
counts_ok=True
```

A auditoria verifica, para 14 primos, que a soma direta dos 385 masks no
dominio `D` coincide com:

```txt
15T5 - 12p^2 + 474p - 2484 + 12up - 210u.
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
sig=(3, 0): 20
sig=(4, 0): 15
sig=(5, 0): 6
sig=(5, 1): 18
sig=(6, 0): 1
sig=(6, 1): 3
```

A assinatura `(2,2)` foi removida do saldo.

## Interpretacao

O mapa v6 reduz o complemento aberto de `172` para `127` masks pendentes. A
cobertura R3 total passa de `340/512` para `385/512`.

O maior bloco pendente passa a ser:

```txt
(3,0): 20 masks
```

Ha tres blocos empatados em seguida:

```txt
(1,1), (1,2), (5,1): 18 masks cada.
```

## Red Team

**Risco de dupla contagem:** controlado por `covered_unique=385`.

**Risco de soma agregada incorreta:** controlado por soma direta dos 385 masks
via Hadamard.

**Risco de promocao indevida:** o mapa global permanece R2; apenas os blocos com
provas dedicadas sao R3.

**Risco de saldo mal interpretado:** os 127 masks restantes nao estao provados.

## Proximo Passo

Pelo saldo v6, o maior bloco pendente e:

```txt
(3,0): 20 masks
```

Recomendacao tecnica: refinar `(3,0)` por orbitas de `S_3`. Como essa assinatura
nao tem fatores de diferenca, ela deve servir de controle de borda pura antes
dos blocos `(1,1)`, `(1,2)` e `(5,1)`.
