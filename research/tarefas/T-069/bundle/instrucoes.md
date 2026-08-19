---
id: bundle:6db791c4-ed35-4a83-b9a8-e4c80ac99787:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:6db791c4-ed35-4a83-b9a8-e4c80ac99787
---

# Instrucoes

OBJETIVO, repetido na forma em que sera cobrado: gravar o digest da outbox no evento da
devolucao por defeito formal e recusar a reentrada no julgamento enquanto esse digest nao
mudar, com codigo de erro proprio que nomeie o evento da devolucao.

ESCOPO. Duas pecas, e so estas duas, ambas dentro de research/ferramentas/tarefas.js:

1. na transicao em_conformidade -> resultado_entregue (a devolucao por defeito formal),
   gravar no payload do evento o digest da outbox como ela esta naquele instante;
2. na transicao resultado_entregue -> em_revisao, se a transicao anterior foi devolucao
   formal e o digest da outbox e igual ao gravado, recusar com codigo de erro proprio
   (OP-155 propoe DEVOLUCAO_SEM_CONSERTO) cuja mensagem nomeie o evento da devolucao.

Mais um teste de regressao em research/testes/operacao.test.js que reproduza o roundtrip
do criterio de morte.

FORA DE ESCOPO, e isto nao e zelo abstrato: NAO troque NEXT.em_conformidade ->
resultado_entregue por um estado lateral devolvida, nao acrescente estado a STATES, nao
mexa em PRIORIDADE nem nos filtros de separacao de despertar.js, e nao acrescente o campo
ator_conformidade a projecao. Esses tres consertos sao objeto de OUTRAS tarefas — a
proposta 2 de T-057 virou T-070 (hoje em criada) e a proposta 3 foi recusada por agente-2.
As tres decisoes estao congeladas em research/tarefas/T-057/outbox/propostas.md, secao
"Ordem, e o que a seguinte faz se a anterior falhar". O argumento inteiro de OP-155 e que
esta peca e SEPARAVEL da decisao de rota; fazer as duas juntas destroi a medicao que a
tarefa existe para produzir, porque nao se saberia qual das duas barrou o roundtrip.

ENTRADAS, todas congeladas em arquivos/ e conferidas por sha256 em prova-contexto.md:

- research/ferramentas/tarefas.js — o alvo. transitionTask, validateDeliveryReady,
  requireClaimLease, exigirSeparacao, renderEvent e a aresta que OP-077 abriu;
- research/ferramentas/despertar.js — quem serve a ordem de reentrada, com o ramo
  jaEscritos cujo texto mandava carimbar. Voce NAO o altera nesta tarefa; ele esta aqui
  para voce medir se a guarda em tarefas.js basta sozinha;
- research/ferramentas/lease.js, metadata.js, revisao-critica.js, montar-contexto.js —
  as dependencias que transitionTask carrega em tempo de execucao. revisao-critica.js
  importa porque a porta de em_conformidade exige parecer, e o roundtrip tem de passar por
  ela; montar-contexto.js importa porque lerAllowlist e o parser unico do que a outbox e;
- research/ferramentas/propor.js — o formato de outbox/propostas.md, que e a sua saida
  opcional. Esta aqui para voce nao precisar ler o repositorio para propor;
- research/testes/operacao.test.js — a suite da maquina de estados. E tambem a fonte da
  convencao de root temporario: revisao-critica.js documenta em pareceresEm que o layout
  de teste e tmp/tarefas como root, com os pareceres em tmp/. Leia antes de inventar
  outro layout;
- research/oportunidades/OP-155 — a oportunidade de origem. A secao "Custo estimado" tem os
  dois itens do conserto, e a secao "Criterio de morte" tem as tres medicoes. A secao "Risco
  conhecido" nomeia a mitigacao: digest da outbox INTEIRA, nao de um arquivo;
- research/oportunidades/OP-211 — a 4a instancia, e o roundtrip que o seu criterio de morte
  manda reproduzir. A tabela "Serie medida, quatro instancias" tem as quatro;
- research/oportunidades/OP-169 — a instancia de T-062, com os dois criterios de morte
  disparando juntos num unico --reservar;
- research/oportunidades/OP-111 — o defeito VIZINHO (roteamento). Congelado para voce poder
  demarcar: OP-155 argumenta que nenhum dos tres consertos de OP-111 teria impedido o que
  foi medido em T-056. Se a sua medicao contradisser isso, isso e resultado e vai na entrega;
- research/tarefas/T-057/outbox/resultado.md — a entrega de T-057, que ja mediu a rota da
  devolucao lendo o codigo congelado. Congelada aqui por OP-027: o executor de T-032
  concluiu que um artefato nao existia enquanto a entrega que o localizava estava no
  repositorio ha dois dias. NAO remeca o que ela ja mediu; cite e conteste se discordar;
- research/tarefas/T-057/outbox/propostas.md e research/revisoes/RC-T-057-... — a proposta
  que criou esta tarefa e o parecer de merito sobre T-057 (severidade maior, estado aberta);
