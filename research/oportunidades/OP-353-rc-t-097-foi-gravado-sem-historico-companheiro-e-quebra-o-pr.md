---
id: OP-353
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-073, preflight final de saneamento-b em 2026-08-24
papel_alvo: revisor-critico
criado_em: 2026-08-24
medido_em:
  - research/revisoes/RC-T-097-a-entrega-sustenta-o-cruzamento-medido-antes-da-mudanca-de-v.md@01a3981cfb62
atualizado_em: 2026-08-25
---

# OP-353 — RC-T-097 foi gravado sem historico companheiro e quebra o preflight

## Oportunidade

O `npm run research:preflight` executado ao fim da rodada de `T-073` falhou porque
`research/revisoes/RC-T-097-a-entrega-sustenta-o-cruzamento-medido-antes-da-mudanca-de-v.md`
estava visivel sem o historico companheiro exigido. Na conferencia imediatamente posterior,
`Test-Path` ja devolveu `True` para o `.log.md`: a falta foi transitoria e coincidiu com uma
escrita concorrente, em vez de ser defeito persistente do parecer.

O achado falseavel e a janela de inconsistencia: a criacao de parecer e historico pode ficar
visivel em dois atos, permitindo que um preflight concorrente observe apenas o primeiro.

## Por que vale

O preflight e o portao obrigatorio de toda rodada. Uma janela curta entre os dois arquivos
faz uma entrega correta parecer invalida e obriga o agente de outra tarefa a registrar um
impedimento alheio. Sem tratamento, quanto mais atores escrevem em paralelo, mais o gate
global mistura defeito real com artefato de concorrencia.

## Custo estimado

Baixo para medir: repetir criacoes de parecer em raiz temporaria enquanto outro processo roda
o validador. Baixo ou medio para corrigir, conforme a saida escolhida: escrita atomica do par
sob lock, ou uma repeticao curta e limitada do validador somente para historico companheiro
ausente de arquivo recem-criado.

## Critério de morte

A tarefa derivada falha se uma bateria concorrente de criacao de parecer mais preflight nao
conseguir observar uma unica vez o `.md` sem o `.log.md`. Falha tambem se a ferramenta que
criou `RC-T-097` demonstrar que os dois arquivos sao publicados atomicamente e que a falha
medida veio de uma edicao manual fora dela.

## Busca de duplicata

`rg -l "RC-T-097|sem historico companheiro" research/oportunidades --glob "*.md"` devolveu
somente este documento e seu historico. Nenhuma duplicata encontrada.

## Decisão

**Encerrada em 2026-08-25, absorvida no conserto de `OP-380`.** A criação de parecer já
publica o histórico no mesmo comando e desfaz o parecer se essa criação falhar. Para a janela
inevitável entre os dois nomes no sistema de arquivos, o preflight agora relê por até 100 ms
somente o companheiro ausente; ausência persistente continua sendo erro.

A regressão inicia um segundo processo que publica o `.log.md` 30 ms depois da listagem e
confirma que a releitura o encontra. Em seguida remove o arquivo e confirma que a espera
limitada não mascara uma ausência real.
