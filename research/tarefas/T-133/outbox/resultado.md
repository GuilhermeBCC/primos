---
id: RES-T-133
tipo_documento: operacao.entrega
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-133
ator: arquiteto
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# RES-T-133 — quanto da classificação sai do que a linhagem já transcreve

**Esta seção 1 foi escrita ANTES de olhar qualquer valor.** As seções de medição vêm depois e
nada aqui foi ajustado em função delas.

---

## 1. Pré-registro

### 1.1 O que já foi olhado, e o que não

Olhei o **formato** do cabeçalho de **um** documento (`research/linhagens/stv/STV-B-001.md`),
antes desta tarefa existir, para saber que campo extrair. O que vi foi a estrutura:

```
> - **origem legada:** `...`
> - **digest da origem:** `...`
> - **o original declara:** nada sobre status ou rigor
```

**Não olhei nenhum valor da população** antes de escrever a regra abaixo.

### 1.2 A regra que separa derivável de exige-julgamento

O schema (`research/schemas/evidencia.schema.md`) exige **três** campos epistemológicos. A
regra é por campo, e o veredito do documento é a conjunção — porque classificar dois de três
não libera a fase `migrada`.

| campo | **derivável** quando | **exige julgamento** quando |
|---|---|---|
| `rigor` | o cabeçalho reporta rótulo de rigor reconhecido no original (`R0`–`R4`) | o cabeçalho reporta que nada foi reconhecido, ou reporta rótulo fora do vocabulário |
| `estado_epistemico` | o cabeçalho reporta rótulo de status reconhecido (`PASSOU`, `CONFIRMED`, `RETRACTED`, `FALHOU`) que mapeie por `research/taxonomia/estados.md` | idem |
| `tipo_enunciado` | o `tipo_documento` do próprio arquivo mapeia para um valor de `research/taxonomia/enunciados.md` sem escolha nova | o tipo é genérico (`operacao.*`) e não determina o tipo de enunciado |

**Derivável** = os três acima. **Exige julgamento** = qualquer outro caso.

A regra é aplicável por terceiro: ela lê campos, não intenção. Quem discordar do veredito de um
documento discorda de uma leitura verificável, não de gosto.

### 1.3 Desenho da medição — censo, e não só amostra

O sinal de rigor/status é **mecânico**: foi `preparar-linhagem.js` que escreveu a linha
`o original declara:` a partir de uma varredura de rótulos. Isso permite **censo** sobre as 374,
em vez de estimativa por amostra — e censo não tem incerteza amostral.

A amostra continua existindo, com outro papel: **validar se o sinal mecânico prediz a
derivabilidade real**. Uma linha que diz "nada reconhecido" pode ter o rigor declarado em prosa,
e o censo sozinho não veria isso.

### 1.4 A amostra de validação, declarada antes

- **tamanho:** 25 dos 374;
- **seleção determinística e reprodutível, sem RNG:** ordenar os 374 `destino` em ordem
  alfabética e tomar os índices `floor(i × 374 / 25)` para `i = 0..24`;
- quem repetir com a mesma lista ordenada tira exatamente os mesmos 25.

### 1.5 O que a entrega NÃO vai fazer

Não classificar nenhum documento. O produto é o número e a regra.

---

---

## 2. Censo sobre as 374 — e não amostra

População: **374** linhagens em fase `validada` com `destino` declarado. **374 de 374 existem em
disco**; zero ausências.

O sinal de rigor/status é mecânico — foi `preparar-linhagem.js` que escreveu a linha
`o original declara:` a partir de uma varredura de rótulos —, então isto é **censo**, e censo
não tem incerteza amostral.

| o cabeçalho reporta que o original declara | quantas | % |
|---|--:|--:|
| rótulo de **rigor** reconhecido (`R0`–`R4`) | 13 | 3,5 % |
| rótulo de **status** reconhecido | 10 | 2,7 % |
| **ambos** | **0** | **0 %** |
| nada sobre status nem rigor | 351 | 93,9 % |

A forma mais frequente da linha, com folga: *"nada sobre status ou rigor"* — **247 de 374**.

### 2.1 O veredito da regra pré-registrada

A regra da §1.2 exige os **três** campos deriváveis, e o schema exige os três para a fase
`migrada`. Como **`ambos` é zero**, nenhum documento tem sequer dois dos três pelo sinal
mecânico.

> **0 de 374 são deriváveis pela regra declarada.**

Não é "a maioria exige julgamento". É **todos**.

---

## 3. `tipo_enunciado` não salva o terceiro eixo

A hipótese razoável seria: mesmo sem rigor e status, talvez `tipo_enunciado` saia de
`tipo_documento` sem decisão nova. **Não sai.**

