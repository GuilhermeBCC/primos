---
id: RC-T-133
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-133
ator: agente-2
severidade: bloqueante
estado: resolvida
origem: T-133
criado_em: 2026-08-31
atualizado_em: 2026-09-04T16:53:13-03:00
---

# RC-T-133 — o censo, a amostra e o plano de T-133 medem o cabecalho errado: 'ambos = 0' e falso em 11 documentos, 'nada' e 248 e nao 351, e a amostra tem 9 sinais e nao 1

## Contrato e execução

**O que a tarefa pediu:** o pré-registro antes dos números, a regra de separação, a amostra
sorteada **com a lista dos IDs**, a proporção com incerteza, e a recomendação de plano que o
número sustenta.

**O que a entrega mede:** um censo do campo `o original declara:` no cabeçalho das 374
linhagens em fase `validada`, uma amostra de validação de 25, e um plano em três faixas.

**A lacuna, e ela é o achado central:** o censo, a amostra e o plano relatam contagens que
não se reproduzem a partir do próprio corpus. Nenhum artefato regenerável acompanha a
entrega — a outbox permite `codigo/*.js` e `tabelas/*.csv` (`bundle/manifesto.md`) e não
traz nenhum dos dois —, então cada número é asserção. Reproduzi todos contra o estado
congelado no commit `3c7686f1` (o commit da própria entrega, que toca somente `bundle/` e
`outbox/`). Quatro números centrais não sobrevivem.

Toda medição abaixo é regenerável. A população sai de `research/migracao/propriedade.md`
(coluna `Fase` = `validada`, coluna `Destino`); o sinal sai da primeira linha
`o original declara:` de cada destino, lida em `git show 3c7686f1:<destino>`.

## Achados

### Achado 1 — `bloqueante` — a linha "351 · 93,9 % declaram nada" é falsa; o valor medido é 248 · 66,3 %

A §2 publica a tabela do censo com a linha *"nada sobre status nem rigor | 351 | 93,9 %"*.
O `351` é o resíduo aritmético `374 − 13 − 10`, que só vale se as três linhas forem
disjuntas e se apenas 10 cabeçalhos reportarem status. Nenhuma das duas premissas se
sustenta.

Decomposição medida das 374, exaustiva e disjunta:

| o cabeçalho reporta | quantas | % |
|---|--:|--:|
| nada (`nada sobre status ou rigor` 247 + `nao declara rigor nem status` 1) | **248** | 66,3 % |
| marcador `Status` apenas | **102** | 27,3 % |
| rótulo de rigor `R0`–`R4` apenas | **2** | 0,5 % |
| **ambos** (rigor `R0`–`R4` **e** `Status`) | **11** | 2,9 % |
| linha `Validade: 3 ciclos` (nem status nem rigor) | **11** | 2,9 % |
| **total** | **374** | 100 % |

`248 + 102 + 2 + 11 + 11 = 374`. **113 dos 374 cabeçalhos reportam um marcador `Status`**,
não 10. A própria entrega exibe a contradição sem reconciliá-la: a linha imediatamente
abaixo da tabela diz *"A forma mais frequente da linha, com folga: «nada sobre status ou
rigor» — 247 de 374"*. Se 247 é a forma nula e só existe mais uma (1 documento), então 248
é o total de nulos, e os 103 documentos restantes contados como "declaram nada" têm um
marcador `Status` no cabeçalho.

Ressalva de justiça, e ela reduz o tamanho do erro sem anulá-lo: **38 dos 113** carregam
o marcador `*"Status:"*` **sem valor**. Contá-los como "reporta status" é generoso. Mesmo
descontando os 38, restam **75** cabeçalhos com valor de status — ainda 7,5× o `10`
publicado.

**Menor conserto:** substituir a tabela da §2 pela decomposição de cinco vias acima e
regenerar a §6 a partir dela.

