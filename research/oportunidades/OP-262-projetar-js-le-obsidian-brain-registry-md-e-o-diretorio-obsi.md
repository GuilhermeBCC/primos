---
id: OP-262
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: T-077 (revisao critica, agente-3)
papel_alvo: diretor
criado_em: 2026-08-20
atualizado_em: 2026-08-24
---

# OP-262 — projetar.js le obsidian/brain/REGISTRY.md e o diretorio obsidian/ nao existe mais: graph.json, index.md e index.html estao congelados em 2026-08-15 e fronteiras.md e objetivos.md em 2026-08-12, porque a regeneracao aborta com ENOENT

## Oportunidade

`research/ferramentas/projetar.js` monta o grafo a partir de
`<raiz>/obsidian/brain/REGISTRY.md` (linha 234, mais `STATE.md` e `RETRACTIONS.md` ao lado) e
esse diretório não existe mais no repositório: o legado vive em `legacy/brain/`. Toda
regeneração de projeção aborta com `ENOENT` antes de escrever qualquer coisa.

## Por que vale

Medido nesta rodada, em 2026-08-20:

```
$ node research/ferramentas/projetar.js
Error: ENOENT: no such file or directory, open
  'C:\Users\guilh\projects\javascript\primos\obsidian\brain\REGISTRY.md'
    at parseRegistryFile (lib/registry-parser.js:280)
    at buildGraph (research/ferramentas/projetar.js:233)
    at writeProjections (research/ferramentas/projetar.js:371)
$ ls -d obsidian        # nao existe
$ find . -name REGISTRY.md -not -path "*/bundle/*"
./legacy/brain/REGISTRY.md
```

A consequência é visível nas datas dos arquivos que `projetar.js` deveria escrever:

| projeção | última escrita |
|---|---|
| `research/projecoes/graph.json` | 2026-08-15 23:04 |
| `research/projecoes/index.md` | 2026-08-15 23:04 |
| `research/projecoes/index.html` | 2026-08-15 23:04 |
| `research/projecoes/fronteiras.md` | 2026-08-12 22:59 |
| `research/projecoes/objetivos.md` | 2026-08-12 22:59 |

São 5 e 8 dias de deriva silenciosa: nada falha, nenhum portão barra, e quem lê `index.md` ou
`fronteiras.md` lê o repositório de 15/ago acreditando estar lendo o de hoje. `npm run
research:preflight` **passa** (2829 documentos, 2829 IDs) porque valida documentos, não a
atualidade das projeções.

`research/projecoes/fila-oportunidades.md` escapa porque é escrita por outro caminho
(`oportunidades.js fila`, linha 271) que não toca no registry — e é o que permitiu regenerar a
fila nesta rodada.

O mesmo caminho morto aparece no script `test` do `package.json`, que aponta para
`obsidian/labs/_governanca/tests/`.

Isto NÃO é `OP-134`. Aquela mede que `oportunidades.js criar` imprime lembrete e não regenera
a fila — um passo que falta. Aqui a regeneração é **impossível**: a ferramenta aborta antes de
começar, e nenhum operador humano ou agente pode corrigir a projeção rodando o comando certo.

## Custo estimado

Baixo se for só o caminho: trocar `obsidian` por `legacy` nas três constantes de
`projetar.js` (`registryPath`, `statePath`, `retractionsPath`) e rodar. Médio se a saída
divergir muito depois de 5 dias parada — aí alguém tem de ler o diff antes de aceitar, e é aí
que mora o trabalho real.

## Critério de morte

Falha se, corrigido o caminho para `legacy/brain/`, `projetar.js` continuar abortando por outra
fonte ausente, ou se as projeções regeneradas saírem idênticas às congeladas — porque então o
caminho morto não era a causa da deriva, e a hipótese está errada.

## Busca de duplicata

Buscado `projetar`, `obsidian` e `projecao` sobre `research/oportunidades/*.md`. Encontrada
`OP-134` (`criar` imprime lembrete e não regenera a projeção; a fila estava 8 IDs atrás do
disco) — mecanismo diferente, e sobre o único arquivo de projeção que NÃO depende de
`projetar.js`. Nenhuma oportunidade aberta mede o caminho morto para `obsidian/`. Não é
duplicata.

## Decisão

**Encerrada em 2026-08-24 pelo planejador.** O artefato resolvente e
`research/ferramentas/projetar.js`, que agora importa `caminhoLegado` e `relativoLegado` de
`lib/legado` em vez de abrir `obsidian/brain/REGISTRY.md`. O comando
`node research/ferramentas/projetar.js --help` regenerou a projecao e terminou com
`[PROJECAO] PASSOU: 80 claims, 13 retratacoes`.
