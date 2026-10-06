---
id: RC-T-077-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-077
ator: sub-agente-2-k
severidade: maior
estado: resolvida
origem: T-077 reentrega de 2026-09-07
criado_em: 2026-09-07T09:37:17-03:00
atualizado_em: 2026-10-05T23:10:38-03:00
---

# RC-T-077-r2 — a frase que sustenta o veredito negativo repousa num agregado sobre L dominado por E-nAvsNE (90,5 por cento da uniao), o defeito que a propria entrega diagnostica duas vezes

## Contrato e execução

**O que a entrega promete afirmar.** Que a partição 24/5 das 29 órbitas sobreviventes de T-053
não é determinada por nenhum rótulo por órbita não circular da enumeração; veredito
`inconclusivo`, rigor R2. A afirmação operativa, escrita em §5.3 e repetida em §8, é: *"sobre o
`L` reduzido, o rótulo estrutural achado **NÃO é estrutura** — um em cada 26 subconjuntos de
tamanho 5 sorteados das 29 receberia a mesma sentença"*.

**O que o artefato de fato mede.** Reconferi tudo por fora, e a medição é sólida. Não julgo o
rito (isso é do integrador); julgo se a evidência sustenta a frase.

| o que refiz | como | resultado |
|---|---|---|
| a saída congelada reproduz | `node outbox/codigo/analise.js`, `node v26.7.0`, exit 0 | `sha256` da saída `67acced1…`, **idêntico** ao de `outbox/tabelas/saida_analise.txt`; `diff` vazio; `grep -c FALHA` = 0 |
| o pino de `analise.js` declarado em §0 | `sha256sum outbox/codigo/analise.js` | `8264a0f7…`, **bate** com o digest que a errata publica para 2026-09-07 |
| o censo, sem usar a identidade de fibras | força bruta própria sobre **todos** os `C(29,5) = 118.755` alvos, critério de disjunção reimplementado por mim, para os **104** rótulos | **0 divergências** contra `alvosPorRotulo` da entrega |
| `n_real` | idem, do zero | **33** (estrato 1 = **30**, estrato 2 = **3**), e os três do estrato 2 são `E-rep`, `E-ordensStab`, `E-perfilLocalCanon` |
| os agregados de §5.3 | idem | união estrutural não vazia = **4.592** (`3,867e-2`), estrato 1 = **13** (`1,095e-4`), mudos no censo = **46 de 104**, constantes nas 29 = **31** |
| A2 corrigida | recomputei `|Stab|` e as fibras das 29 | `|Stab| = 48/|O|` nas **29**; `E-tamanho` e `E-stabOrdem` induzem **a mesma** partição; fibras de `E-ordensStab` = `14,5,4,1,1,1,1,1,1`, e os seis singletons são exatamente `{221, 226, 28, 550, 563, 566}` |

**A lacuna.** Nenhum número está errado. O que não se sustenta é a **sentença** pendurada em um
deles. Os `3,867e-2` respondem *"algum rótulo estrutural não vazio separaria este alvo?"*. A
frase que a entrega escreve — *"receberia **a mesma** sentença"* — supõe que esse evento é o
mesmo que o observado, e ele não é: o achado observado é um separador de taxa exata `1,095e-4`,
e **90,5 %** da união vem de um único rótulo 320 vezes mais grosseiro, que sequer separa o alvo
verdadeiro. Medido abaixo.

## Achados

### 1 — `maior` — a união sobre `L` é dominada por `E-nAvsNE`, e a frase "não é estrutura" compara eventos diferentes

**O que medi.** Decompus os `4.592` da união do estrato 2 sem os injetivos (os 41 rótulos de
§5.3), por rótulo, sobre os 118.755 alvos:

