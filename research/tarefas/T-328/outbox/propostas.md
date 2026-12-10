---
id: PROP-T-328
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-12-10
atualizado_em: 2026-12-10
decidido_por: sub-arq-g
decididas: 3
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

### oportunidade: 95 scripts de outbox/codigo citam fontes-legadas/ ou fontes-tNNN/ e pelo menos dois leem a arvore viva pelo nome antigo (T-228 conferir-oam.js l.25, T-237 aplicar-norma-t237.js l.77)
- decidido_por: sub-arq-g
- tipo: defeito
- classe: residuo-de-conserto
- porque: `git grep -l -E "fontes-(legadas|t[0-9]+)" -- ":(glob)research/tarefas/*/outbox/codigo/**"` = 95 arquivos (limite-compatibilidade.txt). A compatibilidade de T-328 vale para quem passa por lib/legado.js; script que monta `path.join(raiz, "fontes-t225", ...)` sobre a arvore viva deixa de achar o arquivo depois do movimento, e a condicao 1 da barra (artefato regeneravel) cita esses comandos. Ganho: lista dos que leem a arvore viva (vs. bundle/copia) e errata datada ao lado, sem reescrever o script. Perda ao nao fazer: regeneracao falha em silencio de ENOENT.

### oportunidade: testes que copiam research/ferramentas para raiz temporaria quebram a cada dependencia nova de lib/
- decidido_por: sub-arq-g
- tipo: defeito
- classe: regressao
- porque: ao acrescentar `require("../../lib/legado.js")` em propriedade.js/validar.js, `arvoreExecutavel` de catraca-normativa.test.js (T-177 e2e) e as copias isoladas de frente-cientifica.test.js passaram a falhar com MODULE_NOT_FOUND (visto vermelho no ensaio de T-328, tabelas/depois-npmtest.txt da primeira rodada). T-328 contornou com `lib/legado.js` na lista de copia e com require preguicoso em propor.js. Ganho: um helper unico de "copia isolada de ferramentas" (ferramentas + lib) usado pelos testes; perda: a proxima dependencia de lib/ repete o defeito.

### oportunidade: ledger propriedade.md passa a ter duas formas de origem_legada (fontes-legadas/ antigas e fontes/fontes-legadas/ novas) e consumidores que comparam texto literal divergem
- decidido_por: sub-arq-g
- tipo: registro
- porque: T-328 nao reescreve as 636 linhas. `recertificar.js` foi ajustado por `nomeCanonico`; `montar-contexto.js noLedger` e outros comparam texto literal com `destino`/`origem_legada` apenas para caminhos fora das raizes legadas (medido por leitura, nao por comando). Registrar para que a primeira `migrar.js prepare-claim` depois do movimento (que grava a forma nova via relativoLegado) seja conferida contra `validar.js` e `recertificar.js`.

## Decisão de sub-arq-g em 2026-12-10

- **encaminhada** 1 (95 scripts de outbox/codigo citam fontes-legadas/ ou fontes-tNNN/ e pelo menos dois leem a arvore viva pelo nome antigo (T-228 conferir-oam.js l.25, T-237 aplicar-norma-t237.js l.77)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
- **encaminhada** 2 (testes que copiam research/ferramentas para raiz temporaria quebram a cada dependencia nova de lib/): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe regressao'
- **recusada** 3 (ledger propriedade.md passa a ter duas formas de origem_legada (fontes-legadas/ antigas e fontes/fontes-legadas/ novas) e consumidores que comparam texto literal divergem): nao selecionada pelo revisor
