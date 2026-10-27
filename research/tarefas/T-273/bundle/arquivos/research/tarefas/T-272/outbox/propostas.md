---
id: PROP-T-272
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-26
atualizado_em: 2026-10-27
decidido_por: critico-T272-s1
decididas: 5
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

### tarefa: Corrigir OP-935/OP-937 (lease de 5 min): comparar TTL maior ou renovacao antes de executando com a aresta contexto_pronto para executando
- decidido_por: critico-T272-s1
- objetivo: primeiro comparar, com medicao, o rival (elevar CLAIM_TTL_MS ou renovar a lease antes de executando) com a aresta; so se a aresta vencer, em tarefas.js, aceitar a transicao contexto_pronto -> executando somente quando o ator e o signatario de contexto_pronto e nao e julgador da tarefa, adquirindo a lease de execucao (EXECUCAO_CLAIM_TTL_MS, 4 h) e imprimindo o token em linha propria; devolvida -> reivindicada e as demais arestas ficam como estao
- morte: morre se, num teste automatizado da aresta nova, qualquer um destes quatro casos for ACEITO quando hoje o ramo reivindicada o recusa (ator diferente do que assinou contexto_pronto; ator que abriu/fechou o merito, devolveu ou bloqueou pelo rito; lease viva de outro dono; segunda chamada concorrente sobre a mesma tarefa), ou se, medida por medir_fluxo_t272.js sobre as 20 primeiras tarefas que passarem pela aresta, a contagem de transicoes contexto_pronto -> reivindicada por tarefa nao cair de 1 para 0 nessas tarefas, ou se reivindicada -> executando acima de 5 min continuar a aparecer nelas
- classe: plataforma
- papel: agente-cientifico
- porque: PRE-CONDICAO: a comparacao com o rival TTL/renovacao vem antes (a aresta nao remove a lease de 5 min de devolvida->reivindicada, e o ganho e de 195 transicoes de registro mas so ~45 invocacoes possiveis). INCLUIR research/revisoes/RC-T-272-t-272-veredito-b-e-ganho-de-a-medidos-em-transicoes-em-rodad.md no manifesto de montagem desta tarefa. RES-T-272 secao 4.B mediu 195 de 214 pares contexto_pronto -> reivindicada (depois de 25/ago) com a mesma linhagem, 169 deles em ate 300 s, e nenhum ator diferente depois de 26/ago porque o ramo reivindicada de exigirSeparacao o recusa; o passo nao carrega decisao. A lease de 5 min vencia antes do pre-registro (T-262#6 bloqueou; T-272 entrou em executando antes de pre-registrar, o inverso do que OP-937 pede). A guarda a migrar e a unica coisa que impede B de reabrir a separacao que PAPEIS.md secao 8 trocou por prova escrita. Mexe em ferramenta do fluxo (rito de tarefa, parecer e quorum nivel 2 de DEC-010 para o papel); nao mexe em AGENTS.md

### tarefa: Aresta em_revisao para devolvida do critico, restrita ao ajuste de achado proprio, com as guardas de separacao nomeadas
- decidido_por: critico-T272-s1
- objetivo: em tarefas.js, permitir em_revisao -> devolvida somente ao ator que abriu em_revisao, com motivo que cite o RC-T-NNN e o menor conserto escrito nele, mantendo QUORUM_INSUFICIENTE para concluida e SEPARACAO_VIOLADA para o integrador, e exigindo que o integrador continue passando por em_conformidade apos o conserto
- morte: morre se, num teste automatizado, algum destes casos for aceito (devolvida a partir de em_revisao por ator que nao abriu o degrau; por integrador; por executor; sem RC-T-NNN no motivo; concluida pelo ator que devolveu), ou se, em 30 tarefas entregues depois da mudanca, a taxa de devolucoes de em_conformidade que citam parecer do critico com fechamento sem bloqueante (42 em 213 tarefas que chegaram a em_conformidade, 0,197 por tarefa, medido por medir_fluxo_t272.js, chave A.elegiveis) nao cair abaixo de 0,138 (queda de 30%), ou se a mediana do laco de devolucao (hoje 5 transicoes) subir
- classe: plataforma
- papel: agente-cientifico
- porque: INCLUIR research/revisoes/RC-T-272-t-272-veredito-b-e-ganho-de-a-medidos-em-transicoes-em-rodad.md no manifesto de montagem desta tarefa. 42 e TETO, minimo desconhecido (repasse identificado por regex sobre o motivo; citar nao e repassar). RES-T-272 secao 4.A mediu 42 devolucoes repassando achado do critico cujo fechamento declara ausencia de bloqueante (21 depois de excluir classes de rito; intervalo 21-42 e nao um numero unico porque o classificador de classes e instavel, secao 5), cada uma com uma ordem do integrador evitavel. Ganho pequeno (0,61% a 1,22% das transicoes): por isso a morte e condicionada a queda medida da taxa e nao so a teste de guarda. Mexe em exigirSeparacao (linhas 1036 e 1065 do tarefas.js do bundle) e em revisor-critico.md (norma nivel 2); nao mexe em AGENTS.md. Se o revisor julgar que o ganho nao compensa tocar a separacao, recusar e a leitura certa

### oportunidade: Frequencia do descompasso entre OP aceita e tarefa criada por tarefas.js create (completa Z-100)
- decidido_por: critico-T272-s1
- tipo: registro
- morte: morre se tarefas.js create --origem de uma OP aceita ja deixa a OP em em_tarefa no mesmo ato (teste: criar tarefa numa copia do repositorio e ler o estado da OP), ou se reexecutar medir_poshoc_t272.js nao reproduzir 26/16/1 com os 3 controles do P10
- porque: Z-100 diz que a frequencia nao foi medida. RES-T-272 secao 4.D (medir_poshoc_t272.js, P10_D_v4_aceite) mediu em 43 tarefas com OP de origem: 26 pelo planejar.js, 16 em que o planejador decidiu e replicou o em_tarefa a mao (desde 2026-09-08; o log de OP-669 diz que tarefas.js create nao tem como mover a OP), 1 sem registro de aceite (T-268 -> OP-941, o caso de Z-100). Sem isso Z-100 segue sem frequencia e a regra pre-registrada de T-272 (OP aberta/aceita hoje, 1 caso) subestima o problema; perde-se a chance de mover a OP no mesmo ato em vez de depender de replicacao manual

### oportunidade: Re-teste do checklist de entrega (candidata G) com codificacao manual pre-registrada da coorte T-200+
- decidido_por: critico-T272-s1
- tipo: pesquisa
- morte: morre se, com 20 devolucoes novas codificadas por item citado pelo integrador ANTES de ver o resultado, a parcela das classes mapeadas ao checklist ficar abaixo de 40%
- porque: G ficou em 38,83% contra o limiar pre-registrado de 40%, mas o classificador por regex varia de 28,16% a 80,58% conforme a variante (RES-T-272 secao 5); a leitura manual de T-200+ (tabelas/codificacao_manual_T200mais.tsv) mapeia 32 de 34 devolucoes a itens do checklist, e a fracao de tarefas com devolucao por tarefa entregue sobe por tercil (12/70, 23/79, 34/88). Uma tarefa que pre-registre o codigo por item citado pelo integrador (e nao por regex) quando houver 20 devolucoes novas decide G com um instrumento que separa; perde-se, sem isso, uma decisao que hoje depende da escolha do classificador

### oportunidade: Bloqueios carregam 42,22% das transicoes e 41,84% das horas das tarefas concluidas
- decidido_por: critico-T272-s1
- tipo: pesquisa
- morte: morre se, classificados os 138 bloqueios por tipo de causa, nenhuma causa responder por 20 ou mais entradas com conserto de ferramenta ou de norma identificavel
- porque: RES-T-272 secao 3 (medir_bloqueios_t272.js; medir_poshoc_t272.js, P4): 96 das 271 tarefas passaram por bloqueada e somam 1448 das 3430 transicoes; 138 entradas, 62 vindas de montando_contexto e 46 de em_revisao; nas 199 concluidas, bloqueada e 41,84% das horas de relogio e criada (fila antes do primeiro passo) 29,88%, contra 0,70% de devolvida. As candidatas A-G mexem em estados que somam menos de 12% das horas. As causas dos bloqueios nao foram classificadas aqui; classifica-las por tipo (tarefa.md truncada, teto de contexto, parecer bloqueante aberto, fonte ausente) diz onde o maior custo do fluxo esta e se alguma causa tem conserto de ferramenta

## Decisão de critico-T272-s1 em 2026-10-26

- **criada** `T-273` — Aresta contexto_pronto para executando no mesmo ator que montou, com a lease de execucao no mesmo ato
- **criada** `T-274` — Aresta em_revisao para devolvida do critico, restrita ao ajuste de achado proprio, com as guardas de separacao nomeadas
- **encaminhada** 3 (Frequencia do descompasso entre OP aceita e tarefa criada por tarefas.js create (completa Z-100)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 4 (Re-teste do checklist de entrega (candidata G) com codificacao manual pre-registrada da coorte T-200+): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
- **encaminhada** 5 (Bloqueios carregam 42,22% das transicoes e 41,84% das horas das tarefas concluidas): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
