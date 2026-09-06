---
id: bundle:1924c986-3109-461b-a248-dde65930edc5:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:1924c986-3109-461b-a248-dde65930edc5
---

# Instrucoes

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



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
