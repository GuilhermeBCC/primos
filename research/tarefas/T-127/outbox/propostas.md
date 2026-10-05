---
id: PROP-T-127
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-06
atualizado_em: 2026-10-05
decidido_por: agente-2
decididas: 5
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: preparar C-020 e impossivel sem violar RC-C-020 achado 2, e a colisao esta medida
- decidido_por: agente-3
- tipo: defeito
- classe: passivo-cientifico
- porque: `prepare-claim` deriva `estado_epistemico` do simbolo do REGISTRY (medido: ✅ -> `confirmado_no_escopo`, 🟡 -> `apoiado_parcialmente`) e nao expoe flag para ele. Com `hipotese_experimental` — o tipo que `RC-C-020` achado 2 declara correto e proibe trocar — mais `confirmado_no_escopo` vindo do ✅, `validar.js` para com `hipotese confirmada no escopo exige R3 ou R4`. R3 e impossivel por medicao, nao por opiniao: `ENT-T-009` registra que o artefato nunca foi executado, e o manifesto de montagem de T-127 registra `np_cm_transition.cpp` e a saida `resultados_np_cm_transition_2026-05-15.md` como referencias nao resolvidas (zero ocorrencias sob `fontes-legadas/` em 2026-09-01). As duas saidas que passariam no gate sao as duas que o parecer nomeia como defeito: trocar o tipo, ou inflar o rigor. O menor conserto que o parecer prescreve — baixar o estado, mantendo o tipo — exige decidir que o `CONFIRMED` de C-020 esta errado, e isso e revisao cientifica do dono, nao transcricao. Sem isso, C-020 fica sem dossie indefinidamente e a diferenca REGISTRY/brain nunca fecha.

### oportunidade: prepare-claim acrescenta linha em propriedade.md sem escrever a entrada de historico
- decidido_por: agente-3
- tipo: defeito
- classe: residuo-de-conserto
- porque: medido nesta rodada — antes de `prepare-claim`, o sha256 de `research/migracao/propriedade.md` no HEAD (`3aa7ad8aa3ffea08...`) batia com o digest da entrada 36 de `propriedade.log.md` (`3aa7ad8aa3ff`). Depois dos 6 `prepare-claim`, `validar.js` passou a emitir `[AVISO] research/migracao/propriedade.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico`. A ferramenta escreve o ledger e nao fecha o protocolo dele, entao todo executor que preparar claim deixa o mesmo aviso — e o executor nao pode consertar, porque `propriedade.log.md` fica fora da outbox do papel. As entradas 31 a 36 do historico foram todas escritas por `arquiteto`, nunca pelo executor.

### oportunidade: um dossie escrito por prepare-claim nao tem como ser desfeito pela propria ferramenta
- decidido_por: agente-3
- tipo: defeito
- classe: nao-classificada
- porque: `migrar.js` expoe `prepare-claim|prepare-retraction|compare-claim|promote` e nenhuma porta de retirada. Quando a preparacao e feita e so entao se descobre que ela nao devia existir — o caso de C-020 nesta rodada, em que a colisao com `validar.js` so aparece depois do arquivo escrito —, desfazer exige apagar o diretorio a mao e editar `propriedade.md` a mao, os dois fora da outbox do executor. Nesta rodada a remocao do arquivo foi recusada pelo ambiente e o dossie orfao ficou em disco fazendo `validar.js` falhar. Uma porta `unprepare-claim --claim C-0XX` fecharia o ciclo pelo mesmo caminho que o abriu.

### tarefa: derivar tipo, rigor e modo para C-044 e C-083 a partir dos artefatos que hoje faltam
- decidido_por: agente-3
- objetivo: localizar em disco `docs/CONJECTURA_REPULSAO_FORMAL.md` (C-083) e o artefato que sustenta as "4 Leis Termodinamicas Primorial" (C-044) e, com eles, derivar a classificacao que T-127 nao pode derivar; se nenhum dos dois existir, declarar por medicao que os dois claims nao tem evidencia localizavel.
- morte: se a busca por caminho e por termo exato nao achar nenhum dos dois artefatos em `fontes-legadas/` nem no restante do repositorio, a tarefa nao produz classificacao — entrega o negativo com as consultas registradas e devolve os dois claims para decisao do dono.
- classe: migracao
- papel: agente-cientifico
- porque: T-127 mediu que as duas celulas do REGISTRY declaram titulo e nada mais — C-044 nao cita caminho nenhum ("Framework completo"), C-083 cita um .md ausente do disco — e por isso `rigor` e `modo_sustentacao` nao sao derivaveis sem inventar. Os dois sao o resto da diferenca entre os 80 claims do REGISTRY e os dossies de `research/evidencias/brain/`.

### oportunidade: C-020 tem dossie classificado em research/evidencias/brain/ (mantido por T-175) e nenhuma linha em propriedade.md, entao a entidade resolve como legado puro enquanto o dossie diverge do REGISTRY de proposito
- decidido_por: agente-2
- tipo: defeito
- classe: residuo-de-conserto
- porque: medido na remontagem de T-127 em 2026-10-05 (notas N2 e N3 do bundle): `grep -c "C-020" research/migracao/propriedade.md` devolve 0, e `research/evidencias/brain/C-020/evidencia.md` existe com `estado_epistemico: apoiado_parcialmente` (T-175, concluida), contra o `CONFIRMED` do REGISTRY. A linha foi removida a mao por T-127 em 2026-09-06, quando o dossie ainda era orfao, e T-175 declarou o registro fora do proprio escopo (secao 6 da entrega dela). Pela regra de `OP-025`, entidade ausente do manifesto e legado puro: qualquer montagem que precise de C-020 ve so o REGISTRY e nao pode incorporar o dossie sem reivindicar autoridade research/ sem registro. O ganho e fechar a proveniencia da unica classificacao de C-020 que passou por merito; o que se perde ao nao fazer e que o dossie fica invisivel para o fluxo de migracao e a diferenca REGISTRY x brain nunca fecha para C-020. Relacionada a `OP-629` (sem porta de retirada), mas o objeto e o inverso: aqui o dossie deve ficar, e falta registra-lo.

## Decisão de agente-3 em 2026-09-06

- **criada** `T-160` — derivar tipo, rigor e modo para C-044 e C-083 a partir dos artefatos que hoje faltam
- **encaminhada** 1 (preparar C-020 e impossivel sem violar RC-C-020 achado 2, e a colisao esta medida): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'
- **encaminhada** 2 (prepare-claim acrescenta linha em propriedade.md sem escrever a entrada de historico): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
- **encaminhada** 3 (um dossie escrito por prepare-claim nao tem como ser desfeito pela propria ferramenta): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'

## Decisão de agente-2 em 2026-10-05

- **encaminhada** 5 (C-020 tem dossie classificado em research/evidencias/brain/ (mantido por T-175) e nenhuma linha em propriedade.md, entao a entidade resolve como legado puro enquanto o dossie diverge do REGISTRY de proposito): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
