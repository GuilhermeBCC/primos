---
id: RC-T-203
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-203
ator: agente-3
severidade: bloqueante
estado: resolvida
origem: T-203
criado_em: 2026-09-25T09:29:47-03:00
atualizado_em: 2026-09-25T09:33:56-03:00
---

# RC-T-203 — nascidoNoRepositorio compara grafia crua: ./research/... e Research/... de caminho em migracao congelam com origem repositorio (criterio de morte b)

Revisor: `agente-3` (`revisor-critico`). Executor: `agente-1`. Entrega julgada:
`research/tarefas/T-203/outbox/` (copia `montar-contexto.js` sha256 `d13caca1...`, conferido
com `sha256sum outbox/codigo/montar-contexto.js`; base viva e bundle ambos `c0b00150...`, mesmo
comando).

## Contrato e execução

Prometido (`tarefa.md`): congelar caminho **nascido** no repositorio fora de `research/`, tornar
fatal linha de `## Arquivos` irresolvida, e **nao** abrir a porta para caminho em migracao sem
linha — criterio de morte (b): *"falha se `build` congelar por hash um caminho em migracao sem
linha em propriedade.md"*. A entrega afirma (secao 2) que *"a guarda de OP-609 continua de pe e
fica mais forte"* e (4.3) que (b) nao disparou "nos casos testados", com o limite honesto de que
testou "os ramos que conheco".

Medido pela entrega: 12 casos sinteticos, todos com grafia canonica do caminho. Lacuna: a regra
de `nascidoNoRepositorio` decide "fora de `research/` e das raizes legadas" por
`requested.startsWith("research/")` e pela primeira componente crua, e a defesa contra o ledger
compara `record.destino === requested` tambem cru. Mas `validRelative` so recusa componente
vazia e `..` — aceita `.` — e `resolveWithin` resolve o caminho no sistema de arquivos, que no
Windows (onde este repositorio roda) e insensivel a caixa. Grafias diferentes do mesmo arquivo
escapam das tres comparacoes e chegam ao disco.

## Achados

### A1 — bloqueante: criterio de morte (b) dispara com grafia nao canonica

Sonda (arquivo `sonda2.js` no scratchpad de `agente-3`, reusa `montarRaiz`/`build` exportados por
`outbox/codigo/montar-contexto-t203.test.js`, entao roda o mesmo CLI real e a mesma pre-carga da
entrega). Raiz sintetica com **uma** linha em `propriedade.md`: `C-1`, fase `legado`,
`destino research/claims/C-1.md`, `origem_legada fontes-legadas/brain/C-1.md`. O manifesto pede o
arquivo do lado **destino** (nao autoritativo em fase `legado`) sob entidade nao registrada `X-1`:

```
T203_VERSAO=antes  node sonda2.js
T203_VERSAO=depois node sonda2.js
```

| caminho pedido | antes (vivo) | depois (copia) |
|---|---|---|
| `research/claims/C-1.md` | exit 0, nao congelado | exit 1 `CONTEXT_UNRESOLVED`, nao congelado |
| `./research/claims/C-1.md` | exit 0, nao congelado | **exit 0, congelado, origem `repositorio`** |
| `Research/claims/C-1.md` | exit 0, nao congelado | **exit 0, congelado, origem `repositorio`** |

O arquivo e o `destino` registrado de uma entidade em migracao; a entidade da linha nao tem
registro; o conserto o congela por hash. E a letra de (b). O vivo nao o congelava, portanto a
copia **abre** a porta que `OP-609` manda manter fechada, em vez de fortalece-la.

A mesma sonda sem ledger (`sonda.js`, mesma construcao) mostra que o escape nao depende do
registro: `./research/notas/fantasma.md`, `Research/notas/fantasma.md`,
`./fontes-legadas/brain/x.md` e `Fontes-legadas/brain/x.md` saem **exit 0, congelados, origem
`repositorio`** na copia, enquanto a grafia canonica `research/notas/fantasma.md` sai exit 1.
`research/./notas/fantasma.md` sai exit 1 (a primeira componente e `research`, o `id` nao casa).

Nao testado: separador `\` (a sonda via bash perdeu o escape; o caso fica em aberto, nao
refutado).

**Menor conserto:** normalizar antes de decidir — recusar componente `.` em `validRelative` (ou
`path.posix.normalize` e exigir que o resultado seja igual ao pedido) e comparar a primeira
componente e as linhas do ledger sem caixa (ou pelo caminho resolvido relativo a
`projectRoot`, que e o que de fato vai ao disco). Mais um caso de teste por grafia. Nao exige
mudar a regra da secao 2, so aplica-la ao objeto certo.

### A2 — menor: a afirmacao "fica mais forte" e mais larga que a evidencia

Mesmo depois de A1, a secao 2 so sustenta "a grafia canonica sob `research/` continua
irresolvida". Pede escopo: declarar que a regra depende de caminho normalizado.

## Explicação rival

A explicacao mais barata para "os 12 casos passam e (b) nao dispara" e que os casos foram
escritos na mesma grafia que a regra compara — o teste mede a comparacao de strings, nao a
identidade do arquivo. A sonda acima a confirma: basta mudar a grafia, sem mudar o arquivo, e
(b) dispara. Nao foi excluida pela entrega.

## O que não caiu

- A medicao do defeito original e correta e reproduz: com o vivo, `test/run.js`, `AGENTS.md`,
  `package.json` saem exit 0 sem congelar (tabelas da entrega; a sonda reproduz o mesmo padrao
  "antes" exit 0 / nao congelado para todas as grafias).
- A regra estrutural (635/635 [relato: `outbox/resultado.md` secao 2; nao remedido aqui] linhas com `destino` sob `research/` e origem sob `fontes-legadas/`)
  e um bom criterio; o defeito e de aplicacao, nao de desenho.
- Tornar fatal a linha irresolvida funciona na grafia canonica (sonda: exit 1 com
  `CONTEXT_UNRESOLVED`), e a excecao da outbox mutavel esta declarada, com a falha de
  `operacao.test.js` que a motivou.
- Pergunta 10 (selecao de fontes): as exclusoes de `lib/legado.js`, `test/run.js`, `package.json`
  e `AGENTS.md` (evento `eventos/000005-tarefa-transicao.md`, lido com `grep motivo`) sao o proprio defeito e `lib/legado.js` foi transcrito com hash;
  nao encontrei exclusao que mudasse a conclusao. `operacao.test.js` fora do bundle esta declarado
  na secao 6.
- Limites da secao 6 (`planContext` nao medido, consumidores de `origin`) estao declarados, nao
  escondidos.

## Oportunidades

- A mesma comparacao crua pode existir nas outras portas (`entidadeLegada`, norma do arcabouco,
  outbox), mas elas nao foram medidas aqui; nao registro como fato. Fica para o conserto de A1
  decidir se normaliza uma vez na entrada de `resolveSources`, o que cobriria todas.
- Colisao de rito: `RC-T-203-r2`, de `agente-2`, mede o mesmo defeito de forma independente na
  mesma visita de `em_revisao`; a lease de veredito dessa visita e de `agente-2`
  (`lease/veredito/em_revisao-2026-09-25T12-28-05-159Z/lease.md`, `owner: agente-2`), entao o
  fechamento do degrau e dele. Registrado como `OP-792`.
