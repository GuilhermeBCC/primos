---
id: OP-259
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-077 (revisao critica, agente-3)
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-077/bundle/instrucoes.md@a514bada4efc
  - research/tarefas/T-077/outbox/codigo/analise.js@06a1bc9df9fa
atualizado_em: 2026-08-31
---

# OP-259 — a condicao 4 do modelo nulo agrega sobre L inteiro e um unico rotulo injetivo crava a contagem de todo alvo: com E-rep e E-perfilLocalCanon dentro de L a media nula do estrato estrutural sobe a 2,040 sem rotulo informativo nenhum

## Oportunidade

A condição 4 do modelo nulo pré-registrado nas `instrucoes.md` de `T-077` manda comparar a
fração de alvos nulos com contagem maior ou igual a `n_real`, onde a contagem é quantos rótulos
de `L` separam o alvo — mas basta UM rótulo injetivo dentro de `L` para cravar a contagem de
todo alvo em pelo menos 1 e deslocar a distribuição inteira, sem que nenhum rótulo informativo
tenha participado.

## Por que vale

Medido em `T-077`: com `E-rep` e `E-perfilLocalCanon` (ambos injetivos nas 29) dentro de `L`,
os 118.755 alvos têm contagem maior ou igual a 2 por construção; a média nula do estrato
estrutural sobe a **2,040** e a fração com contagem maior ou igual a `n_real = 3` vai a
`3,867e-2`.

A medida que de fato discrimina é a taxa EXATA por rótulo — a fração dos 118.755 que aquele
rótulo sozinho separa — que põe `E-rep` em `1,000` e `E-ordensStab` em `1,095e-4`.

Há um segundo efeito, e ele empurra na direção contrária: o mesmo rótulo injetivo também infla
`n_real`, o que endurece o limiar. Os dois efeitos não se cancelam de forma controlada, e o
agregado deixa de ter leitura. O executor de `T-077` contornou removendo os dois injetivos de
`L` DEPOIS de medi-los e recomputando `n_real` — decisão declarada e conservadora, mas
pós-registro, precisamente porque o texto pré-registrado não previa o caso.

Ao não registrar, toda tarefa de varredura futura montada com este texto vai reportar um
agregado dominado por rótulos vazios.

## Custo estimado

Baixo. É emenda de uma frase no texto de montagem: a condição 4 passa a excluir de `L`, ANTES
de medir, todo rótulo com número de valores distintos igual ao número de objetos, e a reportar
também a taxa exata por rótulo. O código que mede isso já existe em
`T-077/outbox/codigo/analise.js` bloco 3B.

## Critério de morte

Falha se, refeita a estatística de `T-077` com `L` sem os dois rótulos injetivos, a fração de
alvos nulos com contagem maior ou igual a `n_real` cair na mesma ordem de grandeza da fração
medida com eles dentro — porque então a contaminação não muda a leitura e a emenda é cosmética.

## Busca de duplicata

Buscado `modelo nulo`, `injetivo` e `condicao 4` sobre `research/oportunidades/*.md`. Nenhuma
oportunidade aberta trata da agregação do modelo nulo sobre rótulos vazios. `OP-255` mede que o
limiar do critério de morte de `T-076` é cruzado pela união de classes disjuntas — mesmo gênero
(agregado sem leitura), objeto diferente. Não é duplicata.

## Decisão

**Aceita em 2026-08-31, bloqueada por imutabilidade de bundle.** Mesmo par
`bundle/instrucoes.md`/`outbox/codigo/analise.js` de `T-077` que `OP-258` mede: a condição 4
do modelo nulo pré-registrado continua agregando sobre `L` inteiro sem excluir rótulos
injetivos antes de medir. A emenda é de uma frase no texto de montagem, mas esse texto vive
em `bundle/instrucoes.md`, imutável por construção
(`research/governanca/protocolos/historico-de-arquivo.md` §1), e só é reescrito por
`reescopo` de tarefa `bloqueada` — ato do `diretor`, não do executor (mesmo padrão confirmado
no evento 000010 de `T-082`, citado em `OP-258`). `papel_alvo: montador-contexto` na própria
oportunidade já indica que o conserto é para a PRÓXIMA montagem que reusar este texto, não
para a entrega já congelada de `T-077`. Este lote não autoriza remontar tarefa nem criar
tarefa nova; a linha certa a mudar está identificada e documentada, falta autoridade.
