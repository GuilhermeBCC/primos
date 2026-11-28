---
id: OP-005
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
estado: encerrada
origem: piloto de migracao CTB, 05/ago
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# OP-005 — passo 3 da migracao pede comparar campos que o passo 2 nao pode criar

## Oportunidade

O protocolo de migração de entidade tem uma **dependência circular** que trava a fase
`validada` de tudo que não seja claim do registro.

## Por que vale

O passo 3 manda *"comparar enunciado, estado, rigor, evidências, retratações, relações e
hashes"*. O passo 2 prepara o equivalente sob a regra de que **conversão lexical não altera
estado epistemológico** — logo a preparação não atribui rigor nem estado.

Não há o que comparar nesses eixos. O passo 3 pressupõe campos que o passo 2 tem proibição
de criar.

Para **claims** o problema não aparece: `prepare-claim` exige que o revisor forneça
`tipo_enunciado`, `rigor`, `originalidade` e modos de sustentação, e o sistema não inventa.
Para o resto da camada — notas, relatórios, propostas, red teams — **esse canal não existe**.

Medido no piloto: 5 entidades da linhagem `crivo_tensorial_bridge` foram preparadas com
corpo idêntico byte a byte e digests conferidos, e **nenhuma pode ir a `validada`** por este
motivo. Não é caso de borda: é toda entidade não-claim.

## Custo estimado

Baixo, e a saída já foi exercitada no piloto. A distinção que desfaz o nó é entre
**transcrever** e **atribuir**:

- *transcrever* o status que o original declara é relato verificável — o bloco de
  proveniência de cada documento preparado cita literalmente o que o legado diz de si;
- *atribuir* rigor canônico é julgamento, e continua sendo ato do revisor no passo 5.

Com isso o passo 3 fica comparável em dois eixos mecânicos — corpo idêntico e transcrição
fiel — sem que a preparação classifique nada.

Falta a norma dizer isso. Hoje ela não distingue os dois verbos, e é a ausência dessa
distinção que produz o travamento.

## Busca de duplicata

Buscado por `migracao`, `preparada`, `validada` e `transcrever` em `research/`:
`migracao-entidade.md` e `CRITERIOS-DE-ACEITACAO.md` tratam do fluxo mas nenhum registra o
conflito; nenhuma oportunidade anterior sobre o tema. `OP-001` a `OP-004` são de outros
assuntos.

## Decisão

**Aceita pelo dono em 2026-08-10**, em conversa, com instrução de resolver e seguir para
`validada`.

**Resolvida em** [[research/governanca/FLUXO.md]] §11 (antes `protocolos/migracao-entidade.md`, commit 348f3182), que passou a
distinguir os dois verbos e a declarar o que cada fase exige:

- a preparação **transcreve** o que o legado declara, em bloco delimitado com origem e
  digest, e **não** atribui campo epistemológico;
- `validada` certifica **fidelidade** — pergunta mecânica, decidível por digest;
- `migrada` exige **classificação canônica atribuída por revisor**, porque fonte
  autoritativa que contém enunciado precisa satisfazer o schema da sua classe.

O corte é entre fidelidade e autoridade. Com ele, entidade não-claim deixa de ficar travada:
pode permanecer em `validada` indefinidamente, com o legado ainda autoritativo e a cópia
provada fiel, até haver revisor.
