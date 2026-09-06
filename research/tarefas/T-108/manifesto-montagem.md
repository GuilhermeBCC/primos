---
id: montagem:T-108:2916b7b0-7501-4d3c-acf6-09cf8d1f3d9e
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-06
atualizado_em: 2026-09-06
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-108
papel: agente-cientifico
tarefa_sha256: 308fa43d722fc1028f3863076063f73bc91eb9552e500410c4e2fc6fc669db4b
tarefa_contrato_sha256: 17247f628ff159bfb8777cf0b070e615a442f0302a567cc893cb7073c5afd73d
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-108

## Instrucoes

ORIGEM. Proposta pelo executor de `T-086` no bloco `### tarefa: procurar o controle de taxa
BAIXA em p=3 e p=5, do mesmo jeito que T-086 fez em p=7 e p=11` de
`research/tarefas/T-086/outbox/propostas.md` (`sha256 f4bfaccb...a48cca`, congelado neste
bundle), confirmada por `codex-root` em 2026-08-25. O `objetivo` e o `criterio_de_morte` da
`tarefa.md` foram restaurados byte a byte dessa proposta pelo `arquiteto` em 2026-08-31
(evento `000008`, `fonte_sha256 f4bfaccb...a48cca` — conferido nesta montagem por `sha256sum`
e IGUAL). Montagem por `agente-2` em 2026-09-06.

DEFEITO DECLARADO NO PROPRIO CONTRATO, QUE NAO BLOQUEIA ESTA MONTAGEM E NAO PODE MORRER AQUI.
O reparo de `OP-452` cobriu DOIS campos do front matter (`objetivo`, `criterio_de_morte`) e
NAO cobriu o corpo `## Instrucoes` da mesma `tarefa.md`, que continua sendo a emenda de tres
fragmentos truncados no primeiro newline. Medido nesta montagem contra a proposta congelada:
o campo `porque` tem 643 B integrais e sobrevivem 83 B na `tarefa.md` — prefixo estrito,
perdidos 560 B (87%). O que sobrou ("...e mediu isso em dois") e emendado ao criterio de
morte ANTIGO (ja truncado) e a linha de permissao, produzindo um paragrafo que le como frase
inteira e nao e. `OP-431` e `OP-452` estao ambas `encerrada`, e nenhuma das duas nomeia o
corpo `## Instrucoes`: o achado esta ABERTO e SEM REGISTRO. Nao bloqueia porque o contrato
vinculante (objetivo e criterio de morte, no front matter) esta integro e conferido, e porque
o texto integral do `porque` esta transcrito no ANEXO A abaixo, lido da proposta congelada.
EXECUTOR: registre isto em `outbox/propostas.md` como oportunidade (papel-alvo `zelador` ou
`diretor`), com a medicao acima. Voce propoe; quem cria e o revisor. Nao e objeto desta
tarefa e nao consome tentativa cientifica dela.

PORTAO DE PRECEDENCIA (secao 0.2 do papel) — EXECUTADO, E O RESULTADO NAO E "INEDITO".
Rodado por `node research/ferramentas/portao-precedencia.js buscar` em 2026-09-06.

- consultas efetivamente executadas (8): `1.982.700`, `taxa de divergencia`,
  `menor taxa estritamente positiva`, `piso de taxa baixa`, `primo-dependente`,
  `enumeracao-mutantes`, `catalogo de mutantes`, `carry = val // (p - 1)`;
- raizes: `fontes-legadas/brain/REGISTRY.md`, `fontes-legadas/brain/.research/RETRACTIONS.md`,
  `fontes-legadas/brain/.research/STATE.md` (3 arquivos varridos);
- controles positivos, todos reaparecidos (`passou: true`): `1.982.700` em
  `T-083/outbox/resultado.md` (classe: numero com separador de milhar), `taxa de divergencia`
  em `T-083/outbox/enumeracao-mutantes.py` (classe: prosa dentro de codigo), `E10` no mesmo
  `.py` (classe: identificador de mutante);
- resultado: ZERO HITS. A conclusao literal da ferramenta e "zero hits para as consultas
  declaradas; ausencia de precedente nao estabelecida", e e essa que vale. Nao houve varredura
  por identificador canonico exaustivo do acervo: o denominador aqui e ESTAS 8 CONSULTAS em
  ESTES 3 ARQUIVOS, e nada alem disso;
