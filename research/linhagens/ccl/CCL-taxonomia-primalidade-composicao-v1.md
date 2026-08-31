---
id: CCL-taxonomia-primalidade-composicao-v1
tipo_documento: formal.definicoes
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/00_taxonomia/taxonomia_primalidade_composicao_v1.md`
> - **digest da origem:** `c47dc76ae3715d6c…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `definicao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_taxonomia_primalidade_composicao.py, comparativo_natureza_primos_beta.py, comparativo_dominios_com_cubica_beta.py

---
# Taxonomia V1 — Domínios de Primalidade e Composição

> Autoria da pesquisa: Guilherme Farias Lima.
> Validação: `codigos/validar_taxonomia_primalidade_composicao.py`

---

## 1. Problema

A frente de domínios primoriais amplos mostrou sinais fortes em domínios como `M210 quadratico_spf`.

Esses sinais, porém, usam `SPF` ou cofactor. Portanto eles revelam a organização dos compostos dentro do vazio primorial. Eles não devem ser confundidos com domínios intrínsecos capazes de selecionar primos antes de fatorar ou crivar.

Esta taxonomia separa três classes:

1. domínios de primalidade;
2. domínios de composição;
3. domínios mistos.

---

## 2. Domínios de primalidade

Domínios de primalidade usam apenas informações intrínsecas de `n`, sem consultar fatoração:

- `n mod M`;
- `(n mod M)^2 mod M`;
- `(n mod M)^3 mod M`;
- assinaturas de potência como `(r^2, r^3)`;
- extensões `2`-ádicas como `n mod 16`, `n mod 32`;
- Giro × Casa sem `SPF`.

No holdout `[2, 5M] -> [5M+1, 10M]`, restrito a candidatos coprimos a `2310`, esses domínios apresentaram spreads muito pequenos.

Exemplos:

| domínio intrínseco | spread |
|---|---:|
| `2adico32` | 0.000764 |
| `M210 quadratico` | 0.000504 |
| `M30 cubico_2adico16` | 0.000479 |
| `M210 cubico` | 0.000090 |

Interpretação:

> Os domínios intrínsecos revelam simetria e equidistribuição dos primos. Até `10M`, eles não funcionam como seletores fortes de primalidade.

---

## 3. Domínios de composição

Domínios de composição usam informações sobre fatores:

- `SPF mod M`;
- cofactor `n/SPF(n)`;
- par `(SPF mod M, cofactor mod M)`;
- produto/SPF;
- classe quadrática ou cúbica condicionada por `SPF`.

Esses domínios apresentaram spreads grandes no mesmo estilo de holdout.

Exemplos:

| domínio de composição | spread |
|---|---:|
| `M210 quadratico_spf` | 0.579646 |
| `M210 cubico_spf` | 0.451886 |
| `M210 produto` | 0.346865 |
| `M2310 quadratico_spf` | 0.304740 |

Interpretação:

> Os domínios de composição revelam como os compostos sobreviventes se organizam dentro do vazio primorial. Eles são fortes para semiprimos e fatoração, mas dependem de informação de fatoração.

---

## 4. Domínios mistos

Domínios mistos usam geometria intrínseca para organizar informação de composição:

- `quadratico_spf`;
- `cubico_spf`;
- `classe de potência × SPF`;
- `Giro × Casa × SPF`;
- score composto com componentes geométricos e fatoriais.

O melhor domínio misto atual é:

```text
M210 quadratico_spf
```

Esse domínio combina:

1. compressão quadrática em `M=210`;
2. família do menor fator primo;
3. baixa fragmentação comparada a `M=2310`.

---

## 5. Consequência metodológica

Qualquer novo domínio deve declarar em qual classe entra:

| Classe | Pode usar SPF? | Pergunta que responde |
|---|---:|---|
| primalidade | não | Como os primos se distribuem antes da fatoração? |
| composição | sim | Como os compostos se organizam no vazio primorial? |
| misto | sim, mas condicionado por geometria | Como a geometria primorial organiza os fatores? |

Essa separação evita comparar domínios com capacidades diferentes.

---

## 6. Controle obrigatório atual

Para novos domínios de composição ou mistos:

```text
controle = M210 quadratico_spf
```

Um novo domínio só deve ser considerado avanço se superar esse controle no mesmo universo, mesma janela de treino/teste e mesma regra de cobertura.

Para novos domínios de primalidade:

```text
controle = melhor domínio intrínseco do holdout atual
```

No relatório atual, esse controle provisório é:

```text
2adico32
```

com spread `0.000764`. Esse valor é pequeno, então avanços devem ser avaliados com janelas múltiplas para evitar ruído.

---

## 7. Validação

Esta taxonomia é sustentada por:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/comparativo_natureza_primos_beta.py 10000000 5000000
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/comparativo_dominios_com_cubica_beta.py 10000000 5000000
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/validar_taxonomia_primalidade_composicao.py
```

Critério validado:

```text
melhor spread de composição / melhor spread intrínseco > 100
```

No estado atual:

```text
0.579646 / 0.000764 = 758.70
```

Isso confirma que os dois grupos medem fenômenos diferentes.

