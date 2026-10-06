---
id: RES-T-191
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-191
papel: agente-cientifico
ator: agente-4
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# T-191 — candidato a modulo vivo do vinculo OP-para-tarefa (`RE_B2` com recorte de `OP-752`)

Bundle: `bundle:48b97452-79f0-4d57-916d-7c6a22c6075f`, montado por `agente-4` na etapa 0 desta
mesma rodada (evento de `contexto_pronto`). Toda leitura de fonte vem de `bundle/arquivos/`,
exceto o acervo vivo (`research/oportunidades/**`, `research/tarefas/*/`) e a arvore de
`npm test`, declarados em `Exclusoes` do manifesto como corpus vivo lido sem escrita.

## 0. Pre-registro, escrito com a tarefa em `executando`, ANTES de qualquer medicao

### Definicoes fixadas antes de medir

- **`RE_B2`**: a constante exportada por
  `bundle/arquivos/research/tarefas/T-172/outbox/codigo/medir-vinculo-b2-full-acervo.js`
  (copiada ali de `T-167/medir-orfas-v2.js`). O candidato **nao importa** o script congelado
  (que mora numa outbox): declara a mesma fonte textual, e o teste do candidato confere `RE_B2.source` e `RE_B2.flags` contra o script
  congelado.
- **Formula de `RES-T-172` §2 ("texto inteiro")**: para cada `OP-*.md` (sem `.log.md`) do
  acervo, o conjunto de `T-NNN` casados por `RE_B2` no corpo inteiro unido ao do `.log.md`
  companheiro; universo = OPs com ao menos um casamento por `REGEX_ANTIGA` ou `RE_B2`; alcance =
  quantas dessas tem casamento por `RE_B2`; falso positivo = `T-NNN` casado sem pasta em
  `research/tarefas/`.
- **Recorte de `OP-752` ("decisao")**: o mesmo, trocando o corpo inteiro pela secao que comeca
  na linha `## Decisão` ou `## Decisao` (comparacao apos `normalize("NFC")`, sem distinguir
  caixa) e termina na proxima linha que comeca com `## ` ou no fim do arquivo; o `.log.md`
  continua entrando inteiro. OP sem a secao contribui so com o `.log.md`.

### Hipotese

Se o casamento de `RE_B2` for restrito a secao `## Decisão` e ao `.log.md`, entao o vinculo
falso `OP-751 -> T-050` (frase de exemplo na secao `## Oportunidade`) sai, porque o carimbo
real e escrito pelo planejador na `## Decisão` e no historico, e a prosa ilustrativa fica nas
outras secoes.

### Predicoes

1. O candidato, no modo "texto inteiro", devolve **exatamente** o mesmo conjunto de pares
   `(OP, T-NNN)` que a formula do script congelado de `T-172` aplicada ao mesmo acervo, no
   mesmo instante (igualdade de conjunto, nao so de contagem).
2. No modo "decisao", `OP-751 -> T-050` nao aparece.
3. No modo "decisao", zero `T-NNN` inexistente.
4. Pares que o modo "texto inteiro" acha e o modo "decisao" perde: nao prevejo o numero. Cada
   um sera classificado, olhando o trecho casado, como **falso removido** (o `T-NNN` aparece
   como citacao, exemplo ou referencia e nao como encaminhamento da OP) ou **verdadeiro perdido**
   (o trecho e o carimbo de encaminhamento desta OP, so que fora da `## Decisão` e ausente do
   `.log.md`).
5. `npm test` numa copia da arvore: o mesmo resultado (exit code e contagem de testes
   reprovados) com e sem o candidato aplicado.

### Criterio de sucesso

Predicoes 1, 2, 3 e 5 confirmadas, e zero **verdadeiro perdido** na predicao 4.

### Criterio de morte (contrato de `tarefa.md`, mais o de `OP-752`)

- **ramo 1**: o modo "texto inteiro" do candidato nao reproduz o conjunto de pares da formula
  congelada sobre o acervo do dia;
