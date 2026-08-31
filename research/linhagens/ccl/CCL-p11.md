---
id: CCL-p11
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
> - **origem legada:** `obsidian/brain/concluidas/relacao_quadrado_primo/resultados/p11_goldbach_quadratico_2026-05-10.md`
> - **digest da origem:** `eec34989ea10d40a…`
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
# P11: Convolucao Squarefree — Goldbach Quadratico

> Limite: `50,000` | Data: `2026-05-10 13:56`

---

## 1. O que e R_sq(n)?

R_sq(n) = #{(a,b) : a+b=n, a,b >= 1, mu^2(a)=mu^2(b)=1}

Numero de formas de escrever n como soma de dois squarefree.
Analogo do Goldbach para a camada quadratica.

## 2. Primeiros valores

| n | R_sq(n) | R_sq(n)/n | Teorico/n | Tipo |
|---:|---:|---:|---:|---|
| 2 | 1 | 0.5000 | 0.3231 | P |
| 3 | 2 | 0.6667 | 0.3231 | P |
| 4 | 3 | 0.7500 | 0.4847 | N |
| 5 | 2 | 0.4000 | 0.3231 | P |
| 6 | 3 | 0.5000 | 0.3231 | S |
| 7 | 4 | 0.5714 | 0.3231 | P |
| 8 | 6 | 0.7500 | 0.4847 | N |
| 9 | 4 | 0.4444 | 0.3693 | N |
| 10 | 3 | 0.3000 | 0.3231 | S |
| 11 | 4 | 0.3636 | 0.3231 | P |
| 12 | 7 | 0.5833 | 0.4847 | N |
| 13 | 6 | 0.4615 | 0.3231 | P |
| 14 | 5 | 0.3571 | 0.3231 | S |
| 15 | 6 | 0.4000 | 0.3231 | S |
| 16 | 10 | 0.6250 | 0.4847 | N |
| 17 | 8 | 0.4706 | 0.3231 | P |
| 18 | 8 | 0.4444 | 0.3693 | N |
| 19 | 6 | 0.3158 | 0.3231 | P |
| 20 | 11 | 0.5500 | 0.4847 | N |
| 21 | 8 | 0.3810 | 0.3231 | S |
| 22 | 9 | 0.4091 | 0.3231 | S |
| 23 | 8 | 0.3478 | 0.3231 | P |
| 24 | 14 | 0.5833 | 0.4847 | N |
| 25 | 10 | 0.4000 | 0.3372 | N |
| 26 | 9 | 0.3462 | 0.3231 | S |
| 27 | 10 | 0.3704 | 0.3693 | N |
| 28 | 13 | 0.4643 | 0.4847 | N |
| 29 | 10 | 0.3448 | 0.3231 | P |
| 30 | 9 | 0.3000 | 0.3231 | S |

## 3. R_sq(n)/n por tipo de n

Constante esperada (naive): (6/pi^2)^2 = 0.369575
Constante corrigida: prod_p(1-2/p^2) = 0.323117

| Tipo | N | Media R_sq/n | Min | Max |
|---|---:|---:|---:|---:|
| primo | 5,129 | **0.322980** | 0.2835 | 0.4706 |
| sqfree_comp | 25,266 | **0.322778** | 0.2545 | 0.4091 |
| non_sqfree | 19,596 | **0.442626** | 0.3085 | 0.6250 |
| par | 24,996 | **0.410839** | 0.3000 | 0.6250 |
| impar | 24,995 | **0.328715** | 0.2545 | 0.4706 |

## 4. Oscilacao modular

### mod 2
| r | Media R_sq/n |
|---:|---:|
| 0 | 0.410792 |
| 1 | 0.328662 |

### mod 4
| r | Media R_sq/n |
|---:|---:|
| 0 | 0.492967 |
| 1 | 0.329056 |
| 2 | 0.328610 |
| 3 | 0.328267 |

### mod 6
| r | Media R_sq/n |
|---:|---:|
| 0 | 0.423591 |
| 1 | 0.323430 |
| 2 | 0.404186 |
| 3 | 0.338930 |
| 4 | 0.404598 |
| 5 | 0.323625 |

### mod 12
| r | Media R_sq/n |
|---:|---:|
| 0 | 0.508324 |
| 1 | 0.323552 |
| 2 | 0.323149 |
| 3 | 0.338195 |
| 4 | 0.485378 |
| 5 | 0.323952 |
| 6 | 0.338878 |
| 7 | 0.323309 |
| 8 | 0.485204 |
| 9 | 0.339665 |
| 10 | 0.323799 |
| 11 | 0.323299 |

## 5. Verificacao do modelo teorico

| n | R_sq medido | R_sq teorico | Ratio |
|---:|---:|---:|---:|
| 100 | 50 | 51 | 0.9886 |
| 500 | 254 | 253 | 1.0045 |
| 1,000 | 506 | 506 | 1.0005 |
| 2,000 | 1,006 | 1011 | 0.9946 |
| 5,000 | 2,530 | 2529 | 1.0005 |
| 10,000 | 5,054 | 5057 | 0.9993 |
| 20,000 | 10,102 | 10115 | 0.9987 |
| 50,000 | 25,264 | 25287 | 0.9991 |

## 6. Conexao com a pesquisa Quadrado-Primo

```
A constante base de R_sq(n)/n NAO e (6/pi^2)^2 = 0.369575.
E sim prod_p(1 - 2/p^2) = 0.323117.

Diferenca:
  (6/pi^2)^2 = prod_p (1-1/p^2)^2 = prod_p (1 - 2/p^2 + 1/p^4)
  prod(1-2/p^2) = prod_p (1 - 2/p^2)

  A diferenca e prod_p 1/(1 + 1/p^4 / (1-2/p^2))
  ~ prod_p (1 - 1/p^4) (correcao QUARTICA).

  Ou seja: R_sq(n)/n ~ (6/pi^2)^2 * prod_p 1/(1 + 1/(p^4-2p^2))

  A convolucao squarefree REMOVE a independencia:
  se a e contaminado por p^2, n-a NAO pode ser contaminado
  pelo mesmo p^2 (a menos que p^2 | n).

  Essa ANTI-CORRELACAO e a assinatura da camada quadratica
  na estrutura aditiva dos inteiros.
```
