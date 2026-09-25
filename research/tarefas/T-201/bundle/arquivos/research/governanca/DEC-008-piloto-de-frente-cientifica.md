---
id: DEC-008
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-09-08
atualizado_em: 2026-09-08
---

# DEC-008 — piloto de frente científica: a etapa elegível da frente admitida é servida antes de todas as faixas

O dono decidiu, em 2026-09-08, ao ser apresentado com a proposta consolidada
`research/avaliacoes/fluxo-ciencia-2026-09-07/proposta-final.md` (entrada 2 do histórico dela,
digest `32c01a9c85fd`) e com os dois pareceres adversariais que a antecederam,
`revisao-adversarial-proposta.md` e `revisao-adversarial-proposta-final.md` na mesma pasta.
Enquanto esta decisão era escrita, a proposta recebeu a entrada 3 (digest `b1f39b7356e5`), que
corrige duas inferências e explicita que o portão vermelho impede integração; o item 6 abaixo
segue essa versão, e nada mais nela muda o que foi decidido:

> **escreva a decisão do piloto nas normas**

Esta é a fala do dono no transcript da sessão que escreveu esta decisão, às
`2026-09-08T13:24:28.503Z`. Até 2026-09-24 o bloco acima exibia *"Adotar o piloto delimitado da
proposta, e escrever a decisão nas normas."*, que era paráfrase do assistente — aparece pela
primeira vez num `tool_use:Write` dele, às `2026-09-08T13:28:16.761Z` —, e não fala do dono
(`OP-682`, `T-197`). Que a proposta adotada é a `proposta-final.md` citada acima é leitura do
fluxo sobre o que estava na mesa, não palavra do dono. Nenhum item decidido mudou com a troca.

**Esta é a fonte da decisão, e é a única.** A medição fez o de sempre: mostrou que o fluxo produz
investigação sem garantir sua continuidade, localizou onde a frente científica perde a vez e
mediu o custo dos casos científicos observados. Os parâmetros do piloto são escolha do dono,
ancorada nessa medição, não deduzida dela. Os arquivos que recebem a decisão são governança
protegida pelo item 1 da lista fechada de `research/governanca/protocolos/escalada-ao-dono.md` §1.

## 1. O que foi medido, e o que a medição não decide

Fonte: `node research/avaliacoes/fluxo-ciencia-2026-09-07/analisar.js` e
`node research/avaliacoes/fluxo-ciencia-2026-09-07/contar-rondas.js`, ambos sobre o snapshot
preservado `medidas.json` de 2026-09-07.

| fato | valor | comando |
|---|---|---|
| tarefas criadas / terminais desde 31/ago | 48 / 15 | `analisar.js`, `desde_31ago` |
| labs abertos sem tarefa viva | 7 de 9 | `analisar.js`, `labs_abertos` |
| posição da primeira candidata de pesquisa na triagem | 153ª | `analisar.js`, `planejamento` |
| rondas no sistema desde a criação de T-149, sem T-149 receber ordem ou recusa | 90 | `contar-rondas.js`, `desde_criacao_T149`; `Test-Path research/tarefas/T-149/tentativas.jsonl` é falso |
| itens `aberta` na fila de zeladoria em 2026-09-07 | nenhum | `Get-Content research/zeladoria/*.md \| Select-String '^estado:' \| Group-Object` |
| custo de T-108, T-109, T-148 em rondas de ator responsável | 9, 14, 22 | `contar-rondas.js`, `casos` |
| rondas por dia nos 7 dias anteriores ao snapshot | cerca de 20 | `contar-rondas.js`, `ultimos_7_dias` |

O que isso demonstra: a frente científica não é privada pela zeladoria, que estava vazia, nem
pela prioridade dentro da faixa, que T-149 já vencia; é privada pela ordem estrita das faixas de
estado de `despertar.js`, em que `criada` é a última. A ausência de `tentativas.jsonl` mostra
ausência de transição e desse registro, não inventário completo de despachos. E o custo de um
caso científico com devoluções, como T-109 e T-148, é maior que a cota única de 12 que a
versão anterior da proposta propunha; T-108, sem devolução, caberia nela. É por isso que as
cotas do item 4 são duas e maiores.

