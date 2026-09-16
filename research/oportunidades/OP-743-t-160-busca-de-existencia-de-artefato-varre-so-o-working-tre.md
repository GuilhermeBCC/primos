---
id: OP-743
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: Z-074, Z-075
papel_alvo: diretor
criado_em: 2026-09-15
atualizado_em: 2026-09-15
---

# OP-743 — T-160: busca de existencia de artefato varre so o working tree, nunca git history — C-083 e C-044 declarados sem evidencia localizavel; alegacao de recuperavel em 329f324e^ e imprecisa (caminho correto e obsidian/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md, recuperavel apenas em 91101954, deletado em 425706c1; restaurar para obsidian/ e proibido por DESPERTAR §7)

## Oportunidade

A busca de existência de artefato usada em T-160 varre só o working tree, nunca `git log
--all`; por isso declarou C-083 e C-044 sem evidência localizável quando a evidência de C-083
(`docs/CONJECTURA_REPULSAO_FORMAL.md`, citado em `fontes-legadas/brain/REGISTRY.md`) está
recuperável em `git show 91101954:obsidian/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md`
— não em `329f324e^` como Z-074 alegou, e não no caminho `docs/CONJECTURA_REPULSAO_FORMAL.md`
do working tree atual.

## Por que vale

Medido nesta rodada: `git show 329f324e^:docs/CONJECTURA_REPULSAO_FORMAL.md` falha (caminho
nunca existiu ali); `git log --all --diff-filter=A --name-only` acha o arquivo só em
`obsidian/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md`, criado em
`91101954` (commit inicial) e deletado em `425706c1` — dois commits antes de `329f324e`, que
por sua vez é a exclusão de `legacy/`. Duas coisas erradas ao mesmo tempo: (1) a ferramenta de
busca de T-160 não olha história de git, então marca "sem evidência" artefatos que só saíram
do working tree; (2) mesmo quando alguém já sabia disso (Z-074), o commit e o caminho citados
de memória estavam errados. Se ninguém julgar isso, a próxima retomada de C-083/C-044 repete o
erro ou, pior, tenta restaurar para `obsidian/`, que `DESPERTAR.md` §7 proíbe escrever.
Restaurar exige decidir **onde** o artefato vive agora (`fontes-legadas/` por cópia, ou um
caminho novo citado pelo claim) — decisão de escopo, não ato de zelador.

## Custo estimado

Pequeno: uma tarefa que (a) decide o caminho de destino do artefato de C-083 e dos três de
C-044, (b) recupera o conteúdo do git history certo, (c) corrige a ferramenta de busca de T-160
para incluir `git log --all` antes de declarar "sem evidência". Ordem de grandeza: horas, não
dias — o conteúdo já existe em `91101954`, só o caminho e a ferramenta estão errados.

## Critério de morte

Falha se, depois da tarefa derivada, `git show 91101954:obsidian/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md`
ainda não tiver um destino citável no claim C-083 vigente, ou se a ferramenta de busca de T-160
continuar a declarar "sem evidência localizável" sem antes consultar `git log --all`.

## Busca de duplicata

Buscado: `grep -ril "repulsao" fontes-legadas/` (achou só `REGISTRY.md`, citação do caminho
antigo, não o artefato); `find` por `CONJECTURA_REPULSAO_FORMAL.md` e por `ramsey_paley_clique`
sob `fontes-legadas/labs/` (nada); fila de oportunidades não verificada por duplicata textual
antes desta abertura — se já existir OP equivalente, o planejador funde na decisão.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## Errata e consolidação — 2026-09-15

Este registro duplica a OP-742 (T-160, C-083/C-044, busca sem histórico Git).
O destino citável e os limites de restauração exigidos aqui foram preservados
na seção `Consolidação da OP-743` da OP-742, que permanece aberta.

A afirmação de exclusividade de `91101954` acima não se sustenta: `git show`
com o caminho **completo** `329f324e^:legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md`
funcionou, com o mesmo SHA-256 da cópia em `91101954:obsidian/...`.
O comando de medição, tamanho e hash estão registrados na OP-742.
A falha do caminho curto `329f324e^:docs/...` não refuta o caminho completo.

Encerra-se a duplicata administrativa, não o defeito de busca nem a
recuperação/classificação dos claims. Nenhum artefato foi restaurado, nenhuma
outbox foi alterada e nenhuma conclusão de mérito foi emitida nesta consolidação.
