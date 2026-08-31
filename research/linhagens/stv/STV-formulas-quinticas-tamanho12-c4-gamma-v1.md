---
id: STV-formulas-quinticas-tamanho12-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho12_c4_gamma_v1.md`
> - **digest da origem:** `e57ea1e956e15adc…`
> - **o original declara:** *"Status: Resultado experimental R2 local."* · *"Nivel de Rigor: R2 computacional local."* · *"Status: `PASSOU`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_quinticas_tamanho12_c4_gamma.py

---
# Formulas Quinticas de Tamanho 12 em c4(Gamma)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental R2 local.

## Nivel de Rigor

R2 computacional local.

## Resumo

As 4 orbitas quinticas de tamanho 12 de `M4 = 24*2^14*c4(Gamma_e)` tambem fecham em familias de borda e `u_p`. Nenhum termo `T5` foi observado nesta camada.

## Familias

```txt
1 orbita : 2(p-4)(p-5)
1 orbita : -6(p-5)
2 orbitas: 4u_p - 2p + 22
```

## Subtotal

A soma dos representantes e:

```txt
2(p-4)(p-5) - 6(p-5) + 2(4u_p - 2p + 22)
= 2p^2 - 28p + 8u_p + 114.
```

Multiplicando pelo tamanho orbital 12:

```txt
S5_12 = 24(p^2 - 14p + 4u_p + 57).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_quinticas_tamanho12_c4_gamma.py`
- Resultado: `resultados/auditoria_quinticas_tamanho12_c4_gamma.txt`
- Tabela: `resultados/formulas_quinticas_tamanho12_c4_gamma.csv`
- Status: `PASSOU`

## Red Team

**Possivel contraexemplo:** um primo maior pode quebrar uma formula individual.

**Risco de artefato:** moderado; o resultado e ajuste exato com auditoria computacional, nao prova formal.

**Metrica mede o avanco real?** Sim para a camada de tamanho 12; nao mede o grau 5 completo.

**Conclusao:** manter como R2 e consolidar `48+24+12`.

## Limitacoes

Nao ha prova simbolica. Restam orbitas de tamanho `8`, `6` e `4`. Esta camada nao valida `X_k`, `T5` como necessario, nem `W_3`.

## Proximo Passo

Consolidar `S5_48_24_12` e depois atacar as orbitas pequenas restantes.
