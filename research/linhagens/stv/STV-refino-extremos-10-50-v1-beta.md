---
id: STV-refino-extremos-10-50-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/refino_extremos_10_50_v1_beta.md`
> - **digest da origem:** `0a1372a2a6ba6160…`
> - **o original declara:** *"Status: Resultado experimental / diagnostico orbital."* · *"Nivel de Rigor: R1/R2 beta. O resultado vem de ajuste exato finito em 11 primos e comparacao"* · *"Status: `PASSOU`"*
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: refino_extremos_10_50.py

---
# Refino beta dos extremos (1,0) e (5,0)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental / diagnostico orbital.

## Nivel de Rigor

R1/R2 beta. O resultado vem de ajuste exato finito em 11 primos e comparacao
estrutural por orbitas; ainda nao e prova formal das somas locais.

## Hipotese Central

As assinaturas extremas `(1,0)` e `(5,0)`, remanescentes no saldo v11, devem
ser duais por complemento restrito aos seis bits de vertice.

## Predicao

Ao decompor ambas por orbitas de `S_3`, espera-se:

1. cobertura de 6 masks em cada assinatura;
2. ausencia de termo `T5`;
3. casamento das orbitas por complemento dos bits `0..5`;
4. formulas pequenas, provavelmente lineares ou quadraticas de borda.

## Validacao Computacional

- Arquivo: `validacoes/refino_extremos_10_50.py`
- Resultado: `resultados/refino_extremos_10_50.txt`
- Status: `PASSOU`
- Primos: `41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`

## Resultado Experimental

### Assinatura `(1,0)`

| Orbita | Masks | Formula orbital | Classe |
| --- | --- | --- | --- |
| O01 | `[1, 4, 16]` | `-3p^2 + 21p - 36` | quadratica |
| O02 | `[2, 8, 32]` | `-3p^2 + 21p - 36` | quadratica |

Agregado:

```txt
S_(1,0) = -6p^2 + 42p - 72
```

### Assinatura `(5,0)`

| Orbita | Masks | Formula orbital | Classe |
| --- | --- | --- | --- |
| O01 | `[31, 55, 61]` | `3p - 21` | linear_p |
| O02 | `[47, 59, 62]` | `3p - 21` | linear_p |

Agregado:

```txt
S_(5,0) = 6p - 42
```

### Agregado combinado

```txt
S_(1,0) + S_(5,0) = -6p^2 + 48p - 114
```

### Comparacao por complemento

O complemento restrito aos seis bits de vertice casa as orbitas:

- `[1, 4, 16] -> [47, 59, 62]`;
- `[2, 8, 32] -> [31, 55, 61]`.

O complemento total nao casa `(1,0)` com `(5,0)`: ele envia as orbitas para
assinatura `(5,3)`. A involucao `1-menos` troca as duas orbitas dentro de
`(1,0)`.

## Red Team

**Risco de falso positivo por ajuste finito:** presente; as formulas ainda
precisam de prova local.

**Risco de confundir complemento total com dualidade:** controlado pela
auditoria. O complemento total muda `pair=0` para `pair=3`; a comparacao correta
usa apenas complemento de vertices.

**Risco de promocao indevida:** este documento nao promove `(1,0)` ou `(5,0)` a
R3. Ele apenas define a proxima rota de prova.

**Anomalia estrutural:** a dualidade por complemento de vertices casa as orbitas,
mas nao preserva a classe da formula: `(1,0)` e quadratica enquanto `(5,0)` e
linear. Isso repete a quebra quadratica-linear observada em partes de
`(2,0)/(4,0)` e deve ser explicado por prova local, nao assumido por simetria.

## Proximo Passo

As quatro orbitas identificadas pelo refino foram provadas em
`teorias/prova_orbitas_10_50_extremos_v1.md`. Proximo passo operacional:

1. criar auditoria agregada `(1,0)/(5,0)`;
2. incorporar o par ao mapa global v12, reduzindo o saldo de `23` para
   `11` masks se a contabilidade for disjunta.
