---
id: RES-T-204
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-204
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# RES-T-204 — CORPUS_VAZIO nomeia a raiz contra a qual `--em`/`--arquivo` foram resolvidos (OP-770)

Executor: `agente-5`, bundle `bundle:8a383682-d4ba-448d-9df7-41faf42850f8`. Autor intelectual
do projeto: Guilherme Farias Lima. Estado de execução: **passou** (só significa que o critério
pré-registrado foi satisfeito; não promove nada).

## 1. Escolha: nomear a raiz, sem mudar a resolução

Das duas saídas que `tarefa.md` oferece, a escolhida foi **nomear a raiz**. Resolver contra o
cwd foi descartado [juízo]: lendo `busca-literal.js`, `projectRoot` (default
`PROJECT_ROOT = path.resolve(__dirname, "..", "..")`, linha 85 da cópia do bundle) serve também
para `relativizar` os caminhos devolvidos em `hits`, para o `cwd` do motor `rg`
(`varrerComRg`, linha 392) e para a guarda `CAMINHO_ESCAPA`; trocar a base de resolução mudaria
o significado de todo caminho relativo de chamadas e testes existentes, que é escopo maior que
o desta tarefa.

O conserto, em `outbox/codigo/busca-literal.js` (27 linhas `<`/`>` de `diff -a` contra a cópia do
bundle: 2 removidas, 25 acrescidas — cabeçalho e o bloco da recusa):

- a mensagem de `CORPUS_VAZIO` passa a terminar em `resolvidos contra a raiz "<raiz absoluta>"`;
- o erro carrega `raiz`, `pedidos` e `existem_no_cwd`;
- quando algum caminho pedido (relativo) existe relativo ao cwd e o cwd difere da raiz, a
  mensagem diz isso e manda passar o caminho relativo à raiz;
- a recusa continua: corpus vazio segue lançando `CORPUS_VAZIO`, e a CLI segue saindo com 2.

## 2. O que foi medido

Comando, da raiz do repositório (node `v26.7.0`, `node --version`):

```
node research/tarefas/T-204/outbox/codigo/medir-op770.js
```

Saída (cwd do temporário abreviado para `<tmp>`; texto integral na execução):

| caso | versão | cwd | status | resultado |
|---|---|---|---:|---|
| A — comando literal de OP-770 contra a cópia de T-188 | original (congelada) | raiz do repo | 2 | `CORPUS_VAZIO` só com o caminho pedido, sem raiz |
| B — mesma forma, posição de bundle simulada | original | `<tmp>` | 2 | `CORPUS_VAZIO` sem raiz (reproduz OP-770) |
| B | corrigida | `<tmp>` | 2 | `CORPUS_VAZIO ... resolvidos contra a raiz "<tmp>\bundle\arquivos"; [...] existe(m) relativo ao cwd "<tmp>", mas a resolucao e contra a raiz acima...` |
| C — caminho relativo à raiz da cópia | original / corrigida | `<tmp>/bundle/arquivos` | 0 / 0 | `total_hits` 3 / 3 |
| D — `--arquivo` inexistente em qualquer raiz | original / corrigida | `<tmp>/bundle/arquivos` | 2 / 2 | `CORPUS_VAZIO` nas duas; a corrigida nomeia a raiz |
| D2 — `--em nao-existe` | original / corrigida | `<tmp>` | 2 / 2 | `CORPUS_VAZIO` nas duas; a corrigida nomeia a raiz |

Última linha da saída: `{"criterio_de_morte_disparou":false,"falhas":[]}`, exit 0.

**Critério de morte** (`tarefa.md`): falha se o comando contra a cópia ainda sair com
`CORPUS_VAZIO` sem nomear a raiz, ou se corpus realmente vazio deixar de sair com código
diferente de zero. Medido: o caso B corrigido nomeia a raiz; D e D2 continuam com status 2.
**Não disparou.**

Teste novo, `node:test`:

```
node --test research/tarefas/T-204/outbox/codigo/busca-literal-corpus-vazio.test.js
```

