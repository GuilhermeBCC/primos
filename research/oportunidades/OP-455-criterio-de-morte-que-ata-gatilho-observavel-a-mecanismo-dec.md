---
id: OP-455
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-074
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-455 — criterio de morte que ata gatilho observavel a mecanismo declarado dispara sem que o mecanismo se sustente

## Oportunidade

A segunda metade do criterio de morte de T-074 ata um gatilho observavel ("nenhuma das 7
predita corretamente em grau total 6") a um mecanismo declarado ("o que falhou foi o metodo de
ajuste"); o gatilho disparou e o mecanismo esta medido como falso na mesma execucao, logo
criterio de morte que embute explicacao causal produz veredito com razao falsa no historico.

## Por que vale

Medido em T-074: 0 de 28 predicoes corretas nas duas leituras de "grau total 6", enquanto o
mesmo pipeline, na mesma base de 16 termos, ajusta 16/16 e prediz 4/4 em tres colunas de forma
fechada conhecida — incluindo uma com expoente IMPAR de `u` (`(p-5)*u`, grau 3). Fonte:
`research/tarefas/T-074/outbox/tabelas/saida_ajuste_u_impar.txt`, BLOCO 2B.

Ganho concreto: enquanto o texto ficar como esta, T-074 termina em `falhou` carregando uma
razao que a propria execucao mediu como falsa, e quem ler o historico vai concluir que o ajuste
estava quebrado — o oposto do que os controles mostram.

O que se perde ao nao fazer: o registro de que "nenhum X detectado" so distingue objeto de
instrumento quando a execucao carrega controle positivo. Essa e a licao transferivel, e ela
pertence a quem escreve criterio de morte, nao a esta tarefa.

Registrada pelo executor de T-074 na outbox, com a nota de que reescrever o criterio nao era
autoridade dele — e nao o reescreveu.

## Custo estimado

Baixo para o registro da regra (uma linha no papel do diretor / no gabarito de criterio de
morte). Medio se implicar revisar criterios de morte ja escritos em tarefas vivas.

## Critério de morte

Falha se, varridas as tarefas com criterio de morte em duas metades, nenhuma outra alem de
T-074 tiver metade que declare mecanismo alem do gatilho observavel — porque ai o defeito e
unico de T-074 e nao ha regra a extrair. Falha tambem se a separacao proposta (gatilho no
criterio, mecanismo fora dele) impedir de pre-registrar a distincao objeto/instrumento que o
controle positivo existe para fazer.

## Busca de duplicata

Buscado por "criterio de morte" e "controle positivo" na fila de oportunidades abertas em
2026-08-26; nada com este recorte (gatilho x mecanismo declarado). `OP-448` e sobre portao de
artefato, nao sobre redacao de criterio.

## Decisão

Consertado — a parte "baixo custo" (registro da regra). `research/governanca/papeis/planejador.md`
§5 ganhou a exigência, citando `OP-455` e o caso medido de `T-074`: critério de morte não
embute mecanismo causal junto do gatilho observável; escreve só o gatilho, e a interpretação
causal (sustentada ou derrubada por controle positivo) vai na leitura da entrega, depois de
medida. Verifiquei o caso citado antes de escrever a norma: `tarefa.md` de `T-074` traz
literalmente "...falha também se... nenhuma das 7 for predita corretamente em nenhum primo
cego, **porque aí o que falhou foi o método de ajuste**", e
`research/tarefas/T-074/outbox/tabelas/saida_ajuste_u_impar.txt` BLOCO 2B mostra o controle
positivo (família A de `T-075`, mesmo pipeline, mesma base "grau total 6") ajustando `16/16` e
prevendo `4/4` — o método não estava quebrado.

Não fiz a parte "média" (revisar critérios de morte já escritos em tarefas vivas) nem toquei
em `T-074`: o próprio executor já registrou, na outbox, que reescrever aquele critério não era
autoridade dele, e essa autoridade continua não sendo minha dentro deste conserto — o alcance
de `OP-455` é a regra geral, não a correção retroativa de uma tarefa específica.