- **ramo 2**: `npm test` na copia com o candidato reprova algum teste que passa na copia sem ele;
- **ramo 3** (`OP-752`): o modo "decisao" ainda le `OP-751 -> T-050`.

Qualquer ramo dispara: estado `falhou`. **Verdadeiro perdido > 0** nao e morte do contrato, mas
impede `passou`: o estado vira `inconclusivo` para a escolha do recorte, com a lista publicada.

### Rigor pretendido

R2: medicao completa sobre o acervo vivo do dia com controle positivo (`OP-003`, `OP-105`,
recuperados por grifo em `RES-T-172`) e controle negativo (`OP-751 -> T-050`), e igualdade de
conjunto contra o instrumento congelado. Nao e prova de que o recorte e semanticamente correto
para OPs futuras.

Pre-registro carimbado antes da primeira medicao: `sha256` (LF) desta secao 0 inteira, como o
arquivo estava em 2026-10-06T16:36:26Z, `80fc3d31f00c91d841fb6922ea82b328e3143e7aa6d97fd3851a9c34da8c9bde`
(`tr -d '\r' < resultado.md | sha256sum`, gravado no scratchpad da sessao antes de rodar
`medir-t191.js`). A primeira corrida de `medir-t191.js` foi as 16:37:46Z; a corrida gravada, as
16:45:39Z.

---

## 1. Medicao

Comando: `node research/tarefas/T-191/outbox/codigo/medir-t191.js --gravar`, saida integral em
`outbox/tabelas/medicao-t191.json` (`medido_em` 2026-10-06T16:45:39.840Z). O script executa os
bytes congelados de `T-172` (sha256 `d1d4c4701a16662512e6aa5027594b0660ca1737b62e37197568a57d13d1a264`,
conferido dentro do script) como se morassem no caminho vivo, e o candidato nos dois modos, no
mesmo processo. A fotografia do acervo (nome, tamanho e mtime de cada arquivo de
`research/oportunidades/`, e a lista de pastas `T-NNN`) e igual antes e depois:
`b8c2f682b9c1b2a89c7afafde7903292f904feafab2c26557ecb103c3a32add1`, 1711 arquivos, `estavel: true`.

| grandeza (contagem absoluta, acervo de 2026-10-06) | formula congelada de T-172 | candidato "texto" | candidato "decisao" |
|---|---:|---:|---:|
| `OP-*.md` lidas | 852 | 852 | 852 |
| OPs com carimbo por alguma regex (universo de T-172) | 71 | — | — |
| alcance `RE_B2` / regex de producao, no universo | 71 de 71 / 61 de 71 | — | — |
| pares `(OP, T-NNN)` por `RE_B2` | 72 | 72 | 70 |
| OPs com ao menos um par | 71 | 71 | 69 |
| `T-NNN` sem pasta em `research/tarefas/` | 0 | 0 | 0 |
| pares so na congelada / so no candidato | — | 0 / 0 | — |

A formula de `RES-T-172` §2, no acervo de hoje, da **71 de 71 (candidata) vs 61 de 71
(producao)**, contra os 41 de 41 vs 32 de 41 de 2026-09-17: o numero mudou com o acervo, como o
contrato previa; o que o criterio de morte testa e a formula.

## 2. Predicoes, verificadas

1. **Igualdade de conjunto no modo "texto": confirmada.** 72 pares nos dois lados,
   `so_na_congelada: []`, `so_no_candidato: []`, e `RE_B2` com a mesma `source` e `flags`
   (`re_b2_igual_ao_candidato: true`). Ramo 1 do criterio de morte: nao dispara.
2. **`OP-751 -> T-050` fora do modo "decisao": confirmada** (`controle_negativo_OP_751_T_050:
   "ausente"`; no modo "texto" ele esta `presente`, o que mostra que o controle exercita o
   recorte). Ramo 3: nao dispara. Controles positivos `OP-003 -> T-012` e `OP-105 -> T-052`
   (recuperados por grifo em `RES-T-172`) presentes nos dois modos.
