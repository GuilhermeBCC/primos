---
id: PROP-T-300
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-24
atualizado_em: 2026-11-24
decidido_por: critico-t300
decididas: 6
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### tarefa: Instalar o protocolo claim-nativo e os dois diffs de ferramenta
- decidido_por: critico-t300
- objetivo: o integrador instala `outbox/tabelas/claim-nativo.proposto.txt` como `research/governanca/protocolos/claim-nativo.md` (com `.log.md`), aplica `projetar.diff.txt` e, se decidir, `guardas-superficie.diff.txt` mais `teste-claims-nativos.js` em `research/testes/`, e `npm run research:preflight` e `npm test` passam.
- morte: falha se, depois de aplicar, `npm run research:preflight` reprova por algo que o diff introduziu, ou se a suíte de `guardas-superficie.test.js` perde um teste que passava no original.
- classe: plataforma
- papel: agente-cientifico
- porque: sem o conserto de `projetar.js` o primeiro claim nativo derruba `npm run research:project` (medido: TypeError em `renderHtml`); sem o protocolo, OP-1001 continua aberta. Alterar protocolo é nível 2 (DEC-010): exige três atores.

### tarefa: Criar C-113 pelo rito claim-nativo a partir de T-299
- decidido_por: critico-t300
- objetivo: criar `research/evidencias/brain/C-113/` a partir de `research/tarefas/T-299/outbox/evidencia.md`, seguindo o protocolo instalado, com `estado_documental: rascunho` por ser R2, e `npm run research:preflight` verde.
- morte: falha se, na criação, qualquer das quatro condições não reconferir (script de T-299 com digest diferente, parecer bloqueante aberto contra T-299/T-288/T-298/T-291/OP-981/C-091, ator repetido) ou se o ID C-113 já estiver ocupado.
- classe: plataforma
- papel: agente-cientifico
- porque: é o ato separado que a ordem do arquiteto deixou para depois do rito; os consertos de `RC-T-299` achados 1 e 2 (em `prova.md`) seguem vinculantes e exigem nova entrega ou errata, não edição no dossiê.

### oportunidade: validar.js nao confere wikilink do front matter
- decidido_por: critico-t300
- tipo: defeito
- classe: nao-classificada
- porque: o caso C do ensaio passou pela parte de `alvo` com `[[A-A-DEFINIR-PELO-REVISOR-INTEGRADOR]]`; só reprovou pelo histórico. `validar.js` é nível 3, então o conserto é caro; a guarda (d) cobre só nativo. Sem isso, `alvo` quebrado em qualquer dossiê passa.

### oportunidade: projetar.js imprime "null" para claim so_research
- decidido_por: critico-t300
- tipo: defeito
- classe: nao-classificada
- porque: com o conserto de uma linha o HTML aceita `text: null`, mas `renderIndex` (linha 529) e a coluna de estado do HTML ainda mostram `null`; cosmético, mas é o que o leitor vê para o primeiro nativo.

### oportunidade: R2 so entra como rascunho
- decidido_por: critico-t300
- tipo: registro
- porque: pelo piso de `revisor-integrador.md` §5 a barra de T-299 (R2) termina em dossiê `rascunho`, não ativo. O dono ou o arquiteto podem querer um caminho para R3 (reprodução independente do passo de Sander) antes de tratar P-007 como claim; isso é decisão fora desta tarefa.

### oportunidade: retratacao de claim nativo sem rito
- decidido_por: critico-t300
- tipo: pesquisa
- porque: `migracao-entidade.md` e o protocolo novo não dizem como um claim nativo é retratado; o §10 do protocolo só remete à barra do §2.5.

## Decisão de critico-t300 em 2026-11-24

- **encaminhada** 3 (validar.js nao confere wikilink do front matter): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 4 (projetar.js imprime "null" para claim so_research): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 5 (R2 so entra como rascunho): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 6 (retratacao de claim nativo sem rito): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
- **recusada** 1 (Instalar o protocolo claim-nativo e os dois diffs de ferramenta): nao selecionada pelo revisor
- **recusada** 2 (Criar C-113 pelo rito claim-nativo a partir de T-299): nao selecionada pelo revisor
