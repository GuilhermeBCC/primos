---
id: OP-279
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-081 (montagem)
papel_alvo: diretor
criado_em: 2026-08-20
atualizado_em: 2026-08-24
---

# OP-279 — as 7 normas VIVAS que roteiam o montador apontam para obsidian/, que nao existe, e montar-contexto.js ainda CUNHA o caminho morto: a exclusao gerada hoje no bundle de T-081 diz obsidian/brain/REGISTRY.md enquanto congela legacy/brain/REGISTRY.md

## Oportunidade

O rename `obsidian/` → `legacy/` (commit `425706c`, 2026-08-18) deixou **7 documentos de estado
`ativo`** — os que dizem ao agente para onde ir — roteando para um diretorio que nao existe, e
`montar-contexto.js` **continua gerando** o caminho morto em bundles novos, hoje.

Medido em 2026-08-20, no diretorio raiz do projeto:

    ls -d obsidian        ->  ls: cannot access 'obsidian': No such file or directory

| documento vivo | `estado_documental` | ocorrencias de `obsidian/` |
|---|---|--:|
| `research/governanca/papeis/montador-contexto.md` | ativo | 3 |
| `research/governanca/papeis/curador.md` | ativo | 1 |
| `research/governanca/papeis/diretor.md` | ativo | 1 |
| `research/governanca/papeis/planejador.md` | ativo | 1 |
| `research/governanca/PAPEIS.md` | ativo | 1 |
| `research/governanca/DESPERTAR.md` | ativo | 1 |
| `research/governanca/DEC-004-autonomia-total.md` | ativo | 1 |

(por `grep -c 'obsidian/' <arquivo>` e `grep -m1 '^estado_documental:' <arquivo>`.)

