---
id: CCL-mapa-classes-quadraticas-cofactor-m2310-v1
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/mapa_classes_quadraticas_cofactor_m2310_v1.md`
> - **digest da origem:** `97a073c457b4cee6…`
> - **o original declara:** *"Status:"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: mapear_classes_quadraticas_cofactor_m2310.py

---
# Mapa das Classes Quadraticas de Cofactor em M2310

> Autoria da pesquisa: Guilherme Farias Lima.  
> Assistencia tecnica: Codex, apenas organizando, testando e documentando a hipotese.  
> Versao: `v1`  
> Data: `2026-05-09`

---

## Validacao computacional

Arquivo de validacao:

```text
codigos/mapear_classes_quadraticas_cofactor_m2310.py
```

Relatorio gerado:

```text
resultados/mapa_classes_quadraticas_cofactor_m2310_2026-05-09.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/mapear_classes_quadraticas_cofactor_m2310.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Pergunta

A frente anterior mostrou que o melhor controle de extrapolacao de `zeta(3)` e:

```text
M2310 quadratico_spf
```

O objetivo desta versao e abrir esse controle e mapear as `30` classes quadraticas do cofactor:

```text
q^2 mod 2310
```

A pergunta especifica:

> Quais classes quadraticas de cofactor sustentam a separacao entre `Omega=1` herdado e `Omega=2` proprio?

---

## Identidade usada

Para um semiprimo proprio:

```text
n = p*q
SPF(n) = p
```

Como `p > X` e `M=2310=2*3*5*7*11`, entao `p` e coprimo a `M` nas janelas testadas. Assim existe inverso modular de `p`.

Aplicando a projecao quadratica:

```text
n^2 = p^2*q^2                         (mod 2310)
n^2 * p^(-2) = q^2                    (mod 2310)
```

Para um primo herdado `n=p`, o cofactor apos remover `SPF(n)` e `1`, logo:

```text
n^2 * SPF(n)^(-2) = 1                 (mod 2310)
```

Portanto:

```text
classe 1:
  recebe todos os Omega=1 herdados;

classe != 1:
  so pode aparecer quando existe cofactor q diferente de 1,
  dentro da camada Omega=2 testada.
```

---

## Resumo por janela

| janela | registros | Omega=2 | Omega=1 | share Omega=2 | classe 1 total | classe 1 share Omega=2 | Omega=2 na classe 1 | Omega=2 fora da classe 1 | Omega=1 na classe 1 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `X=200` | 835471 | 295740 | 539731 | 0.353980 | 549861 | 0.018423 | 0.034253 | 0.965747 | 1.000000 |
| `200^3..220^3` | 275206 | 110221 | 164985 | 0.400504 | 168835 | 0.022803 | 0.034930 | 0.965070 | 1.000000 |
| `220^3..240^3` | 323183 | 128551 | 194632 | 0.397765 | 198938 | 0.021645 | 0.033496 | 0.966504 | 1.000000 |
| `240^3..250^3` | 182390 | 73309 | 109081 | 0.401935 | 111515 | 0.021827 | 0.033202 | 0.966798 | 1.000000 |

Leitura:

- Todos os `Omega=1` caem na classe `1`.
- Cerca de `96.6%` dos `Omega=2` ficam fora da classe `1`.
- A classe `1` nao e pura herdada porque alguns semiprimos possuem cofactor `q` tal que `q^2 = 1 mod 2310`.
- A impureza da classe `1` permanece baixa: de `0.018423` a `0.022803` de `Omega=2` nas janelas testadas.

---

## As 30 classes

Cada classe possui `16` raizes em `U(2310)`. A tabela mostra o suporte no treino `X=200` e a pureza nas cascas externas.

