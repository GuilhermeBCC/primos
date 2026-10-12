---
id: RES-T-238
tipo_documento: evidencia.resultado_experimental
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-238
criado_em: 2026-10-11
atualizado_em: 2026-10-11
---

# T-238 — rota de ferramenta para overlay datado em documento preparada/validada (candidato, OP-890)

Executor: `cientifico-T238-s1`. Bundle `bundle:b96b567a-9447-437d-bf19-0982f642ead0`. Toda a ideia e o
codigo pertencem a Guilherme Farias Lima; este documento organiza, implementa e mede. Excecao a `DEC-012`
autorizada pelo dono (ordem de 2026-10-11, registrada na tarefa).

## 0. Pre-registro (a hipotese e o criterio vem da tarefa; o desenho foi fixado ao escrever o codigo, antes das medicoes abaixo)

- **Hipotese:** se existir uma rota que calcule o resultado como `antes[0..p] + bloco + antes[p..]` e recuse tudo o
  mais, entao um overlay datado entra em documento ja existente sem alterar 1 byte fora do bloco e com entrada no
  `.log.md`, porque nenhuma outra escrita no alvo existe no caminho de codigo.
- **Predicao:** (P1) nos 4 casos reais (T-228 A3, T-228 A5, T-227 psq, T-227 C-020), remover o bloco inserido a mao e
  reaplicar com a ferramenta reproduz o documento vivo byte a byte; (P2) o sha256 do corpo verbatim e igual antes e
  depois; (P3) o `.log.md` ganha a entrada `n+1` com `extensao` e `digest_depois` igual ao digest do arquivo gravado;
  (P4) cada mutacao do candidato que quebra um invariante e pega pela suite.
- **Criterio de morte (da tarefa, sem alteracao):** falha se a rota alterar qualquer byte do corpo verbatim, ou nao
  gravar entrada no `.log.md`, ou se algum teste existente passar a falhar (saida do teste novo e de `npm test` numa copia).
- **Rigor pretendido:** R1 (teste automatizado + prova de ida-e-volta sobre os casos reais).
- **Ferramenta viva:** nao alterada. Escolha de desenho: ferramenta **vizinha** (`sobrepor-nota.js`) e nao rota nova em
  `preparar-linhagem.js`, porque `aplicar` tem contrato de criacao (recusa destino existente, l.415 do congelado) e
  misturar o ato oposto no mesmo arquivo enfraqueceria a recusa que protege a criacao.

## 1. Candidato e instrucao de aplicacao (para o `revisor-integrador`, depois do parecer)

Arquivos na outbox (sha256 com LF, `tr -d '\r' < f | sha256sum`; `grep -c $'\r'` = 0 nos quatro `.js`):

| arquivo | sha256 (LF) | papel |
|---|---|---|
| `codigo/sobrepor-nota.js` | `0d7fb4755bc5f15a62f9ac61f568f31be1c26c2816029e51b83c0232700ebe24` | ferramenta nova, 256 linhas (versao r2) |
| `codigo/sobrepor-nota.test.js` | `747852b19764bc1a064d025652329c086c5e495215672668231f786ae96d8dcb` | suite, 36 testes, 279 linhas; testes registrados sob require.main e interface exportada |
| `codigo/rodar-em-copia.js` | `2a2c1791648e6deab4af371073e115ce1da645505f4a47d0e863763215e8adbc` | monta arvore temporaria e roda a suite (nao se instala) |
| `codigo/mutacoes.js` | `de3746ab22c8cf0270aa5b3aad7ee8efe1c695203fe01ba5692a6f5e87b23a53` | 15 mutacoes contra a suite (nao se instala) |

Aplicacao exata. Cada `sha256sum` e conferido IMEDIATAMENTE antes da escrita que ele protege; divergencia = parar.

1. `sha256sum research/ferramentas/historico.js` == `c0d8247080b40c056f1da45aa438c18425ff14e16d4d72a02fd137cd93d94742` e
   `sha256sum research/ferramentas/metadata.js` == `0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882`
   (a ferramenta nova `require`-ia os dois; se mudaram, rode a suite antes de instalar).
2. `test ! -e research/ferramentas/sobrepor-nota.js`; `sha256sum research/tarefas/T-238/outbox/codigo/sobrepor-nota.js` ==
   `0d7fb475…e24`; entao `cp research/tarefas/T-238/outbox/codigo/sobrepor-nota.js research/ferramentas/sobrepor-nota.js`.
