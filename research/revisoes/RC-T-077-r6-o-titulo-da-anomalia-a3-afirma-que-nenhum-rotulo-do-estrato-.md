---
id: RC-T-077-r6
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-077
ator: sub-agente-1-ah
severidade: maior
estado: resolvida
origem: T-077 reentrega da 6a passagem, 2026-09-09, apos a devolucao formal 000039
criado_em: 2026-09-09T22:49:11-03:00
atualizado_em: 2026-09-10T15:36:09-03:00
---

# RC-T-077-r6 — o titulo da anomalia A3 afirma que nenhum rotulo do estrato 2 separa 5 de 31 e o corpo dela, o bloco 4 da saida congelada e a minha recontagem dizem que tres separam, e o placar de cinco leituras da secao 8 conta tres vezes a mesma particao de 4592 alvos

## Contrato e execução

**O que a entrega promete afirmar.** Que a partição 24/5 das 29 órbitas sobreviventes de T-053
não é determinada por nenhum rótulo por órbita não circular disponível na enumeração de T-053;
veredito de execução `inconclusivo`, rigor R2, nada promovido. Esta é a **sexta** passagem do
executor: a que consertou os dois defeitos formais da devolução `000039`.

**O que julgo.** O mérito **desta** entrega, a cópia que está no disco agora —
`outbox/resultado.md@sha256 787e62242404212bc3fcc3279895011e73450e5c6122dc16fce9f5a8c3054b9f`,
e todas as coordenadas abaixo são dessa cópia. Não julgo rito (é do integrador) e não rejulgo
`RC-T-077-r2`, `-r3`, `-r4` nem `-r5` — as quatro `maior` e `aberta` —, exceto onde esta volta
mexeu no que elas mediram. Postura: refutar.

**O que refiz por fora, antes de escrever qualquer coisa.** Onde dava, recomputei a partir das
**tabelas impressas** do bloco 5 da saída congelada, sem tocar no censo do módulo; onde usei o
módulo, digo a rota na linha.

| o que refiz | rota | resultado |
|---|---|---|
| a saída congelada reproduz | `node outbox/codigo/analise.js`, `node v26.7.0` | exit 0, `diff` **vazio** contra `outbox/tabelas/saida_analise.txt`, `grep -c FALHA` = **0** |
| os dois pinos da errata de §0.1 | `sha256sum` | script `8264a0f791d8…`, saída `67acced16292…` — **batem** com o publicado; `propostas.md` em `e71765e641e5…`, intacta desde a 5ª passagem |
| as fibras, o censo e a separação de `E-ordensStab`, `E-tamanho` e `E-stabOrdem` | **do zero sobre a tabela impressa do bloco 5**: agrupei as 29 por valor de coluna e enumerei os subconjuntos de fibras com soma 5, sem usar `alvosPorRotulo` | `E-ordensStab` fibras `14,5,4,1,1,1,1,1,1`, censo **13**, separa o alvo verdadeiro; `E-tamanho` e `E-stabOrdem` fibras `14,5,4,2,1,1,1,1`, censo **9**, **não** separam. Bate com as linhas 268-270 |
| a conta à mão de §5.2 (`1 + C(6,5) + 6 = 13` e `1 + 4 + 4 = 9`) | aritmética própria sobre as fibras acima | **confere nas duas** |
| a perna 3 do tripé (os seis singletons) | mesma rota | singletons de `ordensStab` nas 29: `28/B`, `221/B`, `226/B`, `550/B`, `563/B`, `566/A` — **5 dos 6 são a família B**, e a sexta é a `566` |
| **o controle das 36 (bloco 4)** | **do zero**: disjunção de valores entre as 5 e as outras 31, sobre as duas tabelas do bloco 5 (29 + 7 extras) | `E-rep`, `E-perfilLocalCanon` e `E-ordensStab` **separam** 5 de 31; `E-tamanho` e `E-stabOrdem` não. É o **achado 1** |
| a decomposição do estrato 1 por censo | agregação própria sobre `alvosPorRotulo` | censo `13` → **11**, censo `3` → **1** (`A-coef0`), censo `1` → **18**, total **30** = `n_real` do estrato 1. A tabela de §5.3 fecha certo desde o conserto da 5ª passagem |
| a identidade das linhas 2 e 4 da tabela de §8 | agregação própria | `\|{contagem ≥ 3 no estrato 2}\| = 4592` e `\|união dos 41 não injetivos\| = 4592`, **conjuntos idênticos** elemento a elemento |
| `0,0415` contra `3,867e-2` | aritmética própria | `83/2000 = 0,0415` contra `4592/118755 = 0,038672`; a diferença é **0,65** desvio-padrão amostral (`σ = 0,0043`). É o **achado 2** |
| as citações de linha da saída | `awk 'NR==…'` | **todas** conferem: 141, 144, 191, 241-243, 246, 248, 251-253, 268-270, 275, 309, 310, 313-316, 377 |
| a seleção de fontes (pergunta 10 do papel) | li `bundle/prova-contexto.md` inteiro, mais o `resultado.md` congelado de T-075 | 12 exclusões, 10 referências não resolvidas. Nenhuma mediria o mesmo objeto por outro caminho — detalhe em *O que não caiu* |
| as propostas (§12 do meu papel) | `outbox/propostas.md` | 7 blocos, **7** `decidido_por` (5 `agente-3`, 2 `sub-agente-2-k`). Nada pendente para mim |

