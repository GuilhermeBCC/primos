---
id: CCL-reanalise-elevacoes-dominios-zeta-max10000000-2026
tipo_documento: estudo.registro_execucao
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/reanalise_elevacoes_dominios_zeta_MAX10000000_2026-05-08.md`
> - **digest da origem:** `359580db2ec12ada…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: refazer_elevacoes_dominios_zeta.py

---
# Reanalise das Elevacoes por Camadas zeta

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao: `../codigos/refazer_elevacoes_dominios_zeta.py`

---

## Por que refazer

A analise anterior comparava `r^2 mod M` e `r^3 mod M` no intervalo inteiro.
Essa leitura e util para mapas modulares, mas nao separa a Elevacao como bolha `X^k`.

A leitura corrigida e:

- `zeta(2)`: topo `X^2`, fundo proprio `Omega=1`.
- `zeta(3)`: topo `X^3`, heranca `Omega=1`, fundo proprio `Omega=2`.

- Topo maximo analisado: `10000000`

## Resumo por dominio

| X | M | elevacao | topo | dominio | classes possiveis | classes atingidas | herdados | proprios | proibidos | share propria | spread share por classe | razao contagem propria |
|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 20 | 30 | 2 | 400 | quadratico | 2 | 2 | 0 | 70 | 0 | 1.000000 | 0.000000 | 1.188 |
| 20 | 210 | 2 | 400 | quadratico | 6 | 6 | 0 | 70 | 0 | 1.000000 | 0.000000 | 1.400 |
| 20 | 2310 | 2 | 400 | quadratico | 30 | 28 | 0 | 70 | 0 | 1.000000 | 0.000000 | 4.000 |
| 20 | 30 | 3 | 8000 | cubico | 8 | 8 | 999 | 367 | 0 | 0.268668 | 0.048538 | 1.186 |
| 20 | 210 | 3 | 8000 | cubico | 16 | 16 | 999 | 367 | 0 | 0.268668 | 0.164706 | 1.824 |
| 20 | 2310 | 3 | 8000 | cubico | 160 | 160 | 999 | 367 | 0 | 0.268668 | 0.625000 | 5.000 |
| 47 | 30 | 2 | 2209 | quadratico | 2 | 2 | 0 | 314 | 0 | 1.000000 | 0.000000 | 1.039 |
| 47 | 210 | 2 | 2209 | quadratico | 6 | 6 | 0 | 314 | 0 | 1.000000 | 0.000000 | 1.170 |
| 47 | 2310 | 2 | 2209 | quadratico | 30 | 30 | 0 | 314 | 0 | 1.000000 | 0.000000 | 1.857 |
| 47 | 30 | 3 | 103823 | cubico | 8 | 8 | 9901 | 4523 | 0 | 0.313575 | 0.008669 | 1.027 |
| 47 | 210 | 3 | 103823 | cubico | 16 | 16 | 9901 | 4523 | 0 | 0.313575 | 0.027319 | 1.091 |
| 47 | 2310 | 3 | 103823 | cubico | 160 | 160 | 9901 | 4523 | 0 | 0.313575 | 0.174901 | 1.850 |
| 100 | 30 | 2 | 10000 | quadratico | 2 | 2 | 0 | 1204 | 0 | 1.000000 | 0.000000 | 1.010 |
| 100 | 210 | 2 | 10000 | quadratico | 6 | 6 | 0 | 1204 | 0 | 1.000000 | 0.000000 | 1.036 |
| 100 | 2310 | 2 | 10000 | quadratico | 30 | 30 | 0 | 1204 | 0 | 1.000000 | 0.000000 | 1.216 |
| 100 | 30 | 3 | 1000000 | cubico | 8 | 8 | 78473 | 42286 | 0 | 0.350169 | 0.003291 | 1.009 |
| 100 | 210 | 3 | 1000000 | cubico | 16 | 16 | 78473 | 42286 | 0 | 0.350169 | 0.007357 | 1.022 |
| 100 | 2310 | 3 | 1000000 | cubico | 160 | 160 | 78473 | 42286 | 0 | 0.350169 | 0.057110 | 1.181 |
| 200 | 30 | 2 | 40000 | quadratico | 2 | 2 | 0 | 4157 | 0 | 1.000000 | 0.000000 | 1.009 |
| 200 | 210 | 2 | 40000 | quadratico | 6 | 6 | 0 | 4157 | 0 | 1.000000 | 0.000000 | 1.019 |
| 200 | 2310 | 2 | 40000 | quadratico | 30 | 30 | 0 | 4157 | 0 | 1.000000 | 0.000000 | 1.106 |
| 200 | 30 | 3 | 8000000 | cubico | 8 | 8 | 539731 | 295740 | 0 | 0.353980 | 0.001200 | 1.004 |
| 200 | 210 | 3 | 8000000 | cubico | 16 | 16 | 539731 | 295740 | 0 | 0.353980 | 0.003480 | 1.010 |
| 200 | 2310 | 3 | 8000000 | cubico | 160 | 160 | 539731 | 295740 | 0 | 0.353980 | 0.017904 | 1.053 |

## Leitura de zeta(2)

Na Elevação Quadrática, depois de crivar por `p <= X`, os sobreviventes em `(X, X^2]` ficaram todos na camada `Omega=1` nos casos medidos.
Isso significa que a Quadrática como Elevação e um mecanismo de pureza da camada prima; o domínio `r^2 mod M` mede como esses fundos se distribuem, nao se eles sao primos.

## Leitura de zeta(3)

Na Elevação Cúbica, a bolha total se divide em:

```text
cubica_total = cubica_herdada Omega=1 + cubica_propria Omega=2
```

Em todos os casos medidos, a camada `Omega>=3` foi zero.
Assim, a Cúbica total ainda contem primos herdados, mas a Cúbica propria de `zeta(3)` e a camada de semiprimos.

## Conclusao

- A analise antiga nao deve ser apagada; ela responde a pergunta modular sobre `r^2` e `r^3` no intervalo inteiro.
- Para Elevacao, a analise precisa usar bolhas `X^2` e `X^3` apos crivar por `p <= X`.
- A Quadrática deve ser lida como pureza de `Omega=1` no topo `X^2`.
- A Cúbica deve ser lida como decomposicao `Omega=1` herdado + `Omega=2` proprio no topo `X^3`.
- A proxima etapa e comparar `cubica_propria` contra `quadratico_spf` e `cubico_spf` para descobrir qual dominio revela melhor os semiprimos dentro de `zeta(3)`.