3. `test ! -e research/testes/sobrepor-nota.test.js`; `sha256sum research/tarefas/T-238/outbox/codigo/sobrepor-nota.test.js` ==
   `747852b1…dcb`; entao `cp` para `research/testes/sobrepor-nota.test.js`.
4. `sha256sum test/run.js` == `6739f1cdac0ed70bdd7ba033ac5f83b931a1c008ed35b720c0062eb323753df0` (medido em 2026-10-11);
   entao, na lista `ARQUIVOS`, inserir depois de `  "research/testes/busca-literal.test.js",` a linha
   `  "research/testes/sobrepor-nota.test.js",` (na copia ficou na l.27; `tabelas/` nao guarda esse diff, so o grep:
   `27:  "research/testes/sobrepor-nota.test.js",`).
5. Conferir: `node --test research/testes/sobrepor-nota.test.js` (36/36, 0 skip) e `npm test`.
6. Historico: `research/ferramentas/sobrepor-nota.js` e o teste sao arquivos novos sob `research/`; se o portao exigir
   `.log.md` (nao conferido, fora do bundle), motivo: "OP-890 / T-238: rota de overlay datado para documento
   preparada/validada existente, corpo verbatim intacto, entrada de historico `extensao`".

**Como o integrador usa** (um overlay novo; os quatro casos reais ja estao aplicados e a ferramenta os recusa como
`JA_APLICADO`):

```
node research/ferramentas/sobrepor-nota.js --alvo research/linhagens/psq/PSQ-<x>.md --local cabecalho \
  --texto-arquivo <nota.txt> --motivo "<causa, >=20 caracteres>" --papel revisor-integrador --origem T-<n> \
  [--data AAAA-MM-DD] [--atualizar-data] [--simular]
node research/ferramentas/sobrepor-nota.js --alvo research/evidencias/brain/C-xxx/evidencia.md \
  --local antes-de-secao --secao "## Limitações" --texto-arquivo <nota.txt> ...
```

Rode primeiro com `--simular` (imprime sha256 antes/depois, posicao, fase e nao escreve). `--texto-arquivo` traz o
texto cru: a primeira linha leva a data `AAAA-MM-DD`; em `cabecalho` a ferramenta prefixa `> `; em `antes-de-secao`
o texto traz o proprio titulo `## ...`.

## 2. O que a rota faz

| item | comportamento | onde (`sobrepor-nota.js`) |
|---|---|---|
| local `cabecalho` | insere `>` + texto citado depois da ultima linha do bloco `> **Documento migrado…`, antes da linha `---` que abre o corpo verbatim | `posicaoCabecalho`, `blocoCabecalho` |
| local `antes-de-secao` | insere texto + linha vazia imediatamente antes da linha de titulo exata `--secao`, que precisa ser unica | `posicaoSecao` |
| invariante 1 | gera `novo`, desfaz (remove o bloco, restaura a data) e exige igualdade com o original antes de gravar | `INVARIANTE` |
| invariante 2 | `cabecalho`: sha256 do corpo verbatim (da linha `---` ate o fim) igual antes e depois | `CORPO_ALTERADO` |
| log | `.log.md` precisa existir antes de qualquer escrita; entrada `extensao` via `appendHistory`; se falhar, o alvo volta ao original | `LOG_AUSENTE`, `LOG_FALHOU` |
| datado e idempotente | primeira linha do texto com `AAAA-MM-DD`; bloco identico ja presente e recusado | `SEM_DATA`, `JA_APLICADO` |
| recusas | fase `migrada` ou `legado` (coluna de fase de `propriedade.md` pelo destino), caminho em `fontes-legadas/`, alvo com CR, texto com linha `---`, motivo < 20 caracteres, sem `--papel`/`--origem`, data invalida, ancora ausente ou duplicada | idem codigos |
| `--atualizar-data` | unica excecao a "so a insercao muda": reescreve `atualizado_em` do front matter, a pedido | `atualizarData` |

## 3. Resultados contra o pre-registro

Todos os comandos rodam da raiz do repositorio vivo; nenhuma escrita fora de `research/tarefas/T-238/outbox/` e de
diretorios temporarios.

