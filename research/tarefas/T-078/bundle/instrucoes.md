---
id: bundle:98424fa3-3f61-4c59-a383-e8bc124e4825:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:98424fa3-3f61-4c59-a383-e8bc124e4825
---

# Instrucoes

Proposta pelo executor de T-077, confirmada por agente-3. Motivo declarado: T-077 mediu que `|Stab|` NAO separa e que o multiconjunto das ordens dos elementos de Stab separa, com taxa exata 13/118755; a diferenca entre os dois mora exatamente na lacuna (b) que T-077 declarou fora de L (invariantes do estabilizador como grupo abstrato alem de ordem e ordens de elemento), e e a unica direcao estrutural que a varredura deixou aberta; as 7 orbitas de comparacao das 36 (102, 103, 224, 479, 491, 517, 547) sao computaveis no mesmo eixo e entram como controle 5-contra-31 CRITERIO DE MORTE: falha se, computadas a classe de conjugacao de Stab_G em G, o tipo de isomorfismo de Stab_G, a imagem de Stab_G em S4 e a imagem em C2 para as 29, nenhum desses quatro rotulos separar exatamente {28,221,226,550,563} contra as outras 24 com taxa exata de censo abaixo de 1e-3 sobre os 118755 alvos de tamanho 5 — e o censo e obrigatorio porque um rotulo fino o bastante separa qualquer coisa NAO promover claim e nao escrever em obsidian/.

ESCOPO E PERMISSOES.

0. O SEU PAPEL. **Retificado nesta remontagem de 2026-09-08:** `OP-143` esta ENCERRADA e a ferramenta mudou — `bundle/papel.md` NAO e mais um ponteiro de 312 B. Ele carrega hoje o papel `agente-cientifico` INTEGRAL, congelado da fonte viva no instante desta montagem, com `fonte_papel` e `fonte_papel_sha256` no proprio front matter. Leia `bundle/papel.md`; a copia em `arquivos/research/governanca/papeis/agente-cientifico.md` e a mesma fonte pelo caminho de origem e serve de conferencia. Ele e a sua unica norma: nao procure norma fora do bundle.
1. CONTEXTO: use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao use rede. Se faltar fonte, devolva com ponto-alvo — a falta e falha desta montagem, nao sua.
2. EDICAO AUTORIZADA: nenhuma. Esta tarefa nao altera arquivo nenhum do repositorio. Toda saida vai para `outbox/`.
3. SAIDA: `outbox/resultado.md` (obrigatoria) e `outbox/propostas.md` (opcional). Se voce escrever codigo de apoio, a allowlist desta outbox aceita DOIS caminhos alem dos dois anteriores, e voce tem de usar exatamente estes nomes: `codigo/analise.js` e `tabelas/saida_analise.txt`. Isto e o mesmo conserto local de `OP-249` — hoje `encerrada` (2026-08-26): o conserto virou codigo, `validateOutboxWrite` aceita os padroes tipados declarados pelo papel, e a montagem de T-077 ja o aplicara com sucesso: a ampliacao vem do front matter deste manifesto (`outbox_opcional`), lido por `parseAssemblyManifest`, e NAO exige mudanca de ferramenta. Se ainda assim `validate-outbox` recusar um dos dois, embuta a saida integral no `resultado.md` em bloco literal e registre o defeito.
4. NUNCA: escrever em `fontes-legadas/` — a raiz legada de hoje e a unica que existe no disco, porque `legacy/` e `obsidian/` foram removidos e sobrevivem apenas como string em bundle congelado e registro datado; promover claim (a barra e a secao 2.5 do AGENTS.md e quem a atravessa e o `revisor-integrador`); alterar `research/governanca/`; integrar a propria entrega; reclassificar `C-074`; reescrever ou reexecutar a enumeracao de T-053.

O QUE ESTA TAREFA MEDE, E O QUE ELA NAO MEDE.

O objeto e o ESTABILIZADOR `Stab_G(O)` como SUBGRUPO de `G = S4 x C2`, e nao como numero. T-077 varreu 104 rotulos e o unico estrutural sobrevivente foi `E-ordensStab` — o multiconjunto das ordens dos elementos do estabilizador. A propria T-077 declarou fora de `L` a lacuna (b): invariantes do estabilizador como GRUPO ABSTRATO alem da ordem e do multiconjunto de ordens. Esta tarefa mede exatamente essa lacuna, com os quatro rotulos que o criterio de morte nomeia:

- `K1` = classe de conjugacao de `Stab_G(O)` em `G` (dois estabilizadores sao o mesmo rotulo se existe `g` em `G` com `g Stab g^-1 = Stab'`);
- `K2` = tipo de isomorfismo de `Stab_G(O)` como grupo abstrato;
- `K3` = imagem de `Stab_G(O)` sob a projecao `G -> S4` (a parte `perm`), como subgrupo de `S4` a menos de conjugacao em `S4`;
- `K4` = imagem de `Stab_G(O)` sob a projecao `G -> C2` (a parte `swap`): o subgrupo trivial ou o `C2` inteiro.

Esta tarefa NAO reenumera orbita, NAO recalcula `T_O`, NAO decide se as formas fechadas de T-075 estao certas e NAO refaz a varredura de 104 rotulos de T-077. Ela toma tudo isso como dado congelado.

CONFLITOS QUE ESTA MONTAGEM REGISTRA E NAO RESOLVE.

CONFLITO 1 — a premissa desta tarefa segue de pe, mas o ESTADO dos pareceres que a cercam mudou entre o plano de 2026-08-25 e esta remontagem de 2026-09-08, e voce le a versao de hoje. **O que NAO mudou:** o achado 1 de `RC-T-077` continua sendo o que TORNA esta tarefa necessaria — pelo teorema orbita-estabilizador `|Stab| = |G|/|O| = 48/|O|` para todo membro de toda orbita, logo `|Stab|` e funcao bijetiva de `|O|` e os dois rotulos induzem a MESMA particao das 29. O parecer mediu isso por script proprio: `|Stab| == 48/|O| em todas: true`, `particao(|O|) === particao(|Stab|): true`, `E-tamanho censo=9`, `E-stabOrdem censo=9`. Consequencia direta para voce, inalterada: a ORDEM do estabilizador ja esta gasta, e nao ha nada a extrair dela; o que esta tarefa pergunta e se o SUBGRUPO carrega o que o numero nao carrega. Declare essa dependencia no resultado. **O que mudou, medido por mim nos arquivos vivos nesta montagem:** (i) `RC-T-053` (maior) passou de `aberta` a `resolvida`, e `RC-T-077` (maior) passou de `aberta` a `resolvida` — os dois pareceres que o plano original citava como abertos estao fechados; (ii) no lugar deles ha TRES pareceres abertos que o plano de 25/ago nao podia conhecer: `RC-T-053-r2` (severidade `menor`, aberta) contra a enumeracao-mae, e `RC-T-077-r2` e `RC-T-077-r3` (ambos severidade `maior`, abertos) contra a tarefa que originou esta; (iii) `T-053` fechou como `concluida` e o veredito de execucao do `resultado.md` dela mudou de `inconclusivo` para `passou`, com a secao 7.2 reescrita — a celula `FALHA & divisivel` passou a ser declarada consequencia algebrica e nao medicao. A dependencia que voce declara no resultado e sobre ESTA lista, e nao sobre a de 25/ago: se a enumeracao-mae cair, a particao 24/5 cai junto e esta tarefa vai junto. Os tres pareceres abertos nao bloqueiam esta tarefa e nao sao seus para julgar — sao limitacao a declarar.

