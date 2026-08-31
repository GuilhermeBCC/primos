---
id: STV-formulas-cubicas-tamanho12-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho12_c4_gamma_v1.md`
> - **digest da origem:** `3b38608ab00cb4b6…`
> - **o original declara:** *"Status: Proposicao local para as sete classes cubicas de tamanho 12."* · *"Nivel de Rigor: R2 computacional/formal local."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_formulas_cubicas_tamanho12_c4_gamma.py

---
# Formulas Cubicas para Orbitas de Tamanho 12 de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Proposicao local para as sete classes cubicas de tamanho 12.

## Nivel de Rigor

R2 computacional/formal local.

## Objetivo

Derivar as orbitas cubicas de tamanho 12 restantes apos os blocos de tamanho
48 e 24. Esta nota nao usa `X_k`, `W_3`, regressao, `3F2` ou formas modulares.

## Classes Tratadas

Da classificacao S1-247:

```txt
C3_02: A10*A11*E12
C3_03: A10*A11*E23
C3_06: A10*A20*E12
C3_08: A10*A20*E34
C3_09: A10*A21*E12
C3_11: A10*A21*E34
C3_18: E12*E13*E24
```

## Hipotese

As sete orbitas de tamanho 12 ainda sao expressas por polinomios de borda:

```txt
C3_02 = C3_06 = 2(p-4)(p-5),
C3_03 = C3_08 = C3_11 = C3_18 = -6(p-5),
C3_09 = -(p-3)(p-4)(p-5).
```

Como cada orbita tem tamanho 12, a contribuicao agregada e:

```txt
S3_12 = 12(C3_02+C3_03+C3_06+C3_08+C3_09+C3_11+C3_18)
      = -12(p-5)(p^2-11p+52).
```

## Derivacao por Fibras

Escreva `U=F_p\{0,1}`. As identidades usadas sao as mesmas dos blocos
anteriores: remover `0`, `1` e diagonais de somas completas de Legendre.

Casos com duas variaveis livres:

```txt
C3_02: base = 2
C3_06: base = 2
C3_09: base = -(p-3)
```

Logo:

```txt
C3_02=C3_06=2(p-4)(p-5),
C3_09=-(p-3)(p-4)(p-5).
```

Casos com uma soma interna de arestas ou uma soma local quadrado-menos-diagonal:

```txt
C3_03=C3_08=C3_11=C3_18=-6(p-5).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_formulas_cubicas_tamanho12_c4_gamma.py`
- Resultado: `resultados/auditoria_formulas_cubicas_tamanho12_c4_gamma.txt`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** `C3_09` tem grau 3, diferente das outras seis
classes de tamanho 12. Agrupar apenas por tamanho ou por valores em poucos
primos esconderia essa classe.

**Risco de artefato:** medio. A auditoria confere cada representante por soma
direta em `D4` e por reducao de fibra.

**Metrica mede o avanco real?** Sim para fechar as sete orbitas de tamanho 12.
Nao mede modularidade e nao valida `W_3`.

**Explicacao alternativa:** a camada cubica ainda parece dominada por bordas;
o termo cubico de `C3_09` e polinomial e nao indica por si conteudo modular.

**Conclusao:** manter como proposicao local R2 e consolidar com os blocos
anteriores antes de atacar as orbitas finais.

## Limitacoes

1. As orbitas de tamanho 8 e 4 continuam abertas.
2. O grau 3 total ainda nao esta fechado.
3. Nao ha evidencia positiva para `X_k` ou `W_3`.

## Proximo Passo

Consolidar o subtotal cubico de 348 termos ou derivar as orbitas finais de
tamanho 8 e 4.
