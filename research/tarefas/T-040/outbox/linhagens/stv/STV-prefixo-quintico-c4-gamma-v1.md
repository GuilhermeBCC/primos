---
id: STV-prefixo-quintico-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/prefixo_quintico_c4_gamma_v1.md`
> - **digest da origem:** `19715f58e1ed8d31…`
> - **o original declara:** *"Status: Resultado experimental R2 local."* · *"Nivel de Rigor: R2 computacional local."* · *"Status: `PASSOU`"*

---
# Prefixo Quintico de M4 em c4(Gamma)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental R2 local.

## Nivel de Rigor

R2 computacional local.

## Resumo

Esta nota compara o prefixo

```txt
P5 = C0 + L_total + B2 + B3 + B4 + B5
```

contra a tabela bruta `M4 = 24*2^14*c4(Gamma_e)`.

O bloco novo usado e:

```txt
B5 = 12(p^2u_p + 58p^2 - 33p u_p - 1198p + 264u_p + 4912).
```

## Hipotese

Se `B5` esta correto como fechamento experimental do grau 5, entao `R_ge6=M4-P5` deve medir somente os graus `>=6`.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_prefixo_quintico_c4_gamma.py`
- Resultado: `resultados/auditoria_prefixo_quintico_c4_gamma.txt`
- Tabela: `resultados/prefixo_quintico_c4_gamma.csv`
- Status: `PASSOU`

## Red Team

**Possivel contraexemplo:** se `B5` estiver errado por ser composicional R2, `R_ge6` mistura erro de grau 5 com graus `>=6`.

**Risco de artefato:** moderado; `B5` ainda nao tem prova por fibras.

**Metrica mede o avanco real?** Sim para diagnosticar o residuo apos remover grau 5; nao valida `W_3`.

**Conclusao:** usar `R_ge6` apenas como alvo experimental R2 para fatores finos e classificacao de grau 6.

## Limitacoes

Nao deriva graus `>=6`, nao prova `B5`, nao valida `X_k` nem `W_3`.

## Proximo Passo

Testar fatores finos de `R_ge6` antes de classificar os termos sexticos.