CONFLITO 2 — colisao de numeral entre dois universos de orbita do MESMO lab. O universo de T-053 tem 14 fatores (`NMASK = 2^14 = 16384`), 572 orbitas sob `G = S4 x C2` de ordem 48, e rotula `orbita_N` com `N` de 0 a 571. O lab legado tem TAMBEM um universo de 512 mascaras sobre 9 fatores em tres variaveis `x, y, z`, com orbitas rotuladas `O03`, `O04`, `rep 219`, `rep 221`, `rep 238`, `rep 252`. As duas provas desse segundo universo estao congeladas (`STV-PROVA-ORBITAS-4-2-POLINOMIAIS`, `STV-PROVA-ORBITAS-4-2-U`) porque classificam orbitas pelo eixo vizinho ao seu — forma fechada POLINOMIAL em `p` contra forma fechada COM TERMO `u` — e porque `rep 221` la e objeto DIFERENTE de `orbita 221` aqui. Nao cruze os dois numerais.

CONFLITO 3 — `T_O = |O| * W(p)` por construcao (`OP-250`, hoje `aceita` — o achado nao caiu; a decisao de 2026-08-31 registrou bloqueio de merito e de governanca, nao refutacao): `T_O` E a soma sobre os membros da orbita, e T-053 mediu `W` constante na orbita com zero violacoes em 114.688 pares. O objeto por orbita e `W(p)` e nao `T_O`. Importa aqui porque `T_O` carrega `|O|` como fator, e `|O|` determina `|Stab|` — entao qualquer rotulo derivado de `T_O` ja esta contaminado pela ordem do estabilizador, que e o eixo gasto do CONFLITO 1.

CONFLITO 4 — o portao de precedencia deste projeto mede SIMBOLO e nao FORMA (`OP-247`, hoje `encerrada` — a ressalva foi registrada no lab em 2026-08-31 e continua valendo; o portao por FORMA nunca foi implementado), e esta montagem MEDIU um caso disso na montagem anterior. A montagem de T-077 declarou "ZERO arquivos com qualquer hit" sobre os 243 arquivos que `legacy/labs/sato_tate_vertical_cliques/teorias/` tinha em agosto (a populacao de entao; a raiz legada de hoje e `fontes-legadas/` e tem 148 arquivos ali — ver PORTAO DE PRECEDENCIA), mas a lista de termos dela era de CONSTANTES (`16128`, `16213`, `2879`, `2837`, `271`, `rep0x`, `orbita_28`...) e nao incluia o termo do unico rotulo que sobreviveu a propria varredura dela. Rodei a lista com `estabilizador` e `S4 x C2` dentro: `estabilizador` aparece em 4 dos 243 e `S4 x C2` em 3 dos 243. O que isso significa esta na secao PORTAO DE PRECEDENCIA abaixo. Ausencia de precedente nao prova originalidade, e ausencia declarada a partir de lista incompleta nao prova nem ausencia.

CONFLITO 5 — REFINAMENTO, e este e o conflito que decide como voce le o censo. Os quatro rotulos do criterio de morte NAO sao independentes: eles se ordenam por finura. `K1` (classe de conjugacao em `G`) refina `K2` (tipo de isomorfismo), porque subgrupos conjugados sao isomorfos e a reciproca e falsa. `K2` refina o multiconjunto de ordens de elemento, que e `E-ordensStab`, ja medido por T-077 com taxa exata `1,095e-4`. `K3` e `K4` sao projecoes, logo mais GROSSEIROS que `K1`. Rotulo mais fino separa MAIS subconjuntos, e no limite injetivo separa todos: T-077 mediu `E-rep` (injetivo nas 29) com censo `118755` de `118755`, taxa `1,000`. E por isso que o criterio de morte desta tarefa exige o censo, e com essas palavras: "um rotulo fino o bastante separa qualquer coisa". Confira a cadeia de refinamento nos SEUS dados antes de ler qualquer taxa — ela e propriedade de definicao, nao medicao, mas o quanto cada degrau colapsa nas 29 e medicao e voce tem de reporta-la.

CONFLITO 6 — NOVO NESTA REMONTAGEM, e nao existia no plano de 25/ago: a sua fonte de origem esta VIVA e mudou hoje. `T-077` nao esta terminal: o `estado_operacional` dela e `resultado_entregue`, e o `outbox/resultado.md` que este bundle congela foi REESCRITO em 2026-09-08T12:44Z, na 4a passagem, poucas horas antes desta montagem — a reentrega retirou de cinco lugares a afirmacao de que a condicao 2 do modelo nulo barra `E-ordensStab` e reapoiou o veredito `inconclusivo` em outras tres pernas.

O que a reentrega declara nao ter mudado, e que voce pode conferir dentro do bundle: nenhum numero, nenhum artefato pinado (`analise.js` e `saida_analise.txt` com os mesmos `sha256`), nenhum parecer reclassificado, e o veredito `inconclusivo` de T-077 continua `inconclusivo`.

Por isso as tres linhas de `T-077/outbox/` na tabela de Arquivos declaram `origem_estado: resultado_entregue`: esta montagem congela CONSCIENTEMENTE uma fotografia mutavel, e o `sha256` de cada uma delas e o pino da fotografia de hoje. Se o `resultado.md` de T-077 mudar de novo, o seu bundle NAO muda — e isso e a intencao, nao um descuido. Os blocos (P) e (Q), que sao o que esta tarefa de fato consome, vem de `saida_analise.txt`, cujo `sha256` a propria reentrega de hoje declara inalterado.

Declare esta dependencia entre as limitacoes do seu resultado.



UMA LACUNA DE FERRAMENTA QUE ESTA MONTAGEM MEDIU E QUE VOCE VAI ENCONTRAR.