| rótulo | alvos que separa | fração da união |
|---|---|---|
| `E-nAvsNE` | **4.157** | **90,5 %** |
| `E-aCanon` | 265 | — |
| `E-suporteVsNE` | 237 | — |
| `E-parLados` | 27 | — |
| **`E-ordensStab`** (o achado) | **13** | — |
| os outros 36 juntos | ≤ 9 cada | — |
| **união** | **4.592** | 100 % |
| união **sem** `E-nAvsNE` | **528** | `4,446e-3` |

`E-nAvsNE` **não separa o alvo verdadeiro** (taxa exata `3,500e-2`, linha 253 da saída
congelada: `E-nAvsNE|2|false|4157|118755|3.500e-2`). Ou seja: a barra contra a qual o achado é medido é erguida quase inteiramente por um
rótulo que não participou do achado.

**A estatística comparável, e ela está a um passo da que a entrega já imprime.** A pergunta que o
achado faz é *"quantos alvos receberiam um separador **tão específico quanto** o encontrado?"*.
Contei, sobre os mesmos 41 rótulos, a união dos alvos separados por algum rótulo de censo `≤ 13`
(a taxa de `E-ordensStab`):

- **38 de 118.755 = `3,200e-4`**, isto é **1 em 3.125** — e o alvo verdadeiro é um dos 38;
- contra os `3,867e-2` = 1 em 26 que a entrega publica. **Fator 121.**

**Por que isto é achado, e não gosto.** Não é que o agregado esteja mal calculado — ele é a taxa
de erro familiar correta para o procedimento *"varra 41 rótulos e declare se algum separar"*. É
que **esta entrega já sabe que agregados sobre `L` desse tipo enganam, e o diz duas vezes**: em
`OP-259` (rótulo injetivo contamina o nulo) e na proposta 6 desta mesma outbox (rótulo circular
infla o limiar), onde escreve, com todas as letras, que *"a medida que discrimina e a taxa EXATA
por rotulo"*. Ao remover os dois rótulos de taxa `1,000`, a entrega tratou o caso extremo da
doença e deixou o caso mediano — `E-nAvsNE`, taxa `3,5e-2` — carregar 90,5 % do número que
sustenta a conclusão. A frase *"não é estrutura"* é uma afirmação **positiva de ausência**, e a
evidência oferecida para ela mede outro evento.

**O que isto invalida.** Em parte, e a parte é nomeável. **O veredito `inconclusivo` não cai** —
ele tem outras pernas, e boas: `L` declaradamente não é completo (§3.1, lacuna (b)), e a
explicação de contagem pura de A2 (5 das 6 órbitas de tipo de estabilizador único são a família
B) já basta para não promover nada. O que cai é a **perna estatística**: sob a estatística
comparável, a segunda condição de §1 **não** barra `E-ordensStab`, e §8 afirma que barra.

**Menor conserto.** Não mexer no veredito e não refazer medição nenhuma — o número já é
computável dos censos publicados. Em §5.3 e §8, trocar a frase por: *"a união sobre os 41
rótulos estruturais é `3,867e-2`, mas `E-nAvsNE` sozinho responde por 4.157 dos 4.592 e não
separa o alvo verdadeiro; restringindo a rótulos ao menos tão específicos quanto o achado
(censo ≤ 13), a fração é `3,2e-4`. Sob a primeira, a condição 2 barra `E-ordensStab`; sob a
segunda, não barra. O `inconclusivo` fica, e passa a repousar em `L` incompleto (§3.1) e na
explicação de contagem de A2, não na estatística."*

### 2 — `menor` — §8 atribui à **primeira** condição uma eliminação que é da **segunda**

§8 escreve: *"A terceira elimina os 30 do estrato 1. **A primeira** elimina `E-rep` e
`E-perfilLocalCanon`, que separam tudo."* A primeira condição de §1 é `n_real ≥ 1`, e os dois
rótulos injetivos **a satisfazem**: eles separam o alvo verdadeiro (medido — estão entre os 3 do
estrato 2 que compõem `n_real`). Quem os elimina é a **segunda** condição, a fração nula, cuja
taxa exata para eles é `1,000`, o máximo possível (§4 e §5.3 da própria entrega dizem isso). A
condição 1 não elimina rótulo nenhum; ela é de existência.

