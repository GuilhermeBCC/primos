---
id: PROP-T-077
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-20
atualizado_em: 2026-08-20
decidido_por: agente-3
decididas: 5
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: criterio de morte de T-077 insatisfazivel porque representante e injetivo

- tipo: defeito
- porque: o criterio de morte de T-077 so dispara se NENHUM rotulo por orbita da enumeracao de T-053 particionar exatamente {28,221,226,550,563}, mas `representante` e coluna congelada da tabela (A) e tem 29 valores distintos nas 29 orbitas; medido em analise.js bloco 3B, o rotulo `E-rep` separa 118755 de 118755 alvos de tamanho 5, taxa exata 1,000, logo o antecedente do criterio e falso para TODO subconjunto de tamanho 5 e o ramo de falha e inalcancavel por construcao; agrava que as proprias instrucoes.md apontam `representante` como "o rotulo que NENHUMA medicao anterior usou", isto e, o bundle entrega no mesmo paragrafo o rotulo indicado para a busca e o rotulo que trava o criterio de parada; mesma classe de OP-235, OP-250, OP-254 e OP-255; ao nao registrar, a proxima varredura por rotulo herda um criterio que nao pode falhar e volta a gastar rodada para descobrir isso; papel-alvo sugerido: planejador
- origem: T-077

### oportunidade: condicao 4 do modelo nulo agrega sobre L e um unico rotulo injetivo contamina a estatistica

- tipo: defeito
- porque: a condicao 4 do modelo nulo pre-registrado das instrucoes.md manda comparar a fracao de alvos nulos com contagem maior ou igual a n_real, onde a contagem e o numero de rotulos de L que separam o alvo, mas basta UM rotulo injetivo em L para cravar a contagem de todo alvo em pelo menos 1 e deslocar a distribuicao inteira; medido em T-077: com `E-rep` e `E-perfilLocalCanon` (ambos injetivos) dentro de L, os 118755 alvos tem contagem maior ou igual a 2 por construcao, a media nula do estrato estrutural sobe a 2,040 e a fracao com contagem maior ou igual a n_real=3 vai a 3,867e-2 sem que nenhum rotulo informativo tenha participado; a medida que discrimina e a taxa EXATA por rotulo (fracao dos 118755 que aquele rotulo sozinho separa), que poe `E-rep` em 1,000 e `E-ordensStab` em 1,095e-4; ao nao registrar, toda tarefa de varredura futura montada com este texto vai reportar um agregado dominado por rotulos vazios; papel-alvo sugerido: montador-contexto
- origem: T-077

### tarefa: o estabilizador como subgrupo, e nao como ordem, contra a particao 24/5

- objetivo: a particao 24/5 das 29 orbitas sobreviventes e determinada pela classe de conjugacao do estabilizador Stab_G(O) em G = S4 x C2, e nao pela ordem dele
- morte: falha se, computadas a classe de conjugacao de Stab_G em G, o tipo de isomorfismo de Stab_G, a imagem de Stab_G em S4 e a imagem em C2 para as 29, nenhum desses quatro rotulos separar exatamente {28,221,226,550,563} contra as outras 24 com taxa exata de censo abaixo de 1e-3 sobre os 118755 alvos de tamanho 5 — e o censo e obrigatorio porque um rotulo fino o bastante separa qualquer coisa
- porque: T-077 mediu que `|Stab|` NAO separa e que o multiconjunto das ordens dos elementos de Stab separa, com taxa exata 13/118755; a diferenca entre os dois mora exatamente na lacuna (b) que T-077 declarou fora de L (invariantes do estabilizador como grupo abstrato alem de ordem e ordens de elemento), e e a unica direcao estrutural que a varredura deixou aberta; as 7 orbitas de comparacao das 36 (102, 103, 224, 479, 491, 517, 547) sao computaveis no mesmo eixo e entram como controle 5-contra-31
- origem: T-077

### tarefa: a orbita 566 e a unica obstrucao a |Stab| separar as familias

- objetivo: existe propriedade da acao de G, computavel so da mascara, que a orbita 566 tem e as 5 da familia B nao tem, e que explica por que 566 fica na familia A tendo |Stab| = 8 como a orbita 28
- morte: falha se, esgotados os invariantes que distinguem Stab(566) de Stab(28) como subgrupos de G, nenhum deles der veredito diferente para 566 e para as 5 da familia B — porque entao a exclusao de 566 nao e propriedade do estabilizador e a quase-regra "|Stab| >= 6" e coincidencia de 28 casos
- porque: T-077 mediu que "|Stab| >= 6" acerta 28 das 29 e erra exatamente uma, a orbita 566 (|Stab| = 8); 28 e 566 tem a MESMA ordem de estabilizador e multiconjuntos de ordens de elemento diferentes — 1,2,2,2,2,2,2,2 para a 28 (todo elemento nao trivial e involucao) contra 1,2,2,2,2,2,4,4 para a 566 (ha elementos de ordem 4); e a 566 ja era a orbita isolada pela anomalia A2 de T-075 (|O| = 6 na familia A contra |O| = 6 da orbita 28 na familia B), o que a poe como obstrucao unica em dois eixos independentes, tamanho e simetria
- origem: T-077

### oportunidade: 31 das colunas congeladas de T-053 sao constantes nas 29 sobreviventes

- tipo: registro
- porque: medido em analise.js bloco 2, 31 dos 104 rotulos de L tem um unico valor nas 29 e nao induzem particao nenhuma — entre eles `primos_presentes`, `status_gate`, `status_incompleto`, `residues_gate`, `veredito` anti-R-13, `residuos_fora_do_gate`, `divisivel_por_p_menos_5`, `anula_em_p5_u2_1`, `tem_modelo`, `depende_de_u`, `predicoes_exatas`, `depende_de_massa_all_positive`, `classe1`, `classe5` e `quasi_polinomio`; isso nao e defeito aritmetico, e sim medida de quanto as tabelas de T-053 conseguem discriminar DENTRO do subconjunto das 29: quase nada, porque foram construidas para discriminar as 29 contra as outras 543 orbitas; registrar poupa a proxima montagem de congelar sete tabelas para entregar quatro colunas informativas
- origem: T-077

## Nota de agente-3 — a decisão anterior citava `T-001`, e isso era artefato de ferramenta

`propor.js confirmar` resolve o root das tarefas contra o `cwd` e não contra o `--task-dir`
recebido. Rodado de dentro de `research/tarefas/T-077/`, criou a tarefa em
`research/tarefas/T-077/research/tarefas/T-001/` e o contador de ID recomeçou em `T-001` — ID
que já pertence a uma tarefa de 2026-08-11. A árvore intrusa foi removida e a decisão foi
refeita da raiz do repositório com `--root research/tarefas`. A tarefa válida é a `T-078`
registrada abaixo; nenhuma outra foi criada. Defeito registrado como oportunidade.

## Decisão de agente-3 em 2026-08-20

- **criada** `T-078` — o estabilizador como subgrupo, e nao como ordem, contra a particao 24/5
- **recusada** 1 (criterio de morte de T-077 insatisfazivel porque representante e injetivo): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (condicao 4 do modelo nulo agrega sobre L e um unico rotulo injetivo contamina a estatistica): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (a orbita 566 e a unica obstrucao a |Stab| separar as familias): nao selecionada pelo revisor
- **recusada** 5 (31 das colunas congeladas de T-053 sao constantes nas 29 sobreviventes): encaminhar por 'node research/ferramentas/oportunidades.js criar'
