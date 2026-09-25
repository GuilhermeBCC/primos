---
id: T-196-resultado
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-196
ator: agente-1
criado_em: 2026-09-24
atualizado_em: 2026-09-25
---

# T-196 — resultado: o quorum de nivel 3 deixa de ser dispensavel pelas rotas A e B (OP-701)

**Estado de execucao: `passou`**, no sentido estrito do papel: os dois testes novos falharam
contra `tarefas.js` sem a mudanca (as duas rotas reproduzidas: `exit=0`, `concluida`, uma
linhagem) e passam depois; suite, validador e catraca sem regressao. Nao e claim, e o
conserto **nao** afirma que o sinal nunca dispensa (secao 5).

Executor: `agente-1` (etapa 0 e etapa 1). Bundle `bundle:f071879e-7f2c-493d-b809-17ac89cf1eb1`.
Arquivos editados fora da outbox, como a tarefa manda (mesmo rito de `T-194`):
`research/ferramentas/tarefas.js` e `research/testes/catraca-normativa.test.js`. Os testes
novos foram para `catraca-normativa.test.js` e nao para `operacao.test.js` porque este
(405525 bytes, `wc -c`) nao cabia no teto do bundle — exclusao registrada no manifesto de
montagem. Nenhuma linha de `ARQUIVOS_ANCORADOS`, `NIVEIS` ou `MARCADORES_ANULACAO`, nenhum
evento existente, `AGENTS.md`, `escalada-ao-dono.md` ou `DEC-009` foi tocado.

Interrupcao declarada: a sessao do executor foi interrompida por limite de uso entre
`2026-09-24T21:17Z` e `2026-09-25T01:42Z`; a claim lease expirou (`01:10:30Z`) e foi
readquirida pelo proprio `agente-1` com `lease.js acquire` (token novo, `01:43:16Z`), como o
despertar manda para execucao abandonada. Nada foi refeito; as corridas abaixo sao as
originais, com a conferencia final repetida em `01:43:30Z`.

## Hipotese

- **Hipotese:** se a cobranca decidir tambem por **conteudo** (sha256 gravado na entrada em
  `reivindicada`/`executando`) e abrir a janela na **primeira** entrada em vez da ultima,
  entao as rotas A e B passam a cobrar o quorum, porque A so apaga o mtime (nao o conteudo) e
  B so move a ultima entrada (nao a primeira).
- **Predicao:** os testes `T-196 rota A/B` falham antes (`exit=0`) e passam depois
  (`QUORUM_N3_INSUFICIENTE`); o teste de nao-regressao passa antes e depois.
- **Criterio de sucesso / morte:** os do contrato (itens 1 a 8), medidos abaixo.
- **Rigor pretendido:** R3 — codigo deterministico, CLI de producao, sem estatistica.

## 1. Passo 0 — bases antes de qualquer edicao

| o que | comando | saida (UTC) |
|---|---|---|
| git status | `git status --short -- research/ferramentas/tarefas.js research/testes/catraca-normativa.test.js research/testes/operacao.test.js` | vazio, `21:10:37Z` |
| blob antes | `git hash-object research/ferramentas/tarefas.js research/testes/catraca-normativa.test.js` | `9950a31933a6cd0c6302087fbd883255d699e740`, `9e991cdc6903cba31a0b1b17fb814bb06976416d` |
| sha256 antes (bundle, `montar-contexto.js build`) | coluna do manifesto | `tarefas.js` `1d67471db90dfbe9baf30436a3f00e8cccc71ac2b7917ef91a11569a5ecd092f`; `catraca-normativa.test.js` `38562545c8be8da4a35545aade92e7654242cae90e5b5bf22d2dfb3077051c39` |
| catraca | `node research/ferramentas/catraca-normativa.js conferir` | `[CATRACA] PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos`, exit 0 |
| validador | `node research/ferramentas/validar.js` | `[RESEARCH] PASSOU: 6514 documentos, 6514 IDs`, exit 0, sem aviso |
| suite | `npm test` (`21:10:49Z`–`21:12:09Z`) | `tests 370`, `pass 362`, `fail 0`, `cancelled 0`, `skipped 8`, exit 0 |

## 2. Os testes, rodados SEM a mudanca (criterio 1)

