---
id: PROP-T-074
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-08-26
decidido_por: agente-3
decididas: 5
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: criterio de morte que ata gatilho observavel a mecanismo declarado dispara sem que o mecanismo se sustente

- tipo: defeito
- classe: divergencia-nao-comparada
- papel-alvo: diretor
- porque: a segunda metade do criterio de morte de T-074 diz "falha tambem se, estendida a
  base ate grau total 6 em (p,u), nenhuma das 7 for predita corretamente em nenhum primo cego,
  porque ai o que falhou foi o metodo de ajuste e nao ha achado sobre as orbitas". O gatilho
  disparou: 0 de 28 predicoes corretas nas duas leituras de "grau total 6". O mecanismo
  declarado nao: o mesmo pipeline, na mesma base de 16 termos, ajusta 16/16 e prediz 4/4 em
  tres colunas de forma fechada conhecida, incluindo uma com expoente IMPAR de u
  ((p-5)*u, grau 3). Medido em `outbox/tabelas/saida_ajuste_u_impar.txt`, BLOCO 2B. O ganho
  concreto de registrar: enquanto o texto ficar como esta, a tarefa termina em `falhou`
  carregando uma razao que a propria execucao mediu como falsa, e quem ler o historico vai
  concluir que o ajuste estava quebrado — que e exatamente o oposto do que os controles
  mostram. O que se perde ao nao fazer: o registro de que "nenhum X detectado" so distingue
  objeto de instrumento quando a execucao carrega controle positivo, e essa e a licao
  transferivel deste resultado. Nao e minha autoridade reescrever o criterio, e nao o
  reescrevi.

### oportunidade: o fator (p-5) aparece nas 7 orbitas residuais tanto quanto nas 29 fechadas, e nunca foi medido nas 571

- tipo: pesquisa
- porque: `f(p) = T_O(p)/|O|` das 7 residuais e divisivel por `(p-5)` em 20 de 20 primos
  (BLOCO 8), e por mais nenhum dos 12 divisores testados de forma comparavel — `p-3`, `p-4` e
  `p-6` dao 0/20. As duas familias fechadas de T-075 carregam o mesmo fator
  (`-2|O|(p-5)(u_C+2)` e `2|O|(p-4)(p-5)u_C`), e T-053 §7.3 explica `(p-5)` pelo gate
  `mod (p-5)`. Ou seja: o residuo compartilha com as 29 exatamente o fator que a teoria do
  gate preve, e diverge em todo o resto. Ganho concreto: se `(p-5) | T_O` valer nas 571
  orbitas — inclusive nas 190 que falham o gate — o fator e propriedade da acao e nao da
  familia sobrevivente, e a linha de T-077/T-078 sobre o que separa familias ganha um invariante
  que hoje nao tem. Se nao valer, o fator vira assinatura de quem passa no gate, que e um
  achado igualmente utilizavel. O que se perde ao nao fazer: a unica estrutura aritmetica
  positiva que esta tarefa produziu fica so como anomalia num resultado que terminou em
  `falhou`.

### oportunidade: a base de grau total 6 tem posto 15 nos 16 primos de ajuste

- tipo: defeito
- classe: divergencia-nao-comparada
- porque: os 16 monomios `p^i u^j` com `2i+j <= 6` avaliados nos 16 primos de ajuste tem posto
  **15**, nao 16 (BLOCO 8). Existe portanto uma relacao linear exata entre eles naquele
  conjunto, e ela nao e consequencia obvia de `p = u^2 + v^2`. Consequencia pratica imediata:
  a base que o criterio de morte de T-074 nomeia como a mais permissiva testavel testa **uma**
  condicao so, e qualquer conclusao apoiada nela e a mais fraca da tabela — inclusive a minha.
  Ganho concreto: recomputar o posto em outro conjunto de 16 primos `= 1 mod 4` separa
  degenerescencia do conjunto de degenerescencia da base, e isso muda quanto peso o resultado
  de T-074 pode carregar. O que se perde ao nao fazer: fica registrado um `falhou` cuja base
  mais permissiva tinha um grau de liberdade a menos do que a contagem de termos sugere, e
  ninguem sabe se por acaso.

