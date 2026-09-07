---
id: montagem:T-109:69b43d24-d8cc-441b-9010-c2779ed50fc4
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-06
atualizado_em: 2026-09-06
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-109
papel: agente-cientifico
tarefa_sha256: 10f3c7fcc33dd02a02b86141083e7dd2b658c90989fccfbd479028144f56cbfe
tarefa_contrato_sha256: 9b1cc284be88dcd4c3b27713cbf28f5f4d6f8966b50981ea881e10f521a32049
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-109

## Instrucoes

CONTRATO E PROVENIENCIA. Esta e a volta 2 da etapa 0 de `T-109`. A volta 1 parou em
`bloqueada` (evento 000007, `OP-452`) porque `objetivo` e `criterio_de_morte` estavam
truncados no primeiro newline por um parser anterior a `88c1e76`. O `arquiteto` restaurou os
dois campos byte a byte da proposta congelada em `research/tarefas/T-086/outbox/propostas.md`
(evento 000008, `fonte_sha256: f4bfaccb312fdb33222b1cf32a3a413ba40f59ca44519e0dd4e66d88c8a48cca`,
conferido nesta montagem contra o arquivo em disco: confere) e reabriu a tarefa (evento
000009). O `## Objetivo` e o `criterio_de_morte` do front matter de `tarefa.md` HOJE sao o
contrato. O corpo `## Instrucoes` de `tarefa.md` NAO foi reparado e continua carregando tres
fragmentos truncados concatenados; ele nao e instrucao e nao deve ser lido como tal — a
instrucao e este documento. O residuo esta medido em `prova-contexto.md` e o executor deve
propor a oportunidade correspondente em `outbox/propostas.md` (§9.5 do papel), sem editar
`tarefa.md`, que esta fora da outbox e cujo digest de contrato o bundle protege.

OBJETIVO UNICO. Medir, para cada um dos 66 mutantes do `CATALOGO` de
`research/tarefas/T-083/outbox/enumeracao-mutantes.py`, se ele e ou nao INVISIVEL a um
comparador que so afere o predicado de suporte `v > 0`, em `p = 7` e `p = 11`, na faixa
`n` de 201 a 2000, todo `k` de 0 a `n` (1.982.700 pares por primo). A pergunta e se a cegueira
que `T-086` secao 7 mediu em `E10` — divergencia estritamente unilateral contra o lado (A) e
concordancia perfeita sobre `v > 0` — e propriedade de uma classe ou particularidade de `E10`.

O QUE CONTAR, por mutante `M` e por primo `p` em {7, 11}, na mesma passada:

- `pares[M,p]` — denominador, tem de fechar 1.982.700;
- `div[M,p]` = numero de pares onde `M(n,k,p) != a`, com `a = val_de_inteiro(math.comb(n,k), p)`,
  o lado (A) exato;
- `sobe[M,p]` = pares com `M > a`; `desce[M,p]` = pares com `M < a`; ambos so sobre pares
  terminantes;
- `suporte_dif[M,p]` = pares onde `(a == 0) != (M(n,k,p) == 0)`, so sobre pares terminantes;
- `estouro[M,p]` = pares onde o laco do mutante passou do teto `CAP = 64` e a funcao devolveu
  `None`.

A ARMADILHA DO SENTINELA, e ela e o motivo de `estouro` ser coluna propria. As funcoes do
catalogo devolvem `None` ao estourar `CAP` (`enumeracao-mutantes.py` linhas 145, 157, 169,
181, 193, 205, 217, 231, 246, 261, 276, 291). Em Python, `None != a` e verdadeiro e
`None == 0` e falso: um mutante que NAO TERMINA seria contado como divergente em todo par e
como discordante de suporte em todo par com `a == 0`, sem que nada disso seja propriedade
aritmetica do mutante — e ruido do sentinela. Por isso `sobe`, `desce` e `suporte_dif` sao
contados SOMENTE sobre pares terminantes, e os nao terminantes viram classe declarada. Em
`p = 7` e `p = 11` a populacao nao terminante ja esta medida por `T-083` secao 8.2 e tabela
5.1: `V11`, `C7` e `C8` estouram em todo o dominio nos cinco primos, e `C5`, `C6` e `E5` em
parte do dominio nos cinco primos — 6 dos 66. Os outros 6 estouros de `T-083` (`V7`, `C4`,
`E6`, `E10`, `S5`, `E17`) sao exclusivos de `p = 2` e nao alcancam esta faixa. Reproduza essa
particao; se ela nao reproduzir, isso e anomalia e vai para a secao de anomalia antes de
qualquer interpretacao (papel §7).

