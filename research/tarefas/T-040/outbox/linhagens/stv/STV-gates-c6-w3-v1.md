---
id: STV-gates-c6-w3-v1
tipo_documento: governanca.protocolo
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/gates_c6_w3_v1.md`
> - **digest da origem:** `e1c93a6f22da1987…`
> - **o original declara:** *"Status: Checklist operacional bloqueante."* · *"Nivel de Rigor: R1 metodologico."*

---
# Gates Operacionais para `c_6/W_3`

## Autor

Guilherme Farias Lima

## Status

Checklist operacional bloqueante.

## Nivel de Rigor

R1 metodologico.

## Objetivo

Impedir que `c_6/W_3` avance por regressao, LLL, orbitas ou narrativa modular
antes de passar por controles minimos.

## Decisao Atual

`c_6/W_3` continua bloqueado para claims positivos.

Permitido:

```txt
preparar indices;
auditar dados;
rodar detector de tautologia;
definir normalizacao;
contar casos pequenos diretamente;
registrar resultados R0/R1.
```

Proibido:

```txt
declarar W_3 confirmado;
usar formula modular/newform como evidencia positiva;
usar anomalia mod 7 como motivacao ativa;
promover regressao/LLL como formula;
editar README/compilado com claims de c_6.
```

## Gate 0: Estado da Frente

Antes de qualquer experimento:

1. `S_512 -> c_3(Gamma) -> K_5` deve estar normalizado localmente.
2. Precedencia deve estar consolidada como conservadora.
3. Anomalia mod 7 nao deve estar ativa como motivacao.

Estado atual:

```txt
normalizacao v2: PASSOU
precedencia conservadora: PASSOU
anomalia mod 7: abandonada como motivacao ativa
```

## Gate 1: Tautologia

Antes de regressao, LLL ou busca orbital:

```txt
node validacoes/detector_tautologia_polinomial.js
```

Obrigatorio:

1. auto-teste do detector deve passar;
2. qualquer candidato polinomial puro em `p` deve ser excluido;
3. candidatos devem ser testados em `p` nao-primo quando isso fizer sentido.

Estado atual:

```txt
resultados/detector_tautologia_w3.txt: PASSOU
u,T5,I1,I2,I3: aritmeticos reais
0 campos tautologicos no dataset W3 auditado
```

Limite: isso nao valida `W_3`; apenas descarta a classe de erro do `c_7`.

## Gate 2: Indices `X_k`

Qualquer termo hipergeometrico interno deve ser mapeado explicitamente para os
indices `X_k` antes de aplicar compressao por orbitas.

Obrigatorio registrar:

```txt
termo bruto;
mudanca de variaveis;
indice X_k correspondente;
simetrias usadas;
fator de normalizacao;
casos de borda removidos;
```

Sem esse mapa, orbitas `3F2` sao apenas infraestrutura, nao evidencia.

## Gate 3: Normalizacao Propria

Nao reutilizar normalizacao de `K_5`.

Para `K_6(P_p)`, a incidencia esperada deve ser provada novamente:

```txt
K_6(P_p) = |E(P_p)| * c_4(Gamma_e) / binom(6,2)
         = p(p-1)c_4(Gamma_e)/60
```

se `Gamma_e` for a vizinhanca comum de uma aresta e `c_4` contar 4-cliques nao
orientadas na estrutura ancorada.

Esse fator precisa de prova e auditoria propria antes de comparar com qualquer
residuo `W_3`.

## Gate 4: Contagem Bruta Independente

Antes de interpretar `W_3`:

1. contar diretamente `K_6(P_p)` ou `c_4(Gamma_e)` em primos pequenos;
2. imprimir entrada, saida esperada, saida obtida e `PASSOU/FALHOU`;
3. comparar com a normalizacao proposta;
4. manter a escala pequena se a contagem for cara, mas separar custo de
   conclusao.

## Gate 5: Baselines Aritmeticos

Antes de comparar com formas nao-CM ou newforms:

1. regredir contra base CM/herdada:

```txt
1, p, p^2, u, u^2, alpha(p)
```

onde `alpha(p)` e o coeficiente da forma CM `16.3.c.a`;

2. remover termos ja explicados por `p,u,T5` quando o alvo herdar informacao de
`c_5`;
3. usar treino/teste ou LOOCV com mais observacoes que features.

Regra operacional:

```txt
features >= observacoes  =>  sobreajuste presumido, R0.
```

## Gate 6: Criterio de Promocao

`c_6/W_3` so pode sair de R1 se houver pelo menos:

```txt
documento teorico beta;
validacao computacional;
resultado salvo;
contagem bruta independente;
detector de tautologia PASSOU;
normalizacao propria;
red team contra sobreajuste;
limite declarado.
```

R3 exige uma das formas de reprodutibilidade do protocolo:

```txt
2+ escalas,
3+ configuracoes,
metodo alternativo,
ou 5+ pontos de dados com teste fora da amostra real.
```

## Proximo Passo Desbloqueado

O proximo passo permitido e:

```txt
provar/auditar a incidencia K_6(P_p)=p(p-1)c_4(Gamma_e)/60
```

ou, se for mais barato:

```txt
contar diretamente c_4(Gamma_e) e K_6(P_p) para primos pequenos e verificar o fator /60.
```

Isso ainda nao testa `W_3`; apenas fixa a normalizacao combinatoria.

## Validacao

- Arquivo: `validacoes/auditoria_gates_c6_w3.py`
- Resultado: `resultados/auditoria_gates_c6_w3.txt`
- Status esperado: `PASSOU`
