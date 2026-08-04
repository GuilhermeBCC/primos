# Diario de pesquisa

Este arquivo recebe um resumo de cada ciclo automatizado ou manual.

## Inicio

- foco inicial: analisar a sequencia `total_inf` e o complemento `1 - total_inf`;
- baseline teorica: produto de Mertens;
- primeira meta: medir constantes, residuos e sinais de termos de segunda ordem.

## Ciclo 2026-03-28T15-47-20-546Z

- limite: 100000
- quantidade de primos: 9592
- ultimo primo: 99991
- total_inf final: 0.951247082149
- media da cauda para restante * ln(p): 0.561295213291
- constante de referencia e^-gamma: 0.561459483567
- residual final: 0.000015214506
- correlacao gap/oscilacao: 0.000090355030
- arquivos: `pesquisa/dados/sequencia-100000-2026-03-28T15-47-20-546Z.json`, `pesquisa/relatorios/analise-100000-2026-03-28T15-47-20-546Z.md`

## Ciclo 2026-03-28T15-47-55-130Z

- limite: 1000000
- quantidade de primos: 78498
- ultimo primo: 999983
- total_inf final: 0.959361789828
- media da cauda para restante * ln(p): 0.561434594575
- constante de referencia e^-gamma: 0.561459483567
- residual final: 0.000001632424
- correlacao gap/oscilacao: 0.000357034225
- arquivos: `pesquisa/dados/sequencia-1000000-2026-03-28T15-47-55-130Z.json`, `pesquisa/relatorios/analise-1000000-2026-03-28T15-47-55-130Z.md`

## Ciclo do diretor 2026-07-19 (verificacao)

- diretor leu estado.md, hipoteses.md, avancos.md, cauda do diario.md e a
  fila de propostas;
- tarefa delegada T-001 (exploracao do briefing B-001) segue com status
  "pendente": o executor ainda nao a iniciou; nao ha nota N-001 nem
  resultado a processar;
- fila de propostas vazia; nenhuma pendencia de escalada ao usuario;
- orcamento da semana: 0 ciclos consumidos ate agora (as duas entradas
  anteriores do diario sao de 2026-03-28, fora da semana corrente);
- decisao: nenhuma acao de direcao nova. Nao ha "nenhum trabalho em
  andamento" (ja existe T-001 pendente), entao nenhum briefing novo foi
  emitido. Diretor aguarda o executor concluir T-001 no proximo ciclo.

## Ciclo ocioso do diretor 2026-07-19 (segunda verificacao)

- diretor releu protocolo.md, constituicao.md, estado.md, hipoteses.md,
  avancos.md e a cauda do diario.md;
- T-001 (exploracao do briefing B-001) segue "pendente": executor ainda nao
  iniciou, sem nota N-001; fila de propostas vazia; nenhuma pendencia de
  escalada;
- como nao havia decisao pendente, este ciclo foi tratado como ciclo ocioso
  (nao delega tarefa nova, nao conta no orcamento de exploracoes/confirmacoes);
- contribuicao de baixo custo escolhida: levantamento bibliografico. Pesquisa
  na web sobre a taxa classica do termo de correcao do produto de Mertens
  (Rosser & Schoenfeld 1962; Dusart) e registro do resumo em `direcoes.md`
  como L-001, com leitura sobre a possibilidade de H3 estar ajustando o
  expoente errado do residual absoluto (`1/ln(p)^2` vs. `1/ln(p)^3` ou mais
  rapido sugerido pela literatura classica);
- orcamento da semana: ainda 0 ciclos de exploracao/confirmacao consumidos
  (ciclo ocioso nao conta);
- nenhuma tarefa nova delegada; proxima acao continua sendo processar T-001
  quando o executor concluir.

## Ciclo ocioso do diretor 2026-07-19 (terceira verificacao)

- diretor releu protocolo.md, constituicao.md, estado.md, hipoteses.md,
  avancos.md e a cauda do diario.md;
- T-001 transicionou de "pendente" para "em execucao desde
  2026-07-19T20:40:54-03:00" (poucos minutos antes desta verificacao, hora
  local ~20:42); ainda sem nota N-001 e sem arquivos novos em
  `lab/notas/` ou `lab/scratch/` (apenas templates/README) — sem sinal de
  travamento, dentro do prazo de 6h;
- fila de propostas vazia; nenhuma pendencia de escalada; orcamento da
  semana: 0 ciclos de exploracao/confirmacao consumidos ate agora (ciclos
  ociosos nao contam);
- como nao havia decisao pendente, ciclo tratado como ocioso: contribuicao de
  baixo custo escolhida foi acompanhamento, registrada como A-001 em
  `direcoes.md`, documentando a transicao de status de T-001 sem intervir na
  tarefa em andamento;
- nenhuma tarefa nova delegada; proxima acao continua sendo processar T-001
  (nota N-001) quando o executor concluir, ou tratar como timeout se
  passarem 6h desde 20:40:54-03:00 sem conclusao.

## Ciclo do diretor 2026-07-19 (processamento de T-001 / N-001)

- diretor releu protocolo.md, constituicao.md, estado.md, hipoteses.md,
  avancos.md, cauda do diario.md e a nota N-001;
- T-001 estava "concluida", resultado `N-001-residuo-segunda-ordem.md`.
  N-001 encontrou estrutura real de segunda ordem (forma `c2/ln^2 + c3/ln^3`
  bate melhor que `c2/ln^2` sozinho, colapsa por escala) mas recomendou
  literalmente "explorar mais" porque os coeficientes ajustados nao
  estabilizam entre 10^2..10^6;
- decisao: **formalizar proposta P-001** em vez de seguir a recomendacao
  literal da nota. Motivo: o levantamento bibliografico L-001 (registrado
  num ciclo ocioso anterior) ja da um candidato de UM parametro
  (`c3/ln(p)^3`, motivado por Rosser-Schoenfeld 1962 / Dusart) que
  reinterpreta a instabilidade de `c2` como sintoma de ajustar o expoente
  errado — testavel diretamente por predicao fora da amostra na faixa limpa
  10^6..10^7, sem exigir uma segunda exploracao. Emitir um novo briefing em
  vez disso teria, alem do mais, estourado a proporcao 1 exploracao : 2
  confirmacoes do Artigo 6.1 (ja consumida a exploracao de partida, 0
  confirmacoes concluidas);
- `pesquisa/propostas/P-001-expoente-residuo-absoluto.md` criada (SEM bloco
  de criterios, Artigo 1.1), status "em revisao"; `propostas/fila.md`
  atualizada; N-001 atualizada com o desfecho; D-001 e D-002 em
  `direcoes.md` marcados como incorporados a P-001;
- tarefa delegada **T-002** (revisao-adversarial de P-001) criada em
  `estado.md`, aguardando o executor Opus em contexto limpo (Artigo 1.2);
- **incidente registrado por transparencia**: ao tentar checar `--help` de
  `research:nulos` e `research:oraculo`, os scripts executaram com
  parametros padrao (limite 100000) por nao suportarem essa flag — o
  diretor NAO deveria executar experimentos. Arquivos gerados
  (`pesquisa/dados/nulos-100000-...json`, `.../oraculo-100000-...json` e
  relatorios correspondentes) ficam registrados, nao foram lidos como dado
  bruto nem usados para embasar P-001, e estao na faixa ja contaminada
  (<=10^6); a propria P-001 instrui a nao reaproveita-los como evidencia.
  Nenhuma delecao foi feita;
- orcamento da semana: este e o 2o ciclo nao-ocioso da semana (T-001 foi o
  1o); exploracoes desde a ultima confirmacao = 1 (sem alteracao — este
  ciclo nao foi uma exploracao); confirmacoes concluidas = 0; nenhuma
  pendencia de escalada ao usuario;
- proxima acao: aguardar T-002 (parecer + criterios de P-001) para entao
  aceitar a proposta (define classe final, entra na fila) ou retira-la com
  motivo.

## Ciclo ocioso do diretor 2026-07-20

- diretor releu protocolo.md, constituicao.md, estado.md, hipoteses.md,
  avancos.md, cauda do diario.md, direcoes.md, P-001 e fila.md;
