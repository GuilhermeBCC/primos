---
id: CCL-reanalise-elevacoes-dominios-zeta-v1
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/10_elevacoes_zeta/reanalise_elevacoes_dominios_zeta_v1.md`
> - **digest da origem:** `2a53ae9e2c3a5cfd…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: refazer_elevacoes_dominios_zeta.py

---
# Reanalise das Elevacoes por Dominios zeta V1

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao computacional: `codigos/refazer_elevacoes_dominios_zeta.py`
> Relatorio: `resultados/reanalise_elevacoes_dominios_zeta_MAX10000000_2026-05-08.md`

---

## 1. Por que a analise precisava ser refeita

A analise anterior de Quadratica e Cubica comparava mapas modulares no intervalo inteiro:

```text
q = r^2 mod M
c = r^3 mod M
```

Essa leitura continua util para entender a geometria dos residuos.
Mas ela nao responde corretamente a pergunta sobre Elevação, porque a Elevação e uma bolha:

```text
X -> X^k depois de crivar por todos os primos p <= X.
```

Portanto, para estudar `zeta(2)` e `zeta(3)` nos dominios, a pergunta correta passa a ser:

> Que camadas `Omega` sobrevivem dentro da bolha elevada, e como essas camadas se distribuem nos dominios primoriais?

---

## 2. Leitura corrigida

| Lente | Topo | Camada herdada | Fundo proprio |
|---|---|---|---|
| `zeta(2)` | `X^2` | nenhuma camada acima de `X` | `Omega=1` |
| `zeta(3)` | `X^3` | `Omega=1` | `Omega=2` |

Assim:

```text
quadratica_propria = sobreviventes de X^2 com Omega=1
cubica_total = cubica_herdada Omega=1 + cubica_propria Omega=2
```

---

## 3. Regra validada

Depois de crivar por `p <= X`, qualquer sobrevivente em `(X, X^k]` tem todos os fatores primos maiores que `X`.
Se esse sobrevivente tivesse `Omega(n) >= k`, o produto dos `k` menores fatores seria maior que `X^k`.
Isso contradiz `n <= X^k`.

Portanto:

```text
Na bolha X^k, depois do crivo por p <= X, so existem camadas Omega <= k-1.
```

---

## 4. Resultado principal

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/refazer_elevacoes_dominios_zeta.py 10000000
```

### Quadratica

Em todos os casos medidos, a Elevação Quadrática produziu:

```text
herdados = 0
proprios Omega=1 = todos os sobreviventes
proibidos Omega>=2 = 0
```

Exemplos:

| X | M | topo `X^2` | proprios `Omega=1` | proibidos |
|---:|---:|---:|---:|---:|
| 47 | 210 | 2209 | 314 | 0 |
| 100 | 210 | 10000 | 1204 | 0 |
| 200 | 210 | 40000 | 4157 | 0 |

### Cubica

Em todos os casos medidos, a Elevação Cúbica produziu:

```text
herdados Omega=1 + proprios Omega=2
proibidos Omega>=3 = 0
```

Exemplos:

| X | M | topo `X^3` | herdados `Omega=1` | proprios `Omega=2` | proibidos |
|---:|---:|---:|---:|---:|---:|
| 47 | 210 | 103823 | 9901 | 4523 | 0 |
| 100 | 210 | 1000000 | 78473 | 42286 | 0 |
| 200 | 210 | 8000000 | 539731 | 295740 | 0 |

---

## 5. Interpretação por domínio

Na Quadrática, o domínio `r^2 mod M` nao decide se algo e primo dentro da bolha.
Depois do crivo por `p <= X`, todos os sobreviventes de `(X, X^2]` ja pertencem a `Omega=1`.
O domínio quadrático mede a distribuição dos fundos primos, nao a pureza deles.

Na Cúbica, o domínio `r^3 mod M` precisa ser dividido em:

| Medida | Conteudo |
|---|---|
| `cubica_total` | todos os sobreviventes da bolha `X^3` |
| `cubica_herdada` | primos `Omega=1` vindos da lente `zeta(2)` |
| `cubica_propria` | semiprimos `Omega=2`, fundo proprio de `zeta(3)` |

Essa separação e obrigatoria para evitar que a camada prima herdada contamine a leitura dos semiprimos.

---

## 6. Conclusao

A reanalise confirma que a pergunta anterior precisava ser versionada:

> Mapas modulares `r^2/r^3` no intervalo inteiro e Elevação `X^2/X^3` sao objetos diferentes.

A formulação correta para a pesquisa de dominios passa a ser:

> A Quadrática define a pureza da camada prima no topo `X^2`; a Cúbica define uma bolha `X^3` composta por primos herdados e semiprimos proprios. Para estudar `zeta(3)`, a camada a medir e `cubica_propria = Omega=2`.

Próximo passo:

```text
comparar cubica_propria contra quadratico_spf, cubico_spf e produto,
medindo qual dominio melhor revela a estrutura dos semiprimos.
```
