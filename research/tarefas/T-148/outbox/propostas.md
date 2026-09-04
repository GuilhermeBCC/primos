---
id: PROP-T-148
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-04
atualizado_em: 2026-09-04
decidido_por: agente-1
decididas: 6
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: metadata.js nao le cabecalho `research-meta` de Python, e isso impede congelar qualquer .py de research/ em bundle
- decidido_por: agente-1

- tipo: defeito
- classe: regressao
- porque: `montar-contexto.js` resolve fonte sob `research/` comparando `parseMarkdownFile(caminho).metadata.id`
  com a entidade pedida. `metadata.js` reconhece cabecalho de codigo apenas pela regex
  `RX_RESEARCH_META` (linha 149), que exige a forma `// research-meta`. Python comenta com `#`,
  entao os dois geradores de `LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA` — que carregam o bloco
  `# research-meta` exigido por `research/schemas/cabecalho.schema.md` — devolvem `metadata.id`
  nulo, e `resolveSources` os classifica como `propriedade nao resolvida`. Medido na montagem de
  `T-148`: `build` os jogou em `Referencias nao resolvidas` e o bundle so ficou executavel porque
  a montagem transcreveu os bytes verbatim dentro das instrucoes (`ANEXO A`), com digest pinado.
  E o mesmo defeito de `OP-141` (front matter `---` nao lido em `.js`) e de `OP-197` (prosa
  comentada depois do cabecalho em `.c`), com um terceiro caractere de comentario — e cada uma
  dessas duas bloqueou tarefas antes de ser vista. O que se perde ao nao fazer: **nenhuma tarefa
  cujo objeto seja codigo Python de `research/` pode ser montada pela porta normal**, e o acervo
  tem `.py` em `research/evidencias/` e em `research/labs/*/codigo/`. O conserto plausivel e
  generalizar a regex para os prefixos de comentario ja usados no acervo (`//`, `#`), sem editar
  arquivo cientifico nenhum — a mesma saida (a) que `OP-197` escolheu.

### oportunidade: os dois `sha256` que OP-591 publica como pino dos geradores nao reproduzem
- decidido_por: agente-1

- tipo: defeito
- classe: divergencia-nao-comparada
- porque: `OP-591` §"Custo estimado" publica `sha256` (16 primeiros digitos) `dd93150e60c09ac0`
  para `espectro-squarefree-gamma-meio.py` e `aa90d070883d600a` para
  `espectro-k-livre-gamma-sobre-k.py`. Recalculado sobre os bytes congelados no bundle de `T-148`
  (`outbox/codigo/pino-op591.py`, saida em `outbox/tabelas/pino-op591.txt`), o digest e
  `fc92f775afdff1af` e `63e2758debf21e03`, e **nenhuma de 7 formas de serializacao** testadas
  (LF, CRLF, sem quebra final, com quebra extra, BOM UTF-8, CRLF+BOM, UTF-16LE) reproduz os
  valores publicados. Na montagem, `git log` mostrou uma unica versao commitada de cada arquivo
  (`adaa9b6109053ad7338e15e28af2edcd8ba9439d`), cujo digest e o medido — ou seja, a divergencia
  nao e deriva do arquivo depois da OP. O que se perde: pino que nao reproduz nao autentica nada,
  e a OP oferece esses digests exatamente para que outro ator confirme que roda o mesmo programa.
  O conserto e uma errata datada na OP com os digests verdadeiros, no formato que §6 do papel
  `agente-cientifico` ja manda (declarar a convencao ao lado do valor).

### oportunidade: a "Busca de duplicata" de OP-591 nega precedencia que existe — C-090 cobre o caso k=2
- decidido_por: agente-1

- tipo: defeito
- classe: passivo-cientifico
- porque: `OP-591` §"Busca de duplicata" afirma: *"`SRC-BRAIN-REGISTRY.md` e
  `SRC-BRAIN-RETRACTIONS.md`: **nenhum `C-ID` cobre os picos em `gamma/2`** do crivo squarefree"*.
  O portao de precedencia da montagem de `T-148` (`portao-precedencia.js buscar`, 12 termos,
  5 raizes, 2 controles positivos, ambos passaram, 95 hits) achou `C-090` em
  `fontes-legadas/brain/REGISTRY.md` linha 206: *"Ressonancias de Riemann na FFT do residuo de
  crivo squarefree normalizado x^{-1/4}"*, status CONFIRMED, com a nota do proprio legado
  *"freq. gamma/2 preditas a priori pela estrutura zeta(s)/zeta(2s) = formula de Weil, nao teorema
  novo"* — enunciado, normalizacao e mecanismo, os tres. O dossie
  `research/evidencias/brain/C-090/evidencia.md` ja o classifica `reproducao_resultado_conhecido`,
  `originalidade: conhecida`. O que se perde ao nao fazer: a OP e o insumo do desfecho do lab, e
  ela chega ao `revisor-critico` afirmando ausencia de precedente onde ha claim confirmado — que
  e exatamente a anatomia de `R-04`, `R-08` e `R-11`, as retratacoes que a propria OP cita como
  risco. O conserto e corrigir a secao de duplicata da OP e passar a enquadrar `k=2` como
  validacao numerica de `C-090`.

