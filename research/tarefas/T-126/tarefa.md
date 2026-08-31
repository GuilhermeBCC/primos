---
id: T-126
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-126
estado_operacional: criada
papel: agente-cientifico
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
classe: migracao
prioridade: 1
criterio_de_morte: (a) MEDICAO NOVA: se qualquer uma das quatro secoes ausentes so puder ser preenchida rodando experimento que ainda nao existe no repositorio, a tarefa FALHA por criterio proprio e declara QUAL secao e por que — porque entao "completar dossie" nao e trabalho de redacao e a estimativa para os 69 muda de natureza. (b) DIVERGENCIA: se, depois de completo, `node research/ferramentas/migrar.js compare-claim --claim C-074` deixar de devolver `ok: true`, o dossie passou a divergir do legado e o conserto nao vale. (c) CLASSIFICACAO INVENTADA: se completar exigir atribuir `rigor`, `estado_epistemico` ou `originalidade` que nenhuma medicao sustenta, a tarefa para e registra — atribuir classificacao sem lastro e o que a fase `preparada` existe para impedir.
criado_em: 2026-08-31T20:51:14.899Z
atualizado_em: 2026-08-31T20:51:14.899Z
---

# T-126 — piloto: completar o dossie de C-074 as 7 secoes do schema e medir quanto custa, para dimensionar os outros 69

## Objetivo

Levar UM dossie — `C-074` — das 4 secoes que a fase `preparada` produz para as 7 que `research/schemas/evidencia.schema.md` exige, usando SO artefato que ja existe neste repositorio, e MEDIR o que isso custou. O numero medido aqui e o que vai dimensionar os outros 69; hoje ninguem sabe se completar um dossie e meia hora ou meio dia, e comprometer 70 sem essa medicao e estimar por sensacao.

## Instrucoes

ORIGEM: ordem do dono em 2026-08-31 ("completar os dossies"), reescopada para piloto pelo
arquiteto. O escopo integral sao 70 dossies incompletos mais 10 claims sem dossie nenhum; esta
tarefa faz UM e mede.

POR QUE `C-074` E O PILOTO, e nao outro: a evidencia dele ja existe aqui e foi produzida em
casa. `T-095` (concluida, R2) contou `c_4(P_p)` por implementacao propria em 39 primos
`p <= 409` e RECUPEROU a forma fechada de `C-074` termo a termo — `[p^2 - 22p + 81 + 4a^2]/1536`,
residuo exatamente zero em 39/39. Isto e controle independente do que a celula legada declara
("Evans+1981 reproduzido, c5_frobenius_verify.js, 147 primos"). Nenhum outro claim tem, hoje,
verificacao propria tao recente e tao regeneravel.

O QUE FAZER:

1. LER o schema antes de escrever: `research/schemas/evidencia.schema.md`. As 7 secoes
obrigatorias sao `Enunciado-alvo`, `Escopo`, `Evidencias`, `Controles e ground truth`,
`Resultado esperado e obtido`, `Limitacoes` e `Proveniencia e reproducao`. O dossie atual tem
as duas ultimas mais `Estado legado` e `Evidencia registrada no legado`.

2. PRESERVAR o que ja esta la. A fase `preparada` e transcricao verbatim do legado e os tres
digests (`legado_claim_sha256`, `legado_evidencia_sha256`, `legado_registry_sha256`) sao o que
o shadow read confere. NAO reescreva o enunciado transcrito, NAO mexa nos digests, NAO apague
as secoes de estado legado. Completar e ACRESCENTAR.

3. PREENCHER as quatro secoes ausentes SO com o que existe em disco. Fontes disponiveis, por
caminho: `research/tarefas/T-095/outbox/` (resultado.md, dados-contagens.csv,
codigo-contagem.cpp, codigo-ajuste.js, saida-bruta.txt, como-regenerar.md) — e a evidencia
computacional propria; `fontes-legadas/brain/REGISTRY.md` linha de `C-074` — o que o legado
declara; `research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md` — o instantaneo verbatim que o
dossie ja pina. Se faltar coisa, o ramo (a) do criterio de morte diz o que fazer: declarar,
nao inventar.

4. FERRAMENTA DE BUSCA, se ajudar a achar artefato: existe indice RAG local,
`node research/ferramentas/rag-piloto.js buscar --papel <voce> --consulta "<pergunta>" --top 6`.
E busca, nao autoridade: o que ele devolve tem de ser conferido no arquivo antes de virar
evidencia. O harness de descoberta (`research/ferramentas/harness/motor.py`) NAO e para esta
tarefa — ele procura ROTA para destino nao alcancado, e aqui o destino ja foi alcancado e
verificado. Usa-lo aqui seria procurar caminho para onde ja se chegou.

5. MEDIR E DECLARAR, que e o produto desta tarefa tanto quanto o dossie: quanto tempo levou,
quantas fontes precisou abrir, quais secoes foram baratas e quais foram caras, e o que dessa
experiencia se generaliza para os outros 69 e o que NAO se generaliza (`C-074` tem `T-095`
atras dele; a maioria nao tem).

6. CONFERIR ao fim: `node research/ferramentas/migrar.js compare-claim --claim C-074` tem de
continuar `ok: true`, e `node research/ferramentas/validar.js` tem de passar.

O QUE NAO FAZER: NAO mudar a fase de `C-074` para `migrada` — transferir autoridade e ato do
revisor-integrador sobre `research/migracao/propriedade.md`, que e superficie canonica, e alem
disso NAO EXISTE comando para essa transicao (`migrar.js` so tem prepare-claim,
prepare-retraction e compare-claim). MEDIR o que faltaria para a transicao e entregar isso
escrito e trabalho desta tarefa; executa-la nao e. Nao promover claim, nao classificar outros
dossies, nao escrever em `fontes-legadas/`, nao tocar nos outros 69.

CRITERIO DE ACEITACAO: a entrega mostra o dossie antes e depois secao a secao, declara a fonte
de cada afirmacao nova, traz a saida de `compare-claim` e de `validar.js`, e fecha com a medicao
de custo e a estimativa para os 69 — com o que a sustenta e o que a enfraquece.
