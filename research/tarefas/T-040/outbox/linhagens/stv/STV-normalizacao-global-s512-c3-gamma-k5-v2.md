---
id: STV-normalizacao-global-s512-c3-gamma-k5-v2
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/normalizacao_global_s512_c3_gamma_k5_v2.md`
> - **digest da origem:** `bc537300653bf30c…`
> - **o original declara:** *"Status: Resultado de normalizacao e composicao local."* · *"Nivel de Rigor: R3 local para a cadeia:"*

---
# Normalizacao Global `S_512 -> c_3(Gamma) -> K_5(P_p)` v2

## Autor

Guilherme Farias Lima

## Status

Resultado de normalizacao e composicao local.

## Nivel de Rigor

R3 local para a cadeia:

```txt
S_512 -> c_3(Gamma) -> K_5(P_p)
```

Este status e local ao escopo `p == 1 mod 4` e depende dos artefatos
auditados abaixo. Ele nao resolve precedencia historica e nao autoriza
linguagem de originalidade.

## Resumo

Com:

```txt
S_512(p)=p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p),
```

a normalizacao correta e:

```txt
c_3(Gamma)=S_512/3072,
```

e a composicao com a incidencia de arestas fornece:

```txt
K_5(P_p)=p(p-1)S_512/122880.
```

## Escopo

Seja `P_p` o grafo de Paley para `p == 1 mod 4`, com adjacencia:

```txt
a ~ b <=> chi(a-b)=1.
```

Fixando a aresta `{0,1}`, defina:

```txt
Gamma = {v in F_p : chi(v)=1 e chi(v-1)=1}.
```

O valor `c_3(Gamma)` conta triangulos nao orientados em `Gamma`. Esses
triangulos sao exatamente as extensoes da aresta fixa `{0,1}` para um
`K_5(P_p)`.

## Lema 1: Soma Ordenada

Use o indicador de quadrado nao nulo:

```txt
R(t)=(chi(t)+chi(t)^2)/2.
```

O produto:

```txt
R(x)R(x-1)R(y)R(y-1)R(z)R(z-1)R(x-y)R(x-z)R(y-z)
```

seleciona triplos ordenados `(x,y,z)` que formam um triangulo em `Gamma`.
Cada triangulo nao orientado tem `3! = 6` ordenacoes. Portanto:

```txt
soma_ordenada = 6c_3(Gamma).
```

## Lema 2: Fator `512`

Cada um dos nove indicadores `R(f)` contribui um fator `1/2`. Assim, a
expansao total tem denominador:

```txt
2^9=512.
```

O objeto bruto `S_512` e a soma dos `512` monomios antes da divisao por
`512`. Logo:

```txt
S_512 = 512*soma_ordenada.
```

Combinando com o Lema 1:

```txt
S_512 = 512*6*c_3(Gamma) = 3072c_3(Gamma).
```

Assim:

```txt
c_3(Gamma)=S_512/3072.
```

## Lema 3: Incidencia `/40`

Conte incidencias:

```txt
I = {(e,C) : e e aresta de P_p, C e K_5(P_p), e subset C}.
```

Como `P_p` tem:

```txt
|E(P_p)| = p(p-1)/4
```

arestas e cada aresta esta contida em `c_3(Gamma)` copias de `K_5`, pela
transitividade afim sobre arestas de Paley:

```txt
|I| = p(p-1)c_3(Gamma)/4.
```

Por outro lado, cada `K_5` tem `binom(5,2)=10` arestas:

```txt
|I| = 10K_5(P_p).
```

Logo:

```txt
K_5(P_p)=p(p-1)c_3(Gamma)/40.
```

Substituindo `c_3(Gamma)=S_512/3072`:

```txt
K_5(P_p)=p(p-1)S_512/(40*3072)
        =p(p-1)S_512/122880.
