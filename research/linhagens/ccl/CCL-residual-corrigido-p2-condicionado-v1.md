---
id: CCL-residual-corrigido-p2-condicionado-v1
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/residual_corrigido_p2_condicionado_v1.md`
> - **digest da origem:** `7176f361e5bd3f1b…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: testar_residual_corrigido_p2_condicionado.py

---
# Residual Corrigido p2 Condicionado por Densidade Local

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.  
> Assistencia tecnica: Codex, apenas organizando, validando e documentando a medicao.  
> Versao: `v1`  
> Data: `2026-05-10`

---

## Validacao computacional

Arquivo de validacao:

```text
../../codigos/testar_residual_corrigido_p2_condicionado.py
```

Relatorio gerado:

```text
../../resultados/residual_corrigido_p2_condicionado_2026-05-10.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/testar_residual_corrigido_p2_condicionado.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Pergunta

A pergunta desta etapa foi:

```text
depois de remover a resposta p2 prevista,
o residual dos primos fica mais estavel quando condicionado
pela densidade local de primos?
```

O objetivo foi testar a ideia de zonas locais:

```text
primos proximos criam regioes de contaminacao quadratica;
talvez o residual corrigido dependa da densidade local de primos.
```

---

## Protocolo

| parametro | valor |
|---|---:|
| limite | 30.000.000 |
| corte | 24.000 |
| sub-bloco | 300.000 |
| sub-blocos | 100 |
| dominios | `Q210`, `Q2310`, `Q30030` |
| condicionamento | tercis de densidade local de primos |
| residual | `dist(primos) - dist(squarefree_compostos)` corrigido por `p2` |

Cada dominio foi dividido em tres faixas:

```text
baixa densidade local;
media densidade local;
alta densidade local.
```

Depois, a estabilidade foi medida de duas formas:

1. contra o vetor global do dominio;
2. contra o vetor agregado da faixa de densidade local.

---

## Resultado central

| dominio | cos global | dist global | amp global | cos condicionado | dist condicionada | ganho cos | ganho dist | dist alta-baixa | cos alta-baixa |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `Q210` | 0.008712 | 0.005039 | 0.000062 | 0.077053 | 0.005018 | 0.068341 | 0.000021 | 0.000281 | 0.230246 |
| `Q2310` | 0.041732 | 0.015638 | 0.000622 | 0.107385 | 0.015560 | 0.065653 | 0.000078 | 0.002502 | -0.000040 |
| `Q30030` | 0.056733 | 0.041587 | 0.002472 | 0.127403 | 0.041319 | 0.070670 | 0.000268 | 0.007913 | -0.137901 |

---

## Resultado 1: o condicionamento melhora pouco

O cosseno medio melhorou nos tres dominios:

```text
Q210:   0.008712 -> 0.077053
Q2310:  0.041732 -> 0.107385
Q30030: 0.056733 -> 0.127403
```

Mas os valores finais continuam baixos. Um residual estavel deveria manter alinhamento consistente entre sub-blocos e faixa local; aqui o alinhamento continua fraco.

A distancia media caiu pouco:

```text
Q210:   ganho dist = 0.000021
Q2310:  ganho dist = 0.000078
Q30030: ganho dist = 0.000268
```

Leitura:

```text
a densidade local de primos ajuda, mas nao explica a instabilidade.
```

---

## Resultado 2: Q2310 mostra diferenca alta-baixa, mas sem alinhamento

Em `Q2310`, a distancia entre faixas alta e baixa foi:

```text
dist alta-baixa = 0.002502
cos alta-baixa = -0.000040
```

Isso indica que as zonas de densidade diferente mudam a forma do residual, mas nao formam uma direcao comum estavel.

Leitura:

```text
existe efeito local mensuravel,
mas ele nao vira assinatura estavel dos primos.
```

---

## Resultado 3: Q30030 amplia o efeito local, mas tambem a variacao

Em `Q30030`:

```text
dist alta-baixa = 0.007913
cos alta-baixa = -0.137901
```

O dominio amplia a diferenca entre zonas, mas o sinal entre faixas fica desalinhado.

Isso reforca a decisao anterior:

```text
Q30030 e lupa local;
Q30030 nao deve virar dominio-base nesta escala.
```

---

## Resultado 4: Q210 e controle compacto

Em `Q210`, a distancia alta-baixa foi pequena:

```text
dist alta-baixa = 0.000281
cos alta-baixa = 0.230246
```

Isso confirma o papel de `Q210` como controle compacto: ele suaviza a microestrutura e reduz a diferenca entre zonas.

---

## Decisao

O condicionamento por densidade local nao revelou estabilidade forte do residual corrigido.

A decisao fica:

```text
1. A resposta p2 continua validada como fundo previsivel.
2. O residual corrigido global nao e estavel.
3. O residual condicionado por densidade local melhora pouco.
4. A densidade local sozinha nao explica o residual restante.
```

---

## Impacto para a pesquisa

Esta etapa descarta uma explicacao simples:

```text
o residual corrigido nao fica estavel apenas separando regioes
por densidade local de primos.
```

Isso significa que a ideia de zonas de contaminacao quadratica deve ser mantida para o fundo `p2`, mas a assinatura especifica dos primos precisa de outro condicionador.

Os candidatos mais coerentes com o estado atual sao:

```text
1. distancia ao primo anterior/proximo;
2. gap local;
3. fase dentro da roda Q2310;
4. sobreposicao de zonas p^2 proximas;
5. curvatura local da densidade de primos entre sub-blocos.
```

---

## Proxima frente

Testar condicionamento por gaps locais:

```text
para cada sub-bloco:
  medir gap medio;
  medir gap mediano;
  medir densidade de pares proximos;
  agrupar residual corrigido por tercis de gap;
  comparar com o condicionamento por densidade.
```

Se a hipotese de zonas proximas for correta, gaps locais devem ser um condicionador mais especifico que densidade bruta.

---

## Conclusao

O teste local foi util, mas nao encontrou assinatura estavel.

Resultado final:

```text
densidade local melhora pouco o alinhamento;
o residual corrigido continua instavel;
Q2310 segue como dominio-base;
o proximo condicionador deve usar gaps locais, nao apenas densidade.
```
