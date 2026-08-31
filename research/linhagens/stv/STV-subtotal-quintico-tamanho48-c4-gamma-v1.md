---
id: STV-subtotal-quintico-tamanho48-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_tamanho48_c4_gamma_v1.md`
> - **digest da origem:** `c189e55858fa4e9c…`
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_subtotal_quintico_tamanho48_c4_gamma.py

---
# Subtotal Quintico das Orbitas de Tamanho 48 em c4(Gamma)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental R2 local.

## Nivel de Rigor

R2 computacional local.

## Resumo

As 22 orbitas quinticas de tamanho 48 de `M4 = 24*2^14*c4(Gamma_e)` foram combinadas a partir das familias de S1-264 e S1-265. O subtotal com multiplicidade orbital e:

```txt
S5_48 = 96(3p^2 - 74p + 319 - 2u_p(p-9)).
```

A formula foi auditada por soma direta dos representantes em `p=13,17,29,37,41,53`.

## Decomposicao

As 12 orbitas de borda contribuem:

```txt
288(p-5)(p-13).
```

As 8 orbitas da familia `A` contribuem:

```txt
48 * 8 * (2u_p - 4p + 26).
```

As 2 orbitas da familia `B` contribuem:

```txt
48 * 2 * (-2(p-5)(u_p+2)).
```

Somando:

```txt
S5_48 = 288(p-5)(p-13)
       + 384(2u_p - 4p + 26)
       - 192(p-5)(u_p+2)
       = 96(3p^2 - 74p + 319 - 2u_p(p-9)).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_subtotal_quintico_tamanho48_c4_gamma.py`
- Resultado: `resultados/auditoria_subtotal_quintico_tamanho48_c4_gamma.txt`
- Tabela: `resultados/subtotal_quintico_tamanho48_c4_gamma.csv`
- Status: `PASSOU`

## Red Team

**Possivel contraexemplo:** primo maior pode quebrar alguma formula individual que entrou no subtotal.

**Risco de artefato:** moderado; a prova ainda e por ajuste e soma direta de representantes.

**Risco de benchmark injusto:** baixo; a validacao e exata.

**Metrica mede o avanco real?** Sim para o subtotal de tamanho 48; nao mede o grau 5 completo.

**Conclusao:** manter como R2; proximo passo e provar por fibras ou expandir para tamanho 24.

## Limitacoes

Este subtotal nao fecha `B5`, nao prova simbolicamente as familias individuais, nao usa `X_k` e nao valida `W_3`.

## Proximo Passo

Derivar formulas das 36 orbitas quinticas de tamanho 24, procurando primeiro se repetem as familias de borda e `u_p` antes de admitir termo `T5`.
