# `fontes-legadas/` — as origens do manifesto, fora do legado

Cópias **byte a byte** das 547 origens distintas que `research/migracao/propriedade.md`
declara na coluna `Origem legada`. Criadas em 2026-08-25 na liberação das dependências de
`legacy/`, registrada em
[`OP-414`](../research/oportunidades/OP-414-o-alvo-declarado-passa-a-ser-excluir-legacy-e-a-distancia-me.md).

## Por que existe

Até 2026-08-25 a coluna `Origem legada` apontava para dentro de `legacy/`, e
`research/ferramentas/propriedade.js` exige que o arquivo apontado **exista e bata com o
`hash_legado`** — em toda fase, inclusive depois de `migrada`. O efeito medido: as 630 linhas do
manifesto exigiam a árvore legada viva para sempre, e nenhuma transição de fase soltava uma
linha sequer. Enquanto isso valesse, `legacy/` não podia ser excluída sem quebrar o portão.

A saída não foi afrouxar a regra. Foi **mover os bytes que ela confere** para uma pasta que
sobrevive à exclusão. A verificação continua idêntica: mesmo `sha256`, mesmo `hash_legado`,
mesmo erro se alguém alterar um byte.

## O que isto não é

- **Não é migração.** Nenhuma entidade mudou de fase por causa desta pasta, nenhum campo
  epistemológico foi atribuído, nenhum claim foi promovido ou retratado.
- **Não é a camada nova.** O conteúdo canônico de pesquisa vive em `research/`. Isto aqui é
  o arquivo de origem, preservado para que a proveniência continue conferível.
- **Não é edição.** As cópias são byte a byte. Qualquer diferença faria o portão reprovar.

## Como conferir

```bash
node -e "
const {parseOwnershipFile,validateOwnership}=require('./research/ferramentas/propriedade');
const m=parseOwnershipFile('research/migracao/propriedade.md');
validateOwnership(m, process.cwd(), {warnings: []});
console.log('manifesto valido |', m.records.length, 'registros');
"
```

O comando recalcula o `sha256` de cada origem e compara com o `hash_legado` do manifesto.
Passar significa que os 547 arquivos daqui são idênticos aos que estavam em `legacy/`.

## Proveniência de cada arquivo

O caminho espelha o original sem o prefixo: `legacy/brain/REGISTRY.md` virou
`fontes-legadas/brain/REGISTRY.md`. O caminho legado original de cada entidade continua
registrado no cabeçalho do documento preparado correspondente, em `research/linhagens/`.
