---
id: research.avaliacoes.fluxo-ciencia-2026-09-07.revisao-adversarial-proposta-final
tipo_documento: avaliacao.revisao_adversarial
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-09-07
atualizado_em: 2026-09-08
---

# Revisão adversarial da proposta final de fluxo científico

## Contrato e execução

Objeto: `research/avaliacoes/fluxo-ciencia-2026-09-07/proposta-final.md`, bytes identificados por `Get-FileHash -Algorithm SHA256` com digest `5cc73797092a5ada005f32df0b979fbafb7d47c19440eca5b684cb05cd7bcaa8`. É o mesmo digest que a conferência delimitada da revisão anterior examinou; este parecer é uma segunda leitura, independente daquela.

Ator crítico: revisor adversarial em sessão separada da que redigiu a proposta. Autoria intelectual: Guilherme Farias Lima. Este documento julga mérito do desenho e a aderência dele ao código e às normas que cita. Não certifica conformidade, não altera norma, não reescopa tarefa e não autoriza ativar o piloto.

Método: (1) reproduzir cada número da proposta pelo comando que ela cita; (2) conferir cada leitura normativa no arquivo e linha; (3) confrontar os parâmetros do piloto com o custo observado dos três casos científicos que a avaliação-base identificou; (4) localizar, no seletor, onde a frente científica realmente perde a vez. Fatos abaixo são saídas de comando ou leituras identificadas. Cenários são refutadores conceituais.

Comandos executados:

- `node research/avaliacoes/fluxo-ciencia-2026-09-07/analisar.js` — totais da §2 da proposta.
- `node research/avaliacoes/fluxo-ciencia-2026-09-07/contar-rondas.js` — script criado nesta revisão; lê só o snapshot `medidas.json`. Estima rondas de ator por agrupamento de eventos consecutivos do mesmo `payload.ator` a menos de 45 minutos. É aproximação declarada de "atendimento", não medida exata.
- `node -p "require('./research/ferramentas/despertar.js').PRIORIDADE.map(f=>f.estado).join(' > ')"` — ordem das faixas.
- `Select-String -Path research/ferramentas/despertar.js -Pattern 'PRIORIDADE|tarefaAlvo|ignorarZeladoria|options.tarefa'` — os mesmos pontos de código que a proposta cita.
- `Select-String -Path research/governanca/FLUXO.md,research/governanca/PAPEIS.md,research/governanca/DESPERTAR.md -Pattern 'zeladoria|ate o zero|--tarefa'`.
- `Get-Content research/governanca/papeis/diretor.md`, `.../revisor-integrador.md`, `.../zelador.md`, `research/governanca/protocolos/escalada-ao-dono.md`.
- `Get-Content research/zeladoria/*.md | Select-String '^estado:' | Group-Object` — estado da fila de zeladoria na árvore viva em 2026-09-07.
- `Test-Path research/tarefas/T-149/tentativas.jsonl` — se T-149 alguma vez recebeu ordem ou recusa.
- `npm run research:preflight` — estado do portão.

## Veredito

O desenho continua sobrevivendo como hipótese a testar, e a resposta aos achados B1/B2/M1–M5 da revisão anterior é fiel. **A ativação com os parâmetros da §5 não sobrevive:** o orçamento é menor que o custo de qualquer um dos três casos científicos observados, e o delta de seleção da §6 mira a faixa errada. Com esses dois pontos como estão, o piloto termina "parcial" ou "não viabilizado" por construção, e o resultado mede o parâmetro, não o fluxo. Os consertos são de parâmetro e de diagnóstico; não exigem nova camada de governança.

## Achados bloqueantes

### B1 — O orçamento de 12 atendimentos é menor que qualquer caso científico observado

**Evidência:** `contar-rondas.js` sobre o snapshot, com a heurística declarada acima.

| Caso | Rondas de ator | Sem subagentes | Subagentes distintos | Dias corridos | Devoluções |
|---|---:|---:|---:|---:|---:|
| T-108 (falhou, 0 devoluções) | 9 | 9 | 0 | 12,7 | 0 |
| T-109 (concluída) | 14 | 14 | 0 | 13,3 | 2 |
| T-148 (concluída) | 31 | 22 | 9 | 2,8 | 7 |

