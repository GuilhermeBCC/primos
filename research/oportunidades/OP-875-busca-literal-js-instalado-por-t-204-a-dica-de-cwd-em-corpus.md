---
id: OP-875
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-204, RC-T-204 achado 1; reproduzido por agente-6; ferramenta viva d494c481 instalada por agente-7 em 2026-10-09
papel_alvo: agente-cientifico
criado_em: 2026-10-09
atualizado_em: 2026-10-09
---

# OP-875 — busca-literal.js instalado por T-204: a dica de cwd em CORPUS_VAZIO dispara tambem quando o caminho existe (vazio) na raiz e manda passar um caminho que ja e relativo a ela (achado 1 menor de RC-T-204)

## Oportunidade

Em `research/ferramentas/busca-literal.js` (sha256 `d494c481...`, instalado por agente-7 a partir da outbox de T-204), o filtro `noCwd` da recusa `CORPUS_VAZIO` (linha 526 por `grep -a -n noCwd`) confere so `fs.existsSync(path.resolve(cwd, p))` e nao exclui caminho que tambem existe relativo a raiz; com `--em` apontando para diretorio que existe vazio na raiz e nao vazio no cwd, a mensagem manda "passar o caminho relativo a ela" quando o caminho ja e relativo a raiz.

## Por que vale

Reproduzido por agente-6 em RC-T-204 (achado 1, `menor`): cenario com `raiz/dirvazio/` vazio e `vazio/dirvazio/keep.md`, cwd `vazio/`, `--em dirvazio --motor node` mostra a dica e sai 2. A recusa e a raiz nomeada seguem certas; o custo de nao fazer e uma dica enganosa que pode mandar o executor procurar o erro no lugar errado. Leitura: nao foi reexecutado por agente-7.

## Custo estimado

Baixo: acrescentar `&& !fs.existsSync(path.resolve(raiz, p))` ao filtro (conserto sugerido pelo critico, nao vinculante) e um caso de teste com diretorio vazio na raiz.

## Critério de morte

Falha se, depois do conserto, o cenario de RC-T-204 achado 1 ainda imprimir a dica `existe(m) relativo ao cwd`, ou se o caso B de `research/tarefas/T-204/outbox/codigo/medir-op770.js` (caminho ausente da raiz e presente no cwd) deixar de imprimi-la, ou se corpus vazio deixar de sair com exit 2.

## Busca de duplicata

`grep -l -E CORPUS_VAZIO research/oportunidades/OP-*.md` (grep do Git Bash, sem -i/-F) achou so OP-770 (origem de T-204, outro defeito: a falta da raiz na mensagem) e esta. Controle positivo: OP-770 contem o termo e foi achada.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