O que isso não decide: quantas rondas dar ao piloto, quantos dias, e se um caso completo prova
que o fluxo sustenta ciência. Essas são escolhas abaixo, marcadas como juízo.

## 2. O que fica decidido

1. **Regra de seleção: frente primeiro se elegível.** A frente é uma tarefa **e o lab dela**.
   Na rodada de qualquer ator, o despertar serve a próxima etapa elegível da frente **antes da
   linha 0 (zeladoria) e de todas as faixas de estado**, com as mesmas guardas de separação de
   atores e de lease que valem hoje. Etapa elegível da frente é: a tarefa admitida, em qualquer
   estado, inclusive `bloqueada`, servida ao papel que o estado pede, com o diretor decidindo
   reescopo ou decomposição quando a causa do bloqueio estiver viva; e, quando a tarefa estiver
   terminal, o lab admitido servido ao diretor para a decisão de continuidade, que encerra o
   ciclo do piloto. Se a frente não tiver etapa elegível para esse ator, a recusa é registrada
   com motivo no `tentativas.jsonl` da tarefa da frente e a rodada segue para a escada atual,
   sem alteração. Não há contador de vez nem alternância. O modo vinculado `--tarefa` de
   `despertar.js` não basta como implementação: ele cobre só as faixas de estado e sai sem
   procurar bloqueio nem lab, pelo comentário da OP-475 e pelo bloco que devolve ordem nula, hoje
   nas linhas 1047 e 1307–1314; a tarefa de plataforma precisa cobrir também bloqueio e direção
   da frente.

2. **Onde a frente é declarada.** Num único arquivo,
   `research/governanca/piloto-frente-admitida.md`, escrito só pelo dono, por ser governança
   protegida. Ausência do arquivo significa comportamento anterior. Ele declara: tarefa e lab
   admitidos; pergunta; por que este caso; evidência já disponível; trabalho já feito;
   dependências conhecidas; atores elegíveis por papel; data de admissão; e as cotas do item 4.
   Direção e planejamento conferem a prontidão antes; o dono admite. Não se cria aprovação
   humana por tarefa: admitida a frente, cada etapa segue com o papel competente. O lab
   continua na frente depois de a tarefa terminar, até a decisão de continuidade ser
   registrada. Uma tarefa por vez: tarefa nova que essa decisão criar só entra na frente por
   nova admissão do dono.

3. **Unidade contada: ronda do ator responsável.** Uma ronda é uma ordem servida pelo despertar
   ao ator que resultou em pelo menos um evento registrado na tarefa. Subagentes lançados dentro
   da rodada não contam separadamente e são registrados em coluna própria do relatório final.
   Ordem recebida sem transição e recusa na seleção são ofertas sem atendimento, já gravadas em
   `tentativas.jsonl`, e não contam como ciência. Até a tarefa de plataforma do item 8 gravar a
   contagem exata, `contar-rondas.js` é a aproximação de referência, com a heurística declarada
   nele.

4. **Duas cotas, separadas.** Preparação: **12 rondas** [juízo], contando a tarefa de plataforma
   que implementa o item 1, com sua execução, revisão, conformidade e reparos; começa na primeira
   ronda dessa tarefa; ao esgotar, o piloto encerra como **não viabilizado**. Ciência: **24 rondas
   ou 7 dias corridos** [juízo], o que ocorrer primeiro, contando montagem, execução, reentregas,
   revisão, conformidade, direção e interrupções cujo impedimento nomeia a tarefa da frente;
   começa na primeira ronda da frente depois de integrada a preparação e admitida a frente. As
   cotas são maiores que o custo observado no item 1: a de ciência não é menor que T-148 sem
   subagentes; a de preparação é maior que T-108, o caso mais barato. Não há prorrogação
   automática; prorrogar ou repetir exige nova decisão do dono, preservando o consumo anterior.