A proposta conta na mesma cota de **12**: preparação, execução, revisão, conformidade, direção, reentregas e **cada subagente separadamente** (§4 e §5). Sob essa regra, o caso mais barato observado, T-108, com nenhuma devolução, custaria 9 só na ciência. O único caso integrado da janela, T-148, custaria 31. A preparação ainda não entrou nessa conta; ver B2 e M2.

**Cenário refutador:** a frente escolhida segue exatamente o rito que a proposta preserva e sofre uma devolução formal, o que a §3 diz ser obrigatório. Executor, crítico e integrador voltam uma vez cada. A cota acaba antes da decisão de continuidade, o piloto fecha "parcial", e a avaliação final não sabe dizer se o fluxo falhou ou se a cota era pequena.

**Sobre o segundo limite:** nos 7 dias anteriores ao snapshot houve cerca de **143 rondas**, ou **20 por dia**, com **33 subagentes distintos** ativos. Com alternância 1:1, a frente receberia por volta de 10 ofertas por dia. O limite de 7 dias não é o que aperta; a cota de 12 é. A proposta apresenta os dois como equivalentes.

**Menor conserto:** (a) contar a ronda do ator responsável, não cada subagente, alinhado a `zelador.md`, que diz que quem responde pela rodada é o ator, não o subagente; (b) tirar a preparação da cota científica, com cota própria; (c) fixar a cota científica por julgamento ancorado no observado, por exemplo não menor que T-148 sem subagentes, ou declarar que o piloto só admite entrega sem devolução, o que contradiz a §3. Continua sendo parâmetro de projeto; o que muda é que ele passa a ser comparado com o custo medido antes de ser fixado.

### B2 — O delta de seleção mira a zeladoria, mas a frente perde a vez nas faixas de estado

**Evidência de código:** `PRIORIDADE` em `despertar.js` é estrita, na ordem `devolvida > resultado_entregue > em_conformidade > em_revisao > executando > reivindicada > contexto_pronto > montando_contexto > contexto_pendente > criada`. `FLUXO.md` linha 29 diz que essa é a ordem exata e a fila é de prioridade estrita. A zeladoria é a faixa 0, acima de todas, conforme `FLUXO.md` linha 43.

**Evidência de estado:** na árvore viva em 2026-09-07 a fila de zeladoria tem **0 itens abertos** entre 60 arquivos (19 `promovida`, 41 `resolvida`). T-149, a única tarefa de investigação viva vinculada a lab, está em `criada`, a **última faixa**, com `prioridade: 3` e três dias de envelhecimento, o que a põe na frente das outras 27 `criada`. Mesmo assim, `Test-Path research/tarefas/T-149/tentativas.jsonl` retorna falso: em cerca de **90 rondas** desde sua criação, nenhum ator recebeu ordem sobre ela nem foi recusado nela. Quem consumiu essas rondas foram as faixas anteriores: no snapshot há 1 `em_conformidade`, 3 `em_revisao`, 1 `montando_contexto`, 6 `contexto_pendente` e 15 `bloqueada`.

**Cenário refutador:** o dono adota a decisão da §6 linha 1, limitando a precedência da zeladoria durante o piloto. Nada muda: a zeladoria já está vazia, e T-149 continua atrás de toda tarefa de manutenção que esteja em qualquer estado de 1 a 9. A reserva "é implementada" e a frente não começa.

**O que a proposta acerta:** a §6 linha 2 fala em "alteração mínima de seleção para a frente admitida", e o caminho `tarefaAlvo` das linhas 900–915 de `despertar.js` já filtra o inventário para uma tarefa, restrito a subatores pela linha 1396. Existe um ponto de apoio para a mudança. O que falta é dizer que a mudança precisa vencer as faixas 1–9 na vez da frente, não só a faixa 0.

**Menor conserto:** reescrever a linha 1 da tabela da §6 como condicional, com a zeladoria só importando quando não estiver vazia, e a linha 2 nomeando o mecanismo: na vez da frente, servir a próxima etapa elegível da tarefa admitida qualquer que seja seu estado, antes das faixas de estado. Incluir nos critérios de aceite da §7 o caso "tarefa `criada` da frente é servida antes de `em_conformidade` de manutenção".

## Achados maiores

### M1 — A alternância 1:1 exige estado global que não existe, e a proposta a chama de mínima

