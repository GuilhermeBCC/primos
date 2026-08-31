---
id: CCL-c12-zeta-residuo-controlado-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c12_zeta_residuo_controlado_2026-05-10.md`
> - **digest da origem:** `839cb18e9bdf0a4d…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c12_zeta_residuo_controlado.py

---
# C12 -- Zeta no Residuo Controlado por Hiperplanos

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Script: `../codigos/c12_zeta_residuo_controlado.py`

---

## 1. Objetivo

Usar a curva `Q` do C11 em C5.

Para cada corte `Q`, removemos/controlamos os hiperplanos primarios:

$$
q\leq Q
$$

e analisamos o residuo:

$$
R_Q(g)=\#\text{primos reais no giro }g-\#\text{sobreviventes previstos por }H_{q\leq Q}.
$$

Se os filtros primarios do crivo dominam o espectro, entao aumentar `Q` deve reduzir os picos lineares `f=1/p`. Depois disso, medimos se frequencias logaritmicas associadas aos zeros da zeta ficam mais visiveis.

---

## 2. Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c12_zeta_residuo_controlado.py
```

Status:

```text
C12_ZETA_RESIDUO_CONTROLADO_OK
```

---

## 3. Parametros

| Parametro | Valor |
|---|---:|
| Limite | 2.000.000 |
| Roda | 30 |
| Giros completos | 66.665 |
| Corte completo `sqrt(N)` | 1.414 |
| Zeros testados | 10 primeiros |

---

## 4. Curva de Controle por Q

| Q | #q usados | Erro medio reconstrucao | Giros exatos | Desvio padrao residuo | Maior pico primario | Maior razao em zero |
|---:|---:|---:|---:|---:|---:|---:|
| 0 | 0 | 5.7661 | 0.00% | 1.1994 | 98.84x | 2.10x |
| 7 | 1 | 4.6233 | 0.04% | 1.2174 | 431.03x | 2.12x |
| 31 | 8 | 2.3515 | 5.21% | 1.2140 | 112.83x | 2.11x |
| 101 | 23 | 1.3518 | 22.37% | 1.0418 | 51.53x | 2.87x |
| 223 | 45 | 0.8446 | 41.53% | 0.8751 | 31.10x | 3.14x |
| 707 | 123 | 0.1848 | 83.62% | 0.4422 | 7.07x | 3.95x |
| 1414 | 220 | 0.0000 | 100.00% | 0.0000 | 0.00x | 0.00x |

Observacao: em `Q=1414`, o residuo e zero porque a cascata completa ate `sqrt(N)` reconstruiu todos os giros. Nesse ponto nao existe sinal residual a analisar.

---

## 5. Zeros da Zeta no Residuo

Razoes dos cinco primeiros zeros por corte:

| Q | rho1 | rho2 | rho3 | rho4 | rho5 |
|---:|---:|---:|---:|---:|---:|
| 0 | 2.10x | 1.28x | 0.24x | 1.60x | 1.16x |
| 7 | 2.12x | 1.28x | 0.24x | 1.60x | 1.15x |
| 31 | 2.11x | 1.32x | 0.49x | 1.27x | 1.14x |
| 101 | 2.87x | 1.60x | 0.42x | 1.21x | 1.19x |
| 223 | 3.14x | 1.45x | 0.94x | 0.91x | 0.89x |
| 707 | 3.95x | 1.63x | 1.22x | 0.80x | 0.80x |
| 1414 | 0.00x | 0.00x | 0.00x | 0.00x | 0.00x |

Leitura:

- O primeiro zero (`rho1`) cresce quando removemos hiperplanos primarios ate `Q=707`.
- Os demais zeros nao formam uma familia coerente de picos.
- A razao de `rho1` fica perto de um limiar exploratorio, mas o maior pico primario ainda e maior (`7.07x`) em `Q=707`.

Portanto o resultado nao deve ser lido como deteccao robusta de zeros. A leitura correta e:

> controlar hiperplanos reduz o dominio dos picos primarios e torna a busca por sinais logaritmicos menos contaminada, mas em `N=2.000.000` a evidencia continua inconclusiva.

---

## 6. Interpretacao

O C12 confirma a tese operacional de C5:

1. os filtros primarios do crivo dominam o espectro;
2. remover hiperplanos ate `Q` reduz esses picos de forma mensuravel;
3. o residuo controlado mostra um aumento localizado em `rho1`, mas nao uma assinatura estavel dos zeros.

Isso cria um protocolo mais honesto para futuras buscas espectrais:

```text
1. escolher Q;
2. remover/controlar H_q para q<=Q;
3. medir residuo R_Q;
4. procurar sinais logaritmicos apenas no residuo;
5. reportar tambem o maior pico primario remanescente.
```

Sem esse controle, a busca por zeros fica misturada com sinais muito mais fortes do crivo.

---

## 7. Proximo Passo

Rodar o mesmo protocolo em escala maior e com janelas:

- `N=10^7` ou `N=10^8`, se o custo permitir;
- multiplas janelas logaritmicas, para testar estabilidade de `rho1`;
- controle de significancia por frequencias aleatorias pareadas.

Se `rho1` nao persistir entre janelas, tratar como artefato de borda/residuo finito.
