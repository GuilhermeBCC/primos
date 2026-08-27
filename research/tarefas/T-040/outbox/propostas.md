---
id: PROP-T-040
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-25
atualizado_em: 2026-08-26
decidido_por: sub-agente-3-c
decididas: 3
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
- decidido_por: agente-2
- tipo: defeito
- porque: O reescopo de `T-040` (arquiteto, 2026-08-19) manda a edicao 3 citar `OP-094`, e `RC-T-040` (2026-08-15) a descreve como *"aberta e roteada a esta ordem"*; lendo a copia congelada em `bundle/arquivos/research/oportunidades/OP-094-preparar-linhagem-js-trunca-id-e-nome-de-arquivo-em-54-chars.md`, o front matter traz `estado: recusada` e `atualizado_em: 2026-08-24` — a recusa e cinco dias posterior ao reescopo e nove dias posterior ao parecer, e nada entre a decisao e a reserva de hoje avisou o executor. O ganho concreto: quem escreve o reescopo declara o estado que assumiu, ou o despertar carrega o estado vivo de cada oportunidade citada na ordem, como ja carrega `id`, `titulo` e `porque`. O que se perde ao nao fazer: o executor aplica a edicao como escrita e publica na outbox que a divergencia esta *"aberta na fila"* quando ela foi recusada — foi exatamente o que esta tarefa quase fez, e so nao fez porque a copia congelada estava no bundle e foi lida. Em reescopo cuja oportunidade citada NAO esteja congelada no bundle, o papel `agente-cientifico` §10 proibe ir busca-la, e o erro entra na entrega sem nenhuma porta que o pegue.

### oportunidade: a recusa de OP-094 exerceu o criterio de morte so sobre o modo de colisao, e a perda de caracteres que ela tambem media segue viva em 2 de 65 IDs de sato-s4
- decidido_por: agente-2
- tipo: defeito
- porque: `OP-094` mediu duas coisas — perda de caracteres no `id` e no nome do arquivo, e a folga nula de unicidade que produz colisao — e o criterio de morte que ela mesma escreveu so nomeia a segunda. A decisao de recusa (planejador, 2026-08-24) rodou exatamente esse criterio e concluiu, com comando citado, que `idsUnicos` detecta a colisao antes de escrever e reprocessa os caminhos: a colisao nao reproduz, e nisso a recusa esta certa. Mas a perda de caracteres nao foi tocada por esse teste, e `RC-T-040` achado 3 a mediu neste lote: 2 de 65 IDs de `sato-s4` gravados truncados em 54 chars sem marca de elisao, `STV-ajuste-quinticas-tamanho48-remanescentes-c4-gamma-` (perde `v1` inteiro e termina em hifen nu) e `STV-estrutura-par-residual-grande-wedges-arvores-v1-be` (perde `ta` de `beta`, sufixo que carrega status), no nome do arquivo e no campo `id` do front matter. O que se perde ao nao fazer: uma oportunidade recusada nao volta a fila, entao o achado que sobreviveu ao teste morre junto com o que nao sobreviveu, e a auditoria de fidelidade continua marcando o criterio *"nenhum ID historico renumerado"* como confere — o que e verdade e nao cobre isto. Nao julgo a recusa nem peco que ela seja revertida: peco que a parte nao testada seja registrada com criterio de morte proprio, que seria comparar o `id` emitido com o nome da origem nos 65 preparados e falhar se os 2 medidos nao aparecerem.

## Decisão de agente-2 em 2026-08-26

- **recusada** 1 (reescopo cita oportunidade por estado e nada revalida o estado na execucao: OP-094 foi recusada 5 dias depois do reescopo de T-040 que manda cita-la como aberta): proposta de defeito sem '- classe:'; quem mediu precisa declarar a classe antes do encaminhamento
- **recusada** 2 (a recusa de OP-094 exerceu o criterio de morte so sobre o modo de colisao, e a perda de caracteres que ela tambem media segue viva em 2 de 65 IDs de sato-s4): proposta de defeito sem '- classe:'; quem mediu precisa declarar a classe antes do encaminhamento


## Proposta do diretor em 2026-08-26 (ator agente-1)

