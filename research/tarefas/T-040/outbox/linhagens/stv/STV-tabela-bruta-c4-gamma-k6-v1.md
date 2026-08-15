---
id: STV-tabela-bruta-c4-gamma-k6-v1
tipo_documento: evidencia.dataset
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/tabela_bruta_c4_gamma_k6_v1.md`
> - **digest da origem:** `bc17bcfbfe72966c…`
> - **o original declara:** *"Status: Dataset tecnico nao interpretativo."* · *"Nivel de Rigor: R1/R2 computacional."*

---
# Tabela Bruta de `c_4(Gamma_e)` e `K_6` via `/60`

## Autor

Guilherme Farias Lima

## Status

Dataset tecnico nao interpretativo.

## Nivel de Rigor

R1/R2 computacional.

## Objetivo

Construir uma tabela reproduzivel de:

```txt
c_4(Gamma_e)
K_6(P_p)=p(p-1)c_4(Gamma_e)/60
```

para primos `p == 1 mod 4`, usando a normalizacao `/60` fechada em
`teorias/prova_incidencia_k6_fator_60_v1.md`.

Esta tabela nao define `W_3`, nao testa modularidade e nao executa regressao.

## Hipotese

Se a normalizacao combinatoria esta correta, entao `c_4(Gamma_e)` gera valores
inteiros de `K_6(P_p)` por:

```txt
K_6(P_p)=p(p-1)c_4(Gamma_e)/60.
```

## Predicao

Para cada primo `p == 1 mod 4` testado:

1. `|E(P_p)|=p(p-1)/4`;
2. `p(p-1)c_4(Gamma_e)` e divisivel por `60`;
3. nos casos com contagem direta viavel, `K_6` direto coincide com o valor
   normalizado;
4. em primos pequenos, `c_4(Gamma_e)` e uniforme entre arestas.

## Metodo

Para a aresta fixa `e={0,1}`:

```txt
Gamma_e = {v in F_p : chi(v)=1 e chi(v-1)=1}.
```

O script conta `4`-cliques em `Gamma_e` por backtracking com bitsets. Para
primos pequenos, tambem conta `K_6(P_p)` diretamente no grafo todo.

## Saidas

```txt
validacoes/tabela_bruta_c4_gamma_k6.py
resultados/tabela_bruta_c4_gamma_k6.txt
resultados/tabela_bruta_c4_gamma_k6.csv
```

## Resultado

Status da execucao:

```txt
PASSOU
```

O CSV e um artefato de entrada para derivacoes futuras. Ele nao deve ser usado
como evidencia positiva de `W_3`.

## Anomalias e Cuidados

O primeiro caso nao nulo na escala testada ocorre apos uma faixa inicial de
zeros. Isso deve ser tratado como dado bruto de clique number/escala finita, nao
como fenomeno modular.

Qualquer tentativa de extrair residuo, forma modular, `3F2` ou congruencia
deve criar nova hipotese com:

```txt
termo bruto;
normalizacao;
bordas removidas;
controle de tautologia;
contagem direta;
red team de sobreajuste.
```

## Red Team

**Hipotese avaliada:** a tabela pode ser usada como base segura para proxima
derivacao combinatoria.

**Possivel contraexemplo:** bug no contador de cliques ou fator `/60`
incorreto.

**Risco de artefato:** medio se a contagem direta for substituida por formula
sem checks.

**Metrica mede o avanco real?** Sim para dataset combinatorio; nao para `W_3`.

**Explicacao alternativa:** zeros iniciais podem refletir falta de `K_6`, nao
cancelamento modular.

**Conclusao:** usar como tabela bruta; nao promover residuo.

## Limites

1. Nao valida `W_3`.
2. Nao separa parte polinomial/herdada.
3. Nao compara com newforms.
4. Nao mapeia termos para `X_k`.

## Proximo Passo

Escolher um unico termo bruto da expansao de `c_4(Gamma_e)` e tentar derivar
manual ou computacionalmente sua forma de soma de caracteres antes de qualquer
mapa `X_k`.
