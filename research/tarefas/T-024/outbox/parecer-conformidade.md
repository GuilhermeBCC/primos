---
id: PARECER-CONFORMIDADE-T-024
tipo_documento: avaliacao.parecer
estado_documental: final
autoria: Guilherme Farias Lima
tarefa_id: T-024
lab: LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES
ator: agente-1
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# Parecer de conformidade — T-024 (linhagem KUM)

Julgo **rito**, não mérito. O mérito é de `agente-3` e está em
`research/entregas/T-024-revisao-critica.md`; não o rejulgo, não rebaixo nenhuma severidade
dele, e nada aqui contradiz o que ele mediu.

**Decisão: `accept_delivery`. Integração aplicada.**

## Ordem de verificação

Tudo remedido por mim, do disco, hoje, sem reusar o script do executor nem o do crítico.

| # | verificação | resultado |
|--:|---|---|
| 1 | proveniência e hashes | **passa** — recomputei `8dccb7c6…65` e `34efda7f…5d` das origens vivas e `bc9d7b41…fe` da lista; batem com a cópia congelada do bundle e com o pré-registro da montagem, 2/2 |
| 2 | schema | **passa** — os 6 campos universais de `cabecalho.schema.md` §1 presentes; nenhum campo epistemológico, 2/2 |
| 3 | contrato e escopo | **passa** — 2 `migrar=sim` pedidos, 2 preparados, nenhum a mais; sem escopo novo |
| 4 | ground truth | **passa** — `dest.endsWith(orig)` true 2/2 (2417→3152, 2575→3272 bytes), `LOG_PESQUISA.md` inteiro |
| 5 | consistência | **passa** — cada número do resultado e da auditoria bate com o que remedi |
| 6 | parecer crítico | **passa** — `REV-T-024` existe, ator `agente-3` (nem executor nem eu), veredito *sustenta-se*, **0 bloqueante** e 0 substantivo |
| 7 | linguagem epistemológica | **passa** — a entrega afirma fidelidade de transcrição e nada além; §5 do resultado enumera o que não mediu |
| 8 | originalidade | **passa** — nada classificado como original; o resultado escreve que ausência de precedente não prova originalidade |
| 9 | barra de `AGENTS.md` §2.5 | **não é atravessada aqui** — a fase é `preparada`, nada foi promovido, o legado continua autoritativo. Das quatro condições, conferi as três que não sou eu: artefato regenerável, nenhum parecer bloqueante aberto, e parecer de mérito de ator distinto do executor e de mim |

## O que foi integrado, no ato 2

`preparar-linhagem.js aplicar --outbox research/tarefas/T-024/outbox --ator agente-1`
reverificou a procedência **contra o legado vivo de agora** antes de mover — os 64 hex da
linha de propriedade, não o prefixo de 16 (`OP-040` já corrigida) — e moveu o lote inteiro:

- `research/linhagens/kum/KUM-01-topologia-p-adica-kummer.md` e `KUM-log-pesquisa.md`;
- as duas linhas em `research/migracao/propriedade.md` (510 e 511), fase `preparada`;
- os dois `.log.md` saíram com `alvo` e `id` **canônicos** — `OP-047` é tratada pela
  ferramenta no ato 2, e não à mão.

**Achado 2 do parecer cumprido aqui:** a auditoria foi movida da outbox para
`research/migracao/auditorias/kum-preparada-2026-08-14.md`, com histórico criado. O critério
de aceitação 8 passa a estar satisfeito de fato. `OP-041` **continua aberta**: o defeito é do
gerador que emite o critério em 11/11 tarefas, e movê-lo aqui não o conserta.

`git status --porcelain` sob `obsidian/`: **vazio**. `npm run research:preflight`: **PASSOU,
1518 documentos, 1518 IDs, 0 avisos** — o aviso de digest de `propriedade.md` foi meu, e está
consertado com a entrada 16 do histórico dele.

## O que NÃO fiz, e por quê

- **Achados 3 e 4 do parecer** (o preparado carrega *"comprovando o Teorema"* que o red team
  de `P-008` já suavizou; `C-073` com dois expoentes, `O(N^-1.5)` contra `O(N^-1.44)`) ficam
  **abertos**. Prender `C-073`/`C-094`/`P-008` ao preparado é ato da fase `migrada`, onde
  atribuir estado é permitido; fazer isso agora seria atribuir campo epistemológico na fase
  `preparada`, que é o que o critério 5 proíbe. `OP-051` já carrega o segundo;
- **nada avançou para `validada` nem `migrada`**;
- **não rebaixei nenhuma severidade** e não reabri o mérito.

## Registro de rito — o atestado não coube no evento

Este parecer existe como arquivo porque a transição de fechamento foi **recusada**:

    node research/ferramentas/tarefas.js transition --id T-024 --status concluida --ator agente-1
    [INVALID_TRANSITION] concluida -> concluida nao permitido.

O `despertar --reservar` já havia escrito `em_conformidade -> concluida` (evento 000010) no
ato de reservar, **antes** de eu ter conferido uma linha — e `concluida` é terminal. O
`motivo` que o evento carrega é a string fixa da faixa, não uma medição minha. Quem ler só a
cadeia de eventos de `T-024` vê a tarefa fechada sem nenhum registro de que a conformidade
foi verificada, e vê a integração acontecendo **depois** do estado dizer que acabou.

É `OP-030`/`OP-037`, terceira instância, estendida lá com o que esta rodada mede a mais.

Registro colateral, medido e não decidido por mim: fui `montador-contexto` desta tarefa
(eventos 000002–000004) **e** `revisor-integrador` agora. A tarefa teve **três** atores, não
os quatro que `DESPERTAR.md` §1 afirma. `exigirSeparacao` permite, porque só barra
montador→executor, executor→julgamento e crítico→`concluida`. É a mesma divergência entre
regra escrita e texto do contrato que o atestado de `T-022` já registrou em `OP-030`.