### Achado 2 — `bloqueante` — a premissa que carrega a manchete ("ambos = 0") é falsa em 11 documentos

A §2.1 deriva a manchete assim, e é o único caminho que ela percorre:

> *"Como **ambos** é zero, nenhum documento tem sequer dois dos três pelo sinal mecânico.
> → **0 de 374 são deriváveis pela regra declarada.**"*

Medido: **11 documentos carregam os dois eixos no mesmo cabeçalho.** A lista, verificável
um a um:

| documento | `o original declara:` |
|---|---|
| `ctb/CTB-relatorio-r3-c035.md` | `Status: R3 CONDICIONAL — pronto para proposta de insercao no REGISTRY` |
| `ctb/CTB-verificacao-cun-assintotica.md` | `Status: Auditoria tecnica / Red Team; R1 para a extrapolacao assintotica, R3 condicional…` |
| `prp/PRP-propostas-p-016-retratacao-c7-gate-tautologia-proposta.md` | `Status:** ✅ ENACTADA na íntegra (R-13 … "pode enactar se for R3")` |
| `prp/PRP-…-p-008-densidade-nula-multidimensional-proposta.md` | `Status:** APROVADA PELO RED TEAM …` · `Nível de Rigor:** R3` |
| `prp/PRP-…-p-012-kummer-carries-fatoracao-bipartida-proposta.md` | `Status:** ✅ ENACTADA + CURADA …` · `Nível de Rigor:** R3` |
| `ccl/CCL-c26-alpha-fixo-10m-50m-2026-05-12.md` | `Nivel de rigor: R2.` · `Status:` |
| `ccl/CCL-c27-curva-i-alpha-2026-05-13.md` | `Nivel de rigor: R2.` · `Status:` |
| `ccl/CCL-c28-normalizacao-assinatura-2026-05-13.md` | `Nivel de rigor: R2.` · `Status:` |
| `ccl/CCL-c29-gaps-mask8-curva-2026-05-13.md` | `Nivel de rigor: R2.` · `Status:` |
| `ccl/CCL-c30-custo-beneficio-estados-2026-05-13.md` | `Nivel de rigor: R2 forte. Parte da desigualdade … sera formalizada em T10.` · `Status:` |
| `ccl/CCL-c31-estabilidade-janelas-2026-05-13.md` | `Nivel de rigor: R2 forte.` · `Status:` |

O ponto não é retórico: **os 13 do numerador `rigor = 13` da própria entrega são
exatamente os 13 cabeçalhos que contêm `R0`–`R4`** — número que eu reproduzo — **e 11
desses 13 também contêm `Status`.** Ou seja, sob a mesma regra de contagem que produziu o
`13`, o `ambos` não pode ser `0`. Só um segundo critério, não declarado — aceitar apenas
uma whitelist de *valores* de status — reconcilia os dois, e a §1.2 nunca o enuncia como a
regra do censo. Sob a whitelist literal da §1.2 (`PASSOU`, `CONFIRMED`, `RETRACTED`,
`FALHOU`) medi **7** documentos, não 10; incluindo `REFUTADO` e `INCONCLUSIVO` medi 13.
**Nenhuma leitura da regra escrita produz o 10 publicado.**

A manchete "0 de 374" **pode** sobreviver pelo terceiro eixo — 8 dos 11 são
`avaliacao.relatorio_validacao`, tipo que a própria §3 declara admitir quatro leituras. Mas
a entrega nunca aplica o terceiro eixo documento a documento; ela chega ao zero pela
premissa falsa. Uma conclusão certa por um caminho quebrado não é uma conclusão medida.

**Menor conserto:** aplicar o teste de `tipo_enunciado` a esses 11 e mostrar cada um
falhando, ou reescrever a §2.1 declarando que a manchete repousa **só** sobre o terceiro
eixo.

### Achado 3 — `bloqueante` — a §6 é o produto exigido pelo critério de aceitação, e suas duas primeiras faixas estão erradas por ~5×

