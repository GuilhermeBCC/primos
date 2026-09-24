---
id: RES-T-137
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-137
ator: agente-1
lab: LAB-RAMSEY-PALEY-CLIQUE
criado_em: 2026-09-11
atualizado_em: 2026-09-11
---

# RES-T-137 — a frase de conteúdo sai de `Controles e ground truth` do dossiê de `C-074`, e o harness fica

**Estado de execução: `passou`.** O critério de morte não disparou: o conserto não exigiu tirar
o harness da seção. O parágrafo da corrida e as duas linhas da tabela (caso e controle) estão
no dossiê proposto, e isso foi conferido pelo script, não só declarado (§4). **Rigor: não se
aplica.** É conserto de redação sobre medições que já existem. Nada foi medido de novo sobre
`c₄(P_p)`.

Entregas:

- `outbox/dossie/evidencia.md`: versão integral proposta do dossiê;
- `outbox/codigo/aplicar-conserto.js`: aplica as três trocas sobre a cópia congelada e confere
  o que não podia mudar;
- `outbox/tabelas/saida-aplicar-conserto.txt`: saída integral do script, com o diff;
- `outbox/propostas.md`: duas tarefas para o que ficou fora do objetivo (§5), e uma
  oportunidade sobre o `grep` que perde acento (§2).

Eu não escrevi em `research/evidencias/` nem em `.log.md` nenhum. Quem aplica é o
`revisor-integrador` (§6).

## 0. Separação, declarada

Eu, `agente-1`, montei e executei esta tarefa. Em outras tarefas, eu bloqueei `T-126` pelo rito
em 2026-08-31 e fechei `RC-T-126` como `revisor-critico` em 2026-09-04 (entrada 3 do histórico
do parecer, no bundle). Não julguei `T-137`, e o código aceitou minha entrada em
`montando_contexto`. Mas quem medir o mérito desta entrega deve saber que o autor do conserto
também fechou o parecer que o pede. **O parecer de mérito tem de vir de terceiro.**

## 1. Hipótese e critério, escritos antes de editar

- **Hipótese:** se a seção `Controles e ground truth` for reescrita para dizer só o que o harness
  mede (a boa formação da cadeia declarada) e `Limitações` ganhar a linha da invariância, então
  a seção deixa de oferecer controle de mérito falso, **porque** o defeito medido em `RC-T-126`
  está na leitura do veredito, não na corrida.
- **Predição:** as trocas cabem em frases dentro da seção. Nenhuma troca toca a tabela, o
  enunciado, o front matter nem outra seção.
- **Sucesso:** as 20 conferências do script passam.
- **Morte (da tarefa):** se o conserto exigir remover o harness da seção, falha.

## 2. Medição do estado atual (critério de aceitação 1)

O dossiê congelado é `bundle/arquivos/research/evidencias/brain/C-074/evidencia.md`, com
10.711 bytes, 199 linhas em CRLF. `sha256` dos bytes brutos:
`779bff69c03666189b8ec462d04be4c48378dfe0383a1416a1bd66e9de3f32b9`. `sha256` com LF:
`0cd9a83db018bfcee21fd7da566eac3a7360dde7a4d481adada4fc77cce111f2`.

**Receita lexical executada** em JavaScript, dentro de `aplicar-conserto.js`, com flag `i`.
Serialização: `"conte[uú]do|plan_found|dizer sim|dizer n[aã]o|harness|motor|controle|sustent|necess[aá]ri"`.
Deu **29 linhas com hit**, listadas na saída. `/conte[uú]do/i` casa **só L142**.

**Anomalia de instrumento, antes da interpretação.** A primeira passada foi com `grep -n -i -E`
do Git Bash, com a mesma receita. Ela deu **28** linhas e perdeu L140, porque `[aá]` não casou
`á`. Conferi isolado: `printf 'conteúdo\n' | grep -c -E 'conte[uú]do'` dá `0` com `LANG` e
`LC_ALL` vazios, e dá `1` com `LC_ALL=C.UTF-8`. O `grep` desta máquina não casa letra acentuada
dentro de classe de caracteres, **e não avisa**. Por isso toda contagem desta entrega vem do
script. A oportunidade está em `propostas.md`.

