---
id: STV-fatores-residuo-ge3-c4-gamma-v1
tipo_documento: investigacao.pre_registro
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/fatores_residuo_ge3_c4_gamma_v1.md`
> - **digest da origem:** `8ec62fe1a0c8ce58…`
> - **o original declara:** *"Status: Diagnostico local de divisibilidade."* · *"Nivel de Rigor: R1/R2 computacional local."*

---
# Fatores Simples do Residuo `R_ge3` de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Diagnostico local de divisibilidade.

## Nivel de Rigor

R1/R2 computacional local.

## Objetivo

Testar fatores simples do residuo:

```txt
R_ge3(p)=M4(p)-(C0+L_total+B2),
```

onde:

```txt
M4=24*2^14*c_4(Gamma_e),
P2=C0+L_total+B2=(p-4)(p-5)(p^2-65p+276).
```

Esta nota nao usa `W_3`, `3F2`, newforms, regressao, LLL ou orbitas `X_k`.

## Hipotese

Se o residuo de graus `>=3` ainda contem uma camada de borda comum, entao
`R_ge3` deve ser divisivel por algum fator simples em todas as linhas da tabela
S1-245, por exemplo:

```txt
p-a,  a in {1,2,3,4,5},
(p-a)(p-b),
pequenas potencias de 2 ou 3.
```

## Predicao

A auditoria deve separar fatores que passam em todas as 38 linhas daqueles que
falham. Fatores que falham nao devem ser usados como normalizacao futura.

## Criterio de Sucesso

O teste e informativo se:

1. lista todos os fatores testados;
2. informa quantas linhas passam;
3. salva contraexemplos minimos para fatores que falham;
4. identifica o maior fator universal encontrado, se houver.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_fatores_residuo_ge3_c4_gamma.py`
- Resultado: `resultados/auditoria_fatores_residuo_ge3_c4_gamma.txt`
- CSV: `resultados/fatores_residuo_ge3_c4_gamma.csv`
- Status esperado: `PASSOU` se a auditoria executar e classificar os fatores.

## Red Team

**Possivel contraexemplo:** zeros iniciais podem fazer fatores parecerem
universais se o teste nao tratar `R_ge3=0` com cuidado.

**Risco de artefato:** medio; por isso a auditoria reporta tambem fatores em
linhas nao nulas de `R_ge3`.

**Metrica mede o avanco real?** Parcial. Divisibilidade nao prova estrutura
modular, mas evita normalizacoes falsas.

**Explicacao alternativa:** ausencia de fator simples pode significar apenas
mistura de graus `>=3`, nao ausencia de estrutura.

**Conclusao:** usar os fatores sobreviventes como guia para escolher entre
classificar grau 3 diretamente ou primeiro separar novo bloco polinomial.

## Limitacoes

1. Nao deriva grau 3.
2. Nao identifica formulas de `R_ge3`.
3. Nao valida `W_3`.
4. Nao prova originalidade ou modularidade.

## Proximo Passo

Se nao houver fator universal forte, iniciar classificacao cubica por
incidencia. Se houver fator universal, normalizar `R_ge3` por esse fator e
repetir o diagnostico.
