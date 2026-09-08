---
id: research.avaliacoes.fluxo-ciencia-2026-09-07.proposta-final
tipo_documento: investigacao.proposta
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-09-07
atualizado_em: 2026-09-08
---

# Proposta final — um fluxo que sustente investigação científica

**Autor intelectual: Guilherme Farias Lima.** Versão consolidada após duas revisões adversariais: a primeira sobre a proposta inicial, a segunda sobre a versão de 2026-09-07 deste documento, cujo digest está registrado no histórico. “Final” identifica esta entrega de proposta; o documento permanece rascunho, não é norma vigente, não autoriza promoção científica e não declara a implementação concluída.

## 1. Decisão proposta

Organizar o trabalho em torno de uma pergunta matemática e garantir atendimento ao percurso que produz evidência, julgamento e uma decisão de continuidade. Usar os papéis, tarefas, bundles e registros existentes. Começar por uma frente científica; ampliar somente depois de observar seu funcionamento.

A mudança central é de **atendimento e continuidade**. A direção científica já tem deveres úteis escritos; o piloto deve fazê-los acontecer sem depender de esvaziar todo o passivo interno. Manutenção continua recebendo atendimento, com interrupções extraordinárias justificadas por efeito demonstrável.

Não são pré-requisitos do piloto: reclassificar todo o acervo, migrar todos os claims, refazer o painel, calibrar um indicador estatístico novo ou simplificar toda a revisão.

## 2. Base e limites da decisão

Fontes:

- [[research/avaliacoes/fluxo-ciencia-2026-09-07/avaliacao.md]], incluindo a errata datada.
- [[research/avaliacoes/fluxo-ciencia-2026-09-07/revisao-adversarial-proposta.md]], parecer sobre o desenho inicial.
- `node research/avaliacoes/fluxo-ciencia-2026-09-07/analisar.js`, que lê o snapshot preservado, sem consultar a fila viva.
- [[research/avaliacoes/fluxo-ciencia-2026-09-07/revisao-adversarial-proposta-final.md]], parecer sobre a versão de 2026-09-07 deste documento.
- `node research/avaliacoes/fluxo-ciencia-2026-09-07/contar-rondas.js`, que estima rondas de ator no mesmo snapshot por agrupamento de eventos consecutivos do mesmo ator a menos de 45 minutos. É aproximação declarada, não contagem de ordens.

O primeiro comando registra **48 tarefas criadas e 15 terminais desde 31/ago**, **7 dos 9 labs abertos sem tarefa viva vinculada**, e a primeira candidata de pesquisa na **153ª posição da triagem**. As quantidades são, respectivamente, entrada/saída operacional, vínculo de tarefa e ordenação de candidatas. Não são esforço, produção matemática ou rodadas de espera.

O segundo comando registra o custo observado dos três casos científicos da avaliação, na unidade que a §4 adota:

| Caso | Rondas de ator responsável | Subagentes distintos | Devoluções | Dias corridos |
|---|---:|---:|---:|---:|
| T-108 | 9 | 0 | 0 | 12,7 |
| T-109 | 14 | 0 | 2 | 13,3 |
| T-148 | 22 | 9 | 7 | 2,8 |

Registra também cerca de **143 rondas nos 7 dias anteriores ao snapshot**, e **90 rondas no sistema desde a criação de T-149** sem que T-149 tenha recebido ordem ou recusa: `Test-Path research/tarefas/T-149/tentativas.jsonl` retorna falso. Esses números fixam os parâmetros da §5 e o alvo do delta da §6; não medem esforço nem qualidade.

A avaliação também identifica investigação matemática em T-148 e validação de instrumentos em T-108/T-109, por leitura dirigida dos resultados, não por nova reprodução matemática. Portanto a proposta busca continuidade e melhor escolha do trabalho; não parte da afirmação de que nenhuma ciência existe.

