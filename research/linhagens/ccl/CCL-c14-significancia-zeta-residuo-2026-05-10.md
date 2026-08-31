---
id: CCL-c14-significancia-zeta-residuo-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c14_significancia_zeta_residuo_2026-05-10.md`
> - **digest da origem:** `e5b15855bb18364a…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c14_significancia_zeta_residuo.py

---
# C14 -- Significancia dos Zeros no Residuo Controlado

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Script: `../codigos/c14_significancia_zeta_residuo.py`

---

## 1. Objetivo

Testar os zeros da zeta contra frequencias aleatorias pareadas nas mesmas janelas do C13.

O C12/C13 usavam razao contra ruido medio. O C14 torna o controle mais rigoroso:

1. fixa uma janela;
2. calcula a potencia em cada `rho_i`;
3. sorteia frequencias controle na vizinhanca de `rho_i`;
4. calcula o percentil empirico do zero contra os controles.

Critério:

```text
percentil >= 95% em multiplas janelas ativas
```

seria sinal forte. Abaixo disso, o resultado deve ser tratado como inconclusivo.

---

## 2. Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c14_significancia_zeta_residuo.py
```

Status:

```text
C14_SIGNIFICANCIA_ZETA_RESIDUO_OK
```

---

## 3. Parametros

| Parametro | Valor |
|---|---:|
| Limite | 2.000.000 |
| Roda | 30 |
| Cortes Q | 223, 707 |
| Zeros testados | 10 primeiros |
| Controles por zero/janela | 96 |
| Semente aleatoria | 20260510 |
| Max amostras por janela | 8.192 |

---

## 4. Resultado Global por Zero

### Q=223

Janelas ativas: 3.

| Zero | gamma | janelas >=95% | percentil medio | percentil maximo |
|---:|---:|---:|---:|---:|
| 1 | 14.134725 | 0 | 56.25 | 65.63 |
| 2 | 21.022040 | 0 | 53.13 | 85.42 |
| 3 | 25.010858 | 0 | 82.29 | 89.58 |
| 4 | 30.424876 | 0 | 63.89 | 86.46 |
| 5 | 32.935062 | 0 | 31.60 | 59.38 |
| 6 | 37.586178 | 0 | 78.82 | 87.50 |
| 7 | 40.918719 | 0 | 35.76 | 48.96 |
| 8 | 43.327073 | 0 | 42.36 | 69.79 |
| 9 | 48.005151 | 0 | 68.75 | 84.38 |
| 10 | 49.773832 | 0 | 44.10 | 55.21 |

### Q=707

Janelas ativas: 1.

| Zero | gamma | janelas >=95% | percentil |
|---:|---:|---:|---:|
| 1 | 14.134725 | 0 | 7.29 |
| 2 | 21.022040 | 0 | 59.38 |
| 3 | 25.010858 | 0 | 79.17 |
| 4 | 30.424876 | 0 | 71.88 |
| 5 | 32.935062 | 0 | 19.79 |
| 6 | 37.586178 | 0 | 45.83 |
| 7 | 40.918719 | 0 | 0.00 |
| 8 | 43.327073 | 0 | 48.96 |
| 9 | 48.005151 | 0 | 77.08 |
| 10 | 49.773832 | 0 | 29.17 |

---

## 5. Resultado por Janela Ativa

### Q=223

| Janela | Top zero por percentil | Percentil | Passou 95%? |
|---|---:|---:|:---:|
| 816--3541 | rho2 | 85.42 | nao |
| 3542--15366 | rho3 | 89.58 | nao |
| 15367--66664 | rho3 | 84.38 | nao |

### Q=707

| Janela | Top zero por percentil | Percentil | Passou 95%? |
|---|---:|---:|:---:|
| 15367--66664 | rho3 | 79.17 | nao |

---

## 6. Interpretacao

Nenhum dos 10 zeros testados passou o criterio de 95% em qualquer janela ativa.

Pontos importantes:

- `rho1`, que parecia crescer em C12, caiu para percentil medio `56.25` em `Q=223`.
- Em `Q=707`, `rho1` ficou em percentil `7.29` na unica janela ativa.
- Os maiores percentis foram de `rho3` e `rho6`, mas ainda abaixo de 95%.
- Nao houve persistencia de um mesmo zero acima do controle entre janelas.

Conclusao:

```text
C5 permanece inconclusivo/negativo nesta escala.
```

A ponte com zeta continua teorica via formula explicita, mas o residuo controlado dos contadores primoriais ate `N=2.000.000` nao fornece evidencia computacional robusta dos zeros.

---

## 7. Decisao de Pesquisa

Nao vale aumentar escala imediatamente sem antes melhorar o desenho estatistico ou a implementacao.

Proximo passo recomendado:

1. encerrar a linha espectral C5 como inconclusiva nesta escala;
2. consolidar a sintese da frente `contadores_primoriais`;
3. voltar para C6 com a feature parcial `dead_Q`, que produziu ganho mensuravel e validado.
