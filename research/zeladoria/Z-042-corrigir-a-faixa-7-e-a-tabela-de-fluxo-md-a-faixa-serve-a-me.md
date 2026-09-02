---
id: Z-042
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/despertar.js
origem: manual
ator_fechamento: auditoria-externa
criado_em: 2026-09-02
atualizado_em: 2026-09-02
---

# Z-042 — corrigir a faixa 7 e a tabela de FLUXO.md: a faixa serve a mesma pasta toda rodada, fura a guarda do modo vinculado, varre o acervo 32 vezes por rodada, e a tabela troca criada com contexto_pendente

## O que esta errado

Cinco achados da revisão adversarial de `bb50783c` (o commit que criou a faixa 7). Dois são **regressões introduzidas por aquele commit**; três são defeitos que ele reafirmou sem conferir.

**1. A faixa 7 não drena — regressão, e é a mais grave.** `servirBloqueada` devolve
`proximo_estado: null`, não adquire lease e não grava recusa, então nada expira e nada escala.
Medido em 8 rodadas seguidas com 8 atores distintos sobre cópia da fila real: **todas** receberam
a mesma pasta (`T-100`), com **21 tarefas de montagem famintas atrás**. No antigo degrau 12 a
propriedade era a mesma e custava zero, porque nada de montagem ficava atrás dele; ao subir para
7 o custo do não-atendimento passou a ser a fila inteira. `compararBloqueadas` ordena por
`atualizado_em` crescente, então é sempre a mesma pasta — não há rodízio.

**2. O modo vinculado fura a guarda — regressão.** A faixa 7 é avaliada **dentro** do laço, e a
guarda de `tarefaAlvo` (`OP-475`) fica **antes** dele; o rodapé antigo era inalcançável em modo
vinculado, e a faixa nova não é. Medido: `--tarefa T-991` (bloqueada, causa caída) devolvia
`ordem: null` com a recusa "estado que nao produz ordem para este subator", e agora devolve ordem
de `diretor`. Contradiz o comentário do próprio arquivo três linhas acima ("o modo vinculado nao
procura substituto, lab, bloqueio ou oportunidade").

**3. Custo de 12 a 20×.** `causaDoBloqueio` chama `pareceresEm`, que faz `listMarkdownFiles` +
`parseMarkdownFile` sobre **todo** `research/` (~10 mil arquivos) — uma varredura completa **por
tarefa bloqueada**, 16 por chamada, e `bloqueadasElegiveis` é chamada **duas vezes** por rodada.
Medido em cópia: 1,45 s antes contra **17 a 31 s** depois. Hoje o custo é zero porque a escada
retorna na faixa 3 e a 7 nunca é avaliada — a conta chega exatamente quando a faixa começar a
funcionar.

**4. A tabela de `FLUXO.md` não bate com o código, e `Z-041` afirmou que batia.** O array
`PRIORIDADE` é `… 8 contexto_pronto, 9 montando_contexto, 10 contexto_pendente, 11 criada` e a
tabela publica **10 `criada`, 11 `contexto_pendente`** — invertidos (defeito herdado, mas o commit
reescreveu essas linhas). A prosa nova diz que a tarefa reaberta "volta para a faixa 11" quando é
a 10. Além disso a **zeladoria**, que o código serve antes de tudo, não tem linha; e a **escalada
por esgotamento** aparece como linha 12 quando na verdade dispara de dentro do laço, em qualquer
faixa (medido: disparou na faixa 3 para `T-123`).

**5. Números.** "21 tarefas nos estados 1 a 10" contradiz a decomposição escrita na mesma frase,
que soma **23** (10+9+2+2), e "estados 1 a 10" ficou obsoleto com a renumeração do próprio commit.
`FLUXO.md` diz "das 6 bloqueadas com a OP já encerrada, 5 tinham parecer": hoje são **5 de 5**. E
o comentário de `causaDoBloqueio` justifica a terceira condição dizendo que a próxima porta nega —
**não nega**: `NEXT.bloqueada` inclui `contexto_pendente` e o portão `BLOQUEIO_AINDA_ABERTO` só
olha oportunidades. Quem nega é `PARECER_BLOQUEANTE_ABERTO`, quatro degraus depois. A condição
continua certa (desperdiçar montagem e execução para reencontrar o parecer), o argumento é que
estava errado.

Menores, do mesmo lote: a anotação do `DEC-004` foi inserida **no meio da lista de bullets** (a do
`DEC-005`, que ela imita, fica depois de um parágrafo fechado); §4 diz 119 aceitas e §6 diz 122,
ambas datadas do mesmo dia sem dizer que são instantes diferentes; os números do §6 não citam
fonte, contra a regra do próprio §4; e a primeira asserção do segundo teste `Z-041` passa por
vacuidade contra o código antigo.

## O menor conserto

Um ato, seis pontos:

1. **Fome:** na faixa 7, pular candidata que já foi servida a `ATORES_ANTES_DE_ESCALAR` atores
   distintos sem transição (`atoresQueBateram(dir, "bloqueada")`, telemetria que já existe e já é
   gravada por `registrarTentativa`), com a recusa nomeada. Esgotadas as candidatas, a rodada cai
   para a montagem e a tarefa continua servível no degrau 13. A fome fica limitada a 2 rodadas por
   pasta, em vez de ilimitada.
2. **Modo vinculado:** guardar a faixa 7 com `!tarefaAlvo`, como as outras condições de fora do
   laço já fazem.
3. **Custo:** calcular os pareceres bloqueantes **uma vez por rodada** com
   `revisao-critica.bloqueios(raiz)` (uma varredura, um `Map` de alvo para pareceres) e passar o
   mapa a `causaDoBloqueio`, em vez de uma varredura por tarefa.
4. **Tabela:** corrigir 10/11, acrescentar a linha da zeladoria, dizer que a escalada dispara de
   dentro do laço, e trocar "faixa 11" por "faixa 10" na prosa.
5. **Números:** 23 em vez de 21, "faixas 1-6 e 8-11" em vez de "estados 1 a 10", "5 de 5", e
   reescrever o comentário da terceira condição citando `PARECER_BLOQUEANTE_ABERTO` em
   `tarefas.js` como a porta que nega, quatro degraus depois.
6. **`DEC-004`:** mover a anotação para depois da lista, datar os dois instantes, e citar a fonte
   dos números do §6.

**Verificação:** três testes novos — a faixa cede depois de dois atores sem transição; `--tarefa`
vinculado a uma bloqueada de causa caída continua devolvendo `null`; e um controle no teste do
parecer (com o parecer `resolvida`, a mesma fixture passa a servir a bloqueada), que é o que faz a
primeira asserção discriminar. Medir o tempo do despertar antes e depois em cópia da fila, com as
faixas altas vazias, e publicar os dois números. Tabela conferida contra o array por script, não
por leitura. `npm test` e `validar.js` verdes.