O primeiro parecer adversarial encontrou bloqueios à adoção literal: prioridade protegida contradiz a precedência atual da zeladoria; “atendimento” não estava definido; interrupção por dependência direta era estreita demais; simplificar devoluções exigia mudança normativa. O segundo parecer encontrou dois bloqueios na versão de 2026-09-07: a cota de 12 atendimentos era menor que qualquer caso científico observado, e o delta de seleção mirava a zeladoria, que está vazia, quando a frente perde a vez nas faixas de estado do seletor. Este texto incorpora esses limites. Um piloto bem-sucedido demonstrará **viabilidade local**, não superioridade causal nem proporção ótima de capacidade.

## 3. Percurso científico desejado

```text
Pergunta e evidência atual
        ↓
Próximo ataque, com limite e produto examinável
        ↓
Contexto congelado → execução → artefatos
        ↓
Revisão crítica → conformidade → integração permitida pelo gate
        ↓
Decisão: continuar, reformular, suspender ou encerrar
        ↓
Próximo ataque, quando houver motivo e capacidade
```

### Direção: decidir o que vale perseguir

O diretor parte do objeto do lab, das técnicas descartadas e da evidência disponível. Propõe a pergunta prioritária, o próximo ataque e as alternativas de continuação. Deve ser possível explicar como o resultado muda uma decisão sobre a pesquisa.

A proposta de estudo contém: pergunta; fontes e antecedentes necessários; incerteza que será examinada; método; limite de execução; produto esperado; critérios de aceitação e de abandono da tentativa; destino dos resultados possíveis. São elementos do contrato existente, não um novo formulário paralelo.

O planejador trata a prioridade entre frentes e a admissão conforme capacidade. O diretor continua sendo responsável pelo conteúdo do plano do seu lab. O executor não decide a prioridade global das ideias que registra.

### Exploração, confirmação e prova têm contratos próprios

| Modalidade | Exigência antes de começar | O que a entrega pode estabelecer |
|---|---|---|
| Exploração | Objeto delimitado, domínio/fontes, limite de busca e produto examinável; critério de abandono da rota | Padrão candidato, obstrução, representação útil ou ausência de candidato no recorte |
| Teste de hipótese | Predição ou contraste, controles pertinentes e critério fixado antes da evidência de confirmação | Apoio, refutação no escopo ou resultado inconclusivo |
| Demonstração ou contraexemplo | Enunciado, hipóteses, escopo e obrigações verificáveis | Prova examinável, contraexemplo ou lacuna formal identificada |
| Reprodução/validação de instrumento | Alvo, referência independente quando disponível e critérios de concordância | Confiabilidade ou limitação do instrumento no domínio verificado |

Exploração não precisa antecipar toda hipótese que poderá gerar. Um padrão encontrado não se confirma retroativamente com os mesmos dados que o sugeriram. Controles estatísticos não são exigidos por imitação quando a tarefa é uma enumeração exaustiva ou uma prova.

Todas as tarefas respeitam o contrato e o bundle congelado. Ajustes já previstos cabem na execução; alterações de fonte, escopo ou critério seguem o reescopo e o novo congelamento aplicáveis. Esgotar orçamento não torna falsa uma hipótese matemática. Na exploração, o critério de morte atinge a tentativa delimitada, não uma conjectura universal inexistente.

### Entrega e julgamento

A entrega abre com a pergunta, o resultado obtido e a limitação que afeta sua interpretação. Métodos e artefatos permitem reconstruir a conclusão. Deve distinguir: execução realizada, evidência obtida, hipótese examinada e pergunta encerrada.

Executor, crítico e integrador permanecem atores distintos no julgamento da mesma entrega. Parecer bloqueante impede promoção. O integrador não produz o conserto nem rebaixa o achado crítico.

**O piloto mantém o rito de revisão atual.** A proposta inicial de consolidar correções e verificar apenas alterações fica adiada. Sua eventual adoção exige uma decisão específica que preserve a detecção de defeitos substanciais e trate a instrução atual de parar na primeira reprovação. Não há licença para ignorar erro formal por chamá-lo de pequeno.

