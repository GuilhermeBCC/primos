---
id: montagem:T-078:771334a1-aab1-4b4d-9125-3d78b692b45d
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-25
atualizado_em: 2026-09-08
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-078
papel: agente-cientifico
tarefa_sha256: caccea5bb8c45100b4ddb55720e6c7a8e22d7f50a53a0da2017f1584b359ff16
tarefa_contrato_sha256: 7a3dfe0db369a7f1f13bc6d70aa069120557cb0c1cfb9a8c988e56953c62b1da
outbox: [resultado.md]
outbox_opcional: [propostas.md, codigo/analise.js, tabelas/saida_analise.txt]
---

# Plano de contexto — T-078

## Instrucoes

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
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | caac39ecd178682d7cfeee2c5dc341c0dc42dfe3e6516769dba731fa88f7f39e | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| T-053 | research/tarefas/T-053/tarefa.md | cdb2eea8b135054bf83f67eaa376036cd1854bf74706494719e8cb4c2b14b7f6 | a tarefa-mae: a enumeracao que produziu as 572 orbitas e as 29 sobreviventes |  |
| T-053-resultado | research/tarefas/T-053/outbox/resultado.md | a61de9f2d563497aacbedd099202c3df9e170efda5ff594c2b4bc10da7f7174e | a medicao que produziu a particao 220/36 e as 29; secoes 7.2 a 7.5 e 9 |  |
| T-075:outbox:resultado | research/tarefas/T-075/outbox/resultado.md | d2aa9f6543b2467ae48d1e75898e63972592f16b6b2fc507d43ece33afd32344 | as duas familias e suas formas fechadas (secao 4), o invariante rho (secao 6) e as anomalias A1 a A5 (secao 5) |  |
| T-077 | research/tarefas/T-077/tarefa.md | d07f4c48aaf71e7622bd5f0cfdcf145924f5af6322e3476ebbd43d3563d3b232 | a tarefa imediatamente anterior, cujo executor propos esta |  |
| T-077:outbox:resultado | research/tarefas/T-077/outbox/resultado.md | 3932b4e3116b7ab4e565c5b11bf4dbeeb4ef5c3fc5bd23ab066ed3676bb5ef92 | A ORIGEM DIRETA: os 104 rotulos, o estrato 2, o unico sobrevivente E-ordensStab e a lacuna (b) declarada na secao 8, que e o objeto desta tarefa | resultado_entregue |
| PROP-T-077 | research/tarefas/T-077/outbox/propostas.md | e71765e641e5e72fcd00778fd4a55b01254fcabf460eca0e226c325ceeb9e9ae | a proposta confirmada que criou T-078, com o texto original do executor | resultado_entregue |
| RC-T-053 | research/revisoes/RC-T-053-o-veredito-inconclusivo-repousa-numa-ambiguidade-que-a-propr.md | 1f314c362082b69586522e498f036a1667ee26876746edbc2ca0f727ce8111e1 | parecer ABERTO, severidade maior, contra a enumeracao-mae (CONFLITO 1) |  |
| RC-T-077 | research/revisoes/RC-T-077-a-anomalia-a2-le-como-dois-eixos-independentes-o-que-e-um-so.md | 2a281f67288075c148a60a33d4ed6df50d61fbd44199fca355b62519a5b141cc | parecer ABERTO, severidade maior, contra T-077; o achado 1 (\|Stab\| = 48/\|O\|) e a PREMISSA desta tarefa (CONFLITO 1) |  |
| OP-236 | research/oportunidades/OP-236-as-duas-leituras-do-controle-anti-r-13-discordam-em-36-candi.md | 1ecdba6d9a2bab4ff895697e190a0331361d2bfcb950ca76714e4716fb972eee | as duas leituras discordantes do controle anti-R-13, que nenhuma fonte arbitra |  |
| OP-239 | research/oportunidades/OP-239-a-tarefa-md-de-t-075-declara-que-as-29-orbitas-sobreviventes.md | 6ae846c95625b8dbcd442cdf769db2fb8f6281c3ce118039a09235aa03fbf1b5 | mediu que a forma T_O = c(p-5)(p-2-2u^2) vale para 24 e nao para as 29, e nomeia as 5 |  |
| OP-247 | research/oportunidades/OP-247-o-portao-de-precedencia-da-montagem-mede-simbolo-e-a-colisao.md | 31264ba869e503f9a3579089c52613b3f888c5f1d7a0e79b8ecd759e15717a08 | portao de precedencia por simbolo contra forma (CONFLITO 4) |  |
| OP-249 | research/oportunidades/OP-249-a-allowlist-da-outbox-nega-os-artefatos-que-o-pacote-minimo-.md | c1daba1d5979e7e7d8d1ace5d69bcf48e2d676ad49a5a2f283962c98f7026f47 | a allowlist da outbox recusa codigo/ e tabelas/; o conserto local esta no item 3 do escopo |  |
| OP-250 | research/oportunidades/OP-250-a-segunda-metade-do-criterio-de-morte-de-t-076-e-insatisfazi.md | 57e1e13840f9f753f2cfe45dbd73aee8189cb86010458e6e87588739778e134f | T_O = \|O\| * W(p) por construcao (CONFLITO 3), e a classe ramo de criterio de morte insatisfazivel |  |
| OP-259 | research/oportunidades/OP-259-a-condicao-4-do-modelo-nulo-agrega-sobre-l-inteiro-e-um-unic.md | 19c6235423977b8bc3ed1f5cf8aeda36d31e3f7a0fc290b952e24592d8aa0074 | por que o modelo nulo desta tarefa e censo POR ROTULO e nao agregacao sobre o conjunto (passo 3) |  |
| OP-260 | research/oportunidades/OP-260-31-dos-104-rotulos-de-l-sao-constantes-nas-29-sobreviventes-.md | 8d3a4a880c687ee702c597ceea1183aa11c4c0dd6490f489fa224d5f694ebef5 | 31 dos 104 rotulos de L sao constantes nas 29: o que ja esta gasto e nao vale remedir |  |
| STV-ESTADO | fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/estado.md | 640903a2b55f3e82f26833d36961e88c60563b832bcca1890ddebc773ab93227 | o estado do lab de onde o universo de 14 fatores veio, com o portao de precedencia que ele proprio correu em 01/ago |  |
| STV-AUDITORIA-QUADRATICA-C4-GAMMA | fontes-legadas/labs/sato_tate_vertical_cliques/validacoes/auditoria_classificacao_quadratica_c4_gamma.py | ac77d54170642b8eceb82171d1ff28f33837cce27d3305b81e838996e64dc602 | a FONTE PRIMARIA da semantica dos 14 fatores e da acao de S4 x C2: all_factors(), transform_factor() e classify_pair(), de onde o bloco (I) copiou verbatim. Congelado por causa de OP-117 |  |
| STV-CLASSIFICACAO-CUBICA-C4-GAMMA-V1 | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_cubica_c4_gamma_v1.md | bc53914597575cd64d2d47deab2f3b0b80bddc9639c9f5fd594b9d50c427edc7 | precedente de OBJETO: nomeia S4 x C2 agindo sobre os mesmos fatores. Achado do portao desta montagem (CONFLITO 4) |  |
| STV-CLASSIFICACAO-QUARTICA-C4-GAMMA-V1 | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quartica_c4_gamma_v1.md | 4bba288f484ae443714708051d3fa72c473a08d3fedec0572428978e3a93af64 | idem |  |
| STV-CLASSIFICACAO-QUINTICA-C4-GAMMA-V1 | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quintica_c4_gamma_v1.md | a5216999b1d7a2abee437aa805edd035701d0515c9f81d48a5398fa4d56a9719 | idem |  |
| STV-PROVA-ORBITAS-4-2-POLINOMIAIS | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_orbitas_4_2_polinomiais_restantes_v1.md | d2aff43b111405261d453a540321757e5a96045ba5d87fe3cd904b4ef6a23a48 | o universo de 512 mascaras do CONFLITO 2: classifica orbita por forma fechada POLINOMIAL em p |  |
| STV-PROVA-ORBITAS-4-2-U | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_orbitas_4_2_u_restantes_v1.md | 87ec4b7b1955c07daa89b423fa2d403439fc67147e7aba5694425503a8c102d4 | o mesmo universo, classificando por forma fechada COM TERMO u |  |
| T-053:outbox:tabelas:gate-orbitas | research/tarefas/T-053/outbox/tabelas/gate_orbitas_s1_311.csv | 608d539d7573ca8cad7b6c57f2c4c971c0346c583eb46bad1aa81b489147d06b | a tabela integral das 572 orbitas com grau, tamanho e representante — a FONTE do bloco (A), agora congelada em vez de so transcrita |  |
| T-053:outbox:tabelas:anomalia-36 | research/tarefas/T-053/outbox/tabelas/anomalia_36_sobreviventes.csv | b9a96dc3bcede8ab9adb0379ac1e8fdd0c8ecf27377be475150cc870e4afa2f9 | as 36 sobreviventes — a FONTE do bloco (C) e do controle 5-contra-31 |  |
| T-053:outbox:codigo:gate-orbitas | research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js | 57d84e662331662bbb38f3de858303901d96c6fd7c5d4e358a8ec56c783c65cf | a DEFINICAO do universo e do grupo (FACTORS, transformFactor, permutacoes, G, classifyPair, orbitasDeMascaras) — a FONTE do bloco (I). UTF-8 valido; 2 bytes NUL em 25.232 fazem o grep chama-lo de binario (OP-252) |  |
| T-053:outbox:tabelas:saida-gate-orbitas | research/tarefas/T-053/outbox/tabelas/saida_gate_orbitas_s1_311.txt | 37867bfc581cb42eea889c13b47de1fff98835c236c10ab79712ec53a4f81643 | a saida bruta do gate — a FONTE do bloco (M) e dos numeros do item 1 do ground truth |  |
| T-077:outbox:tabelas:saida-analise | research/tarefas/T-077/outbox/tabelas/saida_analise.txt | 67acced16292a54c70f5d22b85ae33c1c7e94ed55dc88c106589d2834664f9af | a saida bruta da varredura de 104 rotulos — a FONTE dos blocos (P) e (Q), incluindo o baseline E-ordensStab que o passo 5 do modelo nulo manda bater | resultado_entregue |