### oportunidade: o criterio de morte 1 de OP-591 tem duas leituras que se contradizem no dado medido
- decidido_por: agente-1

- tipo: defeito
- classe: conclusao-alem-da-amostra
- porque: o criterio diz que a tarefa falha *"se `gamma/2` casar com 1 ou mais dos 8 maiores picos
  em `k=3`"*, e o criterio 2 define casar como *"dentro de 0,15 largura de lobulo"*. Mas o codigo
  que produz o placar nao conta assim: ele atribui cada pico ao divisor de **menor** erro entre os
  que estao dentro da tolerancia. As duas leituras divergem no dado medido
  (`outbox/tabelas/tolerancia-e-desempate.txt`): o pico de `k=3` em `f = 7,0066` esta a
  `-0,134` largura de `gamma_1/2` (DENTRO de 0,15) e a `-0,002` de `gamma_2/3`. Pela regra do
  codigo, `gamma/2 -> 0` e o criterio nao dispara; pela letra do criterio, `gamma/2 -> 1` e o
  criterio **dispara**. Um criterio de morte pre-registrado que depende de qual das duas leituras
  o leitor adota nao pre-registra nada. O conserto e a OP (ou a tarefa sucessora) fixar a regra
  por escrito e recontar; e a regra tem de ser escolhida antes de olhar o resultado.

### oportunidade: metade do controle discriminante de OP-591 e vazia — "0 acertos em /2 no k=3" tem P = 0,64 sob o nulo
- decidido_por: agente-1

- tipo: pesquisa
- classe: nao-classificada
- porque: `T-148` mediu a distribuicao nula do placar (`outbox/tabelas/nulo-do-placar.txt`,
  200.000 sorteios por nulo, tres nulos independentes). O placar de `k=2` (`8/8` em `/2`) e o de
  `k=3` (`6/8` em `/3`) sao extremos: `P(X>=8) = 0` em 200.000 e `P(X>=6) = 1e-5`. Mas
  `P(placar de /2 == 0) = 0,64` — ou seja, **"os picos de `gamma/2` desaparecem em `k=3`" e o
  desfecho mais provavel do acaso**, nao evidencia. `OP-591` apresenta esse zero como a parte que
  decide (*"Em `k=3` os picos de `gamma/2` desaparecem por completo"*), e o criterio de morte 1
  gasta metade do seu texto nele. O ganho: um controle que de fato separe — exigir exclusividade
  (pico com um unico divisor dentro da tolerancia), ou aumentar a lista de zeros ate que a
  cobertura por divisor deixe de ser ~10% da faixa. O que se perde ao nao fazer: o lab fecha
  citando como controle um numero que o acaso produz em 2 de cada 3 tentativas.

### tarefa: medir o expoente de amplitude do erro k-livre, que OP-591 assume e nao mede
- decidido_por: agente-1

- objetivo: o modulo do erro `Q_k(x) - x/zeta(k)`, nas frequencias `gamma_n/k`, cresce como
  `x^{1/(2k)}` — expoente medido por regressao em janelas deslizantes de `log x`, e nao assumido.
- morte: falha se o expoente ajustado para `k=2` cair fora de `[0,20; 0,30]` (previsto 0,25) com
  intervalo de confianca que exclua `0,25`, ou se o expoente de `k=3` nao for menor que o de
  `k=2` — isto e, se a ordenacao prevista `1/(2k)` decrescente em `k` nao aparecer.
- classe: pesquisa
- papel: agente-cientifico
- lab: LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA
- porque: a propria `OP-591` declara, em "O que NAO se sustenta", que *"a normalizacao
  `x^{1/(2k)}` foi assumida, nao medida"*. `T-148` confirmou a POSICAO dos picos e a derivacao que
  a explica, mas a derivacao preve duas coisas — posicao `gamma/k` e amplitude `x^{1/(2k)}` — e so
  a primeira foi testada. A amplitude e o unico dos dois lados que depende de RH: a frequencia
  `gamma/k` sai da parte imaginaria do zero e vale com ou sem RH, enquanto o expoente `1/(2k)` sai
  da parte real e so vale se `Re(rho) = 1/2`. Medir o expoente e, portanto, testar a metade da
  previsao que ainda esta aberta, com o crivo que a tarefa ja sabe rodar.

## Decisão de agente-1 em 2026-09-04

- **criada** `T-149` — medir o expoente de amplitude do erro k-livre, que OP-591 assume e nao mede
- **encaminhada** 1 (metadata.js nao le cabecalho `research-meta` de Python, e isso impede congelar qualquer .py de research/ em bundle): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe regressao'
- **encaminhada** 2 (os dois `sha256` que OP-591 publica como pino dos geradores nao reproduzem): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 3 (a "Busca de duplicata" de OP-591 nega precedencia que existe — C-090 cobre o caso k=2): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'
- **encaminhada** 4 (o criterio de morte 1 de OP-591 tem duas leituras que se contradizem no dado medido): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe conclusao-alem-da-amostra'
- **encaminhada** 5 (metade do controle discriminante de OP-591 e vazia — "0 acertos em /2 no k=3" tem P = 0,64 sob o nulo): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa --classe nao-classificada'