### Continuidade: decidir o que o resultado mudou

Depois da entrega, a frente precisa ter uma decisão fundamentada: continuar por um ataque definido, reformular, suspender com condição de retomada ou encerrar. Resultado parcial pode justificar qualquer dessas decisões, sem ser contabilizado como pergunta resolvida.

Não é obrigatório criar outra tarefa. Uma continuação já prevista e confirmada pode ser usada sem inventar nova rodada deliberativa; quando o resultado exige replanejamento, a direção recebe atendimento protegido dentro do orçamento do piloto.

Atualizações de lab propostas pelo diretor passam por `outbox/propostas.md` e confirmação de outro ator, conforme a leitura de `diretor.md` §6. Não se autoriza escrita direta no lab pelo proponente. O vínculo ao lab localiza a continuidade; não certifica que a tarefa seja científica.

## 4. Atendimento protegido e manutenção

### Unidade que será contada

Um **atendimento** é uma rodada do **ator responsável** com trabalho efetivamente registrado: montagem/execução, parecer, integração ou proposta de direção. O registro referencia o evento, run, parecer ou proposta correspondente. Subagentes lançados dentro da rodada não contam separadamente: quem responde pela rodada é o ator, como `zelador.md` já estabelece para a zeladoria. Eles são registrados em coluna própria do relatório final, fora da cota, para que o custo de delegação fique visível sem punir a revisão interna que o projeto exige. Retomadas e consertos contam; trocar o nome do ator não renova o orçamento.

Oferta de ordem, recusa por separação, falta de lease ou impossibilidade de executar ficam registradas como **ofertas sem atendimento**, com motivo, no `tentativas.jsonl` da tarefa da frente, que `despertar.js` já mantém para ordem recebida sem transição e para recusa na seleção. O delta da §6 estende esse registro ao caso “ator acordou e a frente não tinha etapa elegível para ele”. Ofertas sem atendimento não contam como ciência realizada. Tampouco uma transição, sozinha, prova progresso científico. Duração de trabalho não é registrada por nenhum instrumento atual; o relatório usa carimbos de tempo das transições e não infere esforço da residência entre estados.

### Reserva experimental

Propor para o piloto a regra **frente primeiro se elegível**: na rodada de qualquer ator, o seletor serve a próxima etapa elegível da tarefa admitida na frente, qualquer que seja o estado dela, antes de qualquer faixa de estado da fila ordinária; se a frente não tiver etapa elegível para esse ator, por separação, lease ou estado, a rodada vai para a fila ordinária como hoje. A regra não tem estado global: não há contador de vez nem alternância entre rodadas. A versão de 2026-09-07 propunha alternância 1:1; ela exigia memória compartilhada de “de quem é a vez” entre atores concorrentes, que `despertar.js` não tem, e foi substituída. A reserva acompanha execução, crítica, conformidade e direção; não depende apenas da classe gravada na tarefa.

A cota da §5 é o que limita o consumo da frente; a regra de seleção só garante que a frente não espera atrás da manutenção. Quando a frente não tem etapa elegível para o ator que acordou, a recusa é registrada com motivo e a dívida de atendimento permanece visível, sem fabricar avanço. Interrupções não cancelam trabalho em execução nem violam leases.

A tarefa selecionada deve declarar seu produto substantivo: conhecimento do objeto matemático, validação indispensável de instrumento ou manutenção do sistema. Anexar manutenção a um lab não a transforma em atendimento científico. O planejador confere essa distinção ao admitir a frente, apoiado no objetivo e na decisão que depende dela.

### Quando manutenção pode interromper

