---
id: montagem:T-069:6f2c1d84-7b0e-4a19-9c33-2ad5e0716b41
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-19
atualizado_em: 2026-08-19
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-069
papel: agente-cientifico
tarefa_sha256: 8ce7fd30fe013418c245674a2d4b1ec82628a391142fac85e4db5310ea867ca5
outbox: [resultado.md]
outbox_opcional: [propostas.md]
---

# Plano de contexto — T-069

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa (entidade-nucleo) |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa (entidade-nucleo) |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa (entidade-nucleo) |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | b274433a52faf0287502589110bd62195d53d41f9213a58994ff5616600b31e6 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 23f69c66722dd48d5975bbafaa75b65d025ebcdee570c502ff45e44519853734 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel; formato do evento onde o digest sera gravado |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | e4a3bcc33b141fed052591eee9fa92c9c51e83b395a6568c05db92837581d9f4 | perfil normativo e papel; os degraus da maquina em prosa |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | papel que executa esta tarefa, integral |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 6d1db5e8a034bce317971854af4f889c04d1ee47c620c1ecfc19de1c67b5ad48 | papel que emite a devolucao por defeito formal |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d4ce2958c6c5c1a2b1446dfbfaa343c21eb25e7568b19e6cfde4760cdec85589 | papel que reentra no julgamento apos a devolucao |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | 6cad24652671dfc198131f8bc7794a6473787f8cd42bbc187b624941a24e1b06 | ALVO PRINCIPAL: maquina de estados, transitionTask, validateDeliveryReady, gravacao de evento |
| research.ferramentas.despertar | research/ferramentas/despertar.js | 18c861d849a7a5b042ffe6c36a1854044648912cf9a9cc5ab51a9c97311944e6 | serve a ordem de reentrada; o ramo jaEscritos que mandava carimbar |
| research.ferramentas.lease | research/ferramentas/lease.js | d3e459b6188baa3ac133011ac7c188f12644d37fe86f2332cf7b4408557509ab | leases usadas por transitionTask; necessario para o roundtrip de teste |
| research.ferramentas.revisao-critica | research/ferramentas/revisao-critica.js | b26950c17d8dcb33c49cacbe60cfa8c6856c5677c4818ff5bc3c1897d3d1d6f1 | pareceresEm: porta de em_conformidade; o roundtrip precisa de parecer |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 71a39b6c0813994639126691975d56d01ffba6ce38b989fb13502c09eec7bd38 | parseMarkdownFile e dataLocal, usados por tarefas.js |
| research.ferramentas.montar-contexto | research/ferramentas/montar-contexto.js | af2143d0e01eea587fed8c29e3297b49eed798cbcbe75496d74b5cef55ed2f89 | lerAllowlist: define o que a outbox e, e o que validateDeliveryReady exige |
| research.ferramentas.propor | research/ferramentas/propor.js | 25abc223ec08a7d31527d750f96cf14d56e929e05745a91668fa766efdd4ce1e | formato de outbox/propostas.md, saida opcional deste papel |
| research.testes.operacao | research/testes/operacao.test.js | dd4c569e8ab6486b9dfcab0364358c8f27efa3984e3065fd5051bac3bbb9340e | suite da maquina de estados e convencao de root temporario tmp/tarefas |
| OP-155 | research/oportunidades/OP-155-reentrada-no-julgamento-apos-devolucao-formal-nao-confere-di.md | b7021248985de14e10d8e260f6a06af2cd419ff87d875c5822222cc841820c91 | oportunidade de origem: especifica os dois itens do conserto e o criterio de morte |
| OP-211 | research/oportunidades/OP-211-t-046-e-a-4a-instancia-da-devolucao-formal-desfeita-sem-cons.md | 3a593eea46213c9eb47cf4be721887c09eb67b6005dd8d34ab2c4c3e06e873c7 | 4a instancia; o roundtrip que o criterio de morte manda reproduzir |
| OP-169 | research/oportunidades/OP-169-os-criterios-de-morte-de-op-111-e-op-155-dispararam-juntos-e.md | 5c11da7b99eb4d243e67ca0ecbf1ccb43d905a23f3a8bb236b4922c16a18ff6c | instancia em T-062: os dois criterios disparando juntos num unico --reservar |
| OP-111 | research/oportunidades/OP-111-devolucao-por-defeito-formal-reentra-em-resultado-entregue-i.md | 3abe2b1eb952051d26c0861d8707f5d8cb09ad6c5573b832233205f851aadd30 | defeito vizinho, de roteamento: demarca o que esta tarefa NAO conserta |
| T-057-resultado | research/tarefas/T-057/outbox/resultado.md | 809d7bc8b69c7dd34fe383c94d260ea811147953368ccfed667b7cc166ccc0ea | entrega de T-057: ja mediu a rota da devolucao no codigo congelado (OP-027) |
| PROP-T-057 | research/tarefas/T-057/outbox/propostas.md | 602f924d211d2e797f253c17e6c26fbc4089a264d9302046df800171ffc2e08c | a proposta que criou T-069, com a ordem 1/2/3 e o que cada falha implica |
| RC-T-057 | research/revisoes/RC-T-057-a-rota-devolvida-se-sustenta-mas-o-campo-que-t-057-diz-fecha.md | a8792bca1ce079a011e2cca159709687e23a5aec19ea9bd10a9c64bc5b4a9dc4 | parecer de merito sobre T-057, severidade maior, estado aberta |

