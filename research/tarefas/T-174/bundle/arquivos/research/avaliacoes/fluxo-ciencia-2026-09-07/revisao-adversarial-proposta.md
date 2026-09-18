---
id: research.avaliacoes.fluxo-ciencia-2026-09-07.revisao-adversarial-proposta
tipo_documento: avaliacao.revisao_adversarial
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Revisão adversarial da proposta de fluxo científico

## Contrato e execução

Objeto: proposta arquitetural apresentada na conversa em 7/set/2026: pergunta matemática, próximo ataque, exploração limitada e confirmação separada, entrega verificável, revisão independente e decisão de continuidade; atendimento protegido em toda a cadeia, manutenção por impedimento demonstrado e piloto antes da automação.

Ator crítico independente: subagente `revisao_adversarial_fluxo`. Autoria intelectual: Guilherme Farias Lima. Este documento examina mérito do desenho; não certifica conformidade, não constitui parecer de promoção de uma entrega científica e não altera norma. A proposta final ainda será redigida pelo arquiteto: este parecer não é uma aprovação antecipada dela.

Método: tentativa de construir cenários em que o desenho cumpre a redação proposta, mas deixa de produzir investigação ou viola sua própria proteção. Fatos de repositório abaixo são leituras identificadas ou saídas de comandos. Cenários são refutadores conceituais, não incidentes medidos.

Comandos executados para as fontes:

- `Get-Content AGENTS.md` e `Get-Content research/governanca/papeis/revisor-critico.md`.
- `Get-Content research/governanca/protocolos/melhoria-continua.md`.
- `Get-Content research/avaliacoes/fluxo-ciencia-2026-09-07/avaliacao.md`.
- `rg -n 'revisao_adversarial|historico|zeladoria|diretor|lab|congel|retom|menor|devol' research/taxonomia/documentos.md research/governanca/FLUXO.md research/governanca/PAPEIS.md research/ferramentas/historico.js`.
- `Get-Content research/governanca/papeis/diretor.md` e `Get-Content research/governanca/papeis/revisor-integrador.md`.
- `node research/avaliacoes/fluxo-ciencia-2026-09-07/analisar.js`.

A saída de análise reproduz os totais usados aqui: `rotulos.pesquisa=83` é contagem de tarefas tipadas pesquisa; `rotulos.sem_lab=76` é contagem delas sem lab; `desde_31ago.criadas=48` e `terminais=15` são entrada e saída operacional recente, com terminais incluindo falha e cancelamento. Não são horas, produtividade científica ou efeito causal da prioridade. A interpretação semântica das entregas é a leitura dirigida declarada na avaliação, não uma nova revisão matemática independente deste parecer.

## Veredito

A direção da proposta sobrevive como hipótese operacional a testar. Sua adoção literal imediata não sobrevive: a redação ainda deixa indefinidos atendimento, interrupção, fim do piloto e compatibilidade com regras vigentes. Os menores consertos são explicitações no documento e um delta de seleção restrito; não exigem uma nova camada de governança ou uma investigação estatística do próprio piloto.

## Achados bloqueantes

### B1 — Tratar o desenho alvo como procedimento já executável contradiz regras vigentes

**Evidência de leitura:** a busca em `FLUXO.md` retorna zeladoria acima de todas as faixas; em `PAPEIS.md`, o zelador drena até zero toda rodada. Lendo `revisor-integrador.md`, §3 exige devolução de defeito formal, e §1 manda parar na primeira reprovação. Lendo `diretor.md`, §6, as atualizações vão para `outbox/propostas.md`, confirmadas por outro ator e escritas pelas ferramentas canônicas.

**Cenário refutador:** o piloto promete avançar mesmo com zeladoria aberta e consolidar correções, mas os atores seguem seus contratos e atendem zeladoria antes dele ou devolvem no primeiro defeito. Se ignorarem os contratos, o resultado mede um fluxo manual divergente, não a adoção pretendida.