| Caso | Evidência exigida | Saída |
|---|---|---|
| Impedimento da etapa científica | Comando/artefato que falha, tarefa afetada e consequência para a medição | Menor reparo ou reescopo que permite executar validamente |
| Impedimento do gate de integração | Reprovação concreta e exigência que não foi satisfeita | Corrigir pelo papel competente; não integrar enquanto reprovado |
| Incidente de integridade compartilhada | Efeito demonstrável sobre entradas, saídas, registros ou recuperação, mesmo sem um único consumidor nominal | Conter o efeito e restaurar a propriedade afetada |
| Aperfeiçoamento sem impedimento demonstrado | Benefício proposto, sem falha que justifique interrupção | Permanece na capacidade ordinária |

Cada interrupção registra evidência, alcance, menor reparo e teste/condição de saída. Ser ancestral de uma ferramenta ou prometer “mais confiabilidade” não basta. O reparo encerra quando a condição declarada for satisfeita; novas melhorias voltam à seleção ordinária.

Toda interrupção cujo impedimento declarado nomeia a tarefa da frente consome a cota científica, embora seja contabilizada como manutenção; a atribuição segue a tarefa afetada nomeada na evidência da interrupção, não uma escolha posterior. Problema global não pode ser contornado para declarar integração bem-sucedida. Trabalho que possa ser preservado validamente como rascunho mantém esse estado; não conta como ciclo integrado.

**Portão de rodada vermelho por causa alheia.** `npm run research:preflight` falha hoje por `research/evidencias/brain/C-020/evidencia.md`, defeito registrado em OP-661, aberto e sem tarefa. `DESPERTAR.md` §6 manda quem encontra esse portão vermelho por causa alheia registrar e seguir, sem consertar na rodada. O piloto adota essa leitura: o preflight vermelho por artefato que não é da frente não muda o desfecho do piloto e não é pré-condição de ativação. O relatório final registra, a cada rodada da frente, se o portão estava vermelho e por quê. OP-661 continua na fila ordinária com seu papel-alvo; se a frente escrever algo que o preflight reprove, isso é impedimento do gate de integração pela tabela acima.

## 5. Piloto mínimo e critério de encerramento

**Parâmetros propostos, definidos por julgamento e sujeitos a decisão antes da ativação:** uma frente existente; uma tarefa de investigação admitida por vez nessa frente; regra “frente primeiro se elegível”; duas cotas separadas, contadas em rondas de ator responsável conforme a §4.

| Cota | Limite proposto | Conta | Começa | Ao esgotar |
|---|---|---|---|---|
| Preparação | **12 rondas** [juízo] | Tarefa de plataforma que implementa a seleção da §6: execução, revisão, conformidade e reparos dela | Na primeira ronda dessa tarefa | Piloto encerra como **não viabilizado**, com o impedimento registrado |
| Ciência | **24 rondas ou 7 dias corridos** [juízo], o que ocorrer primeiro | Montagem, execução, reentregas, revisão, conformidade, direção e interrupções atribuídas à frente | Na primeira ronda da frente após a seleção da §6 estar integrada e a tarefa admitida | Piloto encerra no desfecho que a tabela abaixo descrever |

Os limites são escolhas de projeto ancoradas no custo observado da §2: a cota científica não é menor que T-148 sem subagentes, de 22 rondas, e é maior que T-108 e T-109; a cota de preparação é maior que T-108, o caso mais barato, que custou 9 rondas sem devolução. Com cerca de 20 rondas por dia no sistema, a cota de rondas é o limite que se espera atingir primeiro; o prazo em dias existe para encerrar o piloto se os atores pararem de acordar. A fila ordinária independente não entra em nenhuma das cotas. O piloto só admite a frente depois que a preparação estiver integrada pelo rito normal.

Antes de começar, registrar no contrato do piloto: lab e tarefa escolhidos; pergunta; por que esse caso foi escolhido; evidência já disponível; trabalho já feito; dependências conhecidas; atores elegíveis para os papéis; e os parâmetros acima. Não escolher retroativamente o caso que terminou melhor. A seleção concreta cabe à direção e ao planejamento; este documento não reescopa T-149 nem qualquer outra tarefa. Hoje há um único candidato vinculado a lab, T-149, cujo objetivo depende do resultado de T-148, que a própria entrega declara inconclusivo. Se T-149 for a escolhida, a conferência de prontidão do passo 2 da §7 é o primeiro trabalho do piloto, e a primeira decisão de direção trata essa dependência antes de executar.