- no inicio do ciclo T-002 (revisao adversarial de P-001) estava "pendente";
  durante a verificacao o executor iniciou o trabalho e o status mudou para
  "em execucao desde 2026-07-20T03:02:49Z" — dentro do prazo de 6h, sem
  sinal de travamento; em nenhum dos dois momentos havia decisao pendente
  para o diretor, entao o ciclo foi tratado como ocioso;
- contribuicao de baixo custo escolhida: levantamento bibliografico.
  Pesquisa na web sobre (a) a expansao assintotica completa da soma aditiva
  de Mertens (arXiv:2607.04366, artigo de 2026), possivelmente conectavel ao
  coeficiente `c3` que P-001 esta testando, mas com a conexao formal
  (soma aditiva -> produto de Mertens) NAO verificada por este levantamento;
  e (b) o mecanismo de oscilacao do produto de Mertens por desequilibrio de
  lacunas curtas/longas (arXiv:1005.4708), que sugere H4 (correlacao gap
  bruto x oscilacao, ja proxima de zero em `avancos.md`) pode estar testando
  a variavel errada — registrado como L-002 em `direcoes.md`, com ressalvas
  explicitas de que nenhuma das duas pistas foi verificada em profundidade
  (resumo de busca, nao leitura integral dos artigos) e nao deve ser usada
  no arbitro bibliografico sem essa verificacao;
- nenhuma tarefa nova delegada; T-002 nao foi tocada (Artigo 1, contexto
  limpo do revisor); nenhum briefing/proposta rascunhado a partir de L-002
  (protocolo, limites do ciclo ocioso);
- orcamento da semana: ciclo ocioso, nao conta (exploracoes desde ultima
  confirmacao seguem em 1; confirmacoes concluidas seguem em 0); nenhuma
  pendencia de escalada ao usuario;
- proxima acao: continua sendo aguardar o executor concluir T-002 (parecer +
  criterios de P-001) para entao aceitar a proposta ou retira-la com motivo.

## Ciclo do diretor 2026-07-20 (processamento de T-002 / devolucao de P-001)

- diretor releu protocolo.md, constituicao.md, estado.md, hipoteses.md,
  avancos.md, cauda do diario.md e a nota/relatorio do ciclo corrente
  (P-001 com os blocos `criterios` e "Parecer do revisor adversarial"
  preenchidos por T-002), sem ler dados brutos;
- T-002 estava "concluida". O revisor adversarial (Opus, contexto limpo,
  Artigo 1.2) NAO aprovou P-001 — veredito "DEVOLUCAO". Achou 1 defeito
  CRITICO (D1: a escada de escalas, Artigo 3.3, tem alavanca de `ln(p)`
  pequena demais na faixa de confirmacao 10^6..10^7 para discriminar
  expoente 3 de expoente 2 — a diferenca prevista entre os dois modelos e
  de so ~4.6% a ~7.3%, dentro de qualquer tolerancia razoavel de ruido),
  3 MODERADOS (D2 bordas das duas escadas nao cravadas / jardim de caminhos
  que se bifurcam; D3 estatistica testada contra as nulas nao definida na
  proposta original; D4 metricas derivadas exigidas pelos criterios sem
  script que as emita) e 2 MENORES (D5 vitoria sobre o nulo quase
  automatica; D6 numero de replicas das nulas nao fixado). O revisor NAO
  rejeitou a hipotese central (residual absoluto ~ c3/ln(p)^3) nem os
  criterios r1-r7 que ele mesmo escreveu, que considerou "exequiveis como
  pre-registro" — recomendou apenas nao seguir para confirmacao cara sem
  fechar os 4 pontos listados no parecer;
- decisao: como o protocolo so da ao diretor a opcao binaria aceitar/retirar
  (Artigo 1.3 — nao pode reinterpretar devolucao como aprovacao nem editar
  criterios), o diretor RETIROU P-001. Motivo completo registrado em
  `propostas/fila.md` (secao "Retiradas"); status atualizado dentro do
  proprio `P-001-expoente-residuo-absoluto.md` (criterios e parecer
  preservados para reaproveitamento, nao apagados). Como o revisor nao
  rejeitou a substancia, o diretor registrou D-004 em `direcoes.md`: um
  candidato de proposta revisada (P-002) que pre-fecha D1 (assumir
  explicitamente que a escada e teste de consistencia e r2 e o
  discriminante real), D2 (cravar bordas exatas das duas escadas) e D6
  (>=1000 replicas), reaproveitando a resolucao de D3/D4 ja escrita pelo
  proprio revisor em r3-r6. P-002 tera que passar por uma NOVA revisao
  adversarial em contexto limpo antes de qualquer confirmacao — o diretor
  nao se autoaprovou;
- nenhuma exploracao nova consumida (revisar proposta nao e exploracao,
  Artigo 6.1); nenhuma tentativa de anular o veredito de devolucao;
- orcamento da semana: este e o 3o ciclo nao-ocioso da semana (T-001 e o
  processamento de N-001 foram o 1o e 2o); exploracoes desde a ultima
  confirmacao seguem em 1; confirmacoes concluidas seguem em 0; sob o
  Artigo 6.3, esta e a 1a tentativa (de 2 permitidas) da ideia central do
  residual absoluto antes de arquiva-la em definitivo; nenhuma pendencia de
  escalada ao usuario (nenhuma condicao do Artigo 7 disparada — nao houve
  promocao, nem contradicao com avancos.md, nem anulacao de veredito, nem
  5 ciclos consecutivos sem ganho: este e o 1o ciclo com resultado
  inconclusivo/devolvido da serie);
- proxima acao: nao ha proposta na fila nem tarefa em execucao. No proximo
  ciclo nao-ocioso, o diretor deve escrever diretamente a proposta revisada
  P-002 (formalizando D-004, SEM bloco de criterios, Artigo 1.1) e delegar
  uma nova tarefa de revisao-adversarial em contexto limpo.

## Ciclo do diretor 2026-07-20 (escrita de P-002 / delegacao de T-003)

- diretor releu protocolo.md, constituicao.md, estado.md, hipoteses.md,
  avancos.md e a cauda do diario.md; nenhuma tarefa delegada estava pendente
  (T-002 ja processada no ciclo anterior) e a fila de propostas seguia
  vazia, entao a proxima acao ja estava definida: escrever P-002;
- escreveu `pesquisa/propostas/P-002-expoente-residuo-absoluto-revisada.md`,
  formalizando D-004 de `direcoes.md`, SEM bloco de criterios (Artigo 1.1).
  P-002 reaproveita a hipotese central e os criterios r1-r7 do parecer de
  P-001 (citados como referencia nao vinculante) e fecha, por texto, os 4
  pontos da devolucao: (D1, critico) fixa que a escada de escalas (Artigo
  3.3, r5/r6) e teste de CONSISTENCIA interna do candidato (erro cai na taxa
  que ele mesmo preve) e que r2 (MAE candidato vs rival, fora-da-amostra) e
  o discriminante real entre expoente 3 e 2 — resolvendo a alavanca fraca de
  `ln(p)` sem escalar o teto de `10^7` ao usuario; (D2) crava bordas exatas
  de 2 escadas disjuntas dentro de 10^6..10^7 (escada 1: treino
  (10^6,2*10^6]/teste (2*10^6,4*10^6]; escada 2: treino (4*10^6,7*10^6]/
  teste (7*10^6,10^7]) e a ancora de `p` (media geometrica dos extremos de
  cada bin); (D3/D4) reaproveita sem alteracao a estatistica e as metricas
  derivadas ja definidas pelo proprio revisor em r3-r6; (D6) fixa >= 1000
  replicas por modelo nulo, com seed;
- marcou D-004 em `direcoes.md` como "incorporado a P-002" (mesmo padrao
  usado para D-001/D-002 -> P-001), preservando o detalhe original abaixo;
- delegou T-003 (revisao-adversarial de P-002, contexto limpo, Artigo 1.2)
  na secao "Tarefa delegada" de `estado.md`, com instrucoes especificas para
  o revisor avaliar se o fechamento de D1/D2/D6 e suficiente e decidir se
  mantem, ajusta ou reescreve os criterios; status "pendente";
