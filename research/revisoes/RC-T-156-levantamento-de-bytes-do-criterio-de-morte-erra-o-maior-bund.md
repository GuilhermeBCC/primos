---
id: RC-T-156
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-156
ator: agente-3
severidade: menor
estado: aberta
origem: T-156:resultado
criado_em: 2026-09-15T16:54:39-03:00
atualizado_em: 2026-09-15T16:54:39-03:00
---

# RC-T-156 — levantamento de bytes do criterio de morte erra o maior bundle e cita secao inexistente do plan

## Contrato e execução

`tarefa.md` promete: `agente-cientifico.md` passa a nomear `research/ferramentas/busca-literal.js`
entre crases, medido em duas partes — (1) `montar-contexto.js plan` de uma tarefa de
`agente-cientifico` lista o arquivo em "Fontes incorporadas"; (2) a inclusão não estoura o teto
de 1.000.000 B de nenhum bundle de `agente-cientifico` que hoje monta dentro do limite.

Reexecutei as duas medições de forma independente, não a partir do relato de `outbox/resultado.md`:

- **diff isolado**: `git diff HEAD~1 HEAD -- research/governanca/papeis/agente-cientifico.md` mostra
  só a inserção do parágrafo (§0.2, após o portão de precedência) e o bump de `atualizado_em`; nada
  mais mudou no arquivo. `git show HEAD~1:...` confirma que `busca-literal.js` não aparecia em
  nenhuma forma antes;
- **parte 1, refeita do zero**: criei uma `tarefa.md` isolada (`papel: agente-cientifico`) fora de
  qualquer pasta real, no scratchpad da sessão, e rodei `montar-contexto.js plan` e depois `assemble`
  contra ela. `busca-literal.js` (37.479 B, mesmo tamanho citado no resultado) aparece na tabela
  "## Fontes incorporadas" de `bundle/prova-contexto.md` — o artefato que o `criterio_de_morte`
  nomeia literalmente. **Confere**, e com uma medição mais estrita do que a do executor (ver Achado 2);
- **parte 2, refeita variando a varredura**: levantei `totalBytes` (ou `Total de bytes de origem`)
  de `prova-contexto.md` de toda tarefa `papel: agente-cientifico` fora de estado terminal
  (`concluida`/`falhou`/`cancelada`) que já tem bundle montado — 18 tarefas, incluindo as que o
  resultado citou. **A maior não é `T-105`** (ver Achado 1).

A lacuna: o critério de morte, como escrito na parte 2, ainda passa (nenhum bundle real estoura o
teto), mas a evidência que o resultado apresenta para essa parte — "a maior é T-105, folga de
~130 kB" — é factualmente errada, e a folga real é bem menor.

## Achados

**1 — `menor`. O levantamento de bytes erra qual bundle é o maior, e a folga real é ~6,8x menor
que a relatada.** `outbox/resultado.md` §0 item 3 diz: *"a maior é T-105 (bloqueada), com
831.798 B; somando os 37.479 B chega a 869.277 B, abaixo do teto de 1.000.000 B"*. Medido agora,
contra o mesmo universo declarado (`papel: agente-cientifico`, não-terminal, bundle já montado):
`research/tarefas/T-119/bundle/prova-contexto.md` linha 94 diz `Total de bytes de origem: 943296.
Limite: 1000000` — **111.498 B a mais que T-105**, e `T-119` está `bloqueada`, mesma classe de
elegibilidade que o resultado usou para incluir `T-105`. Somando os 37.479 B de `busca-literal.js`:
943.296 + 37.479 = **980.775 B**, ainda abaixo do teto — o critério de morte **continua passando**
— mas com **19.225 B** de folga, não os ~130.723 B que o texto do resultado dá a entender ao
escolher `T-105` como pior caso. Conferível por: `grep -n "Total de bytes" research/tarefas/T-119/
bundle/prova-contexto.md`. **Menor conserto**: reabrir o item 3 do resultado citando `T-119` como o
caso mais apertado e a folga real de 19.225 B, e (fora do escopo desta tarefa, mas fica registrado
em Oportunidades) considerar se 19 kB de margem é folga suficiente para o próximo arquivo a entrar
em `agente-cientifico.md`.

**2 — `menor`. O resultado cita uma seção que `montar-contexto.js plan` não produz.** O item 2 do
resultado diz que rodou `plan` e que o `manifesto-montagem.md` produzido lista o arquivo "em
'Fontes incorporadas'". Reproduzi o mesmo `plan` (mesma tarefa isolada, mesmo `--project-root .`):
a tabela de fontes do `manifesto-montagem.md` de `plan` chama-se `## Arquivos`
(`montar-contexto.js:587`), não `## Fontes incorporadas`. `## Fontes incorporadas` é um cabeçalho
diferente (`montar-contexto.js:923`), produzido só por `mountContext` (`assemble`/`build`) dentro de
`bundle/prova-contexto.md` — que é exatamente o artefato que o `criterio_de_morte` da própria
`tarefa.md` nomeia, então a citação errada não muda a conclusão (rodei o `assemble` completo e
confirmei o arquivo na seção certa — ver "Contrato e execução"), mas o resultado atesta ter lido um
rótulo que não existe no comando que diz ter rodado. **Menor conserto**: corrigir a citação no
resultado para `## Arquivos` (saída de `plan`) ou, melhor, trocar a evidência citada por um
`assemble` real como o que fiz aqui, já que é o artefato que o critério nomeia.

## Explicação rival

Nenhuma alternativa mais barata explica o resultado reportado: os dois achados são erros de
levantamento (universo de comparação incompleto no Achado 1; rótulo de seção trocado no Achado 2),
não decisões deliberadas nem efeito de como o teste foi montado. Não há atalho que os produza sem
ser descuido na varredura.

## O que não caiu

O mecanismo central sobrevive integralmente: o diff é exatamente o declarado (uma inserção
aditiva, sem efeito colateral em outro trecho do papel), a negativa (arquivo ausente antes da
mudança) se confirma, `busca-literal.js` efetivamente passa a ser incorporado — inclusive pela
medição mais estrita que fiz (assemble completo, seção `Fontes incorporadas` literal) —, nenhum
bundle real hoje estoura o teto mesmo usando o pior caso correto (`T-119`), e `npm test`
(360/357/0/3) e `research:preflight` (PASSOU, 2 avisos já cobertos por `OP-703`/`OP-727`) batem
exatamente com o que o resultado relatou quando os reexecutei. A tarefa cumpre o objetivo
declarado; os dois achados são defeitos de rigor na evidência apresentada, não no efeito medido.

## Oportunidades

Não registrei oportunidade nova: os dois achados são específicos desta entrega (levantamento
incompleto e citação de seção errada) e o menor conserto de cada um cabe dentro de T-156, não
aponta um defeito estrutural do fluxo ou da ferramenta.
