---
id: CCL-busca-dominios-2026-05-09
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
> - **origem legada:** `obsidian/brain/concluidas/relacao_quadrado_primo/resultados/busca_dominios_2026-05-09.md`
> - **digest da origem:** `703aec9e48501447…`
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
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Busca: Dominios que Separam Primos de Squarefree Compostos

> Limite: `2,000,000` | Cutoff: `30,000`
> Dominios testados: 33
> Data: `2026-05-09 20:09`

---

## Ranking por TV(primos, squarefree compostos)

| Rank | Dominio | Descricao | Celulas | TV(p,sq) | TV(p,nsq) | TV(sq,nsq) |
|---:|---|---|---:|---:|---:|---:|
| 1 | `digsum_13` | Soma digitos base 13 mod 13 | 13 | **0.314425** ** | 0.396697 | 0.354909 |
| 2 | `mod_1001` | n mod 1001 | 1001 | **0.290567** ** | 0.320257 | 0.030885 |
| 3 | `digsum_7` | Soma digitos base 7 mod 7 | 7 | **0.276128** ** | 0.317569 | 0.057511 |
| 4 | `dist_sq` | n - floor(sqrt(n))^2 | 2825 | **0.258121** ** | 0.365140 | 0.451525 |
| 5 | `mod_77` | n mod 77 | 77 | **0.225335** ** | 0.256219 | 0.030885 |
| 6 | `cross_7x11` | (n%7, n%11) | 77 | **0.225335** ** | 0.256219 | 0.030885 |
| 7 | `mod_91` | n mod 91 | 91 | **0.213479** ** | 0.241790 | 0.028310 |
| 8 | `cross_7x13` | (n%7, n%13) | 91 | **0.213479** ** | 0.241790 | 0.028310 |
| 9 | `digsum_11` | Soma digitos base 11 mod 11 | 11 | **0.175145** ** | 0.197446 | 0.042318 |
| 10 | `mod_143` | n mod 143 | 143 | **0.169425** ** | 0.179484 | 0.010059 |
| 11 | `cross_11x13` | (n%11, n%13) | 143 | **0.169425** ** | 0.179484 | 0.010059 |
| 12 | `mod_7` | n mod 7 | 7 | **0.142321** ** | 0.170534 | 0.028214 |
| 13 | `mod_p2_7` | n mod 7^2=49 | 48 | **0.142321** ** | 0.170534 | 0.052053 |
| 14 | `digsum_10` | Soma digitos base 10 mod 10 | 10 | **0.135195** ** | 0.160144 | 0.221180 |
| 15 | `mod_11` | n mod 11 | 11 | **0.094876** ** | 0.102655 | 0.007779 |
| 16 | `mod_p2_11` | n mod 11^2=121 | 120 | **0.094876** ** | 0.102655 | 0.021079 |
| 17 | `mod_13` | n mod 13 | 13 | **0.081323** ** | 0.085440 | 0.004117 |
| 18 | `mod_p2_13` | n mod 13^2=169 | 168 | **0.081323** ** | 0.085440 | 0.015150 |
| 19 | `mod_17` | n mod 17 | 17 | **0.063247** ** | 0.063895 | 0.000648 |
| 20 | `mod_19` | n mod 19 | 19 | **0.056928** ** | 0.056709 | 0.000371 |
| 21 | `mod_23` | n mod 23 | 23 | **0.047430** ** | 0.046297 | 0.001133 |
| 22 | `mod_29` | n mod 29 | 29 | **0.037948** ** | 0.036268 | 0.001681 |
| 23 | `mod_31` | n mod 31 | 31 | **0.035584** ** | 0.033814 | 0.001769 |
| 24 | `mod_37` | n mod 37 | 37 | **0.029961** ** | 0.028130 | 0.001842 |
| 25 | `mod_41` | n mod 41 | 41 | **0.027110** ** | 0.025287 | 0.001825 |
| 26 | `mod_43` | n mod 43 | 43 | **0.025884** ** | 0.024062 | 0.001822 |
| 27 | `U2310` | Unidades mod 2310 | 480 | **0.017745** ** | 0.045449 | 0.045452 |
| 28 | `U210` | Unidades mod 210 | 48 | **0.003401** | 0.005881 | 0.004695 |
| 29 | `Q2310` | Res. quadraticos mod 2310 | 30 | **0.002289** | 0.006514 | 0.006087 |
| 30 | `U30` | Unidades mod 30 | 8 | **0.000953** | 0.001958 | 0.001389 |
| 31 | `dist_sq_bin` | Dist to sq (binned) | 4 | **0.000862** | 0.001614 | 0.001905 |
| 32 | `Q210` | Res. quadraticos mod 210 | 6 | **0.000678** | 0.002404 | 0.002028 |
| 33 | `Q30` | Res. quadraticos mod 30 | 2 | **0.000420** | 0.000658 | 0.000237 |