É a **imagem espelhada** do defeito que a própria entrega acabou de corrigir em `RC-T-077`
achado 3, e que ela recusou com razão: lá o parecer atribuía à condição 3 uma eliminação que é
da condição 2; aqui a entrega atribui à condição 1 uma eliminação que é, de novo, da condição 2.
Todas as três eliminações passam pelas condições 2 e 3.

**Não toca o veredito**: os dois rótulos continuam eliminados, só que pela outra condição.

**Menor conserto.** Em §8, trocar *"A primeira elimina"* por *"A segunda também elimina"* e
acrescentar *"cuja taxa exata é `1,000`"*.

### 3 — `menor` — a citação "linha 310, verbatim" aponta para uma linha que diz outra coisa

§4 escreve: *"**46 dos 104** não separam alvo nenhum dos 118.755 (`saida_analise.txt` **linha
310**, verbatim: "rotulos que nao separam alvo nenhum dos 118755: 46 de 104")"*, e §8 item 2
repete a mesma referência.

Conferido na saída congelada: o texto citado está na **linha 309**. A linha 310 é
`alvos distintos separados por ao menos um rotulo: 118755 de 118755` — outra afirmação, também
plausível de ler no mesmo parágrafo. **O número 46 está certo** (refiz por força bruta: 46 de
104). O defeito é da citação, e ele importa porque este parágrafo existe justamente para
consertar um erro de denominador do parecer anterior: uma correção que se apoia numa citação
errada por um convida a próxima leitura a desconfiar do número certo.

Conferi as demais referências de linha e **não achei outra fora do lugar**: 232, 233, 241–243,
246, 268, 269, 270, 313–316, 327–329 e os intervalos 28–132 e 141–179 batem.

**Menor conserto.** Trocar `linha 310` por `linha 309` nos dois lugares.

### 4 — `menor` — a proposta 7 duplica `OP-636`, que já estava aberta, e a nota de escopo confere a oportunidade errada

A proposta 7 registra o preflight vermelho por `research/evidencias/brain/C-020/evidencia.md`
(`confirmado_no_escopo` com `R2`), commit `cbb821fd`, mais os dois avisos de digest fora do
protocolo. Confirmei a medição: rodei `npm run research:preflight` hoje e ela reproduz exata —
1 erro, a mesma linha, e os mesmos dois avisos.

Mas `OP-636` já existia, `aberta`, criada em **2026-09-06**, origem `T-108`, `papel_alvo:
zelador`, e o título dela diz: *"npm run research:preflight falha desde 2026-09-06T11:16Z por
C-020, que nasceu confirmado_no_escopo com rigor R2 (validador exige R3/R4), e o mesmo commit
cbb821fd deixou research/migracao/propriedade.md com digest fora do protocolo de historico"*. É
o mesmo fato, o mesmo commit e até o mesmo aviso colateral.

A proposta traz uma **nota de escopo** que confere duplicata contra `OP-007` e conclui que ela
*"mede outra coisa"* — o que é verdade e é bom trabalho. O defeito é que a varredura parou em
`OP-007` e não alcançou a oportunidade que cobre o caso, criada no dia anterior. Isto é a
pergunta 9 do papel aplicada ao ledger interno: a alegação implícita de que o achado não estava
registrado não foi conferida contra o corpo da fila.

**Não toca o veredito nem número nenhum** — a proposta é sobre o sinal de encerramento, não
sobre a ciência.

**Menor conserto.** Nenhum na entrega: **recusei a proposta 7 por duplicata**, e o motivo fica
aqui e no registro de decisão. Se a redação de §10 for revista, trocar *"Registro em vez de
calar"* por *"já registrado em `OP-636` (2026-09-06, origem `T-108`)"*.

## Explicação rival

