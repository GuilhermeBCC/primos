---
id: STV-diagnostico-quinticas-tamanho48-c4-gamma-v1
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **`criado_em`/`atualizado_em` datam esta preparação, não a origem legada** — a datação original, se existir, está no corpo verbatim abaixo (ou no bloco `o original declara`, quando reconhecida).
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/diagnostico_quinticas_tamanho48_c4_gamma_v1.md`
> - **digest da origem:** `0faad9502956c8d3…`
> - **o original declara:** *"Status: Resultado experimental parcial."* · *"Nivel de Rigor: R1/R2 computacional local."* · *"Status: `PASSOU` como diagnostico parcial."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: diagnostico_quinticas_tamanho48_c4_gamma.py

---
# Diagnostico das Orbitas Quinticas de Tamanho 48 em c4(Gamma)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental parcial.

## Nivel de Rigor

R1/R2 computacional local.

## Resumo

A classificacao quintica de `M4 = 24*2^14*c4(Gamma_e)` produziu 22 orbitas de tamanho 48. A auditoria desta nota separa essas orbitas por valores de representantes em cinco primos e compara os vetores obtidos com as familias de borda ja auditadas nos graus 3 e 4.

O resultado parcial e: 12 das 22 orbitas fecham nas familias conhecidas `(p-5)(p-7)` e `-6(p-5)`. As 10 restantes formam duas familias novas pelos dados atuais, com vetores que nao encaixam nas formulas de borda testadas.

## Hipotese

Se as orbitas quinticas de tamanho 48 ainda forem dominadas por bordas simples, entao seus representantes devem repetir as familias polinomiais ja auditadas nos graus 3 e 4.

## Predicao

Ao avaliar os 22 representantes em `p = 13,17,29,37,41`, cada vetor deve encaixar em uma das familias conhecidas ou expor uma familia nova a ser isolada.

## Validacao Computacional

- Arquivo: `validacoes/diagnostico_quinticas_tamanho48_c4_gamma.py`
- Resultado: `resultados/auditoria_diagnostico_quinticas_tamanho48_c4_gamma.txt`
- Tabela: `resultados/diagnostico_quinticas_tamanho48_c4_gamma.csv`
- Status: `PASSOU` como diagnostico parcial.

## Familias Fechadas

Seis orbitas seguem:

```txt
(p-5)(p-7)
```

Outras seis orbitas seguem:

```txt
-6(p-5)
```

O subtotal dessas 12 orbitas, incluindo multiplicidade orbital 48, e:

```txt
S5_48_borda = 48*(6*(p-5)(p-7) - 36*(p-5))
             = 288*(p-5)*(p-13).
```

## Familias Remanescentes

As 10 orbitas restantes se separam em dois vetores de valores:

```txt
8 orbitas: (-16, -72, -48, -192, -120)
2 orbitas: (-112, 312, -1104, 2112, -792)
```

Esses vetores nao encaixam nas familias de borda testadas:

```txt
(p-5)(p-7)
-6(p-5)
2(p-4)(p-5)
3(p-3)(p-5)
-(p-3)(p-4)(p-5)
```

## Anomalia Detectada

**Contexto:** primeira auditoria das orbitas quinticas de tamanho maximo.

**O que era esperado:** repeticao majoritaria das familias polinomiais de borda que fecharam os blocos cubico e quartico.

**O que foi observado:** 10 das 22 orbitas de tamanho 48 nao encaixam nessas familias, e duas delas oscilam fortemente em sinal.

**Por que isso e estranho:** no grau 4, todas as orbitas de tamanho 48 fecharam em familias de borda. No grau 5, o tamanho maximo ja exibe classes que podem carregar um novo invariante.

**Possiveis explicacoes:**

1. Formula de borda incompleta para grau 5.
2. Dependencia de `u_p`, `T5` ou outro invariante aritmetico.
3. Artefato por avaliar apenas representantes, exigindo nova auditoria de constancia em mais primos.

**Teste para distinguir:** ajustar as 10 orbitas remanescentes contra `p`, `u_p`, `T5` e invariantes ja tabulados, mantendo auditoria direta dos representantes.

## Red Team

**Possivel contraexemplo:** cinco primos nao bastam para provar que as familias remanescentes nao sao polinomiais em `p`.

**Risco de artefato:** moderado; a classificacao orbital foi auditada apenas em `p=5,13`, e esta etapa avalia representantes.

**Risco de benchmark injusto:** baixo; a tarefa e exata, sem medicao de performance.

**Metrica mede o avanco real?** Parcial. Ela separa familias e impede uma consolidacao falsa, mas ainda nao fecha `B5`.

**Conclusao:** manter em `REVIEW` para as 10 orbitas remanescentes; nao promover formula total de grau 5.

## Limitacoes

Esta nota nao prova formulas para as familias novas, nao consolida o bloco quintico total, nao usa `X_k` e nao valida `W_3`.

## Proximo Passo

Ajustar as duas familias remanescentes contra `u_p`, `T5` e invariantes de grau 5 antes de consolidar o subtotal completo das orbitas de tamanho 48.
