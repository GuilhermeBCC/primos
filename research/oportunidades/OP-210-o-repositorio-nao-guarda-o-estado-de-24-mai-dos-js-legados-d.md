---
id: OP-210
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-052, achado 2 de RC-T-052 (agente-1)
papel_alvo: curador
criado_em: 2026-08-19
medido_em:
  - research/tarefas/T-052/bundle/arquivos/research/migracao/MAPEAMENTO-LEGADO.md@4e13b60ae685
  - research/tarefas/T-052/bundle/arquivos/research/migracao/propriedade.md@32448c02b7c2
atualizado_em: 2026-08-31
---

# OP-210 — o repositorio nao guarda o estado de 24/mai dos .js legados de ramsey_paley_clique: entraram como insercao pura em 18/ago e o baseline e de 14/jul, entao datar artefato legado numa retratacao nao e excluivel

## Oportunidade

Os dois `.js` de `legacy/labs_archive/ramsey_paley_clique/src/` (`complexity_analysis.js`, `pattern_search.js`) entraram no controle de versao em `425706c` (*autocommit: 2026-08-18*) **como insercao pura** — `276 +` e `273 +`, zero linhas removidas — e o commit inicial do repositorio e `9110195`, de **14/jul/2026**. Logo nao existe no repositorio nenhuma versao desses scripts tal como estavam em **24/mai/2026**, a data das celulas `C-076`, `C-078` e `C-081` que os citam como evidencia.

## Por que vale

Medido em ato em `RC-T-052` (achado 2, `maior`). A retratacao de `C-081` afirma provenance como fato — *"o 1,17 e da tabela P7 de pattern_search.js"* — e sustenta o outro lado do argumento numa execucao de `complexity_analysis.js` **como ele esta hoje**. A explicacao rival barata (*uma versao anterior imprimia a razao sobre uma amostra maior e foi editada depois*) nao e excluivel por nenhum artefato deste repositorio.

Neste caso concreto a retratacao sobrevive, porque tem uma segunda sustentacao imune ao rival: a media exata sobre os 95 primos declarados e `1,5512` e `omega(P_1201)=13`, fatos sobre `omega(P_p)` que nenhuma edicao de script muda. **Mas a sobrevivencia foi por sorte da tarefa, nao por medicao do repositorio.** O que se perde ao nao fazer: toda retratacao futura que precise datar um artefato legado — e retratar erro de escopo quase sempre precisa — bate no mesmo limite, e a proxima pode nao ter a segunda perna.

## Custo estimado

Medio, e a decisao antes do trabalho. Nao ha o que restaurar: os arquivos entraram sem historico, e o estado de 24/mai pode simplesmente nao existir mais em lugar nenhum. O trabalho barato e **declarar o limite** — registrar em `MAPEAMENTO-LEGADO.md` ou em `propriedade.md` que artefatos de `legacy/labs_archive/` nao tem historico anterior a 18/ago, para que quem os data saiba que esta inferindo. O trabalho caro, e talvez impossivel, e procurar backup ou copia anterior fora do repositorio, que e do dono.

## Critério de morte

Rodar `git log --follow` sobre os dois arquivos e procurar commit anterior a 24/mai/2026, ou qualquer artefato no repositorio que registre o conteudo deles naquela data (hash, copia congelada em bundle antigo, transcricao em documento de evidencia). Se existir, o estado de 24/mai e recuperavel e este registro e leitura errada. Morre igualmente se `MAPEAMENTO-LEGADO.md` ja declarar a ausencia de historico — ai o limite ja esta documentado e so nao foi lido.

## Busca de duplicata

Rodado `grep -ril "legacy" research/oportunidades/*.md | xargs grep -lic "historico\|versao"`. A mais proxima e `OP-197` (o `.c` de `research/evidencias/` nao podia ser congelado por falha de parse), que mede **acesso a artefato legado pelo montador**, nao datacao dele. `OP-178` toca `C-076` mas mede o rotulo condicional do `O(p^1,88)`, nao a proveniencia do script. Nenhuma mede a ausencia de historico anterior ao baseline. Nenhuma duplicata encontrada.

## Decisão

**Encerrada em 2026-08-31.** Consertado (opcao barata do custo estimado): adicionada secao 'O limite do baseline' em research/migracao/propriedade.md declarando que nada anterior a 14/jul/2026 (commit 91101954) e recuperavel do git, com o caso concreto dos dois .js de ramsey_paley_clique (citados por C-076/C-078/C-081, datados 24/mai) confirmado por git log --follow parando no baseline. Nao restaura o estado de 24/mai (impossivel, conforme a propria oportunidade preve) -- declara o limite para quem for datar artefato legado no futuro. Historico registrado.
