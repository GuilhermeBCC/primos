---
id: OP-051
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-024
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-051 — C-073 confirmado carrega dois expoentes materialmente distintos: REGISTRY diz O(N^-1.5) e a propria P-008 aprovada pelo red team diz O(N^-1.44)

## Oportunidade

`C-073` esta registrado com dois expoentes materialmente distintos para a mesma medicao:
`obsidian/brain/REGISTRY.md` linha 204 diz *"sub-exponencial rapida $O(N^{-1.5})$"*, e
`obsidian/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/PROPOSTA.md`
— o artefato **APROVADA PELO RED TEAM** que o proprio REGISTRY aponta como base do claim —
diz, na secao que descreve a correcao imposta pelo red team, *"lei de potencia
$O(N^{-1.44})$"*, com *"o expoente assintotico converge para $lpha pprox 1.44$"*.

## Por que vale

`C-073` e um claim **confirmado** (verde), citado como precedente vinculante: foi ele que, no
portao de precedencia de T-024, impediu que `01_topologia_p_adica_kummer.md` fosse lido como
material inedito. Um precedente que fecha porta para outros trabalhos precisa de um numero so.
A divergencia e de 4%, pequena em magnitude e grande em consequencia: `-1.5` e valor redondo
com cheiro de arredondamento, `-1.44` e o resultado do ajuste que o red team obrigou. Nao
fazer custa a rastreabilidade justamente do claim que serve de barreira de originalidade — e
qualquer preprint que cite `C-073` tera de escolher um dos dois sem saber qual e o medido.

Achado em revisao critica de T-024, ao conferir o portao de precedencia contra as fontes; o
executor citou os dois numeros corretamente, cada um da sua fonte, e nao comparou um com o
outro.

## Custo estimado

Baixo. O script esta nomeado no proprio REGISTRY (`25_densidade_nula_3d.py`, 302.621 elementos
em N=120): rodar o ajuste e ler o expoente resolve qual dos dois e a medicao e qual e a copia
degradada. O que a torna cara e so a decisao editorial: corrigir o REGISTRY e escrita em
`obsidian/`, que nenhum papel do fluxo pode fazer — precisa do dono.

## Critério de morte

Reexecutar o ajuste de `25_densidade_nula_3d.py` e obter expoente cujo intervalo cubra **os
dois** valores (`-1.44` e `-1.5`) dentro da incerteza declarada. Nesse caso nao ha divergencia
material: os dois registros descrevem o mesmo ajuste com arredondamentos diferentes, e o
achado morre como questao de estilo de citacao.

## Busca de duplicata

Buscado em `research/oportunidades/` por `C-073` e por `expoente`: nenhuma ocorrencia.
`OP-031` (C-108) e `OP-033` (C-013) sao da mesma familia — numero do REGISTRY que nao bate com
a propria base — mas de outros claims. `OP-034` conta retratacoes, nao expoentes. Nenhuma
duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