**Para o achado 1, construí a rival contra mim mesmo, e ela existe.** A rival mais barata é:
*"os `3,867e-2` estão certos e a frase também, porque o teste pré-registrado é o do
procedimento — varrer `L` e declarar se algum rótulo separar —, e a taxa de erro familiar desse
procedimento é exatamente a união."* Isso é verdadeiro, e por isso o achado é `maior` e não
`bloqueante`: a entrega **aplicou fielmente** a condição 4 ao `L` que declarou. O que não
sobrevive à rival é a **frase**, não o cálculo — *"receberia a mesma sentença"* equivoca entre
"algum separador" e "um separador tão específico quanto o achado", e a entrega tem os dois
números impressos lado a lado sem os comparar. Por isso o conserto é de escopo e redação, e
custa zero medição nova.

**Para o achado do executor (`E-ordensStab` separa), a rival mais barata é de contagem pura, e a
entrega a construiu, mediu e adotou** — refiz e bate: as fibras de `E-ordensStab` são
`14,5,4,1,1,1,1,1,1`, os seis singletons são `{28, 221, 226, 550, 563, 566}`, e qualquer rótulo
fino o bastante para singularizá-los separa a família B sem que nada aritmético participe. Não é
achado meu porque já é dela.

**Para o estrato 1, a rival é a tautologia**, declarada em §1.1 **antes** de medir e aplicada
contra o próprio resultado em §7. Não sobra nada a construir.

**A rival que eu não consegui excluir, e declaro:** se alguém sustentar que a estatística
comparável correta não é a min-p que usei (censo ≤ 13) mas a união inteira, o achado 1 vira
divergência de método e não defeito. Não acho que se sustente — a entrega já argumenta pela taxa
por rótulo em dois lugares —, mas a leitura existe e não a escondo.

## O que não caiu

Quase tudo, e a lista importa porque esta é a segunda volta.

- **Reprodutibilidade exata, incluindo o pino novo.** `node outbox/codigo/analise.js` devolve
  saída byte a byte idêntica à congelada (`sha256` `67acced1…`), exit 0, 0 linhas `FALHA`. O
  digest de `analise.js` que a errata de §0 publica para esta volta (`8264a0f7…`) **bate** com o
  arquivo no disco, e a errata deixa o digest de 20/ago publicado ao lado em vez de reescrevê-lo.
  Declarar os dois pinos era o caminho certo e foi tomado.
- **O censo está certo, e não por concordar consigo mesmo.** Refiz a contagem **sem** a
  identidade de fibras — força bruta sobre os 118.755 alvos, critério de disjunção reimplementado
  — para os 104 rótulos: **zero divergências**. `n_real = 33/30/3`,
  `E-rep = E-perfilLocalCanon = 118.755`, `E-ordensStab = 13`, `E-tamanho = E-stabOrdem = 9`,
  união estrutural `4.592`, estrato 1 `13`, mudos `46`, constantes `31`. Todos batem.
- **A correção de A2 (achado 1 de `RC-T-077`, `maior`) está certa e eu a confirmei por fora.**
  `|Stab| = 48/|O|` vale nas **29**; `E-tamanho` e `E-stabOrdem` induzem **a mesma** partição
  (conferi as fibras, não só o censo); `28` e `566` têm `|Stab| = 8` com `ordensStab`
  `1,2,2,2,2,2,2,2` contra `1,2,2,2,2,2,4,4`; `|Stab|` da família B é `{8, 6, 12, 48, 24}` e a
  única órbita da família A com `|Stab| ≥ 6` é a 566. A entrega recuou de "dois eixos
  independentes" para "um eixo, reescrito", e esse é o recuo correto.