| medida | comando | resultado |
|---|---|---|
| P1, P2, P3, recusas e allowlist (r2: 36 testes) | `node research/tarefas/T-238/outbox/codigo/rodar-em-copia.js` (arvore temporaria com o layout pos-instalacao, `node --test`) | 36 testes, 36 pass, 0 fail, 0 skip (`tabelas/teste-em-copia.txt`) |
| P1 por caso | 4 testes `caso real …` dentro da mesma saida | T-228 A3, T-228 A5, T-227 psq (com `--atualizar-data`) e T-227 C-020 (`antes-de-secao` + `--atualizar-data`): igualdade byte a byte com o documento vivo |
| P4 | `node research/tarefas/T-238/outbox/codigo/mutacoes.js` | 15 de 15 mutacoes pegas (r2; as 9 primeiras abaixo, mais M10-M15 dos novos guardas) (`tabelas/mutacoes.txt`): posicao +1 byte, log nao gravado, tipo errado no log, aceita `migrada`, nao restaura alvo, duplica bloco, `--simular` escreve, escreve em `fontes-legadas/`, apara o fim do corpo |
| CLI | execucao manual em arvore temporaria, depois `node research/ferramentas/historico.js deriva` na mesma arvore | `entrada: 2`; `0 arquivo(s) mudaram fora do protocolo` (digest do log confere) |
| `npm test` antes, repo vivo | `npm test` (inicio da sessao) | `tests 396`, `pass 388`, `fail 0`, `skipped 8`, `exit=0` (`tabelas/npm-test-antes.txt`) |
| `npm test` antes, copia | copia do repositorio sem `.git`, `.claude`, `.rag`, `primesieve_src`, `node_modules` (robocopy) | `tests 396`, `pass 386`, `fail 2`, `skipped 8`, `exit=1` (`tabelas/npm-copia-antes.txt`) |
| `npm test` depois, copia | mesma copia com `sobrepor-nota.js`, o teste e a linha em `test/run.js` instalados | `tests 419`, `pass 409`, `fail 2`, `skipped 8`, `exit=1` (`tabelas/npm-copia-depois.txt`) |

Os 2 `fail` da copia sao os **mesmos antes e depois**: `T-174 E3.7` e `T-174 E3.8` (`frente-cientifica.test.js`),
que chamam `git show 31a9b3fc:research/ferramentas/despertar.js` e retornam `128` porque a copia nao tem `.git`
(medido no texto de `tabelas/npm-copia-antes.txt`). Artefato do ambiente de copia, nao do candidato; no repo vivo
os mesmos testes passam (`fail 0`). Delta do candidato na copia: `+23 tests`, `+23 pass`, `+0 fail`, `+0 skipped`.
**Criterio de morte nao disparado.**

## 4. Limites e anomalias (nao silenciados)

1. **A ida-e-volta nao le a pre-imagem do git.** O teste remove o bloco do documento vivo e reaplica; se a insercao
   manual tivesse alterado tambem algum byte fora do bloco, a ida-e-volta nao o veria (o "antes" e derivado do "depois").
   O que ela prova: a ferramenta reproduz exatamente a posicao, o prefixo `> ` e a linha em branco que o integrador usou.
   Uma checagem contra `git show <commit>^:caminho` ficou fora do bundle congelado.
2. **C-020 nao tem linha em `propriedade.md`** (medido: nenhuma linha da tabela tem destino `research/evidencias/brain/C-020/evidencia.md`). Por isso a allowlist (secao 6) aceita `sem-linha` SO para `research/evidencias/brain/*/evidencia.md`; em `research/linhagens/**` a linha e obrigatoria. Qualquer outro caminho e recusado, haja ou nao `.log.md`.
3. **Fase `validada` x `preparada` nao e distinguida**: a ferramenta aceita ambas, como pede a tarefa.
4. **Alvo com CRLF e recusado** (`.gitattributes` fixa LF); nenhum dos quatro casos tem CR.
5. **`--atualizar-data` e opcional**. T-228 nao mexeu em `atualizado_em` nos dois psq; T-227 mexeu nos outros dois. A ferramenta
   nao impoe uma das praticas.
6. **Entrada `extensao` no log cobre so o alvo.** O texto do overlay e do autor da nota, nao da ferramenta; a ferramenta
   nao julga o mérito da nota nem exige a barra do §2.5 de `AGENTS.md` (isso continua sendo o ato do integrador).