- segunda passada, com as 3 consultas de novidade (`menor taxa estritamente positiva`,
  `piso de taxa baixa`, `primo-dependente`) sobre `research/entregas`, `research/linhagens` e
  `research/evidencias`: 1.314 arquivos varridos, ZERO HITS. Nenhuma entrega integrada cita
  `T-083` nem `T-086` (`grep -rln`, zero arquivos).

E AGORA A PARTE QUE O PORTAO NAO ALCANCA, E QUE ESTA MONTAGEM DECLARA POR ESCRITO. O
precedente direto NAO esta no acervo legado nem nas entregas: esta na propria fonte que o
`objetivo` nomeia. `RES-T-083` (`research/tarefas/T-083/outbox/resultado.md`, tarefa
`concluida`, congelado neste bundle) publica na secao 5 uma tabela de 66 mutantes x 5 primos
que JA CONTEM as colunas `p=3` e `p=5`, sobre a mesma faixa `n` 201..2000, todos os `k`, e o
mesmo denominador `1.982.700`. PORTANTO ESTA TAREFA NAO AFIRMA NOVIDADE, E O BUNDLE DIZ ISSO
EXPLICITAMENTE: ela e VALIDACAO NUMERICA E EXTENSAO DE LEITURA de `RES-T-083`, na mesma forma
em que `T-086` foi validacao numerica das contagens `13.320` e `3.690` que `RES-T-083` ja
tinha publicado para `p=7` e `p=11`. Quem revisar o merito deve cobrar essa moldura, e nao
uma moldura de descoberta.

O QUE FAZER.

1. ACEITE (secao 1 do papel). Confira, antes de tocar em dado: os `sha256` das fontes
   congeladas contra `bundle/manifesto.md`; que o objetivo e unico; que o criterio de morte
   esta no front matter de `bundle/tarefa.md` com limiar numerico; que a allowlist da outbox
   declara o que voce escreve. Dois digests deste bundle sao conferiveis contra um terceiro
   documento e ja foram conferidos nesta montagem: `enumeracao-mutantes.py` =
   `55a17bc4...1e1c8c` e `T-064/verificacao-kummer-estendida.py` = `e326f0f9...dec847`, os
   MESMOS dois valores que `RES-T-086` secao 2 publica. Se divergirem, recuse.

2. INSTRUMENTO. O instrumento e `enumeracao-mutantes.py` de `T-083`, congelado aqui. Ele
   enumera os 66 mutantes contra o lado (A) (`v_p` obtido dividindo `math.comb(n,k)` por `p`
   repetidamente), sobre `PRIMOS = [2, 3, 5, 7, 11]`, `N_LO, N_HI = 201, 2000`, `CAP = 64`.
   Copie-o para `outbox/codigo/` e declare NO CABECALHO da copia cada edicao que fizer, do
   jeito que `T-086` declarou as cinco dele. Restringir `PRIMOS` a `[3, 5]` e edicao legitima
   e provavelmente desejavel por custo; se fizer isso, declare, e note que o lado (A)
   (`math.comb` compartilhado entre os primos) deixa de amortizar entre cinco — o custo de
   dois primos NAO e dois quintos do total.

3. A MEDICAO. Na faixa `n` de 201 a 2000, todos os `k`, denominador `1.982.700` por primo
   (recomputavel: `sum_{n=201}^{2000}(n+1) = (202+2001) x 1800/2`), meca a taxa de divergencia
   contra o lado (A) de cada mutante do catalogo em `p=3` e em `p=5`, e responda: existe
   mutante com taxa no intervalo ABERTO `(0; 0,01)` em `p=3`? E em `p=5`?

4. AS DUAS LEITURAS, E VOCE PUBLICA AS DUAS. O `objetivo` e o `criterio_de_morte` dizem
   "mutante de UMA EDICAO do catalogo". A tabela da secao 5 de `RES-T-083` traz a coluna `ed`,
   e cinco mutantes tem `ed=2` (`T10`, `T11`, `T12`, `T13`, `C9`), que `T-083` manteve fora do
   veredito estrito pela mesma razao. Publique o veredito sob a leitura ESTRITA (`ed=1`, a
   letra do contrato) E sob a leitura AMPLA (os 66), lado a lado, como `RES-T-083` secao 5 fez
   com as duas leituras dela. Esta montagem NAO escolhe entre as duas e NAO declara qual delas
   dispara o criterio de morte: escolher aqui seria decidir o resultado antes da medicao.

