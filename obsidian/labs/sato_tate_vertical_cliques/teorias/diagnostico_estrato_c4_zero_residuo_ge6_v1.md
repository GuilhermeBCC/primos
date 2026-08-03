# Diagnostico do estrato `c4=0` no residuo `R_ge6`

## Autor

Guilherme Farias Lima

## Status

Diagnostico computacional.

## Nivel de Rigor

R1.

## Resumo

A auditoria S1-272 mostrou que `R_ge6` ja e nao zero em `p=13`, enquanto o
primeiro `c4(Gamma)` nao zero da tabela bruta ocorre em `p=97`. Esta nota testa
se o estrato `c4=0` fornece uma correcao simples em `p,u_p` que deveria ser
subtraida antes da classificacao dos termos sexticos.

## Hipotese

Se o estrato `c4=0` representa uma compensacao de borda simples, entao
`R_ge6/24` nesse estrato deve ser descrito por uma funcao baixa em `p,u_p`,
por exemplo constante, linear ou quadratica nas variaveis `p,u_p`.

## Predicao

Modelos em `1,p,u_p,p^2,pu_p,u_p^2` devem passar em validação leave-one-out no
estrato `c4=0` se forem explicacoes robustas. Se falharem, nao se deve subtrair
uma correcao ajustada a poucos pontos.

## Criterio de Morte da Hipotese

Abandonar a correcao simples por `c4=0` se nenhum modelo ate grau `2` em
`p,u_p` passar leave-one-out em todas as linhas nao nulas do estrato.

## Validacao Computacional

- Arquivo: `validacoes/diagnostico_estrato_c4_zero_residuo_ge6.py`
- Comando: `python validacoes/diagnostico_estrato_c4_zero_residuo_ge6.py`
- Resultado: `resultados/auditoria_diagnostico_estrato_c4_zero_residuo_ge6.txt`
- CSV: `resultados/diagnostico_estrato_c4_zero_residuo_ge6.csv`
- Status: `PASSOU`.
- Resultado: nao ha correcao simples robusta em
  `1,p,u_p,p^2,pu_p,u_p^2` para o estrato `c4=0`. Os modelos constante,
  linear e quadratico falharam em consistencia exata e em leave-one-out
  (`0/10`). A decisao operacional e nao subtrair ajuste aprendido no estrato
  nulo; seguir para classificacao dos termos sexticos.

## Red Team

- Contraexemplo simples: interpolar 10 pontos do estrato `c4=0` com modelo de
  grau alto e chamar isso de correcao estrutural.
- Risco de artefato: usar o estrato nulo como treino e avaliar no mesmo conjunto.
- Explicacao alternativa: o residuo `R_ge6` pode exigir classificacao orbital
  dos termos sexticos, nao uma correcao agregada de baixa ordem.
- Conclusao: o holdout falhou; seguir para classificacao sextica.

## Evidencia Formal

- Demonstracao: nao.
- Contraexemplos conhecidos: todas as 10 linhas nao nulas do estrato `c4=0`
  falham como holdout nos modelos constante, linear e quadratico testados.
- Escopo onde a afirmacao vale: tabela local
  `resultados/prefixo_quintico_c4_gamma.csv`.

## Limitacoes

O teste nao prova nada sobre os termos sexticos individuais, nao valida `X_k` e
nao valida `W_3`.
