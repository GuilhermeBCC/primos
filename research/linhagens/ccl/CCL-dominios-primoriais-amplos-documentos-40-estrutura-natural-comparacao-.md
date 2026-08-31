---
id: CCL-dominios-primoriais-amplos-documentos-40-estrutura-natural-comparacao-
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/comparacao_relaxamento_squarefree_q210_q2310_q30030_v1.md`
> - **digest da origem:** `c641bda10cd5db52…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: comparar_relaxamento_squarefree_q210_q2310_q30030.py

---
# Comparacao do Relaxamento Squarefree em Q210, Q2310 e Q30030

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.  
> Assistencia tecnica: Codex, apenas organizando, validando e documentando a medicao.  
> Versao: `v1`  
> Data: `2026-05-10`

---

## Validacao computacional

Arquivo de validacao:

```text
../../codigos/comparar_relaxamento_squarefree_q210_q2310_q30030.py
```

Relatorio gerado:

```text
../../resultados/comparacao_relaxamento_squarefree_q210_q2310_q30030_2026-05-10.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/comparar_relaxamento_squarefree_q210_q2310_q30030.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Pergunta

A pergunta desta medicao foi:

```text
entre Q210, Q2310 e Q30030, qual dominio deixa o fundo squarefree mais regular
e qual dominio revela melhor o residual dos primos contra squarefree compostos?
```

O teste manteve a mesma metodologia do documento `relaxamento_squarefree_q2310_v1.md`, mas projetou a populacao em tres dominios quadraticos:

```text
Q210, Q2310, Q30030.
```

---

## Protocolo

| parametro | valor |
|---|---:|
| limite | 60.000.000 |
| corte | 24.000 |
| bloco | 3.000.000 |
| janelas | 20 |
| populacao | `U_M` |
| separacao | primos, squarefree compostos, nao-squarefree |
| metrica | distancia TV entre distribuicoes nas classes `Q_M` |

Cada dominio mede:

1. densidade squarefree em `U_M`;
2. distancia do fundo squarefree ao esperado em `Q_M`;
3. contraste `primos` contra `squarefree compostos`;
4. estabilidade do residual `primos - squarefree compostos` por bloco.

---

## Resultado central

| dominio | classes Q | dens sq esperada | dens sq media | erro dens | sq all vs esperado | primo vs sq comp | residual TV | dist residual media | cos residual medio |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `Q210` | 6 | 0.969675390 | 0.969675535 | 0.000000145 | 0.000038 | 0.001196 | 0.000098 | 0.001200 | 0.062640 |
| `Q2310` | 30 | 0.977756019 | 0.977755500 | 0.000000519 | 0.000148 | 0.003816 | 0.000553 | 0.003754 | 0.133738 |
| `Q30030` | 180 | 0.983575995 | 0.983576424 | 0.000000429 | 0.000635 | 0.011696 | 0.001768 | 0.011561 | 0.150655 |

---

## Resultado 1: Q210 e o fundo mais regular

`Q210` teve o menor erro de densidade squarefree:

```text
erro medio Q210 = 0.000000145
```

Tambem teve o menor desvio da camada squarefree total contra o esperado:

```text
sq all vs esperado Q210 = 0.000038
```

Isso mostra que `Q210` e muito bom como controle de fundo. A razao operacional e que ele comprime a estrutura em apenas 6 classes quadraticas. Essa compressao remove grande parte da geometria fina e deixa a camada squarefree muito lisa.

Leitura:

```text
Q210 = controle de fundo.
```

---

## Resultado 2: Q30030 amplia o contraste bruto

`Q30030` teve o maior contraste entre primos e squarefree compostos:

```text
primo vs sq comp Q30030 = 0.011696
```

O residual acumulado tambem cresceu:

```text
residual TV Q30030 = 0.001768
```

Isso confirma o papel de lupa local. A resolucao de 180 classes quadraticas amplia micro-assinaturas que ficam comprimidas em `Q210` e parcialmente visiveis em `Q2310`.

O custo aparece na estabilidade:

```text
distancia residual media Q30030 = 0.011561
```

Ou seja, o contraste bruto cresce junto com a fragmentacao.

Leitura:

```text
Q30030 = lupa local.
```

---

## Resultado 3: Q2310 e o melhor equilibrio

`Q2310` nao foi o fundo mais liso e nao teve o maior contraste bruto. Mesmo assim, foi o melhor no criterio composto:

```text
contraste / penalidade de estabilidade
```

Resultado:

| dominio | contraste/estabilidade |
|---|---:|
| `Q210` | 0.996937 |
| `Q2310` | 1.016426 |
| `Q30030` | 1.011673 |

Essa medida penaliza o contraste que aparece apenas como variacao instavel entre blocos. Nesse criterio, `Q2310` fica acima de `Q30030`.

Leitura:

```text
Q2310 = dominio-base de equilibrio.
```

---

## Hierarquia atual dos dominios naturais

A medicao sugere a seguinte hierarquia:

| papel | dominio | motivo |
|---|---|---|
| controle de fundo | `Q210` | menor erro e menor desvio squarefree |
| dominio-base | `Q2310` | melhor equilibrio entre resolucao, fundo e estabilidade |
| lupa local | `Q30030` | maior contraste bruto, mas com mais fragmentacao |

Essa hierarquia melhora a decisao anterior:

```text
Q2310 continua como tela principal,
Q210 vira controle de fundo,
Q30030 continua como lupa.
```

---

## Impacto para a pesquisa

O resultado evita escolher o dominio apenas por contraste bruto.

Se a pesquisa buscar fundo natural, `Q210` parece melhor.  
Se buscar micro-assinaturas, `Q30030` parece melhor.  
Se buscar a natureza dos primos com equilibrio entre fundo, resolucao e estabilidade, `Q2310` continua melhor.

Assim, a frente deve usar:

```text
Q210  -> baseline de fundo;
Q2310 -> dominio principal;
Q30030 -> refinamento local.
```

---

## Proxima frente

Cruzar essa hierarquia com os dominios mistos:

```text
M2310 quadratico_spf
M2310 q2 cofactor
M30030 q2 cofactor
```

Mas com a regra:

```text
sempre separar primos, squarefree compostos e nao-squarefree antes de interpretar qualquer ganho.
```

Assim, a pesquisa consegue distinguir:

1. ganho que vem do fundo squarefree;
2. ganho que vem da contaminacao nao-squarefree;
3. residual especifico dos primos;
4. estrutura de composicao/fatoracao capturada por `SPF` e cofactor.

---

## Conclusao

A comparacao confirma uma divisao de funcoes:

```text
Q210 e o controle mais limpo do fundo;
Q2310 e o melhor dominio-base;
Q30030 e a lupa local.
```

Portanto, a prioridade natural nao deve migrar para `Q30030` apenas pelo contraste bruto, nem para `Q210` apenas pela regularidade. A escolha mais produtiva continua sendo `Q2310`, com `Q210` e `Q30030` usados como controles laterais.