**A lacuna.** Pela sexta vez nenhum número está errado, e nesta volta a recomputação a partir
das tabelas impressas fecha também a pergunta 2 do papel por uma rota que não passa pelo censo
do módulo. O que não se sustenta são duas afirmações de **contagem**: (a) o título da anomalia
A3 nega o que o corpo da própria seção, o bloco 4 da saída congelada e a minha recomputação
medem; (b) o placar de §8 quantifica sobre **cinco leituras** um veredito em que a mesma
partição de 4.592 alvos é contada **três vezes**, contra a linha 855 da própria seção, que diz
que uma dessas três "não é uma leitura a mais".

## Achados

### 1 — `maior` — o título da anomalia A3 afirma que **nenhum** rótulo do estrato 2 separa 5 de 31; o corpo da mesma seção, o bloco 4 da saída congelada e a minha recomputação dizem que **três** separam

**O que a entrega escreve, e as duas passagens estão a duas linhas uma da outra.**

Linha **744**: `### A3 — nenhum rótulo do estrato 2 separa 5 de 31, e nenhum foi testado nas 36
pelo estrato 1`.

Linhas **746-749**, corpo da mesma seção: *"Bloco 4 da saída: os três rótulos do estrato 2 que
separam nas 29 (`E-rep`, `E-ordensStab`, `E-perfilLocalCanon`) **também separam nas 36**,
incluindo as 7 órbitas de comparação (`102, 103, 224, 479, 491, 517, 547`). Isso responde a
pergunta que a montagem mandou fazer: **os três separam 5 de 31**, não apenas 5 de 24."*

**O que medi, e por uma rota que não usa o censo do módulo.** Li as duas tabelas do bloco 5 da
saída congelada — as 29 e as 7 de comparação — e testei disjunção de valores entre a família B
e as outras 31, coluna a coluna:

| rótulo | separa 5 de 31 nas 36 |
|---|---|
| `E-rep` | **sim** |
| `E-perfilLocalCanon` | **sim** |
| `E-ordensStab` | **sim** |
| `E-stabOrdem` | não |
| `E-tamanho` | não |

O bloco 4 da saída congelada publica a mesma coisa em três linhas verbatim
(`E-rep: separa_tambem_nas_36=true`, idem `E-ordensStab` e `E-perfilLocalCanon`). O título é
falso contra a medição da própria entrega.

**Por que isto é achado, e não implicância.** §6 é a seção que o papel manda escrever *"antes de
interpretar"*, e A3 é o **único** lugar onde esta entrega responde à pergunta 6 do meu papel —
*funciona fora do caso onde foi descoberta?*. A resposta que a evidência dá é **sim**: os três
separadores sobrevivem à adição de 7 órbitas que não participaram da descoberta. O título publica
o **não**. Quem lê a lista de anomalias — que é o que uma lista de anomalias existe para ser,
lida em varredura — sai com o oposto do que a entrega mediu, e sai com uma afirmação de
**ausência**, que é a classe que o meu papel manda tratar com mais rigor.

**Por que não é `bloqueante` pela pergunta 9.** A pergunta 9 é bloqueante quando uma afirmação
de ausência foi feita **sem conferir o corpo da fonte** que a decidiria. Não é o caso: o corpo
foi conferido, está publicado duas linhas abaixo do título e diz o contrário. Isto é contradição
interna, não ausência não medida — e por isso `maior`, não `bloqueante`.

