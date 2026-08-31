---
id: CCL-c13-zeta-janelas-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c13_zeta_janelas_2026-05-10.md`
> - **digest da origem:** `781d1173a14a6697…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c13_zeta_janelas.py

---
# C13 -- Estabilidade em Janelas do Residuo Controlado

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Script: `../codigos/c13_zeta_janelas.py`

---

## 1. Objetivo

Testar se o sinal observado em `rho1` no C12 persiste em subintervalos do odometro.

O C12 mediu o residuo global:

$$
R_Q(g)=\#\text{primos reais no giro }g-\#\text{sobreviventes previstos por }H_{q\leq Q}.
$$

O C13 separa `R_Q` em janelas logaritmicas e mede, em cada uma:

- maior pico primario remanescente;
- razao em `rho1`;
- qual zero da zeta tem maior razao local;
- se o pico primario ainda domina `rho1`.

---

## 2. Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c13_zeta_janelas.py
```

Status:

```text
C13_ZETA_JANELAS_OK
```

---

## 3. Parametros

| Parametro | Valor |
|---|---:|
| Limite | 2.000.000 |
| Roda | 30 |
| Giros completos | 66.665 |
| Cortes Q | 223, 707 |
| Janelas usadas | 5 |

Janelas:

| Janela | Giro inicial | Giro final | Amostras |
|---:|---:|---:|---:|
| 1 | 43 | 187 | 145 |
| 2 | 188 | 815 | 628 |
| 3 | 816 | 3.541 | 2.726 |
| 4 | 3.542 | 15.366 | 11.825 |
| 5 | 15.367 | 66.664 | 51.298 |

---

## 4. Resultado para Q=223

Resumo:

| Medida | Valor |
|---|---:|
| #q usados | 45 |
| Erro medio global | 0.8446 |
| Giros exatos globais | 41.53% |
| `rho1` razao media | 1.7177x |
| `rho1` razao maxima | 3.7172x |
| Janelas onde `rho1` e maior zero local | 4 de 5 |
| Janelas onde pico primario domina `rho1` | 2 de 5 |

Por janela:

| Janela | Residuo sigma | Maior primario | `rho1` | Maior zero local |
|---:|---:|---:|---:|---|
| 1 | 0.0000 | 0.00x | 0.00x | rho1, sem residuo |
| 2 | 0.0000 | 0.00x | 0.00x | rho1, sem residuo |
| 3 | 0.3811 | p=13, 2.45x | 3.72x | rho1, 3.72x |
| 4 | 0.7546 | p=11, 5.05x | 2.96x | rho1, 2.96x |
| 5 | 0.8922 | p=7, 35.14x | 1.91x | rho2, 2.28x |

Leitura: `rho1` aparece em janelas intermediarias, mas nao domina a maior janela. Na maior janela, o pico primario `p=7` volta a dominar por `35.14x`.

---

## 5. Resultado para Q=707

Resumo:

| Medida | Valor |
|---|---:|
| #q usados | 123 |
| Erro medio global | 0.1848 |
| Giros exatos globais | 83.62% |
| `rho1` razao media | 0.5353x |
| `rho1` razao maxima | 2.6763x |
| Janelas onde `rho1` e maior zero local | 5 de 5 |
| Janelas onde pico primario domina `rho1` | 1 de 5 |

Por janela:

| Janela | Residuo sigma | Maior primario | `rho1` | Maior zero local |
|---:|---:|---:|---:|---|
| 1 | 0.0000 | 0.00x | 0.00x | rho1, sem residuo |
| 2 | 0.0000 | 0.00x | 0.00x | rho1, sem residuo |
| 3 | 0.0000 | 0.00x | 0.00x | rho1, sem residuo |
| 4 | 0.0000 | 0.00x | 0.00x | rho1, sem residuo |
| 5 | 0.4908 | p=7, 8.37x | 2.68x | rho1, 2.68x |

Leitura: `Q=707` cobre todos os primos necessarios nas janelas menores, entao o residuo e zero ate a ultima janela. O sinal global de C12 em `rho1` vem essencialmente da ultima janela e ainda fica abaixo do maior pico primario remanescente.

---

## 6. Conclusao

O teste de janelas enfraquece a hipotese de sinal robusto dos zeros nesta escala.

Resultado cientifico:

1. O controle por `Q` e metodologicamente correto e remove parte forte do crivo.
2. O sinal em `rho1` nao persiste de forma estavel entre janelas.
3. Em janelas com residuo real, picos primarios remanescentes ainda podem dominar.
4. Em `N=2.000.000`, a busca por zeros continua inconclusiva.

Portanto, o status de C5 deve permanecer:

```text
ponte teorica via formula explicita, mas sem evidencia computacional robusta nesta escala.
```

---

## 7. Proximo Passo

Antes de aumentar para `N=10^8`, e melhor criar um teste de significancia:

- comparar cada frequencia `rho_i` contra frequencias aleatorias pareadas;
- usar as mesmas janelas;
- reportar percentil empirico, nao apenas razao contra ruido medio.

Isso evita superinterpretar picos isolados em residuos pequenos.
