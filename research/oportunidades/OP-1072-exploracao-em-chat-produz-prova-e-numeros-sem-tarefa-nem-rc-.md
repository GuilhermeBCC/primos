---
id: OP-1072
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: research/labs/curvas-elipticas-schoof/xp-volta-b-prova-2026-12-07.md 3c: o revisor-integrador nao achou ponto de decisao; os pareceres criticos existem so como relato e os scripts do critico ficaram no scratchpad
destino: lab
papel_alvo: planejador
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# OP-1072 — Exploracao em chat produz prova e numeros sem tarefa nem RC formal e nada cobra

## Oportunidade

Uma exploração em chat (`research/labs/curvas-elipticas-schoof/xp-volta-b-prova-2026-12-07.md`, 2026-12-07) chegou a prova e números com dois pareceres críticos e um integrador. Os pareceres ficaram só como relato dentro da nota, sem `avaliacao.revisao_critica` em `research/revisoes/` nem tarefa `T-NNN`, e nenhuma ferramenta acusou isso: o preflight não reclamou dos arquivos da entrega (§3c da nota).

## Por que vale

O revisor-integrador só decide sobre tarefa; sem ela a entrega fica parada como rascunho R1/R2, e um leitor pode tratar a nota revisada como avanço. Perde-se a condição 3 da barra (`AGENTS.md` §2.5) sem que nada avise.

## Custo estimado

Baixo para o caso: abrir a tarefa com a outbox já pronta. Médio para a regra: um validador que acuse nota com seção de parecer em relato e sem RC correspondente.

## Critério de morte

Se `research/governanca/FLUXO.md` ou `revisao-critica.js` já tiver caminho que converta parecer de chat em RC formal, ou se o preflight já acusar nota com parecer em relato sem RC, a oportunidade morre como duplicata.

## Busca de duplicata

`grep -l -i -E "explora(c|ç)(a|ã)o em chat"` em `research/oportunidades/OP-*.md` achou OP-1051 e OP-1053. Pelos títulos, ambas tratam da `fronteira.md` (§2.13), não de parecer crítico sem documento. Em `FLUXO.md`, a mesma busca acha só a linha 46, também sobre fronteira. Nenhuma duplicata achada; das duas OPs só o título foi lido.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