- nenhuma exploracao nova consumida (escrever proposta nao e exploracao,
  Artigo 6.1; exploracoes desde a ultima confirmacao seguem em 1;
  confirmacoes concluidas seguem em 0); sob o Artigo 6.3, esta e a 2a e
  ULTIMA tentativa permitida da ideia central do residual absoluto — se
  P-002 tambem for devolvida pelo revisor ou o veredito for REFUTADO, a
  ideia deve ser arquivada em definitivo, sem 3a tentativa;
- orcamento da semana: este e o 4o ciclo nao-ocioso da semana (dentro do
  limite de 10/semana de `orcamento.md`); nenhuma pendencia de escalada ao
  usuario (nenhuma condicao do Artigo 7 disparada nesta decisao);
- proxima acao: aguardar o executor concluir T-003 (parecer + criterios de
  P-002). No proximo ciclo nao-ocioso, o diretor le o parecer e aceita
  (fila com classe R1/R2/R3) ou retira (motivo em `propostas/fila.md`; se
  retirada, arquivar a ideia central em definitivo, 2/2 tentativas
  esgotadas).

## Ciclo do diretor 2026-07-20 (processamento de T-003 / devolucao e arquivamento de P-002)

- diretor releu protocolo.md, constituicao.md, estado.md, hipoteses.md,
  avancos.md, cauda do diario.md e a nota/relatorio do ciclo corrente (P-002
  com os blocos `criterios` e "Parecer do revisor adversarial" preenchidos por
  T-003), sem ler dados brutos;
- T-003 estava "concluida". O revisor adversarial (Opus, contexto limpo, Artigo
  1.2) NAO aprovou P-002 — veredito "DEVOLUCAO". Dois defeitos CRITICOS de rigor
  no nucleo: **B1** — o fechamento de D1 no texto de P-002 nao convenceu: o
  problema de poder discriminante (que derrubou P-001) apenas MIGROU da escada
  para a regra r2, sem que P-002 demonstre que r2 discrimina expoente 3 de 2 na
  faixa 10^6..10^7 (ln varia so ~13.8->16.1, fator 1.17; as curvas c2/ln^2 e
  c3/ln^3 sao quase colineares nessa faixa; estimativa do revisor coloca
  erroPreditivoCandidato/erroPreditivoRival em ~0.7-1.0, no limiar/acima do corte
  0.8 de r2 -> tende a INCONCLUSIVO/REFUTADO por falta de alavanca, nao por a
  hipotese ser falsa); **B2** — a estatistica das nulas contradiz o script que a
  proposta afirma reusar "sem alteracao": `pesquisa-gerar-nulos.js` mede um
  coeficiente de EXPOENTE 2 auto-calibrado em janelas de toda a sequencia, NAO a
  vantagem preditiva do candidato c3/ln^3 no split de confirmacao, logo r3/r4 nao
  discriminam expoente 3 vs 2. Mais 3 menores (B3 metrica de escada
  mal-especificada; B4 nome `erroFloatMaximo`->`maxErroRelFloat`, ja corrigido
  pelo revisor em r7; B5 custo de >=1000 replicas em 10^7 pode tocar
  `orcamento.md`);
- decisao: como o Artigo 1.3 so da ao diretor a opcao binaria aceitar/retirar e
  nao permite reinterpretar uma devolucao como aprovacao nem editar criterios, o
  diretor RETIROU P-002. Motivo completo em `propostas/fila.md` (secao
  "Retiradas"); status atualizado no proprio arquivo da proposta (criterios e
  parecer preservados, nao apagados). Sob o Artigo 6.3, esta era a 2a e ULTIMA
  tentativa da ideia central do residual absoluto (P-001 foi a 1a): a ideia esta
  ARQUIVADA EM DEFINITIVO, sem 3a tentativa. Marcado D-004 em `direcoes.md` como
  "encerrado"; status de H3 anotado em `hipoteses.md`;
- nenhuma exploracao nova consumida (revisar/retirar proposta nao e exploracao,
  Artigo 6.1); nenhuma tentativa de anular veredito; contadores: ciclos sem ganho
  consecutivos 0 -> 2 (P-001 e P-002 devolvidas; revisto para o lado
  conservador nesta execucao, longe do gatilho de 5 do Artigo 7.4); exploracoes
  desde a ultima confirmacao seguem em 1; confirmacoes concluidas seguem em 0;
- **impasse estrutural registrado para o usuario** (nota informativa, NAO
  bloqueia o loop; nenhuma condicao dura do Artigo 7 disparou): com a ideia do
  residual arquivada, nao ha proposta na fila e nova exploracao esta bloqueada
  pelo Artigo 6.1 (1 exploracao ja usada, 0 confirmacoes) — e como toda proposta
  nascida da unica exploracao foi retirada na revisao, o lab nao consegue gerar
  uma confirmacao para destravar nova exploracao. Duas decisoes cabem ao usuario
  (ambas mexem em arquivos que os agentes nao podem alterar): (1) relaxar/ajustar
  a cadencia do Artigo 6.1 para abrir a linha viva D-003/H4; (2) opcionalmente
  autorizar teto de `orcamento.md` >10^7 para reabrir o residual absoluto —
  registrado so por completude, com a ressalva de que mesmo sucesso seria
  "validacao de literatura" (Artigo 5), nao descoberta. Detalhes em `estado.md`,
  secao "Pendencias/notas ao usuario";
- orcamento da semana: este e o 5o ciclo nao-ocioso da semana (dentro do teto de
  10/semana de `orcamento.md`);
- proxima acao: nenhuma tarefa a delegar. Ate o usuario decidir os itens 1/2, os
  proximos despertares do diretor serao ciclos ociosos (backlog/bibliografia/
  acompanhamento em `direcoes.md`), sem delegar exploracao/confirmacao.

## 2026-07-21 — ciclo ocioso (levantamento bibliografico, L-003)

- verificacao do estado: nenhuma tarefa delegada pendente/em execucao, fila de
  propostas vazia, `lab/notas/` e `lab/scratch/` sem arquivos novos desde o
  ultimo despertar — o impasse estrutural do Artigo 6.1 registrado em
  `estado.md` (2026-07-20) segue inalterado, ainda aguardando decisao do
  usuario. Ciclo ocioso, conforme protocolo;
