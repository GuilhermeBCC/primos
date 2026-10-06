---
id: OP-860
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aberta
origem: T-193 evento 000019 (agente-2, revisor-integrador): resto de OP-742 que T-193 nao cobria
papel_alvo: planejador
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# OP-860 — resto estrutural de OP-742 sem portador apos T-193 concluida: nenhuma ferramenta ou protocolo de resolucao de referencia consulta git log --all --diff-filter=ADR antes de declarar artefato ausente, e o destino citavel vigente de C-083 absorvido de OP-743 segue sem decisao; grep -l -E 'git log --all|diff-filter=ADR' em research/oportunidades/OP-*.md devolve so OP-624 (sem_desfecho), OP-742, OP-743 (encerrada) e OP-830, nenhuma com esse escopo

## Oportunidade

`OP-742` tinha duas partes, e o planejador a fatiou ao aceitá-la (seção *Decisão*, item 5):
a imediata — derivar `rigor` e `modo_sustentacao` de C-083 e C-044 lendo os blobs de
`329f324e^` — foi para `T-193`, concluída em 2026-10-06 (evento `000019`); a estrutural — o
procedimento de resolução de referência não consulta `git log --all --diff-filter=ADR -- <padrão>`
antes de declarar artefato ausente — ficou **fora** e não ganhou portador. Junto dela ficou sem
decisão o requisito absorvido de `OP-743` (seção *Consolidação* de OP-742): **destino citável
vigente** para a fonte de C-083 e decisão de destino dos três artefatos de C-044 (hoje só há
cópia em `research/tarefas/T-193/outbox/artefatos-recuperados/`). `OP-742` sai de `em_tarefa`
por `sem_desfecho`, que não volta à triagem; esta oportunidade carrega o resto.

Frase falseável: alguma ferramenta de `research/ferramentas/` ou algum protocolo de
`research/governanca/` já manda consultar o histórico git antes de declarar ausência.

## Por que vale

O que `OP-742` mediu continua valendo para qualquer migração futura: artefato apagado só do
working tree é declarado inexistente, e a conclusão sai tendenciosa (`NÃO-DERIVÁVEL`). `OP-576`
(aceita) mede o mesmo fenômeno em `m2_ec_logdetrend.cpp`/`m2_generic_run.cpp` mas lista
arquivos, não o passo que falta.

## Custo estimado

Médio (estimativa de `OP-742`, *Custo estimado*): acrescentar o passo a ferramenta ou protocolo
e recontar, nos claims do REGISTRY, quantas pendências "artefato ausente" são só "apagado do
working tree".

## Critério de morte

Morre se `grep -n -E 'git log|diff-filter|cat-file' research/ferramentas/*.js
research/governanca/protocolos/*.md` mostrar um passo de busca no histórico já usado na
resolução de referência de montagem/migração, ou se `OP-576` for reescopada para o passo
estrutural.

## Busca de duplicata

`grep -l -E 'git log --all|diff-filter=ADR' research/oportunidades/OP-*.md | grep -v '\.log\.md'`
(GNU grep do Git Bash; denominador: `ls research/oportunidades/OP-*.md | grep -v '\.log\.md' | grep -v OP-860 | wc -l` → 857) devolveu, antes
deste arquivo, `OP-624` (sem_desfecho, lease de veredito), `OP-742` (controle positivo: a origem),
`OP-743` (encerrada, duplicata de OP-742) e `OP-830` (linhagens CTB). Nenhuma com o escopo
estrutural. `OP-576` (aceita) é vizinha: mesma causa, outros arquivos, sem o passo de ferramenta.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
