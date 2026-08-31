---
id: CCL-contribuicao-codex-v1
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
> - **origem legada:** `obsidian/brain/concluidas/relacao_quadrado_primo/contribuicao_codex_v1.md`
> - **digest da origem:** `05cc2876ee668238…`
> - **o original declara:** nada sobre status ou rigor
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_contribuicao_codex_quadrado_primo.py, analisar_compatibilidade_primos_pi2.py

---
# Contribuicao Tecnica — Relacao Quadrado-Primo

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.  
> Contribuicao tecnica do assistente Codex: organizacao, formulacao testavel, validacoes computacionais e sintese operacional.  
> Versao: `v1`  
> Data: `2026-05-09`

---

## Validacao computacional

Arquivo de validacao desta contribuicao:

```text
codigos/validar_contribuicao_codex_quadrado_primo.py
```

Relatorio gerado:

```text
resultados/validacao_contribuicao_codex_quadrado_primo_2026-05-09.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/relacao_quadrado_primo/codigos/validar_contribuicao_codex_quadrado_primo.py
```

Validacao complementar gerada na frente `dominios_primoriais_amplos`:

```text
../dominios_primoriais_amplos/codigos/analisar_compatibilidade_primos_pi2.py
../dominios_primoriais_amplos/resultados/compatibilidade_primos_pi2_2026-05-09.md
```

Observacao de procedencia:

```text
Produto de Euler, funcao de Mobius, densidade squarefree e coprimalidade sao fatos matematicos classicos usados como base.
Nenhuma referencia externa foi verificada nesta sessao porque a regra local proibe browser.
```

---

## 1. Papel desta contribuicao

Esta contribuicao nao reivindica autoria intelectual da teoria. A pesquisa, a direcao e a autoria pertencem a Guilherme Farias Lima.

O papel tecnico do assistente foi:

- separar o que e estrutura natural dos primos do que e estrutura de composicao;
- transformar a intuicao `pi^2/6` em uma hipotese mensuravel;
- criar validacoes computacionais reprodutiveis;
- identificar qual dominio intrinseco melhor equilibra estabilidade, resolucao e suporte;
- propor proximas frentes sem misturar seletor de primalidade com fundo squarefree.

---

## 2. Tese operacional consolidada

A formulacao que ficou mais consistente com os testes e:

```text
pi^2/6 nao seleciona diretamente os primos.
6/pi^2 normaliza o fundo squarefree.
Os primos se estabilizam sobre esse fundo.
```

Isso preserva a tese da relacao Quadrado-Primo, mas evita uma leitura forte demais:

```text
incorreto:
  pi^2/6 descobre os primos diretamente.

mais sustentado:
  pi^2/6 e 6/pi^2 descrevem a primeira camada convergente gerada pelos quadrados dos primos;
  os primos aparecem como camada Omega=1 dentro de um fundo squarefree mais amplo.
```

---

## 3. Por que o quadrado entra primeiro

Na escala linear:

```text
produto_p (1 - 1/p) -> 0
```

A informacao coletiva dos primos colapsa porque a contribuicao linear `1/p` e forte demais.

Na escala quadratica:

```text
produto_p (1 - 1/p^2) = 6/pi^2
```

A contribuicao `1/p^2` e fraca o suficiente para produzir um fundo estavel.

Interpretacao tecnica:

```text
p divide n:
  evento linear, probabilidade 1/p.

p aparece duas vezes, ou p divide dois objetos ao mesmo tempo:
  evento quadratico, probabilidade 1/p^2.
```

Por isso squarefree e coprimalidade compartilham a mesma constante:

```text
squarefree:
  p nao colide consigo mesmo dentro de n.

coprimalidade:
  p nao colide entre a e b.

ambos:
  sobrevivencia a eventos 1/p^2.
```

---

## 4. Validacao numerica do fundo squarefree

Na validacao da frente `dominios_primoriais_amplos`, com limite `10.000.000` e corte `24.000`, foi medido:

| universo | densidade medida | densidade esperada | erro abs |
|---|---:|---:|---:|
| todos | 0.607928929 | 0.607927102 | 0.000001828 |
| `U30` | 0.949889222 | 0.949886097 | 0.000003125 |
| `U210` | 0.969680650 | 0.969675390 | 0.000005260 |
| `U2310` | 0.977762437 | 0.977756019 | 0.000006419 |
| `U30030` | 0.983579630 | 0.983575995 | 0.000003635 |

Leitura:

- No universo inteiro, a densidade squarefree acompanha `6/pi^2`.
- Em rodas primoriais, a densidade squarefree sobe porque os quadrados dos primos da base ja foram removidos.
- Portanto a roda nao elimina apenas multiplos lineares; ela tambem limpa parte do fundo quadratico.

---

