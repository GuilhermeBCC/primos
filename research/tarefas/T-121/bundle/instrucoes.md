---
id: bundle:c8d42191-bdfe-496c-9517-d37243e5b128:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:c8d42191-bdfe-496c-9517-d37243e5b128
---

# Instrucoes

Proposta pelo executor de T-117, confirmada por `agente-2` em 2026-08-27. Conferi nesta
montagem, por igualdade de string e sem truncamento (`OP-138`), que o `objetivo` (430
caracteres) e o `criterio_de_morte` (641 caracteres) de `tarefa.md` sao IDENTICOS aos campos
`objetivo` e `morte` do bloco de proposta de `PROP-T-117`; que a `classe: plataforma` e o
`papel: agente-cientifico` foram carregados da proposta (`OP-443`); e que o `porque` integral da
proposta (1.081 caracteres) esta reproduzido dentro do campo `Instrucoes` de `tarefa.md` (1.914
caracteres), sem corte. As duas fontes estao congeladas neste bundle e a conferencia e
refazivel.

**O titulo de `tarefa.md` esta truncado e o inteiro e este.** A proposta pede 171 caracteres; a
tarefa nasceu com os 120 primeiros, cortados no meio da palavra e sem marca, terminando em
`"... e pr"`. O titulo completo e:

> localizar o minimo da curva de inadmissibilidade entre 40 e 160 h e decidir se o mergulho
> abaixo do piso de sorteio e propriedade da serie ou de `ordenar` com `Q` negativo

O que o corte apagou e exatamente a disjuncao que nomeia as duas hipoteses concorrentes. Ver
"Defeito encontrado nesta montagem" item 1: o defeito de codigo ja foi consertado e este bundle
nao o reabre; o que a montagem faz e devolver ao executor a metade perdida, para que o
pre-registro nao herde um objeto pela metade.

### ESTA TAREFA TEM METADE DA RESPOSTA JA MEDIDA POR OUTRO ATOR, E VOCE TEM DE SABER DISSO ANTES DE MEDIR

Nao ha contaminacao maior nesta montagem, e ela nao esta em prosa vaga — esta em numeros, e vem
de dentro do bundle.

`RC-T-117`, o parecer `maior` e `aberta` contra `RES-T-117`, construiu na secao "Explicacao
rival" **tres** ordenacoes sobre o instrumento congelado, com as mesmas 4.000 seeds e o mesmo
M1, e publicou a tabela de duas delas na escada de razao 2:

| `A` (h) | 20 | 40 | 80 | 160 | 320 | 640 | 1.280 |
|---|--:|--:|--:|--:|--:|--:|--:|
| `V0` congelado | 0,6935 | 0,4005 | 0,2025 | 0,2090 | 0,2318 | 0,2420 | 0,2552 |
| `V1` condicional | 0,6935 | 0,4005 | 0,2022 | 0,2024 | 0,2227 | 0,2343 | 0,2505 |

O proprio parecer diz, textualmente, o que isso significa para voce: *"`T-121`, criada nesta
rodada a partir da proposta 1, herda essa medicao e deve trata-la como o que e: uma medicao
**nao pre-registrada** do revisor, que informa o desenho e nao substitui o pre-registro dela."*

**Mas as tres ordenacoes do parecer nao sao a sua, e a diferenca e o objeto desta tarefa.** O
parecer define `V1` = descarta todo `W` com `P25 <= 0`, e `V2` = descarta so o regime
`P25 < 0 <= P75`. A sua tarefa pede a variante que descarta **os candidatos com `Q <= 0`**. Pelos
rotulos que `RES-T-117` fixa na secao 1.4 e usa na tabela da secao 5, `Q <= 0` e **exatamente** o
regime `P25 < 0 <= P75` — a coluna que aquela tabela chama de `fim`. Logo:

- **a sua variante e `V2`, nao `V1`**;
- **`V1` esta publicado por degrau; `V2` nao esta.** O parecer afirma apenas que `A* = 40 h` vale
  nas tres, e a tabela dele nao traz a linha de `V2`. Conferi o arquivo `.log.md` do parecer: os
  numeros de `V2` nao estao la tampouco. Ver "Referencias nao resolvidas" item 1;
