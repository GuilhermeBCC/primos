---
id: CCL-investigacao-quadratico-m2310-zeta3-2026-05-09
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/investigacao_quadratico_m2310_zeta3_2026-05-09.md`
> - **digest da origem:** `e251e0bf6057573a…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: investigar_quadratico_m2310_zeta3.py

---
# Por que o Controle zeta(3) e Quadratico em M2310

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao: `../codigos/investigar_quadratico_m2310_zeta3.py`

---

## Hipotese testada

Para `n=p*q` e `SPF(n)=p`:

```text
n^e * p^(-e) = q^e mod M
```

Assim, `(n^e mod M, SPF mod M)` codifica a classe de potencia do cofactor.
Para primos herdados, o cofactor e `1`.

## Estrutura de suporte no treino X=200

| expoente | classes potencia | classes cofactor atingidas | celulas | media/celula | mediana | cobertura sup>=3 | cobertura sup>=20 | cofactor=1 share proper |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 2 | 30 | 30 | 10009 | 83.47 | 21 | 0.999446 | 0.945554 | 0.018423 |
| 3 | 160 | 160 | 48638 | 17.18 | 4 | 0.972879 | 0.702800 | 0.003171 |

## Extrapolacao por suporte

| expoente | suporte | celulas | media spread | min spread | cobertura media | score |
|---:|---:|---:|---:|---:|---:|---:|
| 2 | 1 | 10009 | 0.997802 | 0.997117 | 0.990664 | 0.985637 |
| 2 | 2 | 9878 | 0.997802 | 0.997117 | 0.988578 | 0.983561 |
| 2 | 3 | 9712 | 0.997802 | 0.997117 | 0.985766 | 0.980763 |
| 2 | 5 | 9079 | 0.997802 | 0.997117 | 0.975627 | 0.970676 |
| 2 | 10 | 7512 | 0.997802 | 0.997117 | 0.946975 | 0.942169 |
| 2 | 20 | 5276 | 0.997802 | 0.997117 | 0.893798 | 0.889262 |
| 2 | 50 | 2273 | 0.997802 | 0.997117 | 0.765586 | 0.761701 |
| 3 | 1 | 48638 | 0.999415 | 0.999362 | 0.976447 | 0.975253 |
| 3 | 2 | 41327 | 0.999415 | 0.999362 | 0.951262 | 0.950099 |
| 3 | 3 | 33653 | 0.999415 | 0.999362 | 0.921725 | 0.920598 |
| 3 | 5 | 22939 | 0.999415 | 0.999362 | 0.865612 | 0.864553 |
| 3 | 10 | 10409 | 0.999415 | 0.999362 | 0.756920 | 0.755994 |
| 3 | 20 | 2505 | 0.508188 | 0.395784 | 0.634054 | 0.127529 |
| 3 | 50 | 480 | 0.012676 | 0.009685 | 0.602074 | 0.000074 |

## Melhor ajuste por expoente

| expoente | suporte | celulas | media spread | min spread | cobertura media | score |
|---:|---:|---:|---:|---:|---:|---:|
| 2 | 1 | 10009 | 0.997802 | 0.997117 | 0.990664 | 0.985637 |
| 3 | 1 | 48638 | 0.999415 | 0.999362 | 0.976447 | 0.975253 |

## Leitura

- A Cúbica define a bolha `X^3` e a camada propria `Omega=2`.
- O controle `quadratico_spf` nao contradiz isso: ele usa `SPF` para projetar o cofactor na classe `q^2`.
- Em `M2310`, a classe quadratica tem menos granularidade que a cubica, entao preserva suporte por celula sem perder a separacao entre cofactor `1` e cofatores semiprimos.
- A classe cubica do cofactor e mais fina; isso aumenta fragmentacao e reduz estabilidade quando o suporte minimo cresce.

## Conclusao

> A Cúbica e o topo/camada; a Quadrática em `M2310 quadratico_spf` e a melhor projeção estável da fronteira do cofactor mínimo.
