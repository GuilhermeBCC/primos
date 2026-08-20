---
id: bundle:3904f88d-611d-4cff-89e3-9ee3b9c946c3
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:3904f88d-611d-4cff-89e3-9ee3b9c946c3
assembled_at: 2026-08-20T17:01:07.650Z
tarefa_id: T-064
papel: agente-cientifico
limite_bytes: 1000000
---

# Manifesto do bundle

## Componentes

- tarefa.md
- papel.md
- instrucoes.md
- contexto.md
- prova-contexto.md
- manifesto.md
- arquivos/
- outbox/

## Outbox permitida

- resultado.md
- verificacao-kummer-estendida.py
- propostas.md (opcional)

## Fonte incorporada fora da tabela automatica — declarada, nao omitida

| entidade | path no bundle | origem | sha256 | bytes |
|---|---|---|---|---|
| COD-T-062-VERIFICACAO-KUMMER | arquivos/research/tarefas/T-062/outbox/verificacao-kummer.py | research/tarefas/T-062/outbox/verificacao-kummer.py | d93c0a084962234e0c29659045ca15fd4afd929cdf367ed6e3b7e8a9ea4e6cc8 | 11769 |

**Como foi obtida, e por que fora da tabela.** `montar-contexto.js` resolve fonte por
entidade, e o resolvedor exige metadado — front matter YAML para `.md`, `// research-meta`
para codigo de `research/ferramentas/`. Um `.py` gravado numa `outbox` de tarefa nao tem
nenhum dos dois: `parseMarkdownFile` devolve `null`, `researchFrameworkSource` recusa, o
caminho nao esta sob raiz legada, e a linha viraria referencia nao resolvida. E o defeito
registrado em `OP-174`, que descreve exatamente este caso — "o bundle de T-065 nao pode
carregar o contador que T-063 escreveu, e o executor filho reescreve do zero".

O arquivo foi entao copiado para `arquivos/` **depois** do `build`, com `sha256` conferido
antes e depois da copia contra o original em `research/tarefas/T-062/outbox/`. Os dois
digests batem e estao registrados acima e na linha de `Referencias nao resolvidas` do
`manifesto-montagem.md`.

**O que isso custa, dito por inteiro:** este digest **nao** e coberto pelo `contexto_sha256`
nem pela tabela de fontes que a ferramenta gerou. Quem quiser reconferir tem de comparar a
mao contra `research/tarefas/T-062/outbox/verificacao-kummer.py`, cujo `sha256` e o mesmo
valor acima. Preferiu-se declarar o contorno a excluir a fonte: sem ela o executor de `T-064`
reescreve do zero o programa que ja produziu os numeros que esta tarefa estende, e a
comparacao entre as duas rodadas perde a base comum.
