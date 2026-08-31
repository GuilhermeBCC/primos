---
id: STV-mapa-complemento-512-masks-v2-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v2_beta.md`
> - **digest da origem:** `80ed43f5b53a296c…`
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_mapa_complemento_512_v2.py

---
# Mapa beta v2 do complemento das 512 masks

## Autor

Guilherme Farias Lima

## Status

Mapa de cobertura atualizado. A contabilidade dos blocos R3 foi auditada; o
saldo complementar permanece diagnostico.

## Nivel de Rigor

R2 para o mapa global de cobertura; R3 apenas para os blocos explicitamente
provados e auditados.

## Resumo

Esta versao atualiza `mapa_complemento_512_masks_v1_beta.md` incorporando:

```txt
bloco central T5/corretivos:        36 masks, R3
bloco risco (4,2),(5,3),(6,3):      52 masks, R3
bloco triangulo com bordas:         42 masks, R3
```

Os tres blocos sao disjuntos e cobrem:

```txt
130 masks dos 512.
```

O saldo ainda nao fechado e:

```txt
382 masks.
```

## Formula dos Blocos Fechados

### Bloco Central

Pela prova `teorias/prova_ST5_36_monomios_v1.md`:

```txt
S_central = 15T5 - 42u - 84.
```

### Bloco de Risco

Pela prova `teorias/prova_agregada_12_orbitas_risco_v1.md`:

```txt
S_risco_52 = 45p - 315 + 2up - 44u.
```

### Bloco Triangular com Bordas

Pela prova `teorias/prova_agregada_triangulo_bordas_v1.md`:

```txt
S_triangulo_bordas = 36p - 252 + 4u(p-10).
```

### Soma Fechada Atual

Somando os tres blocos:

```txt
S_R3_130
= 15T5 + 81p - 651 + 6up - 126u.
```

## Cobertura Auditada

- Arquivo: `validacoes/auditoria_mapa_complemento_512_v2.py`
- Resultado: `resultados/auditoria_mapa_complemento_512_v2.txt`
- Status: `PASSOU`

Controles:

```txt
central_masks=36
risco_masks=52
triangulo_bordas_masks=42
covered_total=130
covered_unique=130
unresolved_total=382
overlap_ok=True
counts_ok=True
```

A auditoria tambem verifica, para 14 primos, que a soma direta dos 130 masks no
dominio `D` coincide com:

```txt
15T5 + 81p - 651 + 6up - 126u.
```

## Saldo por Assinatura

O saldo ainda pendente deve ser tratado como R1/R2, pois vem do mapa diagnostico
por assinatura e ainda nao de prova local:

```txt
sig=(0, 0): 1
sig=(0, 1): 3
sig=(0, 2): 3
sig=(1, 0): 6
sig=(1, 1): 18
sig=(1, 2): 18
sig=(2, 0): 15
sig=(2, 1): 45
sig=(2, 2): 45
sig=(3, 0): 20
sig=(3, 1): 60
sig=(3, 2): 60
sig=(4, 0): 15
sig=(4, 1): 45
sig=(5, 0): 6
sig=(5, 1): 18
sig=(6, 0): 1
sig=(6, 1): 3
```

## Interpretacao

O mapa v2 reduz o complemento aberto de `476` para `382` masks pendentes, sem
introduzir novo `T5` fora do bloco central. O ganho vem de dois blocos externos
ao central:

```txt
risco_52 + triangulo_bordas_42 = 94 masks complementares promovidos a R3.
```

## Red Team

**Risco de dupla contagem:** controlado por `covered_unique=130`.

**Risco de soma agregada incorreta:** controlado por soma direta dos 130 masks
via Hadamard, independente da soma por blocos.

**Risco de promocao indevida:** o mapa global permanece R2; apenas os blocos com
provas dedicadas sao R3.

**Risco de saldo mal interpretado:** os 382 masks restantes nao estao provados;
a ausencia de `T5` neles continua sendo evidencia R1 do mapa por assinatura.

## Proximo Passo

Escolher o proximo bloco pendente com melhor custo-beneficio. Pela contagem do
saldo, os candidatos naturais sao:

```txt
L0_soma_quadratica_em_uma_variavel: 192 masks originais, ainda amplamente aberto
momentos_lineares_e_bordas:         126 masks originais, ainda amplamente aberto
separavel_vertices/Jacobi_baixa:     64 masks originais, ainda amplamente aberto
```

Recomendacao tecnica: atacar primeiro `L0_soma_quadratica_em_uma_variavel`, pois
o mecanismo de prova ja apareceu nas orbitas polinomiais triangulares e tende a
gerar formulas puramente quadraticas.
