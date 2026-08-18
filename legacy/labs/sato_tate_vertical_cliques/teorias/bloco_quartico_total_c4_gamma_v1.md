# Bloco quartico total de `M4`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental/formal local.

## Nivel de Rigor

R2 computacional local.

## Resumo

Esta nota fecha as 7 orbitas quarticas pequenas restantes da classificacao
S1-255 e consolida o grau 4 completo de `M4 = 24*2^14*c_4(Gamma_e)`.

## Hipotese

Se as orbitas pequenas tambem forem termos de borda, entao os 1001 termos
quarticos devem somar um polinomio em `p`, sem necessidade de `X_k` ou `W_3`.

## Predicao

As orbitas pequenas devem contribuir:

```txt
S4_small = -3(p-5)(3p^2 - 33p + 112).
```

Somando com o subtotal S1-259:

```txt
B4 = -33(p-5)(p^2 - 43p + 224).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_bloco_quartico_total_c4_gamma.py`
- Comando: `python validacoes/auditoria_bloco_quartico_total_c4_gamma.py`
- Resultado: `resultados/auditoria_bloco_quartico_total_c4_gamma.txt`
- Status: `PASSOU`.
- Cobertura: 40 orbitas, `1001/1001` membros; constancia orbital das 7 orbitas
  pequenas em `p=5,13,17`; formulas de representantes e `B4` total em
  `p=5,13,17,29,37,41`.

## Red Team

- Contraexemplo simples: alguma orbita pequena falhar em `p=5,13,17`; algum
  representante falhar formula em 6 primos; cobertura diferente de `1001/1001`;
  ou `B4` divergindo da soma por multiplicidade.
- Risco de artefato: custo computacional alto por recomputar todas as orbitas;
  a auditoria usa representantes para o total, mas testa constancia completa
  das orbitas pequenas em `p=5,13,17`.
- Explicacao alternativa: fechar o grau 4 como polinomio nao prova que graus
  superiores sejam polinomiais.
- Conclusao: se passar, o primeiro conteudo nao polinomial de `M4` deve ser
  procurado em graus `>=5`, nao em `B4`.

## Limitacoes

Esta nota ainda nao compara o prefixo `P4=C0+L+B2+B3+B4` contra a tabela bruta
de `M4`. Nao valida `X_k`, formas modulares ou `W_3`.

## Proximos Testes

1. Comparar `P4` contra `M4` bruto.
2. Medir `R_ge5 = M4 - P4`.
3. Testar fatores simples do novo residuo antes de atacar grau 5.
