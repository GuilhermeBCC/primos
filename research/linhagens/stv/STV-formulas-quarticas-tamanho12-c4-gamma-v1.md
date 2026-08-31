---
id: STV-formulas-quarticas-tamanho12-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho12_c4_gamma_v1.md`
> - **digest da origem:** `2805acccef847155…`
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_formulas_quarticas_tamanho12_c4_gamma.py

---
# Formulas quarticas das orbitas de tamanho 12 em `M4`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental/formal local.

## Nivel de Rigor

R2 computacional local.

## Resumo

Esta nota fecha as 6 orbitas quarticas de tamanho `12` da classificacao S1-255.
Elas cobrem 72 termos adicionais do grau 4. Junto com os blocos de tamanho `48`
e `24`, a cobertura parcial chega a `960/1001` termos quarticos.

## Hipotese

Se as orbitas de tamanho `12` ainda sao termos de borda, entao seus
representantes devem repetir familias polinomiais simples observadas nas
camadas anteriores, possivelmente com uma nova familia quadratica.

## Predicao

```txt
C4_08 = 3(p-3)(p-5)
C4_10 = -6(p-5)
C4_11 = (p-5)(p-7)
C4_22 = -6(p-5)
C4_28 = -6(p-5)
C4_39 = 2(p-4)(p-5)
```

O subtotal das 6 orbitas, incluindo multiplicidade `12`, e:

```txt
S4_12 = 72(p-7)(p-5).
```

Somando com S1-258:

```txt
S4_48_24_12 = -24(p-49)(p-6)(p-5).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_formulas_quarticas_tamanho12_c4_gamma.py`
- Comando: `python validacoes/auditoria_formulas_quarticas_tamanho12_c4_gamma.py`
- Resultado: `resultados/auditoria_formulas_quarticas_tamanho12_c4_gamma.txt`
- Status: `PASSOU`.
- Cobertura: 6 orbitas, 72 membros; constancia orbital em `p=5,13,17`;
  formulas, subtotal `S4_12` e subtotal acumulado `S4_48_24_12` em
  `p=5,13,17,29,37,41,53`.

## Red Team

- Contraexemplo simples: falha de constancia orbital em `p=5,13,17`, formula de
  representante falhando em um dos sete primos, ou subtotal parcial divergindo.
- Risco de artefato: copiar formulas de camadas anteriores sem recompor por
  multiplicidade.
- Explicacao alternativa: `3(p-3)(p-5)` ainda e borda polinomial; nao e sinal de
  componente modular.
- Conclusao: usar apenas como fechamento parcial do grau 4.

## Limitacoes

Restam 7 orbitas quarticas pequenas, totalizando 41 termos. Esta nota nao
valida `X_k`, formas modulares ou `W_3`.

## Proximos Testes

1. Derivar as orbitas de tamanho `8`, `6`, `3` e `2`.
2. Consolidar o grau 4 completo.
3. So depois comparar o prefixo quartico com `R_ge4`.
