---
id: STV-bloco-sextico-total-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/bloco_sextico_total_c4_gamma_v1.md`
> - **digest da origem:** `e064762df584a159…`
> - **o original declara:** *"Status: Resultado experimental."* · *"Nivel de Rigor: R2 computacional local composicional."* · *"Status: `PASSOU`."*

---
# Bloco sextico total `B6`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental.

## Nivel de Rigor

R2 computacional local composicional.

## Resumo

Esta nota consolida o bloco sextico total da expansao de `M4`, apos os
diagnosticos orbitais de tamanhos `48`, `24`, `12` e `8/6/4/1`.

## Hipotese Central

O bloco sextico total e:

```txt
B6 = 6(3p^2u_p + 174p^2 - 99p u_p - 3594p + 792u_p + 14736).
```

Com isso, o novo prefixo e:

```txt
P6 = C0 + L + B2 + B3 + B4 + B5 + B6,
R_ge7 = M4 - P6.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_bloco_sextico_total_c4_gamma.py`
- Comando: `python validacoes/auditoria_bloco_sextico_total_c4_gamma.py`
- Resultado: `resultados/auditoria_bloco_sextico_total_c4_gamma.txt`
- CSV: `resultados/bloco_sextico_total_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: `B6` coincidiu com a formula em `p=13,17,29,37,41,53`. O novo
  residuo `R_ge7=M4-P6` ficou nao nulo nas 6 linhas auditadas, com gcd `96` e
  sinais mistos.

## Red Team

- Contraexemplo simples: erro de composicao entre acumulado `48+24+12` e as
  orbitas pequenas.
- Risco de artefato: consolidar `B6` como descoberta sobre `W_3`; isto nao e
  permitido.
- Explicacao alternativa: `B6` pode fechar em `p,u_p` e ainda assim o residuo
  `R_ge7` pode conter a estrutura aritmetica relevante.
- Conclusao provisoria: depois de auditar `B6`, testar fatores finos de
  `R_ge7`.

## Evidencia Formal

- Demonstracao: nao.
- Contraexemplos conhecidos: nenhum nos primos auditados.
- Escopo onde a afirmacao vale: composicao dos subtotais orbitais sexticos em
  `p=13,17,29,37,41,53`.

## Limitacoes

Nao prova formulas orbitais, nao valida `X_k`, nao valida `W_3` e nao fecha o
residuo de graus `>=7`.
