---
id: STV-refino-bordas-puras-20-40-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/refino_bordas_puras_20_40_v1_beta.md`
> - **digest da origem:** `360857e51a9d26ed…`
> - **o original declara:** *"Status: Resultado experimental / diagnostico orbital."* · *"Nivel de Rigor: R1/R2 beta. O resultado abaixo vem de ajuste exato finito em 11 primos e"* · *"Status: `PASSOU`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: refino_bordas_puras_20_40.py

---
# Refino beta das bordas puras (2,0) e (4,0)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental / diagnostico orbital.

## Nivel de Rigor

R1/R2 beta. O resultado abaixo vem de ajuste exato finito em 11 primos e
comparacao estrutural por orbitas; ainda nao e prova formal das formulas.

## Hipotese Central

As assinaturas de borda pura `(2,0)` e `(4,0)`, remanescentes no saldo v10,
devem ser duais por complemento restrito aos seis bits de vertice.

## Predicao

Ao decompor ambas por orbitas de `S_3`, espera-se:

1. cobertura de 15 masks em cada assinatura;
2. ausencia de termo `T5`;
3. casamento das orbitas por complemento dos bits `0..5`;
4. formulas suficientemente simples para orientar provas locais.

## Validacao Computacional

- Arquivo: `validacoes/refino_bordas_puras_20_40.py`
- Resultado: `resultados/refino_bordas_puras_20_40.txt`
- Status: `PASSOU`

Controles executados:

```txt
masks_total=15 em cada assinatura
masks_cobertos_por_orbitas=15 em cada assinatura
ajustes_falhos=[]
orbitas_com_T5=[]
```

## Resultado Experimental

A auditoria confirmou que o complemento restrito aos bits de vertice leva cada
orbita de `(2,0)` a uma orbita de `(4,0)`.

O complemento total nao e a transformacao correta para esta comparacao, pois
tambem troca os bits de diferenca e muda `pair=0` para `pair=3`.

### Assinatura (2,0)

```txt
O01 = [3, 12, 48]                     = -3p^2 + 21p - 36
O02 = [5, 17, 20]                     = -3p^2 + 21p - 36
O03 = [6, 9, 18, 24, 33, 36]          = 12p - 48
O04 = [10, 34, 40]                    = -3p^2 + 21p - 36
```

Agregado:

```txt
S_(2,0) = -9p^2 + 75p - 156.
```

### Assinatura (4,0)

```txt
O01 = [15, 51, 60]                    = -3p^2 + 21p - 36
O02 = [23, 29, 53]                    = 3p - 21
O03 = [27, 30, 39, 45, 54, 57]        = 12p - 48
O04 = [43, 46, 58]                    = 3p - 21
```

Agregado:

```txt
S_(4,0) = -3p^2 + 39p - 126.
```

### Comparacao por Complemento de Vertices

```txt
(2,0) O01 -> (4,0) O01
(2,0) O02 -> (4,0) O04
(2,0) O03 -> (4,0) O03
(2,0) O04 -> (4,0) O02
```

O casamento estrutural e exato, mas a formula nao e preservada para O02/O04:
as orbitas quadraticas correspondentes em `(2,0)` viram orbitas lineares
`3p-21` em `(4,0)`. Isso indica que a dualidade por complemento de vertices
tem termos corretivos de borda no dominio restrito `D`.

### Agregado Combinado

```txt
S_(2,0) + S_(4,0) = -12p^2 + 114p - 282.
```

## Interpretacao

Este refino sugere que `(2,0)` e `(4,0)` devem ser tratados como um par dual.
Isso reduz o risco de duplicar provas: uma prova local para uma orbita de
`(2,0)` deve indicar a prova correspondente em `(4,0)` via complemento de
vertices, desde que os termos de borda removidos do dominio `D` sejam tratados
explicitamente.

## Red Team

**Risco de falso positivo por ajuste finito:** presente; as formulas ainda
precisam de prova local.

**Risco de confundir complemento total com dualidade:** controlado pela
auditoria. O complemento total nao preserva `pair=0`; a dualidade observada usa
apenas os seis bits de vertice.

**Risco de promocao indevida:** este documento nao promove `(2,0)` ou `(4,0)` a
R3. Ele apenas define a proxima rota de prova.

## Proximo Passo

Provar primeiro a orbita comum `O03`, que vale `12p-48` em ambos os blocos, e
depois isolar por que o complemento de vertices transforma duas orbitas
quadraticas de `(2,0)` nas orbitas lineares `3p-21` de `(4,0)`.
