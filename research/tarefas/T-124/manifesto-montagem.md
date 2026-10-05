---
id: montagem:T-124:reentrega-2026-10-05-agente-4
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-05
atualizado_em: 2026-10-05
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-124
papel: agente-cientifico
tarefa_sha256: 352db2ee865ed1122d4d85e44a0f0b9e3a964374b33d33d3450f814535341eb7
tarefa_contrato_sha256: 9c4b837da7afebf21a1c4b23e61aaec621c8d27a1e465affe89352308378b704
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-124 (remontagem para reentrega)

## Instrucoes

**Natureza desta volta: REENTREGA DE REDACAO MAIS DUAS TABELAS DERIVADAS, SEM EXPERIMENTO NOVO.**
Montagem (etapa 0 do papel `agente-cientifico`) por `agente-4` em 2026-10-05, depois do reescopo
do `diretor` (`agente-3`, evento `000013` de `T-124`). A primeira entrega (`RES-T-124` v1,
`agente-1`, 2026-09-07) foi bloqueada pelo parecer `RC-T-124` (`agente-2`, `bloqueante`, hoje
`resolvida` porque o bloqueio passou a carregar o achado em `OP-663`, e nao porque o achado caiu).
A v1 esta congelada neste bundle, intacta, em `bundle/arquivos/research/tarefas/T-124/outbox/`:
`resultado.md` (sha256 `15fb9a05...`), `tabelas/medicao.txt` (sha256 `0b6ddd6d...`),
`codigo/medir-p25.js` (sha256 `b646f2f1...`) e `codigo/pino-preregistro.js` (sha256 `2b4839c5...`).
O `objetivo`, o `criterio_de_morte` da `tarefa.md`, a estatistica primaria (`fneg2`), os quatro
conjuntos de seeds e a regra de leitura de Q1 **sao os mesmos** da v1 e estao fixados no
pre-registro (secao 1 de `RES-T-124` v1, regiao pinada por `sha256 a1f77524...`, LF). Esta volta
nao os muda.

### 1. CONTEXTO E ESCOPO

Use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao use rede. Se faltar
fonte, devolva com ponto-alvo (papel, secao 9): a falta e falha desta montagem.

**Nao rode o experimento de novo.** A medicao da v1 foi declarada sobrevivente por `RC-T-124`
(secao "O que nao caiu"). Toda tabela nova desta volta sai de numero **ja publicado** em arquivo
congelado neste bundle: `medicao.txt` de `T-124` v1 (secoes 4, 9, 11, 12, 12.1b) e `RES-T-169`
secoes 4 a 6. Se uma tabela pedida abaixo nao puder sair desses numeros, isso e achado, e vai
declarado com o que faltou — nao rode `medir-p25.js` para tapar o buraco.

### 2. EDICAO AUTORIZADA

Somente em `research/tarefas/T-124/outbox/` (a pasta irma do bundle, nao `bundle/outbox/`).

- **Obrigatoria:** `resultado.md` — reescrita **no lugar**. A v1 continua legivel na copia
  congelada; a reentrega cita o numero antigo ao lado do novo onde mudar.
- **Opcionais:** `codigo/*.js` (o programa que deriva as duas tabelas lendo os arquivos
  congelados por caminho em `bundle/arquivos/`), `tabelas/*.txt` (a saida bruta dele),
  `propostas.md` (acrescente **abaixo** das propostas da v1, que ja foram decididas — nao as
  apague nem as reescreva).
- **Intocaveis, e isso e o item R5:** `outbox/tabelas/medicao.txt` e `outbox/codigo/medir-p25.js`
  ficam byte a byte como estao (confira por `sha256` antes de entregar contra os valores acima).
  A **regiao de pre-registro** de `resultado.md` (do primeiro byte ate a linha inteira
  `<!-- FIM-PRE-REGISTRO -->`) nao se reescreve: `node outbox/codigo/pino-preregistro.js` tem de
  continuar devolvendo `a1f77524c9b13c60b87a8fd0f630a81eb4b92967ded168e3ce765991f4d8c4e5`. Se
  algum defeito estiver dentro dessa regiao, a correcao vai como **errata datada fora dela**
  (papel, secao 9.1).