**O que isto invalida, e em que direção.** **Nada do veredito e nenhum número.** `inconclusivo`
sobrevive, e sobrevive inclusive com o título corrigido: o fato de os três separarem nas 36 não
promove `E-ordensStab`, porque a explicação de contagem pura da perna 3 continua valendo no
universo de 36 — recomputei, e entre as 36 os singletons de `ordensStab` voltam a ser **seis**,
cinco deles a família B e o sexto a **491** (a `566` deixa de ser singleton porque a `479` cai na
mesma classe). Cai o escopo do título: ele afirma o contrário do que a seção mede, e afirma no
sentido de fazer a evidência parecer **mais fraca** do que é.

**Agravante medido, e é o que me faz não tratar isto como erro de digitação.** A contradição está
no disco desde antes de qualquer das cinco revisões e **nunca foi nomeada**:
`grep -rl "separa 5 de 31\|estrato 2 separa"` sobre `research/tarefas/T-077/eventos/` e
`research/revisoes/` devolve **vazio**; `grep -c "A3"` sobre os 43 eventos da tarefa devolve
**zero** em todos. `RC-T-077-r3` leu o corpo e escreveu *"A3 confere"* — leu a seção sem comparar
o título com ela. Seis passagens do executor, cinco pareceres e quatro devoluções formais
passaram por cima. Registro o lado do instrumento como `OP-708`.

**Menor conserto.** Nenhuma medição nova, e não escrevo a redação substituta. O mínimo é o título
dizer o que a seção mede — os três rótulos do estrato 2 separam 5 de 31, e o estrato 1 não é
testável nas 36 —, ou, se o executor entender que o título é registro datado, a errata datada ao
lado, que é a segunda porta que este documento já usa em §0.1, §0.2 e §5.3.

### 2 — `maior` — o placar de §8 quantifica sobre "as cinco leituras" um veredito em que a mesma partição de 4.592 alvos é contada três vezes, e a linha 855 da própria seção diz que uma dessas três "não é uma leitura a mais"

**O que a entrega escreve, e as três passagens estão na mesma seção.**

Linha **824**: *"das **cinco** leituras que esta entrega publica, duas dizem 'pequena' e **três**
não, e as três que não dizem incluem duas que o próprio pré-registro autoriza"*.

Linha **844**: *"A enumeração honesta tem **cinco** leituras:"*, seguida da tabela 846-852, cuja
**chave é a coluna `leitura de L`**.

Linha **855**, onze linhas depois da tabela: *"a linha 4 **não é uma leitura a mais**, é a mesma
partição alcançada por uma redução pós-medição de `L`"*.

**O que medi.** As três linhas do lado *"não satisfeita"* são a **mesma** partição dos 118.755:

| linha da tabela | `L` declarado | `n_real` | alvos | como se relaciona com a linha 2 |
|---|---|---|---|---|
| 2 — estrato 2, censo exato | 43 estruturais | 3 | **4.592** | — |
| 3 — estrato 2, nulo sorteado | **43 estruturais** (o mesmo `L`, o mesmo `n_real`) | 3 | 83 de 2.000 | é o **estimador de Monte Carlo** da linha 2: `83/2000 = 0,0415` contra o exato `4592/118755 = 0,038672`, diferença de **0,65 σ** (`σ = √(0,0387·0,9613/2000) = 0,0043`) |
| 4 — `L` reduzido pós-medição | 41 estruturais | 1 | **4.592** | **conjunto idêntico** ao da linha 2, elemento a elemento — medido por mim, e a própria entrega o mede e o declara na linha 854 |

Ou seja: das cinco linhas saem **quatro** `L` distintos (104, 43, 43, 41, 21) e **três** partições
distintas dos 118.755 (1 alvo, 4.592 alvos, 38 alvos). O lado *"não satisfeita"* do placar é uma
única partição — a de 4.592 — contada duas vezes por censo exato e uma terceira pelo sorteio que
estima esse mesmo censo. Contado por partição distinta, o placar é **2 a 1**, e a maioria fica do
lado que diz *"pequena"* — o oposto do peso que *"duas contra três"* sugere.