5. **Manutenção continua sendo atendida.** A fila ordinária recebe toda rodada em que a frente
   não tem etapa elegível. Manutenção só interrompe a frente por impedimento demonstrado, nos
   três casos da tabela da §4 da proposta: impedimento da etapa científica, impedimento do gate
   de integração, incidente de integridade compartilhada. Aperfeiçoamento sem impedimento fica na
   capacidade ordinária. A atribuição de uma interrupção à cota da frente segue a tarefa nomeada
   na evidência da interrupção, não uma escolha posterior.

6. **Portão de rodada vermelho por causa alheia não é falha científica, mas impede integrar.**
   `npm run research:preflight` falha hoje por `research/evidencias/brain/C-020/evidencia.md`,
   defeito registrado em OP-661, aberto e sem tarefa. Duas regras valem ao mesmo tempo e não se
   dispensam aqui: `research/governanca/DESPERTAR.md` §6 manda registrar e seguir, sem consertar
   o que não é seu na rodada; `AGENTS.md` §3 diz "Falhou, não integre nada". Consequências: a
   frente pode executar, ser revisada e preservar sua entrega como rascunho com o portão
   vermelho, e o relatório separa viabilidade científica observada de integração liberada ou
   pendente; mas nenhuma integração, inclusive a da tarefa de plataforma do item 8, acontece
   enquanto o portão estiver vermelho. Logo, enquanto OP-661 não for resolvida pela fila
   ordinária, a ativação fica impedida e isso é registrado como impedimento de ativação, sem
   fingir que o piloto começou. OP-661 fica na fila ordinária, com seu papel-alvo; esta decisão
   não altera o alcance do portão. Se a própria frente escrever algo que o preflight reprove,
   isso é impedimento do gate de integração pelo item 5 e consome a cota dela.

7. **Nada mais muda.** Rito de revisão, devolução por defeito formal, separação de executor,
   crítico e integrador, barra de evidência, gates de promoção e classes de tarefa ficam como
   estão. O piloto não é licença para consolidar correções nem para ignorar erro formal.

8. **Vigência e fim.** O item 1 vigora a partir da integração, pelo rito normal, da tarefa de
   plataforma que o implementa em `research/ferramentas/despertar.js`; até lá, a escada atual vale
   sem exceção. O piloto termina por cota esgotada, por prazo, ou por remoção do arquivo do item 2
   pelo dono, a qualquer momento e sem justificar (`DEC-004` §5). Ao terminar, o dono remove o
   arquivo e o comportamento anterior volta; a implementação permanece no código, inativa.

   **Atendimento dirigido da preparação.** Prioridade de tarefa só ordena dentro da faixa:
   `prioridadeEfetiva` é usada uma única vez em `despertar.js`, na ordenação das candidatas da
   faixa corrente, e nunca pula faixa; uma tarefa `criada` com `prioridade: 0` continua na última
   faixa, como T-149. Por isso a tarefa de plataforma não espera a escada: o dono a nomeia nesta
   decisão, por entrada de histórico, e ela recebe atendimento dirigido por subatores vinculados
   (`--tarefa`, `DESPERTAR.md` §5.6), gerados pelos atores que o dono designar, um subator por
   etapa, com nomes distintos para execução, revisão e conformidade, e com as guardas de
   separação e lease mantidas. É a autorização única desta decisão para usar o modo vinculado sem
   esgotamento por separação; vale só para as tarefas nomeadas na §5, T-174 e T-175, e para
   nenhuma outra. T-050 é precedente do
   mecanismo, não do gatilho: lá o modo vinculado fechou uma tarefa de prioridade 0 que a escada
   não alcançava, acionado por esgotamento; aqui o gatilho é esta decisão. A exceção fica anotada
   também em `DESPERTAR.md` §5.6, que é onde o ator lê a regra do `--tarefa`. A integração
   continua pelo rito normal e sob o item 6.

9. **Desfecho registrado.** O relatório final fica em
   `research/avaliacoes/fluxo-ciencia-2026-09-07/`, com: ofertas sem atendimento, rondas por
   cota, subagentes em coluna própria, carimbos de tempo das transições, artefatos, devoluções,
   interrupções, estado do portão de rodada em cada ronda da frente e a decisão de continuidade
   produzida. O desfecho é um dos três da §5 da proposta: viabilidade demonstrada no caso,
   parcial no limite, ou não viabilizado. Nenhum deles cria estado novo na máquina de tarefas, e
   nenhum conclui eficácia causal ou sustentabilidade.

