---
id: CCL-c11-assinatura-parcial-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c11_assinatura_parcial_2026-05-10.md`
> - **digest da origem:** `f83a3fac4497d045…`
> - **o original declara:** *"Status:"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c11_assinatura_parcial.py

---
# C11 -- Assinatura Parcial dos Hiperplanos

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Script: `../codigos/c11_assinatura_parcial.py`

---

## 1. Objetivo

Medir quanta informacao aparece antes da cascata completa.

No C10, a assinatura completa usa todos os hiperplanos:

$$
q\leq\sqrt N.
$$

Isso reconstruiu os sobreviventes exatamente, mas fica proximo do proprio crivo. O C11 introduz um corte parcial:

$$
q\leq Q<\sqrt N.
$$

e mede a curva:

$$
Q\mapsto\text{reconstrucao parcial},\qquad Q\mapsto\text{MAE de gaps}.
$$

---

## 2. Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c11_assinatura_parcial.py
```

Status:

```text
C11_ASSINATURA_PARCIAL_OK
```

---

## 3. Parametros

| Parametro | Valor |
|---|---:|
| Limite | 500.000 |
| Roda | 30 |
| Giros completos | 16.665 |
| Amostras de gaps | 41.527 |
| MAE baseline no teste | 7.47799 |
| Corte completo | 707 |

---

## 4. Curva de Reconstrucao por Corte Q

| Q | # primos q usados | Corr(`load`, primos/giro) | Corr(`dead`, primos/giro) | Giros exatos | Erro medio primos/giro |
|---:|---:|---:|---:|---:|---:|
| 7 | 1 | -0.1039 | -0.1039 | 0.08% | 4.3652 |
| 11 | 2 | -0.2320 | -0.2519 | 0.38% | 3.7419 |
| 17 | 4 | -0.3007 | -0.3526 | 1.82% | 2.9239 |
| 31 | 8 | -0.3898 | -0.4805 | 8.18% | 2.0934 |
| 53 | 13 | -0.4501 | -0.5716 | 16.57% | 1.5971 |
| 101 | 23 | -0.5152 | -0.6780 | 31.62% | 1.0874 |
| 223 | 45 | -0.5889 | -0.8247 | 59.92% | 0.5206 |
| 707 | 123 | -0.6616 | -1.0000 | 100.00% | 0.0000 |

Leitura: a maior parte da reconstrucao aparece antes do corte completo. Com `Q=223`, usando 45 dos 123 hiperplanos, a assinatura parcial ja reconstruiu exatamente 59.92% dos giros e reduziu o erro medio para 0.52 primo/giro.

---

## 5. Predicao Temporal de Gaps por Corte Q

MAE baseline no teste: `7.47799`.

| Q | `load` melhoria | `dead` melhoria | `load+collision` melhoria | `load+collision+gap_anterior` melhoria |
|---:|---:|---:|---:|---:|
| 7 | -0.01% | -0.01% | -0.01% | 0.16% |
| 11 | 0.12% | 0.21% | 0.27% | 0.33% |
| 17 | 0.26% | 0.62% | 0.62% | 0.82% |
| 31 | 0.65% | 1.48% | 1.54% | 1.88% |
| 53 | 1.21% | 2.57% | 2.58% | 3.01% |
| 101 | 1.88% | 4.15% | 4.19% | 5.01% |
| 223 | 2.55% | 6.62% | 6.71% | 7.89% |
| 707 | 2.38% | 9.60% | 9.74% | 12.89% |

MAE absoluto dos principais modelos:

| Q | `load` MAE | `dead` MAE | `load+collision+gap_anterior` MAE |
|---:|---:|---:|---:|
| 7 | 7.47843 | 7.47843 | 7.46585 |
| 11 | 7.46902 | 7.46232 | 7.45303 |
| 17 | 7.45818 | 7.43167 | 7.41673 |
| 31 | 7.42930 | 7.36714 | 7.33703 |
| 53 | 7.38736 | 7.28586 | 7.25299 |
| 101 | 7.33723 | 7.16760 | 7.10358 |
| 223 | 7.28711 | 6.98320 | 6.88815 |
| 707 | 7.30017 | 6.75979 | 6.51415 |

---

## 6. Interpretacao

O C11 separa tres zonas:

1. **Zona muito local (`Q<=17`)**  
   Pouca informacao: reconstrucao exata abaixo de 2% dos giros e ganho de gap abaixo de 1%.

2. **Zona intermediaria (`Q=53..223`)**  
   Informacao util sem cascata completa. Em `Q=223`, a reconstrucao exata chega a 59.92% dos giros e o modelo `dead` melhora 6.62% no teste.

3. **Zona completa (`Q=707`)**  
   Reconstrucao perfeita dos giros, mas isso equivale a usar a cascata completa ate `sqrt(N)`. Serve como limite superior explicativo.

Resultado novo para C6: o corte `Q=223` e um ponto de trabalho melhor que a assinatura completa para estudar predicao parcial, porque ainda nao usa todos os hiperplanos e ja captura parte grande da fertilidade.

---

## 7. Aplicacao para Frentes Bloqueadas

Para C3:

- substituir "#ponteiros" generico por `load_Q(t)`;
- comparar `Q=53,101,223,sqrt(N)`.

Para C6:

- usar `dead_Q(t)` e `collision_Q(t)` como features graduais;
- sempre reportar `Q`, para nao confundir predicao parcial com crivo completo.

Para C5:

- antes de procurar sinal da zeta no odometro, remover ou controlar os hiperplanos com `q<=Q`; o C11 fornece a curva de quanto sinal primario foi removido.
