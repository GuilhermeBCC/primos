---
id: Z-027
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: lease.js
origem: T-134 (ordem de revisor-critico, agente-1, 2026-09-01)
ator_fechamento: agente-3
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Z-027 — createAtomic de lease.js:86-88 publica a lease em duas etapas e deixa janela de 0 byte, e despertar.js:1111 so roteia LOCK_BUSY para a proxima tarefa: LEASE_CORRUPT serve a ordem do degrau de veredito que outro ator ja detem, medido em T-134 com a lease de agente-2 viva ate 2026-09-01T13:17:57Z

## O que esta errado

`createAtomic` (`research/ferramentas/lease.js:86-88`) faz `openSync(file, "wx")` e so
depois `writeFileSync(fd, ...)`. O `wx` torna atomica a **criacao** — resolve a corrida
entre dois escritores —, mas nao a **publicacao do conteudo**: entre as duas chamadas o
arquivo existe no disco com 0 byte, e `readLease` sobre ele lanca
`LEASE_CORRUPT: Front matter ausente` (`lease.js:48`). O proprio corpo que a funcao grava
afirma *"Criada por aquisicao atomica"*, e a atomicidade que ele promete cobre so metade.
`renewLease` (`lease.js:147-153`) publica certo, por arquivo temporario mais `renameSync`;
a divergencia entre os dois caminhos e o residuo.

Reproducao determinista, nao depende de corrida: executa os dois passos de `createAtomic`
na ordem e le entre eles.

```js
const fs = require("fs"), path = require("path");
const LEASE = require("./research/ferramentas/lease.js");
const dir = fs.mkdtempSync(path.join(require("os").tmpdir(), "lease-"));
const file = path.join(dir, "lease.md");
const fd = fs.openSync(file, "wx", 0o600);          // passo 1 de createAtomic (lease.js:86)
console.log(fs.statSync(file).size);                 // -> 0
try { LEASE.readLease(dir); } catch (e) { console.log(e.code, e.message); }
fs.writeFileSync(fd, "...front matter valido...");   // passo 2 (lease.js:88)
fs.closeSync(fd);
```

Saida:

```json
{
  "arquivo_existe_apos_openSync": true,
  "tamanho_bytes_nesta_janela": 0,
  "leitura_na_janela": { "code": "LEASE_CORRUPT", "message": "Front matter ausente em <lease.md>" },
  "leitura_apos_write": "agente-2",
  "renew_usa_rename": true
}
```

O segundo defeito e o que transforma a janela em rodada perdida. Em
`research/ferramentas/despertar.js:1111`, **so** `LOCK_BUSY` leva ao caminho que pula para a
proxima tarefa; qualquer outro codigo — `LEASE_CORRUPT` incluido — cai em
`ordem.reserva_recusada = {...}; break;` (`despertar.js:1118-1119`) e **a ordem e servida
assim mesmo**, com o campo `porque` mandando transicionar.

Medido hoje, sem simulacao: as 12:18:27Z o despertar de `agente-1` devolveu a ordem de
`revisor-critico` de T-134 com

- `reserva_recusada: { codigo: "LEASE_CORRUPT", motivo: "Front matter ausente em ...\lease\veredito\em_revisao-2026-08-31T22-51-42-754Z\lease.md" }`
- `porque: "... O que falta e transicionar — 'em_conformidade' se a severidade permitir, ou 'bloqueada' ..."`

enquanto o arquivo apontado como corrompido estava **integro**, com front matter completo,
`owner: agente-2`, `criada_em: 2026-09-01T12:17:57.763Z`, `expira_em: 2026-09-01T13:17:57.763Z`.
A leitura do despertar caiu na janela de 0 byte da aquisicao de `agente-2`, ~30 s antes.
A concorrencia nao e hipotetica: `OP-552` registra a lease de T-120 nascendo
12:18:05.154Z para `agente-3`, ou seja, tres agendas adquirindo lease dentro do mesmo minuto.

**O que NAO acontece, e importa para a severidade:** a dupla transicao continua impossivel.
`exigirLeaseVereditoAtiva` (`research/ferramentas/tarefas.js:359-366`) le a lease de novo na
hora da transicao e recusa com `VERDICT_LEASE_REQUIRED` quem nao tem o token, e na janela de
0 byte ela falha fechado — `readLease` lanca em vez de devolver `null`. A garantia de
seguranca do T-033 esta de pe. O que quebra e a promessa de **vivacidade** de
`DESPERTAR.md` secao 2: *"enquanto a marca estiver viva, outro ator segue para a proxima
tarefa"*. Nessa janela ele nao segue: recebe uma ordem que nao pode cumprir, com instrucao
explicita para tentar um ato que o fluxo vai negar. Custo por ocorrencia: uma rodada de agente.

## O menor conserto

Dois atos, independentes, e o primeiro sozinho ja fecha a causa:

1. **`lease.js`** — publicar por rename, como `renewLease` ja faz. Em `createAtomic`,
   escrever o conteudo num temporario e so entao `renameSync` para `lease.md`. A exclusao
   mutua entre escritores continua vindo do `wx`, agora aplicado ao temporario ou preservada
   por `link`/`rename` que falhe com `EEXIST`; o leitor passa a ver ou nada, ou a lease
   inteira, nunca 0 byte.

2. **`despertar.js:1111`** — tratar `LEASE_CORRUPT` como `LOCK_BUSY` para efeito de
   roteamento (pular a tarefa e seguir a fila) em vez de servir a ordem. Ordem que o fluxo
   vai recusar nao deveria sair com `porque` mandando transicionar. Este ato e defesa em
   profundidade: mesmo com (1) feito, servir ordem sobre lease ilegivel continua errado.