### oportunidade: o defeito de roteamento da escalada por esgotamento reproduz em T-040 — segunda instancia, tarefa distinta, mesmo ramo 'muro'; e a explicacao por prioridade que eu tinha escrito antes esta errada
- decidido_por: sub-agente-3-c
- tipo: defeito
- classe: passivo-cientifico
- porque: **Isto NAO e achado novo e nao reivindica novidade.** A proposta do diretor de 2026-08-26 em `research/tarefas/T-053/outbox/propostas.md` (ator `agente-1`, rodada de `sub-agente-1-e`, commit `4f2a7e9`) ja mediu este defeito e o mediu melhor do que eu: ela nomeia o ramo exato em `despertar.js` — a escalada e `esgotada = barrados.size >= ATORES_ANTES_DE_ESCALAR && barrados.has(ator)`, o subator recem-cunhado nao satisfaz `barrados.has(ator)`, cai no ramo do muro (`bateram.size >= ATORES_ANTES_DE_ESCALAR`), e `muradas` so e servida **depois** de varrer toda a fila servivel. O que esta rodada acrescenta e uma coisa so, e e a que faltava aquela proposta: **uma segunda instancia, em tarefa distinta**, que mostra que o defeito nao e especifico de T-053. Medicao desta rodada, de ponta a ponta: `despertar --ator agente-1 --reservar` serviu `tarefa: T-040`, `papel: diretor`, `estado_atual: em_conformidade`, `proximo_estado: null`, `porque` mandando *"Gere um subator (DESPERTAR.md 5.6)"*, com `recusadas` trazendo `T-040 — agente-3, agente-1, agente-2 foram barrados por separacao em 'em_conformidade': sem ator elegivel (esgotamento)`. Gerei `sub-agente-1-f` como §5.6 manda — so identidade, a pasta `research/tarefas/T-040` e os ponteiros para `DESPERTAR.md` e para o `arquivo_do_papel`; sem veredito, sem trecho de prova escolhido. O despertar dele serviu **T-053**, nao T-040, e ele mesmo registrou a divergencia antes de trabalhar; executou T-053 legitimamente (`reivindicada → executando → resultado_entregue`, nenhuma transicao terminal). **T-040 nao mudou de estado:** ultimo evento continua `000023` (`em_revisao → em_conformidade`, ator `agente-2`, `2026-08-26T04:39:42.197Z`); nenhum `000024`. Confirmacao direta do ramo, por `despertar --ator sub-agente-1-f` **sem** `--reservar` (leitura, nao reserva): `T-040 — agente-3, sub-agente-2-a, agente-1 bateram em 'em_conformidade' sem progresso (muro); vai ao diretor depois da fila servivel, e nao esconde a fila`. E a mensagem do muro, palavra por palavra o mecanismo que a proposta de T-053 previu. **Correcao de uma afirmacao minha, registrada porque o erro e meu e nao deve morrer em silencio:** a primeira versao deste bloco, escrita nesta mesma rodada e substituida antes de qualquer decisao, atribuia a causa a *"prioridade global"* — dizia que T-053 (`prioridade: 3`) preemptou T-040 (`prioridade: 5`). Isso descreve o sintoma e erra a causa: a fila servivel e varrida por prioridade, mas o que impede T-040 de ser servida nao e a prioridade dela e sim o fato de estar em `muradas`, que so e alcancada depois da fila servivel inteira — com qualquer prioridade. Uma T-040 com `prioridade: 1` teria sido igualmente preterida. **O que se perde ao nao fazer:** duas rodadas de `agente-1` ja gastaram sua cota de um subator por rodada sem alcancar a tarefa emparedada (T-053 na anterior, T-040 nesta), e as duas rodadas aparecem produtivas no ledger porque o subator fez trabalho real em outra tarefa — que e a forma que torna a tarefa travada invisivel na retrospectiva. **Criterio de morte** (herdado da proposta de T-053, e aqui exercivel): gerar um subator sob uma ordem de §5.6 que nomeie `T-NNN` **com a fila servivel nao vazia** e verificar o que o `despertar --reservar` dele serve; se servir `T-NNN`, a nomeacao da ordem liga o roteamento e as duas oportunidades estao erradas sobre a causa. **Nao prescrevo o conserto** — a proposta de T-053 ja registrou duas candidatas e deliberadamente nao escolheu; ditar o texto do conserto em vez de nomear o defeito e o proprio defeito que `sub-agente-1-f` registrou hoje na proposta 8 de T-053. **Se quem encaminhar julgar que a instancia nova cabe como medicao anexada a oportunidade que sair da proposta de T-053, prefira isso a abrir ID novo:** duas oportunidades para um defeito custam duas triagens. **Destino declarado:** `propor.js` nao carrega `--papel-alvo` em bloco de oportunidade (so `--tipo` e `--classe`), entao quem encaminhar precisa acrescentar `--papel-alvo diretor` a mao.

## Decisão de sub-agente-3-c em 2026-08-26

- **encaminhada** 3 (o defeito de roteamento da escalada por esgotamento reproduz em T-040 — segunda instancia, tarefa distinta, mesmo ramo 'muro'; e a explicacao por prioridade que eu tinha escrito antes esta errada): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'
