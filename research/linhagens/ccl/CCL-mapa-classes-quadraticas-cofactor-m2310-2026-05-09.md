---
id: CCL-mapa-classes-quadraticas-cofactor-m2310-2026-05-09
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/mapa_classes_quadraticas_cofactor_m2310_2026-05-09.md`
> - **digest da origem:** `9d6038ca21147956…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: mapear_classes_quadraticas_cofactor_m2310.py

---
# Mapa das 30 Classes Quadraticas de Cofactor em M2310

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao: `../codigos/mapear_classes_quadraticas_cofactor_m2310.py`

---

## Identidade testada

Para `n=p*q` e `SPF(n)=p`:

```text
n^2 * p^(-2) = q^2 mod 2310
```

Para `n` primo herdado, o cofactor apos remover `SPF(n)` e `1`, entao a classe derivada e `1`.

## Resumo por janela

| janela | registros | Omega=2 | Omega=1 | share Omega=2 | classe 1 total | classe 1 share Omega=2 | Omega=2 na classe 1 | Omega=2 fora da classe 1 | Omega=1 na classe 1 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| X=200 | 835471 | 295740 | 539731 | 0.353980 | 549861 | 0.018423 | 0.034253 | 0.965747 | 1.000000 |
| 200^3..220^3 | 275206 | 110221 | 164985 | 0.400504 | 168835 | 0.022803 | 0.034930 | 0.965070 | 1.000000 |
| 220^3..240^3 | 323183 | 128551 | 194632 | 0.397765 | 198938 | 0.021645 | 0.033496 | 0.966504 | 1.000000 |
| 240^3..250^3 | 182390 | 73309 | 109081 | 0.401935 | 111515 | 0.021827 | 0.033202 | 0.966798 | 1.000000 |

## Todas as classes

| classe q^2 | raizes em U(2310) | treino total | treino Omega=2 | treino Omega=1 | treino share Omega=2 | externo total | externo media share | externo min share | externo min total |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 16 | 549861 | 10130 | 539731 | 0.018423 | 479288 | 0.022092 | 0.021645 | 111515 |
| 169 | 16 | 10353 | 10353 | 0 | 1.000000 | 10372 | 1.000000 | 1.000000 | 2444 |
| 289 | 16 | 9927 | 9927 | 0 | 1.000000 | 10645 | 1.000000 | 1.000000 | 2568 |
| 331 | 16 | 8899 | 8899 | 0 | 1.000000 | 10191 | 1.000000 | 1.000000 | 2484 |
| 361 | 16 | 9629 | 9629 | 0 | 1.000000 | 10591 | 1.000000 | 1.000000 | 2581 |
| 379 | 16 | 9915 | 9915 | 0 | 1.000000 | 10110 | 1.000000 | 1.000000 | 2412 |
| 421 | 16 | 9995 | 9995 | 0 | 1.000000 | 10721 | 1.000000 | 1.000000 | 2556 |
| 499 | 16 | 9491 | 9491 | 0 | 1.000000 | 11025 | 1.000000 | 1.000000 | 2577 |
| 529 | 16 | 9944 | 9944 | 0 | 1.000000 | 9842 | 1.000000 | 1.000000 | 2289 |
| 631 | 16 | 9327 | 9327 | 0 | 1.000000 | 10371 | 1.000000 | 1.000000 | 2375 |
| 709 | 16 | 9455 | 9455 | 0 | 1.000000 | 9782 | 1.000000 | 1.000000 | 2272 |
| 751 | 16 | 9751 | 9751 | 0 | 1.000000 | 9722 | 1.000000 | 1.000000 | 2228 |
| 841 | 16 | 9985 | 9985 | 0 | 1.000000 | 10929 | 1.000000 | 1.000000 | 2560 |
| 949 | 16 | 9661 | 9661 | 0 | 1.000000 | 10469 | 1.000000 | 1.000000 | 2542 |
| 961 | 16 | 10251 | 10251 | 0 | 1.000000 | 9935 | 1.000000 | 1.000000 | 2368 |
| 991 | 16 | 10788 | 10788 | 0 | 1.000000 | 10317 | 1.000000 | 1.000000 | 2361 |
| 1159 | 16 | 9875 | 9875 | 0 | 1.000000 | 10462 | 1.000000 | 1.000000 | 2420 |
| 1171 | 16 | 10665 | 10665 | 0 | 1.000000 | 11082 | 1.000000 | 1.000000 | 2559 |
| 1219 | 16 | 9292 | 9292 | 0 | 1.000000 | 10440 | 1.000000 | 1.000000 | 2484 |
| 1369 | 16 | 10159 | 10159 | 0 | 1.000000 | 11292 | 1.000000 | 1.000000 | 2656 |
| 1411 | 16 | 9920 | 9920 | 0 | 1.000000 | 10189 | 1.000000 | 1.000000 | 2374 |
| 1549 | 16 | 10582 | 10582 | 0 | 1.000000 | 10659 | 1.000000 | 1.000000 | 2477 |
| 1621 | 16 | 9897 | 9897 | 0 | 1.000000 | 9965 | 1.000000 | 1.000000 | 2411 |
| 1681 | 16 | 9655 | 9655 | 0 | 1.000000 | 9463 | 1.000000 | 1.000000 | 2290 |
| 1831 | 16 | 8473 | 8473 | 0 | 1.000000 | 10182 | 1.000000 | 1.000000 | 2415 |
| 1849 | 16 | 9711 | 9711 | 0 | 1.000000 | 10577 | 1.000000 | 1.000000 | 2526 |
| 2011 | 16 | 9569 | 9569 | 0 | 1.000000 | 10870 | 1.000000 | 1.000000 | 2467 |
| 2179 | 16 | 9967 | 9967 | 0 | 1.000000 | 10499 | 1.000000 | 1.000000 | 2449 |
| 2209 | 16 | 10440 | 10440 | 0 | 1.000000 | 10327 | 1.000000 | 1.000000 | 2354 |
| 2269 | 16 | 10034 | 10034 | 0 | 1.000000 | 10462 | 1.000000 | 1.000000 | 2376 |