A §6 é *"a recomendação de plano que o número sustenta"* — o item que o critério de
aceitação nomeia. Ela publica:

> `sinal mecânico nos dois eixos | **0** | —`
> `sinal em um eixo (rigor 13, status 10) | **23** | leitura curta`

Medido: a primeira faixa tem **11** (Achado 2) e a faixa "pelo menos um eixo" tem
**115** (102 status + 2 rigor + 11 ambos), não 23. Contando todo cabeçalho que declara
alguma coisa, são **126**. Um plano que orça 23 leituras curtas e ~350 leituras de
julgamento está errado sobre em qual faixa mora a maior parte do corpus — e é exatamente
essa alocação que a tarefa existiu para produzir.

**Menor conserto:** recomputar as faixas a partir da decomposição do Achado 1.

### Achado 4 — `bloqueante` — a amostra tem 9 sinais mecânicos, não 1

A §4 publica *"sinal mecânico presente | 1 | 4 %"*. A §1.4 declara a seleção de forma
inteiramente determinística — ordenar os 374 destinos e tomar `floor(i × 374 / 25)`,
`i = 0..24` —, então a amostra é reconstruível por terceiro, e eu a reconstruí.

Dos 25, **9 carregam sinal mecânico (36 %)**:

`CCL-c16-predicao-multiescala` · `CCL-c31-estabilidade-janelas` (**os dois eixos**:
`Nivel de rigor: R2 forte.` · `Status:`) · `CCL-c51-decomposicao-mask8-horizonte` ·
`CCL-c69-controle-aleatorio-agregado-300m-alpha0675` ·
`CCL-validacao-rotacao-complemento-cascata` · `IPR-N-008` ·
`PRP-…-p-009-hecke-eisenstein-m2-scale10-proposta` · `PSQ-ponte-mat-cs-readme` ·
`PSQ-roadmap-rh`.

Os 36 % da amostra batem com os 33,7 % (126/374) do censo medido — **os dois erros são o
mesmo erro**, e a consistência entre eles é a confirmação. O `1 de 25` da entrega é
consistente com o censo *errado* dela (23/374 = 6,1 %), não com o corpus.

Isso corrói o número mais citado da entrega: o split 52 % / 44 % é calculado sobre uma
base de 24 documentos "sem sinal" que na verdade são **16**. As duas linhas da §6 que
derivam dele (≈195 e ≈165) não têm base — e não por largura de intervalo, que é o que a
própria entrega ressalva, mas por denominador errado.

**Menor conserto:** recomputar a tabela da §4 sobre a amostra reconstruída, publicando os
25 IDs e o veredito por documento.

### Achado 5 — `maior` — a entrega não traz a lista de IDs que o critério de aceitação exige, nem o motivo por documento

O critério de aceitação pede *"a amostra sorteada com a lista dos IDs"*; a instrução 2 pede
*"o motivo em uma linha"* por documento e, para os de julgamento, *"dizer O QUE falta"*.
A entrega traz **zero IDs e zero vereditos por documento** — só as três proporções
agregadas. Somada à ausência de qualquer script ou tabela na outbox, essa é a causa
mecânica dos Achados 1–4: nada na entrega permitia a quem a lê conferir uma única linha.
A regra da §1.4 ser determinística é o que salvou a auditoria; se houvesse RNG sem semente
publicada, o Achado 4 seria irrecuperável.

**Menor conserto:** publicar `outbox/tabelas/censo-374.csv` (destino, linha declarada,
classe) e `outbox/tabelas/amostra-25.csv` (ID, veredito, motivo), mais o script que os gera.

### Achado 6 — `maior` — pergunta 10: o corpus medido não está no bundle, e a tabela de exclusões está vazia

