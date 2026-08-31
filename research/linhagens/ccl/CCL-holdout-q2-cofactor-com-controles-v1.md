---
id: CCL-holdout-q2-cofactor-com-controles-v1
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/holdout_q2_cofactor_com_controles_v1.md`
> - **digest da origem:** `c1efe47cfb66367f…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: holdout_q2_cofactor_com_controles.py

---
# Holdout M2310 q2 Cofactor com Controles Naturais

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.  
> Assistencia tecnica: Codex, apenas organizando, validando e documentando a medicao.  
> Versao: `v1`  
> Data: `2026-05-10`

---

## Validacao computacional

Arquivo de validacao:

```text
../../codigos/holdout_q2_cofactor_com_controles.py
```

Relatorio gerado:

```text
../../resultados/holdout_q2_cofactor_com_controles_2026-05-10.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/holdout_q2_cofactor_com_controles.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Pergunta

A pergunta desta etapa foi:

```text
um ranking treinado por celulas de q2 cofactor em uma janela
generaliza para janelas externas?
```

E a pergunta de controle foi:

```text
o ganho vem de uma assinatura distribuida dos primos
ou da classe 1 causada por SPF(n)=n?
```

---

## Protocolo

| parametro | valor |
|---|---:|
| limite | 10.000.000 |
| corte | 24.000 |
| janela | 1.000.000 |
| treino | 24.000..1.024.000 |
| testes externos | 9 |
| rotulo | primo contra squarefree composto |
| avaliacao | top 10% contra bottom 10% pelo score treinado |

Dominios testados:

```text
Q210 natural;
Q2310 natural;
M2310 q2 cofactor;
M30030 q2 cofactor.
```

---

## Resultado central

| dominio | celulas treino | baseline treino | baseline teste | top 10% | bottom 10% | spread medio | min spread | inversoes |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `Q210 natural` | 6 | 0.350101 | 0.293671 | 0.293742 | 0.293425 | 0.000317 | -0.001551 | 4 |
| `Q2310 natural` | 30 | 0.381926 | 0.320368 | 0.319527 | 0.321157 | -0.001630 | -0.006444 | 6 |
| `M2310 q2 cofactor` | 30 | 0.381926 | 0.320368 | 0.933316 | 0.000000 | 0.933316 | 0.928759 | 0 |
| `M30030 q2 cofactor` | 180 | 0.411313 | 0.345012 | 0.988905 | 0.000000 | 0.988905 | 0.988235 | 0 |

---

## Resultado 1: controles naturais nao generalizam como classificador

Os controles naturais ficaram perto de zero:

```text
Q210  spread medio = 0.000317
Q2310 spread medio = -0.001630
```

Ambos tiveram inversoes:

```text
Q210  inversoes = 4/9
Q2310 inversoes = 6/9
```

Isso confirma que, nesta formulacao de classificador por celulas, `Q210` e `Q2310` servem como controles de fundo. Eles nao carregam um ranking estavel forte para separar primos de squarefree compostos.

---

## Resultado 2: q2 cofactor generaliza fortemente

Os dominios `q2 cofactor` tiveram spread alto em todas as janelas externas:

```text
M2310 q2 cofactor  spread medio = 0.933316
M30030 q2 cofactor spread medio = 0.988905
```

Nao houve inversoes:

```text
M2310 q2 cofactor  inversoes = 0/9
M30030 q2 cofactor inversoes = 0/9
```

Computacionalmente, o classificador e estavel.

---

## Resultado 3: o ganho esta concentrado na classe 1

Nos testes externos:

| dominio | primos na classe 1 | sq comps na classe 1 | primos fora da classe 1 | sq comps fora da classe 1 | share primos classe 1 | share sq classe 1 |
|---|---:|---:|---:|---:|---:|---:|
| `M2310 q2 cofactor` | 584.314 | 41.645 | 0 | 1.197.705 | 1.000000 | 0.033595 |
| `M30030 q2 cofactor` | 584.314 | 6.544 | 0 | 1.102.542 | 1.000000 | 0.005902 |

Esse resultado define a natureza do sinal:

```text
todos os primos estao na classe 1;
nenhum primo fica fora da classe 1;
a maior parte dos squarefree compostos fica fora da classe 1.
```

Para primo `n`:

```text
SPF(n) = n
cofactor = n / SPF(n) = 1
q2 cofactor = 1^2 mod M = 1
```

Portanto, o ganho e uma identidade composicional criada pelo uso de `SPF`.

---

## Decisao

`q2 cofactor` nao deve ser usado como evidencia de que a estrutura natural pura dos primos foi isolada.

Ele deve ser classificado como:

```text
dominio composicional/fatoracao.
```

A leitura correta fica:

| frente | dominio | papel |
|---|---|---|
| natureza dos primos | `Q210`, `Q2310` | fundo e residual fraco |
| composicao/fatoracao | `M2310 q2 cofactor` | detector estavel de cofactor 1 |
| lupa composicional | `M30030 q2 cofactor` | aumenta pureza da classe 1, com maior fragmentacao |

---

## Impacto para a pesquisa

Esta validacao fecha uma ambiguidade importante.

O ganho forte de `q2 cofactor` e real, estavel e transferivel, mas nao revela a natureza dos primos sem informacao de fatoracao. Ele revela que, uma vez conhecido `SPF`, os primos sao exatamente os casos em que o cofactor e `1`.

Isso desloca `q2 cofactor` para outra frente:

```text
verificacao/composicao/fatoracao assistida por SPF;
nao primalidade natural sem fatoracao.
```

Para a pesquisa por dominios naturais, o caminho continua em:

```text
Q210  -> controle de fundo;
Q2310 -> dominio-base natural;
Q30030 -> lupa local somente apos sinal em Q2310.
```

---

## Proxima frente

Existem dois caminhos separados:

1. **Natureza dos primos sem SPF**

```text
voltar para Q2310 e procurar residual que nao use fatoracao;
usar Q210 como baseline e Q30030 como lupa apenas local.
```

2. **Composicao/fatoracao com SPF**

```text
aplicar q2 cofactor no objetivo de fatoracao/verificacao;
medir se a classe 1 e as classes fora de 1 ajudam a detectar composicao antes de fatorar completamente.
```

---

## Conclusao

O holdout confirma que `M2310 q2 cofactor` e um classificador composicional estavel, mas tambem mostra por que ele nao deve dominar a pesquisa de dominios naturais.

O resultado preserva a separacao:

```text
Q2310 = dominio natural de equilibrio;
q2 cofactor = ferramenta composicional baseada em SPF.
```
