---
id: STV-subtotal-quintico-48-24-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_c4_gamma_v1.md`
> - **digest da origem:** `74a1eaf1152e924a…`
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_subtotal_quintico_48_24_c4_gamma.py

---
# Subtotal Quintico Acumulado 48+24 em c4(Gamma)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental R2 local.

## Nivel de Rigor

R2 computacional local.

## Resumo

As orbitas quinticas de tamanho 48 e 24 cobrem `1920/2002` termos de grau 5 em `M4 = 24*2^14*c4(Gamma_e)`. Combinando os subtotais de S1-266 e S1-267:

```txt
S5_48 = 96(3p^2 - 74p + 319 - 2u_p(p-9))
S5_24 = 96(4p^2 - p u_p - 71p + 11u_p + 273)
```

obtemos:

```txt
S5_48_24 = 96(7p^2 - 145p + 592 - 3p u_p + 29u_p).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_subtotal_quintico_48_24_c4_gamma.py`
- Resultado: `resultados/auditoria_subtotal_quintico_48_24_c4_gamma.txt`
- Tabela: `resultados/subtotal_quintico_48_24_c4_gamma.csv`
- Status: `PASSOU`

## Interpretacao

O subtotal acumulado dos tamanhos altos ainda nao mostra necessidade de `T5`. A evidencia atual sugere que o grau 5 se estratifica inicialmente em:

```txt
borda pura + u_p
```

antes de qualquer termo genuinamente quintico.

## Red Team

**Possivel contraexemplo:** um primo maior pode quebrar uma formula individual herdada de S1-266 ou S1-267.

**Risco de artefato:** moderado; a consolidacao depende de formulas R2, nao de provas por fibras.

**Risco de benchmark injusto:** baixo; a auditoria e exata.

**Metrica mede o avanco real?** Sim para cobertura `1920/2002`; nao mede o bloco quintico total.

**Conclusao:** manter como R2; atacar orbitas menores antes de qualquer inferencia sobre `T5`, `X_k` ou `W_3`.

## Limitacoes

Nao ha prova simbolica. A cobertura ainda deixa `82` termos quinticos em orbitas de tamanho `12`, `8`, `6` e `4`.

## Proximo Passo

Derivar orbitas quinticas de tamanho 12 e medir se o primeiro termo `T5` aparece nas orbitas menores.
