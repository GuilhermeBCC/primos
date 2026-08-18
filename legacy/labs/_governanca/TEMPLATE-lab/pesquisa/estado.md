# Estado do loop — <NOME DO LAB>

Atualizado em: <AAAA-MM-DDTHH:MM:SS-03:00>
Prefixo de proposta: `<PREFIXO>` (registrado em `_governanca/LABS-INSCRITOS.md`)

## Estado operacional

- fase: ocioso
- briefing ativo: nenhum | B-NNN
- nota ativa: nenhuma | N-NNN
- proposta ativa: nenhuma | <PREFIXO>-P-NNN
- linhagem ativa: nenhuma | L-NNN
- tarefa ativa: nenhuma | T-NNN
- proxima acao: <ação única verificável>
- responsavel pela proxima acao: diretor | executor | revisor | curador | dono | arbitro-bibliografico

Fases válidas: `ocioso | briefing | exploracao | pre-parecer |
revisao-adversarial | fila | confirmacao | veredito | pos-veredito |
consolidacao | pausado`.

Governança: este lab é regido por `obsidian/labs/_governanca/constituicao.md`,
`protocolo.md` e `orcamento.md`. Não há cópia local dessas regras.

Fonte operacional mecânica: `ledger.jsonl` (append-only) e
`estado-operacional.json` (derivado). Esta página e a fila são vistas humanas e
devem concordar com `npm run research:operacao`. Ao inscrever o lab, substituir
os placeholders de `TEMPLATE-baseline-operacional.json` e importar pelo CLI.

## Bloqueio

- bloqueado: nao | sim
- tipo: nenhum | preflight | artigo-7 | decisao-do-dono | limite-computacional | contradicao | dependencia | literatura
- desde: —
- pedido/decisão: — | E-NNN
- condição objetiva de retomada: —
- artefato que registra o bloqueio: —

Se `bloqueado: sim`, nenhuma tarefa nova é delegada até a condição de retomada
ser satisfeita e enatada no ledger abaixo. Os outros labs continuam.

## Contadores de fechamento

- ciclos concluídos:
- ciclos não ociosos desde a última consolidação: (ao chegar a 5, o próximo é consolidação)
- ciclos consecutivos sem fechamento: (gatilho do Artigo 7.4 = 5)
- confirmações concluídas:

Não registrar teto semanal nem proporção exploração:confirmação: ambos foram revogados.

## Tarefa delegada

(Vazia quando `id` e `status` estão em branco. Só o diretor cria; executor
atualiza execução e entrega.)

- id:
- tipo:
- referencia:
- linhagem:
- tentativa:
- instrucoes:
- status:
- bloqueio:
- heartbeat:
- estado_da_entrega:
- tipo_de_falha:
- tentativa_consumida:
- resultado:
- manifest_de_artefatos:
- proximo_passo_em_falha:

Valores válidos:

- `tipo`: `exploracao | confirmacao | revisao-adversarial | pre-parecer | redacao-de-entrega`;
- `tentativa`: `1/2 | 2/2 | nao-consome`;
- `status`: `pendente | em execucao desde <ISO> | bloqueada | concluida | falhou (<motivo>)`;
- `bloqueio`: obrigatório e não vazio quando `status: bloqueada`;
- `estado_da_entrega`: `nenhuma | parcial | completa`;
- `tipo_de_falha`: `nenhum | formal | operacional | cientifica`;
- `tentativa_consumida`: `nao | sim`.

Antes de classificar timeout, conferir checkpoints, notas e a última linha do log.
Falha formal e entrega completa sem nota não consomem tentativa científica.

## Ledger de tentativas — vista humana

| linhagem | proposta/tarefa | tentativa | evento | classe da falha | consumiu? | evidência | data |
|---|---|---:|---|---|:---:|---|---|

Eventos consumidores e escopo da linhagem devem seguir a constituição/protocolo;
trocar o ID da proposta não zera a linhagem.

## Pendências e decisões do dono

| id | tipo | pedido | status | decisão | solicitado em | decidido em | enatado por/em |
|---|---|---|---|---|---|---|---|

Status: `pendente | decidida | enatada`. Uma resposta no chat só retoma o lab
depois de ser registrada e enatada nesta tabela pelo responsável indicado.

## Ledger de transições — vista humana

| data/hora | de | para | evento | ator | artefato |
|---|---|---|---|---|---|
