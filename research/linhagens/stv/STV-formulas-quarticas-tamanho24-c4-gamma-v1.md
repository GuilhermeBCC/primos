---
id: STV-formulas-quarticas-tamanho24-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho24_c4_gamma_v1.md`
> - **digest da origem:** `5789eb6a1b950e29…`
> - **o original declara:** *"Status: Resultado experimental/formal local."* · *"Nivel de Rigor: R2 computacional local."* · *"Status: `PASSOU`."*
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_formulas_quarticas_tamanho24_c4_gamma.py

---
# Formulas quarticas das orbitas de tamanho 24 em `M4`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental/formal local.

## Nivel de Rigor

R2 computacional local.

## Resumo

Esta nota fecha as 17 orbitas quarticas de tamanho `24` da classificacao S1-255.
Elas cobrem 408 dos 1001 termos de grau 4 em `M4 = 24*2^14*c_4(Gamma_e)`.

## Hipotese

Se as orbitas de tamanho `24` ainda sao majoritariamente termos de borda, entao
seus representantes devem repetir formulas polinomiais simples. A excecao
esperada e uma familia cubica de borda, ainda sem `X_k` ou `W_3`.

## Predicao

As 17 orbitas se separam em quatro familias:

```txt
7 orbitas: (p-5)(p-7)
6 orbitas: 2(p-4)(p-5)
3 orbitas: -6(p-5)
1 orbita : -(p-3)(p-4)(p-5)
```

O subtotal das 17 orbitas, incluindo multiplicidade `24`, e:

```txt
S4_24 = -24(p-5)(p^2 - 26p + 127).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_formulas_quarticas_tamanho24_c4_gamma.py`
- Comando: `python validacoes/auditoria_formulas_quarticas_tamanho24_c4_gamma.py`
- Resultado: `resultados/auditoria_formulas_quarticas_tamanho24_c4_gamma.txt`
- Status: `PASSOU`.
- Cobertura: 17 orbitas, 408 membros; constancia orbital em `p=5,13,17`;
  formulas dos representantes e subtotal em `p=5,13,17,29,37,41,53`.

## Red Team

- Contraexemplo simples: qualquer representante que falhe a formula em
  `p=5,13,17,29,37,41,53`.
- Risco de artefato: as formulas foram inferidas por valores de representantes;
  a auditoria tambem testa constancia orbital em `p=5,13,17`.
- Explicacao alternativa: a orbita cubica isolada pode ser apenas borda com mais
  diagonais, nao evidencia modular.
- Conclusao: manter como fechamento parcial de grau 4; nao usar para `W_3`.

## Limitacoes

Esta nota fecha apenas as orbitas de tamanho `24`. Somadas as orbitas de tamanho
`48`, ficam fechados `888` dos `1001` termos quarticos. Ainda restam 13 orbitas
de tamanhos menores.

## Proximos Testes

1. Consolidar o subtotal `S4_48 + S4_24`.
2. Derivar as orbitas de tamanho `12`.
3. Auditar separadamente as orbitas pequenas `8`, `6`, `3` e `2`.
