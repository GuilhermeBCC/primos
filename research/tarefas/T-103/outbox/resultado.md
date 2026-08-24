---
id: T-103.resultado
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-24
atualizado_em: 2026-08-24
estado_execucao: passou
rigor: R1
---

# T-103 — resultado da delimitação do campo `ator`

## Escopo

Foi avaliado somente o bundle congelado de T-103. Nenhum patch foi aplicado à superfície
canônica e nenhum parecer antigo foi migrado.

## Pré-registro

- **Hipótese:** se `varrerPareceres` já transporta `meta.ator`, então basta corrigir a rota
  produtora `criar`, porque o parser consumidor já preserva o campo.
- **Predição:** a varredura congelada contém `ator: meta.ator`, enquanto `criar` não exige
  `options.ator`, não escreve `ator:` no front matter e não documenta `--ator` no uso.
- **Critério de sucesso:** localizar o consumo existente e delimitar um patch apenas em
  `revisao-critica.js`, acompanhado de regressão em `operacao.test.js`.
- **Critério de morte:** o pre-registrado em T-103: o consumo não existir, ou o conserto
  exigir migração, schema ou mudança de semântica.
- **Rigor pretendido:** R1, inspeção executável de código congelado e proposta não aplicada.

## Proveniência e comandos

O comando abaixo conferiu os quatro digests delimitadores contra `prova-contexto.md`; os
quatro resultados foram `confere: true`:

```powershell
Get-FileHash -Algorithm SHA256 research/tarefas/T-103/bundle/contexto.md
Get-FileHash -Algorithm SHA256 research/tarefas/T-103/bundle/arquivos/research/oportunidades/OP-108-*.md
Get-FileHash -Algorithm SHA256 research/tarefas/T-103/bundle/arquivos/research/ferramentas/revisao-critica.js
Get-FileHash -Algorithm SHA256 research/tarefas/T-103/bundle/arquivos/research/testes/operacao.test.js
```

Os SHA-256 obtidos foram, respectivamente,
`f3e434e9a48c14d1c3145e86be1461f5b4deff885753a96281535d1e4f7ed600`,
`e98547bb1c10d1c14ef66084afc49eda3056bc8c30efcf5f82c890975481a42f`,
`9507926805585430ac8566c2db888eea7e6e0e3995bc1fb388910bad124a94fd` e
`97977386848266ca7b9a099c4b5b21f535eb989d286dd77b63f47ad83f1de215`.

O comando:

```powershell
rg -n "ator: meta\.ator|function criar|const ator =|criar    --alvo" research/tarefas/T-103/bundle/arquivos/research/ferramentas/revisao-critica.js
```

produziu `ator: meta.ator` na linha 47, `const ator = ...` somente em `encerrar` na linha
126, `function criar` na linha 143 e a ajuda de `criar` sem `--ator` na linha 225. Lendo o
corpo de `criar`, parece que o front matter termina os campos específicos em
`alvo_entidade`, `severidade`, `estado` e `origem`, sem `ator`.

O comando:

```powershell
rg -n "revisao-critica|pareceresEm|varrerPareceres" research/tarefas/T-103/bundle/arquivos/research/testes/operacao.test.js
```

não localizou regressão para a rota `criar`; localizou apenas usos auxiliares do parser e
de `alvoCobre`. `node --check` sobre o `revisao-critica.js` congelado terminou com código 0.

## Resultado

**Passou**, no sentido operacional da tarefa. O consumidor existe e o menor conserto cabe
em um ciclo: exigir `--ator`, persistir seu valor e documentar a flag, com duas asserções de
regressão. Não é necessário alterar schema, estados, severidades, roteamento nem pareceres
anteriores.

## Distinção histórica

Lendo OP-108 congelada, a medição de 2026-08-15 era 14 pareceres sem `ator` em 16. Essa
contagem é histórica e não foi reapresentada como estado atual: o papel proíbe varrer fora
do bundle e a tarefa proíbe retroagir os pareceres antigos. O defeito reproduzido nesta
execução é a ausência do produtor na versão congelada da ferramenta, não a contagem do
acervo atual.

## Limitações

O patch e o teste estão apenas especificados nos dois artefatos irmãos. Como a tarefa
proíbe aplicação canônica, a regressão proposta não foi executada contra uma implementação
alterada. O rigor permanece R1 até outro ator aplicar e executar o patch.
