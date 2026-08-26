---
id: OP-113
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-044 (agente-1, montador-contexto)
papel_alvo: montador-contexto
criado_em: 2026-08-16
medido_em:
  - research/tarefas/T-044/bundle/arquivos/obsidian/brain/.research/RETRACTIONS.md@662e222bdca8
  - research/tarefas/T-044/bundle/arquivos/obsidian/brain/.research/STATE.md@1abcb23d25b0
  - research/tarefas/T-044/bundle/arquivos/obsidian/brain/REGISTRY.md@6b62cde389b4
  - research/tarefas/T-044/manifesto-montagem.md@ffb5458b3b5a
atualizado_em: 2026-08-26
---

# OP-113 — fonte legada viva muda entre plan e build e derruba a montagem inteira com HASH_MISMATCH: em T-044 um autocommit reescreveu REGISTRY.md 2 min depois do plan e o plano de 41 fontes teve de ser refeito

## Oportunidade

`montar-contexto.js plan` congela o `sha256` de cada fonte na tabela `Arquivos` do
`manifesto-montagem.md`, e `build` recusa a montagem **inteira** se qualquer um deles divergir do
arquivo vivo; como `obsidian/` e legado **vivo** e o repositorio tem processo de autocommit em
curso, a janela entre os dois comandos e uma corrida que o montador nao ve e nao pode fechar.

## Por que vale

**O medido, em T-044 (2026-08-16).** A montagem correu `plan` as 10:30 e `build` as 10:45. O
`build` recusou:

    [HASH_MISMATCH] Hash diverge para obsidian/brain/REGISTRY.md.

| momento | `sha256(obsidian/brain/REGISTRY.md)` | bytes |
|---|---|--:|
| no `plan` | `c995471b7f6a793254137077580b3777f01dbce55be592aed6523773a09325cb` | 31.434 |
| no `build`, 15 min depois | `6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003` | 31.670 |

A causa esta no proprio git: o commit `acf5da6` (*"autocommit: 2026-08-16 10:44:51"*) reescreveu a
linha de **`C-081`** — objeto sem nenhuma relacao com `R-06`, que e o alvo de `T-044`. **Uma
edicao alheia ao lote derrubou o plano inteiro de 41 fontes.** O conserto foi refazer `plan`,
reaplicar a mao as 5 fontes escolhidas pelo montador, as 9 exclusoes e as ~19 KB de instrucoes, e
so entao `build`.

**Nao e o defeito de OP-101, e a distincao decide o conserto.** `OP-101` mede o digest de
**`tarefa.md`** divergindo por transicao de estado — causa interna ao fluxo, previsivel, e o
conserto e uma frase de norma dizendo *"monte depois de transicionar"*. Aqui a fonte e **externa**
e a mudanca e **assincrona**: nenhuma ordem de comandos evita, porque nao ha ordem em que o
montador controle quando o legado muda. Tambem nao e `OP-026` (hash certificando bytes que o git
nunca guardou, por CRLF): aqui os dois hashes estao certos, cada um no seu instante.

**A norma ja previu o fato e nao previu o custo.** `montador-contexto` §1 diz, sobre a fase
`legado`, que *"o `Hash legado` e marco de quando o snapshot foi tomado, nao invariante vivo: a
entidade ainda muda por rotina no repositorio antigo"*. Isso resolve a **legitimidade** de
recongelar — e correto refazer sobre os bytes de agora. O que nao esta resolvido e a **mecanica**:
o montador perde todo o trabalho manual investido no manifesto, e nada no `--help`, na norma ou na
mensagem de erro diz que a recuperacao barata e "refaca `plan` e reaplique", nem oferece como.

**Reincidencia esperada, e ela cresce.** As tres entidades-nucleo (`REGISTRY.md`, `STATE.md`,
`RETRACTIONS.md`) entram em **toda** montagem, e `REGISTRY.md` e o arquivo mais editado do legado —
`git log --oneline -- obsidian/brain/REGISTRY.md` mede a frequencia. Quanto mais tempo o montador
gasta escrevendo um manifesto bom (portao de precedencia, varredura, exclusoes justificadas), maior
a janela e maior a perda quando ela fecha. **O defeito pune exatamente a montagem caprichada.**

**O que se perde ao nao fazer.** O caminho de menor resistencia para quem bate nisso duas vezes e
escrever manifestos mais pobres, para fechar a janela mais rapido — ou editar o `sha256` a mao na
tabela `Arquivos` para o `build` passar, o que desliga a unica porta que garante que o congelado e
o que o disco tinha. As duas saidas sao piores que o problema.

## Custo estimado

Baixo, em tres rotas independentes, e a primeira ja paga sozinha:

1. **mensagem que diz o que fazer** — quando o `sha256` de uma fonte diverge, `resolveSources` ja
   tem os dois valores e o caminho. Dizer *"a fonte mudou desde o `plan`; rode `plan --overwrite` e
   reaplique suas edicoes"* em vez de `Hash diverge para <path>` custa uma linha, e tira o montador
   das tres hipoteses erradas (fonte corrompida, encoding, bundle truncado);
