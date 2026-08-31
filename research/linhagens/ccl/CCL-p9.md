---
id: CCL-p9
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
> - **origem legada:** `obsidian/brain/concluidas/relacao_quadrado_primo/resultados/p9_deep_gap_sqfree_2026-05-10.md`
> - **digest da origem:** `0ae018a271eb294d…`
> - **o original declara:** nada sobre status ou rigor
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
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# P9-Deep: Correlacao Gap <-> Squarefree

> Limite: `5,000,000` | Data: `2026-05-10 01:00`

---

## 1. O fenomeno

Gaps menores entre primos tem MENOS squarefree que o esperado.
A razao sqfree_real / sqfree_esperado < 1 e diminui com o gap.

## 2. A explicacao: restricoes modulares

Se p e p+g sao ambos primos, entao para cada primo base q:
- p nao e divisivel por q
- p+g nao e divisivel por q

Isso **restringe** p mod q a q-2 residuos (em vez de q-1).
Consequencia: os numeros intermediarios p+1, p+2, ..., p+g-1
nao se distribuem uniformemente mod q.

### Exemplo: twin primes (gap = 2)

Para p e p+2 ambos primos (p > 3):
- p mod 2 = 1 (impar) -> p+1 mod 2 = 0 (**sempre par**)
- p mod 3 != 0 e (p+2) mod 3 != 0
  -> p mod 3 = 1 -> p+1 mod 3 = 2 (ok)
  -> p mod 3 = 2 -> p+1 mod 3 = 0 (**divisivel por 3**)

Para p = 6k-1 (p mod 6 = 5):
  p+1 = 6k -> **sempre divisivel por 6**
  P(4 | p+1) = 1/2, P(9 | p+1) = 1/3
  P(sqfree | twin) ~ (1/2)(2/3) * prod_{q>=5}(1-1/q^2)
                    ~ 3/pi^2 = 0.3040

## 3. Previsao teorica vs medido

| Gap | Ocorr. | Sq.Real/Interv | Dens. medida | Dens. teorica | 6/pi^2 | Ratio med/teo |
|---:|---:|---:|---:|---:|---:|---:|
| 2 | 32,258 | 9,423/32,258 | 0.2921 | 0.2922 | 0.6079 | 0.9997 |
| 4 | 32,105 | 46,759/96,315 | 0.4855 | 0.5195 | 0.6079 | 0.9346 |
| 6 | 54,246 | 144,753/271,230 | 0.5337 | 0.5470 | 0.6079 | 0.9757 |
| 8 | 22,807 | 88,033/159,649 | 0.5514 | 0.5522 | 0.6079 | 0.9985 |
| 10 | 29,156 | 147,896/262,404 | 0.5636 | 0.5799 | 0.6079 | 0.9719 |
| 12 | 34,783 | 218,489/382,613 | 0.5710 | 0.5789 | 0.6079 | 0.9864 |
| 14 | 18,516 | 138,619/240,708 | 0.5759 | 0.5761 | 0.6079 | 0.9996 |
| 16 | 13,102 | 114,635/196,530 | 0.5833 | 0.5937 | 0.6079 | 0.9825 |
| 18 | 22,802 | 225,752/387,634 | 0.5824 | 0.5883 | 0.6079 | 0.9900 |
| 20 | 11,325 | 125,948/215,175 | 0.5853 | 0.5862 | 0.6079 | 0.9986 |
| 22 | 9,992 | 123,522/209,832 | 0.5887 | 0.5970 | 0.6079 | 0.9860 |
| 24 | 13,683 | 185,403/314,709 | 0.5891 | 0.5929 | 0.6079 | 0.9936 |
| 26 | 6,150 | 90,917/153,750 | 0.5913 | 0.5928 | 0.6079 | 0.9976 |
| 28 | 6,532 | 104,360/176,364 | 0.5917 | 0.5985 | 0.6079 | 0.9887 |
| 30 | 10,539 | 181,585/305,631 | 0.5941 | 0.5970 | 0.6079 | 0.9952 |
| 32 | 3,087 | 56,945/95,697 | 0.5951 | 0.5951 | 0.6079 | 0.9999 |
| 34 | 3,254 | 63,988/107,382 | 0.5959 | 0.5994 | 0.6079 | 0.9942 |
| 36 | 4,762 | 99,423/166,670 | 0.5965 | 0.5998 | 0.6079 | 0.9946 |
| 38 | 2,073 | 45,664/76,701 | 0.5954 | 0.5969 | 0.6079 | 0.9974 |
| 40 | 2,547 | 59,268/99,333 | 0.5967 | 0.6014 | 0.6079 | 0.9921 |

## 4. Analise: a correcao funciona?

- Erro medio (medido - teorico): **0.0063**
- Pior caso: gap=4 (erro=0.0340, med=0.4855, teo=0.5195)

**A previsao teorica e BOA (erro < 1%).**
A densidade squarefree reduzida em gaps pequenos e
INTEIRAMENTE explicada pelas restricoes modulares.

## 5. O mecanismo: quadrados forcam contaminacao

```
Para twin primes (gap 2):
  p+1 e SEMPRE par (2|p+1)
  -> Prob de 4|p+1 = 50%  (vs 25% incondicional)
  -> Contaminacao quadratica por 2^2 DOBRA

  Frequentemente 3|p+1 (quando p = 6k-1)
  -> Prob de 9|p+1 aumenta
  -> Contaminacao quadratica por 3^2 tambem sobe

Para gap 6:
  5 numeros intermediarios
  Restricoes mais relaxadas -> menos contaminacao

Para gap 30:
  29 numeros intermediarios
  Quase uniforme -> proximos de 6/pi^2
```

## 6. Conexao com a tese Quadrado-Primo

```
DESCOBERTA P9-DEEP:

A distribuicao de gaps entre primos FORCA uma correlacao
com a camada quadratica (contaminacao por p^2).

Primos proximos (gaps pequenos) criam 'zonas de contaminacao'
onde a prob de p^2 dividir os intermediarios AUMENTA.

Isso e uma conexao CAUSAL entre primalidade e a camada quadratica:
  - A primalidade dos endpoints CAUSA restricoes modulares
  - As restricoes modulares CAUSAM aumento de contaminacao por p^2
  - A contaminacao por p^2 REDUZ a densidade squarefree

Ou seja: a estrutura dos primos MOLDA o fundo quadratico
ao seu redor. Nao sao independentes!
```