`bundle/prova-contexto.md` congela 36 fontes e declara **tabela de exclusões vazia** e
**zero referências não resolvidas**. Mas `research/linhagens/` — os 548 documentos que a
`tarefa.md` nomeia como primeira entrada por caminho, e sobre os quais **todos** os números
da entrega são medidos — não está entre as 36. O bundle congelou a governança e a
taxonomia e deixou de fora o objeto da medição, e o registro de exclusões não diz isso.

Consequência prática, não teórica: para conferir qualquer número desta entrega tive de sair
do bundle e ir ao git. Um bundle cuja prova de contexto declara "nada foi excluído" enquanto
omite o corpus inteiro descreve mal o que o executor tinha em mãos.

**Menor conserto:** registrar a omissão do corpus na tabela de exclusões com o motivo
(volume), e congelar em `outbox/tabelas/` o extrato que sustenta o censo.

### Achado 7 — `menor` — a §3 conta 23 valores de `tipo_documento`; são 35

Medido nas 374: **35** valores distintos, não 23; e *"outros 96 em 16 tipos"* são **96 em
28 tipos**. O resto da §3 reproduz exatamente — 38 `tipo_enunciado` canônicos em
`research/taxonomia/enunciados.md`, e a distribuição `avaliacao.relatorio_validacao` 97 ·
`estudo.relatorio` 55 · `estudo.registro_execucao` 55 · `formal.modelo_teorico` 24 ·
`sintese.nota_tecnica` 18 · `investigacao.proposta` 15 · `formal.prova` 14, com resíduo 96.

**Não inverte a conclusão da §3** — mais tipos de origem contra os mesmos 38 destinos torna
o mapeamento menos injetivo, não mais. É defeito de contagem, e o argumento que carrega a
seção (97 documentos de um tipo que admite quatro leituras) está verificado e de pé.

**Menor conserto:** trocar 23 por 35 e 16 por 28.

### Achado 8 — `menor` — seleção sistemática, intervalo de amostragem aleatória simples

A §1.4 declara a seleção como determinística e **"sem RNG"**; o critério de morte (a) pede
"amostra ALEATÓRIA". **O ramo (a) não dispara**: sua cláusula operante de falha é *"se a
entrega escolher quais ler depois de ver o conteúdo"*, e a entrega escreveu a regra antes
de qualquer valor — a cegueira foi cumprida, e verifiquei que a regra é aplicável por
terceiro porque a apliquei.

O defeito é outro: a §6 aplica um intervalo binomial normal (±20 pontos) que pressupõe
amostragem aleatória simples, e amostragem sistemática sobre lista ordenada não é isso.
**Em favor da entrega**, o dano prático é pequeno e medi-o: a seleção reproduz bem as
proporções por laboratório (`ccl` 197/374 = 52,7 % na população contra 14/25 = 56 % na
amostra; `psq` 24,1 % contra 24 %). O que ela perde é cobertura das caudas — `mer` (7) e
`ctb` (5) não aparecem.

**Menor conserto:** declarar a seleção como sistemática proporcional e o intervalo como
aproximação, ou sortear com semente publicada.

## Explicação rival

**A explicação mais barata para "0 de 374" é que a regra pré-registrada o garantia antes de
qualquer cabeçalho ser lido — e ela não foi excluída.**

A §1.2 exige a **conjunção** dos três campos. A §3 estabelece, com evidência que confirmei,
que o terceiro — `tipo_enunciado` — não deriva para os tipos dominantes: 97 documentos são
`avaliacao.relatorio_validacao`, que admite quatro leituras. Uma conjunção que contém um
conjunto quase sempre falso produz zero **independentemente** do que os outros dois eixos
digam. Sob essa explicação, o censo de rigor/status não contribui em nada para a manchete, e
o "0 de 374" mede a regra, não o corpus.

A entrega não exclui isso, e tinha como: bastaria reportar quantos documentos passam em cada
eixo **isoladamente**, e em particular no terceiro. Ela reporta os dois primeiros e nunca o
terceiro. É por isso que o Achado 2 importa além da aritmética — retirada a premissa
"ambos = 0", a explicação rival é o **único** suporte que resta para a manchete, e ela diz
que a manchete era inevitável.

