---
id: STV-refino-saldo-v12-11-masks-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/refino_saldo_v12_11_masks_v1_beta.md`
> - **digest da origem:** `1e11f2bf5870e7cd…`
> - **o original declara:** *"Status: Resultado experimental / diagnostico orbital inconclusivo."* · *"Nivel de Rigor: R1/R2 beta. O resultado vem de ajuste exato finito em 11 primos e decomposicao"* · *"Status: `INCONCLUSIVO`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`, `referencia_primaria`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: refino_saldo_v12_11_masks.py, auditoria_saldo_v12_11_masks_formulas.py

---
# Refino beta do saldo v12 de 11 masks

## Autor

Guilherme Farias Lima

## Status

Resultado experimental / diagnostico orbital inconclusivo.

## Nivel de Rigor

R1/R2 beta. O resultado vem de ajuste exato finito em 11 primos e decomposicao
orbital do saldo v12; ainda nao e prova formal.

## Hipotese Central

Os 11 masks restantes do mapa v12 deveriam fechar por orbitas pequenas e
formulas polinomiais elementares, sem termos `u` ou `T5`.

Resultado da validacao: a parte "sem `T5`" sobreviveu; a parte "sem `u`" foi
refutada pela orbita `(6,1)`.

## Predicao

Ao decompor os masks `[0, 63, 64, 127, 128, 191, 192, 256, 319, 320, 384]`
por orbitas de `S_3`, espera-se:

1. cobertura exata dos 11 masks;
2. ausencia de termo `u`;
3. ausencia de termo `T5`;
4. formulas constantes, lineares ou quadraticas elementares.

## Validacao Computacional

- Arquivo: `validacoes/refino_saldo_v12_11_masks.py`
- Resultado: `resultados/refino_saldo_v12_11_masks.txt`
- Status: `INCONCLUSIVO`
- Auditoria independente: `validacoes/auditoria_saldo_v12_11_masks_formulas.py`
- Resultado independente: `resultados/auditoria_saldo_v12_11_masks_formulas.txt`
- Status independente: `PASSOU` em 14/14 primos

## Resultado Experimental

| Orbita | Assinatura | Masks | Formula | Classe |
| --- | --- | --- | --- | --- |
| O01 | `(0,0)` | `[0]` | `p^3 - 9p^2 + 26p - 24` | cubica |
| O02 | `(6,0)` | `[63]` | `3p - 9` | linear_p |
| O03 | `(0,1)` | `[64,128,256]` | `6p - 24` | linear_p |
| O04 | `(6,1)` | `[127,191,319]` | `-12 - 6u` | linear_com_u |
| O05 | `(0,2)` | `[192,320,384]` | `-3p^2 + 21p - 36` | quadratica |

Agregado do saldo v12:

```txt
S_saldo_v12 = p^3 - 12p^2 + 56p - 105 - 6u
```

Controles:

- `masks_total=11`;
- `masks_unicos=11`;
- `masks_cobertos_por_orbitas=11`;
- `ajustes_falhos=[]`;
- `orbitas_com_T5=[]`;
- `orbitas_com_u=[4]`.

## Red Team

**Risco de falso positivo por ajuste finito:** presente; as formulas ainda
precisam de prova local.

**Risco de tautologia polinomial:** parcial nas orbitas O01/O02/O03/O05. A
orbita O04 carrega `u`, portanto nao e puramente polinomial em `p`.

**Anomalia:** a unica orbita com termo aritmetico e a extrema `(6,1)`,
`[127,191,319]`, com formula `-12-6u`. Isso precisa de prova local antes de
qualquer fechamento total.

**Risco de promocao indevida:** este documento nao promove o saldo final a R3.
Ele apenas define a proxima rota de prova.

## Proximo Passo

Provar localmente cada orbita do saldo v12, com prioridade para a anomalia
`[127,191,319] = -12-6u`. Se todas passarem, criar a auditoria final dos
512 masks.
