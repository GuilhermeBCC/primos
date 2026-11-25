---
id: PROP-T-300
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-24
atualizado_em: 2026-11-25
decidido_por: critico-t300
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### tarefa: Instalar no mesmo ato o protocolo claim-nativo, a guarda obrigatoria e o conserto de projetar.js
- decidido_por: critico-t300
- objetivo: o integrador instala `outbox/tabelas/claim-nativo.proposto.txt` como `research/governanca/protocolos/claim-nativo.md` (com `.log.md`), aplica `projetar.diff.txt` e `guardas-superficie.diff.txt`, move `teste-claims-nativos.js` para `research/testes/claims-nativos.test.js`, e `npm run research:preflight` e `npm test` passam.
- morte: falha se, depois de aplicar os dois diffs, `npm run research:preflight` reprova por algo que eles introduziram (a guarda acusar algum dos 76 dossiês legados reais), ou se `guardas-superficie.test.js` perder um teste que passava.
- classe: plataforma
- papel: agente-cientifico
- porque: protocolo sem a guarda é promessa sem código (o portão sozinho aceita nativo sem prova, caso F); a guarda sem protocolo não tem norma; sem o conserto de `projetar.js` o primeiro nativo derruba `npm run research:project`. Alterar protocolo é nível 2 (`PAPEIS.md` §7): exige três atores, e a instalação é um ato só (`revisor-integrador.md` §7).

### oportunidade: campos de proveniencia do claim nativo fora de research/schemas/
- decidido_por: critico-t300
- tipo: defeito
- classe: nao-classificada
- porque: `origem_claim`, `tarefa_origem`, `parecer_merito`, `conformidade_evento`, `ator_executor`, `ator_critico`, `ator_criacao` e `rascunho_sha256` só são lidos pela guarda de `guardas-superficie.js`; `research/schemas/evidencia.schema.md` não os declara. Sem o schema, quem ler o contrato não sabe que existem.

### oportunidade: a guarda de claim nativo nao detecta falsificacao coerente
- decidido_por: critico-t300
- tipo: registro
- porque: um evento `concluida` real de outra tarefa com `tarefa_id` editado, ou um parecer inventado com `alvo_entidade` certo, passa a guarda (limite declarado no §11 e em `resultado.md` §2(d)). Fechar exigiria conferir a cadeia de hash do evento (`tarefas.js verify`), que é custo maior e não foi medido.

> Já registradas pelo crítico e aceitas, **não repetidas aqui**: `OP-1002` (R2 pode ter dossiê-rascunho em `brain/`), `OP-1003` (retratação de claim nativo), `OP-1004` (`validar.js` não confere `alvo` do front matter), `OP-1005` (`projetar.js` imprime `null` para `so_research`).

### Nota sobre T-299
A proposta anterior de "criar C-113 a partir de T-299" **foi retirada**: o candidato é R2 e o rito (passo 4) o recusa. O destino de T-299 depende de `OP-1002` (abrir canal para R2) ou de levar a cadeia a R3 por reprodução independente; nenhuma das duas é decisão desta tarefa.

## Decisão de critico-t300 em 2026-11-24

- **encaminhada** 2 (campos de proveniencia do claim nativo fora de research/schemas/): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 3 (a guarda de claim nativo nao detecta falsificacao coerente): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **recusada** 1 (Instalar no mesmo ato o protocolo claim-nativo, a guarda obrigatoria e o conserto de projetar.js): nao selecionada pelo revisor
