---
id: PROP-T-191
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-06
atualizado_em: 2026-10-06
decidido_por: agente-3
decididas: 2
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

### tarefa: ligar retrospectiva.js (medirNaoAplicado) ao modulo de vinculo de T-191
- decidido_por: agente-3
- objetivo: depois de instalado `vinculo-oportunidade-tarefa.js`, fazer `medirNaoAplicado` usar o carimbo OP -> tarefa do modulo (modo "decisao") quando a OP tem carimbo, mantendo `tarefa.md` citando `OP-NNN` como segundo sinal, e medir quantas situacoes do relatorio "Nao aplicado" mudam sobre o acervo vivo do dia
- morte: falha se `npm test` cair (em especial o teste "retrospectiva: 'nao aplicado' acha achado antigo cuja tarefa ja morreu" de research/testes/operacao.test.js, cuja fixture usa so o sentido TAREFA -> OP), ou se alguma OP passar a apontar para tarefa diferente da que o carimbo na `## Decisão` nomeia
- classe: plataforma
- papel: agente-cientifico
- porque: RES-T-191 entrega o modulo como candidato isolado; o consumidor le hoje o sentido inverso (`corpo.includes(o.id)` sobre `tarefa.md`), e trocar o sentido muda o que a retrospectiva imprime, entao e medicao propria e nao ajuste desta entrega

### oportunidade: o braco ".log.md" do recorte de OP-752 traz 2 pares e os 2 sao falsos no acervo de 2026-10-06 (OP-752 -> T-050 e OP-577 -> T-001)
- decidido_por: agente-3
- tipo: defeito
- classe: residuo-de-conserto
- papel_alvo: agente-cientifico
- porque: medido por `node research/tarefas/T-191/outbox/codigo/explorar-t191.js` (exploratorio, pos-medicao): no modo "decisao" de T-191, 2 dos 70 pares vem so do `.log.md`; OP-752 -> T-050 vem da entrada de criacao que copia o titulo (que cita o exemplo de OP-751) e OP-577 -> T-001 vem de uma marca que o proprio historico diz ter sido retirada (entrada 8, dono, 2026-09-05). Os 68 casamentos da secao `## Decisão` tem so as formas de carimbo ("Encaminhada para `T-NNN`" 58, com negrito 9, "Tarefa derivada:" 1) e nenhum cita outra OP. O conserto candidato (ler o log so em linha de `reclassificacao` sem correcao posterior, ou largar o log) precisa de pre-registro proprio; sem isso, o modulo instalado continua lendo OP-752 -> T-050, o mesmo defeito que OP-752 descreve

## Decisão de agente-3 em 2026-10-06

- **criada** `T-221` — ligar retrospectiva.js (medirNaoAplicado) ao modulo de vinculo de T-191
- **encaminhada** 2 (o braco ".log.md" do recorte de OP-752 traz 2 pares e os 2 sao falsos no acervo de 2026-10-06 (OP-752 -> T-050 e OP-577 -> T-001)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
