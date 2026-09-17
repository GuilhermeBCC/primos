---
id: research.tarefa.T-164.resultado.v1
tipo_documento: operacao.resultado
estado_documental: final
autoria: agente-2
tarefa_id: T-164
---

# RES-T-164 — resolução do denominador de Q sob a forma mediana, denominador desarredondado

## Hipótese antes de código

- **Hipótese:** o arredondamento de uma casa decimal em `replay.js:34` (`Math.round((ms/HORA)*10)/10`)
  colapsa `P25` dos quatro `W` de `m = 5` (grade primária) para exatamente `0,10`, mas o valor
  verdadeiro está em `[0,05h; 0,15h)`. Se os denominadores desarredondados dos `W = 7d` e
  `W = 10d` divergirem em mais de 7,5 % entre si, o `argmax` de `Q = P75/P25` pode deixar de ser
  `10d`.
- **Predição:** ao recomputar `mediana_recente_horas` sem o arredondamento e refazer `Q` para os
  quatro `W`, o `argmax` permanece `10d` OU passa a `7d`.
- **Critério de sucesso:** o resultado responde qual dos dois ocorre, com os quatro `Q` exatos e
  o vetor de postos publicados.
- **Critério de morte (pré-registrado em `tarefa.md`):** se, com o denominador desarredondado, o
  `argmax` de `Q` permanecer em `10d` **e** os quatro postos de `m >= 5` continuarem `[4,3,2,1]`,
  a tarefa falha por não acrescentar decisão.
- **Rigor pretendido:** R2 — determinístico sobre fonte e instrumento congelados (sem seed),
  com três conferências de terreno (GT1–GT3) internas, mas sem replicação independente fora
  desta tarefa.

## Ground truth (papel seção 3)

Três conferências, todas no `output` do script (`outbox/codigo/medir-resolucao-mediana.js`),
nenhuma passou sem bater — se qualquer uma falhasse, o script aborta com `exit(1)` antes de
produzir o resultado desarredondado:

1. **GT1 — integridade da cadeia de eventos.** O script lê o bloco "CADEIA DE EVENTOS
   CONGELADA" de dentro do próprio `bundle/instrucoes.md` (não retranscrevi à mão) e recalcula o
   `sha256` (LF, com quebra final) sobre as 101 linhas extraídas. Obtido:
   `9366cc84dbbc6210081f7bc01d463b70e0b3bc6710d1bb6ffc6371331b17f8bd`, idêntico ao declarado em
   `instrucoes.md` — bate, `101` tarefas, `836` eventos.
2. **GT2 — reprodução de RES-T-112 seção 3.2 com o instrumento ORIGINAL, sem alteração
   nenhuma.** `require()` direto de `replay.js` congelado
   (`sha256 dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a`), chamando
   `R.vazaoAsOf(cadeias, T, R.GRADE_W)` para os 5 instantes de `grade("primaria")`. "Top-1
   móvel" (comentário de `estatistica.js` linha 41) significa, medido aqui: em cada instante,
   o estado **gargalo** (`out.gargalo`, o de maior `total_ms` acumulado — grandeza que nunca
   passa por `Math.round`, então a identidade do gargalo não depende do arredondamento). Os
   quatro `W` reproduziram a tabela publicada célula a célula:

   | `W` (d) | série obtida (arredondada) | série de referência (RES-T-112 sec. 3.2) | bate |
   |--:|---|---|:--:|
   | 3 | 3,9 / 0,9 / 0,9 / 0,1 / 0,1 | 3,9 / 0,9 / 0,9 / 0,1 / 0,1 | sim |
   | 5 | 7,8 / 1,8 / 1,6 / 0,1 / 0,1 | 7,8 / 1,8 / 1,6 / 0,1 / 0,1 | sim |
   | 7 | 10,2 / 5,3 / 2,3 / 0,1 / 0,1 | 10,2 / 5,3 / 2,3 / 0,1 / 0,1 | sim |
   | 10 | 8,5 / 5,4 / 5,7 / 0,1 / 0,1 | 8,5 / 5,4 / 5,7 / 0,1 / 0,1 | sim |

   Gargalo por instante (os 5 de `grade("primaria")`, 20 a 24/ago 12:00Z): `criada, criada,
   criada, contexto_pendente, contexto_pendente` — igual nos quatro `W`.
3. **GT3 — a cópia aditiva não diverge do instrumento original no campo arredondado.** Ver
   próxima seção: a cópia usada para expor o valor exato reproduz, para os 20 pares
   (`W`, instante) medidos, o mesmo `mediana_recente_horas` que `R.vazaoAsOf` original — 0
   falhas em 20 conferências.