5. CRITERIO DE MORTE — JA PRE-REGISTRADO, NAO REESCREVA. Esta no front matter de
   `bundle/tarefa.md`, restaurado byte a byte da proposta congelada em 2026-08-31, ANTES desta
   montagem e ANTES de qualquer medicao sua. Ele manda: se para `p=3` OU para `p=5` nenhum
   mutante ficar em `(0; 0,01)`, o resultado e (a) a MENOR TAXA ESTRITAMENTE POSITIVA medida
   em cada um dos dois primos, (b) a CONTAGEM ABSOLUTA que a produz, (c) o denominador
   `1.982.700`, e (d) a declaracao de que o piso de taxa baixa e primo-dependente e nao
   alcanca `p=3` nem `p=5`. Note que "falha" aqui NAO e execucao invalida: e RESULTADO, com
   saida prescrita. Publique (a)-(d) mesmo que o criterio nao dispare — a menor taxa
   estritamente positiva por primo e informacao pedida em qualquer desfecho.

6. GROUND TRUTH ANTES DE PRODUZIR (secao 3 do papel). Preserve e RODE as etapas `[1]` a `[3]`
   do programa: as ancoras conferidas pela fatoracao, a afericao cruzada em 201..400 contra os
   numeros congelados das sondas, e a auditoria do espaco de estados do digito. A verificacao
   aparece no OUTPUT, nao num teste separado. Falhou qualquer uma, nenhum resultado daquele
   programa vale.

   ALEM DISSO, e este e o ancoramento especifico desta tarefa: as colunas `p=3` e `p=5` da
   secao 5 de `RES-T-083` sao o alvo de reproducao. Elas estao no bundle DE PROPOSITO e a
   escolha esta registrada em `prova-contexto.md`. Trate-as como GROUND TRUTH A REPRODUZIR, e
   nunca como resposta a repetir: o criterio de aceitacao desta tarefa e uma MEDICAO SUA que
   bate (ou nao bate) com elas, e se nao bater, a divergencia e o achado e voce a reporta
   antes de interpretar (secao 7 do papel). Concordar com a tabela sem reexecutar NAO satisfaz
   nada aqui.

   Cuidado explicito com `OP-447`, medido em `RC-T-107`: ancorar grandeza NOVA contra tabela
   de grandeza ANTIGA so valida a nova se as duas lerem os mesmos argumentos. Aqui a grandeza
   e A MESMA (taxa = divergencias / `1.982.700`, mesma faixa, mesmo lado (A)), entao o
   ancoramento e legitimo — mas DIGA ISSO por escrito, nao deixe implicito.

7. DECOMPOSICAO OBRIGATORIA DA DIVERGENCIA. `RES-T-083` secao 5.1 e secao 8.2 registram que a
   taxa publicada e `(resposta errada + nao terminou) / pares`: mutante que estoura `CAP = 64`
   conta como divergencia. Para a pergunta "menor taxa ESTRITAMENTE POSITIVA" isso importa,
   porque um mutante pode ter taxa positiva SO por nao-terminacao. Publique a taxa nas duas
   decomposicoes — com e sem os estouros — e diga qual usou no veredito. `RC-T-083` achado 2
   ja conferiu o veredito de `T-083` sob essa exclusao; faca o mesmo aqui.

8. MODELO NULO (secao 0.4 do papel) — NAO SE APLICA, E A RAZAO FICA ESCRITA. Esta tarefa nao
   propoe estatistica candidata e nao mede dependencia: e enumeracao EXAUSTIVA e
   DETERMINISTICA sobre um dominio fechado (`1.982.700` pares por primo, sem amostragem, sem
   seed, sem aleatoriedade). Os controles da secao 4 do papel (shuffle, jitter, sensibilidade
   a binning) e o piso de 20 seeds nao tem objeto aqui. O que substitui o nulo e a reproducao
   das colunas ja publicadas: `p=7` e `p=11` se voce rodar os cinco primos, ou as etapas
   `[1]`-`[3]` se restringir a `[3, 5]`.

