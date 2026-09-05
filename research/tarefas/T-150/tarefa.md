---
id: T-150
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-150
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 0
criterio_de_morte: A tarefa derivada **falha** se:  1. `grep -c -i -F 'Perron'` sobre um arquivo de uma linha contendo `Perron` devolver `1` com    exit `0` neste ambiente — isto e, se o defeito **nao reproduzir**, a premissa cai e nao ha o    que normatizar; ou 2. varrendo o acervo pelos comandos de varredura efetivamente **registrados** (pareceres,    entregas, `instrucoes.md` de bundle) nenhum usar a conjuncao `-i` com `-F` — isto e, se o    modo defeituoso nunca foi de fato exercido pelo fluxo, o risco e teorico e nao sustenta    norma nova. (Medido hoje: 1 ocorrencia do **efeito** registrada, em    `T-053/bundle/instrucoes.md:275`, e 1 do **uso**, minha, nesta rodada.); ou 3. o conserto proposto (norma + portao de preflight) nao impedir a reproducao do erro original:    rodar a varredura de `paper_spectralsquarefree.tex` §5 sob a norma nova e ainda assim obter    zero linhas para `Perron`.
criado_em: 2026-09-05T01:58:25.120Z
atualizado_em: 2026-09-05T02:31:51.585Z
---

# T-150 — grep -i -F aborta (exit 134) neste ambiente e, sob pipe, devolve zero linhas com exit 0: toda afirmacao de ausencia…

## Objetivo

A combinacao de flags `-i` **com** `-F` faz o `grep` deste ambiente (GNU grep 3.0, Git Bash sobre Windows) abortar por `SIGABRT` **antes de ler qualquer byte**, independentemente do arquivo; quando a chamada esta num pipe (`| head`, `| wc -l`), o `Aborted` vai para o stderr do shell, o status do pipeline passa a ser o do ultimo comando (`0`), e o agente le **zero linhas com sucesso aparente** — in

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-598-grep-i-f-aborta-exit-134-neste-ambiente-e-sob-pipe-devolve-z.md (OP-598). Por que vale: **Como apareceu.** Fechando o degrau de merito de `T-148`, fui conferir por caminho proprio o Custo estimado pela oportunidade: **Baixo para o remendo, e ele e de norma, nao de codigo.** Nao ha o que consertar no repositorio: NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: A tarefa derivada **falha** se:  1. `grep -c -i -F 'Perron'` sobre um arquivo de uma linha contendo `Perron` devolver `1` com    exit `0` neste ambiente — isto e, se o defeito **nao reproduzir**, a premissa cai e nao ha o    que normatizar; ou 2. varrendo o acervo pelos comandos de varredura efetivamente **registrados** (pareceres,    entregas, `instrucoes.md` de bundle) nenhum usar a conjuncao `-i` com `-F` — isto e, se o    modo defeituoso nunca foi de fato exercido pelo fluxo, o risco e teorico e nao sustenta    norma nova. (Medido hoje: 1 ocorrencia do **efeito** registrada, em    `T-053/bundle/instrucoes.md:275`, e 1 do **uso**, minha, nesta rodada.); ou 3. o conserto proposto (norma + portao de preflight) nao impedir a reproducao do erro original:    rodar a varredura de `paper_spectralsquarefree.tex` §5 sob a norma nova e ainda assim obter    zero linhas para `Perron`. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.
