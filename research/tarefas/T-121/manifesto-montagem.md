---
id: montagem:T-121:f93d4605-8126-4647-816d-57c1f235c85f
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-27
atualizado_em: 2026-08-27
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-121
papel: agente-cientifico
tarefa_sha256: 855673653ddd2045912543b03a45a42a1289b1bf62e821f8fd4fc4701e3bd2b6
tarefa_contrato_sha256: b7dfb6a6c1adc6c54cd13691be041e1c9fbf8e68d9338bb661071a229d2f67dc
outbox: [resultado.md]
outbox_opcional: [codigo/*.js, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.txt]
---

# Plano de contexto minimo — T-121

## Instrucoes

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

## Portao de precedencia

Busquei por **constante e termo tecnico exato**, nao por tema, nas duas fontes do portao, e
declaro o resultado com o metodo, porque resultado negativo tirado de lista de termos e artefato
da lista (`OP-074`, `OP-093`).

**Termos varridos**, nas grafias unicode, ASCII e LaTeX quando aplicavel: `ordenar`, `argmax`,
`arg max`, a forma LaTeX de argmax com barra invertida, `P25`, a forma LaTeX de P subscrito 25,
`P75`, `inadmissivel` com e sem acento, `f19` e a forma LaTeX, `S19` e a forma LaTeX, `S20`,
`C2`, `C_2`, `0,2025`, `0.2025`, `0,2507`, `0.2507`, `0,0178`, `0.0178`, `sqrt(2)`, a forma
LaTeX de raiz de 2, o simbolo unicode de raiz de 2, `mergulho`, `piso de sorteio`, `quantil`,
`vazao` com e sem acento, `janelaRecente`, `C-sat`, `C-seed`, `mulberry32`, `perturbar-argmax`,
`medir-travessia` e `medir-c2`.

**Resultado: 1 ocorrencia em 38 termos**, e ela nao alcanca esta tarefa — o simbolo unicode de
raiz de 2 aparece uma vez em `REGISTRY.md` linha 128, dentro do claim `C-079` (lei dimensional
de amplificacao, `R3` resolvido a duas vezes a raiz de 2 sobre 78 primos). E constante
aritmetica num claim de teoria dos numeros, sem relacao com a razao da escada desta tarefa.

**E nao declaro o negativo apenas da lista.** Li `RETRACTIONS.md` **integralmente** (2.593 B, 13
retratacoes, `R-01` a `R-13`) e li a copia de `REGISTRY.md` secao 3 **integralmente** — as duas,
porque `OP-137` mede que elas divergem em texto em 8 das 13. Nenhuma das 13 toca o objeto desta
tarefa. Percorri tambem os cabecalhos das 9 fronteiras e os 80 claims de `REGISTRY.md`
procurando sobreposicao tematica com selecao de parametro de alarme de fluxo sob ruido: a unica
ocorrencia de `throughput` e a metrica de benchmark do motor V58 de ECDLP, e nenhuma fronteira
trata de fila, agenda, tarefa, alarme ou vazao.

**Veredito do portao: o tema nao aparece no corpus legado.** Registro que olhei, e registro que
**ausencia de precedente nao prova originalidade**. Registro tambem que o portao legado nao e a
precedencia que importa aqui, e digo qual e:

**A precedencia que importa e interna, e ela existe.** Esta tarefa nao afirma novidade contra o
corpus aritmetico; ela continua uma linhagem viva (`T-114`, `T-115`, `T-117`) cujo instrumento
esta **confirmado** e cujos numeros estao publicados. Pela regra do papel, tema que toca claim
confirmado nao e descoberta — e por isso o objeto foi escrito como **medicao**, e nao como
descoberta, em toda esta montagem. E metade dela ja foi medida por `RC-T-117`, com a distincao
`V1` contra `V2` que a secao de contaminacao das Instrucoes mede e declara. **Na divergencia
sobre o que ja foi validado, prevalece a leitura conservadora, a que nao promove**, e ela e:
`V1` esta medido e a sua `V2` nao, mas a deducao que explica `V1` alcanca `V2` com folga maior,
e a entrega nao pode apresentar um `V2` nulo como confirmacao independente de coisa nenhuma.

## Verificacao de integridade da montagem

- **propriedade resolvida antes de ler qualquer fonte.** `research/migracao/propriedade.md`
  (`sha256 cb3b4fc9c5a5dd1465aa53712e209b99f72bc20efa561ee3eb6ef45dbe49f27d`, 193.463 B) foi
  conferido por busca literal por `T-114`, `T-115`, `T-117`, `T-121`, `RES-T-11`, `RC-T-11`,
  `cadeia_congelada`, `medir-c2`, `perturbar-argmax`, `medir-travessia` e `agente-cientifico`:
  **zero linhas**. Nenhuma das quinze entidades deste bundle aparece no manifesto de
  propriedade, e as quinze vivem sob `research/`, que e nativo e nao migrado. Nao ha dual-write:
  nenhuma fonte deste bundle tem copia do lado legado. O manifesto e lido para VALIDAR a
  montagem e o `sha256` dele fica em `prova-contexto.md`; nao e fonte desta tarefa;
- **estado das tarefas produtoras conferido em disco:** `T-114`, `T-115` e `T-117` estao as tres
  `concluida`, logo os dez artefatos de outbox sao imutaveis e dispensam `origem_estado`
  (papel, secao 0.3). Nenhuma fonte deste bundle vem de tarefa em estado vivo;
- **os dois `sha256` que `RC-T-117` publica conferem em disco**, e eu os reconferi em vez de os
  citar: `medir-travessia.js` da `ad57efb2...d997` e `medicao.txt` de T-117 da `1986d8e8...266c`,
  exatamente os valores que o parecer declara ter obtido. A reproducao do parecer e portanto
  contra os mesmos bytes que este bundle congela;
- **os cinco `sha256` que `COD-T-117` confere em tempo de execucao batem com as cinco fontes
  congeladas**, conferidos casa a casa: `af09e376...` (cadeia), `22d5a540...` (`MED-T-114`),
  `1a4f5859...` (`COD-T-114`), `3cf2d859...` (`COD-T-115`), `43a7aa3d...` (`MED-T-115`). O
  programa do executor vai reconferi-los em memoria, e essa e a intencao;
- **orcamento, com as duas quantidades nomeadas porque elas sao diferentes e um leitor que
  comparasse as duas veria divergencia sem explicacao.** As **15 fontes congeladas** somam
  **378.067 B**, e essa soma e recomputavel da tabela `## Arquivos` abaixo e do proprio
  `bundle/arquivos/`. O numero que `montar-contexto.js` publica em `prova-contexto.md` como
  *"Total de bytes de origem"* e **maior**, e e ele que o limite testa: por
  `montar-contexto.js` linha 687, `totalBytes` soma as fontes **mais** `tarefa.md`, o papel, este
  manifesto e a secao `## Instrucoes` dele. As duas passam com folga larga contra o limite de
  1.000.000 B, e o valor autoritativo e o de `prova-contexto.md`, que e regenerado a cada
  `build`. Nada foi truncado e nada precisou ser.

## Contaminacao desta montagem, declarada e nao escondida

1. **Eu li `RC-T-117` inteiro, inclusive a tabela de `V0` e `V1`, antes de escrever a escada e a
   variante.** Nao ha como montar esta tarefa sem ler o parecer que a criou, e o parecer traz
   metade da resposta. A defesa nao e ter evitado o dado — e ter escrito, nas Instrucoes, **qual
   parte esta medida, qual nao esta, e onde o risco do veredito realmente mora** (item 7), em
   vez de deixar o executor descobrir e chamar de confirmacao;
2. **eu deduzi, ao montar, que `V2` diverge de `V0` em menos seeds que `V1`.** Isso e perto de
   formular conclusao enquanto se monta, que a secao 0.6 do papel proibe. Foi escrito assim mesmo,
   e por tres razoes: a deducao ja esta no bundle, dita pelo revisor para `V1`; ela e de duas
   linhas e o executor a faria; e esconde-la produziria exatamente o defeito de `OP-118`. O que a
   montagem faz com ela e **converte-la em medicao obrigatoria** — a contagem de `null` por
   degrau —, nao em conclusao. Se o executor medir uma contagem que a contraria, a deducao cai e
   isso e resultado, nao erro dele;
3. **eu escolhi a regra de leitura do criterio de morte** (item 7), entre duas leituras que o
   texto de `tarefa.md` admite, e escolhi **antes** de qualquer numero. A leitura alternativa
   esta escrita ao lado e o executor tem de reporta-la. Nao escolher teria sido pior: deixaria a
   escolha para depois do resultado;
4. **eu escolhi as fontes desta tarefa e vou executa-la.** E o que a etapa 0 custa desde
   2026-08-25. O que sustenta a honestidade da escolha nao e um segundo ator, e o registro: o
   digest congela o bundle antes da primeira conta, as Exclusoes dizem **o que se perde** e nao
   so o que ficou fora, e a pergunta 10 do `revisor-critico` le essa lista contra a conclusao.

## Defeito encontrado nesta montagem e nao silenciado

1. **O titulo de `T-121` esta truncado no meio da palavra, sem marca, e perdeu a disjuncao que
   nomeia as duas hipoteses.** Medido: a proposta pede 171 caracteres; `tarefa.md` traz os 120
   primeiros e o resto sumiu. Confirmei a origem em vez de a supor: o titulo em disco e **byte a
   byte** o corte cru de 120 caracteres, e **nao** e a saida de `tituloDeTarefa`, que devolveria
   118 caracteres terminando com reticencia. Nao e defeito vivo: `Z-018` consertou os dois
   chamadores, e o commit `68d51da2` do conserto e de `2026-08-27T07:30:22-03:00`, enquanto
   `T-121` nasceu em `2026-08-27T08:34:04Z` — **cerca de duas horas antes** do conserto. Esta
   tarefa e portanto uma das ultimas cortadas pelo caminho antigo. `Z-018` mediu oito tarefas com
   titulo de exatamente 120 caracteres e decidiu explicitamente nao tocar `T-120` (*"titulo de
   tarefa e artefato de tarefa (fila de oportunidade, nao esta)"*), encaminhando o conserto para
   uma fila onde **nenhuma oportunidade foi aberta**. Com `T-121` sao nove. Nao consertei
   `tarefa.md`: mudar o titulo mudaria `tarefa_sha256` e o contrato desta propria tarefa, e o
   papel nao me autoriza a editar fora da outbox. O que a montagem faz e devolver o titulo
   inteiro ao executor, nas Instrucoes. **Proponho a oportunidade em `outbox/propostas.md` na
   etapa 1**, porque criar oportunidade nao e deste papel (papel, secoes 9.5 e 10);
2. **`RC-T-117` mediu tres ordenacoes e publicou duas linhas.** A que falta e justamente `V2`,
   que e a variante desta tarefa. Nao e omissao silenciosa — o parecer nomeia `V2` no texto e
   afirma `A* = 40 h` nas tres —, mas os valores por degrau de `V2` nao existem em lugar nenhum
   legivel: conferi tambem o `.log.md` do parecer. Registrado como referencia nao resolvida item
   1, com a consequencia declarada. Nao abro oportunidade contra o parecer nesta montagem: seria
   julgar o revisor a partir da pasta que ele revisa, e o achado cabe inteiro na referencia nao
   resolvida.

## Proveniencia

Montagem executada por `agente-1` em 2026-08-27, como etapa 0 do papel `agente-cientifico`
(`PAPEIS.md` secao 8, que aposentou `montador-contexto` em 2026-08-25). O mesmo ator executa a
etapa 1, que e o desenho vigente; a separacao que isso custa esta declarada na secao
"Contaminacao" item 4, e o que a substitui e este registro mais o digest que congela o bundle
antes da primeira conta.

`agente-1` nao julgou `T-121` em nenhum papel antes desta rodada: a tarefa tem dois eventos
anteriores, a criacao (`sistema-operacional`) e a transicao de `criada` para `contexto_pendente`
do proprio despertar desta rodada. Nao ha parecer, devolucao nem bloqueio contra ela.

O plano automatico de `montar-contexto.js plan` foi gerado e **descartado**: ele escolhia 36
arquivos, 437.225 B, compostos do corpus normativo inteiro alcancado por Wikilink e das tres
fontes legadas do portao, e **nenhuma** das fontes cientificas desta linhagem. Este manifesto e
escrito a mao e as 15 fontes abaixo sao escolha declarada, nao heranca do gerador.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| CADEIA-T-114 | research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv | af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 | **a entrada UNICA do replay**, 57.505 B, 1.296 linhas, 114 tarefas, `(tarefa, instante ISO, estado_destino)`, cobrindo `2026-08-11T20:57:50.063Z` a `2026-08-26T14:05:36.457Z`. `COD-T-117` confere este `sha256` antes de qualquer conta; a identidade da entrada e o que liga a escada de T-121 as de T-117 e T-115. IMUTAVEL — T-114 concluida | |
| MED-T-114 | research/tarefas/T-114/outbox/tabelas/medicao.txt | 22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964 | a saida bruta de `COD-T-114`, 36.708 B: as 25 grades celula a celula, com `n`, `s`, `m`, cobertura mediana, `C2`, guarda, `Q`, `A`, ordem, argmax, corte e `theta` de N1. `S19` nas linhas 472-491, `S20` nas 493-512. Alvo do ground truth de nivel 3 e **lido em disco** por `COD-T-117`. IMUTAVEL — T-114 concluida | |
| COD-T-114 | research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js | 1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452 | **o nucleo de medicao**, 21.352 B, contra o qual `conferirVerbatim` mede a verbatimidade das 19 declaracoes herdadas. Traz `horas` (o arredondamento cujo quantum de `0,1 h` e o denominador das razoes da escada), `vazaoAsOf` verbatim de `replay.js` de T-106, `quantil7`, `calcularQ` (que devolve `Q` negativo quando `P25 < 0` — o objeto da variante), `ordenar` com o desempate por `W` menor, `medirGrade`, as 25 grades, `DEFINIDOR`, `mulberry32`, `embaralhar`, `n1` e `GT`. **Lido em disco** por `COD-T-117`. IMUTAVEL — T-114 concluida | |
| COD-T-115 | research/tarefas/T-115/outbox/codigo/perturbar-argmax.js | 3cf2d8592085ccd4061b0a4d3107bf847e92d3987aab9270ef381ed88fdb444f | 34.514 B. Traz `perturbar` (M1 e M2), `fracao`, `estat`, `medirBlocos`, `extrairDeclaracao`, `conferirVerbatim`, `carregarCadeiaCongelada`, `saidaNaoPerturbada`, `SEEDS_POR_BLOCO = 200` e `BLOCOS = 20` — as declaracoes que `COD-T-117` herda e que voce herda de novo. **Lido em disco** por `COD-T-117` para `conferirVerbatim115`. IMUTAVEL — T-115 concluida | |
| MED-T-115 | research/tarefas/T-115/outbox/tabelas/medicao.txt | 43a7aa3d88fd8dc7bad6b8e80aea707aefa8daae08bd254b44c069195a20d9f2 | **o ground truth de nivel 4**, 5.897 B: C-zero (quatro linhas), a medicao principal, os NOVE degraus da escada de T-115 com a coluna `S19 P25<0`, e C-sat com `0,2507` e `0,2632`. Os numeros herdados vem DAQUI e nao da tabela da secao 5 de `RES-T-115` (`OP-483`). **Lido em disco** por `COD-T-117`. IMUTAVEL — T-115 concluida | |
| RES-T-115 | research/tarefas/T-115/outbox/resultado.md | 37acb404721ca6b1e54e5cccf9a3c20a8aca5525d9cf4ff3622748151131bd87 | 40.326 B. Entra porque **a propria `tarefa.md` a nomeia**: o ganho declarado da tarefa e decidir se a leitura publicada *"a curva desce ate o piso"* precisa de conserto na secao 7.2 desta entrega ou apenas de escopo, e nao se pode julgar isso sem ler o texto. Traz tambem, na secao 1.3, a definicao operacional herdada e o item que declara qual estatistica governa, e na 4.2 a declaracao de que nenhum piso foi imposto em `P25` — que o item 2 das Instrucoes proibe voce de mudar. **Voce nao a edita.** IMUTAVEL — T-115 concluida | |
| COD-T-117 | research/tarefas/T-117/outbox/codigo/medir-travessia.js | ad57efb225ef7f1c192261ce5dcac0fb0f8cfdcac71bf857f864a62ee4d7d997 | **o instrumento a estender**, 51.913 B, e a fonte de onde voce copia. Traz `ordenar` (linhas 152-156, o alvo da variante), `ESCADA`, `QUANTUM`, `DESLOC_CSEED`, `medirBlocos`, `medirBlocosDesloc`, `limiteIntervalo`, `guardiaForcado`, `diagnosticoPorW`, `refinar`, `lerMedicaoT115`, `conferirVerbatim115` e os cinco niveis de ground truth. NAO e modulo e NAO roda como esta (`OP-482`). Este `sha256` e o mesmo que `RC-T-117` declara ter reproduzido. IMUTAVEL — T-117 concluida | |
| MED-T-117 | research/tarefas/T-117/outbox/tabelas/medicao.txt | 1986d8e881d31cec1605f981daafe92a3aebfda4076311674a9ae804f839266c | **o ground truth de nivel 5**, 13.803 B, 254 linhas: a saida bruta de `COD-T-117`, com os sete degraus de razao 2, a tabela dos quatro regimes de `Q` nos sete degraus (e nao so em `A*`), C-zero, C-sat, C-seed e o refinamento. Os degraus de `40`, `80` e `160 h` que a sua escada tem de reproduzir vem DAQUI. `RC-T-117` reproduziu 253 das 254 linhas byte a byte, divergindo so na de relogio de parede. IMUTAVEL — T-117 concluida | |
| RES-T-117 | research/tarefas/T-117/outbox/resultado.md | b523033b1d549ffdd8dade3c92c105da4657f4542303467071a8655857a6700a | **a entrega-mae**, 55.644 B. Secoes 1.3 e 1.4 fixam a definicao operacional e os casos de borda de `Q`, incluindo os rotulos dos quatro regimes que definem a sua variante; secao 3 e a escada de sete degraus com `0,4005 / 0,2025 / 0,2090`; secao 4.3 e o C-seed de onde sai o `0,0178` do seu criterio de morte; secao 5 e o diagnostico por `W` que tabula `Q <= 0` por degrau; secao 7.1 e a anomalia que criou esta tarefa; secao 13 traz os consertos ja aplicados. IMUTAVEL — T-117 concluida | |
| PROP-T-117 | research/tarefas/T-117/outbox/propostas.md | 895348f09e0dbbefc752097e524fbb175bad38d336a2d71be1b17a7860134a34 | 6.000 B: o texto integral da proposta que virou esta tarefa e a decisao de `agente-2` que a confirmou. Contra ele conferi por igualdade de string que `tarefa.md` nao esta truncada nos campos (`OP-138`), que a classe foi carregada (`OP-443`), e que o **titulo** esta truncado — ver "Defeito encontrado" item 1. Traz tambem a proposta 2, que virou `OP-499`. IMUTAVEL — T-117 concluida | |
| RC-T-117 | research/revisoes/RC-T-117-o-piso-de-sorteio-de-0-2507-nao-e-piso-nem-saturacao-a-assin.md | b5857ec603c3996c937edc37aae2b3dcfbb414edfa94cbe020e98b52af254ce3 | parecer `severidade: maior`, `estado: aberta` contra `RES-T-117`, 14.810 B, e **a fonte mais importante deste bundle depois do instrumento**. Achado 1 derruba o referencial de `0,2507` e mede a assintota em `0,2625`. A secao da explicacao rival traz as tres ordenacoes `V0`, `V1`, `V2` e a tabela de duas delas — metade do objeto desta tarefa, medida por outro ator e **nao pre-registrada**. Achado 2 e a licao de onde por a nota de proveniencia. E dele que sai a instrucao de nao chamar `0,2507` de piso | |
| RC-T-115 | research/revisoes/RC-T-115-o-resultado-governante-de-0-05-h-e-deterministico-por-aritme.md | f8c502eb2cd823f8b176416fad2f02f5866aac347fcc75360ca26d2294c6a325 | parecer `severidade: maior`, `estado: aberta` contra `RES-T-115`, 12.723 B. Achado 1 define a cota de aritmetica de intervalo que `limiteIntervalo` e `guardiaForcado` implementam e que o item 11 das Instrucoes manda voce rodar nos cinco degraus: sem o parecer, a afirmacao *"a cota e inerte"* seria repetida e nao conferida. Declara tambem que a escada acima de `0,5 h` continua amostral, que e o que autoriza a sua | |
| OP-499 | research/oportunidades/OP-499-o-nivel-absoluto-de-f19-no-patamar-carrega-incerteza-de-conj.md | a189c702a1bac7fb2432973134cecdbfbf6da5f21ebfc5de74941f0680fc2597 | 4.519 B, `aberta`. **E daqui que sai o `0,0178` do seu criterio de morte**, e daqui que sai a razao de ele existir: o nivel absoluto de `f19` no patamar carrega incerteza de conjunto de seeds de `0,01` a `0,02`, e nao os `0,008` do erro binomial. Sem esta fonte, o `0,0178` seria numero sem procedencia dentro do proprio criterio que voce tem de aplicar | |
| OP-500 | research/oportunidades/OP-500-res-t-115-e-res-t-117-chamam-o-valor-de-c-sat-a-1-000-h-de-p.md | b0f5b6f06a8325030228d13c5e4e166db7822e59c87ec4abd2ba79a65b52206d | 4.903 B, `aberta`, `papel_alvo: agente-cientifico`. O achado 1 de `RC-T-117` encaminhado, com a tabela da assintota e os tres conjuntos de seeds. Alcanca esta tarefa diretamente porque o titulo dela nasceu com `piso de sorteio`. **Nao a feche e nao abra duplicata**: o seu dever e nao repetir o rotulo | |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 91eb30e9a11b39a1191fb231a07c2f8c266dc4edfd6b53dc13fe213656d3bbfa | papel integral do executor, 17.450 B, porque `bundle/papel.md` e apenas ponteiro (`OP-143`) | |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-117/bundle/ (7 arquivos congelados mais contexto.md) | copia congelada das MESMAS fontes de T-114 e T-115 que este bundle ja serve direto, com os mesmos `sha256`. Servir os dois seria dois caminhos para os mesmos bytes no mesmo bundle, e `COD-T-117` resolve os cinco caminhos de execucao contra a raiz do bundle **desta** tarefa. **O que se perde, declarado:** `bundle/instrucoes.md` de T-117 traz o pre-registro que aquela tarefa recebeu. Nao e necessario e seria nocivo: o pre-registro desta tarefa e este documento, e congelar o alheio convidaria a seguir escada de razao 2 e criterio de morte que nao sao os seus. Os numeros de T-117 chegam por `MED-T-117` e `RES-T-117`, congelados aqui |
| research/tarefas/T-117/manifesto-montagem.md | mesmo motivo, e mais forte: e o pre-registro de T-117, com a escada de razao 2 fechada e as predicoes daquela tarefa. As regras de T-115 e T-117 que continuam valendo aqui (M1 como governante, nao acrescentar degrau depois de ver numero, nao impor piso em `P25`, ler `medicao.txt` e nao a tabela da entrega) estao **reescritas** nas Instrucoes acima, com a razao de cada uma |
| research/tarefas/T-114/bundle/, T-115/bundle/, T-114/outbox/propostas.md e T-115/outbox/propostas.md | os bundles da linhagem e as propostas que geraram T-115 e T-117. A conferencia `OP-138` desta tarefa e contra `PROP-T-117`, que esta congelada aqui; as anteriores nao a alcancam |
| research/tarefas/T-106/outbox/codigo/replay.js | o instrumento original, com o `horas()` cujo quantum de `0,1 h` e o denominador das razoes da escada. Esta transcrito VERBATIM dentro de `COD-T-114` (bloco declarado, com o `sha256 dd7b0433...` da fonte), que ESTA congelado aqui, e por sua vez verbatim dentro de `COD-T-115` e de `COD-T-117`. T-106 esta `bloqueada` e a porta `artefatoOutboxConcluida` o recusaria (`OP-445`). Nao ha perda: a copia chega por tres vias com proveniencia declarada |
| research/tarefas/T-114/outbox/resultado.md (RES-T-114, 36.480 B) e research/revisoes/RC-T-114 (16.294 B) | a entrega-avo e o parecer contra ela. As definicoes operacionais de `argmax`, segundo colocado, `Q` e `C2`, e os casos de borda, chegam a T-121 por TRES vias congeladas: `RES-T-117` secoes 1.3 e 1.4 as enuncia, `COD-T-114` as implementa e `RES-T-115` secao 1.3 as reafirma. **O que se perde, declarado:** o executor nao pode auditar se `RES-T-117` leu a linhagem corretamente, e nao pode ler o achado 1 de `RC-T-114` no original. Nao precisa da primeira — os niveis 3 e 4 de ground truth conferem numero contra numero, e `RC-T-114` ja auditou a linhagem numa implementacao independente. Para a segunda, a frase que a entrega tem de declarar esta reproduzida no item 11 das Instrucoes, com o numero (`64,04 h`). Excluidos por redundancia declarada, nao por esquecimento — foi a omissao SILENCIOSA que `OP-367` mediu contra a montagem de T-072 |
| research/tarefas/T-113/, T-107/, T-072/, T-047/ e research/revisoes/RC-T-113, RC-T-107, RC-T-106, RC-T-072 | a linhagem que define `Q`, `C2`, `C3`, o quantil tipo 7, a leitura top-1 movel e as grades, e os pareceres abertos contra ela. T-121 nao redefine e nao mede nenhuma dessas: ela troca uma condicao de filtro em `ordenar` e acrescenta dois degraus. `RES-T-114` secao 1.7 declara a dependencia e o que ela custa, e essa declaracao chega por `RES-T-117`. **O que se perde:** a auditoria de segunda ordem da linhagem, ja feita por `RC-T-114` |
| research/tarefas/*/eventos/*.md (a cadeia viva) | a cadeia congelada e a projecao `(tarefa, instante, estado_destino)` dela, e `vazaoAsOf` le apenas `at` e `destino`. A viva ja andou desde `2026-08-26T14:05:36.457Z`, inclusive com os dois eventos desta propria tarefa: usa-la mudaria o objeto, tornaria impossivel o ground truth de nivel 5 e quebraria a comparacao com os tres degraus herdados. `RC-T-114` mediu a fidelidade da projecao dia a dia e a declarou fiel |
| research/oportunidades/ exceto OP-499 e OP-500 (as 129 restantes, entre elas OP-074, OP-082, OP-093, OP-098, OP-116, OP-117, OP-118, OP-120, OP-124, OP-133, OP-137, OP-138, OP-143, OP-147, OP-179, OP-336, OP-367, OP-443, OP-445, OP-482, OP-483) | achados de processo. As que alcancam esta ordem estao **resumidas com o numero e o que fazer** no item 12 das Instrucoes e em varias outras secoes deste manifesto — e o que fazer e, em todas, nao abrir duplicata. Congelar 131 integrais convidaria a reconciliar defeito de fluxo alheio, que nao e esta tarefa, e a lista ja chega truncada em 12 pelo teto do despertar. As duas congeladas sao as duas cujos NUMEROS entram na medicao: `OP-499` da o `0,0178` do criterio de morte e `OP-500` da o referencial que a entrega nao pode repetir. `OP-118` e a de maior efeito sobre o desenho e ela **ja mudou o bundle**: e por causa dela que o item 5 exige a contagem de `null` por degrau antes de qualquer leitura de "sobreviveu" |
| research/zeladoria/Z-018 e research/ferramentas/ (tarefas.js, propor.js, montar-contexto.js) | o item de zeladoria e o codigo do fluxo que produziram o titulo truncado do "Defeito encontrado" item 1. Foram LIDOS nesta montagem, e a medicao integral esta naquela secao com o commit e os horarios. Nao entram porque T-121 mede uma curva de inadmissibilidade, nao o fluxo que a agendou, e congelar ferramenta viva num bundle cientifico convidaria o executor a consertar codigo de plataforma dentro de uma tarefa de medicao |
| research/migracao/propriedade.md (193.463 B) | conferido por busca literal por onze termos desta linhagem: **zero linhas**. Nenhuma das quinze entidades deste bundle aparece nele, e as quinze vivem sob `research/`, nativo e nao migrado. E lido para VALIDAR a montagem e o `sha256` fica em `prova-contexto.md`; nao e fonte desta tarefa |
| fontes-legadas/ (todo o corpus, inclusive as duas fontes do portao) | o objeto e a amplitude de ruido em que uma selecao de parametro de alarme de fluxo se desfaz, nao corpus aritmetico. `REGISTRY.md` (35.690 B) e `RETRACTIONS.md` (2.593 B) foram LIDOS integralmente para o portao e o resultado esta na secao propria; nenhum dos dois entra, porque o que T-121 precisa deles sao quatro licoes de metodo (`R-01`, `R-05`, `R-08`, `R-13`), transcritas no item 9 das Instrucoes com o ID e o motivo. **O que se perde:** o executor nao pode reconferir a varredura do portao contra os bytes. Declarado, e mitigado pelo metodo estar escrito termo a termo |
| research/governanca/ exceto o papel do executor (AGENTS.md, PAPEIS.md, DESPERTAR.md, os outros papeis, os protocolos, as taxonomias e os schemas que o plano automatico alcancava por Wikilink) | 392.142 B de norma que o gerador puxava e que a etapa 1 nao pode usar: o papel e autossuficiente por construcao e manda nao procurar norma fora dele. Congelar a norma inteira num bundle cientifico convida a etapa 1 a reinterpretar o fluxo em vez de medir. **O que se perde:** o executor nao pode conferir a barra de `AGENTS.md` secao 2.5 — e nao deve, porque promover claim nao e deste papel |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| os valores por degrau de `V2` medidos por `RC-T-117` | o parecer declara ter medido **tres** ordenacoes (`V0`, `V1`, `V2`) e publica a tabela de **duas**. `V2` — que e exatamente a variante desta tarefa, o descarte de `Q <= 0` — aparece so na afirmacao de que `A* = 40 h` vale nas tres. Conferi o `.log.md` do parecer (954 B) e os numeros nao estao la. NAO SUPRIDA e nao suprivel deste bundle: o codigo do revisor nao esta em outbox nenhuma. **Consequencia declarada, e ela e favoravel:** a remedicao que esta tarefa pede continua nao medida em publico, entao ela nao e replicacao disfarcada. Mas o executor **nao pode** comparar a propria linha `V2` contra a do revisor, e portanto nao pode reivindicar reproducao independente de `V2` — so de `V0`, nos tres degraus herdados |
| a serie de `s(W,t)` ANTES do arredondamento de `horas()` | resolveria por tabela, e sem seed, a pergunta de onde esta o minimo: com as medias em `ms` nao arredondadas, a curva de inadmissibilidade contra amplitude seria continua e o minimo seria localizavel por calculo. NAO SUPRIDA, e a razao e a mesma de T-115 e T-117: `horas()` esta embutida dentro de `vazaoAsOf`, e altera-la romperia os niveis 3 a 5 de ground truth e mudaria o objeto. **Consequencia declarada:** o minimo que T-121 localiza e o de uma perturbacao **reconstruida** sobre uma serie ja quantizada, com a resolucao da escada — um fator raiz de 2, e nao melhor. Nao apresente a localizacao como exata, e **nao a interpole** entre degraus para fabricar precisao que a escada nao tem |
| o mecanismo do minimo interior em forma FECHADA, deduzido da geometria de `Q` em vez de medido por escada | seria a resposta forte: deduzir da distribuicao de `P75/P25` sob `s + U(-A, A)` com `m = 5` por que a fracao passa por baixo do valor de C-sat e volta. NAO SUPRIDA e nao suprivel deste bundle: `RES-T-115` secao 7.4 registra que o mecanismo analogo na saturacao foi observado e **nao** medido, e nada aqui traz a distribuicao de ordens estatisticas necessaria. **Consequencia declarada:** a atribuicao que esta tarefa produz e empirica e contrastiva (`V0` contra `V2`), e um resultado nulo dela nao prova que o mergulho e da serie — prova, no maximo, que **este** contraste nao o atribui a `ordenar`. Diga isso com essas letras |
| a distribuicao de `P75/P25` de amostras uniformes de tamanho 4 contra tamanho 5, sem cadeia envolvida | o teste que `RES-T-115` secao 7.4 nomeia para distinguir bug de fenomeno na anomalia da saturacao, e que continua NAO feito. NAO SUPRIDA. Nao alcanca o veredito — a escada e medida sobre a serie real —, mas alcanca a INTERPRETACAO: se a distribuicao do argmax nos degraus novos parecer plana, **nao a rotule de uniforme**. Reporte a distribuicao observada. `RC-T-117` mede que na assintota ela e `0,156 / 0,162 / 0,161 / 0,120 / 0,139 / 0,129 / 0,134`, longe do `0,1429` do sorteio uniforme, e essa e medicao do revisor, nao sua |
| `n(W,t)`, `passagens(W,t)` e a cobertura como quantidades incertas | esta tarefa perturba `s` e **nao** perturba `n`, `passagens` nem a cobertura, porque essas sao contagens inteiras e exatas: nao passam por `horas()` e nao tem quantum. Logo `C2`, o conjunto admissivel `{0,5; 1; 2; 3; 5}` e o corte `5d` ficam FIXOS em toda seed e em todo degrau, e o conjunto de `W` reprovados contra o qual a inadmissibilidade e medida — `{7d, 10d}` — nunca muda, nem sob a variante. Isto nao e referencia faltando, e propriedade do objeto, e ela e o que torna a fracao comparavel entre `V0` e `V2`: declaro aqui para que ninguem a leia como omissao |
| replicacao do episodio de `S19`/`S20` em outro periodo | `RES-T-114` secao 3.3 e limitacao 1 declaram que o dado congelado tem exatamente um episodio, e `RC-T-114` achado 1 mede que ele e a recuperacao de uma parada de `64,04 h` da propria agenda. NAO SUPRIDA e nao suprivel: a cadeia termina em `2026-08-26T14:05:36.457Z`. Nao alcanca a medicao — que pergunta onde esta o minimo **nesta** serie —, mas limita o que a entrega pode concluir, e a classificacao tem de dizer isso |