## 5. Dominio mais compativel com os primos naturais

Foram testados dominios intrinsecos, sem usar `SPF` ou cofactor como atributo:

- `2adico32`;
- rodas `U30`, `U210`, `U2310`, `U30030`;
- classes quadraticas `Q30`, `Q210`, `Q2310`, `Q30030`;
- classes cubicas `C30`, `C210`, `C2310`, `C30030`.

No ranking equilibrado pos-`24000`, o resultado foi:

| rank | dominio | celulas | TV primo vs squarefree | volatilidade | min suporte | score |
|---:|---|---:|---:|---:|---:|---:|
| 1 | `Q2310` | 30 | 0.006768 | 0.010321 | 953 | 0.836092 |
| 2 | `U210` | 48 | 0.007904 | 0.012368 | 591 | 0.807059 |
| 3 | `2adico32` | 16 | 0.003946 | 0.006193 | 1812 | 0.795928 |
| 4 | `C210` | 16 | 0.004242 | 0.006873 | 1800 | 0.787724 |
| 5 | `U30` | 8 | 0.002425 | 0.003939 | 3651 | 0.765478 |

Conclusao tecnica:

```text
Q2310 e o melhor dominio intrinseco equilibrado para estudar a estrutura natural dos primos apos 24000.
```

Motivo:

- `Q30` e `Q210` sao mais proximos do fundo squarefree em sentido bruto, mas comprimem demais;
- `U2310` e `U30030` tem mais resolucao, mas perdem suporte e aumentam volatilidade;
- `Q2310` fica no meio: 30 celulas, bom suporte e boa estabilidade.

---

## 6. Conexao com a pesquisa de dominios primoriais

A frente `dominios_primoriais_amplos` tinha separado:

```text
dominios de primalidade:
  usam apenas n, sem fatoracao.

dominios de composicao:
  usam SPF, cofactor, produto ou informacao fatorada.

dominios mistos:
  cruzam geometria modular com composicao.
```

O resultado novo reposiciona os dominios:

```text
estrutura natural dos primos:
  Q2310

estrutura operacional da camada zeta(3):
  M2310 quadratico_spf

fundo quadratico global:
  6/pi^2
```

Assim, existem dois `M2310` diferentes em papel:

| objeto | papel |
|---|---|
| `Q2310` | dominio intrinseco natural dos primos |
| `M2310 quadratico_spf` | controle operacional da camada `Omega=2` em `zeta(3)` |

O primeiro olha para os primos sem fatoracao. O segundo revela a fronteira de composicao no vazio primorial.

---

## 7. Conexao com Elevação Quadratica e Cubica

A pesquisa tinha chegado a:

```text
zeta(2):
  topo X^2
  camada propria Omega=1
  primos

zeta(3):
  topo X^3
  camada herdada Omega=1
  camada propria Omega=2
  semiprimos
```

Agora a leitura Quadrado-Primo acrescenta:

```text
zeta(2) nao e apenas um topo de primalidade.
zeta(2) tambem e o primeiro nivel onde o produto de Euler converge.
```

Isto aproxima duas descobertas da pesquisa:

| frente | leitura |
|---|---|
| Elevação Quadratica | primos aparecem como camada propria de `X^2` |
| `6/pi^2` | quadrados dos primos definem o primeiro fundo convergente |
| `Q2310` | melhor lente intrinseca atual para observar estabilidade pos-24000 |

---

## 8. Contribuicao tecnica concreta

Resumo do que foi efetivamente acrescentado por esta assistencia:

1. Separacao entre `pi^2/6` como constante de fundo e seletor direto de primalidade.
2. Validacao numerica da densidade squarefree global e condicionada por rodas.
3. Teste de estabilidade antes/depois de `24000`.
4. Comparacao entre dominios intrinsecos sem `SPF`/cofactor.
5. Identificacao de `Q2310` como dominio intrinseco mais equilibrado.
6. Preservacao de `M2310 quadratico_spf` como controle operacional separado.
7. Proposta de proxima frente: decompor `Q2310` por primos, squarefree compostos e nao-squarefree.

---

## 9. Proxima frente recomendada

Testar:

```text
Q2310 em primos
Q2310 em squarefree compostos
Q2310 em nao-squarefree
Q2310 em todos os squarefree
```

Pergunta:

```text
O que em Q2310 pertence ao fundo 6/pi^2,
e o que sobra como assinatura propria dos primos?
```

Se a diferenca entre primos e squarefree compostos for pequena:

```text
Q2310 revela principalmente o fundo quadratico.
```

Se a diferenca persistir apos normalizacao:

```text
Q2310 contem assinatura intrinseca de primalidade.
```

Essa e a proxima decisao experimental mais importante para a frente `relacao_quadrado_primo`.
