---
id: CCL-fronteira-m30030-cofactor-v1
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/fronteira_m30030_cofactor_v1.md`
> - **digest da origem:** `c2156c2f46e445a3…`
> - **o original declara:** *"Status:"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: testar_fronteira_m30030_cofactor.py

---
# Fronteira Quadratica do Cofactor em M30030

> Autoria da pesquisa: Guilherme Farias Lima.  
> Assistencia tecnica: Codex, apenas organizando, testando e documentando a hipotese.  
> Versao: `v1`  
> Data: `2026-05-09`

---

## Validacao computacional

Arquivo de validacao:

```text
codigos/testar_fronteira_m30030_cofactor.py
```

Relatorio gerado:

```text
resultados/fronteira_m30030_cofactor_2026-05-09.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/testar_fronteira_m30030_cofactor.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Pergunta

A frente anterior mostrou que, em `M2310`, a projecao:

```text
q^2 mod M
```

cria uma fronteira quase binaria:

```text
classe 1:
  ancora herdada, contem todos os Omega=1;

classes != 1:
  classes proprias, puras para Omega=2 nas janelas testadas.
```

A pergunta desta versao:

> Essa fronteira permanece em `M30030`, e o ganho de resolucao compensa a perda de suporte?

---

## Cardinalidade

| M | phi(M) | classes `q^2` | classes proprias | raizes por classe |
|---:|---:|---:|---:|---:|
| 2310 | 480 | 30 | 29 | 16 |
| 30030 | 5760 | 180 | 179 | 32 |

Ao passar de `M2310` para `M30030`:

```text
classes quadraticas: 30 -> 180
classes proprias:    29 -> 179
```

Portanto, a resolucao aumenta `6x`.

---

## Fronteira derivada `q^2 mod M`

| M | janela | classe 1 share Omega=2 | Omega=2 fora classe 1 | Omega=1 na classe 1 | classes proprias | suporte medio proprio | suporte mediano proprio | suporte minimo proprio |
|---:|---|---:|---:|---:|---:|---:|---:|---:|
| 2310 | `X=200` | 0.018423 | 0.965747 | 1.000000 | 29 | 9848.62 | 9915 | 8473 |
| 2310 | `200^3..220^3` | 0.022803 | 0.965070 | 1.000000 | 29 | 3667.97 | 3675 | 3333 |
| 2310 | `220^3..240^3` | 0.021645 | 0.966504 | 1.000000 | 29 | 4284.31 | 4285 | 3840 |
| 2310 | `240^3..250^3` | 0.021827 | 0.966798 | 1.000000 | 29 | 2443.97 | 2444 | 2228 |
| 30030 | `X=200` | 0.003651 | 0.993312 | 1.000000 | 179 | 1641.13 | 1644 | 511 |
| 30030 | `200^3..220^3` | 0.004183 | 0.993713 | 1.000000 | 179 | 611.89 | 619 | 338 |
| 30030 | `220^3..240^3` | 0.004221 | 0.993582 | 1.000000 | 179 | 713.55 | 715 | 430 |
| 30030 | `240^3..250^3` | 0.004636 | 0.993070 | 1.000000 | 179 | 406.71 | 408 | 262 |

Leitura:

- A fronteira `classe 1` contra `classes != 1` permanece em `M30030`.
- `M30030` reduz a impureza da classe `1` de cerca de `2%` para cerca de `0.4%`.
- `M30030` aumenta a captura de `Omega=2` fora da classe `1` de cerca de `96.6%` para cerca de `99.3%`.
- A perda de suporte e clara: no menor teste externo, o suporte minimo proprio cai de `2228` em `M2310` para `262` em `M30030`.

---

## Suporte agregado da fronteira

| M | janela | classes proprias | >=20 | >=100 | >=500 | >=1000 |
|---:|---|---:|---:|---:|---:|---:|
| 2310 | `X=200` | 29 | 29 | 29 | 29 | 29 |
| 2310 | `200^3..220^3` | 29 | 29 | 29 | 29 | 29 |
| 2310 | `220^3..240^3` | 29 | 29 | 29 | 29 | 29 |
| 2310 | `240^3..250^3` | 29 | 29 | 29 | 29 | 29 |
| 30030 | `X=200` | 179 | 179 | 179 | 179 | 175 |
| 30030 | `200^3..220^3` | 179 | 179 | 179 | 152 | 0 |
| 30030 | `220^3..240^3` | 179 | 179 | 179 | 173 | 1 |
| 30030 | `240^3..250^3` | 179 | 179 | 179 | 15 | 0 |

Leitura:

- Para a fronteira derivada simples, `M30030` ainda tem suporte suficiente em todas as `179` classes proprias acima de `100`.
- Para suportes mais exigentes, `M2310` e mais estavel.
- Em janelas externas menores, `M30030` perde quase todo o suporte acima de `1000`.

---

## Controle completo `quadratico_spf`

O teste tambem mediu o controle completo:

```text
(n^2 mod M, SPF(n) mod M)
```

Melhor ajuste por modulo:

| M | suporte | celulas | media spread | min spread | cobertura media | score |
|---:|---:|---:|---:|---:|---:|---:|
| 2310 | 1 | 10009 | 0.997802 | 0.997117 | 0.990664 | 0.985637 |
| 30030 | 1 | 59342 | 0.999605 | 0.999200 | 0.939433 | 0.938311 |

Estrutura bruta:

| M | celulas brutas | media bruta/celula | mediana bruta |
|---:|---:|---:|---:|
| 2310 | 10009 | 83.47 | 21 |
| 30030 | 59342 | 14.08 | 4 |

Leitura:

- `M30030` melhora o spread local: `0.999605` contra `0.997802`.
- `M30030` perde cobertura: `0.939433` contra `0.990664`.
- `M30030` fragmenta o controle completo: `59342` celulas contra `10009`.
- A mediana de suporte cai de `21` para `4`.
- Pelo score robusto usado nesta frente, `M2310` continua melhor para `quadratico_spf` completo.

---

## Conclusao

A resposta depende do nivel de uso:

```text
Fronteira derivada q^2 mod M:
  M30030 melhora a pureza e a resolucao.

Controle estatistico completo quadratico_spf:
  M30030 fragmenta demais e perde para M2310 no score robusto.
```

Assim:

> `M30030` confirma e fortalece a fronteira conceitual `classe 1` contra `classes != 1`, mas `M2310` segue como melhor controle operacional para `quadratico_spf` nesta escala.

---

## Proxima frente

Usar `M30030` como lente diagnostica, nao como controle final imediato:

- investigar as `179` classes proprias para ver se formam familias projetaveis para `M2310`;
- testar uma hierarquia `M2310 -> M30030`, usando `M2310` como controle e `M30030` apenas para refinar a classe `1`;
- medir se a reducao de impureza da classe `1` melhora modelos focados em remover falsos herdados.