### 3. O QUE A REENTREGA TEM DE FAZER — itens R1 a R7

Cada item manda **medir** a partir dos numeros congelados, e nao concordar com o numero do
parecer. Os numeros de `RC-T-124`, `OP-663` e `OP-672` sao conferencia externa: se o seu calculo
divergir deles, publique os dois e diga qual e o seu e por que.

**R1 — tabela do piso de deteccao de Q1, por curva.** Para as 22 curvas de `P25` (`m25` e `med25`
nos sete `W`, `fneg` nos sete `W`, `fneg2`), em **D1 e em D2 separadamente**, publique:

- os quatro passos `s_j = f(j) - f(j-1)`, `j = 1..4`, e a amplitude `max_k f - min_k f` sobre
  `k = 0..4`;
- **`piso_min`** — o menor `|s|` que precisa ser vencido para criar um **minimo** interior
  (`k` em `{1,2,3}`): numa curva crescente, os passos que **chegam** em `k` (`s_1, s_2, s_3`);
  numa decrescente, os que **saem** de `k` (`|s_2|, |s_3|, |s_4|`). Esta e a definicao de
  `OP-672` (*"menor passo que chega a uma posicao interior"*) estendida ao sentido da curva;
- **`piso_max`** — o analogo para criar um **maximo** interior (crescente: `s_2, s_3, s_4`;
  decrescente: `|s_1|, |s_2|, |s_3|`);
- o **passo minimo global** `min_j |s_j|`, que e o numero publicado como "passo minimo" em
  `medicao.txt` secao 12.1b da v1 — os tres numeros lado a lado, porque `OP-672` mede que eles
  diferem em `fneg2` e o conserto nao pode publicar um no lugar do outro;
- cada piso dividido pela amplitude da propria curva (em %) e dividido pelo `D` da curva
  publicado em `medicao.txt` secao 12 da v1.

Compare contra a **feature de `f19`**, definida aqui antes do calculo: profundidade
`P_f19 = min(f19(k*-1), f19(k*+1)) - f19(k*)` no `argmin` interior `k*` de cada conjunto, sobre a
amplitude `max - min` de `f19` naquele conjunto, com os valores de `f19` V0 da secao 4 de
`medicao.txt` v1 (D1, D2). Publique em D1 e em D2. A referencia que `OP-663` usa e a de D1
(`3,65 %`); se a sua conta der outro valor, publique o seu.

**Leitura pre-registrada de R1, e ela e o criterio de morte do achado 1 de `OP-663`:** o achado 1
**cai** se o `piso_min` da **primaria** (`fneg2`) em D1 ficar **abaixo** da fracao de `f19` em D1.
Publique tambem, como leitura de sensibilidade e sem que ela mude o veredito, (a) a mesma
comparacao em D2, (b) `min(piso_min, piso_max)` da primaria, (c) quantas das 22 curvas e quantas
das 8 informativas (`fneg` e `fneg2`, ver R7) tem piso abaixo da fracao de `f19`.

**R2 — tabela do `argmin` de `f19` por conjunto, sob a regra dos dois conjuntos.** Os cinco valores
de `f19` V0 em D1 e D2 (secao 4 de `medicao.txt` v1) e, **citando `RES-T-169`** secoes 4 e 5, em
I3 e I4. Para cada conjunto: `argmin`, se e interior, e `P_f19`. Aplique a `f19` **a mesma regra**
que a v1 aplicou as 22 curvas de `P25` (pre-registro, e `resultado.md` v1 secao 7): extremo interior
**somente se** cair no mesmo `k` interior em **D1 e D2**, que decidem; I3 e I4 informam e nao
entram na regra. **Leitura pre-registrada, criterio de morte do achado 2 de `OP-663`:** o achado 2
**cai** se D1 e D2 derem o **mesmo** `k` interior. `RC-T-169` (`maior`, **aberto**) contesta a
leitura do 2x2 de `RES-T-169`: cite-o e nao o resolva, nem o enfraqueca.

**R3 — reescrever as secoes 10 e 15.** A regra de atribuicao e literal do `objetivo`: e da serie se
o extremo aparecer em `P25`; e do `argmax` se aparecer **so** em `f19`. Ela tem **dois
antecedentes**, e R1 e R2 sao a medicao deles. Escreva a conclusao que **as duas tabelas**
sustentarem, por estas regras fixadas agora, antes de as tabelas existirem:

- se nenhum dos dois achados de `OP-663` cair, a atribuicao fica **INDECIDIDA** — e a saida que o
  pre-registro 1.5 da v1 preve para falta de resolucao, escrita com essas letras;
- se so um cair, a atribuicao continua **INDECIDIDA**, e a secao diz qual antecedente ficou
  estabelecido e qual nao;
- so se os dois caírem a regra do `objetivo` e aplicavel como escrita.

Tente refutar a sua propria leitura nos dois sentidos: procure, nos numeros congelados, o que
faria a ausencia em `P25` ser resultado (curva com piso abaixo da feature), e o que faria a
presenca em `f19` ser estabelecida. Registre a explicacao rival de `RC-T-124` (nenhum mergulho
estabelecido em lugar nenhum) e diga se os numeros a excluem.

**R4 — limitacao em amplitude na secao 13.** Hoje ela trata so de **largura** (escada de razao
raiz de 2). Acrescente o limite em **amplitude** que R1 mede, com o numero.

**R5 — a medicao fica intacta** (secao 2 acima). Secoes 1 a 9 e 11 da v1 so mudam onde uma frase
delas depender da atribuicao (por exemplo a frase de `resultado.md` v1 secao 7 sobre `f19` ter
`argmin` em `k = 3`); onde mudar, cite o antes e o depois.

**R6 — oportunidades.** A reentrega carrega o conserto de `OP-663` (aceita) com a definicao de
`OP-672` (recusada como item proprio, conteudo citado em `OP-663`). Declare isso na secao de
classificacao. Voce **nao** edita arquivo de oportunidade (esta fora da outbox): o encerramento de
`OP-663` e de quem concluir a reentrega pelo fluxo. `OP-658` (aceita): `tarefa.md` atribui a
`RES-T-117` secao 5 uma tabela por `W` **e por degrau** que ela nao tem; a tabela por degrau e a de
`MED-T-121` secao 7 (congelada aqui). Voce nao corrige `tarefa.md`; registre o ponteiro correto na
secao 16 de `resultado.md` e nao repita o ponteiro errado.

**R7 — achados 3 e 4 de `RC-T-124` (`maior` e `menor`), que vao no mesmo conserto.** (a) Separe o
placar de Q1 em *catorze curvas dominadas pela tendencia da maquinaria de quantil* (`m25`/`med25`,
secao 11.2 da v1; `RES-T-168` mede que a forma fechada generaliza as 25 grades de `T-114`, e
`RC-T-168` e `menor`, aberto) e *oito informativas* (`fneg` sete `W` mais `fneg2`). (b) Publique as
duas reguas do nulo N1 lado a lado (o `sd` do nulo e o erro-padrao da media de 20 realizacoes,
`sd/sqrt(20)`), com o sinal das cinco diferencas, e reescreva a frase *"dentro de um quarto do
proprio ruido"* de acordo com o que medir.

**Opcional, pre-registrado agora para nao virar escolha posterior:** Q1 sobre o **residuo**. Para
cada uma das 8 curvas informativas e para `f19`, em D1 e D2: ajuste afim por minimos quadrados de
`f` contra o indice `k = 0..4` (cinco pontos, pesos iguais), residuo `r(k) = f(k) - ajuste(k)`;
extremo interior do residuo somente se o mesmo tipo (min ou max) cair no mesmo `k` interior em D1
e D2; e publique `max_k |r_D1(k) - r_D2(k)|` ao lado. Se fizer, aplique **identicamente** a `f19` e
a `P25`; se nao fizer, diga que nao fez. Nao escolha outra forma de ajuste depois de ver o residuo.

### 4. GROUND TRUTH DO PROGRAMA DERIVADO (papel, secao 3)