3. **Zero `T-NNN` inexistente no modo "decisao": confirmada.**
4. **Pares perdidos pelo recorte: 2**, classificados lendo o trecho que `medir-t191.js` publica em
   `perdidos_pelo_recorte`:

   | par | secao do casamento | trecho (resumo) | classificacao |
   |---|---|---|---|
   | `OP-751 -> T-050` | `## Oportunidade`, linha 20 | "Uma redacao futura como \"Tarefa derivada: `T-050`\"..." — exemplo hipotetico | falso removido |
   | `OP-790 -> T-208` | `## Busca de duplicata`, linha 35 | "`OP-624` ... foi encaminhada para T-208" — o carimbo citado e o de `OP-624`, nao o de `OP-790` | falso removido |

   **Verdadeiro perdido: 0.** `OP-790 -> T-208` e um segundo vinculo falso de `RE_B2` sobre o
   texto inteiro que nem `OP-751` nem `OP-752` tinham nomeado; `OP-624 -> T-208`, o carimbo real
   citado ali, continua no modo "decisao" (lido na `## Decisão` de `OP-624`).
5. **`npm test` igual com e sem o candidato: confirmada.** Ver secao 4.

## 3. Anomalia — o recorte pre-registrado ainda le um vinculo falso, e ele vem do `.log.md`

Reportada antes de interpretar (papel §7). **Esperado**: o recorte de `OP-752` remove os vinculos
de prosa ilustrativa. **Observado**: no modo "decisao", `OP-752 -> T-050` continua saindo. A
linha que o produz e a entrada 1 do `.log.md` de `OP-752` (criacao, `sistema`), cujo motivo
copia o titulo da OP — e o titulo cita o exemplo de `OP-751`, "Tarefa derivada: T-050". Ou seja,
a propria OP que pede o conserto e uma instancia do defeito no braco `.log.md` do conserto que
ela pede. **Por que e estranho**: as predicoes 2 e 3 passam, porque o controle negativo
pre-registrado e so `OP-751 -> T-050`, e `T-050` existe; o criterio de morte de `OP-752`, lido
ao pe da letra, tambem passa.

Analise **exploratoria, escrita depois de ver o resultado, e que nao sustenta o estado**:
`node research/tarefas/T-191/outbox/codigo/explorar-t191.js --gravar`
(`outbox/tabelas/exploracao-t191.json`, 2026-10-06T16:46:01.610Z):