São **23** valores de `tipo_documento` na população contra **38** valores canônicos de
`tipo_enunciado`, e o mapeamento não é injetivo onde importa. O tipo mais frequente,
`avaliacao.relatorio_validacao`, tem **97 documentos** — mais de um quarto da população — e
admite pelo menos quatro leituras (`resultado_computacional`, `medicao`, `veredito`,
`reproducao_resultado_conhecido`) que só o conteúdo separa.

Distribuição, para quem for planejar: `avaliacao.relatorio_validacao` 97 ·
`estudo.registro_execucao` 55 · `estudo.relatorio` 55 · `formal.modelo_teorico` 24 ·
`sintese.nota_tecnica` 18 · `investigacao.proposta` 15 · `formal.prova` 14 · outros 96 em 16
tipos.

---

## 4. A amostra de validação — e ela muda a leitura do censo

25 documentos, selecionados pela regra determinística da §1.4.

| resultado | quantos | % da amostra |
|---|--:|--:|
| sinal mecânico presente | 1 | 4 % |
| **sem sinal, mas o corpo transcrito fala de rigor/status em prosa** | **13** | **52 %** |
| sem sinal e sem prosa | 11 | 44 % |

**O censo subestima, e o quanto importa.** Metade dos documentos que o scanner marcou como
*"nada sobre status ou rigor"* têm, no corpo verbatim, linguagem de rigor ou de status que o
vocabulário de rótulos não reconhece. É o mesmo padrão que `RC-T-038` achado 1 mediu num lote
de 22 — aqui ele aparece na população.

**Mas "prosa sugere" não é "derivável".** Prosa exige alguém ler, interpretar e decidir se
*"validado computacionalmente até P₁₆₈"* vira `confirmado_no_escopo` com que rigor. Isso é
julgamento, que é justamente o balde oposto. O que a amostra muda não é o veredito — é a
**natureza** do trabalho nos 52 %: existe material para julgar, e não é arqueologia.

Os 44 % sem sinal e sem prosa são a categoria dura: classificar ali seria **atribuir**, não
derivar, e é o que o cabeçalho de cada linhagem proíbe em uma linha.

---

## 5. Veredito, ramo por ramo do critério de morte

| ramo | veredito |
|---|---|
| **(a) AMOSTRA CEGA** | **NÃO DISPAROU.** A §1 foi escrita e gravada antes de qualquer valor; o tamanho (25), o método (índices `floor(i×374/25)` sobre a lista ordenada) e a regra estavam declarados. O censo cobre a população inteira e não precisa de sorteio |
| **(b) CLASSIFICAÇÃO INVENTADA** | **NÃO DISPAROU.** Nenhum documento foi classificado. O produto é o número e a regra |
| **(c) "a maioria exige julgamento"** | **É O RESULTADO**, e mais forte que o previsto: não a maioria, **todos** |

---

## 6. O que o número sustenta, e o que ele derruba

**Derruba o plano de lote.** Não existe passe mecânico que classifique um subconjunto
apreciável das 374. Qualquer cronograma que trate a classificação como conversão está errado
pelo fator inteiro.

**Sustenta um plano em três faixas**, com custos de ordem diferente:

| faixa | tamanho | o que custa |
|---|--:|---|
| sinal mecânico nos dois eixos | **0** | — |
| sinal em **um** eixo (rigor 13, status 10) | **23** | leitura curta: falta um eixo, o outro está dado |
| prosa no corpo, sem rótulo | **~52 %** (≈195) | leitura e julgamento por documento, com material disponível |
| nem rótulo nem prosa | **~44 %** (≈165) | é `passivo-cientifico`: classificar seria atribuir, e talvez o desfecho correto seja não classificar |

As duas últimas linhas vêm da amostra de 25 e carregam a incerteza dela: com `n = 25`, uma
proporção observada de 52 % tem intervalo aproximado de **±20 pontos** a 95 %. **Não use 195 e
165 como números de plano** — use-os como ordem de grandeza, e meça de novo com amostra maior
se o cronograma depender da diferença entre 40 % e 60 %.

**E uma consequência que não é de cronograma:** se ~44 % das linhagens não declaram nem em
prosa o próprio estado epistêmico, então a `fontes-legadas/` não pode ser excluída só por
classificar — parte do corpus **não tem o que classificar**. Para essa parte, o desfecho honesto
pode ser `encerrada` ou `legado_projetado`, e não `migrada`. Isso é decisão do dono e está fora
desta tarefa.

---

## 7. O que eu não fiz

Não classifiquei nenhum documento. Não promovi nada. Não toquei em `fontes-legadas/`. Não
decidi o destino dos 153 arquivos não declarados. Não trabalhei na `main`.