Saída: `tests 4`, `pass 4`, `fail 0`. Os dois casos `[defeito]` exigem que a cópia original
(bundle) **reprove** — se não reprovasse, o caso não mediria o defeito; os dois `[contrato]`
exigem que as duas versões continuem recusando corpus vazio e achando o caminho relativo à raiz.

Suite existente contra a corrigida: copiei `busca-literal.test.js` e `rg-em-lotes.js` do bundle e a
cópia corrigida para um temporário com a mesma estrutura `research/{testes,ferramentas}` e rodei
`node --test research/testes/busca-literal.test.js`: `tests 27`, `pass 25`, `fail 0`,
`skipped 2`. Nesse layout as versões congeladas de T-150/T-152 não existem, e a suite o diz em
voz alta (`SEM COMPARATIVO`); isso só tira o comparativo antigo, não muda o veredito sobre a
corrigida.

`npm test` (repositório, código vivo inalterado): `tests 385`, `pass 376`, `fail 1`,
`skipped 8`, exit 1. A falha é `research/testes/nucleo.test.js:236` *"a projecao cita a norma de
autoridade no endereco que existe"*, que confere texto de `AGENTS.md` contra
`/continua autoritativo enquanto a entidade estiver em/`. Esta entrega não mexeu em código vivo
nem em `AGENTS.md` (só escreveu em `outbox/`), então a falha não vem dela; ela está proposta como
oportunidade em `outbox/propostas.md` e não foi investigada (o bundle exclui `AGENTS.md` e
`nucleo.test.js`).

`npm run research:preflight`: `[RESEARCH] PASSOU: 7453 documentos, 7453 IDs`.

Digests (LF; os três arquivos não têm CR, `grep -c $'\r'` = 0 em cada), `sha256sum`:

| arquivo | sha256 |
|---|---|
| `outbox/codigo/busca-literal.js` (39126 bytes, `wc -c`) | `d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1` |
| `outbox/codigo/busca-literal-corpus-vazio.test.js` | `ba337ed60a18ec0518afdc5a9196ff30bc6310ac400cbe7b46a23dc85333d6d6` |
| `outbox/codigo/medir-op770.js` | `bbdd8ef718512ad71dbdc22b1534b5372b43d5df8357ce8bb84bafa679681f1c` |
| base: `bundle/arquivos/research/ferramentas/busca-literal.js` | `31ed901cd96c32a21cb92f489dfd16d9630b558d8f106f21696f9458adeef876` |

## 3. O que não foi medido, e o limite

- **A ferramenta viva não foi alterada.** A cópia corrigida está na outbox; instalar em
  `research/ferramentas/busca-literal.js` é de quem integra.
- **Cópias já congeladas em bundles não mudam**, e a de T-188 (caso A) vai continuar saindo
  com a mensagem antiga para sempre — é imutável por ser bundle de tarefa concluída. O conserto
  vale para cópias congeladas **depois** da instalação.
- O motor `rg`/`auto` não foi exercitado no caso novo: a recusa acontece antes de
  `resolverMotor` (`grep -a -n` na original: a recusa está na linha 508 e `const motor = resolverMotor(motorPedido)` na 510), então o motor não
  alcança o caminho alterado. Os testes usam `motor: "node"`.
- A dica de cwd usa `fs.existsSync` sobre o caminho pedido relativo ao cwd; caminho absoluto já
  é recusado antes por `resolver` (`CAMINHO_INVALIDO`) no modo `--arquivo`, e por isso a dica
  ignora absolutos.
- Medido só em Windows (Git Bash), node `v26.7.0`.

## 4. Anomalia

Nenhuma no objeto. Fora dele, a falha de `nucleo.test.js:236` em `npm test` (§2), registrada.

## 5. Transferência

A estrutura abstrata deste resultado se aplica a outra frente? **Não**: é a mensagem de erro de
uma ferramenta sobre raiz de resolução de caminho; não há estrutura científica a transferir.
