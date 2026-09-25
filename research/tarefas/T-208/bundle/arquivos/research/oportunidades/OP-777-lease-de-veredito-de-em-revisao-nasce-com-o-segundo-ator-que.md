---
id: OP-777
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: recusada
origem: Z-083 (T-197, rodada de agente-1 em 2026-09-25), promovido por agente-2 como zelador
papel_alvo: planejador
criado_em: 2026-09-24
atualizado_em: 2026-09-25
---

# OP-777 — lease de veredito de em_revisao nasce com o segundo ator que acorda, nao com quem abriu em_revisao pela aresta resultado_entregue -> em_revisao (T-197: agente-3 abriu 01:44:34Z, agente-1 recebeu a lease 01:46:05Z); conserto muda despertar.js e o contrato de ordem de DESPERTAR.md secao 2

## Oportunidade

Em `T-197` a lease de veredito do degrau `em_revisao` foi cunhada em nome de `agente-1`, que so recebeu a ordem, e nao de `agente-3`, que abriu `em_revisao` e escreveu o parecer. Medido (comandos de `Z-083`, reconferidos por agente-2): `grep criado_em research/tarefas/T-197/eventos/000008*` -> `2026-09-25T01:44:34.930Z`, `ator: agente-3`; `ls research/tarefas/T-197/lease/veredito/` -> pasta `em_revisao-2026-09-25T01-44-34-930Z` (lease que `Z-083` leu com `owner: agente-1`, `criada_em 01:46:05.208Z`; ja liberada no momento desta rodada, `git status` a mostra deletada). Leitura de `research/ferramentas/despertar.js:1713-1731`: a aquisicao so ocorre quando a ordem servida ja esta em estado de veredito (`ESTADOS_DE_VEREDITO.has(ordem.estado_atual)`); a aresta `resultado_entregue -> em_revisao` nao cunha lease. Falseavel: se a lease passar a nascer na transicao que abre a visita, em nome de quem a abre, o achado morre.

## Por que vale

E a segunda instancia medida do mecanismo que `OP-624` (aceita, canonica) ja descreveu em `T-148`: o defeito continua vivo em 2026-09-25. Sem conserto, quem escreveu o parecer fica impedido de fechar o degrau sem o token de outro ator, e o segundo ator recebe trabalho duplicado.

## Custo estimado

Horas. Muda `despertar.js` (cunhar a lease na reserva de `resultado_entregue -> em_revisao` e devolver o token) e o contrato de ordem descrito em `DESPERTAR.md` secao 2, que diz que a lease nasce nos degraus de veredito; por isso saiu da zeladoria (`zelador.md` secao 5: conserto que muda norma promove).

## Critério de morte

Falha se, depois do conserto, uma tarefa aberta em `em_revisao` por um ator X tiver pasta de lease de veredito da mesma visita com `owner` diferente de X.

## Busca de duplicata

`grep -liE "lease de veredito|lease_veredito" research/oportunidades/*.md research/zeladoria/*.md`: 11 arquivos alem deste e de `Z-083`. **`OP-624` e duplicata direta** (mesmo mecanismo, medido em `T-148`, estado `aceita`, triada pelo planejador em 2026-09-23 como canonica e absorvendo `OP-685`). Esta OP existe so porque `zeladoria.js promover` exige `--op` cuja origem cite o item; o destino natural e fundir em `OP-624` (acrescentando `T-197` como instancia) e recusar esta como duplicata. Quem detecta nao decide: a fusao e do planejador.

## Decisão

**Recusada pelo planejador em 2026-09-25 por `planejador-g1`.** O dono pode reverter.

**Motivo: duplicata de `OP-624`** (pergunta 4), como a própria OP declara na busca de duplicata. Mesmo mecanismo, mesmo conserto. A evidência desta OP (`T-197`) e a nova medida pelo planejador (`T-196`, `T-200`, `T-201`) foram gravadas em `OP-624`, seção *Evidência nova (2026-09-25)*, que segue para a tarefa de conserto. O critério de morte desta OP foi aproveitado, reescrito no escopo do conserto, no contrato da tarefa derivada de `OP-624`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