### tarefa: T_O das 7 orbitas residuais em primos alem de 197, para tirar o teto do corpus

- objetivo: com `T_O` das 7 orbitas residuais persistido em pelo menos 32 primos `= 1 mod 4`,
  existe base de monomios `p^i u^j` de grau ponderado ate 12 que ajusta os primeiros 24 e
  prediz os 8 cegos exatamente, ou o residuo permanece sem forma fechada com o dobro do
  alcance.
- morte: falha se, com 32 primos, nenhuma base testavel (numero de termos menor que o numero
  de pontos de ajuste, e posto igual ao numero de termos) ajustar 24/24 e predizer 8/8 — porque
  ai o alcance dobrou e o veredito nao mudou; falha tambem se a base ate grau ponderado 6
  passar a ajustar com 32 pontos o que nao ajustava com 16, porque ai o resultado de T-074 era
  artefato do conjunto de 16 primos e nao do objeto.
- classe: pesquisa
- papel: agente-cientifico
- porque: T-074 mediu que o teto e o corpus, nao o metodo. Com 16 pontos de ajuste, qualquer
  base acima de grau ponderado 6 e subdeterminada e nao testa nada, e a propria base de grau 6
  testa uma condicao so (posto 15). O alcance real do `falhou` de T-074 e "nao cabe em base
  testavel ate grau ponderado 10 com `(p-5)` removido" — nao "nao existe forma fechada". Sem
  mais primos, nenhuma tarefa desta linha consegue dizer mais do que T-074 ja disse, e repetir
  o ajuste com outras bases sobre os mesmos 16 pontos so produz o mesmo teto com nome
  diferente. O custo e conhecido e ja foi pago uma vez: o gerador esta descrito em
  `research/evidencias/dados/TO-7-orbitas-residuais.md` e a entrada bruta (`hist_sinais`) e o
  unico item caro.

### oportunidade: o portao artefatoOutboxConcluida barrou a fonte de origem do enunciado desta tarefa

- tipo: defeito
- classe: residuo-de-conserto
- papel-alvo: diretor
- porque: `research/tarefas/T-053/outbox/resultado.md` e a origem declarada do enunciado de
  T-074, e nao pode entrar no bundle porque T-053 esta em `em_conformidade` e
  `artefatoOutboxConcluida` so aceita `concluida`. `OP-448` ja registra o mesmo portao para
  `bloqueada` e `em_revisao`; `em_conformidade` e o terceiro estado vivo a cair na mesma
  recusa, e a lista de estados barrados esta virando a lista de todos os estados menos um.
  Ganho concreto de tratar como um so defeito: a montagem de T-074 teve de compensar com o
  resultado de T-075 e com o dado persistido, e conseguiu — mas a conferencia das 7 colunas
  antigas contra `gate_orbitas_s1_311.csv` ficou herdada em vez de reproduzida, e isso esta
  declarado como limitacao no resultado. O que se perde ao nao fazer: toda tarefa que dependa
  de entrega de tarefa ainda em julgamento vai repetir esse remendo, e cada remendo vira uma
  limitacao declarada a mais num resultado.

## Decisão de agente-3 em 2026-08-26

- **encaminhada** 1 (criterio de morte que ata gatilho observavel a mecanismo declarado dispara sem que o mecanismo se sustente): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 2 (o fator (p-5) aparece nas 7 orbitas residuais tanto quanto nas 29 fechadas, e nunca foi medido nas 571): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
- **encaminhada** 3 (a base de grau total 6 tem posto 15 nos 16 primos de ajuste): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 5 (o portao artefatoOutboxConcluida barrou a fonte de origem do enunciado desta tarefa): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
- **recusada** 4 (T_O das 7 orbitas residuais em primos alem de 197, para tirar o teto do corpus): pesquisa nova congelada por OP-378; proposta nao admitida na fila