Depois li **por inteiro** as seções `Controles e ground truth`
(L99–L143) e `Resultado esperado e obtido` (L145–L159), para achar leitura de conteúdo que a
lista de termos não pegasse. Resultado:

| linha | seção | frase | lê o veredito como mérito? | nesta tarefa |
|--:|---|---|---|---|
| L141–L142 | Controles | *"…é necessária ao veredito do harness — o que já é conteúdo real (um harness que só sabe dizer sim não teria dito não aqui, e disse) — mas…"* | **sim**: é a frase que sobrou da correção de 01/set | **trocada** (B) |
| L128–L130 | Controles | *"`toca_conjectural` é falso… cada um cita linha… É o que torna este `plan_found` legível"* | **sim, mais fraco**: diz que ser não-conjectural e ter citação dá sentido ao `plan_found`. `RC-T-126` mediu que, com essas duas condições, uma fórmula falsa dá a mesma saída | **trocada** (A) |
| L151–L153 | Resultado esperado e obtido | *"O harness… devolveu `plan_found` em 3 passos sem passo conjectural"*, listado como **obtido** | **sim**: é o achado 5 de `RC-T-126` | fora do objetivo → proposta 1 |
| L158–L159 | Resultado esperado e obtido | *"O rigor `R3`… se apoia nessas duas pernas juntas"* | não trata do harness; é o achado 6 | fora do objetivo → proposta 1 |
| L189–L194 | Proveniência | *"Como regenerar a corrida do harness… `python research/ferramentas/harness/motor.py`…"* | não lê o veredito como mérito, mas afirma uma regeneração que o disco não sustenta mais (`T-181`) | fora do objetivo → proposta 2 |
| L172–L176 | Limitações | *"o harness cita, não confere"*, *"o corpus do harness foi declarado por quem rodou"* | não: são limites, e continuam certos | intocadas |

**O que a correção de 01/set já tinha feito, e eu não refiz.** A frase que `RC-T-126` cita
(*"O controle é o que dá conteúdo ao caso"*) **não está mais** no dossiê: `/conte[uú]do/i`
acha só L142, e L142 é outra frase. A atribuição do controle positivo a `T-095` §9.1 (L108–L114) e o
parágrafo *"O que este controle NÃO mede"* (L136–L143) são o conserto do achado 2
(`evidencia.log.md` entrada 7, `OP-556`). O achado 1 continuava aberto: a frase de conteúdo
sobreviveu *dentro* do parágrafo que corrigiu o achado 2, e a linha de `Limitações` não
existia. É o que a entrada 3 do histórico de `RC-T-126` já dizia em 04/set: *"a linha de
Limitacoes que o achado 1 pedia continua AUSENTE"*.

## 3. O conserto (critério de aceitação 2)

Foram três trocas, e cada uma exige que o trecho antigo apareça **exatamente uma vez**. Se o
dossiê não for o que a §2 leu, o script para. O diff integral está em
`outbox/tabelas/saida-aplicar-conserto.txt`: 4 linhas removidas, 19 acrescentadas.

- **A (L130):** *"É o que torna este `plan_found` legível;"* virou *"Isso diz que a rota
  declarada de `T-095` até este claim é uma cadeia bem formada de 3 passos não-conjecturais, e
  nada além disso: o motor compara as strings que o autor da entrada escreveu e não avalia a
  fórmula;"*. É a frase de estrutura que o parecer sugeriu, no lugar onde a leitura de conteúdo
  estava.
- **B (L141–L143):** a parte *"— o que já é conteúdo real (um harness que só sabe dizer sim não
  teria dito não aqui, e disse) —"* saiu. Entrou *"e isso é propriedade da entrada que o autor
  escreveu, não de `c₄(P_p)`: nem o caso nem o controle são controle de mérito sobre este claim
  (ver `Limitações`). Tampouco isolam `a`."*. A frase seguinte, que atribui a necessidade de
  `a` a `T-095` §9.1, ficou igual.