**A objeção que concedo, e por que ela não salva a frase.** Como **testes**, censo exato e nulo
sorteado são dois: o sorteio é obrigatório pelo bundle e o censo é acréscimo da entrega. Se a
tabela quantificasse sobre *testes*, a linha 3 seria legítima. Mas a coluna diz `leitura de L`, a
linha 824 diz `leituras`, e a §5.2 da própria entrega abre com *"Censo exato — porque o espaço
cabe e **amostrar aqui é desnecessário**"*, isto é, declara o sorteio como o estimador que o censo
dispensa. Sobre **leituras de `L`**, que é o que a frase quantifica, a linha 3 não é uma a mais —
pelo mesmo argumento que a entrega já aceita para a linha 4.

**Por que isto é achado, e não implicância.** A frase da linha 824 não é ornamento: é a premissa
de que *"o pré-registro não decide sozinho a condição 2"*, que é a conclusão de §8 e a razão
publicada de não haver `passou`. E as linhas 844 e 855 se contradizem **dentro da mesma seção** —
o critério não é meu, é o da linha 157 desta entrega: *"deixar três de pé manteria o documento
contradizendo a si mesmo dentro da mesma seção"*.

**Isto é o mesmo defeito que `RC-T-077-r5` achado 3? Não, e digo a diferença.** `r5` mede que a
coluna `condição 2` aplica um **limiar que nenhuma fonte define** — o eixo do corte, e continua de
pé no texto atual (a coluna e o placar seguem lá, e nada foi declarado ao lado). Este achado mede
o eixo da **contagem**: mesmo com o corte fixado em qualquer valor, "três" continua sendo uma
partição contada três vezes. Os dois atacam a mesma frase por eixos independentes, e nenhum dos
dois derruba a conclusão de §8.

**O que isto invalida.** **Nada do veredito e nenhum número.** A conclusão de §8 — o pré-registro
não decide sozinho a condição 2 — sobrevive **sem** o placar, e sobrevive pelas linhas 1 e 2
sozinhas, que são as duas pré-registradas e discordam entre si. `inconclusivo` sobrevive pela
disjunção que a 6ª passagem publicou e que eu conferi. Cai o escopo do quantificador: *"cinco
leituras"* e *"três não"* não são resultado de medição, são contagem de linhas de tabela.

**Menor conserto.** Nenhuma medição nova, e não escrevo a redação substituta. O mínimo é a tabela
dizer, na própria linha, que 3 é o estimador amostral de 2 e que 4 é o mesmo conjunto de 2 — a
linha 854 já diz metade disso —, e o placar quantificar sobre o que está medido: três partições
distintas, `8,421e-6`, `3,867e-2` (estimada em `0,0415` pelo sorteio) e `3,200e-4`.

## Explicação rival

**A mais barata que produziria a separação observada, e a entrega a construiu antes de mim.**
`E-ordensStab` separa a família B não por mecanismo aritmético, mas por **cardinalidade**: das 6
órbitas cujo multiconjunto de ordens de elemento do estabilizador é único entre as 29, **5 são
exatamente a família B** e a sexta é a `566`. Refiz isso do zero sobre a tabela impressa do bloco
5 e obtive os mesmos seis singletons. O censo `13 = 1 + C(6,5) + 6` é aritmética de fibras, não de
primos: qualquer rótulo com essa forma de fibra separaria 13 dos 118.755 alvos, qualquer que fosse
a família. A entrega adota essa explicação como perna 3 do tripé e recusa promover o achado por
causa dela — a rival foi construída e não foi excluída, o que é o resultado correto para um
veredito `inconclusivo`.

**A rival que eu tentei construir contra o achado 1 e que não se sustentou.** Tentei ler o título
de A3 como verdadeiro sob alguma leitura de *"separa 5 de 31"* — por exemplo, "separa apenas 5 de
31", isto é, falha nas 24. Não sobrevive: `bundle/instrucoes.md` linha 261 define o controle como
*"se um rótulo candidato separa 5 de 24 ou apenas 5 de 31"*, o bloco 4 da saída computa
`separa_tambem_nas_36`, e a linha 749 da entrega fixa a leitura em *"os três separam 5 de 31, não
apenas 5 de 24"*. Sob a leitura do próprio documento, o título afirma o contrário do que a seção
mede.

