---
id: PROP-T-330
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-12-10
atualizado_em: 2026-12-10
decidido_por: sub-arq-k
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

### oportunidade: montar-contexto.js plan emite as tres fontes legadas centrais com o prefixo antigo fontes-legadas/, e refresh/build falham com ENOENT depois de T-328
- decidido_por: sub-arq-k
- tipo: defeito
- classe: regressao
- porque: nesta montagem (T-330), `node research/ferramentas/montar-contexto.js plan --task-dir research/tarefas/T-330 --project-root .` gravou as linhas SRC-BRAIN-REGISTRY, SRC-BRAIN-STATE e SRC-BRAIN-RETRACTIONS com o caminho `fontes-legadas/brain/...`; o `refresh` seguinte saiu com `[ENOENT] ... lstat '...\primos\fontes-legadas\brain\REGISTRY.md'` (a raiz hoje e `fontes/fontes-legadas/`, `ls fontes-legadas` devolve "No such file or directory"). Contornei trocando o prefixo a mao no manifesto. O papel (§0.1) manda usar `fontes/fontes-legadas/` e AGENTS.md §4 diz que `resolverCompat` cobre o nome antigo, mas `refreshManifest` e `mountContext` leem por `resolveWithin(projectRoot, requested)` sem passar por `resolverCompat`. Quem monta a proxima tarefa tropeca igual, e sem o conserto manual a montagem nao fecha.

### oportunidade: lean/scripts/lean.js grava arquivo_lean relativo ao PAI do diretorio lean, e validar.js exige exatamente lean/<modulo>.lean
- decidido_por: sub-arq-k
- tipo: registro
- porque: ensaiar `verificacao_formal` em copia exige que o diretorio copiado se chame `lean` dentro de uma raiz propria. Na primeira rodada desta tarefa a copia se chamava `t330-lean` e `verificacao.json` saiu com `arquivo_lean: "t330-lean/Primos/Claims/C109.lean"` (aparece em `tabelas/verificacao-regenerado.json` da primeira rodada, depois refeita), que `conferirVerificacaoFormal` recusaria ("aponta o arquivo ... e o modulo esta em lean/..."). Refiz em `t330-root/lean`. Vale uma linha no lean/README.md secao 2 ou um `--raiz` em `lean.js`; custo de nao fazer: uma rodada de `lean:verificar` perdida (cerca de 2 min com cache quente).

### tarefa: Formalizar em Lean o passo algebrico do Corolario 1 e a direcao (⇐) do Corolario 2 de C-109, condicionais ao criterio de von Koch e as cotas dos caracteres
- decidido_por: sub-arq-k
- objetivo: provar em Lean, sobre os objetos de Primos.Claims.C109, que ‖Δ(x) − δ_q(x)‖² ≤ φ(q)·V_q(x) e que, para cada χ ≠ χ₀, ‖ψ(x,χ)‖² ≤ φ(q)·V_q(x), como consequencias da identidade ja verificada, deixando RH e GRH como hipoteses explicitas (nao provadas)
- morte: a tarefa falha se `npm run lean:verificar` nao fechar com ok:true e axiomas so propext, Classical.choice, Quot.sound, ou se o enunciado Lean embutir RH/GRH como axioma em vez de hipotese do teorema, ou se a entrega afirmar que a equivalencia V_q ≪ x log^B x ⇔ RH ∧ GRH(mod q) foi formalizada
- classe: plataforma
- papel: agente-cientifico
- porque: T-330 prova so a identidade (⋆); o Cor. 1 (Cauchy-Schwarz sobre os φ(q) termos) e a parte (⇒) para caracteres do Cor. 2 sao algebra finita que ja cabe no Mathlib; a parte analitica (critério de von Koch, funcoes L) continua fora e fica declarada fora.

## Decisão de sub-arq-k em 2026-12-10

- **encaminhada** 1 (montar-contexto.js plan emite as tres fontes legadas centrais com o prefixo antigo fontes-legadas/, e refresh/build falham com ENOENT depois de T-328): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe regressao'
- **encaminhada** 2 (lean/scripts/lean.js grava arquivo_lean relativo ao PAI do diretorio lean, e validar.js exige exatamente lean/<modulo>.lean): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **recusada** 3 (Formalizar em Lean o passo algebrico do Corolario 1 e a direcao (⇐) do Corolario 2 de C-109, condicionais ao criterio de von Koch e as cotas dos caracteres): nao selecionada pelo revisor
