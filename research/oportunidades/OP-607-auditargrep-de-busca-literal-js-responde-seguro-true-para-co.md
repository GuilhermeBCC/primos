---
id: OP-607
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-150 (RC-T-150, Achado 2, reproduzido por agente-3 no degrau 7)
papel_alvo: agente-cientifico
criado_em: 2026-09-05
atualizado_em: 2026-09-14
---

# OP-607 — auditarGrep de busca-literal.js responde seguro:true para comandos grep que abortam: 5 grafias medidas, porque flag de valor grudado (-C1, -A3, -B2, -m2) faz pular o argumento seguinte

## Oportunidade

`auditarGrep`, a guarda que existe para conferir uma linha de comando `grep` **antes** de
roda-la, devolve `seguro: true` para comandos que abortam neste ambiente sempre que a flag
anterior a `-iF` traz o valor **grudado** na mesma palavra (`-C1`, `-A3`, `-B2`, `-m2`). O
argumento seguinte — justamente o que carrega `-i` com `-F` — e pulado inteiro e nunca chega a
ser lido, entao a conjuncao que aborta nao e vista e a guarda aprova.

## Por que vale

**Onde foi medido.** `research/tarefas/T-150/outbox/codigo/busca-literal.js`, laco de flags
curtas fundidas (`:124-133`). Ao encontrar uma letra de `CURTAS_COM_VALOR` a funcao faz
`if (CURTAS_COM_VALOR.has(c)) { consumiu = c; break; }` e, fora do laco interno, executa
`if (consumiu) i += 1;` **incondicionalmente** — mesmo quando o valor ja veio grudado na propria
palavra e nao ha argumento a consumir.

**Cinco grafias reproduzidas nesta maquina** (agente-3, degrau 7 de T-150, por caminho proprio:
script que chama `auditarGrep(argv)` e, no mesmo instante, `spawnSync` do `grep` real sobre um
arquivo de uma linha contendo `Perron`):

| comando | `auditarGrep().seguro` | motivo emitido | `grep` real |
|---|---|---|---|
| `grep -C1 -iF Perron alvo.txt` | **`true`** | "nao combina -i com -F" | status **1536**, stdout vazio, **stderr vazio** |
| `grep -A3 -iF Perron alvo.txt` | **`true`** | "nao combina -i com -F" | status **1536**, stderr vazio |
| `grep -B2 -iF Perron alvo.txt` | **`true`** | "nao combina -i com -F" | status **1536**, stderr vazio |
| `grep -m2 -iF Perron alvo.txt` | **`true`** | "nao combina -i com -F" | status **1536**, stderr vazio |
| `grep -C2 -iF Perron alvo.txt` | **`true`** | "nao combina -i com -F" | status **1536**, stderr vazio |

Recusas corretas, medidas no mesmo lote e que mostram que o defeito e da grafia grudada e nao da
guarda inteira: `grep -m 2 -iF ...` (valor **separado**) devolve `seguro: false`; `grep -icF ...`
e `grep -iF ...` tambem. `-B2` nao constava do parecer que originou este achado (RC-T-150 lista
tres grafias); a varredura desta rodada achou cinco.

**O que se perde ao nao fazer.** `auditarGrep` e vendida no proprio cabecalho (`:96-98`) como
*"funcao pura sobre argv, para que um agente possa conferir um comando ANTES de roda-lo"* — isto
e, ela serve exatamente o caso em que a busca **nao** passa por `buscar`, e portanto as guardas
de motor e de atestado nao existem como rede. Uma guarda que responde "seguro" sobre comando
inseguro nao e guarda parcial: e a mesma classe de dano de `OP-598` — instrumento que emite o
sinal tranquilizador quando esta errado —, agora na peca escolhida para o caso de uso mais
exposto. E `-C`/`-A`/`-B` com numero grudado e a grafia mais comum de agente que quer contexto
em volta do hit. Pela CLI publicada o dano fica completo: `auditar` sai com **exit 0** para esses
comandos, entao um script que pare sozinho no exit 2 tambem nao para.

**Nao esta no limite declarado da entrega.** `resultado.md` §9 item 3 lista o que nao foi
coberto — `GREP_OPTIONS`, aliases de shell, `xargs grep`, `-P` com `-F`. Flag curta com valor
**grudado** nao esta na lista, e nao e caminho lateral: e o proprio `argv` que a funcao le.

**Trava de sequenciamento, e ela faz parte deste achado.** `T-152` existe para promover
`busca-literal.js` a ferramenta do fluxo (`research/ferramentas/`, exposta em `package.json`,
exercitada por `npm test`). **`T-152` nao deve promover enquanto esta oportunidade e `OP-606`
estiverem abertas**, sob pena de instalar no fluxo um instrumento que aprova comando que aborta
e que emite ausencia atestada falsa — que e pior que o `grep` cru que ele substitui, porque o
zero passa a vir com certificado. A trava foi registrada por `RC-T-150` (parecer de merito de
`agente-1`) e e repetida aqui porque este documento e o que alcanca o executor de `T-152` pela
rota de titulo (`busca-literal.js`), enquanto o parecer resolvido nao alcanca.

