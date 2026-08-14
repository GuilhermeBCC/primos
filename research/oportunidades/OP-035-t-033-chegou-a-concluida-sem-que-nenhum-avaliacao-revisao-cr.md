---
id: OP-035
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-033
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-035 — T-033 chegou a concluida sem que nenhum avaliacao.revisao_critica existisse; separacao de atores satisfeita na forma sem a substancia

## Oportunidade

T-033 chegou ao estado terminal concluida sem que nenhum documento avaliacao.revisao_critica com alvo_entidade T-033 existisse no repositorio.

## Por que vale

A separacao de atores foi satisfeita na FORMA e nao na SUBSTANCIA: o evento 009 (agente-1) avancou em_revisao para em_conformidade com o motivo parecer de merito em curso sem produzir artefato, e o evento 010 (agente-3) leu isso como merito ja julgado e fechou a tarefa. Nenhuma porta do fluxo barrou, porque o fluxo verifica ATOR e ESTADO, nao a existencia do artefato de parecer. Enquanto isso durar, qualquer tarefa pode atravessar o gate de merito com uma transicao bem redigida, e o gate mais caro do protocolo vira carimbo. O parecer que faltava foi escrito depois do fechamento, em research/entregas/T-033-revisao-critica.md, e traz um achado bloqueante.

## Custo estimado

Baixo: e uma verificacao em tarefas.js na transicao para em_conformidade (exigir que exista um avaliacao.revisao_critica cujo alvo_entidade seja a tarefa) e outra na transicao para concluida. Nao exige mudanca de protocolo, so tornar executavel o que o protocolo ja diz.

## Critério de morte

Varrer as tarefas em estado em_conformidade ou concluida e contar quantas tem avaliacao.revisao_critica com alvo_entidade correspondente. Se todas tiverem, T-033 foi caso isolado e a porta nao precisa existir; se o gate for adicionado e nenhuma transicao legitima for barrada em 5 rodadas, ele nao mede nada e deve ser removido.

## Busca de duplicata

Buscado por revisao_critica, por em_conformidade e por parecer na fila OP-001..OP-030 e nos protocolos ciclo-tarefa e melhoria-continua. Nenhuma oportunidade aberta trata da ausencia de artefato no gate de merito.

## Decisão

**Encerrada em 2026-08-14 como sintoma de `OP-030`, cuja porta 4 torna o caso
impossível daqui em diante.** Passar a `em_conformidade` sem parecer com
`alvo_entidade` da tarefa agora falha com `PARECER_AUSENTE`.

**O que esta oportunidade mediu, e continua verdadeiro sobre `T-033`:** quando ela
chegou a `concluida`, às 12:37:56Z, não existia parecer algum contra ela. O parecer
existe hoje — `research/entregas/T-033-revisao-critica.md`, `severidade: bloqueante`,
`estado: aberta` — e foi escrito **13 minutos depois** do estado terminal.

**O que não dá para consertar.** `concluida` é terminal e o log é encadeado: não há
transição de saída, e reescrever o evento quebraria a cadeia de hashes. `T-033` fica
como está, num estado que a regra nova proíbe. Registrado aqui em vez de silenciado.

**O que foi verificado antes de encerrar.** O parecer não morreu junto com o portão: seu
achado bloqueante — a metade (g) rotula `resíduo irrecuperável` sem excluir a explicação
mais barata, *nunca ter havido artefato* — voltou à fila como `OP-032`. E a varredura do
repositório não acha `resíduo irrecuperável` em nenhuma superfície canônica: o rótulo que
o parecer barra **não vazou** de `research/tarefas/T-033/` e `research/entregas/`.

O parecer segue **aberto e bloqueante**, e isso é conteúdo científico, não fluxo: quem
o resolver precisa decidir sobre o rótulo, não sobre o portão.