9. CUSTO, E COMO PUBLICA-LO (secao 5 do papel e `OP-440`). `RES-T-083` secao 9 mediu 1.404,8 s
   para o programa inteiro nos cinco primos (1.379,5 s so na passada principal), Python
   3.14.7. NAO use esse numero como banda de aprovacao: e tempo de parede de OUTRA SESSAO, e
   esta maquina roda tres agendas autonomas que dividem os mesmos nucleos. Se publicar tempo
   absoluto, declare o estado da maquina (`%CPU` e memoria livre) e publique
   `segundos_cpu_somada / segundos_parede` ao lado da parede. Tempo e numero INFORMATIVO,
   nunca segunda condicao de aprovacao — o portao desta tarefa testa VALOR.

10. TODO NUMERO CITA A FONTE (secao 6 do papel). Cada taxa nomeia o script que a gera e a
    linha da saida onde ela aparece; cada razao e recomputavel das contagens absolutas com os
    mesmos algarismos significativos. Nunca escreva valor absoluto com o simbolo `%`. Grave a
    saida integral em `outbox/tabelas/`. Para `sha256` de artefato textual NOVO que voce
    publicar, normalize `CRLF -> LF` antes de calcular e declare a convencao ao lado do valor.

11. ANOMALIA NAO SE SILENCIA (secao 7 do papel). Se alguma taxa sua divergir de `RES-T-083`,
    ou se aparecer nao-monotonicidade entre primos, ou residuo com padrao em vez de ruido:
    reporte ANTES de interpretar — o que era esperado, o que foi observado, por que e estranho,
    e o teste que distingue bug de fenomeno. `RES-T-064` secao 7.3 ja registrou uma
    nao-monotonicidade entre `p=5` e `p=7` que some na faixa inteira; esta no bundle para voce
    RECONHECER o padrao, nao para explica-lo.

12. FECHAMENTO (secao 8 do papel). Declare `passou | falhou | inconclusivo | erro` e o rigor
    alcancado. `passou` significa apenas que a execucao satisfez o criterio pre-registrado —
    nao e hipotese provada nem claim confirmado. Preserve limitacoes e o que ficou fora do
    escopo. Responda a pergunta de transferencia: a estrutura abstrata deste resultado se
    aplica a outra frente? Nao promova claim, nao integre a propria entrega, nao escreva fora
    da outbox.

ENTRADAS. Somente as 11 fontes cientificas congeladas em `bundle/arquivos/` mais o perfil
normativo e o papel. Da etapa 1 em diante, ler fora do bundle e violacao de escopo (secao 10
do papel). Se faltar algo, devolva com ponto-alvo (secao 9): onde esta, onde precisa chegar,
o que ja tentou, e que tipo de ajuda falta.

SAIDAS. `outbox/resultado.md` (obrigatoria). Opcionais autorizadas: `outbox/codigo/*.py`,
`outbox/codigo/*.js`, `outbox/codigo/*.sh`, `outbox/codigo/*.cpp`, `outbox/tabelas/*.txt`,
`outbox/tabelas/*.csv`, `outbox/tabelas/*.tsv`, `outbox/tabelas/*.json`, `outbox/propostas.md`.

PERMISSOES. NAO promover claim. NAO escrever em `fontes-legadas/` (a raiz legada; `legacy/` e
`obsidian/` nao existem mais no disco e so sao citaveis em bundle congelado e registro
historico datado). NAO escrever fora da `outbox/`. NAO criar tarefa nem oportunidade
diretamente — voce PROPOE em `outbox/propostas.md`, e quem cria e o revisor.