**Evidência:** `despertar.js` é chamado por ator, um de cada vez, e não mantém memória de "de quem é a vez"; `Select-String -Pattern 'alternan|rodizio|turno|revezamento'` no arquivo só encontra um comentário sem relação. A telemetria persistida é por tarefa, em `tentativas.jsonl`, e cobre dois casos: ordem recebida sem transição e recusa na seleção por separação de ator (linhas 372–412). Não há registro de "a vez era da frente e ninguém era elegível", que a §4 exige como "oferta sem atendimento".

**Cenário refutador:** três atores acordam com minutos de diferença. Cada um lê a mesma vez. Ou todos servem a frente, quebrando a alternância, ou é preciso um contador sob lock, com o mesmo problema de lease concorrente que a §7 lista para testar. A "alteração mínima e reversível" vira um pequeno escalonador.

**Menor conserto:** trocar 1:1 por uma regra sem estado: "na rodada de qualquer ator, servir a frente se houver etapa elegível para ele; senão, fila ordinária". Isso é o que o caminho `tarefaAlvo` já faz por tarefa, dá à frente o máximo de atendimento sem contador global, e a cota de B1 continua limitando o consumo. Se a alternância for mantida, declarar o contador, onde vive e como se registra a vez pulada.

### M2 — A preparação é uma tarefa da fila ordinária sem dono nem posição

**Evidência:** mudar `despertar.js` é mudança de ferramenta, e ferramenta passa por tarefa e parecer (padrão do projeto, sem exceção declarada na proposta). A §5 diz que a contagem começa "no primeiro atendimento de preparação" e que preparo, reparos e revisão entram na cota. A §7 passo 3 pede implementar a seleção e exercitar sete cenários.

**Cenário refutador:** a tarefa de plataforma que implementa a reserva é criada, entra em `criada` na faixa 10 e espera como T-149 esperou. Quando é servida, seu ciclo de execução, revisão e conformidade custa da ordem do caso T-108, nove rondas, tudo dentro da cota de 12. Sobram três para a ciência.

**Menor conserto:** o dono cria a tarefa de plataforma com `prioridade: 0`, como já feito em precedente citado em `DESPERTAR.md` linha 255, e a proposta declara que ela tem cota própria e não conta na cota científica. Dizer explicitamente que o piloto só inicia com a seleção já integrada.

### M3 — O portão global vermelho decide o desfecho, e a proposta não o nomeia

**Evidência:** `npm run research:preflight` falha hoje por `research/evidencias/brain/C-020/evidencia.md`, defeito registrado em OP-661, `estado: aberta`, `papel_alvo: revisor-integrador`, sem tarefa. `DESPERTAR.md` §6 faz do preflight o fecho de toda rodada e manda não consertar o que não é seu. A proposta diz na §4 que "problema global não pode ser contornado para declarar integração bem-sucedida" e na §5 que viabilidade demonstrada exige conformidade "sem dispensa do gate".

**Cenário refutador:** a frente entrega, é revisada e integrada, mas cada rodada fecha com o preflight vermelho por C-020. Pela leitura literal da §4, a integração não pode ser declarada bem-sucedida. O piloto fecha "parcial" por um defeito que não é dele, que ninguém é obrigado a consertar na rodada, e que disputa a triagem com as 152 candidatas de defeito que `analisar.js` conta.

**Menor conserto:** escolher uma das duas leituras e escrever: ou o preflight vermelho por causa alheia não afeta o desfecho do piloto, coerente com `DESPERTAR.md` §6, ou OP-661 é pré-condição de ativação, com dono e prazo. O parecer recomenda a primeira, com a ressalva registrada no relatório final.

### M4 — Contar subagentes penaliza a revisão que o projeto exige

**Evidência:** T-148 usou 9 subagentes distintos; nos últimos 7 dias houve 33. O padrão do arquiteto é criar subagente revisor ao concluir, e `zelador.md` registra a rodada no ator responsável.

**Cenário refutador:** o executor da frente, sabendo que cada subagente custa uma unidade da cota, dispensa o revisor interno. A entrega chega ao crítico com defeito que o subagente teria pego, é devolvida, e custa três rondas em vez de uma.

**Menor conserto:** o de B1(a). Se a intenção era medir custo real de delegação, registrar subagentes em coluna separada, fora da cota.