## 3. O que foi escrito, e onde

- `research/governanca/FLUXO.md`: parágrafo depois da tabela de faixas, dizendo que a frente é
  decidida antes do laço, como a linha 0, e por isso a tabela não ganha linha.
- `research/governanca/DESPERTAR.md` §4: parágrafo depois do que explica a precedência da
  zeladoria, registrando a exceção única e sua vigência; e §5.6, nota de que o modo vinculado
  também serve a tarefa de preparação nomeada por esta decisão.
- `research/governanca/PAPEIS.md` §10: linha no "Faz" do zelador.
- `research/governanca/papeis/zelador.md` §3: nota de que a exceção é à posição da fila, não à
  regra de terminar em zero.

Cada arquivo recebe entrada no próprio histórico, com este DEC como origem.

## 4. O que esta decisão NÃO faz

- **não toca em código.** `despertar.js` muda por tarefa de plataforma, com execução, revisão e
  conformidade como qualquer outra, servida por atendimento dirigido conforme o item 8 da §2.
  Criar essa tarefa e nomeá-la aqui foi o ato seguinte, registrado na §5;
- **não admite frente nem escolhe caso.** O arquivo do item 2 ainda não existe. T-149 não é
  reescopada, e a proposta registra que ela é hoje o único candidato vinculado a lab e que sua
  pergunta depende de um resultado de T-148 declarado inconclusivo: conferir isso é o primeiro
  trabalho de direção, antes de admitir;
- **não muda** o rito de revisão, os gates, a separação de atores, as classes de tarefa, a
  retrospectiva nem o painel;
- **não é norma permanente.** Vale para um piloto. Segundo piloto, prorrogação ou adoção
  ampla exigem nova decisão, com o relatório do item 9 como base;
- **não conclui** que a reserva funciona, que a proporção é ótima ou que o fluxo passa a
  sustentar ciência.

## 5. Tarefas nomeadas por esta decisão

Criadas em 2026-09-08 por ordem do dono, pelas ferramentas do projeto (`createTask` e
`planejar.criar`), como o item 4 da §4 previa:

| tarefa | papel nesta decisão | origem | atendimento |
|---|---|---|---|
| `T-174` | preparação: implementa o item 1 da §2 em `despertar.js`, cota de 12 rondas | esta decisão | dirigido, item 8 da §2 |
| `T-175` | impedimento de ativação: leva o dossiê preparado C-020 ao estado que sua evidência sustenta, para o portão voltar a verde sem dispensa | OP-661, marcada `em_tarefa` | dirigido, item 8 da §2, por decisão do dono em 2026-09-09: criada em 2026-09-08, ficou em `criada` sem receber ordem nem recusa enquanto o sistema rodou cerca de 11 rondas em outras tarefas, e o portão vermelho impede toda integração, inclusive a de T-174 |

O item 6 vale como está: enquanto T-175 não for integrada e o portão continuar vermelho, T-174
pode executar e ser revisada, mas não integra, e a ativação fica registrada como impedida.
A entrada 5 do histórico dizia que T-175 ficaria na fila ordinária; o dono reverteu em
2026-09-09 pelo motivo da tabela, e a entrada 6 registra a reversão.

## 6. Como saber se falhou

Se a tarefa de plataforma estourar a cota de preparação, o piloto não era mínimo, e a proposta
previu esse desfecho. Se a frente, servida antes de todas as faixas, não chegar a evidência
examinável dentro da cota de ciência, o problema não é seleção: é disponibilidade de atores,
formulação da pergunta, fragilidade de evidência ou custo da revisão, que a avaliação-base listou
como explicações rivais, e cada uma é medível no relatório do item 9. Se a fila ordinária
degradar de forma mensurável durante o piloto, com bloqueadas ou pareceres bloqueantes crescendo
além do que a retrospectiva mostrava antes, isso fica registrado e o dono pode encerrar a
qualquer momento. Nenhum desses desfechos é esta decisão errando; todos são o que ela existe
para revelar.
