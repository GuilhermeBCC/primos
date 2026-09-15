---
id: OP-603
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-150 (parecer de merito, agente-1) — proposta 3 do executor, confirmada
papel_alvo: agente-cientifico
criado_em: 2026-09-04
atualizado_em: 2026-09-14
---

# OP-603 — benchmark-busca-contexto.js chama spawnSync("rg") e nao ha binario rg nesta maquina: executar() lanca com status null (ENOENT)

## Oportunidade

`research/ferramentas/benchmark-busca-contexto.js` mede a rota `grep` do placar de metodos
chamando `spawnSync("rg", [...])` por dentro de `executar()`. Nesta maquina **nao existe binario
`rg`**: `spawnSync("rg")` devolve `ENOENT` e `status: null`, e `executar()` (linhas 124-130) lanca
sempre que o status nao e `0` nem `1`. Logo a rota `grep guiado` do benchmark nao roda aqui, e o
placar que ela produziu nao e reproduzivel nesta maquina.

## Por que vale

**Medido nesta rodada, pelos dois caminhos** (`T-150`, RC-T-150 item 2 de *O que nao caiu*):

| sonda | resultado |
|---|---|
| `rg --version` no shell interativo do agente | `ripgrep 14.1.1 (rev 83c373b274)` |
| `spawnSync("rg", ["--version"])` de Node | **`ENOENT`** (`status: null`) |
| `bash -c 'which rg'` | `which: no rg in (PATH)` |
| `bash -c` / `bash -lc` / `bash -ic` + `type rg` | `type: rg: not found` nos tres |
| `type rg` no shell do agente | `rg is a function` — despacha `ARGV0=rg "$CLAUDE_CODE_EXECPATH"` |

O `rg` que responde e uma **funcao de shell injetada pelo harness**, que executa o binario do
Claude Code (`.../claude-code/2.1.260/claude.exe`) com `ARGV0=rg`. Ela existe so no shell
interativo do agente: nem um `bash` nao interativo lancado de Node a enxerga.

**O que se perde ao nao fazer.** Os numeros de `.rag/benchmark-comparativo.md` e de
`.rag/benchmark-contexto-ponta-a-ponta.md` sao base de decisao de `T-151` (o placar dos nove
metodos, e o resultado de que o vencedor e o hibrido `RAG + grep local`). Se metade do hibrido nao
roda mais nesta maquina, o placar nao e reconferivel aqui, e afirmacao apoiada nele fica sem
lastro local.

**Isto e leitura de codigo somada a medicao de sonda, nao execucao do benchmark**, e fica
declarado assim: o benchmark leva minutos e depende do Ollama; ninguem o rodou nesta rodada.

**Conserto pronto e conhecido.** `busca-literal.js` (`T-150`) ja resolve motor em tres degraus
declarados — `rg` binario no PATH, `rg` do harness por `ARGV0`, varredor em Node puro — e nomeia
no resultado qual respondeu. **Atencao ao sequenciamento:** `RC-T-150` e bloqueante, e esse modulo
nao deve ser promovido antes de os achados 1 e 2 caírem.

## Custo estimado

**Baixo para a deteccao, medio para o conserto.** Confirmar custa uma sonda (segundos). Consertar
e trocar a chamada crua por resolucao de motor com rota de reserva, e o codigo de referencia ja
existe. O que a torna cara: reexecutar os dois benchmarks para reemitir o placar depende do Ollama
e leva minutos, e a comparacao so vale se as duas rotas rodarem na mesma maquina.

## Critério de morte

A tarefa derivada **falha** se:

1. `spawnSync("rg", ["--version"])` de Node devolver `status: 0` nesta maquina — isto e, se existir
   binario `rg` alcancavel por script, a premissa cai; ou
2. `benchmark-busca-contexto.js` rodar ate o fim sem lancar, com a rota `grep` produzindo linhas —
   o defeito nao reproduz na execucao real, e a leitura de codigo estava errada; ou
3. depois do conserto, a rota `grep` do benchmark produzir posicoes materialmente diferentes das
   publicadas em `.rag/benchmark-comparativo.md` **por causa do motor** e nao do corpus, o que
   invalidaria a comparacao em vez de restaura-la.

## Busca de duplicata

Buscado com `rg` em `research/oportunidades/` por `rg |ripgrep|ENOENT|spawnSync|benchmark-busca`:
nenhuma oportunidade cobre a indisponibilidade do binario `rg` para scripts. `OP-602` trata da
cobertura da busca semantica (0,7% do repositorio), objeto vizinho e distinto. **Nao ha
duplicata.**

## Decisão

### Revalidação local — 2026-09-14

O primeiro critério de morte foi satisfeito no ambiente atual. Comando executado:

```powershell
node -e 'const {spawnSync}=require("node:child_process");const r=spawnSync("rg",["--version"],{encoding:"utf8",windowsHide:true});console.log(JSON.stringify({status:r.status,error:r.error?.code,stdout:r.stdout,stderr:r.stderr}));'
Get-Command rg | Select-Object CommandType,Source
```

A sonda Node devolveu `status: 0`, sem erro, `stderr` vazio e
`ripgrep 15.2.0 (rev e89fff89ac)`. A resolução do PowerShell devolveu
`CommandType: Application` e o executável
`C:/Users/guilh/AppData/Local/OpenAI/Codex/bin/116cfc4fd47f015a/rg.exe`.
Portanto, aqui a chamada direta de Node não depende da função de shell que
motivou o relato de T-150. O registro histórico acima continua válido para o
ambiente em que foi medido; não é reescrito como diagnóstico falso.

Encerramento limitado à indisponibilidade local descrita neste item, pela
condição 1 que ele próprio fixou. Não houve alteração de código, reexecução
dos benchmarks dependentes de Ollama nem validação de seus placares antigos.
Também não se afirma portabilidade para uma máquina futura sem `rg` no PATH.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