CLASSIFICACAO A PUBLICAR, uma linha por mutante, com os 66 somados sem sobra:

- classe N — NAO TERMINANTE: `estouro > 0` em `p = 7` ou `p = 11`. Fora do alcance do
  criterio, porque "diverge do lado (A)" nao esta definido para quem nao termina;
- classe 0 — NAO ACUSA: terminante e `div == 0` nos dois primos;
- classe I — INVISIVEL AO SUPORTE: terminante, `div > 0` em ao menos um dos dois primos, e
  `suporte_dif == 0` nos DOIS primos;
- classe V — VISIVEL AO SUPORTE: terminante, `div > 0`, e `suporte_dif > 0` em `p = 7` ou
  em `p = 11`.

Publique tambem a tabela por mutante e por primo com as seis colunas acima, para que as
classes sejam recomputaveis dela (papel §6).

O CRITERIO DE MORTE TEM DUAS LEITURAS, E VOCE REPORTA AS DUAS. PRE-REGISTRO, e ele esta aqui
porque foi escrito ANTES de a medicao rodar. O criterio gravado diz: "falha se **todo**
mutante do catalogo que diverge do lado (A) tambem discordar do predicado `v > 0` em pelo
menos um par, em `p=7` ou `p=11`, na faixa `n` de 201 a 2000; nesse caso `E10` e caso isolado".

- Leitura A, LITERAL: o "todo" quantifica sobre TODOS os mutantes divergentes, `E10`
  inclusive. `E10` diverge (13.320 pares em `p=7`, 3.690 em `p=11`) e NAO discorda de `v > 0`
  (0 e 0), medido em `T-086` `[3c]` e reproduzido por via independente em `RC-T-086-r2`. Sob esta
  leitura o antecedente e falso antes de a tarefa comecar, e o criterio nunca dispara: a
  tarefa nao pode falhar por ele, o que o papel §0.4 nao admite;