**Menor conserto:** separar norma vigente, desenho alvo e delta necessário à adoção. Reservar capacidade exige alteração explícita da precedência; não pode ser instrução informal ao executor. O diretor propõe atualização do lab na outbox, sem escrita global direta. Deixar a simplificação da revisão fora do piloto mínimo, salvo mudança normativa explícita. Nenhum gate científico fica dispensado. O bloqueio é contra a alegação de execução imediata sem esse delta, não contra escrever ou discutir a proposta.

### B2 — “Garantir atendimento” sem unidade e prazo permite cumprimento vazio

**Evidência:** a própria avaliação distingue tarefas criadas, ordens atendidas e esforço. Os totais reexecutados não medem esforço disponível por papel.

**Cenário refutador:** cada rodada científica registra uma tentativa curta ou uma indisponibilidade de ator; manutenção executa trabalho extenso. Uma proporção de despachos é cumprida e a ciência continua parada. No caso inverso, uma computação longa ocupa indefinidamente a faixa protegida.

**Menor conserto:** antes de ativar, fixar unidade operacional observável, limite de espera e orçamento finito do piloto. Distinguir despacho, trabalho realizado e avanço de estado; nenhum deles equivale automaticamente a evidência científica. Cobrir execução, julgamento e decisão de direção. Falta de ator elegível precisa gerar motivo e encaminhamento dentro do orçamento, sem contar como etapa científica realizada. Orçamento esgotado suspende ou reescopa; não obriga aprovação nem repetição infinita. Valores são parâmetros de desenho a declarar, não estimativas extraídas do censo.

## Achados maiores

### M1 — Dependência direta é estreita demais para algumas interrupções e larga demais para outras

**Cenários refutadores:** uma falha de integridade compartilhada ameaça entradas ou saídas antes de haver uma tarefa nominalmente quebrada; a regra literal impediria o reparo. Em sentido contrário, qualquer aperfeiçoamento de ferramenta pode se declarar ancestral de uma pesquisa e monopolizar sua proteção.

**Menor conserto:** distinguir impedimento da etapa científica, impedimento do gate de integração e incidente de integridade compartilhada com efeito demonstrável. Nomear evidência, consumidor afetado, menor reparo e condição de saída. “Melhora confiabilidade” sem falha ou risco concreto não basta. Preflight reprovado continua impedindo integração; um erro alheio não autoriza promovê-la. Se necessário, preservar trabalho como rascunho sem declarar o ciclo integrado. Interrupções consomem orçamento visível e não renovam sozinhas o piloto.

### M2 — Exigir desfechos discriminantes pode excluir exploração legítima

**Cenário refutador:** uma análise estrutural ainda sem alternativas formuladas é recusada por não saber antecipar todas as decisões. Em outra frente, uma enumeração determinística ganha controles estatísticos sem pertinência só para imitar um protocolo experimental.

**Menor conserto:** na exploração exigir objeto, limite e produto examinável, sem prometer hipótese confirmada; na confirmação fixar o teste antes da nova evidência. Prova, enumeração, reprodução, busca de contraexemplo e experimento estatístico têm critérios próprios. Novo padrão exploratório não retroativamente valida a hipótese que ele inspirou. Não exigir uma tarefa nova para todo ajuste interno permitido no contrato; mudança de escopo ou fontes continua respeitando o congelamento vigente.

### M3 — Um piloto concluído não demonstra continuidade nem causa

**Evidência:** a avaliação declara não medir custo de agentes, disponibilidade ou despachos completos. Seus números de estoque e ordenação não isolam efeito causal de zeladoria, revisão ou capacidade.

**Cenário refutador:** escolhe-se uma pergunta já quase resolvida, com atenção extraordinária do dono. Ela termina sob qualquer seletor. O relatório atribui o sucesso à reforma e generaliza para todas as frentes. Outro falso sucesso encerra como inconclusivo sem decisão que organize a retomada.

**Menor conserto:** apresentar o piloto como teste de viabilidade local. Registrar antes motivo da escolha, prontidão, esforço já gasto e dependências conhecidas. A saída precisa incluir decisão fundamentada de continuar, reformular, suspender ou encerrar, com próximo ponto de retomada quando cabível. Um ciclo não demonstra sustentabilidade; adoção mais ampla depende de acompanhar ciclos subsequentes, sem exigir um novo laboratório de métricas. Resultado negativo ou parcial pode satisfazer o teste operacional; não conta como pergunta resolvida por conveniência.

