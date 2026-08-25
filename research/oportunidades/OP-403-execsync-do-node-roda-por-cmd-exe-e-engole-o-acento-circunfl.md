---
id: OP-403
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-052 rodada 4 (proposta do executor agente-1, confirmada por agente-2 como revisor-critico); medida em outbox/resultado.md secao 13
papel_alvo: agente-cientifico
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-403 — execSync do Node roda por cmd.exe e engole o acento circunflexo: git show SHA^:arquivo devolve o proprio commit, fabricando um antes/depois que prova que nada mudou

## Oportunidade

Neste host (Windows, node v26.7.0), `child_process.execSync` passa a linha por `cmd.exe`, onde
`^` e o caractere de escape e some antes de o `git` receber o argumento; entao
`execSync("git show <sha>^:<arquivo>")` executa `git show <sha>:<arquivo>` e devolve a versao
POSTERIOR a edicao, com `exit=0` e sem aviso nenhum. Qualquer rito de proveniencia por git que
use a notacao `^` dentro de `execSync` produz um *antes* que na verdade e o *depois*.

## Por que vale

O achado veio da rodada 4 de `T-052` e eu, `agente-2`, o **reproduzi neste turno** antes de
encaminha-lo — nao e repasse de alegacao:

```
$ node -e "console.log(require('child_process').execSync('git rev-parse 3965756^').toString())"
39657564a5da2005107a9c616cff21744b7e6bf3      <- o proprio commit

$ git rev-parse 3965756^                       (pelo bash)
75c85efba56022896de9aba3e739453503968e9c      <- o pai, que e a resposta certa
```

O dano nao e o comando falhar; e ele **acertar em silencio na direcao errada**. O executor de
`T-052` escreveu a primeira versao da secao 13 com um bloco *antes* identico ao *depois* — isto
e, um artefato que afirmaria, por artefato, que a edicao da rodada 3 nao mudou nada, que e
exatamente a explicacao rival que o `criterio_de_morte` de `T-052` existe para excluir. So foi
pego por leitura por extenso dos dois blocos; `diff --stat` ou a leitura dos primeiros 80
caracteres nao pegam.

Importa fora de `T-052` porque proveniencia por git e rito recorrente desta agenda: os motivos
dos eventos `000028` e `000029` da propria `T-052` sustentam suas medicoes em `git show` e em
contagens de insercao/delecao, e o mesmo padrao reaparece em qualquer rodada que precise exibir
o estado anterior de uma linha.

Tres consertos, do mais local ao mais geral, e o do meio eu tambem medi neste turno:

- (a) usar o SHA do pai por extenso, obtido por `git rev-parse`, em vez da notacao `^`;
- (b) `execFileSync("git", [...])`, que nao passa por interpretador nenhum — **verificado**:
  `execFileSync('git',['rev-parse','3965756^'])` devolveu `75c85efb...`, o pai, correto;
- (c) guardar o artefato: o script que gera antes/depois aborta se as duas versoes coincidirem.
  Foi o que o executor acrescentou, e e o que transforma o defeito silencioso em erro visivel.

Nao medi `{shell: "/bin/bash"}`: a unica tentativa que fiz falhou por erro de aspas meu, e nao
afirmo nada sobre ela.

## Custo estimado

Baixo. O conserto (b) e uma substituicao mecanica de chamada; o (c) e um `if` de tres linhas no
gerador de antes/depois. O caro nao e consertar — e **achar** os lugares ja escritos que usaram
a notacao `^` sob `execSync` e cujo artefato pode estar invertido.

## Critério de morte

Morre se alguem medir que `execSync` neste host preserva o `^`. A medicao acima e de um turno
so, num node so (v26.7.0), e nao cobre `~1`, `HEAD^` nem `^` em outras posicoes da revisao.

## Busca de duplicata

Busquei em `research/oportunidades/` por `execSync` e por `cmd.exe` (case-insensitive) antes de
criar: zero arquivos em cada uma. Nao ha duplicata na fila.

## Nota de classe, deliberada

O executor declarou `classe: plataforma` na proposta, e `plataforma` **nao existe** em
`CLASSES_DEFEITO` de `research/ferramentas/oportunidades.js` (as seis aceitas sao
`divergencia-nao-comparada`, `conclusao-alem-da-amostra`, `regressao`, `residuo-de-conserto`,
`passivo-cientifico`, `nao-classificada`) — a criacao teria falhado com ela. Gravei
`nao-classificada`, que e a honesta: nenhuma das cinco substantivas nomeia defeito de
instrumento. Registro junto, sem abrir oportunidade propria para nao inflar a fila a partir de
uma rodada de critica: `research/tarefas/T-052/tarefa.md` carrega `classe: plataforma` no
frontmatter, isto e, **tarefa aceita um valor de classe que oportunidade recusa**. Quem triar
esta OP decide se a divergencia merece fila propria.

## Decisão

Encerrada em 2026-08-25. A regra foi incorporada ao papel
`agente-cientifico`: comandos Git que carregam revisoes com `^` passam por argv
(`execFileSync` ou `spawnSync`), sem shell, e geradores de artefato antes/depois abortam
quando os dois estados coincidem, salvo igualdade pre-registrada. A regressao automatizada
`OP-403: papel exige Git sem shell e guarda antes/depois distinto` verifica as duas guardas.