- Leitura B, CONSEQUENTE: o "todo" quantifica sobre os divergentes EXCETO `E10`, que e a
  unica leitura sob a qual a oracao consequente do proprio criterio ("nesse caso `E10` e caso
  isolado") faz sentido. Sob esta leitura o criterio dispara se e somente se a classe I tiver
  `E10` como unico membro.

Esta montagem NAO escolhe entre as duas e nao reescreve o criterio — reescopo e do `diretor`.
O que ela pre-registra e que a entrega publique o tamanho da classe I e o tamanho da classe I
sem `E10` lado a lado, na mesma tabela, para que as duas leituras sejam decididas pelo MESMO
numero e nenhuma seja escolhida depois de ver o resultado. Declare no veredito qual leitura
voce aplicou, que a outra existe, e o que cada uma daria. Se a classe I sem `E10` for vazia, a
leitura B mata a tarefa e o resultado e a contagem por classe, conforme o proprio criterio
manda. Registre a ambiguidade como proposta de oportunidade em `outbox/propostas.md`.

PORTAO DE CALIBRACAO — VALOR, pass/fail, rodado e impresso ANTES do resultado principal
(papel §3). Nenhum numero da passada principal vale se qualquer celula abaixo falhar:

- (a) `E10` em `p = 7`: `div = 13.320`, `sobe = 13.320`, `desce = 0`, `suporte_dif = 0`,
  menor par divergente `(243, 6)` com `1 -> 2`;
- (b) `E10` em `p = 11`: `div = 3.690`, `sobe = 3.690`, `desce = 0`, `suporte_dif = 0`,
  menor par divergente `(240, 10)` com `1 -> 2`;
- (c) `pares = 1.982.700` em cada primo, com `sum(n+1 for n in range(201, 2001))` recomputado
  no output;
- (d) os 66 valores de `div` em `p = 7` e os 66 em `p = 11` contra a tabela 5.1 de
  `research/tarefas/T-083/outbox/resultado.md` (colunas de divergencias absolutas, quarta e
  quinta posicao de cada linha), e os `estouro` contra a coluna de estouros da mesma tabela.

As celulas (a) e (b) sao a unica ancora INDEPENDENTE que existe para estes numeros: `RC-T-086-r2`
as recomputou por terceira via e nao so releu a entrega. A celula (d) e ancora de execucao
unica — `RC-T-086-r2` achado 1 mede que `RC-T-083` NAO executou `enumeracao-mutantes.py`, entao
a tabela 5.1 e uma corrida so, e reproduzi-la e conferencia contra si mesma de outra sessao,
nao segunda via. Declare essa diferenca de forca ao lado do placar; nao publique "66 de 66
conferem" como se fosse validacao independente.

LIMITE DO ANCORAMENTO, e ele e obrigatorio no texto (papel §3, `OP-447`). `div` e `estouro`
sao grandezas ANTIGAS, publicadas por `T-083`. `suporte_dif` e grandeza NOVA: nenhuma tarefa
desta linha a mediu para o catalogo inteiro — `T-086` a mediu so para `E10`. Reproduzir os 66
`div` NAO valida o contador de suporte, porque existe perturbacao que move `suporte_dif` e
deixa `div` fixo (trocar QUAIS pares divergem, preservando QUANTOS). Por isso o contador de
suporte precisa de portao proprio, com os dois sinais:

- controle NEGATIVO: `E10`, `suporte_dif = 0` nos dois primos (celulas (a) e (b));
- controle POSITIVO: ao menos um mutante que o mecanismo obriga a mover o suporte, escolhido
  e nomeado ANTES de rodar, com a razao aritmetica escrita. `E2` (`if val > 0`) e `E4`
  (`if val < p`) mudam o ramo que incrementa `carries` em pares onde o original nao
  incrementa nenhuma vez, logo levam `a = 0` a `M > 0`; `C2` (`carry = 0`) e candidato mais
  fraco e nao serve sozinho. Um contador que devolve `suporte_dif = 0` para TODOS os mutantes
  esta quebrado, e o controle positivo e o unico teste que separa isso de um achado.

`OP-284` esta no bundle porque mede exatamente esta doenca do outro lado: aptidao de controle
positivo hoje se julga por "acusa" e "nao e constante", e falta a TAXA. Um controle que
dispara em 100% dos pares prova pouco. Reporte a taxa do seu controle positivo.

CUSTO, e como reporta-lo. NAO modele o custo pelo laco original: `OP-300` mede que fazer isso
subestimou `T-083` por 2,77x, porque a populacao contem programas que nao terminam e o
original nunca esta nessa fracao. A base honesta e a medicao de `T-083` secao 9: passada
principal de 66 mutantes mais o lado (A) sobre 1.982.700 pares nos CINCO primos em 1.379,5 s,
Python 3.14.7, maquina unica. Esta tarefa usa DOIS dos cinco primos, e os primos que ela
descarta contem os estouros mais caros (`p = 2` tem 12 mutantes nao terminantes contra 6 em
`p = 7` e `p = 11`), portanto 2/5 de 1.379,5 s, ou 552 s, e TETO e nao estimativa central. Se
a corrida passar de 1.379,5 s, pare e procure erro de implementacao antes de documentar
(papel §5). Publique, junto do tempo de parede: o estado da maquina no instante da medicao
(percentual de CPU e memoria livre) e a razao `segundos_cpu_somada / segundos_parede` — tempo
de parede de outra sessao nao e denominador nesta maquina, que roda tres agendas concorrentes
(`OP-440`, papel §5). O tempo NAO e condicao de aprovacao do portao de calibracao; ele e
numero informativo reportado a parte (papel §0.4).

COMO ESCREVER O PROGRAMA. Escreva um programa novo em `outbox/codigo/` e IMPORTE o catalogo
da copia congelada em `bundle/arquivos/research/tarefas/T-083/outbox/enumeracao-mutantes.py`
— o arquivo tem guarda `if __name__ == "__main__"`, entao importa-lo nao dispara a passada de
23 minutos. Importar, e nao transcrever, e o que impede erro de copia nas 66 definicoes.
Reaproveite `val_de_inteiro`, `original` e `CATALOGO` de la; o contador de suporte e o laco de
duas colunas sao seus. `math.comb(n,k)` e caro e deve ser computado UMA vez por par e
reaproveitado pelos dois primos, como faz `passada_principal` de
`verificacao-kummer-estendida.py`, que esta no bundle como referencia de forma. Publique o
comando exato que gerou cada numero, no cabecalho do proprio fonte (papel §6), e grave a
tabela por mutante em `outbox/tabelas/` alem de no `resultado.md`.

CONTROLES DO PAPEL §4, aplicabilidade declarada. Esta medicao e ENUMERACAO EXAUSTIVA E
DETERMINISTICA sobre 1.982.700 pares por primo, sem amostragem, sem seed e sem dado
sintetico: `shuffle`, `jitter` e sensibilidade a binning nao se aplicam, e o piso de 20 seeds
nao se aplica. Diga isso explicitamente na entrega, com a razao, em vez de omitir a secao.

PROIBIDO nesta tarefa: promover claim; escrever fora de `research/tarefas/T-109/outbox/`;
escrever em `fontes-legadas/`; editar `tarefa.md`, `T-083`, `T-086`, os pareceres ou as
oportunidades congeladas; reescrever o criterio de morte; escolher uma das duas leituras sem
publicar a outra; contar mutante nao terminante como divergente ou como visivel sem a coluna
`estouro` ao lado; declarar "66 de 66 conferem" como validacao independente; ler o
repositorio depois que este bundle for congelado.

CRITERIO DE ACEITACAO. `outbox/resultado.md` entrega: (1) o portao de calibracao impresso
antes do resultado, com as celulas (a) a (d) e o placar; (2) a tabela por mutante e por primo
com `pares`, `div`, `sobe`, `desce`, `suporte_dif`, `estouro`; (3) a contagem por classe N, 0,
I e V somando 66; (4) o tamanho da classe I e o tamanho da classe I sem `E10` lado a lado, e o
veredito sob cada uma das duas leituras; (5) o limite do ancoramento escrito (o que a tabela
5.1 valida e o que ela nao valida), e o controle positivo do contador de suporte com a taxa
dele; (6) tempo de parede, estado da maquina e a razao cpu/parede, fora do portao; (7) estado
de execucao (`passou`, `falhou`, `inconclusivo` ou `erro`) e rigor R0-R4, sem promover; (8) a
resposta de transferencia do papel §8. Se a classe I tiver membros alem de `E10`, o resultado
e a contagem e a lista, nao a afirmacao de que "o comparador de suporte e cego a uma familia"
— essa e a leitura, e quem julga merito e o `revisor-critico`.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto,
registre a lacuna sem pesquisar por conta propria.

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
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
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
| T-083.outbox.enumeracao-mutantes | research/tarefas/T-083/outbox/enumeracao-mutantes.py | 55a17bc41f7487e5e04b70d43eed223250bffec52aeb8aa10dcd931fbb1e1c8c | O OBJETO MEDIDO: o CATALOGO dos 66 mutantes (linhas 310-445), a gramatica que o delimita, o lado (A) exato (val_de_inteiro, linha 45), o laco original (linha 55) e o teto CAP=64 com o sentinela None (linhas 145-291). Entra para ser IMPORTADO pelo programa da entrega, nao transcrito. Tarefa produtora concluida: artefato imutavel |  |
| T-083.outbox.resultado | research/tarefas/T-083/outbox/resultado.md | cc279c8f6a95b72a377ef9220401ce03fefe9ba6200ed6586094ce7cebc23436 | A ANCORA da celula (d) do portao: tabela 5.1 com divergencias absolutas e estouros por mutante nos cinco primos (linhas 262-291, E10 na linha 291), a secao 8.2 com os 12 nao terminantes e onde cada um estoura, o teto justificado por duas vias, e a secao 9 com o custo medido (1.379,5 s) que fixa o teto de tempo desta tarefa |  |
| T-086.outbox.codigo.verificacao-kummer-estendida | research/tarefas/T-086/outbox/codigo/verificacao-kummer-estendida.py | 3c6bb05e050f77424ab73e49f07e1dd42099b327ae12f62beed99bbbd2d0f0be | A FORMA de referencia do laco: passada_principal (linhas 508-590) computa math.comb uma vez por par e reaproveita nos primos, e e onde suporte_dif, sobe e desce estao definidos verbatim (linhas 565-580). N_INI=201, N_FIM=2000 e PRIMOS_CONTROLE_BAIXO=[7,11] (linhas 102-111) sao a faixa e os primos do criterio de morte |  |
| T-086.outbox.resultado | research/tarefas/T-086/outbox/resultado.md | 3a42125be8db8dd36d31fa8389d1bc73c5d5e2e9aecad4699fe6e616191ccc46 | A secao 7 inteira: a anomalia que esta tarefa pergunta se generaliza, o argumento indutivo que o autor declara NAO demonstrado, e a tabela 13.320/0/0 e 3.690/0/0 que vira controle negativo do contador de suporte |  |
| T-086.outbox.tabelas.saida-verificacao | research/tarefas/T-086/outbox/tabelas/saida-verificacao.txt | 243b586c89f15ef0139a42d6ca633affbdd8ed6456ee37f6b1b7a49b73ce34a2 | A saida bruta de [3c], linhas 143-145, que o criterio de morte cita pelo numero de linha. Congelada em LF por OP-437, como o proprio montador normaliza saida textual de outbox |  |
| T-086.outbox.propostas | research/tarefas/T-086/outbox/propostas.md | f4bfaccb312fdb33222b1cf32a3a413ba40f59ca44519e0dd4e66d88c8a48cca | A PROVENIENCIA do contrato: o bloco congelado (linhas 49-64) de onde o arquiteto restaurou objetivo e criterio de morte byte a byte no evento 000008. Este sha256 e exatamente o fonte_sha256 daquele evento; conferido nesta montagem |  |
| RC-T-086-r2 | research/revisoes/RC-T-086-as-13-320-e-3-690-reproduzem-exatas-contra-terceira-via-inde.md | 08e2282216b73590b8e2866dd131acb0ec84772e47b341c31c74e75ac935c72c | A UNICA reproducao independente dos numeros de E10: tabela de conferencia por terceira via (linhas 70-83), incluindo sobe/desce e "discordam em v > 0 = 0 e 0" e os menores pares (243,6) e (240,10). Tambem o achado 1, que mede que RC-T-083 NAO executou enumeracao-mutantes.py — a razao de a celula (d) ser ancora de execucao unica |  |
| RC-T-083 | research/revisoes/RC-T-083-o-poder-do-comparador-contra-erro-raro-e-declarado-demonstra.md | 538ebba4155cd54a65f4968c8ebad6366ca00d5674204d2e731e60f99a25428b | O parecer de merito do catalogo: o que T-083 demonstrou e o que nao demonstrou sobre o poder do comparador. Entra para o executor nao herdar como estabelecido o que este parecer ja ressalvou |  |
| OP-292 | research/oportunidades/OP-292-o-criterio-de-morte-de-t-083-e-satisfeito-na-letra-por-mutan.md | 043e8d1d1deca503f556c21f65b6c3edb6830d2886b58cc3a1121e61fd14c027 | Precedente medido de criterio de morte satisfeito NA LETRA por mutante equivalente (taxa zero e taxa abaixo de 1%). E a mesma doenca das duas leituras desta tarefa, ja registrada e aceita nesta linha; entra para o executor tratar a ambiguidade como classe conhecida e nao como achado novo dele |  |
| OP-284 | research/oportunidades/OP-284-a-aptidao-de-um-controle-positivo-e-medida-por-duas-propried.md | 99d856ee0a9483af1c96cc4eee0ddd7ba18bff3ab8bfb33e66d527a9103dfcea | A norma de aptidao de controle positivo: acusa e nao e constante nao bastam, falta a TAXA. Governa a escolha do controle positivo do contador de suporte exigido pelas instrucoes |  |
| OP-300 | research/oportunidades/OP-300-custo-py-da-montagem-de-t-083-modela-todo-mutante-pelo-laco-.md | f41d747f408fc01bb491b03341fa4e79d24283d03e8a831ced7245bd576d1e04 | Por que o custo desta tarefa NAO se modela pelo laco original: subestimativa medida de 2,77x em T-083, porque 12 dos 66 mutantes nao terminam e respondem por 57% do trabalho |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-083/bundle/ e research/tarefas/T-086/bundle/ (arvores inteiras, 41 arquivos) | sao os bundles congelados das tarefas PRODUTORAS. O que esta tarefa precisa delas e a saida (outbox) e o veredito (pareceres), nao o contexto de que elas se serviram. Alem disso research/tarefas/T-083/bundle/arquivos/ contem so research/ — o diretorio montagem/ que a etapa [2] de enumeracao-mutantes.py le (sonda-saida.txt, sonda-saida-2.txt) NAO existe em disco, entao congelar o bundle nao habilitaria aquela etapa. Ver Referencias nao resolvidas |
| research/tarefas/T-083/outbox/propostas.md | propostas de T-083 ja decididas; nenhuma delas e T-109 (T-109 nasceu das propostas de T-086, que estao no bundle). Excluida por nao ser proveniencia deste contrato |
| research/tarefas/T-086/outbox/codigo/ exceto verificacao-kummer-estendida.py, e research/tarefas/T-064/ (arvore inteira) | T-064 e a tarefa anterior da linhagem do comparador. Seus numeros chegam a esta tarefa ja julgados, por RC-T-086 e por OP-284, ambos no bundle. Congelar a linhagem inteira dobraria o bundle sem acrescentar medicao que o criterio de morte leia |
| RC-T-086-as-13-320-...log.md, RC-T-083-o-poder-do-comparador-...log.md e todos os demais arquivos *.log.md de research/revisoes/ | log de execucao do parecer, nao o parecer. O achado e a medicao estao no .md, que entra |
| research/revisoes/RC-T-086-a-etapa-6-se-declara-remedida-e-nao-remedida-na-mesma-saida.md (e seu .log.md) | segundo parecer de T-086, e o objeto dele e a etapa [6] (comparacao com scripts de labs_archive ausentes), que nao toca nem o catalogo, nem a secao 7, nem o predicado de suporte. Excluido por escopo, nao por conveniencia |
| research/oportunidades/ — as demais 632 oportunidades, incluindo as 12 servidas com a ordem de despertar e as 23 omitidas pelo teto | li os titulos das 12 servidas e das que citam T-083, T-086, mutante, comparador, carry ou suporte. Tres alcancam esta ordem por conteudo e entraram: OP-292, OP-284 e OP-300. As 12 servidas pelo despertar chegaram por papel_alvo agente-cientifico e nenhuma delas nomeia T-109, o catalogo de mutantes ou o predicado de suporte: OP-522 (piso 10 de C1 em grade/W), OP-578 (achados de RC-T-141), OP-588 (motor.py e casamento de numero por substring), OP-593 a OP-597 (C-090, geradores e criterio de morte de OP-591), OP-603 (rg ausente), OP-605 e OP-606 (busca literal de T-150), OP-607 (auditarGrep). Nenhuma delas muda a medicao desta tarefa, e a lista completa e regeneravel por `node research/ferramentas/oportunidades.js listar --papel-alvo agente-cientifico --estado aberta` |
| research/tarefas/T-109/tentativas.jsonl | registro de tentativas de ordem servida, sem front matter: nao ha entidade documental que a porta de propriedade resolva, entao nao pode ser congelado por caminho. Nao e fonte cientifica desta tarefa e nenhum numero da entrega depende dele |
| fontes-legadas/ (arvore inteira, exceto REGISTRY.md, STATE.md e RETRACTIONS.md que o plano automatico ja incorpora) | o objeto desta tarefa e um catalogo de mutantes de um laco, medido inteiramente dentro de research/. Nenhuma fonte legada e lida pela medicao. Os tres ledgers de claim entram porque o portao de precedencia os varreu e o papel os trata como perfil obrigatorio |
| research/projecoes/ e research/entregas/ (series inteiras, incluindo retrospectiva-*.md) | series de acompanhamento do programa de pesquisa; nenhuma delas mede o catalogo de mutantes nem o predicado de suporte. Excluidas em bloco, com este motivo unico, para que a prova nao afirme por construcao que a serie termina onde a montagem parou de olhar |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| legacy/labs_archive/12_kummer_single_carry.py (o programa ORIGINAL de que os 66 mutantes sao mutacoes de uma edicao) | NAO existe em disco: `find fontes-legadas -name "12_kummer*"` devolve zero linhas nesta montagem, e o mesmo achado ja esta registrado nas propostas de T-086 (bloco de oportunidade sobre a etapa [6], congelado no bundle). ISTO NAO BLOQUEIA A MEDICAO, e a razao e verificavel: o lado (A) nao vem daquele script, vem de `val_de_inteiro(math.comb(n,k), p)`, aritmetica exata autocontida em enumeracao-mutantes.py linha 45; e o laco original esta reimplementado verbatim na linha 55 do mesmo arquivo, conferido contra o lado (A) sem divergencia em T-083 etapa [2] |
| research/tarefas/T-083/bundle/arquivos/montagem/sonda-saida.txt e sonda-saida-2.txt (referencia da etapa [2] de enumeracao-mutantes.py, linha 537) | ausentes: `ls research/tarefas/T-083/bundle/arquivos/` devolve so `research`. A etapa [2] do script importado ABORTA se for chamada. Nao bloqueia: a entrega escreve programa proprio e nao invoca aquela etapa, e a ancora que ela daria (reproduzir a montagem em 201..400) esta substituida por ancora mais forte — a tabela 5.1 sobre a faixa inteira, celula (d) do portao |
