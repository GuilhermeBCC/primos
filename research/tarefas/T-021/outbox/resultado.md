---
id: T-021-RESULTADO
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
tarefa_id: T-021
lab: LAB-CURVAS-ELIPTICAS-SCHOOF
classe: migracao
ator: agente-2
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# T-021 — Migrar a linhagem `curvas_elipticas_schoof`

## O que foi feito

Os **13** documentos científicos do lab marcados `migrar=sim` no inventário
`research/migracao/inventario-bruto/labs-curvas-schoof.jsonl` foram preparados para a fase
`preparada` e estão em `outbox/linhagens/ces/`, com corpo verbatim, digest da origem
registrado e nenhum campo epistemológico atribuído.

Os **2** marcados `talvez` não foram preparados: dependem de decisão do dono, e a ferramenta
filtra por `migrar === "sim"` — a exclusão é dela, não de julgamento meu.

Este é o **ato 1 de 2**. Nada foi escrito na superfície canônica: `research/linhagens/ces/`
não existe e `research/migracao/propriedade.md` não tem nenhuma linha `CES-`. O pedido de
integração está em `outbox/propriedade-pendente.md`.

## Entregas na outbox

| arquivo | o que é |
|---|---|
| `linhagens/ces/CES-*.md` (13) | documentos preparados, corpo verbatim, com `.log.md` de histórico ao lado |
| `propriedade-pendente.md` | pedido de integração: entidade, destino canônico pretendido e a linha de propriedade a aplicar |
| `auditoria-fidelidade-ces.md` | auditoria de fidelidade, arquivo a arquivo, com os 6 critérios e o conflito de destino |
| `resultado.md` | este documento |

## Critérios de aceitação — todos verificados, 13/13

Conferência **independente da ferramenta**: o script de auditoria releu origem e destino do
disco e refez os digests, em vez de confiar na asserção interna do `preparar-linhagem.js`.

1. corpo verbatim (`dest.endsWith(orig)`), arquivo a arquivo — **13/13**;
2. digest SHA-256 da origem registrado e conferido contra a origem hoje — **13/13**;
3. nenhum ID histórico renumerado (21 ocorrências de `C-/R-/N-/OP-…` em 4 documentos,
   conjuntos idênticos entre origem e destino) — **13/13**;
4. nenhum campo epistemológico no front matter — **13/13, zero campo extra**;
5. nenhuma escrita em `obsidian/` — as 15 origens conferem byte a byte com as cópias
   congeladas do bundle, e `git status` não mostra nenhuma alteração sob `obsidian/`;
6. escrita restrita à allowlist de `bundle/outbox/MANIFESTO.md` — **13/13**.

Detalhe por arquivo, com digests e tamanhos, em `auditoria-fidelidade-ces.md`.

## Conflito registrado — não silenciado

As instruções pedem *"auditoria registrada em `research/migracao/auditorias/`"*, caminho
**fora da outbox**. Nenhum papel do fluxo escreve fora da própria outbox, e o critério ao lado
proíbe exatamente isso. Os dois critérios não podem ser satisfeitos ao mesmo tempo por este
papel.

A auditoria ficou em `outbox/auditoria-fidelidade-ces.md`, que está na allowlist do bundle;
movê-la para `research/migracao/auditorias/` é ato do `revisor-integrador`, no mesmo segundo
ato em que ele aplica a linhagem.

`agente-1` já havia registrado este mesmo conflito ao congelar o bundle (evento 000004). É a
segunda vez que ele aparece na mesma tarefa — o defeito parece estar no gerador de tarefas de
migração, que escreve um critério que o papel executor não pode cumprir, e não na execução.

## O que esta entrega não afirma

Não afirma correção do conteúdo científico, não promove nem rebaixa claim, e não avança para
`validada` nem para `migrada`. O corpo cita `C-106`, `C-108`, `R-09`, `R-10` e outros
exatamente como o legado os cita, e citar não é endossar. O legado continua autoritativo até
a fase `migrada`, que exige classificação canônica por revisor e decisão do dono.

## Próximo ato — `revisor-integrador`, ator distinto de `agente-2`

```
node research/ferramentas/preparar-linhagem.js aplicar \
  --outbox research/tarefas/T-021/outbox --ator <ele>
```

A reverificação de procedência contra o legado é dele: se algum digest declarado não bater com
a origem no momento da integração, o comando para antes de mover qualquer coisa.
