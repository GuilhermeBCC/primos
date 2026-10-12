---
id: OP-881
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-225 (conformidade, integrador-T225-s1)
criado_em: 2026-10-09
atualizado_em: 2026-10-11
---

# OP-881 — fontes-t225/ na raiz: 50 arquivos de fonte externa sem cabecalho, sidecar nem historico, fora das raizes que o validador varre

## Oportunidade

O diretório `fontes-t225/`, criado na raiz pelo executor de T-225 na etapa 0 para dar caminho às fontes externas do release openai/math (porta "fonte nascida no repositorio" de `montar-contexto.js`), tem 50 arquivos e nenhum cabeçalho: 0 de 9 `.md` com front matter, 0 sidecars `.meta.md`, 0 blocos `research-meta` nos 3 `.js`, 0 `.log.md` (contagem por script node no scratchpad do integrador-T225-s1, varredura recursiva de `fontes-t225/`). Isso viola AGENTS.md §2.6 (todo arquivo carrega cabeçalho) e §2.8 (todo `X.md` tem `X.log.md`), e o portão não acusa: `npm run research:preflight` deu `PASSOU: 7558 documentos` com o diretório presente, porque `validar.js` só varre as raízes `research|obsidian|legacy|fontes-legadas` (`validar.js:506`; `validateCodeHeaders` parte de `research/`, l.459).

## Por que vale

- O precedente do projeto para fonte externa é entidade permanente sob `research/evidencias/externas/` com cabeçalho e histórico (`PREC-C093-item7-xylouris-2007.md`, que encerrou OP-265). `fontes-t225/` é uma segunda convenção, criada por um ator, sem norma em `FONTES-E-ESCRITA.md` §2 (que não lista superfície de escrita fora de bundle, workspace de tarefa, registro, decisão, projeção e legado).
- O bundle de T-225 está íntegro (84 linhas de arquivo de `prova-contexto.md` conferem `frozen_sha256` e o vivo bate o `raw_sha256`; script `verif-bundle.js` do integrador). O defeito não está na entrega, está na superfície viva: os textos integrais (`fontes-t225/openai-math/integral/`, ~3 MB, fora do bundle por teto) só existem ali, e o parecer RC-T-225 os usou para a pergunta 10. Se alguém apagar o diretório por ele ser "lixo sem cabeçalho", a conferência da pergunta 10 deixa de ser refazível sem novo download.
- A porta "nascida no repositório" aceita qualquer arquivo fora das raízes proibidas e do ledger; o próximo executor com fonte externa repete o padrão em `fontes-tNNN/`, também invisível ao portão.
- Não fazer: diretórios de fonte externa sem procedência legível pelo portão acumulam na raiz, e o validador continua dizendo PASSOU sobre eles.

## Custo estimado

Pequeno para os cabeçalhos (sidecar `.meta.md` por arquivo de dado, front matter + `.log.md` nos `.md`, `research-meta` nos 3 scripts). Mais caro decidir o lugar: mover para `research/evidencias/externas/` muda caminhos que o bundle congelado de T-225 cita (o bundle não muda; a regeneração de `como-regenerar.md` sim), e decidir se a porta "nascida no repositório" deve exigir cabeçalho é mudança de ferramenta do fluxo (rito de tarefa, DEC-012 permitindo).

## Critério de morte

A tarefa derivada falha se, depois dela, a mesma contagem (arquivos sob `fontes-t225/` ou no destino escolhido sem front matter/sidecar/research-meta, e `.md` sem `.log.md`) der mais que zero, ou se um arquivo sem cabeçalho plantado de controle sob o destino não fizer `npm run research:preflight` falhar.

## Busca de duplicata

`ls research/oportunidades | grep -v log.md | grep -i -E "extern|download|pdf|fora-de-research|nascid"`: OP-148, OP-265 (encerrada por PREC-C093), OP-266, OP-354, OP-611, OP-711 (recusada, corpo vazio), OP-791 (`nascidoNoRepositorio` compara prefixo sem normalizar), OP-815. Nenhuma trata de diretório de fonte externa na raiz sem cabeçalho. OP-791 é vizinha (mesma porta da ferramenta), defeito diferente.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
