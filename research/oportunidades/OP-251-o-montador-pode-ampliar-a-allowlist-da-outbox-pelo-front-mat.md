---
id: OP-251
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-077 (montagem, agente-2)
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - research/ferramentas/montar-contexto.js@24db3a25633a
  - research/tarefas/T-075/outbox/codigo/verifica.js@4ab27420417c
  - research/tarefas/T-076/bundle/instrucoes.md@0e40b2a11380
  - research/tarefas/T-077/bundle/instrucoes.md@a514bada4efc
  - research/tarefas/T-077/manifesto-montagem.md@bddd178dadad
  - research/tarefas/T-077/outbox/codigo/analise.js@06a1bc9df9fa
atualizado_em: 2026-08-26
---

# OP-251 — o montador PODE ampliar a allowlist da outbox pelo front matter do manifesto e as instrucoes de T-076 dizem ao executor que nao pode: em T-077 outbox_opcional com codigo/analise.js e tabelas/saida_analise.txt passou em validate-outbox sem tocar em ferramenta nenhuma

## Oportunidade

O bundle de T-076, congelado e `contexto_pronto`, diz por escrito ao executor que a allowlist
da `outbox/` não pode ser ampliada além do que a ferramenta deriva do papel — e ela pode, pelo
front matter do manifesto de montagem, como `OP-036` desenhou e `OP-070` já usara. A afirmação
falsa está numa instrução viva, não num comentário.

## Por que vale

**A afirmação, verbatim.** `research/tarefas/T-076/bundle/instrucoes.md`, item 3 do escopo,
lido com `node -e` (linha 18 do arquivo):

> `3. SAIDA: `outbox/resultado.md` (obrigatoria) e `outbox/propostas.md` (opcional). Codigo de apoio, se voce escrever algum, fica em `outbox/`. AVISO MEDIDO (`OP-249`, aberta): a allowlist da outbox de T-075 recusou `codigo/verifica.js` e `tabelas/saida_verificacao.txt` — as duas unicas fontes executaveis daquela entrega. Esta montagem nao consegue ampliar a allowlist alem do que a ferramenta deriva do papel; se voce escrever codigo, embuta a saida integral dele DENTRO de `outbox/resultado.md`, em bloco literal, em vez de depender de arquivo separado.`

**O contraexemplo, medido nesta montagem.** Escrevi no front matter de
`research/tarefas/T-077/manifesto-montagem.md`:

    outbox_opcional: [propostas.md, codigo/analise.js, tabelas/saida_analise.txt]

Rodei `node research/ferramentas/montar-contexto.js build --task-dir research/tarefas/T-077
--project-root . --manifest research/tarefas/T-077/manifesto-montagem.md`. O
`bundle/outbox/MANIFESTO.md` saiu com as quatro linhas. Depois,
`node research/ferramentas/montar-contexto.js validate-outbox --bundle
research/tarefas/T-077/bundle --path <caminho>`:

| caminho | resultado |
|---|---|
| `resultado.md` | aceito |
| `propostas.md` | aceito |
| `codigo/analise.js` | aceito |
| `tabelas/saida_analise.txt` | aceito |
| `codigo/hack.js` | `[OUTBOX_DENIED] Saida nao autorizada: codigo/hack.js` |

Quatro aceitos e um negado: a allowlist ampliou e **continuou** sendo allowlist. Nenhuma
ferramenta foi editada.

**Onde o código decide.** `research/ferramentas/montar-contexto.js`: `saidasDoPapel` (linha
220) varre o papel por `` `outbox/<nome>.md` `` e só é chamada em `planContext` (linha 440),
para **semear** o padrão; `parseAssemblyManifest` (linhas 96-107) lê `meta.outbox` e
`meta.outbox_opcional` do front matter, passando cada item por `validRelative`, que rejeita
caminho absoluto, `..` e glob mas **aceita subcaminho** como `codigo/analise.js`;
`mountContext` grava a allowlist com `marcar(spec.outbox, spec.outboxOpcional)` (linhas 505 e
506), a partir do manifesto e não do papel.

**O que é novo aqui e o que não é.** A capacidade não é descoberta: `OP-036` criou
`outbox_opcional` e `OP-070` já escrevia, na própria seção "Falseável", *"montar um bundle de
migração cuja allowlist inclua `linhagens/<pfx>/<ID>.log.md` — opcional, pela chave
`outbox_opcional` que `OP-036` criou"*. O que esta oportunidade mede é que a montagem de
T-076, lendo `OP-249`, concluiu o contrário e **congelou a conclusão errada numa instrução ao
executor**. É briefing que regrediu contra registro que já existia.

**Ao não fazer:** o executor de T-076 embute número em prosa em vez de entregar artefato
executável, e o `revisor-integrador` fica sem a fonte que reproduziria a medição — que é
exatamente o custo que `OP-249` levantou. Pior: `OP-249` fica registrada como limite de
ferramenta quando é limite de padrão de montagem, e o conserto vai ser procurado no código.

## Custo estimado

Baixo, e em dois lugares distintos. (1) Duas linhas no papel `montador-contexto`, dizendo que
a allowlist é escolha do manifesto e que o montador deve declarar nela os artefatos que a
tarefa vai produzir — isso fecha a classe. (2) A correção da `instrucoes.md` de T-076, que
**não** é autoridade desta rodada: o bundle está congelado por digest e a tarefa está
`reivindicada`. Se o executor dela já tiver entregado com a saída embutida em prosa, não há o
que consertar ali além de registrar.

## Critério de morte

Falha se, repetida a medição num segundo bundle, `validate-outbox` recusar caminho declarado
em `outbox_opcional` — porque então o aceite de T-077 foi acidente de estado e não
comportamento. Falha também se `tarefas.js` barrar a entrega por exigir a existência de item
declarado como opcional, porque então ampliar a allowlist teria custo que esta medição não
viu. Falha ainda se, relido o bundle de T-076, o executor tiver entregado artefato separado
mesmo assim, porque então a frase não teve efeito e a classe é decorativa.

## Busca de duplicata

Buscado por termo exato sobre `research/oportunidades/`, com `node -e` lendo cada arquivo:
`outbox_opcional`, `allowlist`, `OUTBOX_DENIED`, `saidasDoPapel`, `validate-outbox`. Hits em
19 arquivos. Os quatro que chegam perto: `OP-036` (criou `outbox_opcional`, sobre
`propostas.md`), `OP-070` (o `.log.md` negado em T-035; já consertado por `companheirosDeLog`),
`OP-179` (`tarefas.js` e `montar-contexto.js` leem a mesma allowlist com perguntas opostas) e
`OP-249` (o sintoma em T-075). **Nenhuma** registra a frase de T-076 nem mede a ampliação por
front matter contra `validate-outbox`. Não é duplicata de `OP-249`: aquela mede o que ficou de
fora de um bundle, esta mede uma afirmação falsa congelada dentro de outro.

## Decisão

**Encerrada em 2026-08-26, absorvida no conserto conjunto de `OP-249` e `OP-344`.** A norma
agora diz explicitamente que `outbox_opcional` pode ser ampliada na montagem com caminhos
concretos. A regressão monta um bundle com `controles/resumo.dat`, confirma que esse caminho
é aceito e que `controles/outro.dat` permanece negado.

O bundle congelado de `T-076` permanece como registro histórico; ele não foi reescrito. O
comando `node --test --test-name-pattern "OP-249 OP-251 OP-344|as saidas opcionais|allowlist
da outbox separa" research/testes/operacao.test.js` passou **3/3**.