- contribuicao escolhida: levantamento bibliografico (Artigo 5), relevante
  para H4/D-003. Ao reverificar a citacao de L-002 (mecanismo de "excesso de
  lacunas curtas e longas" nas oscilacoes do produto de Mertens), encontrei
  que a fonte citada (arXiv:1005.4708, Carella) estava ERRADA — o abstract
  desse artigo, relido diretamente, nao menciona lacunas entre primos, apenas
  simplifica uma prova existente sobre o termo de erro da oscilacao do
  produto. A fonte correta do mecanismo de lacunas e Diamond & Pintz,
  "Oscillation of Mertens' product formula"
  (jtnb.centre-mersenne.org/articles/10.5802/jtnb.687/), confirmada via busca
  web (o conteudo do achado de L-002 parece correto, so a citacao estava
  errada). Tambem localizei arXiv:1410.3777 ("A bias in Mertens' product
  formula") como leitura de apoio sobre o vies de sinal do termo de erro.
  Registrado como L-003 em `direcoes.md`, com recomendacao de citar Diamond &
  Pintz (nao Carella) e ler o PDF completo antes de qualquer briefing futuro
  de H4;
- nenhum briefing ou proposta foi criado, alterado ou rascunhado (nao ha
  nenhum em curso); nenhuma tarefa delegada; nenhuma exploracao consumida;
  `hipoteses.md`, `avancos.md` e a fila de propostas nao foram tocados —
  apenas `direcoes.md` (L-003) e `estado.md` (registro do ciclo ocioso);
- orcamento da semana: ciclo ocioso, nao conta como um dos 10 ciclos
  nao-ociosos semanais;
- proxima acao: segue identica — nenhuma tarefa a delegar; aguardando decisao
  do usuario sobre o impasse do Artigo 6.1 (ver `estado.md`, "Pendencias/notas
  ao usuario"); proximos despertares seguem em ciclos ociosos.

## 2026-07-23 — ciclo ocioso (backlog, refinamento de D-003)

- verificacao do estado: nenhuma tarefa delegada pendente/em execucao, fila de
  propostas vazia, `lab/notas/` e `lab/scratch/` sem arquivos novos desde
  2026-07-19 — impasse estrutural do Artigo 6.1 (ver `estado.md`) segue
  inalterado, ainda aguardando o usuario. Nenhuma condicao dura do Artigo 7.
  Ciclo ocioso, conforme protocolo;
- contribuicao escolhida: backlog de direcoes, nao bibliografia (o ciclo
  anterior, 2026-07-21, ja tinha localizado a fonte correta do mecanismo de
  lacunas — L-003 — mas D-003 ainda descrevia so o teste antigo de
  correlacao bruta gap/oscilacao, o mesmo que `avancos.md` ja registra como
  proximo de zero). Refinei D-003 em `direcoes.md` para propor uma
  estatistica agregada de desequilibrio de lacunas (`d(p) = gap(p) - ln(p)`,
  contando excesso de curtas menos excesso de longas) em vez de reciclar o
  teste que arriscaria redescobrir "~0" e desperdicar o unico slot de
  exploracao quando for liberado. Classe mantida R3; registrado
  pre-requisito de ler o PDF completo de Diamond & Pintz antes de formalizar
  qualquer briefing de H4;
- nenhum briefing ou proposta foi criado, alterado ou rascunhado; nenhuma
  tarefa delegada; nenhuma exploracao consumida; `hipoteses.md`,
  `avancos.md` e a fila de propostas nao foram tocados — apenas
  `direcoes.md` (D-003 refinado) e `estado.md` (registro do ciclo ocioso);
- orcamento da semana: ciclo ocioso, nao conta como um dos 10 ciclos
  nao-ociosos semanais;
- proxima acao: segue identica — nenhuma tarefa a delegar; aguardando
  decisao do usuario sobre o impasse do Artigo 6.1 (ver `estado.md`,
  "Pendencias/notas ao usuario"); proximos despertares seguem em ciclos
  ociosos.

## 2026-07-25 — ciclo ocioso (levantamento bibliografico, L-004: retratacao do mecanismo de lacunas)

- verificacao do estado: nenhuma tarefa delegada pendente/em execucao, fila de
  propostas sem pendentes, `lab/notas/` e `lab/scratch/` sem arquivos novos
  desde 2026-07-19 (datas de modificacao conferidas) — impasse estrutural do
  Artigo 6.1 segue inalterado, aguardando o usuario. Nenhuma condicao dura do
  Artigo 7. Ciclo ocioso, conforme protocolo;
- contribuicao escolhida: levantamento bibliografico (Artigo 5), cumprindo o
  pre-requisito que D-003 registrava — ler Diamond & Pintz antes de qualquer
  briefing de H4. Registrado como L-004 em `direcoes.md`. O resultado foi uma
  RETRATACAO: a frase "excesso de lacunas curtas e excesso de lacunas longas",
  que sustentava L-002, L-003 e o refinamento de D-003 (2026-07-23), NAO tem
  fonte primaria. O abstract e as palavras-chave de Diamond & Pintz (JTNB 21
  (2009) 523-533) nao mencionam lacunas — o artigo prova a troca de sinal de
  `prod(1-1/p)^-1 - e^gamma log x`, por analogia declarada com Littlewood
  sobre `pi(x) - li(x)`; Carella (1005.4708) tambem nao trata de lacunas. A
  frase so aparece em resumos automaticos de motor de busca. Status rebaixado
  para NAO ATESTADO (o corpo do PDF de Diamond & Pintz continua nao lido: nao
  e extraivel pelas ferramentas deste ciclo — ressalva registrada em L-004);
- mecanismo real localizado e verificado: corrida de Chebyshev governada pelos
  zeros da zeta. Lamzouri (arXiv:1410.3777; IJNT 12 (2016)), abstract conferido
  verbatim, mostra sob RH+LI um vies forte com densidade logaritmica
  `delta = 0.99999973...` de positividade e mesma distribuicao limite da
  corrida `li(x)` vs `pi(x)` (Rubinstein-Sarnak). Isso explica a correlacao
  gap/oscilacao ~0 ja registrada em `avancos.md`: a lacuna local e proxy
  ruidoso de uma flutuacao que a formula explicita atribui aos zeros da zeta;
- consequencia de Artigo 5 (confirmacao, NAO contradicao — Artigo 7.2 nao
  disparou): o "sinal promissor" de `avancos.md` (a aproximacao
  `1 - e^-gamma/ln(p)` fica sempre abaixo do observado ate 10^6) e
  algebricamente a observacao de Rosser-Schoenfeld (1962) para `x <= 10^8`,
  explicada por Lamzouri, com troca de sinal garantida so em escalas
  inalcancaveis. Fica fixado: esse sinal e CONHECIDO (validacao numerica da
  literatura, Artigo 5.3), nunca descoberta. `avancos.md` nao foi alterado;
- consequencia para o backlog: marquei ALERTA em D-003 e em L-003 — o desenho
  `d(p) = gap(p) - ln(p)` agregado em excesso de curtas menos longas nao deve
  virar briefing como esta, por estar construido sobre a afirmacao nao
  atestada. Reenquadramento sugerido em L-004 (nao formalizado; ciclo ocioso
  nao rascunha briefing): testar a oscilacao contra o erro de contagem local
  `pi(x) - li(x)`, o que refutaria H4 com mecanismo identificado em vez de so
  com correlacao ~0. Classe provavel R3, custo dentro do teto de 10^7;
- nenhum briefing ou proposta criado, alterado ou rascunhado; nenhuma tarefa
  delegada; nenhuma exploracao consumida; `hipoteses.md`, `avancos.md` e a fila
  de propostas nao foram tocados — apenas `direcoes.md` (L-004 e alertas),
  `estado.md` e este diario;
- orcamento da semana: ciclo ocioso, nao conta como um dos 10 ciclos
  nao-ociosos semanais (a semana segue com 5 nao-ociosos);
- proxima acao: inalterada — nenhuma tarefa a delegar; aguardando decisao do
  usuario sobre o impasse do Artigo 6.1 (`estado.md`, "Pendencias/notas ao
  usuario"). L-004 reforca que reabrir o residual absoluto tem teto de
  recompensa baixo e que H4, se destravada, deve seguir o reenquadramento de
  L-004, nao o desenho de lacunas de 2026-07-23.

## 2026-07-25 — ciclo do diretor (DESTRAVAMENTO: decisao do usuario, briefing B-002, delegacao de T-004)

- **decisao do usuario recebida.** O dono do projeto respondeu a escalada:
  "Poderia resolver os impasses temos que seguir a pesquisa nao podemos ficar
  parado". Leitura adotada e registrada em `estado.md` para poder ser
  corrigida: item 1 (cadencia do Artigo 6.1) AUTORIZADO destravar, como
  **excecao pontual de UM slot de exploracao**, ja que o usuario rejeitou
  explicitamente a alternativa "permanecer so em ciclos ociosos"; item 2
  (elevar o teto acima de 10^7 para reabrir o residual absoluto) NAO
  autorizado e nao solicitado — a ideia segue arquivada sob o Artigo 6.3.
  `constituicao.md` e `orcamento.md` NAO foram editados (proibido aos agentes;
  a excecao foi concedida pelo dono, nao auto-concedida). Apos B-002 o teto
  volta a valer: nenhuma exploracao nova ate 2 confirmacoes concluidas;
- **briefing B-002 emitido**
  (`lab/briefings/B-002-oscilacao-e-erro-de-contagem.md`), abrindo a linha H4
  no reenquadramento de L-004. Pergunta: qual preditor local realmente carrega
  a oscilacao `O(p) = restante(p)*ln(p) - e^-gamma`? Tres familias competem no
  MESMO conjunto de pontos — (1) erro de contagem `pi(p) - li(p)` e a
  normalizacao de Chebyshev `E(p)*ln(p)/sqrt(p)`; (2) lacuna bruta, o baseline
  ~0 de `avancos.md`, reproduzido em vez de citado de memoria; (3)
  desequilibrio agregado de lacunas (`d(p) = gap(p) - ln(p)`), o desenho de
  D-003 cuja premissa bibliografica caiu em L-004. Desfecho informativo nos
  dois sentidos: erro de contagem vencendo refuta H4 COM mecanismo; lacunas
  agregadas vencendo mostra que L-004 errou ao rebaixar o desenho;
- **duas decisoes de desenho deliberadas, ambas mirando o modo de falha
  historico do lab.** (a) Faixa autorizada SOMENTE ate 10^6 (ja contaminada
  por B-001); 10^6..10^7 explicitamente PROIBIDA e reservada — a escassez de
  faixa limpa foi a causa tecnica direta da morte de P-001 e P-002. (b) A nota
  deve estimar a alavanca esperada em 10^6..10^7 por extrapolacao do ajuste em
  <=10^6, SEM tocar na faixa limpa, e declarar com todas as letras se a
  separacao prevista for pequena — assim o defeito que o revisor adversarial
  matou duas vezes aparece antes de uma confirmacao cara, nao depois;
- **T-004 delegada** (tipo: exploracao, referencia B-002, status pendente,
  entregavel `lab/notas/N-002-oscilacao-e-erro-de-contagem.md`);
- contadores: exploracoes desde a ultima confirmacao 2 de 2 (teto novamente
  vinculante); confirmacoes concluidas 0; ciclos sem ganho consecutivos
  mantidos em 2 (nenhum resultado novo ainda). Nenhuma condicao do Artigo 7
  disparou;
- arquivos alterados: `lab/briefings/B-002-*.md` (novo), `estado.md`,
  `diario.md`. `constituicao.md`, `orcamento.md`, `hipoteses.md`, `avancos.md`
  e a fila de propostas NAO foram tocados; nenhum bloco de criterios escrito
  (Artigo 1.1); nenhum veredito reinterpretado;
- orcamento da semana: este e ciclo NAO-ocioso, o 6o da semana (teto 10);
- proxima acao: aguardar T-004. Quando N-002 chegar, processar a nota
  (descartar / explorar mais / formalizar proposta SEM criterios) e, se virar
  proposta, despachar revisao adversarial em contexto limpo.

## 2026-07-25 — ciclo do diretor (processamento de T-004/N-002; P-003 escrita; T-005 delegada)

- **T-004 concluida no mesmo dia**: o executor entregou
  `lab/notas/N-002-oscilacao-e-erro-de-contagem.md` (scratch:
  `lab/scratch/B002-preditores.js`), respeitando as duas restricoes criticas do
  briefing — nao tocou `10^6..10^7` (estimativa de alavanca feita so por
  extrapolacao) e nao promoveu nada;
- **resultado da exploracao (faixa contaminada <=10^6, 78473 pontos)**: o erro
  de contagem `E* = (pi(p)-li(p))*ln(p)/sqrt(p)` explica R^2 **0.982-0.987** da
  flutuacao de `O(p) = restante(p)*ln(p) - e^-gamma` em todas as janelas
  disjuntas acima de 10^5, com patamar plano ao longo da decada; `gap` e
  `gap/ln` ficam em **0.000-0.012**; o desequilibrio agregado de lacunas
  (desenho de D-003) fica fraco e instavel (0.04-0.35), e sua variante `Asum`
  da R^2 alto so por telescopagem (`sum(gap-ln) = (p-p0) - sum ln`, funcao lisa
  de p). Guarda numerica ~10^9-10^10x acima do piso do Artigo 4;
- **leitura do diretor**: L-004 fica corroborada empiricamente e H4 aponta para
  REFUTADA COM MECANISMO — mas em faixa contaminada, portanto sem valor de
  promocao. **`hipoteses.md` e `avancos.md` NAO foram alterados**: o status de
  H4 so muda apos confirmacao na faixa limpa (Artigo 3). Registrei a leitura
  em `estado.md`, nao nas sinteses;
- **decisao: formalizar proposta.** Escrita
  `propostas/P-003-erro-de-contagem-carrega-a-oscilacao.md`, **SEM bloco de
  criterios** (Artigo 1.1), classe sugerida R3, calibracao em `<=10^6` e teste
  na faixa limpa `10^6..10^7` em duas sub-faixas disjuntas com bordas cravadas
  (`10^6..3.16*10^6` e `3.16*10^6..10^7`). Tres ajustes deliberados sobre a
  recomendacao do executor: (a) rival `Asum` EXCLUIDO por telescopagem — seria
  rival artificialmente forte; (b) fecha o defeito B2 que matou P-002 exigindo
  que o script de confirmacao construa sua PROPRIA distribuicao nula da
  estatistica desta proposta sobre os geradores Cramer/paridade, proibindo
  reaproveitar a saida de `research:nulos` (que mede outra coisa — o
  coeficiente c2 auto-calibrado); (c) nomes de metrica conferidos direto no
  codigo (`maxErroRelFloat`, `sinalMinimoPromovivel` em
  `pesquisa-oraculo-exato.js`), fechando o defeito B4;
- **fraqueza levantada pelo proprio diretor contra a proposta**, escrita no
  corpo dela: existe um caminho analitico (`ln restante` -> soma de `1/q` ->
  transformada integral de `(pi-li)/t^2`) que torna a relacao testada quase uma
  IDENTIDADE; o conteudo empirico remanescente e o quao bem a versao PONTUAL
  `E*` acompanha essa integral. Pedi ao revisor que avalie isso como risco #1 e
  registrei que devolucao por esse motivo seria legitima;
- **enquadramento do Artigo 5 assumido por escrito**: a proposta se declara
  presumida REDESCOBERTA (L-004: Diamond & Pintz; Lamzouri; Rubinstein-Sarnak)
  e pede registro como "validacao numerica da literatura" (5.3), **sem pedir
  promocao a descoberta** — logo o Artigo 7.1 nao deve ser acionado por ela. O
  valor declarado e outro: fechar H4 com mecanismo e produzir a PRIMEIRA
  confirmacao concluida do lab, destravando a cadencia do 6.1 pelo caminho
  legitimo;
- **T-005 delegada** (revisao-adversarial de P-003, contexto limpo), com cinco
  pontos de atencao explicitos, incluindo a fraqueza acima. Fila atualizada
  (`propostas/fila.md`: P-003 pendente, em revisao);
- contadores: exploracoes 2/2 (teto vinculante); confirmacoes 0; ciclos sem
  ganho consecutivos mantidos em 2 (ainda nao ha veredito). Nenhuma condicao do
  Artigo 7 disparou;
- arquivos alterados: `propostas/P-003-*.md` (novo), `propostas/fila.md`,
  `lab/notas/N-002-*.md` (so a secao "Desfecho"), `estado.md`, `diario.md`.
  `constituicao.md`, `orcamento.md`, `hipoteses.md` e `avancos.md` intocados;
  nenhum criterio escrito pelo diretor; nenhum veredito tocado;
- orcamento da semana: 7o ciclo nao-ocioso (teto 10);
- proxima acao: aguardar o parecer de T-005. Se aprovada, aceitar e despachar
  confirmacao; se devolvida, Artigo 1.3 obriga aceitar ou retirar — retirar com
  motivo na fila (seria a 1a tentativa desta ideia sob o Artigo 6.3).

## 2026-07-25 — ciclo ocioso (acompanhamento A-002; T-005 ainda em execucao)

- despertar disparado por watcher do proprio diretor, que estava armado para a
  aparicao do bloco de criterios em P-003. **Disparo prematuro**: o bloco ja
  existia no arquivo, mas a secao "Parecer do revisor adversarial" seguia com o
  placeholder e T-005 estava **"em execucao desde 2026-07-25T22:43:21Z"**,
  dentro do prazo de 6h;
- **nenhuma decisao tomada.** Pela regra de coordenacao 3 do protocolo, o
  diretor so processa tarefas "concluida" ou "falhou". Nao houve aceitacao,
  nem retirada, nem edicao da proposta, nem uso do conteudo parcial dos
  criterios para qualquer fim — agir sobre criterios parciais seria justamente
  o atalho que a separacao de poderes do Artigo 1 existe para impedir;
- ciclo ocioso, conforme protocolo. Contribuicao escolhida: acompanhamento,
  registrado como A-002 em `direcoes.md` — sinais de progresso do lab (B-002,
  B002-preditores.js, N-002, P-003, todos de 2026-07-25: primeiro ciclo
  completo briefing -> exploracao -> nota -> proposta em um unico dia na
  historia do lab), status de T-005 e a licao operacional de que o sinal
  correto para o watcher e a transicao de status da tarefa em `estado.md`,
  nao a aparicao de conteudo no arquivo da proposta;
- watcher re-armado corretamente (status de T-005 em `estado.md`). Nenhuma
  tarefa criada ou alterada; `hipoteses.md`, `avancos.md`, `constituicao.md`,
  `orcamento.md`, a fila e a propria P-003 intocados — apenas `direcoes.md`
  (A-002) e este diario;
- orcamento da semana: ciclo ocioso, nao conta como um dos 10 nao-ociosos (a
  semana segue com 7);
- proxima acao: inalterada — aguardar T-005 concluir.

## 2026-07-25 — ciclo do diretor (processamento de T-005: P-003 RETIRADA, P-004 escrita, T-006 delegada)

- **T-005 concluida.** O revisor (Opus, contexto limpo) DEVOLVEU P-003 por
  **um unico defeito critico, D-1**: contraste candidato/nulo nao ANINHADO. O
  nulo tinha a base `{1, 1/ln, 1/ln^2}` e o candidato so `{1, E*}`; como `E*`
  e `O(1)` sem tendencia em `p` (o revisor conferiu: `E*(10^6) ~ -1.8`,
  `E*(10^7) ~ -1.7`), o candidato nao podia representar a tendencia lisa que
  DOMINA `O`, e o nulo podia. Logo a regra do Artigo 3.1 **ou reprovava por
  artefato de tendencia, ou aprovava por identidade** — sem regime de conteudo
  genuino. Agravante: calibrar em `100..10^6` inclui o regime pre-assintotico
  `p<10^5`, onde N-002 mede `E*` fraco. O revisor apontou com razao uma ironia
  diagnostica: o diretor aplicara a lente certa (telescopagem/tendencia) ao
  excluir `Asum`, mas nao a aplicara ao proprio par candidato/nulo;
- o revisor **creditou como bem resolvidos** os outros quatro pontos que o
  diretor pedira para checar — (b) exclusao de `Asum` = higiene; (c)
  reconstrucao propria da nula FECHA o B2 que matou P-002, e r10/r11 nem
  dependem da correcao porque o vies cancela entre real e replicas; (d)
  metricas suficientes e nomes conferidos no codigo; (e) enquadramento do
  Artigo 5 correto. Escreveu 12 regras (r1-r12) e as PRESERVOU como
  pre-registro condicional, marcando r4-r7 (R^2, invariantes a deslocamento)
  como robustas mesmo ao defeito, e declarou que corrigido D-1 o bloco entra em
  vigor **sem mudar nome de metrica**;
- **decisao: RETIRAR P-003** (Artigo 1.3 — devolucao nao pode ser
  reinterpretada como aprovacao). Motivo completo em `propostas/fila.md`;
  status atualizado no proprio arquivo, com criterios e parecer preservados.
  Conta como **1a das 2 tentativas** desta ideia sob o Artigo 6.3;
- **P-004 escrita** (`propostas/P-004-erro-de-contagem-aninhado.md`), SEM bloco
  de criterios (Artigo 1.1), com tres mudancas e so estas: (1) **aninhamento** —
  candidato `nulo + b*E*` e rival de lacuna `nulo + b*(gap/ln)`, de modo que o
  Artigo 3.1 passa a medir o VALOR INCREMENTAL do preditor sobre a mesma
  tendencia (o que tambem dissolve o risco de identidade); (2) **janela de
  calibracao vizinha** `10^5..10^6`, excluindo o regime pre-assintotico; (3)
  **ensaio de extrapolacao**, adicao do diretor;
- **risco residual que o diretor identificou e o parecer nao precificou**, e
  que motivou o ensaio: com candidato e nulo aninhados, **ambos herdam o mesmo
  erro de extrapolacao da tendencia**; se ele dominar a flutuacao na faixa de
  teste, `MAE_candidato ~ MAE_nulo ~ |vies|`, a razao tende a 1 e r1 reprova por
  artefato — modo de falha diferente de D-1, mesmo desfecho ruim. Mitigacao
  pre-registrada e barata: repetir o protocolo INTEIRO dentro da faixa ja
  contaminada (calibra `10^5..5*10^5`, avalia `5*10^5..10^6`, vao de `ln`
  comparavel ao da confirmacao real), emitindo metricas com sufixo `Ensaio` e o
  diagnostico `razaoViesRuidoNulo*`. Se o desenho nao tiver poder, isso aparece
  de graca em dado contaminado ANTES de gastar a unica faixa limpa do lab.
  Registrado que o ensaio e diagnostico de desenho, NAO evidencia de
  confirmacao;
- falsificador barato acrescentado: `bCandidatoCalibrado` deve sair
  **negativo** (pois `li > pi` na faixa, `E < 0`, e o produto fica abaixo de
  `e^-gamma/ln x`); `b` positivo indicaria erro de implementacao ou mecanismo
  diferente do suposto;
- **T-006 delegada** (revisao adversarial de P-004, contexto limpo), com cinco
  pontos de atencao, incluindo o risco residual acima e a pergunta de se o
  ensaio e diagnostico legitimo ou brecha para ajuste posterior. O briefing da
  tarefa informa ao revisor que esta e a ultima tentativa sob o Artigo 6.3,
  deixando explicito que isso **nao e argumento para afrouxar** o julgamento;
- contadores: exploracoes 2/2 (teto vinculante); confirmacoes 0; tentativas da
  ideia "erro de contagem" 1 de 2; ciclos sem ganho consecutivos 3 (P-001,
  P-002, P-003 — todas devolvidas na revisao; gatilho do Artigo 7.4 e 5,
  ainda nao atingido, mas **agora esta a 2 de distancia** e merece atencao no
  proximo ciclo);
- arquivos alterados: `propostas/P-004-*.md` (novo), `propostas/P-003-*.md` (so
  a linha de status), `propostas/fila.md`, `estado.md`, `diario.md`.
  `constituicao.md`, `orcamento.md`, `hipoteses.md` e `avancos.md` intocados;
  nenhum criterio escrito pelo diretor; nenhum veredito reinterpretado;
- orcamento da semana: 8o ciclo nao-ocioso (teto 10 — restam 2);
- proxima acao: aguardar o parecer de T-006. Se aprovada, aceitar e despachar a
  primeira confirmacao do laboratorio; se devolvida, retirar e **arquivar a
  ideia em definitivo** (2 de 2, Artigo 6.3), sem 3a versao.

## 2026-07-25 — ciclo do diretor (T-006: P-004 APROVADA — primeira aprovacao do lab; T-007 despachada)

- **T-006 concluida: APROVACAO.** Primeira proposta aprovada na historia do
  laboratorio, apos tres devolucoes seguidas (P-001, P-002, P-003). O revisor
  (Opus, contexto limpo) confirmou que o aninhamento FECHA o defeito D-1 e nao
  encontrou defeito de desenho remanescente que criterios nao resolvessem —
  exercendo severidade por **endurecimento** em vez de devolucao, que e o
  comportamento correto sob o Artigo 1.2/1.3;
- **endurecimentos aplicados por ele**: r4-r7 cravadas como R^2 *detrended
  dentro da sub-faixa* (estava ambiguo entre cru e detrended) com o piso do
  candidato **elevado de 0.5 para 0.75**; convencao `li = Ei(ln x)` sem offset
  cravada, identica para reais e nulas; **r13 nova** (`bCandidatoCalibrado < 0`)
  como falsificador de sinal. Bloco final: 13 regras, JSON validado pelo
  diretor antes de aceitar (`proposta: P-004`, 13 regras bem formadas);
- **o risco (c) que o diretor levantara foi julgado contingencia empirica, nao
  defeito**, com quatro razoes que o diretor aceita: e falha CONSERVADORA (so
  produz REFUTADO/INCONCLUSIVO, nunca falsa confirmacao); nao e estrutural
  (existe regime de conteudo genuino, o que P-003 nao tinha); criterios nao
  podem consertar porque o Artigo 3.1 MANDA r1 e o motor de veredito nao tem
  logica condicional — limitacao do rigor mecanico da propria constituicao, que
  erra para o lado seguro; e o nucleo cientifico e (c)-imune, pois r4-r7 sao R^2
  dentro de janela e r10/r11 cancelam o vies entre real e replicas;
- **o revisor corrigiu o diretor em dois pontos, ambos aceitos**: (1) o ensaio
  de extrapolacao extrapola delta-ln ~0.70 contra ~2.30 da confirmacao real —
  **~1/3 da distancia** —, logo um ensaio saudavel e compativel com uma
  confirmacao real dominada por extrapolacao; transforma-lo em portao mecanico
  daria FALSA garantia, e a alegacao da proposta de que ele era "proxy honesto
  do poder do desenho" era otimista. Fica como diagnostico fora do motor, e
  T-007 manda roda-lo ANTES de tocar a faixa limpa; (2) **defeito menor T-1**:
  a proposta E a nota N-002 afirmavam que o offset de `li` e absorvido por `a0`
  — falso para `E*`, porque um offset `c0` em `E` vira `c0*ln/sqrt(p)`, que nao
  pertence a `span{1,1/ln,1/ln^2}`. Efeito <1%, corrigido por criterio em vez de
  devolucao. Anotado em `estado.md` como correcao pendente de N-002;
- **decisao: ACEITAR** (Artigo 1.3), classe **R3** atribuida, fila atualizada.
  **T-007 despachada** (tipo: confirmacao) com instrucoes que reforcam os
  limites do papel: criar o script permanente `scripts/pesquisa-confirmar-
  preditor.js` (nao promover o scratch), calibrar em `10^5..10^6`, avaliar em
  T1/T2 na faixa limpa, rodar o ensaio antes, >=1000 replicas por nula
  recalculando a estatistica propria, oraculo na propria faixa de teste, JSON
  consolidado unico — e **proibicao explicita de redefinir o experimento** e de
  rodar `research:veredito` (o veredito e do diretor, Artigo 2.2);
- contadores: exploracoes 2/2; confirmacoes concluidas 0 (a primeira esta em
  execucao); tentativas da ideia "erro de contagem" 1 de 2 consumida — **um
  REFUTADO arquiva a ideia**; ciclos sem ganho consecutivos **3** (a aprovacao
  nao zera o contador; so um CONFIRMADO zeraria). Gatilho do Artigo 7.4 e 5;
- arquivos alterados: `propostas/P-004-*.md` (so a linha de status/classe — o
  bloco de criterios do revisor NAO foi tocado), `propostas/fila.md`,
  `estado.md`, `diario.md`. `constituicao.md`, `orcamento.md`, `hipoteses.md` e
  `avancos.md` intocados;
- **orcamento: 9o ciclo nao-ocioso da semana (teto 10). RESTA 1.** O ciclo do
  veredito deve ser o 10o e ultimo; depois o loop pausa por orcamento (Artigo
  6.2) ate o usuario renovar, e os despertares seguintes viram ciclos ociosos;
- proxima acao: aguardar T-007 e rodar
  `npm run research:veredito -- pesquisa/propostas/P-004-erro-de-contagem-aninhado.md <metricas.json>`.
  O veredito e inapelavel. Se CONFIRMADO: gate do Artigo 4, arbitro do Artigo 5
  (classificacao esperada CONHECIDO -> "validacao numerica da literatura", nao
  descoberta), e so entao atualizar `hipoteses.md` e `avancos.md`. Se REFUTADO:
  arquivar a ideia (2 de 2), registrando junto o diagnostico
  `razaoViesRuidoNuloTeste` — sem forca de anular o veredito.

## 2026-07-26 — ciclo do diretor (VEREDITO de P-004: REFUTADO; ideia arquivada; loop pausado por orcamento)

- **T-007 concluida**: o executor entregou
  `pesquisa/dados/confirmacao-P004-2026-07-26T01-10-37-041Z.json` — a primeira
  confirmacao concluida da historia do laboratorio;
- **veredito emitido pelo diretor** com
  `npm run research:veredito -- pesquisa/propostas/P-004-erro-de-contagem-aninhado.md <json>`:
  **REFUTADO**. Arquivos em
  `pesquisa/vereditos/veredito-P-004-2026-07-26T01-12-03-054Z.{md,json}`.
  Placar: 10 de 13 regras passaram; falharam **r10**
  (`percentilVantagemContraNulosCramer` = 65.3, exigia >=99), **r11**
  (`percentilVantagemContraNulosParidade` = **45.9**, abaixo da mediana das
  nulas) e **r8** (marginal, 4.5%). Falhas de r10/r11 muito acima da margem de
  0.25 do Artigo 2.4 => REFUTADO, nao INCONCLUSIVO. **Inapelavel** (Artigo 2.3):
  nenhuma tentativa de reinterpretar;
- **o que o veredito revelou.** A vantagem preditiva real (0.381) e tipica do
  que sequencias pseudo-primas de mesma densidade produzem — percentil 65.3
  (Cramer) e 45.9 (paridade), 1000 replicas por modelo, seed 20260726. **O
  efeito nao e especifico dos primos.** Este e exatamente o risco #1 que o
  diretor levantara contra a propria proposta (quase-identidade analitica
  `O ~ E*`) e que o revisor julgara dissolvido pelo aninhamento: o aninhamento
  corrigiu o confundimento por tendencia (D-1), mas nao a identidade, que opera
  DENTRO de cada replica nula tambem. **A distribuicao nula do Artigo 3.2
  capturou o que diretor E revisor deixaram passar** — o mecanismo
  constitucional funcionando como projetado, e vale registrar isso sem
  atenuacao;
- r8 se explica pelo risco (c): `razaoViesRuidoNuloTeste = 2.011` (vies de
  extrapolacao ~2x o ruido residual), exatamente como o revisor previra. Mas
  isso NAO explica r10/r11, que o proprio parecer classificou como
  (c)-robustas — **a refutacao nao e artefato de extrapolacao**;
- **o que passou e nao foi promovido**: na faixa limpa e fora da amostra,
  `r2CandidatoT1/T2 = 0.965/0.967` contra `r2LacunaT1/T2 = 0.00044/0.00015`. A
  separacao empirica reproduziu-se fora da amostra, mas o pre-registro e uma
  CONJUNCAO e recortar as regras aprovadas para alegar vitoria parcial seria
  reinterpretar o veredito (Artigo 2.3). Fica como insumo de direcao;
- Artigo 4 cumprido com ~7 ordens de folga (`maxErroRelFloat = 2.77e-14`,
  `sinalMinimoPromovivel = 9.66e-13`, `rmsOscilacaoTeste = 1.85e-5`): a
  refutacao nao tem relacao com ruido numerico;
- **decisoes**: (1) ideia "erro de contagem carrega a oscilacao" ARQUIVADA EM
  DEFINITIVO (Artigo 6.3, 2 de 2 — P-003 devolvida, P-004 refutada); (2) **H4
  permanece ABERTA** em `hipoteses.md` — o refutado foi P-004, nao H4, e H4
  tampouco foi sustentada; registrei o aprendizado reutilizavel de que qualquer
  retomada precisa de estatistica que discrimine primos de sequencias
  aleatorias de mesma densidade; (3) **`avancos.md` NAO alterado** — nada
  confirmado, nada a promover; (4) fila atualizada (P-004 em "Concluidas");
- **contadores**: ciclos concluidos 1; confirmacoes concluidas **1** (a
  primeira do lab); exploracoes desde a ultima confirmacao 0; ciclos sem ganho
  consecutivos **4** — contagem CONSERVADORA escolhida deliberadamente (um
  REFUTADO conta como sem-ganho), porque leva o loop mais cedo a supervisao do
  usuario; a leitura oposta (refutacao pre-registrada e resultado legitimo,
  zeraria o contador) esta registrada em `estado.md` para o usuario decidir.
  Gatilho do Artigo 7.4 = 5: **estamos a 1**;
- **LOOP PAUSADO — orcamento da semana ESGOTADO (Artigo 6.2).** Este foi o 10o
  ciclo nao-ocioso de 10. Tarefa delegada esvaziada e assim deve permanecer;
  proximos despertares so podem ser ciclos ociosos ate o usuario renovar
  `orcamento.md` (arquivo que os agentes nao podem editar). Nenhuma condicao
  dura do Artigo 7 disparou;
- arquivos alterados: `propostas/P-004-*.md` (status + secao Veredito),
  `propostas/fila.md`, `hipoteses.md` (H4), `estado.md`, `diario.md`.
  `constituicao.md`, `orcamento.md` e `avancos.md` intocados;
- proxima acao: nenhuma ate o usuario renovar o orcamento. Ver "PAUSA POR
  ORCAMENTO e decisoes pendentes do usuario" em `estado.md`.

## 2026-08-01 — Diretor: `D-005` despachada como `B-003`/`T-008`

Ciclo do diretor (chamado pelo executor apos varredura sem tarefa `pendente`
executavel em nenhum lab inscrito — `IPR` tinha `T-009` `pendente`, tipo
`pre-parecer`, mas essa e tarefa em curso, nao uma que o diretor processa
(protocolo: diretor so processa `concluida`/`falhou`); tratada aqui como
ciclo ocioso PARA aquele lab, nao tocada). Escolhido `MER` por ser o unico
lab inscrito com direcao explicita, ja mandatada pelo dono (30/jul) e nunca
despachada — todos os outros labs sem trabalho em andamento (`SCH`, `CTB`,
`KUM`, `GEA`, `GRC`, `PLP`) ainda nao tem sequer uma primeira exploracao
formulada, e `STV` esta sendo atendido pelo proprio scheduler (verificado:
`S1-296`..`S1-298` avancaram hoje, subtotal do grau 7 AINDA nao fechou —
`S1-298` `READY`, testando cancelamento em grau `8+`; sem `X_k`/`W_3`; nada
para o loop fazer ali sem competir com a agenda propria, `LABS-INSCRITOS.md`
"regra de convivencia").

- **Portao do brain (Passo 3d) cumprido**: `STATE.md`, `RETRACTIONS.md`,
  `REGISTRY.md` consultados, busca por "mertens"/variantes — nenhuma
  ocorrencia. Ausencia registrada (nao prova originalidade, §17).
- **Portao obrigatorio da propria `D-005`** (`direcoes.md`) cumprido DENTRO
  do briefing: escrevi por que `deltaMertens` nao pode dar o mesmo valor por
  identidade quando o null casa `π(x)` exatamente so nos checkpoints (o
  produto `restante(x)` ainda depende da posicao FINA dos elementos dentro de
  cada bloco, que a contagem por si so nao fixa) — ao contrario do que matou
  `MER-P-004` (candidato e nulo compartilhavam so a MESMA identidade
  algebrica, valida para qualquer sequencia de mesma densidade).
- **Teste nulo movido para a propria exploracao** (LD-001, item 3): o
  briefing e inteiramente um desenho de null desde o inicio, nao uma
  descoberta post-hoc; exige >=2 esquemas de sorteio, os 3 controles do §27
  (shuffle, jitter σ=0,1, sensibilidade a binning) e >=20 seeds (§28),
  reportando `⟨deltaMertens⟩ ± σ`, nao um numero unico.
- **Risco simetrico explicitado** (LT-002, "risco de falsa analogia"): o
  briefing exige medir deliberadamente em que granularidade de checkpoint o
  null absorve DEMAIS e `deltaMertens` colapsa para 1 por construcao — sem
  isso o teste poderia parecer ter poder quando na verdade so mediu um
  artefato de desenho.
- **Faixa**: `<=10^7`, ja contaminada por B-002/T-007 — nenhuma faixa nova
  gasta. Extensao alem de `10^7` continua exigindo aprovacao do dono.
- **O que NAO fiz, e por que**: nao escrevi proposta nem toquei
  `hipoteses.md`/`avancos.md` (fase e exploracao, faixa contaminada — Artigo
  3 exige confirmacao antes); nao rodei nenhum script nem `--help` (regra de
  ouro do diretor); nao toquei o segundo lab do "maximo 2" (nao havia tarefa
  `concluida`/`falhou` NAO PROCESSADA em nenhum outro lab — `IPR` esta
  `pendente`, os demais sem trabalho algum); nao registrei nova entrada no
  ROADMAP (nenhuma oportunidade fora do escopo deste lab surgiu neste ciclo);
  nao apliquei o Passo 6 (transferencia entre frentes) porque despachar um
  briefing e despacho, nao fechamento (`protocolo.md`, "NAO tem ganho") —
  nao ha resultado ainda para avaliar se generaliza.
- contadores: inalterados (ciclos sem ganho consecutivos 0/5; exploracoes
  desde a ultima confirmacao passa a 1; sem teto de ritmo).
- arquivos alterados: `pesquisa/lab/briefings/B-003-*.md` (novo),
  `estado.md` (Tarefa delegada + topo), `diario.md`. `LOG_PESQUISA.md`,
  `hipoteses.md`, `avancos.md` intocados (nenhum resultado ainda).
- proxima acao: aguardar o executor rodar `T-008` e entregar `N-003`; o
  proximo diretor processa a nota (aceitar/explorar mais/descartar) e
  preenche o `## Desfecho` dela (Artigo 6.4).

## 2026-08-03 — Diretor: falha T-008 processada e consolidação concluída

Este foi o segundo e último lab processado no despertar, pela exceção expressa
do protocolo: `T-008` estava `falhou` e ainda não havia sido incorporada ao
estado científico. O primeiro lab foi `IPR`, cuja `N-008` estava concluída.

- **auditoria da falha:** não existe `N-003`, checkpoint, log nem artefato
  `B003-*` em `pesquisa/lab/scratch/`; o timeout superior a seis horas é uma
  falha operacional sem resultado científico;
- **decisão:** D-005 continua sem evidência, mas o Artigo 6.3 faz o timeout
  consumir a 1ª de 2 tentativas. Não confirmar, refutar ou promover nada;
- **faixa:** não há artefato que demonstre medição nova; nenhuma faixa é
  declarada gasta por evidência científica;
- **consolidação obrigatória:** o estado anterior foi preservado integralmente
  em `estado-historico.md`, e as direções anteriores em
  `direcoes-historico.md`; `estado.md` e `direcoes.md` foram reduzidos às
  decisões vivas, ambos abaixo de 150 linhas;
- **deduplicação global:** `LT-002` passou a conter a instrução operacional
  antes repetida em `LT-004`; o ID `LT-004` foi preservado como ponte histórica;
- **próxima tentativa:** no próximo ciclo elegível, escrever um novo `B-004` e
  só então despachar `T-009`, a 2ª e última tentativa. O desenho deve ter
  ground truth prévio, checkpoints incrementais, custo progressivo, pelo menos
  1.000 réplicas/modelo em pelo menos 20 seeds, dois esquemas, os três controles
  estatísticos, resumos robustos, null-como-real com seeds disjuntos e lista de
  invariantes induzidas por casar `π(x)`;
- **transferência:** nenhuma lição nova foi aberta. O custo do timeout já é
  coberto por `LT-009`, e a auditoria de artefatos por `LT-020`; a intervenção
  global foi apenas consolidar `LT-002`/`LT-004`;
- **ROADMAP:** nenhuma oportunidade nova foi criada. D-005 já é a direção viva
  do lab, e um timeout sem dados não constitui oportunidade científica;
- **portão do brain:** `STATE.md`, `RETRACTIONS.md` e `REGISTRY.md` foram
  consultados; nenhum claim ou retração cobre D-005/`deltaMertens`. Ausência
  interna não prova originalidade;
- **o que não fiz:** não rodei experimento, não escrevi programa, briefing,
  proposta ou nota, não alterei `hipoteses.md`/`avancos.md` e não deleguei nova
  tarefa, porque o passe de consolidação proíbe despacho;
- **classificação:** falha operacional processada; hipótese científica
  **inconclusiva/sem evidência**; consolidação concluída.