- **C (Limitações):** entrou um bloco novo, com data e origem, depois dos itens de 31/ago. Ele
  diz: a invariância à verdade do efeito declarado, o mecanismo (o critério é uma string que o
  autor também escreve como efeito), a medição de `RC-T-126` no motor `v001-9d1da09bef44` (o
  mesmo desta corrida), e a última frase: *"Quem ler `plan_found` neste dossiê lê a boa
  formação da entrada, não a fórmula."*

**Onde me afastei da redação sugerida, e por quê (papel, 9.1).** O parecer sugeriu *"medido em
`RC-T-126` trocando a forma fechada por uma falsa, com saída idêntica"*. Conferi a frase contra
a entrada 3 do histórico do parecer, e ela só vale para uma versão: em 04/set, o motor da
época **recusava** a troca de `RC-T-126` (a porta devolvia `CITACAO_QUEBRADA`) e ainda
aceitava a troca de um dígito (`4a²` por `5a²`). Depois, `T-181` tirou o motor do
repositório. Escrever *"saída idêntica"* sem versão seria falso para o motor de 04/set. Então a
linha nomeia a versão da medição e registra os dois fatos seguintes. A conclusão da linha não
muda: para a corrida *deste dossiê*, que usou `v001-9d1da09bef44`, o veredito não diz nada
sobre a fórmula.

Eu **não** escrevi *"nenhuma linha deste dossiê lê `plan_found` como evidência"*. Seria falso
enquanto a proposta 1 não for feita: L151–L153 ainda lê assim.

## 4. Conferências mecânicas (critérios 3 e 5)

Comando, a partir de `research/tarefas/T-137`: `node outbox/codigo/aplicar-conserto.js`.
O script lê só a cópia congelada do bundle e escreve só `outbox/dossie/evidencia.md`. Saída
de 2026-09-11, na íntegra, em `outbox/tabelas/saida-aplicar-conserto.txt`. Todas estas
conferências deram `OK`:

| conferência | resultado |
|---|---|
| (b) front matter idêntico byte a byte (`atualizado_em` **não** foi mexido) | OK |
| (d) `legado_claim_sha256`, `legado_evidencia_sha256` e `legado_registry_sha256` idênticos | OK ×3 |
| (c) bloco `^A-BRAIN-C-074` idêntico | OK |
| (c) seções `Enunciado-alvo`, `Escopo`, `Estado legado`, `Evidência registrada no legado`, `Evidências`, `Resultado esperado e obtido`, `Proveniência e reprodução` idênticas | OK ×7 |
| as nove seções `##`, com os mesmos nomes e na mesma ordem | OK |
| **morte:** parágrafo *"Harness de descoberta, rodado em 2026-08-31"* ainda em Controles | OK |
| **morte:** linha `caso` da tabela ainda em Controles | OK |
| **morte:** linha `controle` da tabela ainda em Controles | OK |
| *"conteúdo real"*, *"só sabe dizer sim"* e *"É o que torna este `plan_found` legível"* fora de Controles | OK ×3 |
| linha da invariância presente em `Limitações` | OK |

Proposto: 11.656 bytes, 214 linhas, gravado em LF. `sha256` com LF (papel, §6):
`78fbf07cc346f35ad98f4767844d0908324bc31d65f5444c8bf4d821fe55baaa`. Se o checkout converter
para CRLF, como no congelado, o `sha256` fica
`d74434f908a2cc4d08d89b3fd4e425793fa236a3926dc19e61f485b7b0842f55`.

**Anomalia de convenção, reportada e não resolvida aqui.** O congelado está em CRLF no disco. O
`digest_depois` da entrada 7 de `evidencia.log.md` (`779bff69c036`) é o prefixo do digest dos
bytes **brutos em CRLF**, não do digest com LF. O histórico deste arquivo registra, então, os
bytes da árvore de trabalho. Por isso publico os dois valores, e o integrador deve registrar o
`digest_depois` na convenção que o próprio histórico já usa.

