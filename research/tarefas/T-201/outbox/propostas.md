---
id: PROP-T-201
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-24
atualizado_em: 2026-09-24
decidido_por: codex-ator-d
decididas: 1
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

### oportunidade: piloto.jsonl conta ordem reservada, nao ronda de DEC-008 item 3 (ordem servida que resultou em pelo menos um evento); reserva de veredito sem transicao grava linha antes de haver evento
- decidido_por: codex-ator-d
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: DEC-008 secao 2 item 3 define ronda como ordem servida que resultou em ao menos um evento na tarefa; depois de T-201, piloto.jsonl grava uma linha por ordem da frente reservada (testes T-201 M1-M3), inclusive no degrau de veredito, onde reservar nao transiciona e a linha nasce antes de qualquer evento. Quem contar linhas como rondas conta tambem a visita de veredito abandonada. Nao medido em fixture (leitura do laco de --reservar de despertar.js); o conserto possivel e cruzar piloto.jsonl com eventos/ na contagem, ou gravar na transicao. Perde-se, sem isso, a exatidao que E2 bullet 4 de T-174 prometeu.

## Decisão de codex-ator-d em 2026-09-24

- **encaminhada** 1 (piloto.jsonl conta ordem reservada, nao ronda de DEC-008 item 3 (ordem servida que resultou em pelo menos um evento); reserva de veredito sem transicao grava linha antes de haver evento): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
