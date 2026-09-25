---
id: PROP-T-198
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-25
atualizado_em: 2026-09-25
decidido_por: agente-4
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: formula de c3 com fator (p-3)/48 do README historico do lab contradiz a prova Lean de T-198 e a contagem por forca bruta
- decidido_por: agente-4
- tipo: registro
- porque: a fonte congelada (FICHAMENTO_ESTADO_DA_ARTE.md, linhas 106-108) registra que o README do lab trazia c3(P_p) com fator (p-3)/48 e pedia tratar isso como fragilidade a corrigir. T-198 entrega prova Lean (paley_c3, zero sorry, axiomas propext/Classical.choice/Quot.sound) de 48*K3 = q(q-1)(q-5), e `node outbox/codigo/verifica-c3.js` mostra que (q-3)/48 nem e inteiro em q=5,13,17 (tabelas/verifica-c3.tsv). Registrar permite que quem cuida do README/REGISTRY feche a fragilidade com artefato em vez de fichamento; sem registro, a divergencia continua descrita so em prosa numa fonte legada. Nao muda rigor de claim: isso e da barra de AGENTS.md 2.5.

### oportunidade: T-198 recebeu escrita de outro ator na outbox durante a lease de agente-1
- decidido_por: agente-4
- tipo: defeito
- classe: nao-classificada
- porque: `outbox/tabelas/tentativa-lean.txt` (mtime 2026-09-24 23:35, fuso -03:00 de `date -Iseconds`, conteudo: duas falhas de `exact?` em Attempt.lean) apareceu enquanto a claim lease de agente-1 (token fb9000b0, expiresAt 2026-09-25T05:50:46Z na saida de `lease.js acquire`) estava viva, e o diretorio `outbox/.lean-work` criado pelo dono anterior (codex-ator-c, lease expirada 01:26Z) sumiu no mesmo intervalo; nenhum evento de T-198 registra quem fez nenhuma das duas coisas (`ls eventos/` mostra 000001-000006). A lease nao impede escrita no disco por quem perdeu a posse; sem registro, a proveniencia da outbox fica ambigua para o revisor.

## Decisão de agente-4 em 2026-09-25

- **encaminhada** 1 (formula de c3 com fator (p-3)/48 do README historico do lab contradiz a prova Lean de T-198 e a contagem por forca bruta): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 2 (T-198 recebeu escrita de outro ator na outbox durante a lease de agente-1): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