### M4 — Vincular ao lab não resolve sozinho seleção nem trabalho artificial

**Evidência:** o gerador retorna `rotulos` com as quantidades acima; a avaliação §A identifica manutenção rotulada pesquisa. Lendo `diretor.md`, a obrigação de objeto, plano com falha informativa e ordenação por informação por ciclo já está escrita.

**Cenário refutador:** o mesmo estudo de telemetria ganha um lab e uma pergunta, passa a consumir a faixa científica e mantém o problema original. Ou um lab com tarefa viva bloqueada não recebe nova direção, embora o ciclo peça retomada.

**Menor conserto:** identificar o produto substantivo da frente piloto: conhecimento do objeto matemático, validação de instrumento necessária a ele ou manutenção do fluxo. O vínculo é de continuidade, não selo de ciência. A decisão após o resultado precisa ter encaminhamento atendido, incluindo bloqueios e resultado parcial; uma tarefa viva por si só não comprova atividade. Aproveitar os contratos existentes, mudando prioridade e gatilho onde necessário, sem criar segundo cadastro de perguntas.

### M5 — O piloto pode virar pretexto para reformar tudo antes de pesquisar

**Cenário refutador:** seleção, proposição, classificação, retrospectiva, revisão e lab recebem mudanças simultâneas. O piloto aguarda a última delas e não isola qual requisito o impedia.

**Menor conserto:** delimitar uma alteração necessária ao atendimento protegido e usar registros existentes no piloto. Adiar reclassificação histórica, painel novo e redução de revisão. Fixar condição de desistência da reforma caso o preparo ultrapasse o orçamento declarado. Toda mudança adicional precisa apontar a falha efetivamente encontrada no percurso escolhido. Não basta aumentar disciplina: o default de seleção precisa sustentar a reserva quando a adoção ocorrer.

## Achados menores

### m1 — “Proposta final” não deve sugerir norma ativa ou validação científica

**Menor conserto:** manter `estado_documental: rascunho`, declarar que “final” designa a versão consolidada da proposta e identificar pendências de adoção. Este parecer não verifica a conformidade dessa versão futura nem fecha pareceres científicos existentes.

### m2 — Divergência numérica incidental na avaliação-base

O comando `node research/avaliacoes/fluxo-ciencia-2026-09-07/analisar.js` retornou horas acumuladas de residência: bloqueada `6257.7`, contexto pendente `4339.9`, criada `3965.6`; a tabela lida com `Get-Content .../avaliacao.md` registra respectivamente `6257,3`, `4339,7`, `3965,0`. São quantidades de calendário somadas, não esforço. A causa da divergência não foi estabelecida nesta revisão.

**Menor conserto:** não usar esses valores discrepantes como suporte quantitativo da proposta; se a avaliação for corrigida, fazê-lo por nota datada com fonte, preservando o histórico. Isso não refuta os totais estáveis nem sustenta inferência nova sobre desempenho.

## Explicação rival

A produção observada pode estar limitada principalmente por disponibilidade de atores, tarefas mal formuladas, fragilidade de evidência ou complexidade das revisões. A fila prioritária pode contribuir sem ser a causa dominante. Um aumento temporário de atenção também explicaria um piloto bem-sucedido. Por isso é justificável experimentar uma reserva modesta e reversível, mas não declarar a política ótima ou atribuir antecipadamente ganho científico a ela.

## O que não caiu

- Garantir atendimento por toda a cadeia ataca a possibilidade de criar pesquisa sem executá-la ou revisá-la.
- Preservar separação de atores e gates evita comprar velocidade com perda de confiabilidade.
- Orientar a continuação pela evidência é compatível com o propósito já escrito para o diretor.
- Dar valor explícito a resultados negativos e parciais evita reduzir ciência a conclusões positivas.
- Um piloto numa frente existente limita exposição e permite encontrar impedimentos concretos.

