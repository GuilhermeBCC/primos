---
id: STV-subtotal-quintico-48-24-12-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_12_c4_gamma_v1.md`
> - **digest da origem:** `462c5508ecbe812b…`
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_subtotal_quintico_48_24_12_c4_gamma.py

---
# Subtotal Quintico Acumulado 48+24+12 em c4(Gamma)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental R2 local.

## Nivel de Rigor

R2 computacional local.

## Resumo

As orbitas quinticas de tamanho 48, 24 e 12 cobrem `1968/2002` termos de grau 5 em `M4 = 24*2^14*c4(Gamma_e)`. Combinando:

```txt
S5_48_24 = 96(7p^2 - 145p + 592 - 3p u_p + 29u_p)
S5_12    = 24(p^2 - 14p + 4u_p + 57)
```

obtemos:

```txt
S5_48_24_12 = 24(29p^2 - 12p u_p - 594p + 120u_p + 2425).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_subtotal_quintico_48_24_12_c4_gamma.py`
- Resultado: `resultados/auditoria_subtotal_quintico_48_24_12_c4_gamma.txt`
- Tabela: `resultados/subtotal_quintico_48_24_12_c4_gamma.csv`
- Status: `PASSOU`
- Observacao: a soma direta completa incluindo `p=53` excedeu 120s; a auditoria final usa soma direta dos representantes em `p=13,17,29,37,41` e composicao dos subtotais previamente auditados para `p=53`.

## Interpretacao

Com `1968/2002` termos cobertos, ainda nao ha evidencia positiva de `T5` na camada quintica de `M4`. A estrutura observada continua:

```txt
borda pura + u_p
```

## Red Team

**Possivel contraexemplo:** um primo maior pode quebrar uma das formulas individuais herdadas.

**Risco de artefato:** moderado; o subtotal depende de formulas R2 e ainda nao de prova por fibras. A linha `p=53` e composicional, nao uma nova soma direta dos 62 representantes.

**Metrica mede o avanco real?** Sim para cobertura `1968/2002`; nao mede o bloco quintico total.

**Conclusao:** manter como R2. As orbitas finais `8`, `6` e `4` devem ser tratadas antes de qualquer afirmacao sobre ausencia de `T5`.

## Limitacoes

Restam `34` termos quinticos em orbitas de tamanho `8`, `6` e `4`. Esta nota nao valida `X_k` nem `W_3`.

## Proximo Passo

Derivar as orbitas pequenas restantes e consolidar o bloco quintico total `B5`.