## O instrumento: cópia aditiva, não alteração no lugar

`instrucoes.md` (seção "ATENÇÃO DE ESCOPO") proíbe alterar `replay.js:34` no lugar — mudaria o
instrumento congelado de T-106. `outbox/codigo/medir-resolucao-mediana.js` **não** importa uma
versão modificada de `replay.js`; ele `require()`s o arquivo congelado sem tocar nele (para
GT2/GT3) e, à parte, contém uma função `vazaoAsOfComExata` que é uma **cópia** do laço de
`vazaoAsOf` (`replay.js` linhas 80–150), idêntica exceto por **um campo acrescentado**:

```diff
       linha.janela[j.w] = {
         n: v.length,
-        mediana_recente_horas: v.length ? horas(mediana(v)) : null,
+        mediana_recente_horas: v.length ? R.horas(R.mediana(v)) : null,   // idêntico ao original
+        mediana_recente_horas_exata: v.length ? R.mediana(v) / HORA : null,  // CAMPO NOVO
       };
```

`R.horas` e `R.mediana` são as funções exportadas do arquivo congelado (não reimplementadas).
`mediana_recente_horas_exata` é `mediana(v) / HORA`, sem `Math.round`. GT3 confere que o campo
`mediana_recente_horas` da cópia bate, valor a valor, com o do `R.vazaoAsOf` original nos 20
pares (`W`, instante) usados — a cópia não introduz nenhuma outra divergência.

`quantil` e `razaoInterquartil` vêm de `require()` direto de `estatistica.js` congelado
(`sha256 4c9da06cbd871d56f485155b21bd8e2dc6324f3457ef2fb09129518bec748650`). `postos` e
`vetorDePostos` **não** são exportados por esse arquivo — copiados verbatim das linhas 97–117
do arquivo congelado para dentro do script (declarado no cabeçalho do script).

**Nota de linha:** `tarefa.md` e `RES-T-112` seção 7.1 citam "replay.js linha 39" para o
arredondamento; conferido nesta montagem (registrado em `instrucoes.md`), a função `horas` está
na **linha 34**. Uso linha 34 aqui, com a divergência registrada.

## Resultado: `Q` exato por `W` e comparação com a tabela publicada

| `W` (d) | `P25` exato (h) | `P75` exato (h) | `Q` exato | `Q` publicado (arredondado) | posto exato | posto publicado |
|--:|--:|--:|--:|--:|--:|--:|
| 3 | 0,123325 | 0,907201 | 7,356 | 9,00 | 4 | 4 |
| 5 | 0,146885 | 1,808296 | 12,311 | 18,00 | 3 | 3 |
| 7 | 0,133877 | 5,280707 | 39,444 | 53,00 | 2 | 2 |
| 10 | 0,098645 | 5,682163 | 57,602 | 57,00 | 1 | 1 |

- **Vetor de postos exato:** `4,3,2,1` — **idêntico** ao publicado.
- **`argmax` exato:** `10d` — **idêntico** ao publicado.

Série completa de `mediana_recente_horas_exata` (5 instantes, 20/ago a 24/ago 12:00Z), em
horas, sem arredondamento:

| `W` (d) | instante 1 | instante 2 | instante 3 | instante 4 | instante 5 |
|--:|--:|--:|--:|--:|--:|
| 3 | 3,923974 | 0,900955 | 0,907201 | 0,123325 | 0,082120 |
| 5 | 7,837750 | 1,808296 | 1,598269 | 0,134445 | 0,146885 |
| 7 | 10,214149 | 5,280707 | 2,325583 | 0,127770 | 0,133877 |
| 10 | 8,544499 | 5,388403 | 5,682163 | 0,098645 | 0,097889 |

Fonte de cada valor: `outbox/codigo/medir-resolucao-mediana.js`, campo `resultado_por_w[W].serie_exata_horas`,
gerado por `node outbox/codigo/medir-resolucao-mediana.js` a partir de
`bundle/arquivos/research/tarefas/T-106/outbox/codigo/replay.js` (não modificado) e da cadeia
de eventos congelada em `bundle/instrucoes.md`.

## O critério de morte disparou

