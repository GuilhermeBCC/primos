---
id: T-177-pre-registro
tipo_documento: investigacao.pre_registro
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-177
ator: agente-2
criado_em: 2026-09-09
atualizado_em: 2026-09-09
---

# T-177 — pre-registro (escrito em `montando_contexto`, antes de qualquer edicao de codigo)

## O que vou fazer

Os quatro consertos que `RC-T-176` nomeia, aditivos, com a catraca LIGADA:

1. **janela de secao + marcadores de anulacao + comentario HTML** em `catraca-normativa.js`;
2. **teste ponta-a-ponta** que roda `validar.js` (o binario copiado da arvore afrouxada) sobre raiz de `fs.mkdtempSync` e exige `exit != 0` e a linha da catraca na saida;
3. **`noEscopo` por "e copia do repositorio"** (`AGENTS.md` **ou** `.git`), preservando a raiz sintetica de teste FORA;
4. **`tarefas.js` cobra 3 linhagens distintas** na transicao para `concluida` quando a entrega toca `ARQUIVOS_N3`.

## Predicoes falsificaveis (escritas ANTES de medir o DEPOIS)

- P1. Os NOVE contornos passam nos dois portoes HOJE (ANTES) e REPROVAM em pelo menos um portao DEPOIS.
- P2. A varredura de marcadores sobre as janelas dos seis arquivos de `ARQUIVOS_N3` acha um numero PEQUENO de ocorrencias legitimas (predigo <= 6) e cada uma vira excecao nomeada com motivo e data, ou nao existe.
- P3. `npm test` continua 0 fail; o numero de testes SOBE (testes novos), nao desce.
- P4. `validar.js` continua com 1 erro (`C-020`, de outro ator) e no maximo 3 avisos.
- P5. Uma tarefa que NAO toca `ARQUIVOS_N3` continua transicionando para `concluida` sem a cobranca — demonstrado por comando sobre raiz de teste.

## O que pode me falsificar, e o que eu faco

- Se a varredura achar norma legitima que a regra reprova e que **nao** cabe como excecao nomeada (por exemplo, marcador dentro da janela de `AGENTS.md` 2.5 na arvore de hoje), eu **nao** afrouxo a regra: eu **bloqueio** e nomeio o conserto que ficou de fora.
- Se o conserto 4 quebrar qualquer teste do motor do fluxo que nao seja de nivel 3, eu **bloqueio** com a saida, em vez de estreitar a cobranca ate ela nao cobrar nada.
- Se os dois nao couberem na rodada, o contrato manda **bloquear com a medicao**. Entrega parcial silenciosa e a falha de `T-176`.

## O que eu ja sei que NAO vou medir

- Nao vou medir se a regra distingue **reescrita que endurece** de **reescrita que afrouxa**: ela nao distingue, e nenhum casamento de texto distingue. O que a entrega faz e tornar o gesto **visivel e simultaneo** (a ancora mora em arquivo de nivel 3) e declarar o limite.
- Nao vou reconferir a base de `npm test` de `T-176` (326/324) contra o commit dela: mecho a base de HOJE, com hora em UTC.
