---
id: OP-527
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: RC-T-126
papel_alvo: revisor-critico
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# OP-527 — a tabela de Exclusoes da prova-contexto de T-126 esta vazia enquanto todas as fontes que a tarefa nomeia estao fora do bundle, e a pergunta 10 do revisor-critico nao tem sobre o que operar

## Oportunidade

A pergunta 10 de `revisor-critico.md` — *"a seleção de fontes do bundle exclui algo que mudaria a
conclusão?"* — é o controle que **substituiu** a separação montador × executor quando o papel
`montador-contexto` foi aposentado em 2026-08-25 (`PAPEIS.md` §8). O papel manda operá-la lendo
`bundle/prova-contexto.md`, *"que lista o que foi excluído e por quê"*.

Em `T-126` essa tabela está **vazia**, e a de `Referências não resolvidas` também. A leitura
natural é "nada ficou de fora". Mas nenhuma destas cinco está entre as 37 fontes incorporadas, e
todas são nomeadas pela `tarefa.md` ou usadas pela entrega:

| fonte ausente | quem a exige |
|---|---|
| `research/tarefas/T-095/outbox/resultado.md` | instrução 3; é a fonte de **toda** a evidência nova |
| `research/schemas/execucao.schema.md` | instrução 5, "as duas cautelas" |
| `research/ferramentas/harness/motor.py` | instrução 5, passo obrigatório |
| `research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md` | instrução 3 |
| `research/evidencias/brain/C-074/evidencia.md` | é o objeto que a tarefa edita |

O bundle está completo em governança e schemas — 12 papéis e protocolos, 9 schemas, 4 taxonomias
— e vazio em tudo que a tarefa mede.

Falseável assim: **a montagem só declara exclusão daquilo que tentou resolver e não conseguiu; o
que nunca foi enumerado sai da prova de contexto sem deixar linha.** Se for isso, "tabela vazia"
significa *"não sei o que ficou de fora"*, e não *"nada ficou de fora"* — que é o oposto do que
um crítico lê ali.

## Por que vale

O ganho é o controle voltar a existir. Hoje um crítico que siga o papel à risca abre a tabela,
encontra zero linhas e conclui que a pergunta 10 está respondida. Em `T-126` ela não estava: eu
só a respondi porque cruzei a lista de fontes incorporadas com os caminhos citados na
`tarefa.md`, à mão, e isso não está escrito em lugar nenhum como sendo o procedimento.

O que se perde ao não fazer: a troca declarada em `PAPEIS.md` §8 fica pela metade. A separação de
atores foi removida e o controle que a substituiu não morde — e o próprio `revisor-critico.md`
avisa: *"Se ninguém a fizer, a troca não foi feita — a separação foi só removida."*

Nesta rodada isto **não** invalidou a conclusão de `T-126`: as fontes existem no repositório
vivo, o executor as leu, e eu reconferi os números nelas linha a linha. É defeito do instrumento
de auditoria, não da medição — e é exatamente por isso que passa despercebido.

## Custo estimado

**Ordem de horas, e o que a torna cara é decidir a regra, não escrevê-la.** Duas saídas
possíveis, e elas não custam o mesmo:

1. **barata** — a montagem passa a listar em `Exclusões`, com motivo `nao enumerado`, todo caminho
   citado na `tarefa.md` que não virou fonte incorporada. É extração de caminhos do texto da
   tarefa e um `diff` contra a tabela de fontes;
2. **cara** — a pergunta 10 ganha procedimento próprio no papel, dizendo que tabela vazia não
   encerra a pergunta e que o cruzamento tarefa × fontes é obrigatório. Mais barata de escrever,
   mais cara de fazer valer, porque depende de cada crítico.

A (1) tem risco declarado: caminho citado em prosa nem sempre é fonte que deveria entrar, e
inundar `Exclusões` com ruído reproduz o defeito das 109 oportunidades coladas na ordem — instrumentar
tudo e não olhar nada.

## Critério de morte

Se a montagem **já** registra em algum lugar o que não foi enumerado — outro arquivo do bundle,
`manifesto-montagem.md`, ou um campo que eu não li —, então a tabela vazia não é o sinal que eu
digo que é, e a tarefa derivada falha apontando onde esse registro mora.

Segundo desfecho de morte: se, medindo os bundles já montados, a tabela `Exclusões` **nunca**
estiver não-vazia em nenhum deles, o achado é maior do que `T-126` e a tarefa muda de escopo —
o campo nunca funcionou, em vez de ter falhado aqui.

## Busca de duplicata

Buscado por `prova-contexto`, `exclus`, `pergunta 10` e `bundle` nas oportunidades abertas.
`OP-027` — *o bundle de `T-032` omitiu os pareceres que já localizavam os artefatos* — é o
precedente mais próximo e é o **mesmo defeito antes da aposentadoria do montador**: bundle
omitindo o que a tarefa precisava. Ela é citada no próprio `DESPERTAR.md` §2 como razão do
roteamento de oportunidades. Não é duplicata: `OP-027` é sobre o que foi omitido, esta é sobre a
tabela que deveria ter declarado a omissão. `OP-247` aparece no bloco de precedentes do próprio
bundle de `T-126`, mas é sobre portão de precedência por símbolo, não sobre exclusões.

## Decisão

**Aceita em 2026-09-01, bloqueada.** Achado correto: a pergunta 10 de `revisor-critico.md` (o
controle que substituiu a separacao montador x executor, `PAPEIS.md` §8) nao tem sobre o que
operar quando a tabela `Exclusões` sai vazia por "nunca enumerado" em vez de "tentou e excluiu".
As duas saidas que a propria oportunidade nomeia sao mudanca de norma — (1) a montagem passar a
listar em `Exclusões`, com motivo `nao enumerado`, todo caminho citado na `tarefa.md` que nao
virou fonte incorporada; ou (2) a pergunta 10 ganhar procedimento proprio no papel
`revisor-critico.md` dizendo que tabela vazia nao encerra a pergunta — e mudar norma de papel e
do dono (`PAPEIS.md` §10), nao de quem executa fila de oportunidades. Texto da norma proposta,
para o dono aplicar: **adicionar a `research/governanca/papeis/revisor-critico.md`, na pergunta
10, a frase "tabela `Exclusões` vazia não responde a pergunta por si — confira se a montagem
cruzou os caminhos citados na `tarefa.md` contra as fontes incorporadas; se não cruzou, a tabela
vazia significa 'não enumerado', não 'nada ficou de fora'."** Fica para o `revisor-critico` (ou o
dono) decidir entre as duas saidas, conforme o criterio de morte proprio da oportunidade.