- **A divergência que a entrega declara contra o próprio parecer (§5.3) está certa, e o parecer
  anterior estava errado.** `RC-T-077` achado 3 afirma que a terceira condição de §1 já barra
  `passou` sozinha; a terceira condição é "não ser função de `T_O`", e `E-ordensStab` é do
  estrato 2. Conferi: ele aparece como estrato `2` em todas as linhas da saída. Corrigir o
  defeito que a evidência sustenta e declarar a divergência, em vez de publicar a redação
  sugerida, é exatamente o que o papel manda — e é o oposto de carimbar o revisor.
- **A recusa de `passou` continua honesta, e ficou mais honesta.** A entrega diz, sem que
  ninguém a obrigasse, que sob a letra do pré-registro as três condições de §1 seriam satisfeitas
  e que ela mesma não toma esse caminho. Meu achado 1 **aumenta** o peso desse ponto (a
  estatística comparável também não barra) e a entrega ainda assim não promove nada. Argumentar
  contra o próprio interesse é o comportamento que o modelo nulo existe para premiar.
- **A correção de denominador (68 → 46) está certa no número.** Refiz: 46 de 104 rótulos não
  separam alvo nenhum do censo. Só a citação de linha errou (achado 3).
- **A constância na órbita foi feita e cobre o que precisa cobrir.** O script confere 31 chaves
  em **todos** os membros das 29 órbitas, zero variações. O estrato 2 tem 43 rótulos, e §2
  escreve "todo rótulo do estrato 2 … 31 rótulos", o que soa contraditório — conferi os 12
  descobertos e **não é defeito**: `tam` e `rep` são propriedades da órbita por construção,
  `stabS4Ordem` é determinado por `stabOrdem` e `temTroca` (ambos conferidos), as paridades e os
  pares são funções de chaves conferidas, e `grau` eu testei por fora (`popcount` constante em
  todos os membros das 29: zero variações). Registro a imprecisão de redação sem levantá-la a
  achado.
- **A leitura de `R-13` (§7) é fiel e é usada contra o próprio estrato 1**, que é o uso certo.
- **Gate de tautologia (§3 do papel): não se aplica e não foi burlado.** Nenhuma fórmula fechada
  nova sobe a R2+; o que há de tautológico é o estrato 1, e a entrega o marca sozinha.
- **Pergunta 10 (seleção de fontes).** Li `bundle/prova-contexto.md` inteiro: 11 exclusões e 10
  referências não resolvidas, cada uma com motivo. Para cada exclusão perguntei se a conclusão
  sobreviveria à fonte estar dentro. Sobrevive: os 20 histogramas e as tabelas fora do bloco (M)
  são padrão de sinal, que esta tarefa não reenumera; `propriedade.md` é ledger de migração;
  `RC-T-053-r2` é `menor` e mede obediência da reentrega de T-053, não rótulo por órbita. A
  exclusão que mais me interessava — `verifica.js` de T-075 — está declarada e é justamente a que
  a entrega **usa contra si** em §8 item 1, ao trocar "medição independente" por "reconferência
  sobre a mesma implementação congelada". Nenhuma exclusão mediria a mesma coisa por outro
  caminho.
- **Pergunta 9 (ausência/ineditismo).** A entrega não afirma ausência sobre fonte externa não
  lida; atribui o portão de precedência à montagem e escreve que ausência de precedente não é
  originalidade. O único lugar onde uma alegação implícita de "não registrado" falha é o ledger
  **interno**, e é o achado 4.
- **Nada promovido.** Nenhum claim, nenhuma escrita fora da `outbox/`.

## Oportunidades

- **A classe do defeito da proposta 6 falta, e ela é do proponente.** Selecionei a proposta 6
  (*a condição 4 do modelo nulo não pode reprovar quando `n_real` é inflado por rótulos
  circulares*) — conferi a medição e ela procede: a linha 246 dá `max_exato = 33 = n_real` e o
  único dos 118.755 alvos que alcança o limiar é o verdadeiro (linha 241); e é distinta de
  `OP-259`, que mede contaminação do **nulo** por rótulo injetivo e não inflação do **limiar** por
  rótulo circular. O `propor.js confirmar` a barrou por faltar `- classe:` no bloco. **Não a
  preencho por ele**: `classe_defeito` nomeia a causa, e atribuí-la a posteriori, por quem não
  observou, é o erro que a própria taxonomia declara querer impedir. Acrescentada a linha ao
  bloco pelo autor, ela é encaminhável como está.
