---
id: STV-formulas-quinticas-tamanho24-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho24_c4_gamma_v1.md`
> - **digest da origem:** `68ee450efebadf30…`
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_quinticas_tamanho24_c4_gamma.py

---
# Formulas Quinticas de Tamanho 24 em c4(Gamma)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental R2 local.

## Nivel de Rigor

R2 computacional local.

## Resumo

As 36 orbitas quinticas de tamanho 24 de `M4 = 24*2^14*c4(Gamma_e)` foram auditadas por representantes. Todas encaixaram em familias de borda ou em formulas envolvendo `u_p`; nenhum coeficiente de `T5` foi observado nesta camada.

O subtotal com multiplicidade orbital 24 e:

```txt
S5_24 = 96(4p^2 - p u_p - 71p + 11u_p + 273).
```

## Familias

Histograma das 36 orbitas:

```txt
9  orbitas: (p-5)(p-7)
15 orbitas: -6(p-5)
2  orbitas: 2(p-4)(p-5)
1  orbita : 3(p-3)(p-5)
2  orbitas: 2u_p - 4p + 26
2  orbitas: -2(p-5)(u_p+2)
5  orbitas: 4u_p - 2p + 22
```

## Subtotal

A soma dos representantes e:

```txt
16p^2 - 4p u_p - 284p + 44u_p + 1092.
```

Multiplicando pelo tamanho orbital 24:

```txt
S5_24 = 384p^2 - 96p u_p - 6816p + 1056u_p + 26208
       = 96(4p^2 - p u_p - 71p + 11u_p + 273).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_quinticas_tamanho24_c4_gamma.py`
- Resultado: `resultados/auditoria_quinticas_tamanho24_c4_gamma.txt`
- Tabela: `resultados/formulas_quinticas_tamanho24_c4_gamma.csv`
- Status: `PASSOU`

## Red Team

**Possivel contraexemplo:** um primo maior pode quebrar uma das formulas individuais.

**Risco de artefato:** moderado; as formulas foram identificadas por ajuste exato e verificadas em holdout, mas ainda nao foram provadas por fibras.

**Risco de benchmark injusto:** baixo; a auditoria e exata.

**Metrica mede o avanco real?** Sim para a camada de tamanho 24; nao mede o bloco quintico total.

**Conclusao:** manter como R2 e consolidar `48+24` antes de atacar orbitas menores.

## Limitacoes

Nao ha prova simbolica das formulas. A camada nao valida `X_k`, `T5` como necessario, nem `W_3`.

## Proximo Passo

Consolidar o subtotal acumulado das orbitas quinticas de tamanho `48+24` e medir o residuo de grau 5 restante.