| classe q^2 | raizes | treino total | treino Omega=2 | treino Omega=1 | treino share Omega=2 | externo total | externo media share | externo min share |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 16 | 549861 | 10130 | 539731 | 0.018423 | 479288 | 0.022092 | 0.021645 |
| 169 | 16 | 10353 | 10353 | 0 | 1.000000 | 10372 | 1.000000 | 1.000000 |
| 289 | 16 | 9927 | 9927 | 0 | 1.000000 | 10645 | 1.000000 | 1.000000 |
| 331 | 16 | 8899 | 8899 | 0 | 1.000000 | 10191 | 1.000000 | 1.000000 |
| 361 | 16 | 9629 | 9629 | 0 | 1.000000 | 10591 | 1.000000 | 1.000000 |
| 379 | 16 | 9915 | 9915 | 0 | 1.000000 | 10110 | 1.000000 | 1.000000 |
| 421 | 16 | 9995 | 9995 | 0 | 1.000000 | 10721 | 1.000000 | 1.000000 |
| 499 | 16 | 9491 | 9491 | 0 | 1.000000 | 11025 | 1.000000 | 1.000000 |
| 529 | 16 | 9944 | 9944 | 0 | 1.000000 | 9842 | 1.000000 | 1.000000 |
| 631 | 16 | 9327 | 9327 | 0 | 1.000000 | 10371 | 1.000000 | 1.000000 |
| 709 | 16 | 9455 | 9455 | 0 | 1.000000 | 9782 | 1.000000 | 1.000000 |
| 751 | 16 | 9751 | 9751 | 0 | 1.000000 | 9722 | 1.000000 | 1.000000 |
| 841 | 16 | 9985 | 9985 | 0 | 1.000000 | 10929 | 1.000000 | 1.000000 |
| 949 | 16 | 9661 | 9661 | 0 | 1.000000 | 10469 | 1.000000 | 1.000000 |
| 961 | 16 | 10251 | 10251 | 0 | 1.000000 | 9935 | 1.000000 | 1.000000 |
| 991 | 16 | 10788 | 10788 | 0 | 1.000000 | 10317 | 1.000000 | 1.000000 |
| 1159 | 16 | 9875 | 9875 | 0 | 1.000000 | 10462 | 1.000000 | 1.000000 |
| 1171 | 16 | 10665 | 10665 | 0 | 1.000000 | 11082 | 1.000000 | 1.000000 |
| 1219 | 16 | 9292 | 9292 | 0 | 1.000000 | 10440 | 1.000000 | 1.000000 |
| 1369 | 16 | 10159 | 10159 | 0 | 1.000000 | 11292 | 1.000000 | 1.000000 |
| 1411 | 16 | 9920 | 9920 | 0 | 1.000000 | 10189 | 1.000000 | 1.000000 |
| 1549 | 16 | 10582 | 10582 | 0 | 1.000000 | 10659 | 1.000000 | 1.000000 |
| 1621 | 16 | 9897 | 9897 | 0 | 1.000000 | 9965 | 1.000000 | 1.000000 |
| 1681 | 16 | 9655 | 9655 | 0 | 1.000000 | 9463 | 1.000000 | 1.000000 |
| 1831 | 16 | 8473 | 8473 | 0 | 1.000000 | 10182 | 1.000000 | 1.000000 |
| 1849 | 16 | 9711 | 9711 | 0 | 1.000000 | 10577 | 1.000000 | 1.000000 |
| 2011 | 16 | 9569 | 9569 | 0 | 1.000000 | 10870 | 1.000000 | 1.000000 |
| 2179 | 16 | 9967 | 9967 | 0 | 1.000000 | 10499 | 1.000000 | 1.000000 |
| 2209 | 16 | 10440 | 10440 | 0 | 1.000000 | 10327 | 1.000000 | 1.000000 |
| 2269 | 16 | 10034 | 10034 | 0 | 1.000000 | 10462 | 1.000000 | 1.000000 |

---

## Classes que sustentam `Omega=2`

As classes proprias puras no treino e nas cascas externas foram:

```text
169, 289, 331, 361, 379, 421, 499, 529, 631, 709,
751, 841, 949, 961, 991, 1159, 1171, 1219, 1369,
1411, 1549, 1621, 1681, 1831, 1849, 2011, 2179,
2209, 2269
```

Total:

```text
29 classes
```

Todas tiveram:

```text
treino share Omega=2 = 1.000000
externo min share Omega=2 = 1.000000
```

---

## Classe ancora herdada

A classe `1` e a unica classe que contem `Omega=1`.

| classe | treino total | treino Omega=2 | treino Omega=1 | treino share Omega=2 | externo media share | externo min share |
|---:|---:|---:|---:|---:|---:|---:|
| 1 | 549861 | 10130 | 539731 | 0.018423 | 0.022092 | 0.021645 |

Ela nao e totalmente herdada porque existem semiprimos com:

```text
q^2 = 1 mod 2310
```

Mesmo assim, a classe `1` continua sendo a ancora herdada porque recebe `100%` dos `Omega=1` em todas as janelas testadas.

---

## Conclusao

O mapa das 30 classes mostra uma separacao quase binaria:

```text
classe 1:
  ancora herdada, contem todos os Omega=1 e pequena impureza Omega=2.

classes != 1:
  29 classes puras de Omega=2 nas janelas testadas.
```

Isso explica por que `M2310 quadratico_spf` e tao forte:

1. A Quadratica do cofactor separa a camada herdada da propria por `q^2 mod 2310`.
2. A classe `1` concentra a heranca.
3. As outras `29` classes sustentam a camada propria.
4. O `SPF` refina a fronteira dentro das classes, mantendo suporte estatistico melhor que a Cubica em `M2310`.

Em forma curta:

> Em `M2310`, o cofactor quadratico transforma `zeta(3)` em uma fronteira `1` contra `29`: classe `1` herdada, demais classes proprias.

---

## Proxima frente

Testar se a fronteira `1` contra `classes != 1` permanece em modulos maiores, especialmente:

```text
M30030
```

e medir se o ganho de resolucao compensa a perda de suporte.