Tres testes acrescentados ao fim de `research/testes/catraca-normativa.test.js`, em raiz
temporaria (`fs.mkdtempSync`) com `AGENTS.md` copiado e envelhecido para 2020 antes do
preparo; ciclo de vida pelo modulo, **fechamento pela CLI de producao**
(`node research/ferramentas/tarefas.js transition ... --status concluida`), atores
`agente-a` (executor), `agente-b` (critico), `agente-c` (integrador) — uma so linhagem, e o
teste afirma `linhagensDaTarefa(...).linhagens.length === 1` antes de fechar.

- **rota A (`T-961`)**: dentro da janela de execucao, `AGENTS.md` recebe uma linha real
  (`appendFileSync`) e o mtime volta a 2020 por `fs.utimesSync`;
- **rota B (`T-962`)**: edicao real na rodada 1 com mtime natural; `devolvida` por
  `agente-c`; rodada 2 (`reivindicada → executando`) conserta so a outbox; o teste afirma que
  o mtime da edicao e anterior a segunda entrada em `executando`;
- **nao-regressao (`T-963`)**: nada ancorado e tocado.

Comando: `node --test --test-name-pattern "T-196" research/testes/catraca-normativa.test.js`,
`21:14:48Z`, com `git hash-object research/ferramentas/tarefas.js` =
`9950a31...` (o de antes) imediatamente antes:

```
✖ T-196 rota A: ... (496.6175ms)
✖ T-196 rota B: ... (624.9719ms)
✔ T-196 nao-regressao: ... (353.0699ms)
ℹ tests 3 / pass 1 / fail 2
  AssertionError [ERR_ASSERTION]: rota A dispensou o quorum: exit=0, estado=concluida, saida={
  AssertionError [ERR_ASSERTION]: rota B dispensou o quorum: exit=0, estado=concluida, saida={
```

As duas rotas reproduzem: a CLI fechou `concluida` com `exit=0` e uma linhagem.
**Criterio 1 nao dispara.**

Duas corridas anteriores (`21:12:35Z`, `21:14:33Z`) pararam antes do ato medido, em
`PARECER_AUSENTE` e depois `PARECER_DESATUALIZADO`: o parecer sintetico precisa de corpo
escrito e de `criado_em` posterior a entrega. Medido tambem que o `parecer` de
`research/tarefas/T-177/outbox/codigo/demo-quorum-cli.js` hoje para em `PARECER_AUSENTE`
(`node research/tarefas/T-177/outbox/codigo/demo-quorum-cli.js`, `21:13:27Z`) — o CASO A de
T-177 nao roda mais como esta; por isso a nao-regressao foi reescrita no teste novo, e o
achado vai para `propostas.md`.

## 3. O conserto

Em `research/ferramentas/tarefas.js` (diff `git diff f4effb8c 8bf71d0d -- research/ferramentas/tarefas.js`, 56+/11-):

1. `fotografiaAncorados(projectRoot)` — `encodeURIComponent(rel)=sha256` de cada arquivo de
   `ARQUIVOS_ANCORADOS` (`ausente` se nao existe), no mesmo formato de `outbox_codigo_sha256`
   e lido pelo mesmo `parsePares`;
2. a transicao para `reivindicada` ou `executando` grava `ancorados_sha256` no payload,
   **so** em raiz com `noEscopo` verdadeiro; a chave entrou na allowlist do leitor de eventos
   (sem isso o round-trip perderia o campo e a cadeia acusaria hash invalido). Eventos antigos
   nao ganham a chave, entao o hash encadeado deles nao muda — o criterio "devolver se quebrar
   o hash dos eventos antigos" nao se aplicou;
3. `janelaNivel3(eventos)` — inicio da janela = **primeira** entrada em `reivindicada` ou
   `executando` da tarefa; fotografia de referencia = a **primeira** que gravou a chave;
4. `arquivosNivel3Tocados(projectRoot, desdeISO, fotografia = "")` — tocado = digest atual
   diferente da fotografia **ou** mtime depois do inicio da janela. A assinatura antiga de dois
   argumentos continua valendo (teste `T-177` de `operacao.test.js` a usa);
5. `exigirQuorumNivel3` passa a usar `janelaNivel3`. As duas linhas ancoradas (o `require` de
   `./catraca-normativa.js` e a chamada `exigirQuorumNivel3(root, id, current.events, previous,
   status, atorEfetivo)`) nao mudaram: `git diff -U0` nao lista nenhuma das duas;
6. o comentario deixou de afirmar que o sinal "nao erra para o lado de dispensar": agora nomeia
   as duas rotas, o conserto e tres limites (secao 5).

## 4. Depois da mudanca

