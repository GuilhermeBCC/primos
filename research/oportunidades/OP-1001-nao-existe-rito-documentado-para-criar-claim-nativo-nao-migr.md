---
id: OP-1001
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-299 (RC-T-299)
papel_alvo: planejador
criado_em: 2026-11-24
atualizado_em: 2026-11-25
---

# OP-1001 — Nao existe rito documentado para criar claim nativo (nao migrado do legado) em research/evidencias/brain/; a forma fechada de P-007 nao tem por onde passar a barra

## Oportunidade

A criacao de um claim nativo (sem origem legada) em research/evidencias/brain/ nao tem rito documentado: o unico rito escrito de entrada ali e a migracao de entidade legada, que exige linha em propriedade.md e entrada no REGISTRY legado.

## Por que vale

T-299 entregou o rascunho de dossie da forma fechada de P-007 com o campo alvo em branco porque nao ha rito para atribuir ID e pasta a um claim novo; sem ele a barra de AGENTS 2.5 nao tem onde terminar para qualquer resultado nascido apos a migracao. Decidir qual raiz e qual ID e do dono ou do arquiteto. Fonte: RC-T-299 (medicao reproduzida pelo critico) e research/tarefas/T-299/outbox/propostas.md.

## Custo estimado

Baixo para decidir e escrever um protocolo curto; medio se exigir ferramenta. Nao cria plataforma (DEC-012): e uma lacuna de norma que bloqueia promocao de pesquisa.

## Critério de morte

Morre se existir protocolo ou ferramenta que crie claim sem origem legada e que as varreduras abaixo nao tenham visto (por exemplo sob outro nome), ou se o dono declarar que claim novo so nasce por migracao.

## Busca de duplicata

Motor git 2.47.1.windows.2. git ls-files research/governanca research/migracao/propriedade.md research/MANIFESTO.md research/ferramentas research/schemas research/taxonomia: 150 arquivos. git grep -n -E 'nativ[oa]s?' sobre research/governanca, propriedade.md e MANIFESTO.md: 14 acertos, todos alternativ* ou inativa, zero 'nativo'. git grep por 'claim novo|criar claim|novo claim|entidade nova' acha so revisor-integrador.md:301 e relacoes.md:34, irrelevantes. ls research/evidencias/brain: 76 pastas C-* e 13 R-*, ultima C-112. Controle positivo: a varredura 'nativ' reencontra 'alternativo' em DEC-006.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
