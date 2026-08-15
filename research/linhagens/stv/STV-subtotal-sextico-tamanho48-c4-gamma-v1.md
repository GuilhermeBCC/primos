---
id: STV-subtotal-sextico-tamanho48-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho48_c4_gamma_v1.md`
> - **digest da origem:** `1c397430cfeadbfa…`
> - **o original declara:** *"Status: Resultado experimental."* · *"Nivel de Rigor: R2 computacional local."* · *"Status: `PASSOU`."*

---
# Subtotal sextico das orbitas de tamanho 48

## Autor

Guilherme Farias Lima

## Status

Resultado experimental.

## Nivel de Rigor

R2 computacional local.

## Resumo

Esta nota consolida o subtotal das `40` orbitas sexticas de tamanho `48` de
`M4`, usando as familias baseline diagnosticadas em S1-276.

## Hipotese Central

As orbitas sexticas de tamanho `48` somam

```txt
S6_48 = 48(9p^2 - 4p u_p - 256p + 54u_p + 1157).
```

## Desenvolvimento

Pela classificacao S1-276, as orbitas de tamanho `48` se distribuem como:

- `9` orbitas `(p-5)(p-7)`;
- `14` orbitas `-6(p-5)`;
- `13` orbitas `2u_p-4p+26`;
- `2` orbitas `-2(p-5)(u_p+2)`;
- `2` orbitas `4u_p-2p+22`.

Multiplicando a soma dos representantes pela multiplicidade `48`, obtemos:

```txt
S6_48 = 48(9p^2 - 4p u_p - 256p + 54u_p + 1157).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_subtotal_sextico_tamanho48_c4_gamma.py`
- Comando: `python validacoes/auditoria_subtotal_sextico_tamanho48_c4_gamma.py`
- Resultado: `resultados/auditoria_subtotal_sextico_tamanho48_c4_gamma.txt`
- CSV: `resultados/subtotal_sextico_tamanho48_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: o subtotal com multiplicidade `48` coincidiu com
  `48(9p^2 - 4p u_p - 256p + 54u_p + 1157)` em
  `p=13,17,29,37,41,53`. O residuo parcial `R_ge7_parcial=R_ge6-S6_48`
  permaneceu nao trivial, com gcd `24` e sinais mistos.

## Red Team

- Contraexemplo simples: erro de multiplicidade orbital `48`.
- Risco de artefato: usar valores de representantes ja calculados sem prova
  simbolica.
- Explicacao alternativa: o subtotal pode estar correto, mas nao explicar as
  orbitas sexticas menores nem validar `W_3`.
- Conclusao provisoria: auditar contra os valores por representantes e medir o
  residuo parcial `R_ge6-S6_48`.

## Evidencia Formal

- Demonstracao: nao.
- Contraexemplos conhecidos: nenhum nos primos auditados.
- Escopo onde a afirmacao vale: valores de representantes da S1-276 e
  comparacao agregada nos primos `13,17,29,37,41,53`.

## Limitacoes

Nao fecha o grau `6` total, nao prova formulas orbitais, nao valida `X_k` e nao
valida `W_3`.
