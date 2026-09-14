---
id: T-147-resultado
tipo_documento: operacao.resultado_tarefa
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-1
tarefa_id: T-147
papel: diretor
criado_em: 2026-09-14
atualizado_em: 2026-09-14
---

# T-147 — decisão de rota para o freio ausente no degrau 13

Decisão tomada no papel `diretor`. **Não implementa código, não promove claim, não classifica,
não escreve em `legacy/` nem em `obsidian/`.** A saída desta tarefa é fila: a leitura abaixo
e a proposta em `outbox/propostas.md`, que só passa a existir na fila real quando outro ator
a confirmar (`propor.js confirmar`).

## 1. O que li e o que confirmei por conta própria

Bundle: OP-581 (origem), `despertar.js` (objeto), e o fecho estático dele
(`planejar.js`, `labs.js`, `zeladoria.js`, `evidencia.js`, `retrospectiva.js`,
`oportunidades.js`, mais o que o `plan` automático já tinha trazido: `tarefas.js`,
`propor.js`, `revisao-critica.js`, `metadata.js`, `lease.js`, `papeis.js`, `historico.js`,
`montar-contexto.js`, `catraca-normativa.js`, `propriedade.js`, `lib/legado.js`).

Lendo `research/ferramentas/despertar.js` linha por linha, confirmo os quatro achados de
OP-581 como reais e localizo cada um com precisão maior do que a oportunidade cita:

- **Achado 1 (freio ausente no degrau 13).** O rodapé que serve `bloqueadas` de causa VIVA
  está em `despertar.js:1315-1317`: `bloqueadas[0]` sai direto para `servirBloqueada`, sem
  nenhuma chamada a `atoresQueBateram`. Compare com o irmão de causa CAÍDA, dentro do laço
  principal (`despertar.js:1046-1053`), que já filtra por
  `atoresQueBateram(dir, "bloqueada").size < ATORES_ANTES_DE_ESCALAR` antes de servir. O
  padrão do conserto já existe no próprio arquivo — é o mesmo `.find()` com a mesma condição,
  aplicado ao ramo que ainda não tem.

- **Achado 2 (contador compartilhado, e é o ponto caro).** `servirParecerQueTrava`
  (`despertar.js:863-882`) devolve `estado_atual: "bloqueada"` (linha 872). Essa string é
  gravada por `registrarTentativa(dir, ator, ordem.estado_atual)` no único ponto de gravação
  do arquivo (`despertar.js:1610`), e lida de volta por `pareceresQueTravam`
  (`despertar.js:851`, `atoresQueBateram(dirTarefa, "bloqueada")`) e por `freioDoParecer`
  (`despertar.js:742`, mesma chave). **É a mesma chave que o achado 1 pede para o degrau 13.**
  Se o conserto do achado 1 for feito lendo `atoresQueBateram(dir, "bloqueada")` sem separar
  a chave do parecer primeiro, ele herda o defeito que OP-581 descreve: duas ordens de
  natureza diferente (uma pede a um `revisor-critico` para fechar parecer, outra pede a um
  `diretor` para decidir bloqueio) descontam do mesmo orçamento de
  `ATORES_ANTES_DE_ESCALAR`, e cada uma pode fazer a outra parecer esgotada sem nunca ter
  sido servida. **Por isso o ponto 2 tem de entrar JUNTO com o ponto 1, na mesma tarefa, e
  antes dele na ordem de implementação** — aplicar o freio novo sobre a chave ainda
  compartilhada reproduziria o defeito em vez de fechá-lo.

- **Achado 3 (`porque` promete cadeia falsa).** Confirmado em `despertar.js:877`: o texto
  fixo "fechado o parecer, a causa cai e a faixa seguinte a serve ao diretor" não é
  condicional a `causa.caiu` — e por `porqueDaBloqueada` (`despertar.js:702-719`) eu vejo que
  `causa.caiu` depende de mais do que o parecer fechar (também exige a oportunidade
  `encerrada`/`recusada` e nenhuma causa anterior viva). OP-581 mede 9 dos 13 casos em que a
  promessa não se cumpre.

- **Achado 4 (filtros não herdados).** Confirmado por leitura: `bloqueadasElegiveis`
  (`despertar.js:764-779`) aplica dois filtros — ator do bloqueio (linha 768) e OP-378
  congelada (linha 772) — antes de montar a lista. `pareceresQueTravam`
  (`despertar.js:829-861`) filtra `candidatas` só por `status === "bloqueada"` (linha 830) e
  não repete nenhum dos dois filtros.

**Não verifiquei em código**: o "ponto 5" do custo estimado de OP-581 ("remoção de
`ator_montagem_em_curso`") e o "critério (a) de OP-566" que o `criterio_de_morte` de T-147
cita. Nenhum dos dois documentos-fonte (`Z-047`, `OP-566`) está no meu bundle, e
`DESPERTAR.md` §3 pede para não sair do bundle. Registro a lacuna em vez de adivinhar: quem
executar a tarefa derivada abaixo precisa ler os dois diretamente.

## 2. A decisão

**Não decomponho T-147.** Os quatro achados moram no mesmo arquivo, na mesma vizinhança de
função, e o achado 2 é uma pré-condição do achado 1 (não uma tarefa separada) — separá-los em
tarefas distintas criaria uma janela em que o freio do degrau 13 está implementado mas ainda
lendo a chave compartilhada, o que é pior do que não ter freio nenhum (um freio errado pode
silenciar um parecer legítimo). O `criterio_de_morte` já escrito em `tarefa.md` — simulação de
82 rodadas alcançando o degrau 15, testes que falham contra o código de hoje para os cinco
pontos citados, `npm test`/`validar.js` verdes, tabela de `FLUXO.md` conferida contra
`PRIORIDADE` por script — já cobre exatamente o que verifiquei. Mantenho-o como está.

A tarefa derivada em `outbox/propostas.md` carrega os quatro achados mais os dois pontos que
não verifiquei (com a lacuna declarada), para que o executor não precise reabrir a
investigação que já fiz aqui.

## 3. Transferência

A estrutura abstrata deste resultado se aplica a outra frente? **Sim.** Qualquer freio novo
que leia `atoresQueBateram`/`registrarTentativa` por `tarefa.status` corre o mesmo risco de
colidir com outro consumidor da mesma chave, porque a chave é o estado real da tarefa, não um
identificador do TIPO de ordem servida. Frente candidata: qualquer novo degrau de escalada que
`despertar.js` ganhar no futuro sobre um estado já compartilhado por outra ordem (ex.: um
freio novo sobre `resultado_entregue` colidiria com o freio que já existe ali, se houver mais
de uma origem de ordem servindo esse estado). Custo real de testar: uma leitura do arquivo
inteiro à procura de outras chamadas de `atoresQueBateram`/`registrarTentativa` com o mesmo
`estado` — não fiz essa varredura completa aqui, então isto é hipótese, não prova. Risco de
falsa analogia: baixo, porque o mecanismo é literal (mesma string, mesma função), não
metafórico.