- dos 70 pares do modo "decisao", **2 vem so do `.log.md`** e os **2 sao falsos** pela leitura
  da linha: `OP-752 -> T-050` (acima) e `OP-577 -> T-001`, cuja marca no historico foi
  **retirada** pela entrada 8 do mesmo `.log.md` (dono, 2026-09-05: "a marca 'Encaminhada para
  T-001' foi retirada"); o vinculo real de `OP-577`, `T-158`, vem da `## Decisão`;
- os 68 casamentos dentro da secao `## Decisão` tem so tres formas — "Encaminhada para `T-NNN`"
  (58), com negrito (9) e "Tarefa derivada: `T-NNN`" (1) — e **nenhuma** linha casada cita outra
  OP. Isso nao prova que os 68 sao vinculos certos: nao foram lidos um a um.

**Teste que distingue**: medir, com pre-registro proprio, o recorte so `## Decisão` (sem log) e
o recorte com log filtrado (entrada de `reclassificacao` sem `correcao` posterior), contra os
dois controles negativos de log acima. Nao mudei o padrao do candidato depois de ver os dados:
trocar o recorte agora seria escolher a regra pelo resultado. Fica em `propostas.md` como
oportunidade (`residuo-de-conserto`), para que a decisao seja de outro ator.

## 4. `npm test` numa copia da arvore

Saida resumida em `outbox/tabelas/npm-test-copia.txt`. Copia por `tar` da arvore viva sem
`.git` e sem `.claude` para o scratchpad da sessao; `TMP`/`TEMP` apontados para o scratchpad.

| corrida | testes | pass | fail | skipped | exit |
|---|---:|---:|---:|---:|---:|
| linha de base (copia sem o candidato) | 385 | 374 | 3 | 8 | 1 |
| copia com o candidato aplicado | 391 | 380 | 3 | 8 | 1 |

O candidato aplicado e: o modulo em `research/ferramentas/`, o teste em `research/testes/` e uma
linha em `test/run.js` (`ARQUIVOS`). Ele acrescenta 6 testes, os 6 passam, e o conjunto de
falhas e **identico** nas duas corridas (`diff` vazio): `T-174 E3.7` e `E3.8` (precisam de
`git show 31a9b3fc`, e a copia nao tem `.git`) e "a projecao cita a norma de autoridade no
endereco que existe" (`nucleo.test.js:236`, ancora por numero de linha em `AGENTS.md`). As tres
ja estao registradas como falhas das duas versoes em `OP-853`; nenhuma toca o vinculo
OP-tarefa. Ramo 2 do criterio de morte: nao dispara. **Limite**: `npm test` **verde** nao foi
observado em lugar nenhum — o que esta medido e "o candidato nao muda o resultado da suite".
As duas corridas usaram a mesma copia, em sequencia; a primeira pode ter deixado arquivos na
copia, e isso vale para as duas.

## 5. O que o candidato e, e o que fica para quem instala

- `outbox/codigo/vinculo-oportunidade-tarefa.js` — modulo; destino sugerido
  `research/ferramentas/vinculo-oportunidade-tarefa.js`. So usa modulos nativos do Node.
  Exporta `RE_B2`, `secaoDecisao`, `vinculosDaOportunidade(op, {modo})` (padrao `"decisao"`),
  `lerOportunidades`, `tarefasExistentes`, `vinculosDoAcervo`, `main`.
- `outbox/codigo/vinculo-oportunidade-tarefa.test.js` — teste; destino sugerido
  `research/testes/`, mais a linha em `test/run.js`. Acha o modulo ao lado ou em `../ferramentas`.
- **Nao feito, e declarado**: `retrospectiva.js` (`medirNaoAplicado`) **nao** foi ligado ao
  modulo. O consumidor le hoje o sentido TAREFA -> OP (`tarefa.md` citando `OP-NNN`, linhas
  995-1010 do arquivo congelado), e o teste de `operacao.test.js` (linhas 2212-2251) fixa esse
  sentido; trocar ou somar o sentido OP -> tarefa muda o que a retrospectiva imprime e e medicao
  propria. Proposta em `propostas.md`. O objetivo da tarefa ("para que `retrospectiva.js` ... leia
  o MESMO codigo") fica, portanto, **meio cumprido**: o codigo compartilhado existe; o consumidor
  ainda nao o le.
- `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js` nao foi tocado (contrato).

## 6. Classificacao da saida

**Estado de execucao: `passou`** — no sentido estrito do papel: as predicoes 1, 2, 3 e 5 se
confirmaram, a predicao 4 deu zero verdadeiro perdido, e nenhum dos tres ramos do criterio de
morte disparou. Nao significa que o recorte esta certo: a anomalia da secao 3 mostra um falso
positivo que o recorte pre-registrado mantem (`OP-752 -> T-050`), e outro (`OP-577 -> T-001`)
pelo mesmo braco. **Rigor alcancado: R2** sobre o acervo de 2026-10-06, com igualdade de
conjunto contra o instrumento congelado e controles positivo e negativo. Nao promove claim e nao
instala nada no vivo.

## 7. Transferencia — a estrutura abstrata deste resultado se aplica a outra frente?

**Sim.** Estrutura: um extrator por regex sobre documento inteiro le citacao como se fosse
declaracao propria; restringir a uma secao canonica remove a citacao, mas um historico que
**copia** texto do documento (titulo no motivo de criacao) reintroduz a citacao pelo outro
braco. Frentes candidatas: qualquer leitor de carimbo em `.md` + `.log.md` do fluxo (por
exemplo o vinculo tarefa -> OP de `retrospectiva.js`, e leitores de `Decisão` em pareceres).
Custo de testar: uma varredura somente-leitura por extrator, como `explorar-t191.js`. Risco de
falsa analogia: historicos que nao copiam o titulo nao tem o defeito; transferencia gera
hipotese, nao prova.