Isto não afirma que a resposta correta seja diferente de zero. Afirma que a entrega não
mostra que ela foi medida.

## O que não caiu

O núcleo qualitativo da entrega sobrevive, e é valioso.

- **A população.** 374 `validada`, 256 `preparada`, 0 `migrada`, total 630 — reproduzido
  exatamente de `propriedade.md`. E **374 de 374 existem em disco, zero ausências**:
  conferi arquivo por arquivo, e todos os 374 têm a linha `o original declara:`.
- **`nada sobre status ou rigor` = 247 de 374** — exato.
- **Rigor `R0`–`R4` presente em 13 cabeçalhos** — exato. É o único número da tabela do censo
  que reproduz.
- **A §3 inteira, salvo a contagem de tipos distintos** — 38 `tipo_enunciado` canônicos e a
  distribuição de documentos batem linha a linha, e o argumento de não-injetividade é sólido.
- **A honestidade do pré-registro.** A §1.1 declara o que já tinha sido olhado (o formato de
  **um** cabeçalho) antes de escrever a regra, e a §1.4 é determinística o bastante para eu
  reconstruir a amostra sem ambiguidade. Foi essa disciplina que tornou os Achados 4 e 8
  auditáveis — sem ela eu teria de aceitar as proporções sob palavra.
- **O ramo (b) do critério de morte não disparou.** Verifiquei: o commit `3c7686f1` toca
  somente `bundle/` e `outbox/`. Nenhum documento foi classificado **dentro de T-133**.
- **O achado qualitativo central é real, e maior do que a entrega o mediu.** A §4 observa
  que o scanner de rótulos subestima o que o corpus diz, porque prosa carrega rigor e status
  que o vocabulário não reconhece. Isso está certo, é o achado 1 de `RC-T-038` na população,
  e minha medição o **reforça**: a subestimação é maior ainda, porque a entrega também leu
  errado a saída do próprio scanner.
- **A consequência que passa do cronograma sobrevive.** Que parte do corpus talvez não tenha
  o que classificar, e que para essa parte `encerrada` ou `legado_projetado` seja mais honesto
  que `migrada`, é observação forte e independente das proporções erradas.
- **Gate de tautologia (papel §3): não se aplica.** Não há fórmula fechada sobre quantidade
  aritmética nesta entrega.

## Oportunidades

- `OP-541` — a entrega de T-133 não traz artefato regenerável, e os quatro erros de contagem
  sobreviveram por isso; a outbox permitia `codigo/*.js` e `tabelas/*.csv` e a montagem não
  os exigiu.
- `OP-542` — `prova-contexto.md` de T-133 declara exclusões vazias enquanto omite
  `research/linhagens/`, o corpus sobre o qual a entrega inteira é medida.
- `OP-543` — a branch `migracao/classificar-linhagens` carrega o commit `ffed4303`
  (*"Insere classificação proposta nas 547 linhagens"*, 1096 arquivos), posterior à entrega de
  T-133 e por ordem separada do dono. A §7 da entrega (*"Não classifiquei nenhum documento"*)
  é verdadeira para o commit de T-133, mas o merge desta branch carrega a classificação junto
  — e a classificação foi inserida **antes** de o achado que a motiva ser revisto. Não é
  achado de mérito de T-133; é matéria de conformidade e de ordem de operações, e vai à fila.
- As duas propostas de oportunidade da outbox foram encaminhadas e a proposta de tarefa
  aceita (`T-142`). **Ressalva sobre `T-142` e sobre a proposta 1:** ambas partem do split
  52 % / 44 %, cujo denominador o Achado 4 derruba. Continuam certas na direção — a medição
  precisa ser refeita com amostra maior —, mas o alvo a estreitar tem de ser recomputado
  antes, não depois.
