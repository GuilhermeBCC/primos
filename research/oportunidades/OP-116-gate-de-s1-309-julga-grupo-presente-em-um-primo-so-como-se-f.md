---
id: OP-116
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-050
papel_alvo: montador-contexto
criado_em: 2026-08-16
atualizado_em: 2026-08-31
---

# OP-116 — gate de S1-309 julga grupo presente em um primo so como se fosse gate completo

## Oportunidade

`mapa_estratos_nao_globais_s1_309.py` ignora estrato ausente em vez de registra-lo, entao um
grupo que existe em um unico primo recebe UM residuo e mesmo assim e escrito na coluna
`status_gate` lado a lado com os grupos que fecharam nos quatro primos — a coluna afirma
sobre um universo maior que o medido.

## Por que vale

`S1-311` exige textualmente que o candidato "feche nos quatro primos". O artefato nao
registra a diferenca entre "fechou nos quatro" e "fechou no unico em que existe", e o leitor
da CSV nao tem como distinguir.

Em `S1-309` o defeito era latente: os dois grupos afetados — `individual::n=0` e
`complemento::pair=0`, que so existem em `p=97` porque `N_all_positive = 0` nos outros tres
(ver [[research/oportunidades/OP-115-n-all-positive-de-c4-gamma-e-zera-em-4-dos-7-primos-medidos.md]]) — deram FALHA, e ninguem notou que a FALHA tinha vindo de uma amostra de um.
Sob graus e caudas ele acorda: em T-050, com `T_9`, os dois viraram FECHA com residuo unico,
e so nao viraram candidato porque T-050 os refutou fora do gate, em `p=109` e `p=113`.

O que se perde ao nao fazer: a proxima extensao do gate herda o mesmo falso positivo, sem o
controle externo que o pegou desta vez. O controle foi acidental — nao ha nada no gate que o
garanta na proxima.

## Custo estimado

Baixo. A correcao e emitir `primos_presentes` como coluna da CSV e marcar `INCOMPLETO` quando
o valor for diferente de 4. Nao muda o julgamento de nenhum grupo completo, so torna visivel
a amostra sobre a qual cada linha foi julgada.

## Critério de morte

Reexecutar o gate com a coluna `primos_presentes` e todos os grupos sairem com
`primos_presentes = 4` — nenhum grupo do corpus sendo julgado sobre amostra parcial. Isso
tornaria o campo redundante, e o defeito seria especifico dos dois grupos de `p=97` ja
refutados, nao uma forma que se repete.

## Busca de duplicata

Buscado `S1-309` em `research/oportunidades/`: zero ocorrencias fora desta. Buscados os
achados de bundle e montagem (OP-043, OP-095, OP-101, OP-104, OP-113): todos sobre teto,
truncamento ou hash de fonte, nenhum sobre a semantica da coluna de gate. Sem duplicata.

## Decisão

**Encerrada em 2026-08-31.** Defeito ja consertado nos artefatos vivos que sucedem o gate S1-309: research/tarefas/T-050/outbox/codigo/gate_graus_caudas_s1_311.py grava as colunas primos_presentes e quatro_primos em gate_graus_caudas_s1_311.csv (ex.: linha T_9,individual,n=0 sai com primos_presentes=1, quatro_primos=False mesmo com status_gate=FECHA) e resultado.md secao 8 documenta o achado por extenso; research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js cita OP-116 no comentario da linha 203 e grava primos_presentes/status_incompleto em gate_orbitas_s1_311.csv. O CSV legado mapa_estratos_nao_globais_s1_309.csv permanece intocado como ground truth congelado, corretamente -- a correcao foi aplicada nos sucessores que o consomem, nao editada no historico.
