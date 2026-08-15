---
id: STV-ponte-legendre-cliques-v1-beta
tipo_documento: formal.modelo_teorico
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/ponte_legendre_cliques_v1_beta.md`
> - **digest da origem:** `2f854b0198bfb6c8…`
> - **o original declara:** *"Status: Hipotese / resultado experimental parcial."* · *"Nivel de Rigor: R1."*

---
# Ponte Legendre-Cliques v1 beta

## Autor

Guilherme Farias Lima

## Status

Hipotese / resultado experimental parcial.

## Nivel de Rigor

R1.

## Resumo

Esta nota organiza a primeira ponte testavel entre contagens de cliques em `P_p` e momentos verticais de tracos de Frobenius da familia de Legendre

```txt
E_v: y^2 = x(x-1)(x-v),  v in F_p \ {0,1}.
```

A etapa validada aqui nao prova a teoria geral. Ela isola o primeiro bloco verificavel para `c_5`: a contagem de 5-cliques e reduzida a triangulos na vizinhanca comum de uma aresta, e esses triangulos sao expressos por uma formula envolvendo

```txt
T_5(p) = sum_{v != 0,1} chi(v) a_v^2 + p - 3.
```

## Problema

Validar uma ponte minima entre:

1. `K_5(P_p)`, numero de 5-cliques no grafo de Paley;
2. `c_3(Gamma)`, numero de triangulos na vizinhanca comum de uma aresta;
3. `T_5(p)`, momento vertical torcido dos tracos da familia de Legendre.

## Hipotese Central

Se a expansao por caracteres de cliques em Paley e reorganizada fixando uma aresta normalizada `{0,1}`, entao o termo nao puramente polinomial de `c_3(Gamma)` aparece como momento vertical torcido `T_5(p)`, porque o traco de Legendre

```txt
a_v = - sum_{x in F_p} chi(x(x-1)(x-v))
```

e uma soma quadratica de caracteres sobre a mesma geometria de tres pontos `0,1,v`.

## Definicoes

- `p`: primo com `p == 1 mod 4`.
- `chi`: simbolo de Legendre modulo `p`, com `chi(0)=0`.
- `P_p`: grafo de Paley com vertices `F_p`, onde `a~b` se `chi(a-b)=1`.
- `Gamma`: subgrafo induzido pela vizinhanca comum de `0` e `1`:

```txt
Gamma = {v in F_p \ {0,1}: chi(v)=1 e chi(v-1)=1}.
```

- `c_3(Gamma)`: numero de triangulos no subgrafo induzido por `Gamma`.
- `a_v`: traco de Frobenius da curva de Legendre `E_v`, pela convencao

```txt
a_v = p + 1 - #E_v(F_p)
    = - sum_x chi(x(x-1)(x-v)).
```

## Desenvolvimento

### Reducao combinatoria de `K_5`

O grafo de Paley e transitivo em arestas sob transformacoes afins `x -> ax+b` com `a` quadrado. Fixando a aresta `{0,1}`, cada 5-clique que contem essa aresta corresponde a um triangulo em `Gamma`.

Como `P_p` tem

```txt
E = p(p-1)/4
```

arestas, e cada 5-clique contem `binom(5,2)=10` arestas, a incidencia aresta-clique da:

```txt
10 K_5(P_p) = E * c_3(Gamma).
```

Logo:

```txt
K_5(P_p) = p(p-1)c_3(Gamma)/40.
```

### Momento vertical torcido

Defina:

```txt
T_5(p) = sum_{v != 0,1} chi(v) a_v^2 + p - 3.
```

A formula testada nesta etapa e:

```txt
3072 c_3(Gamma)
 = p^3 - 54p^2 + 866p - 3579
   + 12u(p-19) + 15T_5(p),