```

## Formula Normalizada

```txt
c_3(Gamma)=
(p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p))/3072.
```

```txt
K_5(P_p)=
p(p-1)(p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p))/122880.
```

## Evidencia Computacional

### Fechamento bruto dos `512` masks

- Documento: `teorias/mapa_complemento_512_masks_final_v1.md`
- Validacao: `validacoes/auditoria_mapa_complemento_512_final.py`
- Resultado: `resultados/auditoria_mapa_complemento_512_final.txt`
- Status: `PASSOU`
- Rigor local declarado: R3 de contabilidade global

Auditoria:

```txt
total_masks=512
total_unique=512
unresolved_total=0
partition_ok=True
status_global: PASSOU
```

### Normalizacao `S_512 -> c_3(Gamma)`

- Documento anterior: `teorias/normalizacao_global_s512_c3_gamma_k5_v1.md`
- Red team: `red_team/normalizacao_s512_c3_gamma_red_team.md`
- Validacoes:
  - `validacoes/auditoria_normalizacao_global_s512_k5.py`
  - `validacoes/red_team_normalizacao_s512_c3_gamma.py`
- Resultados:
  - `resultados/auditoria_normalizacao_global_s512_k5.txt`
  - `resultados/red_team_normalizacao_s512_c3_gamma.txt`
- Status: `PASSOU`

As validacoes conferem:

```txt
ordered = 6c_3(Gamma)
S_512 = 512*ordered
S_512 = 3072c_3(Gamma)
```

e refutam os erros:

```txt
S_512/512 como c_3(Gamma)
soma ordenada como se fosse nao orientada
```

### Incidencia `c_3(Gamma) -> K_5(P_p)`

- Documento: `teorias/prova_incidencia_k5_fator_40_v1.md`
- Validacao: `validacoes/auditoria_incidencia_k5_fator_40.py`
- Resultado: `resultados/auditoria_incidencia_k5_fator_40.txt`
- Status: `PASSOU`
- Rigor local declarado: R3 combinatorio local

O fator `/20` foi refutado nos casos nao nulos; ele dobra `K_5(P_p)`.

## Validacao v2

- Arquivo: `validacoes/auditoria_normalizacao_global_s512_k5_v2.py`
- Resultado: `resultados/auditoria_normalizacao_global_s512_k5_v2.txt`
- Status esperado: `PASSOU`

A auditoria v2 verifica simultaneamente:

1. os tres arquivos de resultado-base contem `PASSOU`;
2. `ordered = 6c_3(Gamma)`;
3. `S_512 = 512*ordered`;
4. `S_512 = 3072c_3(Gamma)`;
5. `K_5(P_p)=p(p-1)S_512/122880`;
6. compatibilidade com contagem direta de `K_5` em primos pequenos;
7. refutacao de `/512`, `/20` e soma ordenada como `c_3`;
8. esta propria nota evita claim de originalidade.

## Red Team

**Possivel contraexemplo simples:** primos pequenos `p=41,53` ja tem
`c_3(Gamma)>0` e separam os fatores errados.

**Risco de artefato:** reduzido por tres validacoes independentes: fechamento
dos `512` masks, normalizacao por contagem direta de `Gamma`, e dupla contagem
de incidencias.

**Risco de benchmark injusto:** nao se trata de benchmark; a validacao mede
igualdades exatas.

**Metrica mede o avanco real?** Sim para normalizacao local. Nao mede
precedencia historica.

**Explicacao alternativa:** os fatores errados podem surgir de misturar soma
ordenada com triangulos nao orientados, ou de contar arestas orientadas onde a
prova usa arestas nao orientadas.

**Conclusao:** promover a normalizacao/composicao local para R3; manter
precedencia historica como aberta.

## Originalidade

Verificacao externa: parcial.

Conclusao permitida:

```txt
Nao foi encontrado precedente direto no corpus auditado do lab.
```

Conclusao proibida:

```txt
Formula original.
```

Nao encontrar precedente direto nao prova originalidade. As fontes de Dickson
1935 `T/D` seguem sem texto integral local, e a busca historica permanece
separada desta nota de normalizacao.

## Limitacoes

1. Escopo restrito a `p == 1 mod 4`.
2. A contagem direta de `K_5` foi executada apenas em primos pequenos viaveis.
3. A nota nao resolve precedencia historica.
4. A extensao para `c_6/W_3` nao segue automaticamente: precisa passar pelos
   gates de tautologia e por uma normalizacao propria.

## Proximos Testes

1. Buscar precedencia externa para `K_4(G_2(q))` e cliques em subgrafo de
   residuos quadraticos.
2. Converter a normalizacao em um lema reutilizavel para futuras cadeias
   `c_k -> K_{k+2}` somente apos verificar a orientacao de cada incidencia.
3. Manter `c_6/W_3` bloqueado ate haver normalizacao independente.
