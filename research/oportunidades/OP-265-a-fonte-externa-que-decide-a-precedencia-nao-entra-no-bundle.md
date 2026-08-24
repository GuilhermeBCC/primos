---
id: OP-265
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-059 (parecer RC-T-059, achado 2 do revisor-critico)
papel_alvo: montador-contexto
criado_em: 2026-08-20
atualizado_em: 2026-08-24
---

# OP-265 — a fonte externa que decide a precedencia nao entra no bundle nem nas Exclusoes: em T-059 os 42 sha256 cobrem so arquivo interno, e Xylouris arXiv:0709.4676 existe apenas como prosa digitada em instrucoes.md, que nao tem hash

## Oportunidade

Nenhuma fonte externa entra no bundle: a montagem congela e certifica apenas arquivo do
repositorio, e a literatura que decide precedencia chega ao executor como prosa transcrita a
mao no `instrucoes.md`, que nao esta na tabela de sha256.

## Por que vale

**Medido em T-059.** `bundle/prova-contexto.md` lista 42 sha256 e todos apontam para
`legacy/` ou `research/` — arquivo interno. `grep -rl -i "xylouris|0709.4676" bundle/arquivos/`
devolve vazio: o artigo que sustenta a decisao inteira **nao esta no bundle**. Ele existe
somente como ~8 linhas citadas em `bundle/instrucoes.md` secao 1.2, e o front matter de
`prova-contexto.md` carrega `tarefa_sha256`, `manifesto_propriedade_sha256` e
`contexto_sha256` — **nao ha `instrucoes_sha256`**. A tabela de Exclusoes registra as duas
fontes de Erdos (que nao sustentam nada de carga) e **omite Xylouris**, que sustenta tudo:
documenta a ausencia do que nao importa e nao a do que importa.

O ganho e uma cadeia de custodia para evidencia externa — congelar o texto extraido em
`arquivos/` com sha256, ou declarar em Exclusoes que a fonte chega sem congelamento, para que
a assimetria fique na cara de quem le e nao implicita.

O que se perde ao nao fazer: toda decisao de precedencia do projeto herda uma dependencia que
ninguem a jusante pode auditar. O executor de T-059 declarou o risco (`resultado.md` secao 9
item 1: *"se a transcricao estiver errada, a secao 2 cai"*), mas nem ele nem o parecer podem
resolve-lo — o objeto nao esta ali. `T-080`, criada nesta mesma rodada para buscar as fontes
primarias de Erdos, vai reproduzir o mesmo padrao se a montagem dela nao mudar.

## Custo estimado

Baixo para o caso comum: a montagem ja roda `pdftotext`; salvar a saida em
`bundle/arquivos/externas/` e hashear e o mesmo passo que ja existe para arquivo interno. O
que a encarece e licenca — nem toda fonte externa pode ser redistribuida no repositorio, e ai
a saida correta e Exclusoes explicita, nao copia.

## Critério de morte

A tarefa derivada falha se, ao terminar, um bundle novo que use fonte externa ainda puder
ser montado sem que essa fonte apareca **ou** em `prova-contexto.md` com sha256, **ou** na
tabela de Exclusoes com o motivo — isto e, se a assimetria medida em T-059 (42 hashes
internos, 0 externo, e a fonte de carga fora das duas tabelas) puder se repetir sem que nada
no fluxo a registre.

## Busca de duplicata

Buscado em 2026-08-20 sobre `research/oportunidades/*.md` por `bundle`, `fonte extern`,
`transcri`, `precedenc`, `citac`. As formas mais proximas sao **OP-117** (modulo ausente do
bundle e das exclusoes) e **OP-133** (causa de R-06 cita artefato que o bundle nao contem):
as duas sao sobre **artefato interno** ausente, e nenhuma toca a assimetria interno-hasheado
contra externo-nao-hasheado. **OP-148** (o PDF binario do preprint nunca entra em bundle) e a
vizinha mais util e cobre a direcao de saida (superficie publicada nao conferida); esta cobre
a de entrada. **OP-247** e **OP-253** tratam do portao de precedencia *interno* medir simbolo,
nao da custodia da fonte externa. Nao encontrei duplicata.

## Decisão

**Encerrada em 2026-08-24 pelo planejador, resolvida por `T-079`.** O evento terminal
`research/tarefas/T-079/eventos/000010-tarefa-transicao.md` instala
`research/evidencias/externas/PREC-C093-item7-xylouris-2007.md` e seu historico, confere 46 de
46 fontes e registra o PDF externo nas Exclusoes. A entidade permanente preserva URL, digest,
extracao e linhas da fonte que `OP-265` mediu ausentes em `T-059`.