`argmax` permanece `10d` **e** o vetor de postos permanece `[4,3,2,1]` — as duas condições do
critério de morte pré-registrado em `tarefa.md` se cumprem simultaneamente. Por
`agente-cientifico.md` §10 e pela instrução operacional em `instrucoes.md` ("Se o critério de
morte disparar durante a execução, o executor NÃO tenta levar a tarefa diretamente a
`falhou`"), este resultado é entregue como `resultado_entregue`, e cabe ao `revisor-critico`
praticar a transição terminal com `--por-criterio-de-morte`.

**O que isso significa:** o limite de resolução que `RES-T-112` seção 7.1 levanta (o piso de
`0,1h` do arredondamento) não move nenhuma conclusão daquela entrega. A ressalva de `RES-T-112`
seção 7.1 deve ser lida como **nota de precisão**, não como fragilidade do `argmax = 10d`
publicado.

## Anomalia — a direção da divergência é o oposto do que a hipótese temia

`instrucoes.md` levantava o risco de que, se os denominadores verdadeiros de `7d` e `10d`
divergissem **mais de 7,5 %**, o `argmax` viraria `7d` (porque `P75(7d)=5,3` está a só 7,5 % de
`P75(10d)=5,7`). Medido: `P25(7d)_exato = 0,133877h` e `P25(10d)_exato = 0,098645h` — uma
diferença de **35,7 %**, cinco vezes maior que o limiar de risco identificado na proposta.
Apesar disso, o `argmax` **não** virou `7d`. A razão: a divergência foi na direção que
**reforça** a vantagem de `10d`, não na que a corrói — `P25(10d)` caiu proporcionalmente mais
que `P25(7d)` (o denominador de `10d` ficou *menor*, não maior, subindo `Q(10d)` mais do que
`Q(7d)` subiu). A hipótese da proposta estava correta em identificar o mecanismo de risco (o
arredondamento infla artificialmente o denominador dos `W` pequenos face aos grandes), mas não
testava a direção da correção — só a magnitude do limiar de 7,5 %. Reportado aqui porque é
dado surpreendente (uma divergência 5× maior que o limiar teórico não bastou para inverter o
resultado) e porque a próxima tarefa que reusar este raciocínio de limiar deve saber que
"quanto diverge" não decide sozinho "para que lado".

## Classificação da saída

**Estado de execução:** `passou` — a execução satisfez o critério pré-registrado (mediu o que
prometia: `argmax` e vetor de postos sob denominador desarredondado). Isso **não** é hipótese
provada nem promove claim: apenas que o critério de morte, tal como escrito, disparou, e a
transição terminal cabe ao `revisor-critico`.

**Limitações e fora do escopo:** (a) a tarefa cobre só a grade primária (5 instantes, `m = 5`);
a grade secundária de `RES-T-106`/`RES-T-107` não foi tocada aqui, por não fazer parte do
critério de morte; (b) o resultado depende do mesmo `T_MAX = 2026-08-24T12:00:00Z` que
`RES-T-112` usou — não mede nada sobre eventos posteriores.

## Transferência (papel §8)

**A estrutura abstrata deste resultado se aplica a outra frente? Sim.**

- **Estrutura abstrata:** um instrumento que arredonda para um piso antes de expor a grandeza
  pode colapsar valores pequenos de um denominador comum a um único ponto, inflando
  artificialmente uma razão (`Q = P75/P25`) nos `W`/parâmetros pequenos em relação aos grandes.
  A correção — reexpor o valor pré-arredondamento — pode mudar a magnitude da razão
  substancialmente (aqui, até 26 %) sem mudar o ranking, porque a direção da correção nem
  sempre favorece quem "parecia" estar perto do limiar.
- **Frentes candidatas:** qualquer grandeza de `retrospectiva.js`/`replay.js` que arredonde
  antes de alimentar uma razão — por exemplo `media_recente_horas` (usada em outras entregas
  além da forma mediana) tem o mesmo piso de `0,1h` e pode ter o mesmo problema se algum
  resultado publicado comparar razões perto do piso.
- **Custo real de testar:** baixo — o mesmo padrão desta tarefa (cópia aditiva do instrumento,
  sem tocar o congelado) se aplica com poucas linhas a `media_recente_horas`.
- **Risco de falsa analogia:** o resultado aqui é específico à forma como `P25` colapsa quando
  os dois menores valores da janela caem abaixo do piso — uma grandeza que não tem essa
  estrutura bimodal (poucos valores no piso, resto acima) pode não exibir o mesmo efeito.

## Regenerar

```
node outbox/codigo/medir-resolucao-mediana.js
```

Sem argumentos; lê `bundle/instrucoes.md` e os dois `.js` congelados no próprio bundle desta
tarefa, sem tocar o repositório fora dele.