**A rival que tentei construir contra o veredito, e que também não se sustentou.** Se a leitura de
`L` restrita a censo `≤ 13` (linha 5 da tabela de §8) fosse legítima, a condição 2 sairia
satisfeita (`3,200e-4`) **e** a barra não seria degenerada (`n_real = 1`, 38 alvos), e as três
condições de §1 seriam satisfeitas por um teste capaz de reprovar — o que empurraria para
`passou`. Não sobrevive, e a razão é a que a entrega dá: o limiar `13` é o censo **do próprio
rótulo achado**, logo é redução pós-medição, exatamente o vício que `OP-235` nomeia. As pernas 2
(`L` declaradamente incompleto, §3.1) e 3 (contagem pura) fecham o resto.

## O que não caiu

Reproduzi a entrega inteira e **nenhum número está errado**, pela sexta vez. Especificamente:

- **a medição reproduz e os pinos batem.** `node outbox/codigo/analise.js` em `node v26.7.0`,
  exit 0, `diff` **vazio** contra a saída congelada, `grep -c FALHA` = 0; `sha256` do script
  `8264a0f791d8…` e da saída `67acced16292…`, os dois idênticos ao que §0.1 publica;
- **o ground truth apareceu no output** (linha 16 e linha 377, `ground_truth_ok=true`), com as 10
  verificações do §2 da entrega contra valor congelado, e a checagem de constância de rótulo
  dentro da órbita (31 rótulos × todos os membros das 29, zero variações);
- **os dois consertos da 6ª passagem entraram e conferi os dois.** §5.3 recebeu a errata datada ao
  lado do registro de 08/set, sem reescrever o registro; e a perna 1 do tripé recebeu o escopo
  ("propriedade da leitura literal e de mais nenhuma") no próprio enunciado, com a medição nova da
  linha 377 (`n_real_estrato1=30 n_real_estrato2=3`) fechando o mecanismo. Os achados 1 e 2 de
  `RC-T-077-r5` estão **caídos** no texto atual;
- **o gate de tautologia (§3 do meu papel) não se aplica, e a entrega faz o equivalente por conta
  própria.** Não há fórmula fechada subindo a R2+ aqui; e o argumento de circularidade do estrato
  1 — `T_O` separa o conjunto que `T_O` define — é exatamente a leitura que o gate existe para
  forçar, feita antes de eu chegar, com §7 recusando explicitamente tratar o `1,095e-4` do estrato
  1 como evidência por causa de `R-13`;