Não cancelar o estoque existente para satisfazer o limite local. Novas possibilidades continuam como propostas até haver decisão e capacidade; isso não impede pesquisa independente fora do piloto. Não abrir um segundo cadastro de perguntas: usar objeto e plano do lab, tarefas e evidências existentes.

O preparo deve produzir somente o mínimo que viabiliza a reserva. Se descobrir que precisa de reforma ampla, a cota de preparação se esgota e o piloto encerra como **não viabilizado**. Não se prorrogam orçamento ou prazo automaticamente. Prorrogação ou novo piloto exige decisão explícita, preservando o consumo anterior.

| Desfecho operacional | Condição |
|---|---|
| Viabilidade demonstrada no caso | Evidência examinável, revisão de mérito e conformidade concluídas sem dispensa do gate, mais decisão de continuidade/encerramento registrada pelo caminho competente |
| Parcial no limite | Evidência produzida, mas revisão, integração ou decisão ainda pendentes; explicitar exatamente o ponto aberto |
| Não viabilizado | O percurso não chegou à evidência examinável; registrar o impedimento, inclusive preparação ou disponibilidade |

“Parcial” e “não viabilizado” acima descrevem o piloto, sem criar novos estados da máquina de tarefas. A hipótese científica conserva o estado que sua evidência sustenta. Resultado negativo pode completar um piloto viável; resultado positivo sem julgamento não completa.

Na avaliação final, mostrar ofertas sem atendimento, rondas por cota, subagentes lançados em coluna própria, carimbos de tempo das transições, artefatos, devoluções, interrupções, estado do portão de rodada e decisão produzida. A regra de seleção não é o critério de sucesso; é uma condição de implementação. Um caso completo autoriza considerar continuação controlada, não concluir sustentabilidade ou causalidade. Ciclos subsequentes devem mostrar que o percurso continua funcionando sem intervenção extraordinária constante.

## 6. O que precisa mudar para adotar

As normas abaixo foram consultadas com `Get-Content`; os pontos de código com `rg -n 'PRIORIDADE|tarefaAlvo|ignorarZeladoria|options.tarefa' research/ferramentas/despertar.js` e `rg -n 'classe|lab' research/ferramentas/propor.js`; a ordem das faixas com `node -p "require('./research/ferramentas/despertar.js').PRIORIDADE.map(f=>f.estado).join(' > ')"`. A tabela distingue leitura do estado atual de alteração proposta.

**Onde a frente perde a vez.** `PRIORIDADE` é estrita e ordenada por estado: `devolvida > resultado_entregue > em_conformidade > em_revisao > executando > reivindicada > contexto_pronto > montando_contexto > contexto_pendente > criada`; a zeladoria é a faixa 0, acima de todas. Uma tarefa de investigação recém-admitida está em `criada`, a última faixa, e só é servida quando nenhuma tarefa de manutenção existe em estado anterior. É o que aconteceu com T-149 nas 90 rondas da §2, com a fila de zeladoria vazia. O delta precisa vencer as faixas de estado, não apenas a faixa 0.