O bloco (I) constroi `G` assim: `for (const perm of permutacoes([0,1,2,3])) for (const swap of [false, true]) { ...; G.push(img); }`. O que entra em `G` e SO a imagem — a permutacao induzida dos 14 indices de fator. O par `(perm, swap)` que a produziu e DESCARTADO. Sem ele voce nao consegue calcular `K3` nem `K4`, que sao definidos pelas duas projecoes. O conserto e local e voce deve faze-lo: guarde `{ img, perm, swap }` em vez de `img` puro, mantendo a ORDEM de geracao intacta (24 permutacoes x 2 swaps = 48, nesta ordem exata), e confira que os 48 `img` continuam identicos aos que o bloco (I) produz. Registre no resultado que fez isso e que conferiu. Isto NAO e reescrever a enumeracao de T-053: a orbita e a particao continuam sendo as congeladas, e voce deve verificar isso contra a tabela (A) antes de qualquer outra coisa.

GROUND TRUTH ANTES DE QUALQUER RESULTADO.

Reconstrua as 572 orbitas a partir do bloco (I) e confira, ANTES de medir rotulo nenhum:

1. ordem de `G` = 48; numero de fatores = 14; orbitas totais = 572; orbitas de grau 1 a 14 = 571; soma dos tamanhos = 16384 (bloco M);
2. `(grau, tamanho_orbita, representante)` das 29 identicos a tabela (A), zero divergencias;
3. `(grau, tam)` das 36 identicos a tabela (C), zero divergencias;
4. `|Stab_G(m)| == 48/|O|` para todo `m`, o que reproduz o achado 1 de `RC-T-077` de forma independente;
5. `Stab_G(m)` e o MESMO subgrupo A MENOS DE CONJUGACAO para todo `m` dentro da mesma orbita — e nao o mesmo subgrupo literal. Estabilizadores de pontos da mesma orbita sao conjugados, nao iguais. `K1` esta bem definido por orbita; `K2`, `K3` e `K4` tambem, porque sao invariantes de conjugacao. Um "subgrupo literal por orbita" NAO esta bem definido e usa-lo seria escolher representante escondido. Confira essa constancia explicitamente, em TODOS os membros de cada uma das 29, como T-077 fez com os 31 rotulos do estrato 2 (zero variacoes);
6. os valores de `E-ordensStab` das 29 identicos a coluna `ordensStab` da tabela (P), zero divergencias.

Falhou qualquer uma, aborte e nao reporte resultado nenhum.

MODELO NULO — OBRIGATORIO, PRE-REGISTRADO, E A PARTE MAIS IMPORTANTE DESTAS INSTRUCOES.

Esta tarefa testa POUCOS rotulos contra UM alvo fixo, e o risco aqui nao e multiplicidade: e finura. O controle correto e o CENSO EXATO POR ROTULO, e nao a agregacao sobre o conjunto de rotulos.

1. Fixe `K = {K1, K2, K3, K4}` ANTES de olhar qual deles separa. Se a rodada 2 acrescentar rotulo, declare-o antes de medi-lo, na mesma secao.
2. Para CADA rotulo de `K`, separadamente: conte quantos dos `C(29,5) = 118.755` subconjuntos de tamanho 5 aquele rotulo sozinho separa exatamente (isto e, quantos sao uniao exata de fibras dele). Reporte `censo` e `taxa = censo/118755`. O calculo e exato e barato: as fibras do rotulo particionam as 29, e o numero de subconjuntos de tamanho 5 que sao uniao de fibras e o numero de subconjuntos das fibras cujos tamanhos somam 5.
3. NAO agregue sobre `K`. `OP-259` (hoje `aceita`, bloqueada por imutabilidade do bundle de T-077; a medicao nao caiu) mediu em T-077 que basta UM rotulo injetivo dentro do conjunto para cravar a contagem de todo alvo e deslocar a distribuicao inteira, sem que nenhum rotulo informativo participe: com `E-rep` e `E-perfilLocalCanon` dentro de `L`, a media nula subiu a `2,040` e a fracao com contagem `>= n_real` foi a `3,867e-2`. O executor de T-077 contornou removendo os injetivos DEPOIS de medi-los, decisao pos-registro que o parecer registrou. Esta montagem pre-registra a medida certa: taxa exata por rotulo. E a mesma medida que o criterio de morte desta tarefa nomeia.
4. A barra e `taxa < 1e-3`, verbatim do criterio de morte. `1e-3` sobre 118.755 sao 118 subconjuntos: um rotulo que separa mais de 118 dos 118.755 nao passa, mesmo que separe o alvo verdadeiro.
5. BASELINE QUE VOCE TEM DE BATER, ja medido e congelado no bloco (Q): `E-ordensStab` separa o alvo com censo `13` e taxa `1,095e-4`. Um rotulo de `K` que separe o alvo com taxa abaixo de `1e-3` mas que induza a MESMA particao das 29 que `E-ordensStab` nao acrescentou conhecimento — e o mesmo eixo reescrito, que e exatamente o erro que `RC-T-077` achado 1 mediu em T-077 com `|O|` e `|Stab|`. Para cada rotulo de `K` que passe a barra, compare a particao induzida das 29 com a de `E-ordensStab` e diga se sao iguais, se refina, se e refinada, ou se sao incomparaveis. Sem essa comparacao a entrega esta incompleta mesmo que a taxa passe.
6. CONTROLE 5-CONTRA-31: repita os passos 2 e 5 sobre as 36 da tabela (C) — as 29 mais as 7 de comparacao (`102, 103, 224, 479, 491, 517, 547`) —, alvo `{28,221,226,550,563}` contra as outras 31, censo sobre `C(36,5) = 376.992`. Um rotulo que separa 5 de 24 e nao separa 5 de 31 esta usando a fronteira das 29, nao a familia.

TENTATIVAS ANTES DE PIVOTAR — pre-registrado: DUAS rodadas. Rodada 1 e `K = {K1, K2, K3, K4}`, os quatro do criterio de morte. Rodada 2, so se a rodada 1 nao decidir, sao outros invariantes de `Stab_G(O)` como grupo abstrato ou como subgrupo: subgrupo derivado, centro, abelianizacao, expoente, reticulado de subgrupos, e o carater de permutacao de `Stab` nos 14 fatores (perfil das orbitas de `Stab` sobre os 14 indices). Esgotadas as duas, pare e aplique o criterio de morte. Nao invente rodada 3.