2. **`plan --refresh`** — recalcular **so** a coluna `sha256` da tabela `Arquivos` contra o disco,
   preservando `Instrucoes`, `Exclusoes`, `Referencias nao resolvidas` e as linhas acrescentadas a
   mao. E o que o montador faz manualmente hoje, e e mecanico: nenhuma decisao humana nele. Reporta
   quais hashes mudaram, para o montador conferir se a mudanca toca o alvo da tarefa;
3. **`assemble` atomico** — `plan` e `build` no mesmo processo ja existe (`assemble`), mas ele
   **descarta** o manifesto estendido: reescreve tudo do zero. Fazer `assemble` aceitar um manifesto
   ja escrito e so refrescar hashes fecha a janela de vez.

O que encarece o (3): decidir o que fazer quando a fonte muda **de verdade** no meio — refrescar em
silencio esconderia uma edicao que talvez importe para a tarefa. Por isso o (2) reporta em vez de
so consertar, e por isso ele e a rota recomendada.

## Critério de morte

Reproduzir a corrida de proposito: rodar `plan` sobre uma tarefa, tocar `obsidian/brain/REGISTRY.md`
(acrescentar uma linha), e rodar `build`. A tarefa derivada **falha** se:

- o `build` **passar** — nesse caso `montar-contexto.js` ja tolera divergencia de fonte, o que medi
  em `T-044` era outra coisa, e esta oportunidade esta errada como escrita;
- **ou** se `plan --refresh` (rota 2), aplicado a um manifesto com linhas acrescentadas a mao,
  perder qualquer uma dessas linhas, as exclusoes ou o corpo de `Instrucoes` — o conserto teria
  destruido o trabalho que existe para proteger.

Falha tambem, por irrelevancia, se o levantamento dos manifestos ja montados mostrar que **nenhuma**
outra montagem bateu nisto e que `REGISTRY.md` **nao** foi editado durante nenhuma janela de
montagem — isto e, se `T-044` for ocorrencia unica e a janela for estreita na pratica. Nesse caso
sobrevive so o item (1), a mensagem.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` por `HASH_MISMATCH`, `Hash diverge`, `autocommit`,
`concorren`, `vivo`, `snapshot` e pelos titulos que citam `hash`, `bundle` ou `montagem`.
Encontradas e conferidas como eixo diferente:

- **`OP-101`** (`build` antes da transicao invalida o bundle) — mesmo codigo de erro e mesma classe
  de sintoma, mas o arquivo la e `tarefa.md`, a causa e **interna e ordenavel** (transicao reescreve
  `atualizado_em`), e o conserto proposto e uma frase de norma. Aqui a causa e **externa e
  assincrona**, e nenhuma ordem de comandos a evita. Consertar `OP-101` nao alcanca este caso;
- **`OP-026`** (45 hashes do legado certificam bytes que o git nunca armazenou) — divergencia de
  hash em fonte legada tambem, mas por **CRLF/LF**, com o arquivo inalterado no tempo. Aqui o
  arquivo mudou de verdade, e os dois hashes estao corretos cada um no seu instante;
- **`OP-095`** e **`OP-103`** (`propriedade.md` no teto do bundle) — tocam `montar-contexto.js` e
  citam arquivo **vivo e append-only**, mas o eixo la e **tamanho**, nao mutacao durante a montagem;
- **`OP-098`** (UTF-16LE recusado com `INVALID_TEXT`) — aborto total do `build` por uma fonte
  tambem, e a mais proxima em **forma** (*"o montador descobre por tentativa e erro, no fim do
  trabalho"*), mas a causa la e **encoding**, propriedade estatica do arquivo. Aqui e **tempo**;
- **`OP-037`** e **`OP-112`** (agendas concorrentes) — concorrencia tambem, mas entre **atores do
  fluxo** disputando estado de tarefa. Aqui a concorrencia e entre o montador e um processo de
  commit que nao participa do fluxo.

Nenhuma cobre "a fonte legada mudou entre `plan` e `build`". Nova.

## Decisão

**Encerrada em 2026-08-26.** `montar-contexto.js refresh` recalcula os hashes das fontes do
manifesto existente e reporta cada mudança, sem regenerar o documento. A recuperação preserva
instruções, exclusões, referências e linhas de arquivo acrescentadas manualmente; uma segunda
execução sem nova deriva é idempotente. `HASH_MISMATCH` também aponta explicitamente essa rota,
mas continua bloqueando o `build` até o montador examinar e aceitar a mudança.

O comando `node --test --test-name-pattern "OP-113|OP-427"
research/testes/operacao.test.js` passou **2/2**. A regressão altera duas fontes depois do
plano, preserva uma instrução e uma exclusão manuais, atualiza apenas os hashes, monta o bundle
e confirma zero mudanças na segunda atualização.

`OP-408` permanece aberta: `refresh` oferece a remontagem conservadora, mas não autoriza o
executor a ignorar divergências fora da região editável nem define endereçamento regional
estável.
