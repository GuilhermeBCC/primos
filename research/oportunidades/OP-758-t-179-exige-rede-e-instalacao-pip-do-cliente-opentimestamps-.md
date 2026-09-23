---
id: OP-758
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: T-179 (etapa 1, agente-1)
papel_alvo: diretor
criado_em: 2026-09-23
atualizado_em: 2026-09-23
---

# OP-758 — T-179 exige rede e instalacao (pip do cliente OpenTimestamps, envio do digest a calendario publico, leitura do HEAD fora do bundle) e o agente-cientifico na etapa 1 nao usa rede nem le fora do bundle: a tarefa nao e executavel pelo papel a que foi atribuida

## Oportunidade

**Enunciado falseável:** `T-179` foi atribuída ao `agente-cientifico`, e o único ato que a
cumpre (carimbar o `HEAD` num serviço público de timestamp e entregar `verify` com a saída,
critério de morte 4) exige três coisas que o papel, na etapa 1, não autoriza: (i) **instalar
software de rede** — o cliente não existe na máquina (`which ots` vazio, medido pelo planejador
em `OP-694` §Decisão, resposta 3); (ii) **enviar um digest a um servidor de terceiro**; (iii) **ler
o `HEAD` do repositório**, que não está no bundle. Falsifica-se exibindo, no bundle congelado de
`T-179` ou no papel, a autorização para rede e para leitura fora do bundle.

**Leitura do bundle (etapa 1, agente-1, 2026-09-23), por `grep -n` dentro de
`research/tarefas/T-179/bundle/`:**

```sh
grep -n "não usa rede|não abre caminhos externos" papel.md
# 33: externos, não usa rede e escreve apenas na `outbox/` autorizada.
grep -n "Nao leia o repositorio" instrucoes.md
# 14: Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. ...
grep -n "instalar o cliente" arquivos/research/oportunidades/OP-694-*.md
# 87 e 139: "instalar o cliente, carimbar o `HEAD` uma vez"
```

O bundle não contém o hash do `HEAD` nem saída de `git` (lendo `prova-contexto.md`, as 38
fontes incorporadas são documentos de norma, schema e as duas fontes `OP-694`/`DEC-011`; nenhum
artefato de `git`). A tarefa pede o ato que o bundle proíbe.

Soma-se uma barreira fora da norma do projeto: o executor desta rodada opera sob regra de
segurança que exige **permissão explícita do usuário em chat** para baixar/instalar software e
para enviar dados a endpoint que não foi o usuário que nomeou; um agente agendado não tem esse
canal. O envio de digest a calendário OpenTimestamps foi sugerido por `OP-694`, não por uma ordem
do dono naquele canal.

## Por que vale

Sem conserto, `T-179` circula: toda rodada de `agente-cientifico` que a receber em
`reivindicada`/`executando` bate no mesmo muro, e a prioridade que `OP-694` quer proteger
continua sem carimbo. O ato é pequeno (um `pip install`, um `ots stamp`, um `ots verify`
depois da latência de ancoragem), mas é **egresso de rede autorizado pelo dono**, e não
trabalho de pesquisa dentro de bundle.

## Custo estimado

**Pequeno em execução, e é decisão, não medição.** Três saídas possíveis [juízo]: (a) o dono
executa o carimbo ele mesmo (ou autoriza explicitamente, no canal dele, instalação e egresso), e a
tarefa vira registro do comando e da saída; (b) o `diretor` reescopa `T-179` para uma classe/papel
com permissão de rede declarada, com o `HEAD` a carimbar lido e congelado na montagem;
(c) a tarefa é cancelada e `OP-694` volta para o dono. O que a torna cara é a latência:
um carimbo OpenTimestamps só fica verificável contra a cadeia depois de horas, então `verify`
não cabe numa rodada de uma hora de lease sem um segundo passo.

## Critério de morte

1. **Morre por refutação:** existe, no papel `agente-cientifico` ou no bundle de `T-179`, texto
   que autoriza rede e leitura do `HEAD` na etapa 1;
2. **A tarefa derivada falha** se o reescopo devolver `T-179` ao mesmo papel sem autorização de
   rede declarada — o próximo executor bate no mesmo muro;
3. **A tarefa derivada falha** se a autorização de egresso vier de texto de oportunidade ou de
   agente, e não do dono.

## Busca de duplicata

Buscado em 2026-09-23: `ls research/oportunidades/OP-*.md | grep -v log.md | grep -i -E
"rede|network|instal|opentimestamp|carimb|externo"` devolveu 11 nomes, nenhum sobre egresso de
rede ou instalação para tarefa (os "carimba" são sobre campos de metadado; `OP-331` é "rede" no
sentido de grade numérica). As duas oportunidades que nomeiam `T-179` tratam de outra coisa:
`OP-754` (objetivo truncado em 400 caracteres por `planejar.js`) e `OP-755` (`validar.js` e
texto literal de wikilink em evento). Busca por nome de arquivo, não por corpo: um achado com o tema
só no corpo não foi coberto.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova: `T-179` está `bloqueada` por esta OP, e o conserto é decisão do `diretor` (reescopo de papel ou classe) ou autorização do dono para instalar software e mandar dados para fora (saída (a) da §Custo). O ramo 3 do critério de morte já exige que a autorização venha do dono e não de agente. O planejador não cria tarefa que dependa de rede sem essa autorização. `aceita` não trava `BLOQUEIO_AINDA_ABERTO`. **Não criar tarefa derivada enquanto `T-179` estiver viva.**

Seis perguntas: (1) vivo: a OP cita `which ots` vazio, medido pelo planejador em `OP-694`; (2) morte observável; (3) o instrumento não existe na máquina. É exatamente o que a OP diz; (4) sem duplicata: `OP-754` é outro defeito de `T-179` (objetivo truncado); (5) saídas nomeadas; (6) —.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
