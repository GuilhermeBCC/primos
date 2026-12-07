---
id: PROP-T-320
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-12-07
atualizado_em: 2026-12-07
decidido_por: sub-crit-g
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

### tarefa: Busca externa com denominador por teto publicado de omega(C1000.9) menor ou igual a 114, anterior a 2026-12-05
- decidido_por: sub-crit-g
- objetivo: dizer, com motor, fontes varridas e controle positivo (AGENTS.md 2.10 e 2.11), se existe teto publicado menor ou igual a 114 para C1000.9 anterior a 2026-12-05; a ultima busca registrada no relatorio e de 2026-12-02 e cobre menos de tres dias antes da data-limite
- morte: aparecer fonte publicada, lida alem do abstract, com teto menor ou igual a 114 para C1000.9 anterior a 2026-12-05 (nesse caso nao ha delta); ou a busca nao reencontrar o controle positivo (Krpan-Povh, arXiv:2607.11726, teto 115), caso em que o zero nao vale
- classe: pesquisa
- papel: agente-cientifico
- lab: clique-maximo-espacos
- porque: T-320 nao mediu o criterio de morte 5 (sem rede na etapa 1); sem essa busca a reivindicacao de delta nao pode passar da condicao 3 da barra (AGENTS.md 2.5) com o criterio 5 em aberto

### oportunidade: fontes-tNNN nao aceita arquivo ignorado pelo Git (*.log), e a montagem nao congela dado nao-Markdown sob research/ por id
- decidido_por: sub-crit-g
- tipo: defeito
- classe: nao-classificada
- porque: na montagem de T-320, (a) montar-contexto.js so resolve por id arquivo Markdown ou com research-meta sob research/; TSV, TXT, CLQ e LOG do lab entram so por copia verbatim em fontes-t320/, o que triplica os bytes no disco (lab, fontes-t320, bundle); (b) guardas-superficie.js exige em fonte_referencia URL ou git show com commit de 40 hex, mas rodada-alvo115.log e ignorado por .gitignore:24 (*.log), nao esta em nenhum commit, e a copia em fontes-t320 e a bundle/arquivos tambem seriam ignoradas; tentei a copia, o preflight reprovou os sidecars, e tive de tirar o log do bundle de fontes (ele continua so em research/labs/clique-maximo-espacos/experimentos/arvore-c1000/rodada-alvo115.log, fora de qualquer commit). Ganho de consertar: a barra 2.5 poder citar o log da rodada de 34 h, que hoje so existe no disco da maquina

### oportunidade: tempo por iteracao do no 131 na reexecucao difere do TSV por um fator, com o mesmo codigo
- decidido_por: sub-crit-g
- tipo: registro
- classe: nao-classificada
- porque: a reexecucao do no 131 (m 809, 1494 iteracoes) levou 72553 ms em 11 processos (saida de arvore-c1000-reexecutar.js), contra 175549 ms na rodada (coluna ms do TSV); a causa nao foi medida ([juizo]: carga diferente da maquina entre as duas sessoes); vale registrar como base de custo (papel, secao 5): so serve como parede de uma sessao, nao como custo

## Decisão de sub-crit-g em 2026-12-07

- **criada** `T-321` — Busca externa com denominador por teto publicado de omega(C1000.9) menor ou igual a 114, anterior a 2026-12-05
- **encaminhada** 2 (fontes-tNNN nao aceita arquivo ignorado pelo Git (*.log), e a montagem nao congela dado nao-Markdown sob research/ por id): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **recusada** 3 (tempo por iteracao do no 131 na reexecucao difere do TSV por um fator, com o mesmo codigo): nao selecionada pelo revisor
