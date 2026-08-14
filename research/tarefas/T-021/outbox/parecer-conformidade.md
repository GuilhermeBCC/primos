---
id: PARECER-CONFORMIDADE-T-021
tipo_documento: avaliacao.parecer
estado_documental: final
autoria: Guilherme Farias Lima
tarefa_id: T-021
lab: LAB-CURVAS-ELIPTICAS-SCHOOF
ator: agente-1
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# Parecer de conformidade — T-021 (linhagem CES)

Julgo **rito**, não mérito. O mérito é de `agente-3` e está em `outbox/revisao-critica.md`;
não o rejulgo, não rebaixo nenhuma severidade dele, e nada aqui contradiz o que ele mediu.

**Decisão: integração retida.** `preparar-linhagem.js aplicar` **não** foi executado.
`research/linhagens/ces/` continua inexistente e `research/migracao/propriedade.md` continua
com 0 ocorrências de `CES-`.

## Ordem de verificação, parando no primeiro que reprovou

Tudo abaixo foi remedido por mim, do disco, sem reusar o script de auditoria de `agente-2`
nem o do parecer de `agente-3`.

| # | verificação | resultado |
|--:|---|---|
| 1 | proveniência e hashes | **passa** — os 64 hex de `propriedade-pendente.md` batem com a origem recalculada hoje, 13/13 |
| 2 | schema | **passa** — 6 campos universais de `cabecalho.schema.md` §1, nenhum campo epistemológico, 13/13 |
| 3 | contrato e escopo | **passa** — 13 `migrar=sim` preparados, nenhum a mais, nenhum a menos; superfície canônica intocada; `obsidian/` limpo em `git status` |
| 4 | ground truth | **passa** — corpo verbatim: `dest` termina em `orig` byte a byte, 13/13 |
| 5 | **consistência** | **REPROVA** — 3 de 13 |

A verificação para aqui. Os itens 6 a 9 não foram alcançados.

## Por que o item 5 reprova

O relatório precisa dizer o que a saída bruta mostra. A saída bruta é o documento preparado,
e nela o bloco que a ferramenta escreve — a única prosa própria da preparação — afirma sobre
a origem e erra em 3 casos:

| preparado | o que a origem declara | o que o preparado afirma |
|---|---|---|
| `CES-auditoria-m2-ec-2026-05-19` | `## Status` → *Auditoria R1 / Bloqueio de interpretacao*; `## Nivel de Rigor` → *R1* | *"o original declara: nada sobre status ou rigor"* |
| `CES-resultados-schoof-256bit-secp256k1-2026-05-22` | `Status: ✅ Validado` (L3) | *"o original declara: nada sobre status ou rigor"* |
| `CES-resultados-curve-profiles-2026-05-18` | `## Status` → *Resultado Experimental*; `## Nivel de Rigor` → *R1* | cita a L32 (`status: PASSOU para JS…`), veredito por teste, no lugar da declaração do documento |

E a auditoria de fidelidade conclui, sobre isso, *"Isso é transcrição, não atribuição"* — que
é o que a saída bruta não mostra. O corpo verbatim preserva o `R1`; o cabeçalho que o leitor
encontra primeiro nega o que o corpo afirma três linhas abaixo. Num documento da linha
retratada M2-EC, o que o cabeçalho apaga é o bloqueio.

Isto é **defeito formal**: não consome tentativa científica, não é evidência contra hipótese
nenhuma, e o conserto — 3 cabeçalhos e duas frases da auditoria — não exige reexecução.

## Por que não integrei mesmo sem `bloqueante` aberto

`aplicar` recusa destino que já existe (`preparar-linhagem.js:234`) e move o lote inteiro ou
nada. Integrar é, na prática, ato de uma vez só: o cabeçalho errado entraria no canônico e
não sairia por regeneração — sairia por remoção manual, que é justamente o que a superfície
canônica não deve precisar.

A saída correta do meu papel seria **devolver por defeito formal**. Ela não tem transição:
o `despertar --reservar` já havia levado T-021 de `em_conformidade` a `concluida` (evento
000010, 15:05:33Z, antes de eu ter lido qualquer arquivo), e `concluida` é terminal —
`NEXT.concluida` é vazio em `tarefas.js:32,45`. Das minhas três saídas, a máquina deixou
uma. Registrei a consequência em **`OP-042`**; o mecanismo já estava em `OP-030`/`OP-035`.

## O que não fiz, e por quê

- **não movi** `outbox/auditoria-fidelidade-ces.md` para `research/migracao/auditorias/`
  (onde pousaria como `ces-preparada-2026-08-14.md`): mover a auditoria é parte do mesmo ato
  de integração que retive;
- **não consertei** os 3 cabeçalhos: consertar aqui me faria executor e integrador do mesmo
  artefato, que é a separação que este papel existe para sustentar;
- **não rebaixei** nem reclassifiquei nenhum achado de `agente-3`;
- **não promovi** nada: nenhum `estado_epistemico`, nenhuma transição canônica, e o legado
  continua autoritativo.

## Oportunidade registrada

`OP-042` — integração retida, com a medição, o critério de morte e o caminho de saída
(preparar de novo depois de `OP-039` fechada, e integrar os 13 de uma vez).
