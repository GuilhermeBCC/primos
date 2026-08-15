---
id: STV-normalizacao-global-s512-c3-gamma-k5-v1
tipo_documento: evidencia.dossie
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/normalizacao_global_s512_c3_gamma_k5_v1.md`
> - **digest da origem:** `3b3b05021709e066…`
> - **o original declara:** *"Status: Resultado de normalizacao local validado."* · *"Nivel de Rigor: R2 local para normalizacao."*

---
# Normalizacao Global `S_512 -> c_3(Gamma) -> K_5(P_p)`

## Autor

Guilherme Farias Lima

## Status

Resultado de normalizacao local validado.

## Nivel de Rigor

R2 local para normalizacao.

Herda a cadeia R3 local do fechamento dos `512` masks. Esta nota nao resolve
precedencia historica.

## Resumo

A normalizacao correta da soma bruta dos `512` masks e:

```txt
c_3(Gamma)=S_512/3072.
```

Consequentemente:

```txt
K_5(P_p)=p(p-1)S_512/122880.
```

Com:

```txt
S_512(p)=p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p).
```

## Definicoes

Seja `P_p` o grafo de Paley para `p == 1 mod 4`.

Fixando a aresta ordenada/ancorada `{0,1}`, defina `Gamma` como o subgrafo
induzido pela vizinhanca comum:

```txt
Gamma = {v in F_p : chi(v)=1 e chi(v-1)=1}.
```

O valor `c_3(Gamma)` conta triangulos nao orientados em `Gamma`.

## Indicador Quadratico

Para quadrado nao nulo:

```txt
R(t)=(chi(t)+chi(t)^2)/2.
```

O produto dos nove indicadores:

```txt
R(x)R(x-1)R(y)R(y-1)R(z)R(z-1)R(x-y)R(x-z)R(y-z)
```

seleciona triplos ordenados `(x,y,z)` que formam um triangulo em `Gamma`.

Como cada triangulo nao orientado tem `6` ordenacoes:

```txt
soma_ordenada_indicadores = 6c_3(Gamma).
```

## Fator `512`

Cada indicador `R(f)` contribui um fator `1/2`. Como ha nove fatores:

```txt
2^9=512.
```

Logo a soma bruta dos `512` monomios satisfaz:

```txt
S_512 = 512 * soma_ordenada_indicadores.
```

Combinando com o fator de ordenacao:

```txt
S_512 = 512 * 6 * c_3(Gamma) = 3072c_3(Gamma).
```

Portanto:

```txt
c_3(Gamma)=S_512/3072.
```

## Incidencia para `K_5(P_p)`

Cada `K_5` nao orientado em `P_p` tem:

```txt
binom(5,2)=10
```

arestas. Cada aresta nao orientada pode ser enviada a `{0,1}` por uma
transformacao afim que preserva a estrutura de Paley; no protocolo do lab, a
contagem de incidencias usa o fator:

```txt
K_5(P_p)=p(p-1)c_3(Gamma)/40.
```

Substituindo `c_3(Gamma)=S_512/3072`:

```txt
K_5(P_p)=p(p-1)S_512/(40*3072)
        =p(p-1)S_512/122880.
```

## Formula Fechada

Substituindo a formula de `S_512`:

```txt
c_3(Gamma)=
(p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p))/3072.
```

e:

```txt
K_5(P_p)=
p(p-1)(p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p))/122880.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_normalizacao_global_s512_k5.py`
- Resultado: `resultados/auditoria_normalizacao_global_s512_k5.txt`
- Status: `PASSOU`
- Escala: 15 primos `p == 1 mod 4` ate `149`

A auditoria verifica:

- `ordered = 6c_3(Gamma)`;
- `S_512 = 512 ordered`;
- `S_512 = 3072c_3(Gamma)`;
- divisibilidade por `3072` e por `122880` na formula de `K_5`;
- compatibilidade com `K_5` direto nos primos `29,37,41,53`;
- refutacao dos fatores errados `S_512/512` como `c_3`, incidencia `/20` e uso
  da soma ordenada como se fosse nao orientada.

Resumo da auditoria:

```txt
status_global: PASSOU
alternativa_S512_div_512_como_c3_refutada: 11
alternativa_K5_fator20_refutada: 11
alternativa_soma_ordenada_como_c3_refutada: 11
```

## Red Team

- **Erro de fator 6:** `S_512/512` e a soma ordenada, nao `c_3(Gamma)`.
- **Erro de incidencia:** o fator `/20` dobra `K_5` nos casos nao nulos.
- **Erro de usar soma ordenada como nao orientada:** superconta por fator `6`.
- **Escopo:** `p == 1 mod 4`.
- **Dependencia:** se a formula `S_512` for rebaixada, esta normalizacao deve ser
  rebaixada junto.

## Limitacoes

1. Normalizacao local nao prova precedencia historica.
2. A contagem direta de `K_5` foi executada apenas nos primos pequenos viaveis.
3. A extensao para `c_6/W_3` continua bloqueada pelos gates de tautologia e
   mapeamento exato de indices.

## Proximo Passo

Criar uma nota curta de status global da frente, separando:

```txt
fechado localmente,
validado por normalizacao,
pendente de precedencia,
bloqueado para c_6/W_3.
```
