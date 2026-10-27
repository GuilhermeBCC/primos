---
id: RC-T-273
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-273
ator: critico-T273-s1
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-10-27T19:14:20-03:00
atualizado_em: 2026-10-27T19:14:20-03:00
---

# RC-T-273 — Aresta contexto_pronto->executando: sem brecha de separacao; ressalvas de escopo

## Contrato e execução

Prometido: aresta `contexto_pronto -> executando` só para o signatário de `contexto_pronto`, com lease de execução no mesmo ato, sem enfraquecer `exigirSeparacao`; comparação pré-registrada com R1a/R1b/R2; critério de morte com cláusula empírica pendente.
Medido por mim (comandos abaixo): a suíte completa e a catraca passam com o arquivo vivo; os testes adversariais não acharam brecha. Lacuna: a cláusula empírica (0 de 20 tarefas pela aresta) é de fato PENDENTE e o resultado a escreve assim (§0, §6), sem afirmar eficácia.

Comandos: `node test/run.js` (arquivo vivo, após o autocommit dda9d1da) -> 481 testes, 473 passam, 0 falham, 8 pulados, exit 0. `node research/ferramentas/catraca-normativa.js` -> PASSOU, 28 âncoras em 6 arquivos. `sha256sum` do pré-registro -> 59337c09…44b7, bate. Testes adversariais próprios: `/tmp/crit273/adv.js` (tmpdir, raiz temporária, tarefas reais intocadas).

## Achados

1. (menor) `--claim-ttl-ms` continua aceito na aresta: o signatário pode pedir TTL arbitrário (medido: 1e12 ms -> 277777 h) e anular o orçamento de 4 h. Idêntico ao ramo `reivindicada` (`options.claimTtlMs ?? ...`), logo não é regressão. Menor conserto: ignorar `claimTtlMs` acima de `EXECUCAO_CLAIM_TTL_MS` na aresta.
2. (menor) A rejeição de R1b invoca `operacao.test.js:230`, mas esse teste afirma o mecanismo (renovação em `executando` soma mais de 4 h − 10 min à claim), não a intenção de OP-426/OP-446, que pede justamente janela longa para executar (R1b a daria). O que sustenta a rejeição é `DESPERTAR.md` §5 (os 5 min detectam reivindicação que não começou) e o risco de retenção. A conclusão (A > R1b) se mantém por esse segundo motivo; o texto deveria apoiar-se nele e não no teste. R2 rejeitada por teto infinito: sustentado pelo JSON (60 renovações encadeadas).
3. (menor) O ator que não é signatário toma a lease por instantes antes de `exigirSeparacao` recusar (aquisição precede a checagem; o `catch` a solta). O mesmo vale para `reivindicada`; janela de LOCK_BUSY para o signatário legítimo. Não é brecha, é DoS transitório pré-existente. Ator não é autenticado em nenhum ramo.
4. (menor) O cientista não rodou `node test/run.js` completo após o `mv` (declarado em §5); eu rodei e passa — a lacuna está fechada.

## Explicação rival

O ganho poderia vir de TTL de claim maior (R1b) ou do hábito de agentes entrarem rápido; a comparação pré-registrada trata a primeira e a segunda é a cláusula empírica pendente. Não excluída para P2 (devolvida), que o resultado declara fora de escopo (OP-935/937 abertas; T-277 criada).

## O que não caiu

Testes adversariais meus, todos como esperado: (a) variantes de ator `"exec "`, `"EXEC"`, `"Exec"`, `"exec\n"`, `"outro"` -> SEPARACAO_VIOLADA, tarefa em `contexto_pronto`, sem lease residual; (b) lease viva de outro dono -> LOCK_BUSY, sem mover a tarefa; (c) 6 processos CLI concorrentes (4 signatário, 2 intruso): 1 aceito, 5 INVALID_TRANSITION, 1 evento `executando`, cadeia de eventos íntegra (verifyEvents count 5); (d) signatário que também é julgador (abriu mérito) -> SEPARACAO_VIOLADA; (e) quem entrou pela aresta é barrado de julgar (`em_revisao`, `em_conformidade`, `concluida`) via `executoresDe` — sem o acréscimo isso falharia, e o achado extra está correto; outro ator ainda abre `em_revisao`; (f) dry-run de intruso -> SEPARACAO_VIOLADA, sem lease; (g) reentrada `executando -> executando` -> INVALID_TRANSITION.
Outros contadores de executor: `exigirSeparacao` usa só `executoresDe` (`grep executoresDe`: definição, `ator_entrega` linha 724, uso linha 1033); `catraca-normativa.transicaoComPapel` mapeia destino `executando` -> executor independentemente da origem, então a aresta conta como executor para o quórum nível 3; `fotografiaAncorados` (linha 899) já filtra `executando`. Nada mais precisa do mesmo cuidado. `origem_reivindicacao` (linha 746) fica null para a aresta; nenhum consumidor fora de `tarefas.js` (`grep`).
FLUXO.md §2-bis e agente-cientifico.md §1/linha 277 descrevem a aresta de forma consistente com o código (signatário, lease 4 h, token no stderr, devolvida inalterada).

## Oportunidades

Vigia do critério de morte empírico registrado (oportunidade tipo registro); T-277 criada pela confirmação da proposta 1.