Esses pontos sobreviveram aos cenários examinados; isso não prova eficácia operacional.

## Oportunidades e limites

Os achados acima são pedidos de correção da proposta solicitada, não uma fila paralela de implementação. A divergência incidental foi comunicada ao arquiteto para registro no canal vigente, pois esta delegação restringe escrita ao parecer e seu histórico. Nenhuma oportunidade preexistente foi encerrada.

Não houve execução de experimento matemático, leitura de artigos externos, auditoria exaustiva das ferramentas, avaliação de originalidade ou integração. As consultas complementares de norma apenas identificam restrições da proposta; não equivalem a parecer de conformidade. Não foi exigido experimento novo como condição deste parecer: os consertos solicitados são de escopo e operacionalização, e o piloto é o objeto já proposto pelo autor.

## Nota de fechamento da revisão — correção da base e parâmetros do piloto

Após o achado m2, `Get-Content research/avaliacoes/fluxo-ciencia-2026-09-07/avaliacao.md -Tail 16` mostrou a errata datada, preservando a tabela e atribuindo os valores corretos ao gerador. A errata declara uso de execução preliminar como origem do erro; essa explicação é relato do autor, não reconstrução independente deste crítico. Os valores corrigidos dos estados que este parecer comparou coincidem com a reexecução acima. O menor conserto documental de m2 está atendido. Isso não converte esta revisão da proposta em revisão integral da auditoria.

O arquiteto comunicou parâmetros para a versão consolidada: uma frente, uma tarefa científica nova por vez, alternância de atendimento 1:1, limite de 12 atendimentos científicos ou 7 dias. São escolhas de projeto, sem fonte empírica pretendida. Corrigem a indeterminação de B2 se o documento explicitar: encerra no primeiro limite; atendimento inclui trabalho registrado nas etapas de revisão e conserto; ofertas sem trabalho são registradas separadamente; a alternância não afirma igualdade de esforço; esgotamento não implica refutação matemática. O parecer não verificou a redação final ainda inexistente no momento desta nota.

## Conferência delimitada da proposta consolidada — 2026-09-07

Foi lida a versão criada por `Get-Content research/avaliacoes/fluxo-ciencia-2026-09-07/proposta-final.md`. `Get-FileHash -Algorithm SHA256 research/avaliacoes/fluxo-ciencia-2026-09-07/proposta-final.md` identificou os bytes examinados pelo digest `5cc73797092a5ada005f32df0b979fbafb7d47c19440eca5b684cb05cd7bcaa8`.

Alcance: atendimento aos achados B1/B2/M1–M5 e busca de contradição nova grave na redação, sem nova auditoria de dados, implementação ou conformidade.

- B1: atendido no desenho. Seções 3 e 6 mantêm revisão vigente, exigem delta de precedência antes da adoção e preservam outbox do diretor.
- B2: atendido no desenho. Seções 4 e 5 definem trabalho registrado, contam preparo/reparo/revisão/direção, distinguem ofertas frustradas e encerram no primeiro limite. Alternância não afirma igualdade de esforço.
- M1: atendido na seção 4 pela distinção de etapa, gate e integridade compartilhada, com evidência e condição de saída.
- M2: atendido na seção 3 por modalidades distintas, exploração delimitada e ausência de confirmação retroativa.
- M3: atendido nas seções 5 e 7: seleção prospectiva, decisão de continuidade, resultado parcial e viabilidade local sem conclusão causal.
- M4: atendido nas seções 3–5: vínculo não certifica ciência e decisão precisa ter encaminhamento; disponibilidade entra na interpretação do desfecho.
- M5: atendido nas seções 1 e 5–7: seleção mínima, preparo dentro do orçamento, revisão e reformas globais adiadas.

Não foi encontrado bloqueante novo nesta conferência curta. “Atendido no desenho” significa que a objeção à redação foi respondida; não demonstra que a política funciona ou que as ferramentas a implementam. A reserva continua condicionada ao delta normativo e técnico declarado. Este fechamento é um julgamento de mérito da proposta no alcance acima, não integração, aprovação canônica ou autorização para mudar o gate.