CRITERIOS DE ACEITACAO. A entrega e aceitavel se, e so se:

 1. as etapas de ground truth do programa rodaram e o output as exibe, com veredito proprio;
 2. as taxas de `p=3` e `p=5` foram MEDIDAS por execucao propria, e nao copiadas de
    `RES-T-083`, e a comparacao com as colunas de `RES-T-083` esta publicada junto com o
    resultado da conferencia (bate / nao bate), qualquer que ele seja;
 3. o veredito sobre `(0; 0,01)` esta publicado nas DUAS leituras (`ed=1` e os 66);
 4. a menor taxa estritamente positiva de cada um dos dois primos esta publicada com a
    contagem absoluta que a produz e o denominador `1.982.700`, com e sem os estouros de
    `CAP`;
 5. todo numero cita script e linha de saida, e as razoes sao recomputaveis das contagens;
 6. o estado de execucao e o rigor estao declarados, com as limitacoes preservadas;
 7. a oportunidade sobre o `## Instrucoes` truncado (paragrafo 2 e ANEXO A) esta proposta em
    `outbox/propostas.md`.

E PROIBIDO satisfazer qualquer criterio acima concordando com numero ja gravado: cada um pede
medicao, e criterio de aceitacao e entrega repetindo a mesma afirmacao nao sao duas
evidencias. Se a medicao contrariar qualquer numero deste documento, vale a medicao, e a
divergencia e o achado.

--------------------------------------------------------------------------------------------

ANEXO A — texto INTEGRAL do campo `porque` da proposta congelada (643 B), lido de
`research/tarefas/T-086/outbox/propostas.md` (`sha256 f4bfaccb...a48cca`), que esta congelado
neste bundle. Transcrito aqui porque a `tarefa.md` guarda apenas os primeiros 83 B dele:

  `T-086` mediu que o poder contra erro raro **e** demonstravel, e mediu isso em dois
  primos. A limitacao que sobra em `T-064` secao 7.2 nao e mais "nao ha controle de taxa
  baixa"; e "nao ha em `p=2`, e ninguem procurou em `p=3` e `p=5`". A pergunta esta em
  aberto: `T-083` mediu que o maior subconjunto de primos que admite um mutante **comum**
  com taxa em `(0; 0,01)` e `{7, 11}`, o que nao exclui que `{3}` ou `{5}` admitam um
  mutante **proprio** — subconjunto de tamanho 1 nao e excluido por um maximo de tamanho 2.
  O que se perde ao nao fazer: a limitacao de 7.2 fica maior do que a medicao sustenta em
  tres dos cinco primos, e nao em um.

