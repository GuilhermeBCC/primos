---
id: CCL-residual-corrigido-p2-v1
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/residual_corrigido_p2_v1.md`
> - **digest da origem:** `74a443e9d559a44c…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: testar_residual_corrigido_p2.py

---
# Residual Corrigido pela Resposta Quadratica p2

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.  
> Assistencia tecnica: Codex, apenas organizando, validando e documentando a medicao.  
> Versao: `v1`  
> Data: `2026-05-10`

---

## Validacao computacional

Arquivo de validacao:

```text
../../codigos/testar_residual_corrigido_p2.py
```

Relatorio gerado:

```text
../../resultados/residual_corrigido_p2_2026-05-10.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/testar_residual_corrigido_p2.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Pergunta

A pergunta desta etapa foi:

```text
depois de remover a resposta previsivel da camada p^2,
ainda existe residual estavel especifico dos primos?
```

Foram testados dois residuos:

```text
residual_p2_corrigido = nao_squarefree_observado - resposta_p2_prevista
```

e:

```text
residual_primo_corrigido =
  residual_primo_bruto - alpha * resposta_p2_centrada
```

onde:

```text
residual_primo_bruto = dist(primos) - dist(squarefree_compostos)
```

O parametro `alpha` mede quanto do residual dos primos fica alinhado a forma da resposta `p^2` prevista.

---

## Protocolo

| parametro | valor |
|---|---:|
| limite | 30.000.000 |
| corte | 24.000 |
| bloco | 3.000.000 |
| janelas | 10 |
| dominios | `Q210`, `Q2310`, `Q30030` |
| correcao | resposta modular `p^2` prevista |
| criterio de estabilidade | cosseno medio alto e distancia menor que amplitude acumulada |

---

## Resultado central

| dominio | alpha p2 | alinhamento p2 | share norma explicado | amp primo bruto | dist bruto | cos bruto | amp primo corrigido | dist corrigido | cos corrigido | amp p2 corrigido | cos p2 corrigido |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `Q210` | -0.124430 | -0.913502 | 0.593165 | 0.000163 | 0.001153 | 0.142559 | 0.000062 | 0.001165 | 0.058855 | 0.000030062 | 0.784980 |
| `Q2310` | -0.147549 | -0.273711 | 0.038188 | 0.000641 | 0.003592 | 0.175362 | 0.000622 | 0.003681 | 0.164065 | 0.000022394 | 0.458708 |
| `Q30030` | 0.018247 | 0.047969 | 0.001151 | 0.002463 | 0.010903 | 0.216685 | 0.002472 | 0.010873 | 0.216721 | 0.000038460 | 0.470262 |

---

## Resultado 1: nao sobra residual estavel dos primos

O residual dos primos corrigido nao passou no criterio de estabilidade em nenhum dominio.

Resumo:

```text
Q210:
  cos corrigido = 0.058855
  distancia/amplitude = 0.001165 / 0.000062

Q2310:
  cos corrigido = 0.164065
  distancia/amplitude = 0.003681 / 0.000622

Q30030:
  cos corrigido = 0.216721
  distancia/amplitude = 0.010873 / 0.002472
```

Em todos os casos, a distancia media das janelas ao vetor acumulado ficou maior que a amplitude acumulada do residual. Isso indica que o sinal restante muda mais entre janelas do que sustenta uma assinatura fixa.

Leitura:

```text
na escala testada, nao ha residual estavel forte especifico dos primos
depois de controlar a resposta quadratica p^2.
```

---

## Resultado 2: Q210 tinha componente p2 alinhado, mas isso nao vira assinatura dos primos

Em `Q210`, a resposta `p^2` explicou parte relevante da norma do residual bruto:

```text
share norma explicado = 0.593165
alinhamento p2 = -0.913502
```

Depois da correcao, a amplitude acumulada caiu:

```text
amp primo bruto = 0.000163
amp primo corrigido = 0.000062
```

Mas a estabilidade tambem piorou:

```text
cos bruto = 0.142559
cos corrigido = 0.058855
```

Isso mostra que `Q210` absorve parte do fundo quadratico, mas nao revela uma assinatura estavel dos primos.

---

## Resultado 3: Q2310 preserva o papel de dominio-base, mas o residual corrigido ainda e fraco

Em `Q2310`, a correcao por `p^2` quase nao reduziu o residual:

```text
amp bruto = 0.000641
amp corrigido = 0.000622
share norma explicado = 0.038188
```

O cosseno corrigido ficou baixo:

```text
cos corrigido = 0.164065
```

Leitura:

```text
Q2310 continua sendo dominio-base para controle do fundo,
mas o residual especifico dos primos ainda nao e estavel.
```

---

## Resultado 4: Q30030 amplia o residual, mas tambem amplia variacao

Em `Q30030`, a amplitude e maior:

```text
amp primo corrigido = 0.002472
```

Mas a distancia media tambem cresce:

```text
dist corrigido = 0.010873
```

Isso reforca a decisao anterior:

```text
Q30030 amplia microestrutura,
mas nao deve ser promovido a dominio-base nesta escala.
```

---

## Decisao

A linha do residual corrigido nao deve ser priorizada como assinatura primaria dos primos neste momento.

A decisao fica:

```text
1. A resposta p^2 e real e previsivel na massa.
2. O residual p2 corrigido fica pequeno.
3. O residual dos primos, depois da correcao, nao fica estavel.
4. Q2310 continua sendo dominio-base, mas nao revelou assinatura final.
```

---

## Impacto para a pesquisa

Esta validacao melhora a higiene da pesquisa:

```text
antes de procurar assinatura dos primos,
descontar o fundo quadratico previsivel.
```

Depois desse desconto, o que sobra nao mostrou estabilidade suficiente em `Q210`, `Q2310` ou `Q30030`.

Assim, a pesquisa por dominio natural deve mudar a pergunta:

```text
em vez de procurar residual puro em Q_M,
procurar operadores ou janelas onde o residual corrigido ganhe estabilidade.
```

---

## Proxima frente

O proximo teste recomendado e condicionar o residual corrigido por escala local:

```text
1. dividir cada janela por sub-blocos;
2. medir densidade local de primos;
3. testar se o residual corrigido estabiliza quando condicionado por densidade local;
4. comparar Q210, Q2310 e Q30030.
```

Isso testa a hipotese de "primos proximos criam zonas" de forma mais local do que a janela inteira de 3.000.000.

---

## Conclusao

O residual corrigido foi testado e nao revelou assinatura estavel forte dos primos nesta escala.

O resultado mais importante e:

```text
a resposta quadratica p^2 deve ser descontada;
depois do desconto, o residual natural dos primos ainda fica instavel;
Q2310 permanece o dominio de equilibrio, mas a proxima busca precisa ser local.
```
