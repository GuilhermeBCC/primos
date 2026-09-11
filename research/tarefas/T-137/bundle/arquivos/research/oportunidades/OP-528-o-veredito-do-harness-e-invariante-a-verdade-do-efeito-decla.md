---
id: OP-528
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: RC-T-126
papel_alvo: agente-cientifico
criado_em: 2026-08-31
atualizado_em: 2026-09-10
---

# OP-528 — o veredito do harness e invariante a verdade do efeito declarado: substituindo a forma fechada de C-074 por uma falsa o motor devolve plan_found identico, e o criterio e sempre um efeito que o proprio autor escreveu

## Oportunidade

`plan_found` não mede nada sobre o objeto matemático: ele é verdadeiro sempre que o autor da
entrada escreveu um método cujo `efeitos` contém, string por string, o `criterio`, com os `pre`
satisfeitos por asserções que ele mesmo pôs no `corpus`. **Medido em `RC-T-126`:** tomando o
`caso.json` de `T-126` e trocando `[p^2 - 22p + 81 + 4a^2]/1536` por
`[p^2 - 999p + 7 + 13a^2]/1000` — fórmula inventada, falsa — nos dois lugares onde ela aparece
(o efeito `P5` e o `criterio`), o motor devolve saída **idêntica**: `plan_found`,
`first_verified_solution`, 3 passos, `toca_conjectural` falso, 9 contadores determinísticos e
auditor independente com código 0.

O mecanismo está em `motor.py:216-236`: a aplicabilidade de um método é `set(pre) <= set(afirmado)`
e o avanço é comparação de conjuntos de **strings**. O `criterio` vira `success_criteria`
(`motor.py:150-168`). Fechar o destino é reencontrar a própria frase.

## Por que vale

Duas tarefas já usaram o harness sobre claim (`.rag/harness-piloto/` em 2026-08-26 e `T-126`), e
a instrução de `T-126` manda declarar duas cautelas — `plan_found` sozinho engana por evidência
não-vazia, e `blocking_frontier` vazio não é "achei o que falta". **Esta é a terceira, e é a
maior das três, e não está escrita em lugar nenhum**: as duas primeiras avisam que a *evidência*
é fraca; esta diz que o *critério* é autoafirmado.

O que se perde ao não registrar: `T-126` já escreveu no dossiê canônico de `C-074`
(`research/evidencias/brain/C-074/evidencia.md`, seção `Controles e ground truth`) a frase *"o
par caso/controle é o que dá conteúdo ao `plan_found`"*. Sem este registro, a próxima tarefa que
usar o harness sobre um claim repete a leitura, e o passivo cresce dossiê a dossiê num registro
que se pretende científico.

Distinto de [[research/oportunidades/OP-526-o-harness-carrega-a-citacao-pelo-caminho-e-nunca-abre-o-arqu.md]], que é o mesmo defeito um degrau mais raso: lá a `citation:` é carregada
sem ser aberta; aqui o **efeito** — que é o que de fato fecha o destino — nunca é conferido
contra nada.

## Custo estimado

**Baixo para o registro, alto para o conserto de fundo.** Escrever a terceira cautela em
`research/schemas/execucao.schema.md`, seção "Vocabulários fechados", ao lado das duas que já
estão lá: uma passagem. Corrigir as duas frases de `T-126` (entrega e dossiê): uma passagem, e é
o conserto que `RC-T-126` pede.

O que tornaria caro é a alternativa de fundo — um proponente que **tente**, e portanto avalie o
efeito em vez de casá-lo por string. `motor.py:191-197` já documenta que isso hoje significa
modelo de linguagem, com custo e com o corpus inteiro exposto. Não é o que esta oportunidade
pede.

## Critério de morte

Se existir, em `motor.py` ou na versão congelada em `versoes/v001-9d1da09bef44/`, **qualquer**
caminho que avalie o conteúdo de um `efeito` além da comparação de string — então a invariância
medida seria artefato da minha entrada e não propriedade do motor, e a tarefa derivada falha
declarando onde está esse caminho.

O teste que decide: rodar a corrida B acima. Se o motor devolver algo diferente de `plan_found`,
a afirmação desta oportunidade é falsa. Ela foi rodada uma vez, em 2026-08-31, e devolveu
`plan_found`.

## Busca de duplicata

Buscado nas 68 oportunidades abertas roteadas a `revisor-critico` e nas criadas nesta rodada.
Encontrado: [[research/oportunidades/OP-526-o-harness-carrega-a-citacao-pelo-caminho-e-nunca-abre-o-arqu.md]] (criada no mesmo ato, da proposta 4 de `T-126`) cobre *a citação não é
aberta* — vizinha e mais rasa, ver acima. `OP-160`, `OP-161`, `OP-162`, `OP-163`, `OP-171` e
`OP-166` tratam de erro-zero sem conteúdo empírico nas Rotas 16–21, que é a **mesma família de
defeito** — veredito verde garantido de antemão por construção — em outro instrumento. Nenhuma
delas é sobre o harness. Não encontrada duplicata.

## Decisão

**Aceita em 2026-09-01, parcialmente resolvida.** A parte de registro esta feita de verdade:
acrescentei a `research/schemas/execucao.schema.md` a cautela sobre a invariancia do veredito a
verdade do `efeito` declarado, com o mecanismo (`motor.py:216-236`, comparacao de strings) e a
medicao da corrida B (forma inventada, saida identica), ao lado das demais (historico
registrado la). O "conserto de fundo" que a propria oportunidade tambem pede — corrigir as duas
frases em `T-126` (entrega) e no dossie canonico `research/evidencias/brain/C-074/evidencia.md`
— continua sem fazer: `T-126` esta `bloqueada`, e escrever no dossie de um claim sob tarefa
bloqueada nao e decisao de quem executa fila de oportunidades. Fica para o `agente-cientifico`
que retomar `T-126` aplicar as duas correcoes de frase que `RC-T-126` achado 1 ja redigiu.
Nota: ja existe `T-137` ("corrigir a secao Controles e ground truth do dossie canonico de
C-074"), `criada` e ainda nao executada — e provavelmente o veiculo para este conserto de fundo,
mas nao a reivindiquei.
