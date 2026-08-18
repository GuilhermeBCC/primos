# Diagnostico das orbitas sexticas de tamanho 48

## Autor

Guilherme Farias Lima

## Status

Diagnostico computacional.

## Nivel de Rigor

R1/R2 computacional local.

## Resumo

Esta nota diagnostica as `40` orbitas sexticas de tamanho `48` obtidas na
classificacao S1-275. O objetivo e separar rapidamente quais orbitas encaixam
em familias de borda ou `u_p` ja usadas nos graus anteriores, e quais exigem
novo ajuste experimental.

## Hipotese

Se o grau `6` ainda e dominado por familias de borda e pelo parametro quartico
`u_p`, entao parte das orbitas de tamanho `48` deve coincidir com formulas
baseline ja observadas nos graus `4` e `5`.

## Predicao

A auditoria deve calcular os valores dos representantes em
`p=13,17,29,37,41` e usar `p=53` como holdout para qualquer baseline que
encaixe no treino.

## Criterio de Sucesso

O diagnostico passa se:

- as `40` orbitas de tamanho `48` forem carregadas;
- os vetores de treino forem agrupados;
- qualquer formula baseline que encaixe no treino tambem passe em `p=53`;
- orbitas sem baseline forem marcadas como `SEM_AJUSTE_BASELINE`.

## Criterio de Fracasso

Falhar se a tabela nao tiver `40` orbitas de tamanho `48`, se alguma formula
baseline passar no treino e falhar no holdout, ou se o script tentar promover
`X_k`/`W_3`.

## Validacao Computacional

- Arquivo: `validacoes/diagnostico_sexticas_tamanho48_c4_gamma.py`
- Comando: `python validacoes/diagnostico_sexticas_tamanho48_c4_gamma.py`
- Resultado: `resultados/auditoria_diagnostico_sexticas_tamanho48_c4_gamma.txt`
- CSV: `resultados/diagnostico_sexticas_tamanho48_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: as `40` orbitas de tamanho `48` foram agrupadas em `5` vetores
  de treino e todas encaixaram em familias baseline com holdout `p=53`:
  `9` orbitas `(p-5)(p-7)`, `14` orbitas `-6(p-5)`, `13` orbitas
  `2u_p-4p+26`, `2` orbitas `-2(p-5)(u_p+2)` e `2` orbitas
  `4u_p-2p+22`. Nao houve orbitas `SEM_AJUSTE_BASELINE`.

## Red Team

- Contraexemplo simples: formula baseline que encaixa em treino mas falha em
  `p=53`.
- Risco de artefato: chamar uma familia sem baseline de novo invariante apenas
  por vetor de poucos primos.
- Explicacao alternativa: as orbitas podem exigir decomposicao por suborbitas ou
  outra contabilidade de borda antes de qualquer formula aritmetica.
- Conclusao: consolidar o subtotal das orbitas sexticas de tamanho `48`.

## Evidencia Formal

- Demonstracao: nao.
- Contraexemplos conhecidos: nenhum no holdout `p=53`.
- Escopo onde a afirmacao vale: 40 representantes de tamanho `48`, treino
  `p=13,17,29,37,41` e holdout `p=53`.

## Limitacoes

Nao deriva formulas sexticas, nao consolida subtotal, nao valida `X_k` e nao
valida `W_3`.