## 5. O que ficou fora, e o destino de cada item

- **L151–L153 e L158–L159** (achados 5 e 6 de `RC-T-126`): proposta 1 em `propostas.md`, com
  critério de morte;
- **L189–L194**, a regeneração da corrida depois de `T-181`: proposta 2, com critério de morte
  que protege o registro de que a corrida aconteceu;
- **L126**, *"os dois limites que `research/schemas/execucao.schema.md` obriga a declarar"*: o
  schema está `arquivado` desde `T-181`, conforme a cópia congelada. A frase está na seção que
  eu editei, mas não lê o veredito como mérito, e o objetivo não a cobre. Registro aqui e não
  proponho nada: a frase continua verdadeira sobre o que o schema exigia na data da corrida.

## 6. Para o `revisor-integrador`: como aplicar

1. **Pré-condição.** O `sha256` dos bytes brutos de `research/evidencias/brain/C-074/evidencia.md`
   no disco tem de ser `779bff69c03666189b8ec462d04be4c48378dfe0383a1416a1bd66e9de3f32b9`, ou
   o digest com LF tem de ser `0cd9a83db018bfcee21fd7da566eac3a7360dde7a4d481adada4fc77cce111f2`.
   Se não for nenhum dos dois, o dossiê mudou depois da montagem, e **não se aplica**. Nesse
   caso, rode de novo `aplicar-conserto.js` contra a nova versão: ele para se algum trecho
   antigo não existir mais.
2. **Aplicação.** Copie `outbox/dossie/evidencia.md` por cima do dossiê. O front matter é o
   mesmo, byte a byte. Se o integrador quiser mudar `atualizado_em`, a decisão é dele: eu não
   mudei.
3. **Linha de histórico proposta** para `evidencia.log.md`, com `digest_depois` calculado depois
   de aplicar:

   `| 8 | <data da aplicação> | revisor-integrador | T-137, integração | correcao | troca a frase de conteúdo de Controles e ground truth por uma de estrutura e acrescenta a Limitações a invariância do veredito do harness à verdade do efeito declarado (RC-T-126 achado 1); o parágrafo da corrida e a tabela caso/controle ficam | <digest> |`
4. **Nada disto promove `C-074`.** A fase continua `preparada`. `rigor`, `estado_epistemico`
   e `originalidade` não mudam.

## 7. Limitações

- O script confere o conserto contra a **cópia congelada**, não contra o arquivo vivo. A
  pré-condição da §6 é o que liga os dois;
- *"a frase de conteúdo saiu"* foi conferido por três cadeias literais, por `/conte[uú]do/i`
  (que não casa nada no proposto) e pela minha leitura da seção. É zero para essas cadeias e para uma leitura. Não é prova de que nenhuma outra
  redação ainda leia o veredito como mérito, e o `revisor-critico` deve ler a seção proposta
  inteira;
- não reexecutei nenhuma corrida: o motor não existe mais no disco. Tudo que a linha nova diz
  sobre o comportamento do motor vem de `RC-T-126` e do histórico dele, ambos congelados no
  bundle.

## 8. A estrutura abstrata se aplica a outra frente?

**Sim.** A estrutura é esta: um veredito verde de instrumento cujo critério de sucesso foi
escrito pela mesma mão que escreveu a entrada, e que depois é citado como controle de mérito
num documento canônico. O conserto troca a leitura de mérito pela de estrutura e mantém o
registro da corrida. **Frentes candidatas:** qualquer dossiê que cite um instrumento que
compara a entrada consigo mesma. `OP-544` descreve a mesma família no avaliador de asserções
sobre o CSV de `T-095`. **Custo de testar:** uma busca pelo nome do instrumento nos dossiês,
e uma leitura por hit. **Risco de falsa analogia:** alto onde o instrumento avalia de fato o
objeto, como o resolvedor exato de `T-095` §9.1. Ali o veredito tem conteúdo, e trocar a
leitura dele apagaria evidência real.