| Superfície | Leitura atual relevante | Alteração/condição de adoção |
|---|---|---|
| `FLUXO.md`, `PAPEIS.md`, papel de zelador e `DESPERTAR.md` | Zeladoria precede as demais faixas e deve drenar até zero; hoje a fila está vazia, o que não é garantido durante o piloto | Decisão explícita do dono: durante o piloto, a etapa elegível da frente é servida antes da zeladoria e das faixas de estado; a zeladoria drena nas rodadas em que a frente não tem etapa elegível. Nenhuma orientação informal ao executor substitui essa decisão |
| `despertar.js` | Seleção estrita por faixas de estado; o caminho `tarefaAlvo` já filtra o inventário para uma tarefa e é restrito a subatores pela guarda `options.tarefa && !/^sub-agente-/.test(ator)`; no commit `e00ba210`, o último que tocou o arquivo, estão nas linhas 959 e 1455, e mudam a cada edição; `tentativas.jsonl` já registra ordem sem transição e recusa na seleção | Antes do laço de faixas, se houver frente admitida, tentar servir sua etapa elegível ao ator reaproveitando o caminho `tarefaAlvo`, com as mesmas guardas de separação e lease; se não houver etapa elegível, registrar recusa com motivo no `tentativas.jsonl` da frente e seguir para as faixas como hoje. Sem contador de vez. Reversível por remoção da frente admitida. Não usar `--tarefa` como bypass genérico |
| Contrato da frente e saída de direção | Diretor propõe via outbox; lab não é escrito diretamente por ele | Nomear pergunta, vínculo, consumo e encaminhamento dentro dos registros existentes; reservar atendimento para eventual replanejamento |
| `planejar.js` / `propor.js` | Classe e lab são campos operacionais, com caminhos de criação distintos | No piloto, admissão explícita pela pergunta e produto; não exigir reforma global dessas ferramentas antes do teste |
| Papel do integrador e protocolo de revisão | Defeito formal gera devolução | Manter no piloto mínimo; eventual revisão consolidada será uma mudança separada |
| `retrospectiva.js` / pulso | Classe e terminalidade são proxies de produto | Usar leitura explícita dos artefatos do piloto; evolução posterior deve separar produto, desfecho e cobertura sem reclassificação histórica compulsória |

Mudar norma é atribuição do dono, conforme a leitura de `research/governanca/protocolos/escalada-ao-dono.md` §1. A alteração de `despertar.js` é mudança de ferramenta e passa por tarefa de plataforma com revisão e conformidade, como qualquer outra; para que essa tarefa não espere na faixa `criada` como T-149 esperou, o dono a cria com `prioridade: 0`, precedente registrado em `DESPERTAR.md` para T-050. A solicitação desta rodada é criar a proposta após revisão; nenhuma das mudanças normativas acima foi executada. Depois de adotada a política, decisões rotineiras permanecem com os papéis competentes; não se cria aprovação humana por tarefa.

## 7. Sequência de execução e verificação

1. **Adotar o recorte:** registrar a política limitada do piloto, parâmetros e retorno ao comportamento anterior. Preservar a barra de evidência e a separação de atores.
2. **Escolher o caso e conferir prontidão:** direção/planejamento verificam pergunta, fontes, produto e atores. Conferir o gate atual antes de prometer integração; reprovação segue o rito competente.
3. **Implementar somente a seleção necessária, dentro da cota de preparação:** exercitar reserva por toda a cadeia, frente sem etapa elegível para o ator que acordou, lease concorrente, incidente compartilhado e esgotamento. Verificar retorno à seleção anterior ao encerrar o piloto. Não lançar um benchmark de otimização de proporção.
4. **Executar o percurso dentro do limite:** registrar evidência, revisão, reparos e decisão. Propostas não geram automaticamente uma nova frente de execução.
5. **Avaliar viabilidade e decidir expansão:** aproveitar o registro existente para identificar o que funcionou e o que impediu. Expandir somente com base em ciclos observados; alterar parâmetros de forma prospectiva.

Critérios mínimos para aceitar a implementação de seleção: tarefa `criada` da frente é servida antes de tarefa de manutenção em `em_conformidade` ou em qualquer outra faixa de estado; uma entrega em revisão mantém sua reserva; ator impedido não recebe papel proibido; tarefa já em lease não é duplicada; frente sem etapa elegível para o ator gera recusa registrada em `tentativas.jsonl` e a rodada vai para a fila ordinária; incidente não dispensa integridade; a cota científica inclui reentrega e a cota de preparação inclui reparos da própria implementação; encerrar o piloto restaura o comportamento anterior. São critérios propostos para futuros testes, não testes executados nesta rodada.