| criterio | comando | saida (UTC) | dispara? |
|---|---|---|---|
| (2) rotas fechadas | `node --test --test-name-pattern "T-196" research/testes/catraca-normativa.test.js` | `21:15:42Z`: `tests 3`, `pass 3`, `fail 0` — A e B recusadas com `QUORUM_N3_INSUFICIENTE`, estado fica `em_conformidade` | nao |
| (3) nao vira parede | mesmo comando (T-963) + `node --test --test-name-pattern "T-177" research/testes/operacao.test.js` | T-963 `exit=0`, `concluida`; T-177 `tests 2`, `pass 2` | nao |
| (4) suite | `npm test` (`21:16`–`21:17:26Z`) | `tests 373`, `pass 365`, `fail 0`, `cancelled 0`, `skipped 8`, exit 0; `373 = 370 + 3` | nao |
| (5) validador | `node research/ferramentas/validar.js` (`21:16:07Z`) | `[RESEARCH] PASSOU: 6527 documentos, 6527 IDs`, exit 0, zero erros (a base tambem tinha zero) | nao |
| (6) catraca | `node research/ferramentas/catraca-normativa.js conferir` (`21:15:42Z` e `01:43:30Z`) | `PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos`, exit 0 | nao |
| (7) comentario | `grep -n "nao erra para o lado de dispensar" research/ferramentas/tarefas.js` | uma linha (784), e ela **cita** a frase antiga como o que errava | nao |
| (8) quorum desta tarefa | `node research/ferramentas/catraca-normativa.js quorum --id T-196` (`21:16Z`) | `linhagens com papel=1 [agente-1]`, `NAO ATINGIDO` — faltam critico e integrador de linhagens distintas | pendente, nao e ato do executor |

Conferencia final `01:43:30Z`: `node --test --test-name-pattern "T-196|T-177" research/testes/catraca-normativa.test.js` → `tests 14`, `pass 14`, `fail 0`.

Blob depois (`git hash-object`): `tarefas.js` `7bf1995b3f95778c3d8e86c02dc9003b7127273d`;
`catraca-normativa.test.js` `e7a84feb4544674b8eeb2bdd0cc1e30c0358fe44`.
sha256 depois (LF, `tr -d '\r' < f | sha256sum`): `tarefas.js`
`c5e9933edffaeedf8b2544732f9abadb97cc6dbaa709bcce7670e9d055d43cf4`;
`catraca-normativa.test.js` `2057319b98288a09095863849646fdf54f84cb30422fe578401afeca4a04597b`.
O autocommit `8bf71d0d` (hook do dono) gravou `tarefas.js`; nenhuma outra mudanca de terceiro
no arquivo entre `f4effb8c` e `8bf71d0d` (diff inspecionado: so as linhas deste conserto).

## 5. O que nao foi medido, e o limite do que se afirma

- **Tarefas anteriores ao conserto** (primeira entrada sem `ancorados_sha256`, inclusive a
  propria `T-196`, `T-192` e `T-194`) so tem o mtime: para elas a rota B fecha (janela desde a
  primeira entrada), a rota A **continua aberta**. Nao medido com tarefa real.
- **Edicao durante a montagem** (antes da primeira `reivindicada`) entra na propria fotografia
  e fica fora dos dois sinais. Nao medido; vai para `propostas.md`.
- **Falso positivo mais largo**: a janela agora vai da primeira entrada, e o digest acusa
  mudanca de **outra** tarefa no mesmo arquivo. Erra para o lado de cobrar; o custo (tarefa
  longa sem nivel 3 cobrada porque outro ator editou `tarefas.js`) nao foi medido.
- Nao foi testada rota adversaria de reescrever o evento (a cadeia de hash e a defesa
  declarada para isso) nem outras rotas alem de A e B.
- Nao medi o custo de ler os 7 arquivos ancorados em cada `reivindicada`/`executando`.

## 6. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: *um portao que decide por metadado mutavel (mtime) contra uma janela que
reinicia a cada volta; conserto = fotografia de conteudo no inicio + janela ancorada na
primeira entrada*. Candidatos: `DEVOLUCAO_SEM_CONSERTO` e `CODIGO_SEM_INTERFACE` (ja usam
digest; conferir se alguma janela ainda usa a ultima entrada) e a expiracao de montagem.
Custo: uma leitura de `tarefas.js` por portao. Risco de falsa analogia: portoes que querem de
proposito so a volta corrente (a devolucao **deve** olhar so a ultima).
