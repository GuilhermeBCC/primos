---
id: OP-157
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-051 (agente-2, montador-contexto), montagem do lote sato-s2-auditoria
papel_alvo: diretor
criado_em: 2026-08-18
medido_em:
  - research/ferramentas/tarefas.js@6cad24652671
  - research/tarefas/T-051/bundle/arquivos/research/migracao/propriedade.md@8fc260d3ab68
  - research/tarefas/T-051/bundle/papel.md@116b30b78080
  - research/tarefas/T-051/bundle/prova-contexto.md@368cb5f00042
atualizado_em: 2026-08-26
---

# OP-157 — a porta que valida o pin de hash da tarefa e a mesma transicao que o invalida: 8 de 8 bundles do repositorio tem prova-contexto.tarefa_sha256 divergente de tarefa.md

## Oportunidade

`validateBundleReady` confere `prova-contexto.tarefa_sha256` contra `tarefa.md` **apenas** na
transicao para `contexto_pronto` (`research/ferramentas/tarefas.js:506`), e essa mesma transicao
reescreve `tarefa.md` para gravar o novo `atualizado_em` — de modo que o pin esta garantidamente
obsoleto no instante seguinte ao unico instante em que alguem o verifica.

## Por que vale

Medido em 2026-08-18 na montagem de `T-051`, comparando o campo `tarefa_sha256` de cada
`bundle/prova-contexto.md` com o `sha256sum` do `tarefa.md` irmao:

| tarefa | pin x tarefa.md |
|---|---|
| T-037 | **diverge** |
| T-038 | **diverge** |
| T-040 | **diverge** |
| T-041 | **diverge** |
| T-044 | **diverge** |
| T-045 | **diverge** |
| T-054 | **diverge** |
| T-056 | **diverge** |

**8 de 8**, incluindo bundles montados por atores diferentes em datas diferentes. Nao e descuido
de um montador: e o comportamento normal do fluxo.

Reproduzido de ponta a ponta nesta montagem: antes da transicao o pin casava
(`7a3bcbf6...` dos dois lados, e por isso a porta deixou passar); depois dela `tarefa.md` passou
a valer `f896236b...` e o pin ficou apontando para uma versao que nao existe mais.

**O que se perde.** O pin e a unica afirmacao verificavel de que *este* bundle foi montado para
*esta* tarefa. Hoje ela nao se verifica em bundle nenhum, entao a checagem existe no codigo e
nao existe na pratica: um bundle montado para outra tarefa, ou montado antes de a tarefa ser
reescopada, produz exatamente o mesmo sintoma que os 8 casos legitimos — divergencia. Quem for
conferir nao consegue separar o caso benigno do caso real, e a leitura natural da mensagem
`Hash da tarefa diverge` e "bundle corrompido", que e a mesma confusao que `OP-101` mediu pelo
outro lado.

**Vizinhanca com `OP-101`, e por que nao e a mesma coisa.** `OP-101` mede o montador que roda
`build` **antes** de transicionar para `montando_contexto`: ali a porta recusa, e a recusa esta
certa — a ordem do trabalho e que estava errada. Aqui a porta **aceita** e em seguida invalida o
que aceitou. Consertar `OP-101` (documentar a ordem correta) nao muda nenhuma das 8 linhas
acima.

## Custo estimado

Baixo, e ha pelo menos tres saidas de tamanhos diferentes:

1. **mais barata:** pinar o hash do `tarefa.md` **sem** o campo `atualizado_em` (ou sem o front
   matter inteiro), que e o unico campo que a transicao mexe. O pin passa a medir o que ele quer
   medir — objetivo e instrucoes da tarefa — e para de medir o relogio;
2. **media:** reconferir e regravar o pin na propria transicao, depois de reescrever
   `tarefa.md`. Mantem o campo como esta e custa uma escrita a mais no bundle;
3. **estrutural:** deixar de derivar o pin de um arquivo que o fluxo reescreve por rotina.

O que a torna cara e so decidir o passivo: os 8 bundles existentes ficam divergentes em qualquer
das tres saidas, entao ou se aceita que o pin so vale para bundles novos, ou se regrava.

## Critério de morte

Aplicar a correcao escolhida e montar um bundle novo do zero. A tarefa derivada **falha** se:

- depois da transicao para `contexto_pronto`, o pin do bundle recem-montado **ainda** divergir do
  `tarefa.md` (o conserto nao conserta o caso que o motivou); **ou**
- o pin passar a casar tambem para um bundle deliberadamente montado contra **outra** `tarefa.md`
  (afrouxou ate deixar de detectar o que existia para detectar); **ou**
- a contagem de 8 divergencias nao se reproduzir no estado atual do repositorio — se for outra,
  quem propos mediu errado, e o numero aqui e que esta suspeito.

## Busca de duplicata

Buscado contra `OP-101` (a mais proxima), `OP-113`, `OP-103` e `OP-143`.

- **`OP-101`** — *"montar-contexto build antes da transicao para montando_contexto produz bundle
  que a porta BUNDLE_NOT_READY recusa"*. **Vizinha, mecanismo oposto e por isso nao duplicata:**
  la a porta recusa um bundle montado fora de ordem; aqui a porta aceita e a propria transicao
  quebra o pin que ela acabou de conferir. As duas compartilham a mensagem
  `Hash da tarefa diverge`, o que e mais um motivo para separa-las: a mesma mensagem cobre uma
  ordem errada e um efeito colateral normal;
- **`OP-113`** — *"fonte legada viva muda entre plan e build e derruba a montagem com
  HASH_MISMATCH"*. Objeto diferente: la o que muda e uma **fonte** do bundle, por autocommit;
  aqui o que muda e a **tarefa**, pela propria ferramenta de transicao;
- **`OP-103`** e **`OP-143`** — sobre o que entra no bundle (`propriedade.md`, `papel.md`), nao
  sobre a validacao do pin.

## Decisão

**Encerrada em 2026-08-26 junto de `OP-273` e `OP-420`, pela saída estrutural compatível.**
`tarefa_sha256` continua autenticando os bytes da fotografia congelada em
`bundle/tarefa.md`; o campo novo `tarefa_contrato_sha256` autentica a tarefa sem os dois
campos puramente operacionais, `estado_operacional` e `atualizado_em`. A porta verifica a
fotografia e depois o contrato. Para bundle antigo sem o campo novo, deriva o mesmo contrato
da fotografia já autenticada, sem regravar o passivo.

O comando de varredura dos diretórios `research/tarefas/*/bundle` mediu **79 bundles**:
**79/79 fotografias** conferem com `tarefa_sha256`, **79/79 contratos** conferem com a tarefa
viva e **zero** contratos divergem. A regressão `OP-157, OP-273 e OP-420` também confirmou
que estado/data podem mudar sem abrir a porta para instrução ou ID diferente.
