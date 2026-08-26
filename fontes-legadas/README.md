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

---

# O que NÃO está aqui

Esta seção existe porque uma revisão adversarial de 2026-08-26 procurou o que a exclusão de
`legacy/` perderia e achou dois itens que nenhuma cópia cobre. Registrá-los é a diferença
entre uma perda decidida e uma perda descoberta depois.

## 1. `CUDACyclone` — submódulo sem `.gitmodules`

`legacy/engenharia/bitcoin_puzzle/comparativos/CUDACyclone` é um **gitlink** (modo `160000`),
e **não existe `.gitmodules` neste repositório**. A URL do upstream vive apenas dentro de
`.git/`, que vai junto com a pasta. Sem este registro, a referência se perde.

| campo | valor |
|---|---|
| upstream | `https://github.com/jmr2704/CUDACyclone.git` |
| commit fixado | `ac5a0e9751b47d4a872d486823e58aa8b09a2478` |
| data do commit | 2026-06-27 — *Suprime stderr do del e do make clean no PS* |
| estado | `HEAD == upstream/main`; nada local por publicar |

Para recuperar:

```bash
git clone https://github.com/jmr2704/CUDACyclone.git
cd CUDACyclone && git checkout ac5a0e9751b47d4a872d486823e58aa8b09a2478
```

**Limite honesto:** isto depende do upstream continuar no ar. Se o conteúdo importar de
verdade, um espelho local é o único jeito de não depender de terceiro.

## 2. As duas sequências de Mertens — perda aceita, e por quê

`legacy/labs/mertens_oscilacao_segunda_ordem/pesquisa/dados/sequencia-100000-*.json` (5,6 MB)
e `sequencia-1000000-*.json` (46 MB) **não estão no git** e não têm cópia aqui. São citadas
por `pesquisa/diario.md` linhas 21 e 33 como os arquivos de duas medições.

A perda é **decisão do próprio projeto, anterior a esta rodada**, e está escrita no
`.gitignore` do lab:

> *Sequências brutas regeneráveis via `npm run research:export` (52 MB). Princípio do projeto:
> dado gerado regenerável não é conhecimento. As métricas de confirmação, nulas e oráculo NÃO
> são ignoradas — são a trilha de auditoria dos vereditos.*

O que foi conferido em 2026-08-26 antes de aceitar:

- os relatórios `analise-100000-*.md` e `analise-1000000-*.md` **estão rastreados no git** —
  a conclusão sobrevive, só o insumo bruto sai;
- os 8 scripts de `codigo/` **estão 8 de 8 rastreados** — a receita sobrevive;
- `pesquisa-exportar-sequencia.js` não usa `Math.random`, semente nem `Date.now` — a geração é
  **determinística**, então o mesmo comando devolve os mesmos bytes;
- a única dependência dele, `lib/pesquisa.js`, mora **na raiz do projeto**, não no legado —
  sobrevive à exclusão.

**Limite honesto:** os scripts saem da árvore de trabalho junto com `legacy/`. Regenerar depois
exige recuperá-los do git primeiro (`git show <commit>:legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-exportar-sequencia.js`).
É custo de arqueologia, não perda.

## 3. O resto do legado

Dos 4.043 arquivos de `legacy/`, **3.695 estão rastreados no git** e são recuperáveis por
`git show`. Dos 349 não rastreados, 322 são artefato de build (`.pyc`, `.exe`, `.log`, `.aux`,
`.out`, `.cnf`) e os demais estão cobertos pelos dois itens acima.

Uma amostra determinística de 200 arquivos não preservados foi conferida na revisão: o blob de
`HEAD` bate **byte a byte** com o disco em **200 de 200**. A recuperação por git é exata.
