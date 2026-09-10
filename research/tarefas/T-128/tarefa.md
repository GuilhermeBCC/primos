---
id: T-128
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-128
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 0
criterio_de_morte: (a) DUPLICATA: se ja existir rota autorizada para a transicao em outra ferramenta e ela so nao estiver documentada, a tarefa FALHA por duplicata e registra ONDE a rota mora — escrever um segundo caminho para o mesmo ato seria criar o dual-write que a arquitetura proibe. (b) PORTAO FROUXO: se o comando escrito promover entidade cujo `compare-claim` nao devolva `ok`, ou que tenha parecer bloqueante aberto, ou que nao esteja em `preparada`/`validada`, ele e porta sem portao e a tarefa falha — a prova e um teste que TENTA cada um dos tres e espera recusa. (c) REGRESSAO: se `npm test` ou `node research/ferramentas/validar.js` passarem a falhar por causa desta mudanca, a tarefa falha.
criado_em: 2026-08-31T21:26:29.282Z
atualizado_em: 2026-09-10T01:28:50.822Z
---

# T-128 — dar a migrar.js o comando que promove entidade de preparada para migrada, com os quatro portoes

## Objetivo

Dar a `migrar.js` o comando que falta: promover entidade de `preparada` para `migrada`. Hoje a ferramenta tem `prepare-claim`, `prepare-retraction` e `compare-claim`, e NENHUM comando que mude a fase em `research/migracao/propriedade.md`. A transferencia de autoridade — o ato central da migracao inteira — so seria possivel por edicao a mao de superficie canonica, sem portao e sem registro proprio. Medido em ato por `T-126`, que completou o dossie de `C-074` e parou no passo seguinte por nao haver rota.

## Instrucoes

ORIGEM: ordem direta do dono em 2026-08-31, depois de `T-126` medir a ausencia em ato. A mesma
proposta esta em `research/tarefas/T-126/outbox/propostas.md` e NAO foi confirmada — o executor
de `T-126` nao pode confirmar as proprias propostas. Se o revisor de `T-126` confirmar aquela
proposta depois, a tarefa nascida dali e duplicata desta e deve ser recusada citando este ID.

O QUE FAZER:

1. ANTES DE ESCREVER, procurar a rota que talvez ja exista. Se `promover` ja for possivel por
outra ferramenta, o ramo (a) do criterio de morte manda FALHAR e registrar onde. Procure em
`research/ferramentas/*.js` por quem escreve a coluna `Fase` de `propriedade.md`.

2. O ATO, e ele e exatamente este: na linha da entidade em `research/migracao/propriedade.md`,
a coluna `Fase` vai de `preparada` (ou `validada`) para `migrada` E a coluna `Origem atual` vai
de `obsidian` para `research`. As duas juntas: `propriedade.js` valida que fase `migrada` exige
`origem_atual: research` (`researchOwned`/`expectedOrigin`), entao mudar so uma derruba o
validador. A coluna `Atualizado em` recebe o instante.

3. OS PORTOES, todos obrigatorios e todos com teste que exercita a RECUSA:
   (i) a entidade existe no manifesto e esta em `preparada` ou `validada`;
   (ii) `compare-claim` devolve `ok: true` — promover dossie que diverge do legado transferiria
   autoridade para uma copia que ja nao bate;
   (iii) nenhum parecer bloqueante aberto contra a entidade (`revisao-critica.js` exporta
   `bloqueios`); `validar.js` ja recusa isso DEPOIS, e o portao existe para nao chegar la;
   (iv) o arquivo de `Destino` existe em disco.

4. O QUE MUDA DEPOIS, e o comando tem de conferir: ao entrar em `migrada` a entidade SAI da
isencao de fase de `validar.js` (`FASES_ISENTAS = preparada, validada`) e as regras plenas
voltam. Rode `validar.js` depois de escrever; se ele reprovar por causa da promocao, DESFACA a
escrita e devolva o erro — promover nao pode deixar o repositorio invalido.

5. REGISTRO: `propriedade.md` tem `.log.md` companheiro e a escrita passa por `appendHistory`,
como `recertificar.js` ja faz. O `motivo` diz a CAUSA, nao o ato.

6. TESTE, em `research/testes/`: um caso feliz e os tres de recusa do item 3. Use raiz
temporaria; nao promova entidade de producao no teste.

ENTRADAS POR CAMINHO: `research/ferramentas/migrar.js`;
`research/ferramentas/propriedade.js` (`PHASES`, `validateOwnership`, `researchOwned`);
`research/ferramentas/validar.js` (`FASES_ISENTAS`, `validateCriticalReviews`);
`research/ferramentas/recertificar.js` (o padrao de reescrever celula por linha exata, e nao
por regex global); `research/migracao/propriedade.md`;
`research/tarefas/T-126/outbox/resultado.md` secao 5, que lista o que falta para `C-074`.

O QUE NAO FAZER: NAO promover nenhuma entidade de producao nesta tarefa — escrever o comando e
uma coisa, usa-lo e outra, e usar exige parecer e ator distinto. Nao atribuir classificacao
epistemologica. Nao mexer em `fontes-legadas/`. Nao afrouxar `validar.js` para o comando passar:
se o validador reprovar uma promocao, o defeito e da promocao.

CRITERIO DE ACEITACAO: a entrega mostra o comando, os quatro portoes com o teste que exercita a
recusa de cada um, a saida de `npm test` e de `validar.js`, e declara o que o comando
deliberadamente NAO faz.