**O conserto e barato e local.** Consumir o argumento seguinte **so quando a letra de valor for a
ultima da palavra** (`k === a.length - 1`); quando vier grudada, o valor ja esta ali e nada deve
ser pulado. Uma condicao na linha `:133`, mais um caso de teste por grafia.

## Custo estimado

**Baixo.** Uma condicao no ponto medido e cinco casos de teste (um por grafia da tabela). O que a
torna cara, se ficar cara: decidir se `auditarGrep` deve tratar tambem as grafias que a entrega
declarou fora de escopo (`GREP_OPTIONS`, alias de shell, `xargs grep`) — essas sao trabalho
proprio e nao pertencem a este conserto. Vale conferir junto, e no mesmo arquivo, o Achado 3 de
`RC-T-150` (`maior`): com `-e` de padrao grudado a `correcao` emitida escapa o **nome do
arquivo** em vez do padrao, e sai `status=2, No such file or directory` — mesma raiz, o valor
grudado nao e lido de onde esta.

## Critério de morte

A tarefa derivada **falha** se:

1. as cinco grafias da tabela deixarem de reproduzir — isto e, se `auditarGrep` ja devolver
   `seguro: false` para `-C1 -iF`, `-A3 -iF`, `-B2 -iF`, `-m2 -iF` e `-C2 -iF` nesta maquina, a
   premissa cai e nao ha o que consertar; ou
2. o `grep` deste ambiente deixar de abortar em `-i` com `-F` — sem o abort, aprovar o comando
   nao e falha aberta e o achado perde o dano; ou
3. depois do conserto, alguma das cinco grafias ainda devolver `seguro: true`, ou alguma das
   recusas hoje corretas (`-m 2 -iF`, `-icF`, `-iF`) passar a devolver `seguro: false` por motivo
   errado ou a recusar comando sao — nesse caso a condicao nova trocou falha aberta por falha
   fechada, e o conserto nao serve.

## Busca de duplicata

Buscado em `research/oportunidades/` (1.212 arquivos) e em `research/tarefas/*/tarefa.md`, com
`grep` sem a conjuncao proibida, pelos padroes `auditarGrep`, `CURTAS_COM_VALOR`, `flag curta`,
`grudad`, `falha aberta` e `valor grudado`: **zero ocorrencias** antes desta. A unica outra
mencao a `auditarGrep` em todo `research/` fora de `T-150` e `research/revisoes/` esta em
`research/tarefas/T-151/bundle/contexto.md:7798`, que e uma **copia congelada do proprio codigo
defeituoso** dentro do bundle de outra tarefa — nao um achado registrado, e evidencia de que o
codigo com o defeito ja se espalhou para outro bundle.

Vizinhos da mesma familia, e nenhum e este mecanismo:

- `OP-598` — o abort de `-i -F`: falha do **binario**, e este achado e da **guarda** que deveria
  preve-lo;
- `OP-604` — as tres assinaturas do abort (134, 1536, 0 sob pipe): outra camada de `OP-598`,
  sobre como o abort **se manifesta**, nao sobre quem deixa de reconhece-lo;
- `OP-606` — `varrerComRg` descarta em silencio a linha que o motor achou: mesmo arquivo e mesma
  familia de dano (ausencia falsa), **outra funcao e outro mecanismo** — la o defeito e o
  pos-filtro, aqui e o parser de argv;
- `OP-253`, `OP-311` — cobertura de grafia e falso positivo por token unico: outro objeto.

**Nao ha duplicata.**

## Decisão

### Revalidação do conserto existente — 2026-09-14

Absorvida pela correção promovida em `T-152`. A leitura de
[[research/revisoes/RC-T-152-os-dois-bloqueantes-de-rc-t-150-estao-consertados-e-a-promoc.md]],
seção “O que não caiu”, item 1, registra a conferência independente da OP-607
e dos controles de comandos válidos. Não se emite novo parecer de mérito aqui.

Verificação atual:
`node --test --test-name-pattern 'OP-607|RC-T-150 achado 3' research/testes/busca-literal.test.js`
produziu quatro testes aprovados, zero falhas e zero skips. O teste das flags
grudadas cobre as cinco grafias desta oportunidade; o teste de contrato mantém
cinco comandos sanos aceitos e cinco perigosos recusados. Os outros dois
conferem o escape de `-ePADRAO` e a separação de argumentos com aspas.
`rg -a -n 'consumiu|valorGrudado|a.length - 1' research/ferramentas/busca-literal.js`
localiza o consumo do próximo argumento condicionado a `!grudado`.

O primeiro critério de morte está satisfeito para a implementação viva:
as cinco grafias já são recusadas. Não se altera o código histórico congelado,
nem se encerra OP-606/OP-611: a varredura geral do padrão de refiltro continua
pendente e é distinta deste parser. Esta baixa não autoriza nova promoção.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