---

## Analise

### Melhor separador: `digsum_13`
- TV(primos vs sqfree comp.) = **0.314425**
- 13 celulas

### Pior separador: `Q30`
- TV = **0.000420**

### Tipos de dominio por faixa de TV

- **TV > 0.01** (separam bem): 27 dominios
  - `digsum_13` (Soma digitos base 13 mod 13): 0.314425
  - `mod_1001` (n mod 1001): 0.290567
  - `digsum_7` (Soma digitos base 7 mod 7): 0.276128
  - `dist_sq` (n - floor(sqrt(n))^2): 0.258121
  - `mod_77` (n mod 77): 0.225335
  - `cross_7x11` ((n%7, n%11)): 0.225335
  - `mod_91` (n mod 91): 0.213479
  - `cross_7x13` ((n%7, n%13)): 0.213479
  - `digsum_11` (Soma digitos base 11 mod 11): 0.175145
  - `mod_143` (n mod 143): 0.169425
  - `cross_11x13` ((n%11, n%13)): 0.169425
  - `mod_7` (n mod 7): 0.142321
  - `mod_p2_7` (n mod 7^2=49): 0.142321
  - `digsum_10` (Soma digitos base 10 mod 10): 0.135195
  - `mod_11` (n mod 11): 0.094876
  - `mod_p2_11` (n mod 11^2=121): 0.094876
  - `mod_13` (n mod 13): 0.081323
  - `mod_p2_13` (n mod 13^2=169): 0.081323
  - `mod_17` (n mod 17): 0.063247
  - `mod_19` (n mod 19): 0.056928
  - `mod_23` (n mod 23): 0.047430
  - `mod_29` (n mod 29): 0.037948
  - `mod_31` (n mod 31): 0.035584
  - `mod_37` (n mod 37): 0.029961
  - `mod_41` (n mod 41): 0.027110
  - `mod_43` (n mod 43): 0.025884
  - `U2310` (Unidades mod 2310): 0.017745
- **0.003 < TV <= 0.01** (separam moderadamente): 1 dominios
  - `U210` (Unidades mod 210): 0.003401
- **TV <= 0.003** (nao separam): 5 dominios
  - `Q2310` (Res. quadraticos mod 2310): 0.002289
  - `U30` (Unidades mod 30): 0.000953
  - `dist_sq_bin` (Dist to sq (binned)): 0.000862
  - `Q210` (Res. quadraticos mod 210): 0.000678
  - `Q30` (Res. quadraticos mod 30): 0.000420

### Interpretacao

```
Dominios que SEPARAM primos de sqfree compostos:
  -> Contem informacao de divisibilidade por primos alem da base.
  -> Essencialmente re-fazem parte do crivo.

Dominios que NAO separam:
  -> Capturam apenas o fundo squarefree (6/pi^2).
  -> Primos e compostos sqfree sao indistinguiveis.

A questao central:
  Existe algum dominio que separe primos de sqfree compostos
  SEM usar informacao de divisibilidade direta?
  Se sim, contem assinatura intrinseca de primalidade.
  Se nao, primalidade = sobrevivencia ao crivo, ponto final.
```
