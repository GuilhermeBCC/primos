---
id: STV-prefixo-quartico-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/prefixo_quartico_c4_gamma_v1.md`
> - **digest da origem:** `8496adb8ec2e4d46…`
> - **o original declara:** *"Status: Resultado experimental local."* · *"Nivel de Rigor: R2 computacional local."* · *"Status: `PASSOU`."*

---
# Prefixo quartico de `M4`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local.

## Nivel de Rigor

R2 computacional local.

## Resumo

Esta nota compara o prefixo polinomial de graus `0..4` da expansao de
`M4 = 24*2^14*c_4(Gamma_e)` contra a tabela bruta S1-238. O objetivo e isolar o
novo residuo:

```txt
R_ge5 = M4 - (C0 + L_total + B2 + B3 + B4).
```

## Hipotese

Se o grau 4 foi corretamente fechado em S1-260, entao o prefixo
`P4=C0+L_total+B2+B3+B4` deve remover toda a camada quartica de `M4`, deixando
apenas termos de grau `>=5`.

## Predicao

```txt
B4 = -33(p-5)(p^2 - 43p + 224).
```

A auditoria deve recompor `P4` componente a componente e salvar uma tabela CSV
com `R_ge5`.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_prefixo_quartico_c4_gamma.py`
- Comando: `python validacoes/auditoria_prefixo_quartico_c4_gamma.py`
- Resultado: `resultados/auditoria_prefixo_quartico_c4_gamma.txt`
- CSV: `resultados/prefixo_quartico_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: `R_ge5` tem gcd nao nulo `24`; nao e universalmente divisivel por
  `48`, por `p-5` nem por `(p-4)(p-5)`.

## Red Team

- Contraexemplo simples: `P4` divergindo de `C0+L+B2+B3+B4`, ou CSV sem todas
  as linhas da tabela bruta.
- Risco de artefato: interpretar fatores simples de `R_ge5` como estrutura
  antes de fechar grau 5.
- Explicacao alternativa: mesmo que `R_ge5` tenha fator aparente, pode ser
  mistura de graus `5+`.
- Conclusao: usar como diagnostico de proxima camada, nao como evidencia de
  `X_k` ou `W_3`.

## Limitacoes

Nao deriva grau 5, nao testa formas modulares e nao valida `W_3`.

## Proximos Testes

1. Testar fatores simples de `R_ge5`.
2. Classificar termos de grau 5 se o residuo continuar sem fator universal
   interpretavel.