CRITERIO DE MORTE, verbatim da `tarefa.md`, nao reescrito: "falha se, computadas a classe de conjugacao de Stab_G em G, o tipo de isomorfismo de Stab_G, a imagem de Stab_G em S4 e a imagem em C2 para as 29, nenhum desses quatro rotulos separar exatamente {28,221,226,550,563} contra as outras 24 com taxa exata de censo abaixo de 1e-3 sobre os 118755 alvos de tamanho 5 — e o censo e obrigatorio porque um rotulo fino o bastante separa qualquer coisa".

Leitura que a montagem registra, e que existe por causa de `OP-235` e `OP-250` (a classe "ramo de criterio de morte insatisfazivel"): este criterio e satisfazivel nos DOIS ramos, e a montagem conferiu isso antes de escrever. Ramo `falhou`: alcancavel, porque nenhum dos quatro rotulos precisa separar o alvo. Ramo `nao-falhou`: alcancavel, porque `E-ordensStab` — que `K2` refina — ja separa o alvo com taxa `1,095e-4`, abaixo de `1e-3`, logo existe pelo menos uma particao das 29 com as duas propriedades ao mesmo tempo. O que NAO esta garantido, e por isso a tarefa e pergunta e nao teatro, e que algum dos quatro rotulos especificos caia desse lado: `K1` e mais fino e pode estourar a barra, `K3` e `K4` sao mais grosseiros e podem nem separar. `falhou` por criterio de morte e RESULTADO, nao fracasso, e o resultado tem de dizer QUAL dos quatro falhou por qual das duas razoes (nao separa / separa mas taxa alta).

O QUE O RESULTADO TEM DE CONTER, no minimo.

- a conferencia de ground truth dos 6 itens, com os numeros;
- a tabela das 29 com `K1`, `K2`, `K3`, `K4` por orbita, mais as 7 de comparacao;
- para cada rotulo de `K`: separa o alvo? censo? taxa? particao comparada com a de `E-ordensStab`?
- o controle 5-contra-31;
- a cadeia de refinamento conferida nos dados;
- veredito de execucao (`passou` / `falhou` / `inconclusivo`) e a razao, sem promover claim;
- as limitacoes, incluindo a dependencia dos dois pareceres abertos do CONFLITO 1;
- A PERGUNTA DE TRANSFERENCIA ENTRE FRENTES, e ela e nova neste bundle. `research/governanca/papeis/revisor-integrador.md` secao 10 exige que toda entrega integrada com resultado responda por escrito "a estrutura abstrata disto se aplica a outra frente?", e se sim registre estrutura abstrata, frentes candidatas, custo real e RISCO DE FALSA ANALOGIA — porque analogia nao e prova e transferencia gera hipotese nova, nao claim novo. `OP-370` (hoje `encerrada`) mediu que essa pergunta nao aparecia em bundle nenhum nem em `agente-cientifico.md`; o papel congelado neste bundle ja traz a exigencia na secao 8, e esta secao do briefing continua obrigatoria, e que por isso entregas chegam a `em_conformidade` com zero ocorrencia de "estrutura abstrata", "frentes candidatas" ou "risco de falsa analogia". Esta montagem fecha a lacuna pedindo a secao aqui: escreva-a com esse titulo. Se a resposta for "nao se aplica", escreva isso e por que — resposta negativa declarada tambem satisfaz a exigencia; ausencia de secao nao.

PORTAO DE PRECEDENCIA — o que a montagem olhou, com o comando.

Rodado por termo e constante exatos, nao por tema, com `node -e` lendo os tres registros congelados (`fontes-legadas/brain/REGISTRY.md`, `fontes-legadas/brain/.research/STATE.md`, `fontes-legadas/brain/.research/RETRACTIONS.md`). Termos buscados: `Stab`, `stab`, `estabilizador`, `estabilizadores`, `subgrupo`, `subgroup`, `classe de conjugacao`, `classe de conjugação`, `conjuga`, `conjugacy`, `tipo de isomorfismo`, `isomorfismo`, `isomorphism`, `S4 x C2`, `S_4`, `S4`, `C2`, `C_2`, `orbita-estabilizador`, `orbit-stabilizer`, `118755`, `118.755`, `24/5`, `1,095e-4`, `1.095e-4`, `ordensStab`, `multiconjunto`, `Klein`, `diedral`, `dihedral`, `Z/2`, `V4`, `grupo abstrato`. **Reconferido em 2026-09-08 nesta remontagem:** os tres registros vivos tem `sha256` IDENTICO ao que este manifesto pina (`c11f467a...`, `1abcb23d...`, `662e222b...`), medido por mim antes de reescrever esta secao; bytes identicos devolvem a mesma busca, entao a medicao de 25/ago abaixo continua valendo sem nova varredura.

Resultado: DOIS termos com hit, ambos no `REGISTRY.md` e nenhum nos outros dois. `stab` casa como SUBSTRING nas linhas 110 e 142 (`C-108`, o muro R-09 sobre o estimador de Mertens, e `C-089`, Weisfeiler-Lehman fractal) — nenhuma das duas fala de estabilizador de acao de grupo, e sao falsos positivos de substring. `isomorfismo` casa nas linhas 27, 38, 138 e 244, e as quatro sao isomorfismo crivo-clique ou isomorfismo de grafos (`C-089`, `C-112`, a fronteira `F-09`), objeto diferente de tipo de isomorfismo de subgrupo. NENHUM claim CONFIRMADO do REGISTRY toca o estabilizador das orbitas deste universo, nem a particao 24/5. Ausencia registrada, nao interpretada como originalidade.

Busca sobre `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/`, com a lista de termos DESTA tarefa e nao a de T-077 (ver CONFLITO 4). Termos: `Stab`, `estabilizador`, `classe de conjuga`, `conjugac`, `tipo de isomorfismo`, `S4 x C2`, `118755`, `orbita_28`, `orbita_221`, `orbita_226`, `orbita_550`, `orbita_563`, `16384`, `572 orbitas`. **O DENOMINADOR MUDOU, e esta e a correcao mais importante desta secao.** O plano de 25/ago varreu **243** arquivos, quando a raiz legada ainda era uma copia do acervo. Hoje a raiz legada contem apenas as origens declaradas, e o diretorio tem **148** arquivos — refiz a varredura em 2026-09-08 com a ferramenta canonica `node research/ferramentas/portao-precedencia.js buscar` (14 termos, `--em fontes-legadas/labs/sato_tate_vertical_cliques/teorias`, controle positivo `S4 x C2::classificacao_cubica_c4_gamma_v1.md`, que PASSOU), e ela reporta `arquivos_varridos: 148` e `total_hits: 7`. Nenhum arquivo foi recusado por codificacao. **Ausencia em `fontes-legadas/` significa fonte nao declarada, e NUNCA prova que o documento historico nao existiu** — tres dos quatro arquivos que o plano de 25/ago citou por `estabilizador` nao estao no disco hoje, e o negativo desta varredura vale sobre os 148 presentes, nao sobre os 243 de agosto. Resultado da varredura de hoje:

- `S4 x C2` -> 3 arquivos: `classificacao_cubica_c4_gamma_v1.md`, `classificacao_quartica_c4_gamma_v1.md`, `classificacao_quintica_c4_gamma_v1.md`. Os tres CONGELADOS neste bundle. E o MESMO grupo agindo sobre o MESMO conjunto de fatores — precedente de OBJETO, e voce tem de saber que o universo nao nasceu com T-053. O que os tres fazem com ele e classificar VALORES por orbita, nao classificar ORBITA por estabilizador;
- `estabilizador` -> **1 arquivo presente hoje**: `diagnostico_sexticas_pequenas_c4_gamma_v1.md` (linha 52, `estabilizadores grandes.`), que e a ORDEM do estabilizador e cai no eixo ja gasto pelo CONFLITO 1. O plano de 25/ago citava mais tres — `orbitas_finais_e_bloco_cubico_total_c4_gamma_v1.md` (linha 79), `prova_orbitas_30_pequenas_v1.md` (linha 134) e `prova_orbitas_32_pequenas_v1.md` (linha 103) — e conferi um a um que os TRES estao AUSENTES da raiz legada hoje; a leitura de 25/ago, preservada, era que as duas ultimas usavam a palavra como cabecalho de auditoria (`Risco de estabilizador:`), metodo de conferencia e nao rotulo classificador. Nenhum dos quatro classifica orbita pelo SUBGRUPO. Precedente de METODO para a checagem de constancia do item 5 do ground truth, e nao precedente de resultado. O unico presente esta na tabela de Exclusoes com esta medicao;
- `Stab` -> 3 arquivos por SUBSTRING, e os tres sao falso positivo que a varredura de hoje expos e a de 25/ago nao reportava: `diagnostico_sexticas_pequenas_c4_gamma_v1.md` linha 52 (`estabilizadores`), `defeito_r5_r4_razao_cruzada_v1_beta.md` linha 109 (`estabelece`) e `preparacao_c6_w3_bloqueada.md` linha 51 (`Formula estabilizada de K_5`). Nenhum e estabilizador de acao de grupo. Registro os tres porque `Stab` como termo de busca casa dentro de `estabelece`/`estabilizada`, e omitir isso deixaria o leitor achar que o termo nao aparece;
- `118755`, `16384`, `572 orbitas`, `orbita_28`, `orbita_221`, `orbita_226`, `orbita_550`, `orbita_563`, `classe de conjuga`, `conjugac`, `tipo de isomorfismo` -> ZERO arquivos entre os 148.

Nada disso e claim retratado nem claim confirmado: o arquivo com `estabilizador` e os tres com `S4 x C2` nao estao no `REGISTRY.md` nem em `RETRACTIONS.md`. Pela regra de leitura conservadora do papel, a montagem registra o que olhou e nao promove nada. **O denominador correto do negativo e "zero hits para estas 14 consultas sobre os 148 arquivos presentes em `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/` em 2026-09-08, com controle positivo que reapareceu"** — e nao "o tema nao aparece" nem "nao ha precedente". Ausencia de precedente nao foi estabelecida e nao prova originalidade.

R-13 — POR QUE ELE ESTA NO BUNDLE. `fontes-legadas/brain/.research/RETRACTIONS.md` linha 21 e `fontes-legadas/brain/REGISTRY.md` linha 233 carregam a unica retratacao deste projeto que fala de orbita: `R-13` foi retratada por ERRO SEMANTICO — uma relacao que era identidade formal em `Z[p]`, sem conteudo aritmetico, e que sobreviveu a CINCO predicoes cegas out-of-sample com erro zero. O risco que ela nomeia e o seu: um invariante puramente formal do estabilizador pode separar a particao sem que nada aritmetico esteja acontecendo. Leia a linha antes de concluir qualquer coisa. (**Coordenada remedida nesta montagem, em 2026-09-08, contra o arquivo vivo `fontes-legadas/brain/REGISTRY.md`, sha256 `c11f467a...`, byte-identico ao congelado:** `awk NR==232` devolve a linha de `R-12` e `R-13` esta na linha **233**. O plano de 25/ago escrevia 232 nos dois lugares; corrigido aqui. `RETRACTIONS.md` linha 21 E `R-13`, conferido do mesmo modo. Mesma classe de defeito que `OP-662` mediu no bundle de T-077.) Leia junto `OP-236` (hoje `aceita`; o achado nao caiu), que mediu que as duas leituras do controle anti-`R-13` de T-053 discordam em 36 candidatos e que nenhuma fonte do bundle arbitra.

DADOS VERBATIM.

(A) `research/tarefas/T-053/outbox/tabelas/gate_orbitas_s1_311.csv` — as 29 orbitas sobreviventes, cabecalho verbatim seguido das 29 linhas, filtradas da fonte viva nesta montagem e conferidas contra a copia congelada no bundle de T-077: cabecalho identico, zero divergencias nas 29 linhas. A coluna `representante` e a mascara de 14 bits do representante da orbita, e e a ENTRADA do calculo do estabilizador:

```csv
orbita,grau,tamanho_orbita,representante,primos_presentes,status_incompleto,residues_gate,status_gate,T_61,T_73,T_89,T_97,T_101,T_109,T_113,zero_inteiro_no_gate,zero_inteiro_em_7_primos
28,5,6,271,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-421344,-3096720,-3341520,6673680,-11062656,-11924640,-2118960,false,false
37,5,48,283,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
38,6,24,287,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
41,5,24,307,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
45,7,12,319,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
88,5,48,781,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
98,6,48,797,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
100,7,48,799,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
217,5,24,2821,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
220,7,12,2831,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
221,6,8,2837,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-561792,-4128960,-4455360,8898240,-14750208,-15899520,-2825280,false,false
222,6,24,2838,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
223,7,24,2839,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
225,8,24,2847,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
226,9,4,2879,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-280896,-2064480,-2227680,4449120,-7375104,-7949760,-1412640,false,false
231,6,24,2885,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
253,9,12,3023,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
306,6,48,3349,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
346,9,24,3439,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
380,6,24,3860,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
411,8,24,3925,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
431,10,24,3965,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
499,6,24,7952,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
503,8,24,7957,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
512,9,24,7989,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
550,6,1,16128,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-70224,-516120,-556920,1112280,-1843776,-1987440,-353160,false,false
553,8,12,16133,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
563,10,2,16213,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-140448,-1032240,-1113840,2224560,-3687552,-3974880,-706320,false,false
566,10,6,16218,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,6048,43248,37296,-73968,111744,111072,16848,false,false
```