## Exclusoes

| caminho | motivo |
|---|---|
| research/migracao/propriedade.md | excluida deliberadamente: 188 KB de ledger de MIGRACAO de entidade cientifica. T-078 nao migra, prepara nem certifica entidade nenhuma. Entrou no plano automatico por Wikilink de MAPEAMENTO-LEGADO.md e foi RETIRADA da tabela de Arquivos, e nao declarada nas duas ao mesmo tempo (OP-175). A resolucao de propriedade que ela sustenta esta feita e registrada em prova-contexto.md |
| AGENTS.md | fora das tres portas do resolvedor, que so aceita fonte sob research/ ou raiz legada (OP-176, hoje encerrada; a porta continua sendo research/ ou raiz legada). A regra de afirmacao da secao 2.10 e anexada a instrucoes.md pela propria ferramenta |
| research/governanca/papeis/montador-contexto.md | papel desta montagem, nao do executor. Registrado porque OP-217 mediu que ele nunca chega por varredura de wikilink |
| research/evidencias/brain/R-13/retratacao.md | R-13 esta em fase preparada em propriedade.md, logo o legado e autoritativo. O texto da retratacao chega por fontes-legadas/brain/.research/RETRACTIONS.md linha 21 e fontes-legadas/brain/REGISTRY.md linha 233, ambos ja congelados. Congelar os dois lados seria dual-write |
| research/linhagens/stv/STV-estado.md e research/linhagens/stv/STV-classificacao-{cubica,quartica,quintica}-c4-gamma-v1.md | as quatro entidades estao em fase preparada em propriedade.md, logo o lado LEGADO e o autoritativo e e o congelado. Conferi os quatro hash_legado contra o sha256 vivo: os quatro batem |
| research/tarefas/T-053/outbox/tabelas/hist_sinais_p*.csv | 20 histogramas somando cerca de 5 MB, acima do teto de 1.000.000 B sozinhos. T-078 nao toca padrao de sinal: o estabilizador e combinatoria pura sobre as mascaras, sem primo nenhum. Excluidos por decisao, e nao por lacuna |
| research/tarefas/T-053/bundle/ e research/tarefas/T-077/bundle/ | os bundles das tarefas anteriores. As saidas delas que importam estao congeladas por caminho proprio ou vao verbatim nos blocos (A), (C), (I), (M), (P) e (Q); congelar os bundles inteiros duplicaria fontes e traria as normas tres vezes |
| research/tarefas/T-077/outbox/codigo/analise.js | RETIFICADO em 2026-09-08: `OP-141` e `OP-174` foram ENCERRADAS e o resolvedor passou a congelar artefato de outbox por qualquer extensao, entao esta fonte HOJE seria congelavel — fica fora por DECISAO e nao por lacuna, porque T-078 nao reexecuta a varredura de 104 rotulos de T-077 (38.242 B de codigo que a tarefa nao roda). A saida que ela produz, `tabelas/saida_analise.txt`, passou a ser congelada por caminho proprio nesta remontagem, junto com o `resultado.md` que narra as duas |
| fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_pequenas_c4_gamma_v1.md | o unico arquivo com hit em `estabilizador` que EXISTE na raiz legada hoje (linha 52, `estabilizadores grandes.`): usa a ORDEM do estabilizador, eixo gasto pelo CONFLITO 1, e nao classifica orbita por SUBGRUPO. Excluido por decisao medida, nao por lacuna. Os outros tres que o plano de 25/ago excluia por este mesmo motivo (`orbitas_finais_e_bloco_cubico_total_c4_gamma_v1.md`, `prova_orbitas_30_pequenas_v1.md`, `prova_orbitas_32_pequenas_v1.md`) NAO estao no disco em 2026-09-08 e por isso nao sao excluiveis: ausencia da raiz legada e fonte nao declarada, nao inexistencia historica |
| fontes-legadas/labs/sato_tate_vertical_cliques/teorias/ (142 dos 148 arquivos presentes em 2026-09-08) | REMEDIDO nesta remontagem com `portao-precedencia.js buscar`: `arquivos_varridos: 148`, `total_hits: 7`, controle positivo `S4 x C2` reencontrado. 6 arquivos distintos tiveram hit: 3 congelados por `S4 x C2`, 1 excluido na linha acima e 2 com falso positivo de substring de `Stab` (`defeito_r5_r4_razao_cruzada_v1_beta.md`, `preparacao_c6_w3_bloqueada.md`), tambem excluidos por decisao com a medicao escrita em instrucoes.md. Os outros 142 nao tiveram hit em termo nenhum. O plano de 25/ago dizia `236 dos 243` porque a raiz legada era outra populacao; excluir e decisao registrada, nao lacuna |

## Referencias nao resolvidas

Nenhuma. **Mudou nesta remontagem de 2026-09-08:** o plano de 25/ago listava aqui cinco fontes de `outbox/`
(dois `.csv`, um `.js` e dois `.txt`) como irresolviveis porque `montar-contexto.js` so aceitava Markdown com
`id` no front matter sob `research/` — `OP-141` e `OP-174`, entao abertas. As duas foram ENCERRADAS: o
resolvedor ganhou a porta de artefato de outbox, que aceita qualquer extensao e exige `origem_estado` quando a
tarefa produtora ainda esta viva. `T-053` fechou como `concluida` (artefato imutavel) e `T-077` esta em
`resultado_entregue` (fotografia mutavel, congelada conscientemente). Quatro dessas cinco fontes passaram para
a tabela de Arquivos e sao congeladas de fato; `codigo/analise.js` esta em Exclusoes por decisao. Os blocos
verbatim (A), (C), (I), (M), (P) e (Q) permanecem em `instrucoes.md` e foram reconferidos linha a linha contra
as fontes vivas nesta montagem: zero divergencias.

| referencia | motivo |
|---|---|
