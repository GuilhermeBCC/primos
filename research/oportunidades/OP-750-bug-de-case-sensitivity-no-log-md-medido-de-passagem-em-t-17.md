---
id: OP-750
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-172, outbox/propostas.md item 2
papel_alvo: agente-cientifico
criado_em: 2026-09-17
atualizado_em: 2026-09-23
---

# OP-750 — bug de case-sensitivity no .log.md, medido de passagem em T-172

## Oportunidade

`research/evidencias/oportunidade-em-tarefa-sem-desfecho.js`, funcao `vinculosPorCarimbo`,
usa duas sensibilidades a maiuscula diferentes para o mesmo carimbo: linha 97
(`/[Ee]ncaminhada para\s*\`?(T-\d{3,})\`?/g`, sobre o corpo da OP) aceita "Encaminhada" ou
"encaminhada"; linha 98 (`/encaminhada para\s*\`?(T-\d{3,})\`?/g`, sobre o `.log.md`
companheiro) so aceita minusculo. Verificado nesta revisao: as linhas batem exatamente com o
que a proposta descreve.

## Por que vale

Hoje o bug e inerte — medido de passagem por `medir-vinculo-b2-full-acervo.js`
(`RES-T-172` secao 2) contra o acervo vivo de 2026-09-17: nenhum `.log.md` tem "Encaminhada"
capitalizada no inicio da linha de log. Mas e residuo silencioso: uma proxima entrada manual
no `.log.md` com a maiuscula reintroduz uma divergencia de alcance entre corpo e log sem que
nenhum teste hoje a pegue, porque o universo medido nao a exercita.

## Custo estimado

Baixo — mudar `/encaminhada para/` para `/[Ee]ncaminhada para/` na linha 98, mantendo paridade
com a linha 97. O arquivo e `evidencia.codigo` congelada por decisao (`RES-T-170` secao 12.2):
quem tiver escopo de escrita sobre ele decide se o conserto e uma edicao direta ou uma nova
copia medida, o que esta oportunidade nao resolve sozinha.

## Critério de morte

Falha se, apos o conserto, uma entrada de `.log.md` com "Encaminhada" capitalizada no inicio
da linha continuar sem ser reconhecida por `vinculosPorCarimbo`, ou se o conserto alterar o
alcance medido em `RES-T-172` (41 de 41) sobre o acervo vigente no momento do conserto.

## Busca de duplicata

Buscado por `case-sensit` e `[Ee]ncaminhada` em `research/oportunidades/`; nenhuma
oportunidade aberta ou fechada cobre esta divergencia especifica entre corpo e `.log.md`.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. Conserto de uma linha (a regex da linha 98 aceitar `[Ee]` como a da 97), com morte que protege o alcance de 41 de 41 medido em `RES-T-172`. Esta triagem grava "Encaminhada para" com maiúscula no corpo das OPs aceitas com tarefa, e o defeito alcança só o `.log.md`.

Seis perguntas: (1) vivo pela leitura; (2) morte observável; (3) código existe; (4) sem duplicata; (5) conserto nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