(C) `research/tarefas/T-053/outbox/tabelas/anomalia_36_sobreviventes.csv` — INTEGRAL, as 36 linhas e nao so as 29. As 7 que estao nas 36 e nao nas 29 (`102, 103, 224, 479, 491, 517, 547`) sao o grupo de comparacao do controle 5-contra-31 do passo 6 do modelo nulo:

```csv
orbita,grau,tam,fecha_em,primos,classe1,classe5,quasi_polinomio
28,5,6,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
37,5,48,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
38,6,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
41,5,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
45,7,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
88,5,48,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
98,6,48,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
100,7,48,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
102,7,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
103,8,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
217,5,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
220,7,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
221,6,8,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
222,6,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
223,7,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
224,7,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
225,8,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
226,9,4,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
231,6,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
253,9,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
306,6,48,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
346,9,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
380,6,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
411,8,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
431,10,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
479,8,6,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
491,12,3,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
499,6,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
503,8,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
512,9,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
517,8,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
547,11,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
550,6,1,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
553,8,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
563,10,2,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
566,10,6,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
```

(I) `research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js`, linhas 21-24 e 28-91, VERBATIM. Esta e a DEFINICAO do universo: `FACTORS`, `transformFactor`, `permutacoes`, `G` (os 48 elementos como permutacoes dos 14 indices de fator), `classifyPair` e `orbitasDeMascaras`. Com ela voce reconstroi as 572 orbitas e calcula `Stab_G` por combinatoria pura, sem histograma e sem primo nenhum. Leia junto a secao "UMA LACUNA DE FERRAMENTA" acima: `G.push(img)` descarta o par `(perm, swap)`, e sem ele `K3` e `K4` nao existem. Lido com `node -e` e `TextDecoder` fatal — o arquivo e UTF-8 valido; o que faz o `grep` chama-lo de binario sao 2 bytes NUL em 25.232, e nao codificacao (`OP-252`):

```js
const GATE_PRIMES = [61, 73, 89, 97];
const FORA_DO_GATE = [101, 109, 113];
const TODOS = [...GATE_PRIMES, ...FORA_DO_GATE];
const N = 14, NMASK = 1 << N;

// ---------------------------------------------------------------- os 14 fatores e o grupo
// all_factors() verbatim de auditoria_classificacao_quadratica_c4_gamma.py
const FACTORS = [];
for (let i = 0; i < 4; i++) { FACTORS.push(["A", i, 0]); FACTORS.push(["A", i, 1]); }
for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) FACTORS.push(["E", i, j]);
const KEY = (f) => f.join("|");
const INDEX = new Map(FACTORS.map((f, i) => [KEY(f), i]));

// transform_factor(f, perm, swap_anchor) verbatim do mesmo modulo
function transformFactor(f, perm, swap) {
  const [kind, a, b] = f;
  if (kind === "A") { let side = b; if (swap) side = 1 - side; return ["A", perm[a], side]; }
  const i = perm[a], j = perm[b];
  return ["E", Math.min(i, j), Math.max(i, j)];
}
function permutacoes(arr) {
  if (arr.length <= 1) return [arr];
  const r = [];
  for (let i = 0; i < arr.length; i++) {
    const rest = [...arr.slice(0, i), ...arr.slice(i + 1)];
    for (const q of permutacoes(rest)) r.push([arr[i], ...q]);
  }
  return r;
}
// G = S4 x C2, ordem 48, como permutacoes dos 14 indices de fator
const G = [];
for (const perm of permutacoes([0, 1, 2, 3])) for (const swap of [false, true]) {
  const img = FACTORS.map((f) => INDEX.get(KEY(transformFactor(f, perm, swap))));
  if (img.some((v) => v === undefined)) throw new Error("acao do grupo saiu do conjunto de fatores");
  G.push(img);
}

// ------------------------------------------------------- (c) conferencia do grupo congelado
function classifyPair(a, b) {                       // classify_pair verbatim
  if (a[0] === "A" && b[0] === "A") {
    if (a[1] === b[1]) return "Q1_anchor_same_vertex";
    return a[2] === b[2] ? "Q2_anchor_distinct_same_side" : "Q3_anchor_distinct_cross";
  }
  if (a[0] === "E" && b[0] === "E") {
    const va = new Set([a[1], a[2]]), vb = new Set([b[1], b[2]]);
    return [...va].some((v) => vb.has(v)) ? "Q6_edge_edge_adjacent" : "Q7_edge_edge_disjoint";
  }
  const anchor = a[0] === "A" ? a : b, edge = a[0] === "A" ? b : a;
  return (anchor[1] === edge[1] || anchor[1] === edge[2]) ? "Q4_anchor_edge_incident" : "Q5_anchor_edge_disjoint";
}
const TAM_ESPERADO = { Q1_anchor_same_vertex: 4, Q2_anchor_distinct_same_side: 12,
  Q3_anchor_distinct_cross: 12, Q4_anchor_edge_incident: 24, Q5_anchor_edge_disjoint: 24,
  Q6_edge_edge_adjacent: 12, Q7_edge_edge_disjoint: 3 };

// orbitas de mascaras sob G
function orbitasDeMascaras() {
  const orbId = new Int32Array(NMASK).fill(-1);
  const orbs = [];
  const permMask = (g, m) => { let r = 0; for (let i = 0; i < N; i++) if (m & (1 << i)) r |= (1 << g[i]); return r; };
  for (let m = 0; m < NMASK; m++) {
    if (orbId[m] !== -1) continue;
    const id = orbs.length, membros = new Set();
    for (const g of G) membros.add(permMask(g, m));
    for (const s of membros) orbId[s] = id;
    orbs.push({ id, rep: m, grau: popcount(m), membros: [...membros].sort((a, b) => a - b) });
  }
  return { orbId, orbs };
}
function popcount(x) { let c = 0; while (x) { x &= x - 1; c++; } return c; }
```

(M) `research/tarefas/T-053/outbox/tabelas/saida_gate_orbitas_s1_311.txt`, linhas 22-24 e 26-29, VERBATIM — a medicao de constancia de `W` na orbita e a contagem do universo. Sao os numeros do item 1 do ground truth:

```txt
[PREDICAO_2_W_CONSTANTE_NA_ORBITA]
orbitas=572 pares_(orbita,primo)_checados=114688 violacoes=0 desvio_max=0
predicao_2_confirmada=true

[MULTIPLICIDADE]
subconjuntos_possiveis=2^14=16384
orbitas_totais_incluindo_grau_0=572
orbitas_ao_gate_graus_1_a_14=571
```