## 8. Destino dos achados adversariais

| Achado do parecer | Tratamento nesta proposta |
|---|---|
| B1 — conflito com norma vigente | Seções 3 e 6: revisão atual preservada; delta de precedência explícito; direção por outbox |
| B2 — capacidade sem unidade/prazo | Seções 4 e 5: definição de atendimento, ofertas frustradas, consumo total e limite finito |
| M1 — interrupção mal delimitada | Seção 4: impedimento direto, gate e integridade compartilhada separados |
| M2 — exploração artificialmente confirmatória | Seção 3: contratos por modalidade e abandono da tentativa distinto de refutação |
| M3 — piloto confundido com eficácia causal | Seção 5: prontidão anterior, saída parcial e viabilidade local |
| M4 — vínculo ao lab como selo | Seções 3–5: produto substantivo e decisão de continuidade verificados |
| M5 — reforma ampla como pré-requisito | Seções 1, 5–7: mudança mínima; preparo no orçamento; reformas adiadas |
| m1 — “final” sugerir norma ativa | Cabeçalho e abertura: proposta em rascunho |
| m2 — tempos atribuídos à captura errada | Errata datada na avaliação-base; a proposta não usa os tempos discrepantes |

Segundo parecer, sobre a versão de 2026-09-07 deste documento:

| Achado do segundo parecer | Tratamento nesta versão |
|---|---|
| B1 — cota de 12 menor que qualquer caso observado | Seções 2 e 5: custo observado na tabela; cota científica de 24 rondas separada da cota de preparação; rondas contadas por ator responsável |
| B2 — delta mirava a zeladoria, frente perde a vez nas faixas de estado | Seção 6: ordem das faixas explicitada; linha da zeladoria condicional; linha de `despertar.js` nomeia o mecanismo e o caminho `tarefaAlvo`; critério de aceite novo na §7 |
| M1 — alternância 1:1 exigia estado global inexistente | Seção 4: regra “frente primeiro se elegível”, sem contador; recusa registrada em `tentativas.jsonl` |
| M2 — preparação sem dono nem posição | Seções 5 e 6: cota própria de preparação; tarefa de plataforma criada pelo dono com `prioridade: 0`; piloto só admite a frente após integração |
| M3 — portão vermelho por OP-661 decidia o desfecho | Seção 4: leitura de `DESPERTAR.md` §6 adotada; preflight vermelho por causa alheia não muda o desfecho nem é pré-condição |
| M4 — contar subagentes punia a revisão exigida | Seção 4: subagentes fora da cota, em coluna própria do relatório |
| m1 — atribuição de reparo sem árbitro | Seção 4: atribuição segue a tarefa nomeada na evidência da interrupção |
| m2 — único candidato depende de resultado inconclusivo | Seção 5: T-149 e T-148 nomeados; prontidão é o primeiro trabalho do piloto |
| m3 — minutos nunca disponíveis | Seções 4 e 5: menção retirada; relatório usa carimbos de tempo das transições |

Essas tabelas registram a resposta do autor da proposta aos pareceres. Não transformam nenhuma das revisões em aprovação independente desta redação nem em parecer de integração. Divergências novas devem permanecer identificadas; ninguém julga o próprio trabalho.

## 9. Resultado esperado e limites

O resultado esperado é um percurso científico que recebe atendimento e termina numa decisão fundamentada, mesmo quando a hipótese cai ou a pergunta permanece aberta. A proposta aceita produzir menos tarefas para completar esse percurso.

Não há promessa de descoberta, prazo para teorema, economia quantificada ou proporção ótima. A suficiência da implementação, o efeito da reserva e a continuidade real ainda precisam ser observados. A decisão seguinte recomendada é adotar o piloto delimitado, não iniciar uma reforma geral.
