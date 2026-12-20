---
id: Z-120
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: despertar.js
origem: workflow wf_f7b1c4a5-0fe, ordens 20 a 30 (2026-12-20)
ator_fechamento: sub-wf1220-1
op: OP-1096
criado_em: 2026-12-20
atualizado_em: 2026-12-20
---

# Z-120 — despertar.js serve a mesma bloqueada de causa viva ao diretor sem freio: T-220 recebeu 11 ordens seguidas, cada uma remediu OP-849 e manteve bloqueada

## O que esta errado

research/ferramentas/despertar.js:1502-1504 serve `bloqueadas[0]` da faixa de causa viva ao diretor sem freio por visitas sem efeito: no workflow wf_f7b1c4a5-0fe as ordens 20 a 30 (sub-wf1210-20..30, journal.jsonl do workflow) foram todas "diretor em T-220, bloqueada por OP-849"; cada uma remediu com busca-literal.js, manteve bloqueada e escreveu as entradas 3 a 12 do historico de OP-849 com o mesmo resultado, enquanto T-215 estava em contexto_pronto sem ser servida.

## O menor conserto

Em bloqueadasElegiveis (ou antes de servirBloqueada), tirar da faixa de causa viva a bloqueada que ja recebeu ordem de N=2 diretores distintos na visita corrente sem transicao (mesmo padrao de atoresQueBateram/tentativasDaVisitaCorrente), registrando-a em recusadas com o motivo; ela volta quando a OP de bloqueio mudar de estado ou a tarefa tiver evento novo. Teste em research/testes cobrindo: 2 visitas sem efeito -> nao servida; transicao da OP -> servida de novo. Relacionados: T-146, T-147, T-161, T-189.
