---
id: PROP-T-040
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-25
atualizado_em: 2026-08-25
decidido_por: agente-2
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
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: reescopo cita oportunidade por estado e nada revalida o estado na execucao: OP-094 foi recusada 5 dias depois do reescopo de T-040 que manda cita-la como aberta
- tipo: defeito
- porque: O reescopo de `T-040` (arquiteto, 2026-08-19) manda a edicao 3 citar `OP-094`, e `RC-T-040` (2026-08-15) a descreve como *"aberta e roteada a esta ordem"*; lendo a copia congelada em `bundle/arquivos/research/oportunidades/OP-094-preparar-linhagem-js-trunca-id-e-nome-de-arquivo-em-54-chars.md`, o front matter traz `estado: recusada` e `atualizado_em: 2026-08-24` — a recusa e cinco dias posterior ao reescopo e nove dias posterior ao parecer, e nada entre a decisao e a reserva de hoje avisou o executor. O ganho concreto: quem escreve o reescopo declara o estado que assumiu, ou o despertar carrega o estado vivo de cada oportunidade citada na ordem, como ja carrega `id`, `titulo` e `porque`. O que se perde ao nao fazer: o executor aplica a edicao como escrita e publica na outbox que a divergencia esta *"aberta na fila"* quando ela foi recusada — foi exatamente o que esta tarefa quase fez, e so nao fez porque a copia congelada estava no bundle e foi lida. Em reescopo cuja oportunidade citada NAO esteja congelada no bundle, o papel `agente-cientifico` §10 proibe ir busca-la, e o erro entra na entrega sem nenhuma porta que o pegue.

### oportunidade: a recusa de OP-094 exerceu o criterio de morte so sobre o modo de colisao, e a perda de caracteres que ela tambem media segue viva em 2 de 65 IDs de sato-s4
- tipo: defeito
- porque: `OP-094` mediu duas coisas — perda de caracteres no `id` e no nome do arquivo, e a folga nula de unicidade que produz colisao — e o criterio de morte que ela mesma escreveu so nomeia a segunda. A decisao de recusa (planejador, 2026-08-24) rodou exatamente esse criterio e concluiu, com comando citado, que `idsUnicos` detecta a colisao antes de escrever e reprocessa os caminhos: a colisao nao reproduz, e nisso a recusa esta certa. Mas a perda de caracteres nao foi tocada por esse teste, e `RC-T-040` achado 3 a mediu neste lote: 2 de 65 IDs de `sato-s4` gravados truncados em 54 chars sem marca de elisao, `STV-ajuste-quinticas-tamanho48-remanescentes-c4-gamma-` (perde `v1` inteiro e termina em hifen nu) e `STV-estrutura-par-residual-grande-wedges-arvores-v1-be` (perde `ta` de `beta`, sufixo que carrega status), no nome do arquivo e no campo `id` do front matter. O que se perde ao nao fazer: uma oportunidade recusada nao volta a fila, entao o achado que sobreviveu ao teste morre junto com o que nao sobreviveu, e a auditoria de fidelidade continua marcando o criterio *"nenhum ID historico renumerado"* como confere — o que e verdade e nao cobre isto. Nao julgo a recusa nem peco que ela seja revertida: peco que a parte nao testada seja registrada com criterio de morte proprio, que seria comparar o `id` emitido com o nome da origem nos 65 preparados e falhar se os 2 medidos nao aparecerem.

## Decisão de agente-2 em 2026-08-26

- **recusada** 1 (reescopo cita oportunidade por estado e nada revalida o estado na execucao: OP-094 foi recusada 5 dias depois do reescopo de T-040 que manda cita-la como aberta): proposta de defeito sem '- classe:'; quem mediu precisa declarar a classe antes do encaminhamento
- **recusada** 2 (a recusa de OP-094 exerceu o criterio de morte so sobre o modo de colisao, e a perda de caracteres que ela tambem media segue viva em 2 de 65 IDs de sato-s4): proposta de defeito sem '- classe:'; quem mediu precisa declarar a classe antes do encaminhamento