- research/governanca/papeis/revisor-integrador.md e revisor-critico.md — os dois papeis dos
  dois lados da devolucao. Voce nao ocupa nenhum deles; estao aqui porque a guarda tem de ser
  legivel por quem os ocupa, e a mensagem de erro e escrita para eles.

PERMISSAO DE COMANDO — excecao estreita e deliberada. O criterio de morte manda EXECUTAR um
roundtrip, e nenhum bundle pode conter o resultado de uma transicao que ainda nao ocorreu.
Voce esta autorizado a:

- criar um diretorio temporario proprio e rodar tarefas.js contra ele, com --root apontando
  para dentro desse diretorio e NUNCA para research/tarefas;
- rodar `node --test research/testes/operacao.test.js` e `npm test`;
- rodar `npm run research:preflight`.

Voce NAO esta autorizado a: rodar qualquer comando com --root research/tarefas; rodar
despertar.js com --reservar; transicionar, promover ou projetar qualquer tarefa real;
escrever em legacy/ ou em obsidian/. Uma transicao contra a fila real com uma guarda ainda
em teste e exatamente o dano que esta tarefa existe para impedir.

A EDICAO DO CODIGO E PERMITIDA E ESPERADA, e ela e a excecao ao "escreva apenas na outbox":
o objeto desta tarefa E o codigo. Voce pode editar research/ferramentas/tarefas.js e
research/testes/operacao.test.js no repositorio — sao os DOIS unicos arquivos fora da
outbox que voce pode alterar. Qualquer outro arquivo, inclusive despertar.js, esta fechado.
Edite a partir do que o bundle congelou: se o arquivo no disco divergir da copia em
arquivos/, pare e registre — divergencia entre o congelado e o vivo e achado, nao ruido.

ORDEM DE MEDICAO SUGERIDA:

1. reproduza o roundtrip ANTES do conserto, na tarefa de teste, e registre que a maquina de
   hoje ACEITA resultado_entregue -> em_revisao com a outbox byte-identica. Sem essa linha
   de base o conserto nao tem contra o que ser medido, e a tarefa vira afirmacao;
2. escolha o discriminante e declare-o antes de implementar. OP-155 diz "digest da outbox
   inteira"; se voce escolher outro, o motivo vai na entrega ANTES do resultado;
3. implemente as duas pecas;
4. reproduza o roundtrip A: outbox intocada -> a reentrada tem de ser RECUSADA, com o codigo
   proprio, e a mensagem tem de nomear o evento da devolucao (numero de sequencia ou eventId);
5. reproduza o roundtrip B: outbox MUDADA -> a reentrada tem de ser ACEITA. Este e o segundo
   ramo do criterio de morte e ele nao e opcional: uma guarda que so foi testada no caso que
   ela barra nao foi testada;
6. rode a suite inteira. Regressao em teste que ja passava e resultado desta tarefa.

CRITERIO DE MORTE, pre-registrado, copiado do campo criterio_de_morte de tarefa.md:
reproduzir o roundtrip descrito em OP-211 numa tarefa de teste — leva-la a em_conformidade,
devolver por defeito formal com --ator A, nao tocar em nenhum byte da outbox e tentar a
reentrada no julgamento. Falha se a transicao for aceita com digest identico; falha tambem
se, num segundo roundtrip em que a outbox MUDOU, a guarda recusar a reentrada — nesse caso
o discriminante escolhido esta apertado demais e o resultado e qual arquivo mudou e por que
a guarda nao viu.

CRITERIOS DE ACEITACAO:

1. a entrega declara o que mediu, o que nao mediu, e o limite do que afirma;
2. toda afirmacao sobre o repositorio nomeia o comando que a produziu;
3. os dois roundtrips (A, outbox intocada; B, outbox mudada) aparecem com o comando, a saida
   e o codigo de erro literal — os dois, mesmo que o B contradiga a hipotese;
4. a linha de base do passo 1 aparece: o comportamento ANTES do conserto, medido, nao lido;
5. o discriminante escolhido esta declarado com o motivo, e a entrega diz o que ele NAO
   distingue (por exemplo: conserto legitimo que nao toca a outbox, o risco que OP-155 nomeia);
6. a entrega diz explicitamente se a guarda em tarefas.js basta sozinha ou se o roteamento de
   OP-111 e de T-070 ainda e necessario. Essa e uma medicao, nao uma opiniao.

LIMITE CONHECIDO DESTE BUNDLE. AGENTS.md nao pode ser congelado por nenhuma das tres rotas
do resolvedor (OP-176, aberta) e consta na tabela de Referencias nao resolvidas. As duas
regras dele que alcancam voce vieram por outra via e estao integrais: a regra de afirmacao
(secao 2.10) esta escrita ao final de instrucoes.md, e a barra de promocao de claim (secao
2.5) nao e sua para atravessar em tarefa nenhuma. Nao reconstrua o resto de AGENTS.md por
memoria nem por inferencia.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