- portanto **a remedicao da variante que a sua tarefa pede continua nao medida em publico**, e
  nao e replicacao disfarcada. O que esta medido, e alcanca voce, e `V1` — uma variante
  **diferente e mais agressiva**, que tambem descarta o regime `P25 < P75 < 0`, cujo `Q` e
  positivo e esta em `(0; 1]`.

**A consequencia aritmetica disso e a sua primeira predicao obrigatoria, e ela e severa.** O
parecer deduz, para `V1`: *"`P25 > 0` implica `Q >= 1`, e todo `Q` do regime do meio esta em
`(0; 1]` — logo, enquanto existir um `W` com `P25 > 0`, o argmax e o mesmo com ou sem descarte"*.
Para a **sua** `V2` a deducao e ainda mais apertada, e ela e de duas linhas: `ordenar` ordena por
`Q` decrescente; todo candidato com `Q <= 0` fica atras de qualquer candidato com `Q > 0`; logo
remover os candidatos com `Q <= 0` so pode mudar `ordem[0]` nas seeds em que **todos os sete
`W`** caem em `Q <= 0` ou em `Q === null`. **Em qualquer outra seed, `V0` e `V2` devolvem o mesmo
argmax por construcao, e "o mergulho sobreviveu" nao e evidencia de nada.**

