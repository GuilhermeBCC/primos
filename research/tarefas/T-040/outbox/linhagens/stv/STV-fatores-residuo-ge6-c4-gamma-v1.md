---
id: STV-fatores-residuo-ge6-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/fatores_residuo_ge6_c4_gamma_v1.md`
> - **digest da origem:** `b66747fc1116fd21…`
> - **o original declara:** *"Status: Diagnostico computacional."* · *"Nivel de Rigor: R1/R2 computacional local."* · *"Status: `PASSOU`."*

---
# Fatores finos do residuo `R_ge6`

## Autor

Guilherme Farias Lima

## Status

Diagnostico computacional.

## Nivel de Rigor

R1/R2 computacional local.

## Resumo

Esta nota testa se o residuo

```txt
R_ge6 = M4 - (C0 + L_total + B2 + B3 + B4 + B5)
```

tem fatores universais ou fatores por estrato depois da remocao do prefixo
quintico. O teste e propositalmente negativo: ele deve impedir que um fator
aparente, visto em poucas linhas, seja promovido a estrutura de `c_6` ou `W_3`.

## Hipotese

Se `R_ge6` contem apenas uma borda simples remanescente, entao algum fator
`p-a`, par `(p-a)(p-b)` ou normalizacao constante deve dividir todas as linhas
nao nulas, globalmente ou em um estrato robusto.

## Predicao

A auditoria deve separar:

- gcd global dos residuos nao nulos;
- gcd por sinal;
- gcd por `c4=0` e `c4!=0`;
- fatores `p-a`, pares e potencias de `2`/`3` que passam ou falham;
- fatores aparentes em estratos pequenos.

## Criterio de Sucesso

O diagnostico passa se salvar a tabela de fatores e identificar quais
divisibilidades sao globais, quais sao estratificadas e quais sao fracas por
baixo numero de linhas nao nulas.

## Criterio de Morte da Hipotese

Abandonar a hipotese de fator de borda simples se nenhum fator `p-a` ou par
`(p-a)(p-b)` sobreviver em todas as linhas nao nulas de um estrato com pelo
menos cinco amostras.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_fatores_residuo_ge6_c4_gamma.py`
- Comando: `python validacoes/auditoria_fatores_residuo_ge6_c4_gamma.py`
- Resultado: `resultados/auditoria_fatores_residuo_ge6_c4_gamma.txt`
- CSV: `resultados/fatores_residuo_ge6_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: gcd global, por sinal e por `c4=0/naozero` igual a `24`,
  exceto o subestrato pequeno `c4=0` e negativo, com gcd `72`. Nenhum fator
  de borda `p-a` ou par `(p-a)(p-b)` passou em todas as linhas nao nulas de
  estratos robustos. A divisibilidade global maxima detectada foi `24`; `48`
  falhou em `p=17`.

## Red Team

- Contraexemplo simples: fator que passa apenas porque o estrato tem uma ou duas
  linhas nao nulas.
- Risco de artefato: interpretar a divisibilidade por `24` como estrutura nova,
  quando ela pode vir da normalizacao da expansao.
- Explicacao alternativa: `R_ge6` mistura cancelamentos de inclusao-exclusao que
  aparecem mesmo quando `c4=0`.
- Conclusao provisoria: nao promover `X_k` nem `W_3`; usar o diagnostico apenas
  para decidir se a proxima tarefa deve classificar termos sexticos.

## Evidencia Formal

- Demonstracao: nao.
- Contraexemplos conhecidos: `p-4` falha em `p=17`; `p-5` falha em `p=61`
  globalmente e em `p=97` no estrato `c4!=0`; `48` falha em `p=17`.
- Escopo onde a afirmacao vale: tabela local de 38 primos em
  `resultados/prefixo_quintico_c4_gamma.csv`.

## Limitacoes

Este teste nao deriva os termos de grau `6`, nao prova formula fechada para
`R_ge6`, nao valida `X_k` e nao valida `W_3`.