```

onde `p=a^2+b^2`, `a` impar, `b` par, e

```txt
u = a^2 - b^2.
```

## Predicoes

Para primos pequenos `p == 1 mod 4`:

1. `c_3(Gamma)` contado diretamente deve coincidir com a formula envolvendo `T_5(p)`.
2. `K_5(P_p)` obtido por incidencia de arestas deve coincidir com a contagem direta de 5-cliques quando a contagem direta for computacionalmente barata.
3. A normalizacao correta da incidencia deve usar divisor `40`, nao `20`.

## Criterio de Sucesso

A hipotese beta e apoiada se, para pelo menos 5 primos:

- `3072 c_3(Gamma)` bater exatamente com o lado direito envolvendo `T_5`;
- `K_5 = p(p-1)c_3(Gamma)/40` bater com contagem direta em primos pequenos onde ela for executada.

## Criterio de Fracasso

Abandonar ou rebaixar a formulacao se:

- algum primo pequeno produzir diferenca exata nao nula apos corrigir convencoes de `chi`, `a_v` e representacao `p=a^2+b^2`;
- a formula depender de uma escolha nao invariante da aresta;
- a contagem direta de `K_5` refutar a normalizacao por incidencia.

## Validacao Computacional

- Arquivo: `validacoes/validacao_momentos_legendre_c5.py`
- Resultado: `resultados/validacao_momentos_legendre_c5.txt`
- Status: `PASSOU`
- Limite da validacao: primos pequenos; nao valida `c_6`, `c_7`, `W_3(p)` nem modularidade.

## Red Team

- Possivel contraexemplo simples: erro de fator na incidencia `K_5` vs `c_3(Gamma)`.
- Risco de artefato: convencao de `a_v` com sinal trocado; convencao de `chi(0)`; escolha incorreta de `u`.
- Risco de benchmark injusto: contagem direta de `K_5` foi executada apenas em primos menores por custo; a igualdade por incidencia foi usada nos demais.
- Metrica mede o avanco real? Parcial. Ela valida a primeira ponte `c_5/T_5`, mas nao prova a decomposicao geral.
- Explicacao alternativa: a igualdade pode ser apenas uma identidade de character sums conhecida para Legendre, sem novidade conceitual. O fichamento bibliografico ainda precisa localizar precedentes diretos.
- Conclusao: manter beta; prosseguir para validacao ampliada e busca de precedencia.

## Fragilidades Detectadas no Contexto Interno

O README do lab registra duas formulas com normalizacao suspeita:

1. `c_3(P_p)` aparece com fator `(p-3)/48`, mas a literatura e a validacao anterior dao `(p-5)/48`.
2. `c_5(P_p)` aparece como `p(p-1)c_3(Gamma)/20`; a incidencia aresta-clique e a validacao direta indicam `p(p-1)c_3(Gamma)/40`.

O README nao foi alterado porque e protegido. Estes pontos devem ser corrigidos apenas com autorizacao.

## Relacao com Outras Frentes

- A normalizacao por fixar uma aresta reduz dimensao e deve ser reutilizada em `c_6` fixando estruturas menores.
- O termo `T_5` sugere que momentos torcidos sao a camada natural entre combinatoria de Paley e geometria de Legendre.
- O mesmo protocolo deve ser aplicado a anomalias modulares: primeiro incidencia e character sums, depois modularidade.

## Proximos Testes

1. Rodar `validacao_momentos_legendre_c5.py` em escala maior usando formula por incidencia, evitando contagem direta pesada.
2. Criar uma versao que derive `T_5` por expansao simbolica de caracteres, nao apenas por avaliacao numerica.
3. Buscar precedentes especificos para a formula de `c_3(Gamma)` e `T_5`.
4. Iniciar `c_6` apenas apos red team da normalizacao de `c_5`.

## Referencias

- Dawsey-McCarthy 2020, fichado em `referencias/FICHAMENTO_ESTADO_DA_ARTE.md`.
- Corpus local em `referencias/INDEX.md`.