O programa que gerar R1/R2 imprime **primeiro**, no proprio output, a conferencia de que os numeros
que ele leu sao os publicados: (a) os dez valores de `f19` D1/D2 da secao 4 de `medicao.txt` v1;
(b) a curva `fneg2` em D1 e D2 da secao 9; (c) `D` e `k_D` de `fneg2` da secao 12.1 (`0,0112`,
`k = 1`), recomputados das curvas lidas; (d) os quatro `argmin` de `f19` de `RES-T-169` secao 5
(`[3, 2, 2, 3]` em D1, D2, I3, I4), recomputados dos valores de `RES-T-169` secao 4. Divergencia
em qualquer um: nenhum numero do programa vale ate ser explicada. O programa tem `module.exports`
e roda com `require.main === module`.

O ancoramento confere **leitura** de numero publicado, nao a medicao — declare isso ao lado da
contagem de conferencias (papel, secao 3, `OP-447`).

### 5. CRITERIO DE MORTE

O `criterio_de_morte` da `tarefa.md` (Q2) foi avaliado na v1 (`D/P = 0,08`, nao disparou) e esta
volta **nao** o reavalia nem o muda. Os criterios operativos desta reentrega sao os dois de
`OP-663`, ja pre-registrados la e repetidos em R1 e R2. Nenhum deles e "concordar com o parecer":
cada um tem a saida em que o parecer cai.

### 6. PORTAO DE PRECEDENCIA (papel, secao 0.2)

Nao se aplica: esta tarefa nao afirma novidade, e a reentrega **retira** uma atribuicao em vez de
acrescentar afirmacao. Nenhuma busca de precedencia foi rodada nesta montagem e nenhuma afirmacao
de ausencia de precedente sai dela.

### 7. PROMOCAO E CLASSIFICACAO

**NAO promover claim.** Nenhuma entidade do REGISTRY e tocada. Rigor declarado da v1 (`R2`) nao
sobe. Estado de execucao na reentrega: o executor declara `passou | falhou | inconclusivo | erro`
para a **reentrega** e diz, separado, qual dos dois criterios de `OP-663` disparou. Nao escreva em
`fontes-legadas/`.

### 8. CLAIM TOKEN

