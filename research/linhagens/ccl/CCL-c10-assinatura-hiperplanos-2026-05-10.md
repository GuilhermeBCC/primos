---
id: CCL-c10-assinatura-hiperplanos-2026-05-10
tipo_documento: estudo.relatorio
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c10_assinatura_hiperplanos_2026-05-10.md`
> - **digest da origem:** `93034553265261a7…`
> - **o original declara:** *"Status:"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c10_assinatura_hiperplanos.py

---
# C10 -- Assinatura de Hiperplanos como Feature Primaria

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Script: `../codigos/c10_assinatura_hiperplanos.py`

---

## 1. Objetivo

Aplicar a formalizacao dos Teoremas 2--6 nas frentes C3/C6.

Em vez de usar features soltas como `spoke`, `c3` ou `giro mod 77`, o experimento usa a assinatura validada:

$$
h(q,r)=-rW^{-1}\pmod q.
$$

Para a roda 30, cada par `(q,r)` marca uma classe de giros mortos. Agregando esses pares por giro, obtemos:

- `load`: numero total de incidencias `(q,r)` que atingem o giro;
- `dead`: numero de spokes distintos mortos pela uniao dos hiperplanos;
- `collision`: excesso `load - dead`, isto e, colisoes de hiperplanos no mesmo spoke/giro.

---

## 2. Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c10_assinatura_hiperplanos.py
```

Status:

```text
C10_ASSINATURA_HIPERPLANOS_OK
```

---

## 3. Parametros

| Parametro | Valor |
|---|---:|
| Limite | 500.000 |
| Roda | 30 |
| Spokes | 1, 7, 11, 13, 17, 19, 23, 29 |
| Primos intrusos `q>5`, `q^2<=N` | 123 |
| Giros completos checados | 16.665 |

---

## 4. Validacao Exata da Uniao de Hiperplanos

Para cada giro completo `g`, o script comparou:

$$
8-\#\{\text{spokes mortos pela uniao dos hiperplanos}\}
$$

contra o numero real de primos entre:

$$
30g+\{1,7,11,13,17,19,23,29\}.
$$

Resultado:

| Medida | Valor |
|---|---:|
| Giros completos | 16.665 |
| Divergencias | 0 |

Leitura: a uniao dos hiperplanos `h(q,r)` reconstruiu exatamente os sobreviventes da roda 30 ate `N=500.000`.

---

## 5. Fertilidade por Giro

| Metrica | Valor |
|---|---:|
| Pearson(`load`, primos/giro) | -0.661635 |
| Pearson(`dead`, primos/giro) | -1.000000 |
| Pearson(`collision`, primos/giro) | -0.207198 |
| Giros desertos (`0` primos) | 658 |
| Giros ferteis (`>=6` primos) | 138 |
| `load` medio em desertos | 11.5213 |
| `load` medio em ferteis | 3.3551 |
| `collision` medio em desertos | 3.5213 |
| `collision` medio em ferteis | 1.4203 |

Leitura:

- `load` reproduz a correlacao forte observada em C3.
- `dead` tem correlacao `-1` porque e a uniao completa dos hiperplanos, portanto determina exatamente quantos spokes sobreviveram.
- `collision` sozinho e fraco; as colisoes importam, mas sem `dead` elas nao explicam a fertilidade total.

---

## 6. Predicao de Gaps com Avaliacao Temporal

Dataset:

| Parte | Valor |
|---|---:|
| Amostras | 41.527 |
| Treino | 29.068 |
| Teste | 12.459 |
| MAE baseline no teste | 7.47799 |

Modelos:

| Modelo | MAE teste | Melhoria vs baseline |
|---|---:|---:|
| `load` | 7.30017 | 2.38% |
| `collision` | 7.47833 | -0.00% |
| `dead` | 6.75979 | 9.60% |
| `load + collision` | 6.74989 | 9.74% |
| `load + collision + log(p)` | 6.82028 | 8.80% |
| `load + collision + gap_anterior` | 6.51415 | 12.89% |
| `dead + load + collision + gap_anterior + log(p)` | 6.59691 | 11.78% |
| histograma `spoke x load x collision` | 6.69371 | 10.49% |

---

## 7. Interpretacao

O experimento separa dois niveis:

1. **Assinatura de primeira ordem (`load`)**  
   Conta quantos hiperplanos incidem no giro. Ela e barata conceitualmente e reproduz C3: giros com mais ponteiros tem menos primos. Como preditor de gap fora da amostra, melhora apenas 2.38%.

2. **Assinatura completa da uniao (`dead`, ou `load+collision`)**  
   Determina quantos spokes sobreviveram no giro. Ela melhora a predicao de gap, mas carrega informacao muito proxima do proprio crivo. Portanto deve ser tratada como limite explicativo, nao como atalho independente.

Conclusao: `h(q,r)` e a feature correta para C3/C6, mas ha uma fronteira clara:

- usar `load` mede pressao geometrica local;
- usar `dead` mede a uniao completa dos hiperplanos e se aproxima da decisao de primalidade.

---

## 8. Proximo Passo

Criar C11 para medir a assinatura parcial:

$$
q \leq Q < \sqrt N
$$

e observar a curva:

$$
Q \mapsto \text{MAE}(Q),\quad Q \mapsto \text{reconstrucao parcial}.
$$

Isso quantifica quanta informacao aparece antes da cascata completa e evita confundir predicao local com crivo integral.