## Exclusoes

| caminho | motivo |
|---|---|
| research/migracao/propriedade.md | 188.923 B, 45% do que este bundle entregaria. E ledger de MIGRACAO de entidade cientifica, e T-069 nao toca entidade cientifica nenhuma. Excluida por escopo, e o hash-pin dela consta em prova-contexto.md como manifesto_propriedade_sha256, que e o que torna a resolucao de propriedade desta montagem auditavel sem o arquivo dentro do bundle. Medido nesta montagem: com ela o total passaria de 418.158 B para 607.081 B, ainda sob o teto de 1.000.000 B — a exclusao e de escopo, nao de limite. |
| research/tarefas/T-070/tarefa.md | T-070 e a tarefa irma (proposta 2 de T-057: estado lateral devolvida) e esta em criada, sem contexto montado. Congela-la aqui convidaria o executor de T-069 a implementar as duas, que e o que a secao FORA DE ESCOPO proibe. O que T-069 precisa saber sobre ela — que existe, que e a decisao de rota, e que a 1 vem antes da 2 — esta congelado em research/tarefas/T-057/outbox/propostas.md. |
| research/projecoes/fila-oportunidades.md | projecao viva da fila. T-069 mede uma guarda de codigo; o estado corrente da fila nao entra na medicao e mudaria entre a montagem e a execucao, o que tornaria o bundle mentiroso sem ninguem editar nada. |
| research/tarefas/T-046, T-056, T-040 e T-062 (eventos e outbox) | as quatro instancias da serie. Nao congeladas porque o que elas provam ja esta medido, com sha256, mtime, numero de evento e numero de linha, dentro de OP-155, OP-211 e OP-169, que ESTAO no bundle. Congelar os quatro ledgers inteiros custaria muito e nao acrescentaria medicao — mas isto e um limite real: se voce precisar conferir uma das medicoes das OPs contra o ledger original, voce NAO pode faze-lo por este bundle, e a entrega tem de dizer isso em vez de afirmar a conferencia. |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| AGENTS.md | Nao tem front matter nem bloco research-meta e vive na raiz do projeto: nenhuma das tres rotas de resolveSources (dono em propriedade.md, caminho sob research/ com id casado, caminho sob legacy/ ou obsidian/) o alcanca. OP-176 registra o defeito e segue aberta. CONSEQUENCIA PARA O EXECUTOR: as duas regras que alcancam esta tarefa foram entregues por outra via — a regra de afirmacao da secao 2.10 esta escrita ao final de instrucoes.md, e a barra de promocao de claim da secao 2.5 nao e atravessavel por este papel em tarefa nenhuma. O resto de AGENTS.md nao esta no bundle e nao deve ser reconstruido por memoria. |