(N) As duas familias que T-075 mediu, verbatim de `research/tarefas/T-075/outbox/resultado.md` secao 4, para que voce leia a particao alvo sem sair do bundle. `u_C = a^2 - b^2` com `p = a^2 + b^2`, `a` impar; `u_T` e o membro impar do par, e `u_C = 2*u_T^2 - p`:

```txt
familia A — 24 orbitas — T_O = -2*|O|*(p-5)*(u_C + 2)        = 2*|O|*(p-5)*(p - 2 - 2*u_T^2)
familia B —  5 orbitas — T_O =  2*|O|*(p-4)*(p-5)*u_C        = 2*|O|*(p-4)*(p-5)*(2*u_T^2 - p)
familia B = {28, 221, 226, 550, 563}
rho(c4(P_p)) = (p^2 - 20p + 81)/2     rho(familia A) = 2     rho(familia B) = 0
```

(P) `research/tarefas/T-077/outbox/tabelas/saida_analise.txt`, bloco 5, VERBATIM — o perfil estrutural das 29 e das 7 de comparacao ja medido por T-077, com as colunas `stabOrdem` (a ordem, ja gasta pelo CONFLITO 1) e `ordensStab` (o multiconjunto de ordens, que e o baseline do passo 5). E contra esta tabela que o item 6 do ground truth confere:

```txt
orbita|familia|grau|tam|rep|stabOrdem|nA|nE|aCanon|suporte|dentro|cruza|fora|completoNoSuporte|aConstNoSuporte|completoDentroVazioFora|edegSeq|comps|tri|temTroca|trocaPura|blocosVertice|transitivo|perfilLocalCanon|ordensStab
28|B|5|6|271|8|4|1|0033|2|1|0|0|true|true|true|0,0,1,1|3|0|true|true|2,2|false|0:0+0:0+3:1+3:1|1,2,2,2,2,2,2,2
37|A|5|48|283|1|4|1|0123|3|1|0|0|false|false|false|0,0,1,1|3|0|false|false|1,1,1,1|false|0:0+1:0+2:1+3:1|1
38|A|6|24|287|2|5|1|0133|3|1|0|0|false|false|false|0,0,1,1|3|0|false|false|1,1,2|false|0:0+1:0+3:1+3:1|1,2
41|A|5|24|307|2|4|1|0033|2|0|1|0|false|true|false|0,0,1,1|3|0|true|true|1,1,1,1|false|0:0+0:1+3:0+3:1|1,2
45|A|7|12|319|4|6|1|0333|3|1|0|0|false|true|false|0,0,1,1|3|0|true|true|1,1,2|false|0:0+3:0+3:1+3:1|1,2,2,2
88|A|5|48|781|1|3|2|0013|2|1|1|0|true|false|false|0,1,1,2|2|0|false|false|1,1,1,1|false|0:0+0:1+1:2+3:1|1
98|A|6|48|797|1|4|2|0113|3|2|0|0|false|false|false|0,1,1,2|2|0|false|false|1,1,1,1|false|0:0+1:1+1:2+3:1|1
100|A|7|48|799|1|5|2|0133|3|2|0|0|false|false|false|0,1,1,2|2|0|false|false|1,1,1,1|false|0:0+1:1+3:1+3:2|1
217|A|5|24|2821|2|2|3|0011|2|1|2|0|true|true|false|0,2,2,2|2|1|false|false|1,1,2|false|0:0+0:2+1:2+1:2|1,2
220|A|7|12|2831|4|4|3|0033|2|1|2|0|true|true|false|0,2,2,2|2|1|true|true|1,1,2|false|0:0+0:2+3:2+3:2|1,2,2,2
221|B|6|8|2837|6|3|3|0111|3|3|0|0|true|true|true|0,2,2,2|2|1|false|false|1,3|false|0:0+1:2+1:2+1:2|1,2,2,2,3,3
222|A|6|24|2838|2|3|3|0112|3|3|0|0|true|false|true|0,2,2,2|2|1|false|false|1,1,2|false|0:0+1:2+1:2+2:2|1,2
223|A|7|24|2839|2|4|3|0113|3|3|0|0|true|false|true|0,2,2,2|2|1|false|false|1,1,2|false|0:0+1:2+1:2+3:2|1,2
225|A|8|24|2847|2|5|3|0133|3|3|0|0|true|false|true|0,2,2,2|2|1|false|false|1,1,2|false|0:0+1:2+3:2+3:2|1,2
226|B|9|4|2879|12|6|3|0333|3|3|0|0|true|true|true|0,2,2,2|2|1|true|true|1,3|false|0:0+3:2+3:2+3:2|1,2,2,2,2,2,2,2,3,3,6,6
231|A|6|24|2885|2|3|3|0111|3|1|2|0|false|true|false|0,2,2,2|2|1|false|false|1,1,2|false|0:2+1:0+1:2+1:2|1,2
253|A|9|12|3023|4|6|3|0333|3|1|2|0|false|true|false|0,2,2,2|2|1|true|true|1,1,2|false|0:2+3:0+3:2+3:2|1,2,2,2
306|A|6|48|3349|1|3|3|0111|3|2|1|0|false|true|false|1,1,2,2|1|0|false|false|1,1,1,1|false|0:1+1:1+1:2+1:2|1
346|A|9|24|3439|2|6|3|1233|4|3|0|0|false|false|false|1,1,2,2|1|0|true|false|2,2|false|1:1+2:1+3:2+3:2|1,2
380|A|6|24|3860|2|2|4|0011|2|1|2|1|true|true|false|1,2,2,3|1|1|false|false|1,1,2|false|0:1+0:3+1:2+1:2|1,2
411|A|8|24|3925|2|4|4|1111|4|4|0|0|false|true|false|1,2,2,3|1|1|false|false|1,1,2|false|1:1+1:2+1:2+1:3|1,2
431|A|10|24|3965|2|6|4|1133|4|4|0|0|false|false|false|1,2,2,3|1|1|false|false|1,1,2|false|1:1+1:3+3:2+3:2|1,2
499|A|6|24|7952|2|1|5|0001|1|0|2|3|true|true|false|2,2,3,3|1|2|false|false|1,1,2|false|0:2+0:3+0:3+1:2|1,2
503|A|8|24|7957|2|3|5|0111|3|3|2|0|true|true|false|2,2,3,3|1|2|false|false|1,1,2|false|0:2+1:2+1:3+1:3|1,2
512|A|9|24|7989|2|4|5|0113|3|3|2|0|true|false|false|2,2,3,3|1|2|false|false|1,1,2|false|0:2+1:3+1:3+3:2|1,2
550|B|6|1|16128|48|0|6|0000|0|0|0|6|true|true|false|3,3,3,3|1|4|true|true|4|true|0:3+0:3+0:3+0:3|1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,6,6,6,6,6,6,6,6
553|A|8|12|16133|4|2|6|0011|2|1|4|1|true|true|false|3,3,3,3|1|4|false|false|2,2|false|0:3+0:3+1:3+1:3|1,2,2,2
563|B|10|2|16213|24|4|6|1111|4|6|0|0|true|true|true|3,3,3,3|1|4|false|false|4|true|1:3+1:3+1:3+1:3|1,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,4,4,4,4,4,4
566|A|10|6|16218|8|4|6|1122|4|6|0|0|true|false|true|3,3,3,3|1|4|true|false|4|true|1:3+1:3+2:3+2:3|1,2,2,2,2,2,4,4

as 7 orbitas de comparacao (nas 36, fora das 29):
orbita|familia|grau|tam|rep|stabOrdem|nA|nE|aCanon|suporte|dentro|cruza|fora|completoNoSuporte|aConstNoSuporte|completoDentroVazioFora|edegSeq|comps|tri|temTroca|trocaPura|blocosVertice|transitivo|perfilLocalCanon|ordensStab
102|-|7|24|829|2|5|2|0133|3|2|0|0|false|false|false|0,1,1,2|2|0|false|false|1,1,2|false|0:0+1:2+3:1+3:1|1,2
103|-|8|12|831|4|6|2|0333|3|2|0|0|false|true|false|0,1,1,2|2|0|true|true|1,1,2|false|0:0+3:1+3:1+3:2|1,2,2,2
224|-|7|24|2843|2|4|3|0123|3|3|0|0|true|false|true|0,2,2,2|2|1|true|false|1,1,2|false|0:0+1:2+2:2+3:2|1,2
479|-|8|6|7765|8|4|4|1111|4|4|0|0|false|true|false|2,2,2,2|1|0|false|false|4|true|1:2+1:2+1:2+1:2|1,2,2,2,2,2,4,4
491|-|12|3|7935|16|8|4|3333|4|4|0|0|false|true|false|2,2,2,2|1|0|true|true|4|true|3:2+3:2+3:2+3:2|1,2,2,2,2,2,2,2,2,2,2,2,4,4,4,4
517|-|8|24|8017|2|3|5|0111|3|2|3|0|false|true|false|2,2,3,3|1|2|false|false|1,1,2|false|0:3+1:2+1:2+1:3|1,2
```