- **a pergunta 10 (seleção de fontes) não derruba nada, e conferi exclusão por exclusão.** As 12
  exclusões de `bundle/prova-contexto.md` e as 10 referências não resolvidas: as 8 tabelas CSV de
  T-053 e o `gate_orbitas_s1_311.js` entram **verbatim** nos blocos (A)-(H), (I), (L), (M), logo
  não são exclusão de conteúdo; `verifica.js` de T-075 fica fora, e conferi no `resultado.md`
  congelado de T-075 que as anomalias A2 e A3 de lá são leitura das colunas `|O|` e `grau` do CSV,
  não reimplementação — o que **sustenta**, e não contraria, a retratação de §8 item 1 ("mesma
  implementação congelada", não "medição independente"); os 20 `hist_sinais_p*.csv` (≈5 MB) são
  indexados por `(p, mask)` e poderiam, em princípio, render uma família nova de rótulos por
  órbita, mas caem na lacuna **(c)** que §3.1 declara ("qualquer rótulo que dependa de dado fora do
  bundle") e a direção é conservadora: mais rótulos só poderiam enfraquecer uma afirmação de
  exaustão que a entrega **não faz**. Nenhuma exclusão mediria o mesmo objeto por outro caminho;
- **`L` não é declarado completo**, e §3.1 nomeia as três lacunas, inclusive a (b), que é a
  vizinhança exata do único rótulo estrutural que separa. Isso é o oposto de uma afirmação de
  ineditismo, e é o que impede tanto `passou` quanto o disparo do critério de morte;
- **A1 e A2 conferem.** `representante` é injetivo nas 29, logo o antecedente do critério de morte
  é falso para todo subconjunto de tamanho 5 — não só para este; e `|Stab| = 48/|O|` é o mesmo
  eixo de `|O|` reescrito, com `E-tamanho` e `E-stabOrdem` em censo `9` e taxa `7,579e-5`
  idênticos, o que recomputei do zero;
- **as 7 propostas estão decididas** (5 por `agente-3`, 2 por `sub-agente-2-k`) e `propostas.md`
  segue no digest `e71765e641e5…`. Não há `PROPOSTAS_PENDENTES` e não há nada para eu confirmar ou
  recusar nesta rodada;
- **nada foi promovido.** Nenhum claim, nenhuma escrita fora da `outbox/`, `fontes-legadas/`
  intocada, veredito `inconclusivo` e rigor R2 declarado — e R2 é o teto certo: uma configuração,
  uma escala, dado congelado, sem quantidade nova de `p` calculada.

**O que segue vivo dos pareceres anteriores, e não fecho nenhum deles.** `RC-T-077-r2` achado 4
(§10 continua sem mencionar `OP-636` ao registrar a proposta 7 — conferi, e continua);
`RC-T-077-r3` achado 3 e `RC-T-077-r5` achado 3 (o limiar de "pequena" segue sem ser fixado por
fonte nenhuma, e a coluna `condição 2` e o placar seguem publicados sem a declaração ao lado).
`RC-T-077-r4` tem os achados 2 e 3 caídos. Nenhum dos cinco é `bloqueante`.

## Oportunidades

- **`OP-708`** (`defeito`, `residuo-de-conserto`, `papel_alvo: revisor-critico`), criada nesta
  rodada: a varredura de completude de uma volta de conserto é ancorada na **família de defeito
  que a devolução anterior nomeou**, e não no documento — por isso a contradição do achado 1
  sobreviveu a 6 passagens, 5 pareceres e 4 devoluções formais sem ser nomeada uma vez. Busca de
  duplicata registrada no corpo, contra `OP-616`, `OP-619`, `OP-587`, `OP-653`, `OP-686` e
  `OP-662`;
- **não abro oportunidade para o achado 2.** O lado do instrumento — a ambiguidade da condição 2 e
  o limiar não declarado — já é `OP-653` e `OP-686`, as duas `aberta`; o lado desta entrega é
  contagem de linhas de tabela, alcançável dentro da própria `outbox/`;
- **`OP-662`** segue `aberta` e continua correta: `bundle/instrucoes.md` se contradiz sobre a linha
  de `R-13` (74 diz 233, 162 e 165 dizem 232) e o prefixo `legacy/` que ela usa não existe mais no
  disco. A entrega já consertou o lado dela em §7, e o lado do bundle não é conserto do executor.

## Anexo — como reproduzir este parecer

De `research/tarefas/T-077/`:

- **reprodução e pinos:** `node outbox/codigo/analise.js > /tmp/s.txt` e
  `diff outbox/tabelas/saida_analise.txt /tmp/s.txt` (vazio); `grep -c FALHA` sobre a saída
  congelada devolve `0`; `sha256sum` de `outbox/codigo/analise.js`,
  `outbox/tabelas/saida_analise.txt` e `outbox/resultado.md` devolve, respectivamente,
  `8264a0f791d861365a8e5b6f25d6274e3046a67ad3c20598991e7c393ba33b22`,
  `67acced16292a54c70f5d22b85ae33c1c7e94ed55dc88c106589d2834664f9af` e
  `787e62242404212bc3fcc3279895011e73450e5c6122dc16fce9f5a8c3054b9f`;
- **achado 1, o título contra o corpo:** `awk 'NR==744||NR==749' outbox/resultado.md`; as três
  linhas `separa_tambem_nas_36` do bloco 4 da saída congelada; e
  `grep -rl "separa 5 de 31\|estrato 2 separa" eventos/ ../../revisoes/`, que devolve **vazio**;
- **achado 1, recontagem própria das 36:** agrupar as duas tabelas do bloco 5 (as 29 e as 7
  extras), separar a família B das outras 31 e testar disjunção do conjunto de valores por coluna
  — `rep`, `perfilLocalCanon` e `ordensStab` devolvem `true`; `stabOrdem` e `tam` devolvem `false`.
  Nenhuma linha do módulo é usada: só o texto da saída congelada;
- **achado 2:** `awk 'NR==824||NR==844||NR==850||NR==855' outbox/resultado.md` e
  `awk 'NR==191||NR==248' outbox/tabelas/saida_analise.txt`; e a aritmética
  `4592/118755 = 0,038672`, `83/2000 = 0,0415`, `|diferença| / √(0,0387·0,9613/2000) = 0,65`.