7. **Nao testado**: front matter com `---` dentro de string, dois blocos `> **Documento migrado` no mesmo arquivo.

## 5. Classificacao

Estado de execucao: `passou`, R1. `passou` significa apenas que o criterio pre-registrado foi satisfeito. Nao e
claim, nao promove nada, e nao substitui o parecer de merito nem a conformidade.

**A estrutura abstrata se aplica a outra frente?** Sim, a ferramentas que hoje so tem o ato "criar" e deixam "estender"
para a mao: qualquer documento gerado com cabecalho de proveniencia (por exemplo `projetar.js`, `migrar.js`) ao qual se
queira acrescentar nota datada. Estrutura: insercao pura + prova de ida-e-volta + log. Custo de testar: uma sessao
por ferramenta; risco de falsa analogia: documento gerado por projecao e regenerado e perderia a nota.

Interacao com tarefas paralelas: T-237 altera a norma de superficies (`FONTES-E-ESCRITA.md`); esta tarefa nao a toca.
A ferramenta le a tabela de propriedade, nao a norma de superficies; uma mudanca de T-237 nao muda o codigo, mas pode
mudar a lista de alvos legitimos (hoje a ferramenta so recusa `fontes-legadas/`, `migrada` e `legado`).

## 6. Devolucao RC-T-238 (maior) / OP-906 — correcao r2 (2026-10-12)

Bundle remontado `bundle:ffc8831c-6b25-4d30-8e5c-d95e10802837` (inclui o parecer e a OP-906; hashes de PSQ-complexidade
atualizados porque T-232 acrescentou uma segunda nota ao documento, o que o teste de caso real agora cobre extraindo todas as notas).
Pre-imagem do git (pergunta 4 do parecer) e do critico; nao refeita aqui.

| achado | correcao | prova |
|---|---|---|
| 1 maior: `sem-linha` prosseguia (PAPEIS.md aceito com `--simular`) | `ALLOWLIST` explicita em `sobrepor-nota.js`: `research/linhagens/**.md` (linha obrigatoria, fase preparada ou validada) e `research/evidencias/brain/*/evidencia.md` (sem-linha aceito; se houver linha, preparada ou validada). Fora disso: `FORA_DA_ALLOWLIST`, antes de qualquer outra checagem; `sem-tabela`/`sem-linha` em linhagem: `FASE_NAO_DEMONSTRADA`; fase fora de preparada/validada: `FASE_NAO_PERMITIDA` | 8 testes `allowlist: recusa …` (PAPEIS.md, schema, taxonomia, tarefa, `research/linhagens/../governanca/PAPEIS.md`, `brain/*/outro.md`, `evidencias/outra/…`, `AGENTS.md`), cada um com `.log.md` presente e alvo/log intactos; M10, M11, M14, M15 |
| 2 menor: `fontes-legadas/` sensivel a caixa | comparacao em minusculas sobre o caminho resolvido, mais `..` e caminho absoluto | teste `Fontes-Legadas/brain/x.md`; M12 |
| 4 menor: byte invalido virava U+FFFD | leitura com `TextDecoder("utf-8", {fatal:true, ignoreBOM:true})`; gravacao por `Buffer`; `UTF8_INVALIDO` | teste com bytes `FF FE` (alvo intacto byte a byte), teste de BOM preservado; M13 |
| 3 menor (CR) | inalterado: recusa mantida, 71 de 637 dossies/linhagens no working tree tem CRLF (numero do parecer, nao regenerado aqui) | — |

Medidas (copia exclusiva `scratchpad/t238-r2/copia`, robocopy sem `.git`): `npm test` antes `tests 396, pass 386, fail 2, skipped 8`;
depois `tests 432, pass 422, fail 2, skipped 8`; os 2 fail sao os mesmos T-174 E3.7/E3.8 (sem `.git` na copia). Delta: +36 tests, +36 pass, 0 novo fail.
Saidas: `tabelas/npm-copia-antes.txt`, `tabelas/npm-copia-depois.txt`, `tabelas/teste-em-copia.txt`, `tabelas/mutacoes.txt`.
Nota: a fase de C-020 continua sem linha na tabela; a regra de allowlist para dossies e de caminho, nao de fase.