(Q) `research/tarefas/T-077/outbox/tabelas/saida_analise.txt`, linhas 176, 268, 270, 314 e 327-329, VERBATIM — o baseline numerico que o passo 5 do modelo nulo manda bater, e a evidencia de que `E-ordensStab` tambem separa nas 36:

```txt
  ACERTA E-ordensStab (estrato 2)  valores_em_B=["1,2,2,2,2,2,2,2" "1,2,2,2,3,3" "1,2,2,2,2,2,2,2,3,3,6,6" "1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,6,6,6,6,6,6,6,6" "1,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,4,4,4,4,4,4"]  |valores_em_A|=4  valores_em_A=["1" "1,2" "1,2,2,2" "1,2,2,2,2,2,4,4"]

E-ordensStab|2|true|13|118755|1.095e-4
E-stabOrdem|2|false|9|118755|7.579e-5

  separam o alvo verdadeiro: 1 -> E-ordensStab
rotulos do estrato 2 que separam nas 29: E-rep, E-ordensStab, E-perfilLocalCanon
  E-rep: separa_tambem_nas_36=true
  E-ordensStab: separa_tambem_nas_36=true
```

AS FONTES CONGELADAS QUE IMPORTAM, E PARA QUE SERVEM.

- `arquivos/research/tarefas/T-077/outbox/resultado.md` — a origem direta. Secao 3 (o conjunto `L` e os dois estratos), 5 (as taxas exatas por rotulo), 6/A2 (a leitura que `RC-T-077` derrubou) e 8 (as lacunas (a) e (b); a (b) e esta tarefa);
- `arquivos/research/revisoes/RC-T-077-...md` — o parecer aberto contra ela, e a premissa desta: `|Stab| = 48/|O|`, medido por script independente. Leia o achado 1 inteiro antes de comecar;
- `arquivos/research/tarefas/T-053/tarefa.md` e `arquivos/research/tarefas/T-053/outbox/resultado.md` — a enumeracao que produziu as 29 e todos os rotulos;
- `arquivos/research/tarefas/T-075/outbox/resultado.md` — as duas familias, suas formas fechadas e o invariante `rho`;
- `arquivos/research/tarefas/T-077/outbox/propostas.md` — a proposta confirmada que criou esta tarefa, com o texto original;
- `arquivos/research/revisoes/RC-T-053-...md` — o parecer aberto contra a tarefa-mae;
- `arquivos/research/oportunidades/OP-259.md` — por que o modelo nulo desta tarefa e censo por rotulo, e nao agregacao;
- `arquivos/research/oportunidades/OP-260.md` — os 31 rotulos constantes nas 29, isto e, o que ja se sabe que nao discrimina;
- `arquivos/research/oportunidades/OP-250.md`, `OP-239.md`, `OP-247.md`, `OP-236.md`, `OP-249.md` — os CONFLITOS 3 e 4, o alvo, e a allowlist;
- `arquivos/fontes-legadas/labs/sato_tate_vertical_cliques/validacoes/auditoria_classificacao_quadratica_c4_gamma.py` — a fonte primaria da semantica dos 14 fatores: `A(i,0) = x_i`, `A(i,1) = x_i - 1`, `E(i,j) = x_i - x_j`, sobre quadruplas `(x_1,x_2,x_3,x_4)` de valores DISTINTOS em `F_p` fora de `{0,1}`. E de onde `all_factors()`, `transform_factor()` e `classify_pair()` do bloco (I) foram copiados verbatim. Congelado por causa de `OP-117`;
- `arquivos/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_{cubica,quartica,quintica}_c4_gamma_v1.md` — os 3 arquivos que o portao desta montagem achou por `S4 x C2` e que a montagem de T-077 nao alcancou. Precedente de objeto, nao de resultado;
- `arquivos/fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/estado.md` — o estado do lab;
- as duas provas do universo de 512 mascaras, do CONFLITO 2.

## Equivalencias de caminhos legados

- `legacy/brain/.research/RETRACTIONS.md` -> `fontes-legadas/brain/.research/RETRACTIONS.md` (sha256 `662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d`)
- `legacy/brain/.research/STATE.md` -> `fontes-legadas/brain/.research/STATE.md` (sha256 `1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab`)
- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)
- `obsidian/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