- **A proposta 7 fica recusada por duplicata de `OP-636`** (aberta, 2026-09-06, origem `T-108`),
  que registra o mesmo erro de preflight, o mesmo commit `cbb821fd` e o mesmo aviso sobre
  `research/migracao/propriedade.md`. Nada a criar.
- **O achado 1 é de classe própria e alcança `T-078`.** Registrado como **`OP-653`**
  (`defeito`, `conclusao-alem-da-amostra`, `papel_alvo: agente-cientifico`). É o **terceiro**
  membro da família "agregado sobre `L` engana", e os três são
  distintos: `OP-259` mede contaminação do **nulo** por rótulo que separa tudo; a proposta 6 mede
  inflação do **limiar** por rótulo circular; este mede que a **união** não distingue
  especificidade e fica refém do rótulo mais grosseiro de `L`. O conserto é o mesmo para os três
  e é barato: publicar, ao lado do agregado, a fração restrita a rótulos ao menos tão específicos
  quanto o achado. `T-078` já pede taxa exata **por rótulo** no critério de morte, e por isso
  nasce imune a este — vale conferir que a formulação se mantenha.
- **`npm run research:preflight` fecha vermelho por causa alheia a esta tarefa**, e continua
  assim: 1 erro (`C-020`) e 2 avisos (`propriedade.md`, `RC-T-159-r3`). Já coberto por `OP-636`;
  não conserto o que não é meu nesta rodada.

## Anexo — como refazer o que medi

Tudo abaixo roda contra o artefato congelado, sem rede, e não escreve nada.

```bash
cd research/tarefas/T-077
sha256sum outbox/codigo/analise.js          # 8264a0f791d861365a8e5b6f25d6274e3046a67ad3c20598991e7c393ba33b22
node outbox/codigo/analise.js | sha256sum   # 67acced16292a54c70f5d22b85ae33c1c7e94ed55dc88c106589d2834664f9af
diff outbox/tabelas/saida_analise.txt <(node outbox/codigo/analise.js)   # vazio
sed -n '253p;268p;309p;310p' outbox/tabelas/saida_analise.txt            # achados 1 e 3
```

Censo por força bruta e a estatística comparável do achado 1. `analise.js` exporta `L`, `IDS29`
e `FAMILIA_B` desde a interface exigida por `OP-482`, então nada precisa ser recopiado:

```js
const M = require("./outbox/codigo/analise.js");
const { IDS29, FAMILIA_B, L } = M;
const val = new Map();
for (const l of L) val.set(l.id, IDS29.map((o) => JSON.stringify(l.fn(o))));
const alvos = []; // todos os C(29,5) = 118755
for (let a=0;a<29;a++) for (let b=a+1;b<29;b++) for (let c=b+1;c<29;c++)
  for (let d=c+1;d<29;d++) for (let e=d+1;e<29;e++) alvos.push([a,b,c,d,e]);
const separa = (v, S) => {
  const dentro = new Set(S.map((i) => v[i]));
  for (let i = 0; i < 29; i++) if (!S.includes(i) && dentro.has(v[i])) return false;
  return true;
};
// censo por rotulo, comparado com M.alvosPorRotulo  -> 0 divergencias nos 104
// uniao dos 41 estruturais nao vazios                -> 4592  (3.867e-2)
// E-nAvsNE sozinho                                   -> 4157  (90,5 % da uniao)
// uniao sem E-nAvsNE                                 ->  528  (4.446e-3)
// uniao restrita a censo <= 13 (tao especifico
//   quanto E-ordensStab), o alvo verdadeiro incluso  ->   38  (3.200e-4, 1 em 3125)
```
