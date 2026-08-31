---
id: CCL-hierarquia-natural-dominios-mistos-v1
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/hierarquia_natural_dominios_mistos_v1.md`
> - **digest da origem:** `8c6bd31d690e4b07…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: cruzar_hierarquia_natural_dominios_mistos.py

---
# Hierarquia Natural Cruzada com Dominios Mistos

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.  
> Assistencia tecnica: Codex, apenas organizando, validando e documentando a medicao.  
> Versao: `v1`  
> Data: `2026-05-10`

---

## Validacao computacional

Arquivo de validacao:

```text
../../codigos/cruzar_hierarquia_natural_dominios_mistos.py
```

Relatorio gerado:

```text
../../resultados/hierarquia_natural_dominios_mistos_2026-05-10.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/cruzar_hierarquia_natural_dominios_mistos.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Pergunta

A pergunta desta etapa foi:

```text
quando cruzamos a hierarquia natural Q210 -> Q2310 -> Q30030 com SPF/cofactor,
o ganho vem do fundo squarefree, da camada nao-squarefree ou da informacao de fatoracao?
```

Isso separa duas frentes:

| frente | dominios | leitura |
|---|---|---|
| natural | `Q210`, `Q2310` | estrutura de fundo sem `SPF` |
| composicional | `quadratico_spf`, `q2 cofactor` | estrutura que usa fator inicial |

---

## Protocolo

| parametro | valor |
|---|---:|
| limite | 10.000.000 |
| corte | 24.000 |
| janela | 1.000.000 |
| camadas | primos, squarefree compostos, nao-squarefree |
| naturais | `Q210 natural`, `Q2310 natural` |
| mistos | `M2310 quadratico_spf`, `M2310 q2 cofactor`, `M30030 q2 cofactor` |

O limite foi mantido em `10.000.000` porque esta validacao exige `SPF(n)` para cada numero. Isso deixa a medicao alinhada com os testes mistos anteriores.

---

## Resultado central

| dominio | celulas | TV primo/sq | TV primo/nao-sq | TV sq/nao-sq | residual TV | dist residual | cos medio | score estavel | mediana suporte |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `Q210 natural` | 6 | 0.000404 | 0.000806 | 0.000518 | 0.000404 | 0.001928 | 0.224680 | 0.209667 | 380038 |
| `Q2310 natural` | 30 | 0.001050 | 0.001817 | 0.001836 | 0.001050 | 0.006234 | 0.168055 | 0.168456 | 69098 |
| `M2310 quadratico_spf` | 10775 | 0.968467 | 0.981158 | 0.423453 | 0.968467 | 0.078500 | 0.998696 | 12.337126 | 34 |
| `M2310 q2 cofactor` | 30 | 0.966437 | 0.965573 | 0.020849 | 0.966437 | 0.005699 | 0.999996 | 169.572910 | 47042 |
| `M30030 q2 cofactor` | 180 | 0.994104 | 0.993826 | 0.054683 | 0.994104 | 0.020534 | 0.999990 | 48.412907 | 6980 |

---

## Resultado 1: os dominios naturais continuam como controle

Os dominios naturais ficaram com contraste pequeno:

```text
Q210  TV primo/sq = 0.000404
Q2310 TV primo/sq = 0.001050
```

Isso confirma que `Q210` e `Q2310` nao estao usando informacao de fatoracao. Eles medem o fundo e o residual natural.

Leitura:

```text
Q210  -> controle de fundo
Q2310 -> dominio-base natural
```

---

## Resultado 2: q2 cofactor separa por informacao de SPF

Nos dominios `q2 cofactor`, a classe `1` ficou com todos os primos:

| dominio | primos na classe 1 | sq comps na classe 1 | nao-sq na classe 1 |
|---|---:|---:|---:|
| `M2310 q2 cofactor` | 1.000000 | 0.033563 | 0.034427 |
| `M30030 q2 cofactor` | 1.000000 | 0.005896 | 0.006174 |

Isso acontece porque, para primo `n`, temos:

```text
SPF(n) = n
cofactor = n / SPF(n) = 1
q2 cofactor = 1^2 mod M = 1
```

Portanto, a separacao e real computacionalmente, mas pertence a uma frente composicional. Ela nao deve ser confundida com uma propriedade revelada apenas pela roda ou pelo dominio quadratico natural.

Leitura:

```text
q2 cofactor = detector composicional baseado em SPF.
```

---

## Resultado 3: M2310 q2 cofactor e melhor que M30030 q2 cofactor em estabilidade

`M30030 q2 cofactor` teve maior contraste bruto:

```text
TV primo/sq M30030 q2 = 0.994104
```

Mas `M2310 q2 cofactor` teve melhor score ajustado pela estabilidade:

| dominio | residual TV | dist residual | score estavel |
|---|---:|---:|---:|
| `M2310 q2 cofactor` | 0.966437 | 0.005699 | 169.572910 |
| `M30030 q2 cofactor` | 0.994104 | 0.020534 | 48.412907 |

Isso preserva a decisao anterior:

```text
M2310 e a escala operacional mais equilibrada;
M30030 amplia, mas fragmenta.
```

---

## Resultado 4: quadratico_spf tem alto contraste, mas suporte fragmentado

`M2310 quadratico_spf` apresentou TV alto:

```text
TV primo/sq = 0.968467
```

Mas usou muitas celulas:

```text
celulas observadas = 10.775
mediana de suporte = 34
```

Esse suporte baixo por celula indica que o dominio pode funcionar como lupa ou classificador local, mas precisa de validação por janelas externas antes de virar regra operacional.

Leitura:

```text
quadratico_spf = informativo, mas fragmentado.
```

---

## Decisao

A hierarquia atual fica:

| papel | dominio | decisao |
|---|---|---|
| controle de fundo | `Q210 natural` | manter como baseline |
| dominio natural principal | `Q2310 natural` | manter como tela de equilibrio |
| composicional principal | `M2310 q2 cofactor` | priorizar para fatoracao/composicao |
| lupa composicional | `M30030 q2 cofactor` | usar apenas depois de sinal em M2310 |
| lupa fragmentada | `M2310 quadratico_spf` | testar com suporte minimo e holdout |

---

## Impacto para a pesquisa

Esta etapa esclarece que existem dois ganhos diferentes:

1. **ganho natural pequeno**, vindo da estrutura `Q210/Q2310`;
2. **ganho composicional grande**, vindo do uso de `SPF/cofactor`.

Isso e importante porque impede que a pesquisa atribua a roda natural um sinal que, na validacao, veio da informacao de fatoracao.

O resultado tambem mostra uma ponte util:

```text
se o objetivo e entender a natureza dos primos:
  usar Q210/Q2310 como fundo e controle;

se o objetivo e separar composicao/fatoracao:
  usar M2310 q2 cofactor como eixo principal.
```

---

## Proxima frente

Treinar por celulas em `M2310 q2 cofactor` e testar em janelas externas:

```text
treino: primeira janela pos-24.000
teste: janelas seguintes
controles: Q210 natural, Q2310 natural
camadas: primos, squarefree compostos, nao-squarefree
```

Essa validacao deve responder se o ganho composicional pode virar um classificador estavel ou se apenas reflete a identidade `SPF(n)=n` dos primos.

---

## Conclusao

O cruzamento confirma a divisao de papeis:

```text
Q210/Q2310 explicam o fundo natural;
M2310 q2 cofactor revela a estrutura composicional;
M30030 q2 cofactor amplia o sinal, mas perde estabilidade;
M2310 quadratico_spf exige controle de suporte.
```

Assim, o melhor caminho agora e manter `Q2310` como dominio natural e abrir uma frente operacional separada para `M2310 q2 cofactor`.