Isto e `OP-118` na forma exata em que ela foi medida (*"nulo entra como controle sem que ninguem
meca o poder dele contra os candidatos que deveria testar"*), aplicada a esta tarefa: se voce
reportar "a variante nao mudou o mergulho" sem medir em quantas seeds ela **podia** mudar,
reportou um controle de poder desconhecido, e o numero sai bonito sem ter testado nada.

**Voce nao vai deduzir esse poder: voce vai medi-lo, e o instrumento ja o entrega de graca.** Em
`fracao`, `argmaxHist` recebe a chave `null` sempre que `ordem` sai vazia (`const arg =
ordem.length ? ordem[0] : null`). Sob `V2`, a contagem de `null` por degrau **e** o numero de
seeds em que `V0` e `V2` podem divergir. Reporte-a por degrau, com o denominador de 4.000,
**antes** de interpretar qualquer comparacao entre as duas linhas. Se ela for zero num degrau, a
variante tem poder zero naquele degrau e a linha "sobreviveu" ali nao carrega informacao — diga
isso com essas letras.

### O referencial de `0,2507` que o seu proprio titulo carrega ja foi derrubado

`tarefa.md` chama `0,2507` de *piso de sorteio* — herdado de `RES-T-115` e de `RES-T-117`. O
achado 1 de `RC-T-117`, encaminhado como `OP-500` (as duas fontes estao congeladas aqui), mede
que `0,2507` **nao e piso nem saturacao**: estendida com o instrumento congelado, `f19` assintota
em `0,2625` perto de `1e8 h`, e `1.000 h` esta na subida, `1,5` erros binomiais abaixo do limite.
A curva tem **os dois**, um minimo interior e uma assintota, separados por cinco ordens de
grandeza.

Tres consequencias para voce, e nenhuma delas muda a sua medicao:

1. **nao escreva `piso de sorteio`.** Onde precisar do referencial, escreva `o valor de C-sat em
   1.000 h` (`0,2507` em `S19`, `0,2632` em `S20`), e onde precisar do limite, escreva `a
   assintota medida por RC-T-117` — declarando que ela e **medicao do revisor, nao sua**, e que
   voce nao a reproduziu. `RES-T-117` ja fez essa distincao na secao 7.1 e voce a herda;
2. **o mergulho e mais fundo do que o numero do seu criterio de morte sugere.** Contra `0,2507`
   sao `0,0482`; contra a assintota sao `0,0600`. Isto **fortalece** a anomalia e nao a
   enfraquece;
3. **o criterio de morte nao muda por causa disso.** Ele nao usa `0,2507`: usa `0,2025` (o minimo
   observado) e `0,0178` (a incerteza de conjunto de seeds). Os dois continuam validos e os dois
   estao congelados aqui, o primeiro em `RES-T-117` secao 3 e o segundo em `RES-T-117` secao 4.3
   e em `OP-499`. `RC-T-117` **aceitou** esta tarefa apesar do nome, e disse por que: *"a pergunta
   de fundo — onde esta o minimo, e ele e da serie ou da ordenacao — continua bem posta, e recusar
   tarefa boa por causa de um nome seria transformar discordancia de vocabulario em bloqueio"*.

### 1. CONTEXTO

Use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao use rede. **Nao
leia a cadeia de eventos viva** de `research/tarefas/*/eventos/`: a entrada unica do replay e
`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`,
`sha256 af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 57.505 B, 1.296
linhas, 114 tarefas, congelada em `2026-08-26T14:05:36.457Z`, e o seu programa tem de conferir
esse `sha256` antes de qualquer conta. A viva ja andou desde entao, inclusive com os eventos
desta propria tarefa; le-la mudaria o objeto e tornaria impossivel reproduzir os degraus de
`40`, `80` e `160 h` de T-117, que sao o seu ground truth mais forte. Se faltar fonte, devolva
com ponto-alvo (papel, secao 9): a falta e falha desta montagem.

### 2. EDICAO AUTORIZADA

NENHUMA fora da `outbox/`. Esta tarefa **mede**. Ela nao edita `RES-T-117`, `RES-T-115` nem
`RES-T-114`; nao resolve, nao retira e nao julga `RC-T-117`, `RC-T-115` nem `RC-T-114`; nao
fecha `OP-499` nem `OP-500`; nao toca `research/governanca/`; e nao escreve em `legacy/` (a raiz
legada, chamada `obsidian/` ate 2026-08-18).

E nao muda `C2`, `Q`, `C3`, `janelaRecenteDias`, `quantil7`, `calcularQ`, o desempate por `W`
menor, `perturbar`, `SEEDS_POR_BLOCO`, `BLOCOS`, nem o conjunto de seeds. **Em particular NAO
imponha piso em `P25`**: `RES-T-115` secao 4.2 declara que o `calcularQ` congelado foi usado como
esta e que nenhum piso foi imposto, e impor um agora mudaria o objeto e destruiria a comparacao
com os tres degraus herdados. A **unica** mudanca de comportamento autorizada nesta tarefa e a
variante de `ordenar` descrita no item 5.

Os consertos que `RC-T-117` prescreve para `RES-T-117` (achados 2 e 3) sao do executor de T-117
pela devolucao, **nao seus**.

### 3. EXECUCAO — o instrumento e o de T-117, e voce copia dele

O instrumento e `medir-travessia.js` de T-117, congelado neste bundle (`COD-T-117`,
`sha256 ad57efb225ef7f1c192261ce5dcac0fb0f8cfdcac71bf857f864a62ee4d7d997`, 51.913 B). Ele nao e
carregavel como modulo — nao exporta nada e chama `main()` no topo de nivel (`OP-482`, aberta,
`papel_alvo: diretor`; **nao abra duplicata**). Copie dele, VERBATIM e declarando quais
declaracoes, e troque APENAS o que esta tarefa manda trocar.

**Reimplementar do zero seria errado aqui, e a razao e metodologica:** T-121 refina a escada de
T-117 entre dois degraus que T-117 ja mediu, e uma reimplementacao confundiria *"o degrau novo
mudou a fracao"* com *"a minha implementacao difere da dela"*.

`COD-T-117` le **cinco** arquivos em disco, por caminho relativo ao bundle, e confere o `sha256`
dos cinco. Os cinco estao congelados neste bundle **nos mesmos caminhos relativos**, para que a
cadeia de conferencia atravesse inteira:

- `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`
- `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/medicao.txt`
- `bundle/arquivos/research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js`
- `bundle/arquivos/research/tarefas/T-115/outbox/codigo/perturbar-argmax.js`
- `bundle/arquivos/research/tarefas/T-115/outbox/tabelas/medicao.txt`

O seu programa mora em `research/tarefas/T-121/outbox/codigo/`, e `path.resolve(__dirname, "..",
"..", "bundle")` resolve para `research/tarefas/T-121/bundle`. Confira isso em vez de supor.

**Proveniencia por Git, se voce a produzir, nao passa por shell** (papel, secao 6.5): use
`execFileSync("git", [...])`, nunca `execSync("git ...")` com acento circunflexo dentro, porque
no Windows o `cmd.exe` o consome como escape e fabrica um "antes" identico ao "depois".

### 4. A ESCADA — fechada agora, e o ponto flutuante importa

`A_k = 40 * 2 ** (k / 2)`, para `k = 0, 1, 2, 3, 4`. **Cinco degraus, e a escada esta FECHADA
aqui.** Nao acrescente degrau depois de ver numero: foi por recusar isso que T-117 criou esta
tarefa em vez de esticar a propria escada, e acrescentar agora seria escolher o instrumento
vendo o teste.

| `k` | `A_k` (h) | razao para o quantum de `0,1 h` | ja medido por T-117 na razao 2 |
|--:|--:|--:|:-:|
| 0 | 40 | 400x | sim — `f19 = 0,4005` |
| 1 | 56,568542494923804 | 565,7x | **nao** |
| 2 | 80 | 800x | sim — `f19 = 0,2025` |
| 3 | 113,13708498984761 | 1.131,4x | **nao** |
| 4 | 160 | 1.600x | sim — `f19 = 0,2090` |

**Escreva a escada como `40 * 2 ** (k / 2)` e nao como `40 * Math.SQRT2 ** k`.** Medi as duas: a
segunda devolve `80.00000000000001` em `k = 2` e `160.00000000000003` em `k = 4`, e a primeira
devolve `80` e `160` exatos. Isso nao e cosmetica — e o que transforma a reproducao dos tres
degraus herdados em teste **exato** em vez de aproximado. Os dois degraus novos coincidem nas
duas formas ate a ultima casa em `k = 1` e diferem na ultima em `k = 3`
(`...984761` contra `...984764`); use a primeira forma nos cinco, para que a regra seja uma so.

### 5. A VARIANTE — uma linha, e ela esta escrita aqui

Meca a escada inteira **duas vezes**, com tudo o mais identico:

- **`V0`** — `ordenar` congelado, verbatim de `COD-T-117` linhas 152-156;
- **`V2`** — identico, mais o descarte dos candidatos com `Q <= 0`:

```
function ordenarV2(qPorW) {
  return GRADE_W
    .filter((w) => qPorW[w].Q !== null && qPorW[w].Q > 0)
    .sort((a, b) => (qPorW[b].Q - qPorW[a].Q) || (a - b));
}
```

Declare, e confira no output, estas quatro propriedades da variante, que a montagem afirma e
voce mede:

1. `Q === Infinity` (o caso `P25 === 0`) **passa** o filtro `Q > 0`, e portanto continua no topo.
   T-117 mediu `P25 = 0` **zero vezes** nos sete degraus; se aparecer aqui, e anomalia e a secao
   7 do papel manda reportar antes de interpretar;
2. `Q === null` (o caso `m = 0`) continua descartado nas duas, como em `V0`;
3. o filtro remove exatamente o regime `P25 < 0 <= P75`, e **nao** remove `P25 < P75 < 0`, cujo
   `Q` esta em `(0; 1]`. Confira isso contando os regimes, nao lendo o codigo;
4. `ordem` pode sair **vazia** sob `V2` em seeds em que `V0` a devolvia com sete elementos. Nesse
   caso `fracao` ja atribui `arg = null`, que **nao** conta como inadmissivel e **fica** no
   denominador de 4.000.

**Por causa do item 4, reporte as duas formas de denominador**, como `RC-T-117` fez: `f19` sobre
todas as 4.000 seeds, e `f19` sobre as seeds com argmax definido. Diga qual das duas governa a
leitura do criterio de morte **antes** de ver os numeros — e a pre-registrada e a **primeira**,
todas as 4.000 seeds, porque e a definicao com que `0,2025` e `0,0178` foram medidos e o
criterio os cita.

### 6. CONTROLES E GROUND TRUTH — o programa se verifica antes de produzir

Nenhum resultado vale se qualquer nivel abaixo falhar (papel, secao 3).

- **nivel 1 — os `sha256` das cinco fontes de execucao**, conferidos em memoria antes de
  qualquer conta;
- **nivel 2 — a verbatimidade**, pelas funcoes que `COD-T-117` ja traz (`conferirVerbatim` contra
  `COD-T-114`, `conferirVerbatim115` contra `COD-T-115`). Elas **medem** e imprimem quantas
  declaracoes o extrator consegue fechar, em vez de afirmar. Herde esse habito e nao o troque
  por uma afirmacao;
- **nivel 3 — a saida nao perturbada** e os niveis de ground truth de `COD-T-114` contra
  `MED-T-114`;
- **nivel 4 — os nove degraus, C-zero e C-sat de `MED-T-115`**;
- **nivel 5, e este e o seu, e e o mais forte que voce tem — os tres degraus compartilhados.**
  Sob `V0`, `k = 0, 2, 4` tem de devolver `0,4005`, `0,2025` e `0,2090`, **ate o ultimo
  algarismo publicado**, contra `RES-T-117` secao 3 e contra `MED-T-117`, que estao congelados
  aqui. Falhou qualquer um dos tres, **nenhum numero da sua execucao vale** e a causa e sua, nao
  da amplitude: os tres usam as mesmas seeds, o mesmo M1 e o mesmo instrumento. Este e o teste
  que separa "o degrau novo mudou a fracao" de "a minha copia divergiu".

Controles herdados que voce **tambem** roda, porque sao baratos e ancoram a escada nova:
**C-zero** (amplitude `0`, tem de dar `1,000000`) e **C-sat** (amplitude `1.000 h`, tem de dar
`0,2507` em `S19`). Os dois valores estao em `MED-T-115` e em `RES-T-117` secao 4.

**C-seed e obrigatorio nos degraus NOVOS.** `medirBlocosDesloc(..., 4000)` ja existe em
`COD-T-117` e ja foi conferida contra `medirBlocos` com deslocamento `0`. Rode-a em `k = 1` e
`k = 3`, nas duas ordenacoes, porque o criterio de morte inteiro depende de comparar um degrau
novo contra `0,0178`, que e **exatamente** a maior divergencia entre conjuntos de seeds que
`RES-T-117` secao 4.3 mediu. Comparar um numero contra a incerteza dele sem medir a incerteza no
ponto novo seria usar o desvio de outro degrau como se fosse deste.

Os controles do papel secao 4 que **nao** se aplicam, e diga isso em vez de omitir: shuffle,
jitter `sigma = 0,1` e sensibilidade a binning nao se aplicam, porque nao ha medicao de
dependencia nesta tarefa — nem correlacao, nem informacao mutua, nem `R2`, nem qui-quadrado. O
piso de 20 seeds para dado simulado esta cumprido com folga (20 blocos de 200 = 4.000 por
celula, com `<theta> +/- sigma`, min e max sobre os blocos); registre a ressalva do proprio
papel, que com `M` realizacoes o percentil extremo resolvivel e `1 - 1/M`, e registre tambem que
**os 4.000 sorteios nao sao 4.000 realizacoes do fenomeno** — sao 4.000 sorteios sobre uma unica
serie `s`, que e uma unica realizacao da fila.

### 7. O CRITERIO DE MORTE, LIDO OPERACIONALMENTE ANTES DE VOCE MEDIR

O criterio tem **duas** condicoes e elas sao conjuntivas: a tarefa **falha** se as duas
valerem, e nao falha se qualquer uma delas nao valer. A montagem fixa agora a regra de leitura,
porque escolhe-la depois de ver o numero e o vicio que este documento existe para impedir.

- **condicao A — "na variante o mergulho sobrevive com profundidade igual a da escada original
  dentro de `0,0178`".** Leitura que governa, e ela e a **literal**: seja `minV2` o menor `f19`
  entre os cinco degraus sob `V2`, com o denominador de 4.000 seeds. A condicao A vale se
  `|minV2 - 0,2025| <= 0,0178`, onde `0,2025` e o minimo publicado da escada original de razao 2
  (`RES-T-117` secao 3). Reporte **tambem**, como secundaria e nomeada como secundaria, a
  comparacao equivalente contra o minimo da sua propria escada sob `V0` — mas a literal governa,
  e ela esta fixada aqui antes da primeira conta;
- **condicao B — "na escada de razao raiz de 2 nenhum degrau fica abaixo de `0,2025` por mais
  que essa mesma incerteza".** Isto e: nenhum degrau com `f19 < 0,2025 - 0,0178 = 0,1847`. A
  montagem fixa que **B e julgada sobre `V0`**, a ordenacao congelada, porque `V0` e o
  instrumento e `V2` e o tratamento; deixar uma variante resgatar a tarefa seria decidir o
  veredito pela convencao em teste. Reporte `V2` ao lado, e nomeie-a como secundaria.

**Voce ja pode ver, do que esta congelado neste bundle, que a condicao A tem chance alta de
valer** — `V1`, a variante mais agressiva, mede `0,2022` em `80 h` contra `0,2025`, uma
diferenca de `0,0003`, e a deducao de duas linhas da secao de contaminacao acima diz que `V2`
diverge de `V0` em menos seeds ainda. **Entao o veredito desta tarefa quase certamente depende so
da condicao B**, isto e, dos dois degraus novos `k = 1` e `k = 3`. Escreva a sua predicao
sabendo disso, e escreva que ela e informada e nao cega.

Isso **nao** torna a condicao A dispensavel nem o criterio infalseavel: A e B sao medidas, nao
assumidas, e B pode cair dos dois lados. Mas o pre-registro tem de dizer onde esta o risco, e ele
esta em B.

### 8. HIPOTESE, PREDICAO E RIGOR — escritos antes do primeiro numero

Escreva, na secao 1 da entrega e antes de qualquer conta: hipotese na forma *se X, entao Y,
porque Z*; predicao numerica para os cinco degraus nas duas ordenacoes, com intervalo e nao com
ponto solto; criterio de sucesso; o criterio de morte reproduzido do item 7 com a regra de
leitura; e o rigor pretendido, R0 a R4. Declare a contaminacao desta montagem **com os numeros**,
como as secoes acima a declaram para voce, e nao em prosa vaga. Congele o pre-registro por uma
receita de hash conferivel — e, pelo achado 2 de `RC-T-117`, **mantenha qualquer nota posterior
ABAIXO da sentinela**, para que a receita continue reproduzindo o valor publicado.

### 9. LICOES DE METODO DO LEGADO QUE MORDEM AQUI, com o ID que as sustenta

Do ledger de retratacoes, lido integralmente nesta montagem (ver "Portao de precedencia"), quatro
alcancam esta tarefa e nenhuma delas e sobre o objeto dela:

- **`R-05`** (*"Coord. Multiplicativas I.M. 67x — 99,8 por cento artefato de discretizacao"*): o
  fenomeno que voce mede vive **dentro** de um arredondamento — `horas()` com quantum de `0,1 h`.
  Um minimo interior pode ser artefato de discretizacao. Voce nao pode excluir isso deste bundle,
  e a entrega tem de dizer que nao pode, em vez de deixar a duvida implicita;
- **`R-01`** (*"delta maior que 0 e vies de selecao"*, retratado porque *"o vies e `floor()` mais
  `p` impar"*): a estrutura e a mesma pergunta desta tarefa — o efeito e do objeto ou da funcao
  que o ordena. A retratacao alerta que a resposta *"e da funcao"* e a mais facil de acertar por
  engano;
- **`R-08`** (*"drift mais confirmation bias"*): voce ja sabe onde T-117 viu o minimo e vai medir
  dois degraus ao redor dele. Pre-registre a predicao **antes**, e nao ajuste a leitura depois;
- **`R-13`** (*"5 predicoes cegas out-of-sample com erro zero nao pegam erro semantico"*): a mais
  perigosa aqui. `V0` e `V2` podem coincidir em todos os degraus com erro zero e isso **nao**
  significa que a atribuicao foi decidida — significa, possivelmente, que a variante nao tinha
  poder. E por isso que o item da contaminacao acima obriga a contagem de `null`.

### 10. SAIDA

`outbox/resultado.md` (obrigatoria); `outbox/propostas.md`, `outbox/codigo/*.js` e
`outbox/tabelas/*.txt`, `*.csv`, `*.json` (opcionais e autorizadas). O caminho valido da entrega
e `research/tarefas/T-121/outbox/`, e **NAO** `bundle/outbox/`, que contem apenas o `MANIFESTO.md`
da allowlist — `OP-179` mede que as duas ferramentas do fluxo ensinam caminhos diferentes, e o
executor de T-072 caiu nisso.

Todo numero cita a sua fonte (papel, secao 6): o script que o gera e a quantidade exata que
representa. Nunca escreva valor absoluto com o simbolo de porcentagem. Se a razao entre dois
tempos aparecer numa tabela, ela tem de ser recomputavel dos tempos com os mesmos algarismos.

Feche respondendo se a estrutura abstrata deste resultado se aplica a outra frente (papel, secao
8), com `sim` ou `nao`. Nao promova claim, nao integre a propria entrega e nao confirme as
proprias propostas.

### 11. FONTES SOB PARECER, DECLARADAS (`OP-336`, `OP-367`)

`CADEIA-T-114`, `MED-T-114` e `COD-T-114` vem de `T-114`, `concluida`; `COD-T-115`, `MED-T-115`
e `RES-T-115` vem de `T-115`, `concluida`; `COD-T-117`, `MED-T-117`, `RES-T-117` e `PROP-T-117`
vem de `T-117`, `concluida`. Logo os dez artefatos sao imutaveis e atravessam a porta
`artefatoOutboxConcluida` sem declaracao de `origem_estado`.

**Mas tarefa concluida nao fecha parecer, e os tres pareceres desta linhagem estao `aberta`:**

- **`RC-T-117`** (`maior`, `aberta`, contra `RES-T-117`) — o mais importante deste bundle depois
  do instrumento. Achado 1: o referencial de `0,2507` cai, a assintota e `0,2625`, o mergulho
  fica mais fundo. Achado 2: a receita de conferencia do pre-registro de T-117 nao reproduz o
  hash publicado porque uma nota entrou acima da sentinela — voce nao repete esse erro (item 8).
  Achado 3: um par nao consecutivo chamado de consecutivo no refinamento. A secao "Explicacao
  rival" traz as tres ordenacoes e a tabela de `V0` e `V1`. **Nenhum dos tres achados derruba
  `A* = 40 h` nem os degraus de `40`, `80` e `160 h`**, que sao o seu ground truth: o proprio
  parecer os lista em "O que nao caiu";
- **`RC-T-115`** (`maior`, `aberta`, contra `RES-T-115`) — achado 1: a `0,05 h` o argmax e
  forcado por aritmetica de intervalo, e as 4.000 seeds daquele degrau nao carregam evidencia.
  **Isso nao morde a sua escada:** o mesmo parecer declara que *"a escada acima de `0,5 h` e
  C-sat continuam genuinamente amostrais"*, os seus cinco degraus vivem em `>= 40 h`, e
  `RES-T-117` secao 2.3 ja mediu a cota inerte nos sete degraus de razao 2. `COD-T-117` traz
  `limiteIntervalo` e `guardiaForcado` prontas: **rode-as nos cinco degraus** e demonstre a
  inercia em vez de a assumir — foi por demonstrar isso que o criterio de morte de T-117 pode
  disparar, ao contrario do de T-115;
- **`RC-T-114`** (`maior`, `aberta`, contra `RES-T-114`) — **nao congelado neste bundle**, e a
  razao esta nas Exclusoes. O que voce precisa dele e uma frase, e ela esta aqui: o achado 1 mede
  que o episodio positivo de `S19`/`S20` e a recuperacao de uma parada de `64,04 h` da propria
  agenda, e nao a inundacao de fila que `RES-T-114` declara. Localizar o minimo **nao** responde
  a isso e **nao** o enfraquece; a sua classificacao tem de dizer isso, como a de T-117 disse.

### 12. OPORTUNIDADES ABERTAS QUE ALCANCAM ESTA ORDEM — nao abra duplicata de nenhuma

Congeladas integrais neste bundle porque os seus numeros entram na sua medicao: **`OP-499`** (a
incerteza de conjunto de seeds de `0,01` a `0,02`, contra os `0,008` do erro binomial; e dela que
sai o `0,0178` do seu criterio de morte) e **`OP-500`** (o referencial de `0,2507`).

Resumidas aqui, com o numero e o que fazer a respeito, e **nao** congeladas — o que fazer e, em
todas, **nao abrir duplicata**: `OP-118` (nulo sem poder medido — ja incorporada como exigencia
no item 5 e na contaminacao), `OP-138` (truncamento de campo de proposta — a conferencia ja esta
feita no topo), `OP-143` (`bundle/papel.md` e ponteiro — por isso o papel integral e fonte),
`OP-179` (caminho da outbox — item 10), `OP-336` e `OP-367` (fonte sob parecer e exclusao
silenciosa — item 11 e as Exclusoes), `OP-443` (classe carregada da proposta — conferida no
topo), `OP-445` (`artefatoOutboxConcluida` recusa artefato de tarefa nao concluida — por isso
`replay.js` de T-106 esta fora), `OP-482` (`COD-T-117` nao e modulo — item 3), `OP-483` (ler o
`medicao.txt` e nao a tabela da entrega — por isso `MED-T-115` e `MED-T-117` estao congelados).

### Fim das instrucoes

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