Este anexo e TRANSCRICAO de fonte congelada no bundle com `sha256` proprio, e nao fonte nova.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | a29dadf6408b456db895fa289c860dbb88066f60ae88150a8cc4929e96d024dd | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 3aa7ad8aa3ffea22c53efd0cf20823835e6cef833c2e917e42243a2f2647fc5c | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | b688137baad8a4b9521353845070149b6cc1137e5425b75cc25a58924a2f0e76 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | b05a40715a870ab759a85ba8079c4ab80660a45a37aa1b3c77be18a9c2002bd5 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| T-083:outbox:enumeracao-mutantes | research/tarefas/T-083/outbox/enumeracao-mutantes.py | 55a17bc41f7487e5e04b70d43eed223250bffec52aeb8aa10dcd931fbb1e1c8c | O INSTRUMENTO: enumera os 66 mutantes de uma edicao do laco contra o lado (A), nos cinco primos, faixa n 201..2000, CAP=64. Tarefa concluida, artefato imutavel |  |
| RES-T-083 | research/tarefas/T-083/outbox/resultado.md | cc279c8f6a95b72a377ef9220401ce03fefe9ba6200ed6586094ce7cebc23436 | GROUND TRUTH A REPRODUZIR: secao 5 traz a tabela 66 mutantes x 5 primos ja com as colunas p=3 e p=5, secao 5.1 as divergencias absolutas e os estouros, secao 9 o custo medido. Tarefa concluida |  |
| RC-T-083 | research/revisoes/RC-T-083-o-poder-do-comparador-contra-erro-raro-e-declarado-demonstra.md | 538ebba4155cd54a65f4968c8ebad6366ca00d5674204d2e731e60f99a25428b | o parecer de merito que conferiu a aritmetica de RES-T-083 contra o denominador 1.982.700 e refez o veredito excluindo os estouros (achado 2). E o que autoriza tratar a tabela como ground truth |  |
| T-086:outbox:codigo:verificacao-kummer-estendida | research/tarefas/T-086/outbox/codigo/verificacao-kummer-estendida.py | 3c6bb05e050f77424ab73e49f07e1dd42099b327ae12f62beed99bbbd2d0f0be | O MOLDE DE METODO que o titulo da tarefa manda repetir: como T-086 instalou um mutante do catalogo como controle dentro do comparador real e declarou as cinco edicoes no cabecalho. Tarefa concluida |  |
| RES-T-086 | research/tarefas/T-086/outbox/resultado.md | 3a42125be8db8dd36d31fa8389d1bc73c5d5e2e9aecad4699fe6e616191ccc46 | a entrega precedente em p=7 e p=11, com a hipotese pre-registrada, a tabela de aceite e os dois sha256 conferiveis contra este bundle. Tarefa concluida |  |
| T-086:outbox:tabelas:saida-verificacao | research/tarefas/T-086/outbox/tabelas/saida-verificacao.txt | 243b586c89f15ef0139a42d6ca633affbdd8ed6456ee37f6b1b7a49b73ce34a2 | a saida integral (219 linhas) que RES-T-086 cita linha a linha: o padrao de evidencia bruta que esta entrega deve espelhar em outbox/tabelas/. sha256 pinado na forma LF (o arquivo nasceu em CRLF, 219 pares): montar-contexto.js canonicaliza CRLF->LF para research/tarefas/T-NNN/outbox/*.{txt,csv,tsv,json} por OP-437, e o valor aqui e o dessa forma congelada. O digest dos bytes brutos em disco e eeb6e78b...a34b7a; o arquivo NAO mudou, muda o metodo de calculo |  |
| RC-T-086-r2 | research/revisoes/RC-T-086-as-13-320-e-3-690-reproduzem-exatas-contra-terceira-via-inde.md | 08e2282216b73590b8e2866dd131acb0ec84772e47b341c31c74e75ac935c72c | reproducao independente por terceira via das contagens 13.320 e 3.690: a barra de reproducao que esta entrega sera medida contra |  |
| RC-T-086 | research/revisoes/RC-T-086-a-etapa-6-se-declara-remedida-e-nao-remedida-na-mesma-saida.md | 75d708fbde12de5afe87ca923d0315df865a9ab7d4d18eeafb644c6e06755b51 | defeito formal ja medido NO MOLDE que esta tarefa copia (a etapa 6 se declarando remedida e nao remedida na mesma saida). Esta aqui para nao ser repetido |  |
| T-064:outbox:verificacao-kummer-estendida | research/tarefas/T-064/outbox/verificacao-kummer-estendida.py | e326f0f99bf7d15b1dc9a79b2d7518f84305ead8dcfc52ae261087fb81dec847 | o comparador ORIGINAL, base dos dois anteriores: define o lado (A), as 14 ancoras de ground truth e o compartilhamento de math.comb entre os primos. Tarefa concluida |  |
| RES-T-064 | research/tarefas/T-064/outbox/resultado.md | 292e032ef1d958d5c4dbffdb917716b86b9c94b82222d420096646767d8838a3 | a secao 7.2 e A LIMITACAO que esta tarefa estreita, e a 7.3 registra a nao-monotonicidade entre p=5 e p=7 que o executor precisa reconhecer. Tarefa concluida |  |
| T-086:outbox:propostas | research/tarefas/T-086/outbox/propostas.md | f4bfaccb312fdb33222b1cf32a3a413ba40f59ca44519e0dd4e66d88c8a48cca | a ORIGEM CONGELADA do contrato desta tarefa: o bloco de proposta de onde objetivo e criterio_de_morte foram restaurados byte a byte, e de onde o ANEXO A das instrucoes transcreve o porque integral. Tarefa concluida |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-064/outbox/propostas.md, research/tarefas/T-083/outbox/propostas.md | os DOIS unicos arquivos das tres outboxes de origem que nao entraram (8 dos 10 entraram). Sao as propostas que geraram OUTRAS tarefas; a unica proposta que e a origem do contrato DESTA tarefa — research/tarefas/T-086/outbox/propostas.md — ESTA no bundle, com sha256 proprio. Exclusao por escopo, nao por ausencia. |
| research/tarefas/T-064/bundle/*, research/tarefas/T-083/bundle/*, research/tarefas/T-086/bundle/* | os bundles congelados das tres tarefas de origem, em bloco e por inteiro (49 + 9 + 46 = 104 arquivos): tarefa.md, papel.md, instrucoes.md, contexto.md, prova-contexto.md, manifesto.md, outbox/MANIFESTO.md e arquivos/*. O que esta tarefa le sao as ENTREGAS daquelas tarefas (outbox), nao os contextos que elas receberam, e cada um desses bundles carrega a propria copia congelada do perfil normativo, que ja entra aqui por caminho proprio e atualizado. Incluir duplicaria o perfil quatro vezes sem acrescentar objeto. |
| research/revisoes/*.log.md (280 arquivos de log, serie inteira) | os logs de ferramenta que acompanham cada parecer, em bloco: registram a execucao da revisao, nao o juizo. Os TRES pareceres cujo juizo importa entraram por caminho proprio (RC-T-083, RC-T-086, RC-T-086-r2). |
| research/revisoes/RC-T-064-os-9-913-500-pares-reproduzem-em-execucao-independente-e-o-c.md | o parecer de merito de T-064. Julga a verificacao do comparador ORIGINAL, nao o catalogo de mutantes; a parte de T-064 que esta tarefa estreita sao as secoes 7.2 e 7.3 de RES-T-064, que ESTA no bundle. Exclusao por escopo. |
| research/revisoes/*.md, exceto RC-T-083, RC-T-086 e RC-T-086-r2 (serie inteira, 280 arquivos) | o resto dos pareceres, em bloco: nenhum julga esta entrega, este catalogo, nem qualquer das tres entregas de origem incluidas. |
| research/oportunidades/*.md (serie inteira, 1.248 arquivos), inclusive OP-431 e OP-452 | em bloco. OP-431 e OP-452 sao as duas que medem o contrato truncado desta tarefa e as DUAS estao `encerrada`: o reparo que elas mandaram fazer ja foi aplicado ao front matter (evento 000008) e foi RECONFERIDO nesta montagem contra a proposta congelada (fonte_sha256 f4bfaccb...a48cca, igual). O que o reparo NAO cobriu — o corpo `## Instrucoes` — esta medido em bytes e transcrito por inteiro na secao Instrucoes deste manifesto (paragrafo 2 e ANEXO A), de modo que o achado chega ao executor sem os arquivos. Nenhuma outra oportunidade da fila e entrada de decisao desta tarefa. |
| research/tarefas/T-108/eventos/* (10 eventos, serie inteira) | o ledger da propria tarefa, em bloco: o estado do contrato esta em bundle/tarefa.md, e os dois eventos que importam para a leitura do contrato — 000008 (reescopo que restaurou objetivo e criterio de morte) e 000010 (esta montagem) — estao citados nominalmente na secao Instrucoes, com o sha256 da fonte. |
| research/tarefas/T-109/ (tarefa irma sobre o mesmo catalogo de T-083) | T-109 (`medir quantos mutantes do catalogo de T-083 sao invisiveis a um comparador de suporte`) le o MESMO catalogo, e por isso e nomeada aqui em vez de ficar em silencio. Esta em `contexto_pendente` e a outbox dela esta VAZIA: nao existe artefato entregue a incorporar. Se ela entregar antes desta tarefa ser executada, isso e contexto novo e nao entra neste bundle congelado. |
| research/tarefas/*/outbox/* das demais tarefas do projeto (serie inteira) | em bloco. Somente T-064, T-083 e T-086 sao nomeadas pelo objetivo, pelo criterio de morte ou pelo titulo desta tarefa; nenhuma outra entrega do projeto e entrada desta decisao. |
| fontes-legadas/ alem das tres entidades-nucleo (brain/REGISTRY.md, brain/.research/STATE.md, brain/.research/RETRACTIONS.md) | o resto da raiz legada, em bloco: brain/ROADMAP.md, brain/codigo, brain/concluidas, brain/pesquisas, brain/propostas, brain/propostas_arquivadas, brain/shared, labs/ e README.md. O portao de precedencia varreu os tres portadores autoritativos de claim, retratacao e estado e devolveu zero hits para as 8 consultas declaradas; o objeto desta tarefa e um catalogo nascido inteiro dentro de research/, sem entidade legada correspondente. |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
