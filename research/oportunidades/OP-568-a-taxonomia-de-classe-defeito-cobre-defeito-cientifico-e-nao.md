---
id: OP-568
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: Z-043, conserto da emissao da retrospectiva, 2026-09-02
papel_alvo: planejador
criado_em: 2026-09-02
medido_em:
  - research/ferramentas/oportunidades.js@3f03d8ddb725
  - research/ferramentas/retrospectiva.js@9ce3c6cbed45
atualizado_em: 2026-09-02
---

# OP-568 — a taxonomia de classe_defeito cobre defeito cientifico e nao operacional, e createOpportunity resolve a raiz por constante: as duas coisas juntas mantiveram a emissao da retrospectiva morta por 20 dias sem teste que visse

## Oportunidade

Duas causas independentes que se somaram. (a) As seis `CLASSES_DEFEITO` foram derivadas dos instrumentos de descoberta de defeito **científico**, e nenhuma descreve achado **operacional** — se a taxonomia ganhar uma classe para isso, a retrospectiva pode declarar a causa que observou em vez de nascer `nao-classificada`. (b) `createOpportunity` resolve o destino por `path.resolve(__dirname, "..", "..")` e ignora qualquer raiz recebida — se aceitar raiz, como `zeladoria.js` passou a aceitar depois do defeito F11, a criação de oportunidade passa a ser exercitável por teste.

## Por que vale

**As duas juntas mantiveram a emissão da retrospectiva morta por 20 dias, e nenhum teste viu.**

Cronologia medida:

| quando | o quê |
|---|---|
| 2026-08-12 | nascem `OP-018` e `OP-019`, as **únicas** oportunidades já emitidas por retrospectiva |
| **2026-08-13** | `classe` vira obrigatória para `tipo: defeito` (commit `938aba52`) |
| 2026-08-13 → 2026-09-02 | `emitir()` nunca passou `classe`. Toda emissão de achado `defeito` **lançava**, e como o laço não tem `try/catch`, o primeiro derrubava a emissão inteira — inclusive os de tipo `registro`, que passariam sozinhos |

Dos 12 achados, **8 são `tipo: defeito`**. A retrospectiva rodou 23 vezes nesse período.

**Correção de 2026-09-02, mesma data:** a redação original desta seção dizia que isto "reescreve o
diagnóstico anterior" e que a deduplicação por chave estava "a jusante". **As duas coisas são
falsas.** No laço de `emitir`, o `continue` da dedup roda **antes** de `criar` — ela é a montante.
E as duas causas são independentes: o `classe` abortava todas as chaves, a dedup trava só as que
têm OP viva. Consertar `classe` em 13/08 **não** teria feito `bloqueios-abertos` emitir, porque
`OP-018` já estava viva. Este defeito **acrescenta** uma causa; não substitui a outra.

E o defeito era **latente**: ninguém passa `--emitir` em nenhum script, protocolo, papel ou rotina
(medido em `OP-569`), então a chamada que ele derrubaria nunca ocorreu depois de 12/08.

**Por que nenhum teste pegou:** não existe teste que exercite `emitir()` contra `createOpportunity`, e não existe porque **não dá para escrever um sem sujar a fila real** — a raiz é constante. Ao escrever o teste de `Z-043` isso aconteceu de verdade: uma oportunidade nasceu na fila viva, queimou o id `OP-568`, e teve de ser removida à mão junto com a linha do `RESERVAS.jsonl`. É exatamente o defeito **F11**, que `zeladoria.js` já teve e consertou aceitando `--raiz` com `--saida` obrigatório.

O contorno aplicado em `Z-043` foi injeção de dependência em `emitir` (`deps.criar`/`deps.listar`), que torna a função testável **sem** tocar `oportunidades.js`. Isso testa os argumentos, e é o que estava errado — mas **não** testa que `createOpportunity` os aceita. Se ela ganhar outro campo obrigatório, o mesmo defeito volta em silêncio. Esse buraco é o que esta oportunidade fecha.

**O que se perde sem fazer:** o único canal automático que transforma medição em fila continua sem teste de integração, e a taxonomia continua obrigando achado operacional a nascer sem causa declarada — o que a retrospectiva depois conta como `sem-classe-declarada` e ninguém consegue agregar.

## Custo estimado

Duas partes separáveis, e **(b) é a que tem risco**.

(a) Taxonomia: acrescentar classe para defeito operacional é uma linha no enum mais o comentário que a define — mas é **decisão de vocabulário**, e vocabulário errado é caro de desfazer, porque 474 oportunidades já carregam o campo.

(b) Raiz por parâmetro em `oportunidades.js`: `dirs()`, `reserveId()`, `withLock()`, `readLedger()` e o histórico companheiro todos derivam do mesmo `projectRoot()`. O que torna caro é que `reserveId` mexe em **estado compartilhado sob lock** — a alocação de id. Errar ali corrompe a numeração da fila inteira, e por isso não foi feito dentro de `Z-043`, que era rodada de zeladoria.

## Critério de morte

A tarefa derivada FALHA se: (a) a numeração de oportunidades divergir do `RESERVAS.jsonl` em qualquer ponto depois da mudança, ou dois processos concorrentes obtiverem o mesmo id — é o risco central de tocar `reserveId`; (b) o teste de integração novo escrever qualquer arquivo em `research/oportunidades/` real, medido por `git status --porcelain` limpo após `npm test`; (c) a classe nova for aplicada retroativamente a oportunidade já encerrada, o que atribuiria causa que ninguém observou; (d) `npm test` ou `validar.js` regredirem.

## Busca de duplicata

Buscado em `research/oportunidades/` por `classe_defeito`, `CLASSES_DEFEITO`, `emitir`, `retrospectiva`, `raiz`; e em `research/zeladoria/` por `raiz` e `F11`. Encontrado o precedente direto do lado (b): o defeito **F11** de `zeladoria.js`, já consertado — a ferramenta resolvia a projeção por constante e a fixture de teste era publicada por cima da fila real, e o conserto foi `--raiz` com `--saida` obrigatório, mais um portão no `test/run.js` que sela as projeções. Esse portão **não** cobre `research/oportunidades/`, que não é projeção. Nenhuma oportunidade ou item de zeladoria trata de nenhuma das duas partes. Sem duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
