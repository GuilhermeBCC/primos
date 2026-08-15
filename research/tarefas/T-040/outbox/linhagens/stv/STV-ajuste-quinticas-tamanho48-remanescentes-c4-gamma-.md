---
id: STV-ajuste-quinticas-tamanho48-remanescentes-c4-gamma-
tipo_documento: estudo.relatorio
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/ajuste_quinticas_tamanho48_remanescentes_c4_gamma_v1.md`
> - **digest da origem:** `4f06c92e92b38474…`
> - **o original declara:** *"Status: Resultado experimental R2 local."* · *"Nivel de Rigor: R2 computacional local."* · *"Status: `PASSOU`"*

---
# Ajuste das Orbitas Quinticas Remanescentes de Tamanho 48

## Autor

Guilherme Farias Lima

## Status

Resultado experimental R2 local.

## Nivel de Rigor

R2 computacional local.

## Resumo

As 10 orbitas quinticas de tamanho 48 que nao encaixaram nas familias de borda em S1-264 foram ajustadas contra `p`, `u_p` e `T5`. O ajuste encontrou duas familias simples envolvendo `u_p` e coeficiente observado zero para `T5`:

```txt
A(p) = 2u_p - 4p + 26
B(p) = -2(p-5)(u_p+2)
```

A familia `A` contem 8 orbitas; a familia `B` contem 2 orbitas. As formulas foram ajustadas em `p=13,17,29,37,41` e passaram no holdout `p=53`.

## Hipotese

Se as 10 orbitas remanescentes nao sao bordas puras, entao elas podem depender do invariante quartico `u_p` antes de qualquer termo tipo `T5`.

## Predicao

Ao calcular `u_p` e `T5` nos mesmos primos de S1-264 e em um primo adicional de holdout, os valores das orbitas remanescentes devem se decompor em poucas formulas simples.

## Validacao Computacional

- Arquivo: `validacoes/ajuste_quinticas_tamanho48_remanescentes_c4_gamma.py`
- Resultado: `resultados/auditoria_ajuste_quinticas_tamanho48_remanescentes_c4_gamma.txt`
- Tabela: `resultados/ajuste_quinticas_tamanho48_remanescentes_c4_gamma.csv`
- Status: `PASSOU`

## Formulas Experimentais

Para as 8 orbitas da familia `A`:

```txt
A(p) = 2u_p - 4p + 26.
```

Para as 2 orbitas da familia `B`:

```txt
B(p) = -2(p-5)(u_p+2).
```

## Red Team

**Possivel contraexemplo:** um primo maior pode quebrar o ajuste.

**Risco de artefato:** moderado; a formula foi descoberta por ajuste exato em poucos primos, embora tenha holdout.

**Risco de benchmark injusto:** baixo; a validacao e exata.

**Metrica mede o avanco real?** Parcial. Ela fecha as duas familias remanescentes de tamanho 48 como candidatas R2, mas ainda nao prova simbolicamente as identidades.

**Explicacao alternativa:** as formulas podem ser consequencias de somas de borda quarticas disfarçadas que ainda nao foram decompostas formalmente.

**Conclusao:** manter como R2 e consolidar subtotal de tamanho 48 apenas como formula experimental auditada; nao promover a R3 sem prova por fibras.

## Limitacoes

Esta nota nao fecha o bloco quintico total `B5`, nao deriva prova formal das formulas, nao usa `X_k` e nao valida `W_3`.

## Proximo Passo

Consolidar as 22 orbitas de tamanho 48 combinando as 12 orbitas de borda de S1-264 com as 10 orbitas em `u_p`, e auditar o subtotal contra soma direta dos representantes.