## Classes que sustentam a camada propria

Classes proprias puras no treino e nas cascas externas: `29`.

```text
169, 289, 331, 361, 379, 421, 499, 529, 631, 709, 751, 841, 949, 961, 991, 1159, 1171, 1219, 1369, 1411, 1549, 1621, 1681, 1831, 1849, 2011, 2179, 2209, 2269
```

## Classe ancora herdada

| classe | treino total | treino Omega=2 | treino Omega=1 | treino share Omega=2 | externo media share | externo min share |
|---:|---:|---:|---:|---:|---:|---:|
| 1 | 549861 | 10130 | 539731 | 0.018423 | 0.022092 | 0.021645 |

## Maiores suportes proprios

| classe q^2 | treino total | externo total | externo min total |
|---:|---:|---:|---:|
| 991 | 10788 | 10317 | 2361 |
| 1171 | 10665 | 11082 | 2559 |
| 1549 | 10582 | 10659 | 2477 |
| 2209 | 10440 | 10327 | 2354 |
| 169 | 10353 | 10372 | 2444 |
| 961 | 10251 | 9935 | 2368 |
| 1369 | 10159 | 11292 | 2656 |
| 2269 | 10034 | 10462 | 2376 |
| 421 | 9995 | 10721 | 2556 |
| 841 | 9985 | 10929 | 2560 |

## Menores suportes proprios

| classe q^2 | treino total | externo total | externo min total |
|---:|---:|---:|---:|
| 1831 | 8473 | 10182 | 2415 |
| 331 | 8899 | 10191 | 2484 |
| 1219 | 9292 | 10440 | 2484 |
| 631 | 9327 | 10371 | 2375 |
| 709 | 9455 | 9782 | 2272 |
| 499 | 9491 | 11025 | 2577 |
| 2011 | 9569 | 10870 | 2467 |
| 361 | 9629 | 10591 | 2581 |
| 1681 | 9655 | 9463 | 2290 |
| 949 | 9661 | 10469 | 2542 |

## Conclusao

- A classe `1` e a ancora herdada: todos os `Omega=1` caem nela.
- As outras `29` classes sao puras para `Omega=2` nas janelas testadas.
- A separacao das 30 classes e quase binaria: `classe 1` concentra herdados; `classe != 1` identifica camada propria.
- A impureza restante vem de semiprimos cujo cofactor satisfaz `q^2 = 1 mod 2310`.
- O controle completo `M2310 quadratico_spf` refina essa fronteira usando tambem a classe de `SPF`.
