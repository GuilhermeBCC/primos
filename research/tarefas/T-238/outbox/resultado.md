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
| `codigo/sobrepor-nota.js` | `8494235e514b953296b094c0554c8b01ec2ee9e90963421996da608a1abfc8fa` | ferramenta nova, 234 linhas |
| `codigo/sobrepor-nota.test.js` | `8b26ee6a2e586ae788dfb5f6fbef32a00d0bedc8524b4d634545d5eb84b89c2e` | suite, 23 testes, 223 linhas; testes registrados sob require.main e interface exportada |
| `codigo/rodar-em-copia.js` | `2a2c1791648e6deab4af371073e115ce1da645505f4a47d0e863763215e8adbc` | monta arvore temporaria e roda a suite (nao se instala) |
| `codigo/mutacoes.js` | `953b242ed7e67ebf3ccf7422d83a135ae831fcc73ed0d3e4a5265c717ede8fc8` | 9 mutacoes contra a suite (nao se instala) |

Aplicacao exata. Cada `sha256sum` e conferido IMEDIATAMENTE antes da escrita que ele protege; divergencia = parar.

1. `sha256sum research/ferramentas/historico.js` == `c0d8247080b40c056f1da45aa438c18425ff14e16d4d72a02fd137cd93d94742` e
   `sha256sum research/ferramentas/metadata.js` == `0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882`
   (a ferramenta nova `require`-ia os dois; se mudaram, rode a suite antes de instalar).
2. `test ! -e research/ferramentas/sobrepor-nota.js`; `sha256sum research/tarefas/T-238/outbox/codigo/sobrepor-nota.js` ==
   `8494235e…8fa`; entao `cp research/tarefas/T-238/outbox/codigo/sobrepor-nota.js research/ferramentas/sobrepor-nota.js`.
3. `test ! -e research/testes/sobrepor-nota.test.js`; `sha256sum research/tarefas/T-238/outbox/codigo/sobrepor-nota.test.js` ==
   `8b26ee6a…c2e`; entao `cp` para `research/testes/sobrepor-nota.test.js`.
4. `sha256sum test/run.js` == `6739f1cdac0ed70bdd7ba033ac5f83b931a1c008ed35b720c0062eb323753df0` (medido em 2026-10-11);
   entao, na lista `ARQUIVOS`, inserir depois de `  "research/testes/busca-literal.test.js",` a linha
   `  "research/testes/sobrepor-nota.test.js",` (na copia ficou na l.27; `tabelas/` nao guarda esse diff, so o grep:
   `27:  "research/testes/sobrepor-nota.test.js",`).
5. Conferir: `node --test research/testes/sobrepor-nota.test.js` (23/23, 0 skip) e `npm test`.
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
| P1, P2, P3 e recusas | `node research/tarefas/T-238/outbox/codigo/rodar-em-copia.js` (arvore temporaria com o layout pos-instalacao, `node --test`) | 23 testes, 23 pass, 0 fail, 0 skip (`tabelas/teste-em-copia.txt`) |
| P1 por caso | 4 testes `caso real …` dentro da mesma saida | T-228 A3, T-228 A5, T-227 psq (com `--atualizar-data`) e T-227 C-020 (`antes-de-secao` + `--atualizar-data`): igualdade byte a byte com o documento vivo |
| P4 | `node research/tarefas/T-238/outbox/codigo/mutacoes.js` | 9 de 9 mutacoes pegas (`tabelas/mutacoes.txt`): posicao +1 byte, log nao gravado, tipo errado no log, aceita `migrada`, nao restaura alvo, duplica bloco, `--simular` escreve, escreve em `fontes-legadas/`, apara o fim do corpo |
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
2. **C-020 nao tem linha em `propriedade.md`** (medido: nenhuma linha da tabela tem destino
   `research/evidencias/brain/C-020/evidencia.md`). A ferramenta devolve `fase: "sem-linha"` e **prossegue**; so recusa
   `migrada`/`legado`. Alvo errado de digitacao e pego por `ALVO_AUSENTE`; documento existente e sem linha passa. Quem
   quiser fail-closed troca para recusar `sem-linha`; isso derrubaria o caso C-020.
3. **Fase `validada` x `preparada` nao e distinguida**: a ferramenta aceita ambas, como pede a tarefa.
4. **Alvo com CRLF e recusado** (`.gitattributes` fixa LF); nenhum dos quatro casos tem CR.
5. **`--atualizar-data` e opcional**. T-228 nao mexeu em `atualizado_em` nos dois psq; T-227 mexeu nos outros dois. A ferramenta
   nao impoe uma das praticas.
6. **Entrada `extensao` no log cobre so o alvo.** O texto do overlay e do autor da nota, nao da ferramenta; a ferramenta
   nao julga o mérito da nota nem exige a barra do §2.5 de `AGENTS.md` (isso continua sendo o ato do integrador).
7. **Nao testado**: alvo com BOM, front matter com `---` dentro de string, dois blocos `> **Documento migrado` no mesmo arquivo.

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