O `--claim-token` vem na ordem do despertar ou em `pasta/lease/lease.md`, unica leitura autorizada
fora do bundle (operacional, nao cientifica).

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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | 31ed901cd96c32a21cb92f489dfd16d9630b558d8f106f21696f9458adeef876 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 10e3a28e0dbe2062632443d8c255f3f7f9e1240095b07f488b3f0276a6009dbb | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 7ec6767b47386bef7e17a34b58fce39b7b18407553b95c96edd8bf698f127b0d | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| RES-T-124-v1 | research/tarefas/T-124/outbox/resultado.md | 15fb9a05fb4a0ce4c267e24b8217471d285df3908732b786d7213129c3cc9cab | a PRIMEIRA ENTREGA, que esta reentrega conserta. Secao 1 e o pre-registro pinado (`a1f77524`, LF) e fixa a primaria, a regra de Q1 e o criterio 1.5 (INDECIDIDA); secoes 10 e 15 sao os alvos de RC-T-124; 7 e 13 tambem mudam. Congelada para citar o antes ao lado do depois | montando_contexto |
| MED-T-124-v1 | research/tarefas/T-124/outbox/tabelas/medicao.txt | 0b6ddd6dba8cf4e6dce6d4bab1b5f65cd12354d386ca86f15d6ea1339503949e | A UNICA ENTRADA NUMERICA DE R1 E DE D1/D2 EM R2. Secao 4 (f19 V0 em D1 e D2, ground truth nivel 3), 9 (as quatro estatisticas por degrau, W e conjunto), 11 (Q1), 12 e 12.1b (D, P e o passo minimo global). Fica intacta na outbox (R5) | montando_contexto |
| COD-T-124-v1 | research/tarefas/T-124/outbox/codigo/medir-p25.js | b646f2f14a5a80f5a4046e1f5a99107a0868cc341d37046aa209b0a8fe87f347 | o instrumento da v1, congelado para leitura e conferencia de sha256 (R5). NAO deve ser rodado nesta volta: a medicao sobrevive e nenhuma tabela nova exige experimento | montando_contexto |
| PINO-T-124-v1 | research/tarefas/T-124/outbox/codigo/pino-preregistro.js | 2b4839c54f48dd364deb087e0c9dc31c527515286fe4ac9679de7a06e03ceb6d | regenera o pino da regiao de pre-registro; a reentrega roda-o sobre a outbox e tem de obter `a1f77524...` (R5) | montando_contexto |
| RC-T-124 | research/revisoes/RC-T-124-o-piso-de-deteccao-de-q1-e-fixado-pela-tendencia-e-nao-pelo-.md | 8fe35545916fba1e1245e6fb8e153ccc00bb743c664b4deeac3743cdc748b0f2 | o parecer bloqueante (hoje `resolvida` por transporte a OP-663, nao por conserto). Achados 1 e 2 sao o conserto (R1-R3); 3 e 4 vao junto (R7); a explicacao rival entra em R3; a secao "O que nao caiu" e o que fica intacto (R5) |  |
| OP-663 | research/oportunidades/OP-663-res-t-124-sec-10-e-15-atribuem-o-mergulho-ao-argmax-sem-que-.md | 821e970ac40b03ed2d7d2f2143a48af39335223c25b18608a86452882f0d54c7 | aceita; carrega os dois criterios de morte que R1 e R2 avaliam, e a decisao de que o conserto e esta reentrega |  |
| OP-672 | research/oportunidades/OP-672-rc-t-124-e-op-663-dizem-menor-passo-e-res-t-124-sec-12-1b-pu.md | 294ff2b63c0aecc35a3c77af159c802c918af71ab15da8f4a9267ff8e8509bb0 | recusada como item proprio, conteudo citado em OP-663: a definicao "menor passo que chega a uma posicao interior" (0,0847) contra o passo minimo global (0,0540) em fneg2. R1 publica os dois |  |
| OP-658 | research/oportunidades/OP-658-tarefa-md-de-t-124-atribui-a-res-t-117-sec-5-uma-tabela-por-.md | 4b1540364d7d5e76822325fe0307c563f2038d2249aa616d4a436056e8f61862 | aceita: o ponteiro "RES-T-117 sec. 5" do campo Instrucoes de tarefa.md esta errado; a tabela por W e degrau e a de MED-T-121 sec. 7 (R6) |  |
| RES-T-169 | research/tarefas/T-169/outbox/resultado.md | 9f1c55d41d120531a3c123c8bd73190b10fc345a4a3a17331f1a8044ce5c24f4 | f19 em D1, D2, I3, I4 (secao 4) e argmin por conjunto (secao 5): a fonte de I3 e I4 em R2. Tarefa `falhou` por criterio de morte, por isso origem_estado=falhou (OP-832) | falhou |
| COD-T-169 | research/tarefas/T-169/outbox/codigo/medir-f19-quatro-conjuntos.js | 56fb65e9fac6ac0f151f47adacfa5468865512521bf65550d3d9a76f481e3de2 | o programa de RES-T-169, congelado para leitura de proveniencia dos valores de I3/I4. Nao rodar: carrega o instrumento de T-124 por caminho dinamico. origem_estado=falhou (OP-832) | falhou |
| RC-T-169 | research/revisoes/RC-T-169-o-criterio-de-morte-disparou-e-a-medicao-reproduz-mas-a-leit.md | 2d15f7377a943c7261664f167e60606c163e48a5e7f57b5b37baeaf22f3fdca1 | parecer `maior` ABERTO contra RES-T-169: contesta a leitura do 2x2 e o recuo para "mais seeds por conjunto". R2 o cita e nao o resolve |  |
| RES-T-168 | research/tarefas/T-168/outbox/resultado.md | d06448a02b228d3e547ed410e68414f363001fbec4d03870964bfec4ed5285bc | concluida: a forma fechada de m25 (sec. 11.2 da v1) generaliza as 25 grades de T-114. Sustenta a separacao "catorze por maquinaria, oito informativas" de R7(a) |  |
| RC-T-168 | research/revisoes/RC-T-168-as-25-grades-de-t-114-reproduzem-a-separacao-m4-m5-e-o-desvi.md | f76cba240c95ff84b32a2d9331af1bb79f2a6a3fb6fb6253f80f7b3729ac76df | parecer `menor` aberto, sem defeito encontrado, contra RES-T-168. Entra junto com o alvo |  |
| RES-T-121 | research/tarefas/T-121/outbox/resultado.md | 6723f9e94cd31d4f31c7fabfebc2bcdbb7aa83f4ad3c40ae5fe9dcb650d5a38e | a entrega-mae: sec. 3.1 o mergulho em k=3, sec. 7.1 a anomalia (0,0230 contra 0,0075) que criou T-124. `falhou`, origem_estado=falhou (OP-832) | falhou |
| MED-T-121 | research/tarefas/T-121/outbox/tabelas/medicao.txt | 43bcb85f006cf12dada48e27124fa61181ca39711fcc301cbc42045deb56cf2c | sec. 7: a tabela dos quatro regimes por W e por degrau (o ponteiro correto de OP-658); sec. 9: o argmin k=2 no conjunto disjunto. `falhou`, origem_estado=falhou (OP-832) | falhou |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-124/bundle/ (bundle v1, 45 arquivos, 1.353.197 B) | movido para o scratchpad do montador (`agente-4-T-124/bundle-v1/`) para que o build publique o bundle novo; continua recuperavel por git. Seus `instrucoes.md` (sha256 `d47cb013...`) e `prova-contexto.md` (`60397b1e...`) sao a montagem da v1: as regras que vinculam esta volta (primaria, conjuntos D1/D2/I3/I4, regra de Q1, criterio 1.5) estao reproduzidas no pre-registro pinado de RES-T-124 v1, que entra congelado, e repetidas nestas Instrucoes. As fontes da v1 que nao entram de novo (cadeia de T-114, codigos e medicoes de T-114/T-115/T-117, RES-T-117, RC-T-114/115/117/121, PROP-T-121) so seriam necessarias para RODAR o instrumento, e esta volta nao roda experimento. Custo declarado: o executor nao pode reconferir a medicao da v1 contra a cadeia; se o revisor-critico julgar que precisava, a economia foi no lugar errado |
| research/tarefas/T-124/outbox/propostas.md | as seis propostas da v1 ja foram decididas (T-168, T-169, OP-658 a OP-661, RC-T-124 secao Oportunidades). Continua no disco; a reentrega acrescenta abaixo |
| research/tarefas/T-124/eventos/ e research/tarefas/T-124/lease/ | historico operacional da propria tarefa, nao insumo cientifico. O motivo do reescopo (evento 000013) esta transcrito nas Instrucoes R1-R6; o claim token e a unica leitura autorizada (Instrucoes secao 8) |
| research/tarefas/T-168/outbox/codigo/, T-168/outbox/tabelas/, T-168/outbox/propostas.md | o resultado de T-168 entra pelo resultado.md e pelo parecer; a reentrega so cita a conclusao dele (R7a) e nao reproduz nenhum numero das 25 grades |
| research/oportunidades/OP-659, OP-660, OP-661, OP-673 (e todos os OP-*.log.md) | OP-659 (recusada, controle sd===0), OP-660 (recusada, independencia W=7 x W=10), OP-661 (sem_desfecho, preflight por C-020) e OP-673 (recusada, portas do revisor-critico) tem origem T-124 mas nao tocam a atribuicao nem o piso de Q1. Os historicos .log.md registram evolucao editorial, nao medicao |
| research/revisoes/RC-T-124*.log.md, RC-T-168*.log.md, RC-T-169*.log.md | historicos de arquivo dos tres pareceres incorporados; o que vincula e o texto vigente de cada RC-*, congelado integral |
| research/tarefas/T-114/, T-115/, T-117/, T-121/bundle/, T-121/outbox/codigo/, T-121/outbox/propostas.md | fontes de RODAR o instrumento (ver a primeira linha). RES-T-121 e MED-T-121 entram porque a reentrega cita secoes deles |
| research/tarefas/T-125/ a T-218/ exceto T-168 e T-169 (a serie inteira) | regra de serie (OP-367): nenhuma e ancestral desta linhagem (T-106 a T-121, T-124) nem filha alem de T-168/T-169, e nenhuma mede f19 ou P25 nesta escada. Nao muda nenhuma conclusao desta reentrega |
| research/tarefas/*/eventos/ (cadeia viva) | a reentrega nao mede a cadeia; a entrada da v1 foi a cadeia congelada de T-114 |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