E a fonte que ainda cunha:

    grep -n "obsidian/brain/REGISTRY.md (entidade-nucleo)" research/ferramentas/montar-contexto.js
    397:      exclusions.push({ caminho: entity, motivo: "entidade legada nao registrada em
         propriedade.md; enunciado autoritativo ja incluido via obsidian/brain/REGISTRY.md
         (entidade-nucleo)" });

    grep -rl "obsidian/brain/REGISTRY.md (entidade-nucleo)" research/tarefas/*/bundle/prova-contexto.md
    research/tarefas/T-032/bundle/prova-contexto.md
    research/tarefas/T-049/bundle/prova-contexto.md
    research/tarefas/T-054/bundle/prova-contexto.md
    research/tarefas/T-055/bundle/prova-contexto.md
    research/tarefas/T-060/bundle/prova-contexto.md
    research/tarefas/T-081/bundle/prova-contexto.md

O ultimo da lista foi montado **nesta rodada**, em 2026-08-20, depois do rename. O mesmo bundle
congela o arquivo real em `bundle/arquivos/legacy/brain/REGISTRY.md`: a tabela de Exclusoes manda o
executor a um caminho que nao existe para explicar por que uma entidade nao tem linha propria.

## Por que vale

**Isto nao e o que `OP-233` mediu, e a diferenca decide o conserto.** `OP-233` mediu documentos
**congelados e datados** — pareceres, entregas, criterios de morte — e o seu argumento central e
que eles *"nem podiam ser reescritos"*, porque `AGENTS.md` 2.4 protege registro historico. Correto,
e por isso as duas direcoes que ela propoe sao paliativas: emitir tabela de equivalencia, ou avisar
no validador.

Os 7 documentos acima sao de outra especie: sao `estado_documental: ativo`, sao **norma corrente**,
e podem — devem — ser reescritos. Nenhum e registro datado. E a linha 397 nao e residuo herdado:
e uma fabrica, produzindo instancias novas a cada bundle montado.

**O caso mais agudo e o do proprio montador, e ele e circular.** `DESPERTAR.md` §3 declara o
arquivo de papel autossuficiente: *"Ele e autossuficiente por construcao: nao procure norma fora
dele"*. O papel `montador-contexto.md` §1 e o unico lugar onde o montador aprende a resolver
propriedade, e a sua tabela diz, verbatim:

| fase | quem e autoritativo |
|---|---|
| `legado`, `preparada`, `validada` | `obsidian/` |

e logo abaixo: *"Mas o caminho pedido tem de estar em `obsidian/`. Caminho fora de la ... e
**nao resolvida** e bloqueia a montagem."* Um montador que obedeca a letra do seu unico documento
normativo pede `obsidian/brain/REGISTRY.md`, recebe arquivo inexistente, e a leitura correta do
proprio papel e que a referencia esta **nao resolvida** — o que §5 manda tratar como bloqueio de
montagem. A norma manda bloquear exatamente a montagem que o codigo faz passar.

**O codigo ja foi consertado; a norma nao.** `RAIZES_LEGADAS = ["legacy/", "obsidian/"]`
(`montar-contexto.js:139`) aceita os dois prefixos, com comentario que cita `OP-170`. Ou seja: o
conserto de 2026-08-18 tocou a ferramenta e parou ali. O resultado e a divergencia que
`validateNormVsCode` existe para pegar em outras enumeracoes — norma e codigo discordando sobre o
mesmo fato — so que aqui ela esta no documento que o fluxo declara ser a unica fonte.

**O que se perde ao nao fazer.** O modo de falha e o mesmo que `OP-233` descreve e nomeia bem:
silencioso e assinado. Nao ha nada malformado, o preflight passa (`npm run research:preflight`,
2918 documentos, zero erro, rodado nesta rodada), e o unico agente que nota e o que ja sabia do
rename. A diferenca e que aqui a fonte do erro e **corrigivel de vez**, e cada rodada que passa
acrescenta bundles a lista de seis.

## Custo estimado

Baixo, e separavel em duas metades independentes:

1. **9 ocorrencias em 7 documentos vivos** — troca de `obsidian/` por `legacy/`, com a ressalva de
   que a mencao ao prefixo antigo deve **permanecer** onde o texto explica o rename (o proprio
   `montador-contexto.md` §1 ganha, em vez de perder, se disser "`legacy/` (ate 2026-08-18,
   `obsidian/`)"). Nao e `sed` cego: e edicao de norma, e cada uma tem de continuar verdadeira.
2. **`montar-contexto.js:397`** — uma string. O caminho certo nao e literal: a mensagem deveria
   nomear o portador de nucleo pelo caminho que a montagem de fato congelou, que ja esta em
   `sources.resolved`.

O que a encarece: nada tecnico. O que ela exige e que quem edite tenha autoridade sobre norma — o
montador nao tem (papel §6), e por isso isto vai ao `diretor` em vez de ser consertado na rodada em
que foi medido.

## Critério de morte

A tarefa derivada falha se, apos o conserto:

- `grep -rn "obsidian/" research/governanca/` devolver alguma ocorrencia que **nao** esteja dentro
  de uma frase que explique o rename — isto e, alguma que ainda funcione como instrucao de destino;
- ou um bundle montado depois do conserto ainda contiver a string `obsidian/brain/REGISTRY.md` na
  tabela de Exclusoes do seu `prova-contexto.md`.

A segunda metade e verificavel montando qualquer tarefa com `--entities <claim fora de
propriedade.md>` e lendo a tabela gerada.

## Busca de duplicata

Buscado por termo exato, nao por tema:

- `grep -rl "obsidian/" research/governanca/` — as 7 vivas da tabela, mais
  `montador-contexto.log.md` (historico companheiro, fora de escopo por `AGENTS.md` 2.4);
- `grep -n "papeis\|papel\|montar-contexto\|entidade-nucleo"` sobre `OP-170` e `OP-233`, as duas
  oportunidades abertas do rename.

**`OP-170`** (`papel_alvo: diretor`) e a geral do rename e mede *"700 erros no validador, e o gate
esta quebrado"*. Essa medicao esta **contestada** por `OP-186`, que le preflight passando com zero
erro — e passa hoje, com 2918 documentos. `OP-170` nao mede documento vivo de governanca nem a
linha 397.

**`OP-233`** (`papel_alvo: montador-contexto`) e a mais proxima e **nao cobre isto**: o seu universo
medido e `research/tarefas/*/tarefa.md` (20 de 21 tarefas vivas), 24 pareceres e 84 arquivos de
entrega — todos registro datado. O seu argumento explicito e que esses documentos nao podem ser
reescritos. Os 7 documentos desta oportunidade sao norma `ativo`, reescrevivel, e a linha 397 e
geracao nova, nao residuo. As duas se compoem: consertar `OP-279` reduz o universo que `OP-233`
tem de paliar.

Nao proponho encerrar `OP-170` nem `OP-233` — nao e deste papel.

## Decisão

**Encerrada em 2026-08-24 pelo planejador.** A varredura
`rg -n "obsidian/"` nos sete documentos vivos citados e em `montar-contexto.js` nao encontra
mais os seis roteamentos mortos nem a mensagem gerada que apontava o executor ao REGISTRY
inexistente. As ocorrencias restantes ficam somente em `montador-contexto.md` e
`montar-contexto.js`, onde documentam e implementam a compatibilidade deliberada com bundles
historicos; caminhos novos usam `legacy/`.