## Achados menores

### m1 — Atribuição de reparo ao piloto sem árbitro

A §4 diz que "o reparo atribuível ao piloto consome seu orçamento", sem dizer quem atribui. Isso abre espaço para preservar a cota registrando reparos como ordinários. **Menor conserto:** toda interrupção servida na vez da frente conta na cota da frente, por padrão.

### m2 — Só há um candidato, e sua pergunta depende de um resultado inconclusivo

Dos 9 labs abertos, 7 não têm tarefa viva; os outros dois têm T-129, que conta dossiês, e T-149. A regra de "não escolher retroativamente" não tem o que escolher. O objetivo de T-149, expoente `1/(2k)` nas frequências `gamma_n/k`, apoia-se em T-148, cuja entrega se declara `inconclusivo`. **Menor conserto:** dizer que o passo 2 da §7, conferir prontidão, é o primeiro trabalho real do piloto, e que a primeira decisão de direção precisa tratar o estado inconclusivo de T-148 antes de executar T-149.

### m3 — "Minutos registrados quando disponíveis" nunca estão disponíveis

Os eventos têm carimbo de tempo de transição; nenhum registro guarda duração de trabalho. **Menor conserto:** retirar a menção ou nomear a fonte.

## O que não caiu

- Os três números da §2 reproduzem exatamente por `analisar.js`: 48 criadas e 15 terminais desde 31/ago; 7 dos 9 labs abertos sem tarefa viva; primeira candidata de pesquisa na 153ª posição.
- As leituras normativas conferem: zeladoria acima de todas em `FLUXO.md` linha 43 e drenagem até zero em `PAPEIS.md` linha 293; `--tarefa` exclusivo de subator em `DESPERTAR.md` linha 285 e `despertar.js` linha 1396; saídas do diretor por `outbox/propostas.md` com confirmação de outro ator em `diretor.md` §6; mudar norma é do dono em `escalada-ao-dono.md` §1; devolução por defeito formal em `revisor-integrador.md` §3.
- `tipo_documento: investigacao.proposta` existe na taxonomia; o digest do arquivo confere com o histórico; o preflight não aponta erro nem aviso nos artefatos desta pasta.
- A tabela da §8 responde a cada achado da revisão anterior no lugar que declara.
- Separação de atores, gate sem dispensa, valor de resultado negativo e piloto numa frente existente continuam de pé.

## Recomendação

Manter a proposta como desenho. Antes de qualquer ativação, alterar quatro coisas na redação: cota contada por ator responsável e separada da preparação (B1, M4); delta de seleção descrito pelas faixas de estado, com a zeladoria como condicional (B2); regra "frente primeiro se elegível" no lugar da alternância com contador (M1); posição explícita sobre OP-661 (M3). Nenhuma dessas mudanças exige reforma ampla; todas cabem numa revisão do próprio documento e num delta de seleção que reaproveita o caminho `tarefaAlvo`.

## Limites

Rondas são estimativa por heurística de agrupamento temporal, declarada no script; não são contagem de ordens emitidas nem de subagentes lançados sem evento. O estado da zeladoria e o `Test-Path` de T-149 leem a árvore viva em 2026-09-07, não o snapshot. Não foi executado experimento matemático, nem revisão de mérito de T-108, T-109, T-148 ou T-149, nem implementação de nada em `despertar.js`. Este parecer não substitui a revisão anterior; complementa-a com uma leitura que ela declarou não ter feito, a do custo observado e do ponto exato de privação no seletor.

## Errata de 2026-09-08 — B1 afirmou mais do que os números sustentam

O título de B1 diz que a cota de 12 era "menor que qualquer caso científico observado". A própria tabela de B1 contradiz o título: T-108 custou 9 rondas, e 9 cabe em 12. O que os números sustentam é mais estreito: os dois casos com devolução, T-109 com 14 e T-148 com 22 sem subagentes, excedem 12; e a versão examinada somava preparação e subagentes na mesma cota, o que T-108 não mediu. A entrada 3 da proposta registrou essa correção antes deste texto; a conclusão de B1, separar as cotas e contá-las por ator responsável, não muda. O comando é o mesmo: `node research/avaliacoes/fluxo-ciencia-2026-09-07/contar-rondas.js`. O texto original de B1 fica como registro datado, corrigido por esta nota.
