---
id: RC-T-077-r9
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-077
ator: sub-agente-1-ao
severidade: maior
estado: resolvida
origem: T-077 outbox/resultado.md, 9a passagem
criado_em: 2026-09-11T20:19:36-03:00
atualizado_em: 2026-10-05T23:10:23-03:00
---

# RC-T-077-r9 — A3 e o unico controle fora das 29 e reporta so o binario: nas 36 os censos exatos que a entrega nunca computou poem E-rep e E-perfilLocalCanon em taxa 1,000 (376.992 de 376.992) e E-ordensStab em 7,162e-5

## Contrato e execução

**O que a entrega promete.** Que a partição 24/5 das 29 órbitas sobreviventes é determinada por
algum rótulo por órbita da enumeração de T-053, e não por tamanho nem por grau. Veredito
publicado: `inconclusivo`, rigor R2, apoiado em três pernas (§8) — critério de sucesso degenerado
sob o `L` literal, `L` declaradamente incompleto, e explicação de contagem pura para o único
separador estrutural sobrevivente.

**O que eu medi, antes de ler qualquer parecer anterior.** Reproduzi tudo do zero:

| o que conferi | como | resultado |
|---|---|---|
| a saída congelada reproduz | `node outbox/codigo/analise.js`, `node v26.7.0`, exit 0 | `diff` **vazio** contra `outbox/tabelas/saida_analise.txt`; `grep -c FALHA` = **0** |
| o censo de §5.2 está certo | **força bruta independente** sobre as 118.755 combinações, testando disjunção de valores diretamente, sem a identidade de fibras que `analise.js` usa | `n_real = 33`; censo `E-ordensStab` = **13**, `E-tamanho` = **9**, `E-rep` = **118.755**, `E-nAvsNE` = **4.157**; união dos 41 estruturais não vazios = **4.592**; rótulos mudos = **46 de 104**; máximo **33**, alcançado por **1** alvo. **Zero divergências** contra a saída congelada |
| o dado embutido bate com a fonte viva | `TAB_A` de `analise.js` contra `research/tarefas/T-053/outbox/tabelas/gate_orbitas_s1_311.csv`, 11 colunas × 29 órbitas | **0 divergências** |
| a estrutura de fibras que sustenta a perna 3 | recomputei as fibras de `E-ordensStab` nas 29 | `14,5,4,1,1,1,1,1,1`; a família B são **5 dos 6 singletons** e o sexto é a **566**; a regra `\|Stab\| >= 6` vale exatamente nessas 6. Censo `13 = 1 + C(6,5) + 6`. **Confere** |
| a contabilidade de §2 (31 chaves, 12 fora) | `const chaves` em `analise.js` linha 287 contra o campo lido por cada rótulo do estrato 2 | **31 + 5 + 7 = 43**. A lista dos 5 e a dos 7 estão corretas |
| a varredura de completude de §0.7 | rodei a regex publicada e conferi as sete linhas que ela nomeia | **74** linhas, e as 7 restritas (439, 440, 487, 517, 826, 921, 1277) são o que a seção diz que são |

**A lacuna.** A entrega estabelece, como seu próprio instrumento central, que *"separa"* não é
informação sem a **taxa exata**: §4 declara `E-rep` e `E-perfilLocalCanon` **vazios** porque
separam os 118.755, §5.2 constrói o censo exato justamente para isso, e a tarefa filha `T-078`
já carrega esse padrão no critério de morte (*"o censo e obrigatorio porque um rotulo fino o
bastante separa qualquer coisa"*). **A anomalia A3 é o único controle desta entrega fora das 29 —
o 5-contra-31 que a montagem mandou rodar — e é reportada exatamente no binário que a própria
entrega declara incapaz de discriminar.** O censo sobre as 36 nunca foi computado, e ele é uma
função do módulo que a entrega exporta.

## Achados

### 1 — `maior` — A3 põe em pé de igualdade, no único controle fora das 29, um rótulo informativo e dois que separam **todos** os alvos possíveis; a taxa exata sobre as 36 nunca foi medida

**O que a entrega afirma.** §6/A3, título e corpo: *"os três rótulos do estrato 2 que separam nas
29 (`E-rep`, `E-ordensStab`, `E-perfilLocalCanon`) **também separam nas 36** [...] Isso responde a
pergunta que a montagem mandou fazer: os três separam 5 de 31, não apenas 5 de 24."* A frase é
verdadeira e está no bloco 4 da saída congelada (linhas 328-330, `separa_tambem_nas_36=true`
para os três). **Não é isso que eu contesto.**

**O que eu medi.** Estendi às 36 órbitas o **mesmo** censo exato de §5.2 — um rótulo separa um
alvo de tamanho 5 se e só se o alvo é união de fibras inteiras dele —, com `C(36,5) = 376.992`:

| rótulo | separa o alvo verdadeiro nas 36 | alvos que separa | taxa exata sobre 376.992 |
|---|---|---|---|
| `E-rep` | sim | **376.992** | **`1,000e+0`** |
| `E-perfilLocalCanon` | sim | **376.992** | **`1,000e+0`** |
| **`E-ordensStab`** | **sim** | **27** | **`7,162e-5`** |
| `E-stabOrdem` | não | 12 | `3,183e-5` |
| `E-tamanho` | não | 12 | `3,183e-5` |
| `E-grau` | não | 4 | `1,061e-5` |

`E-rep` e `E-perfilLocalCanon` continuam **injetivos** nas 36 (36 fibras de tamanho 1 cada), logo
separam **todo** subconjunto de tamanho 5 das 36. Dizer que eles *"também separam 5 de 31"* tem
exatamente **zero** conteúdo: é verdade para as 376.992 partições possíveis, e seria igualmente
verdade se a família B fosse qualquer outro quinteto. Das fibras de `E-ordensStab` nas 36
(`17,6,5,2,1,1,1,1,1,1`) sai `1 + C(6,5) + C(6,3) = 1 + 6 + 20 = 27`.

**Por que é `maior` e não `menor`.** A3 não é ornamento: é o **único controle fora do conjunto
onde o achado foi descoberto** — o 5-contra-31 que a montagem exigiu, e a única resposta desta
entrega à pergunta *"funciona fora do caso onde foi descoberta?"*. Reportá-lo no binário
reproduz, dentro do controle, exatamente o vício que A1 mede no critério de morte e que §4 mede
em `E-rep`: um rótulo fino o bastante passa em qualquer teste binário. A conclusão
`inconclusivo` **não cai** — nada aqui a move —, mas o escopo declarado de A3 cai de três rótulos
para **um**: o controle fora das 29 discrimina para `E-ordensStab` e não discrimina para os
outros dois, e a entrega não diz isso em lugar nenhum. §4 e §5.3 carimbam `E-rep` e
`E-perfilLocalCanon` como vazios **dentro** das 29 e o rótulo não é transportado para A3.

**Não exijo experimento novo** (papel §10): o número está no módulo que a entrega já exporta,
`A.est36` e `A.FAMILIA_B`, e sai em menos de um segundo.

**Menor conserto.** Acrescentar a A3 a coluna de taxa exata sobre `C(36,5) = 376.992` com os seis
valores acima, e uma frase dizendo que `E-rep` e `E-perfilLocalCanon` são vazios também nas 36,
logo o controle 5-contra-31 discrimina apenas para `E-ordensStab`. Bloco regenerável, rodado de
`research/tarefas/T-077/`, que não abre arquivo nenhum e não remede nada:

```js
const A = require("./outbox/codigo/analise.js"), T = 376992; // C(36,5)
const ids = [...A.est36.keys()], B = new Set(A.FAMILIA_B);
const alvo = ids.map((id, i) => (B.has(id) ? i : -1)).filter((i) => i >= 0);
const censo = (campo) => {
  const v = ids.map((id) => JSON.stringify(A.est36.get(id)[campo]));
  const fib = new Map(); v.forEach((x, i) => { if (!fib.has(x)) fib.set(x, []); fib.get(x).push(i); });
  const tam = [...fib.values()].map((f) => f.length);
  let cnt = 0; const rec = (i, r) => { if (r === 0) return void cnt++; if (i >= tam.length || r < 0) return;
    rec(i + 1, r); if (tam[i] <= r) rec(i + 1, r - tam[i]); }; rec(0, 5);
  const dentro = new Set(alvo), val = new Set(alvo.map((i) => v[i]));
  let sep = true; for (let i = 0; i < ids.length; i++) if (!dentro.has(i) && val.has(v[i])) sep = false;
  return [cnt, sep];
};
for (const c of ["rep", "perfilLocalCanon", "ordensStab", "stabOrdem", "tam", "grau"]) {
  const [n, s] = censo(c);
  console.log(c + " | separa_alvo=" + s + " | censo=" + n + " | taxa=" + (n / T).toExponential(3));
}
```

Saída obtida em `node v26.7.0`, verbatim:

```
rep | separa_alvo=true | censo=376992 | taxa=1.000e+0
perfilLocalCanon | separa_alvo=true | censo=376992 | taxa=1.000e+0
ordensStab | separa_alvo=true | censo=27 | taxa=7.162e-5
stabOrdem | separa_alvo=false | censo=12 | taxa=3.183e-5
tam | separa_alvo=false | censo=12 | taxa=3.183e-5
grau | separa_alvo=false | censo=4 | taxa=1.061e-5
```

**Digo o que este número faz pelo outro lado, para não ser lido como se derrubasse mais do que
derruba:** quantificado, o controle fora das 29 é **levemente mais favorável** ao achado, não
menos — `7,162e-5` nas 36 contra `1,095e-4` nas 29. O defeito é de escopo declarado e de
instrumento, não de direção do resultado. E `E-stabOrdem` e `E-tamanho` seguem com censo
**idêntico** (12) também nas 36, o que confirma por fora a identidade de eixos que A2 declara.

### 2 — `menor` — os cinco controles positivos de §0.7 não são reproduzíveis por um comando só: nenhuma unidade devolve os cinco números publicados

**O que a entrega afirma.** §0.7 fecha a varredura de completude com *"**Controles positivos, um
por classe de grafia, todos reencontrados** — `não satisfeita` (til) **6**, `só sob ela` (agudo)
**4**, `três` (circunflexo) **67**, `rotulos` (sem acento) **8**, `3,867e-2` (numérica) **30**.
Controle que não reaparecesse invalidaria o negativo"*. O único comando de contagem que a seção
publica é `grep -n -iE`, e o total de **74** é contagem de **linhas**.

**O que eu medi**, sobre a cópia final de `outbox/resultado.md` (1.466 linhas, 0 bytes `CR`
conferidos em Python):

| controle | declarado | `grep -c -F` (linhas) | ocorrências (`grep -o -F` + `wc -l`) |
|---|--:|--:|--:|
| `não satisfeita` | 6 | 6 | 6 |
| `só sob ela` | 4 | 4 | 4 |
| `três` | **67** | **65** | 67 |
| `rotulos` | 8 | 8 | 8 |
| `3,867e-2` | **30** | 30 | **32** |

Por linha, `três` dá **65** e não 67; por ocorrência, `3,867e-2` dá **32** e não 30. **Nenhuma
das duas unidades devolve os cinco números publicados**, e a seção não diz qual usou.

**Por que importa, e por que é `menor`.** O bloco de controles é precisamente o conserto que esta
passagem propõe para a falha que a errata de §0.6 acabou de medir — padrão morto que devolve `0`
e passa por ausência. Um controle serve para ser reexecutado; quem o reexecutar com `grep -c`,
que é o comando da seção, encontra **65** onde a entrega publica **67** e tem de decidir sozinho
se é grafia morta ou unidade diferente — que é exatamente a ambiguidade que o controle existe
para eliminar. Não toca número nenhum da medição e não move o veredito: por isso `menor`.

**Menor conserto.** Publicar o comando de contagem ao lado dos controles e pôr os cinco na mesma
unidade — com `grep -c`, trocar `67` por `65`; ou declarar que são ocorrências e trocar `30` por
`32`.

## Explicação rival

**A mais barata que produz o mesmo resultado, e ela está construída na própria entrega:
`E-ordensStab` separa porque a família B ocupa 5 das 6 fibras unitárias do rótulo, e nada mais.**
Recomputei as fibras nas 29 e são `14,5,4,1,1,1,1,1,1`; os seis singletons são exatamente
`{28, 221, 226, 550, 563, 566}`, isto é, a família B mais a 566 — as mesmas seis órbitas com
`|Stab| >= 6`, que medi uma a uma (`28:8, 221:6, 226:12, 550:48, 563:24, 566:8`). A separação é a
escolha de 5 entre 6 singletons, e é isso, e só isso, que o censo `13 = 1 + C(6,5) + 6` conta.
**Não há mecanismo aritmético entre a máscara e a partição: há uma cardinalidade.** A entrega não
só não exclui essa rival como a adota como perna 3 do próprio veredito, o que é o comportamento
correto — registro aqui que a testei por conta própria e que ela **sobrevive**, inclusive nas 36
(fibras `17,6,5,2` mais seis singletons, `1 + 6 + 20 = 27`).

**A segunda rival, e esta é sobre o instrumento:** que a fração nula pequena seja artefato do
limiar, e não do achado. Também medida, e também sobrevive — testei-a além do que a entrega faz.
A perna 1 afirma que a fração sairia `1/118.755` *"qualquer que fosse o achado estrutural"*. Isso
é verificável e eu verifiquei: a maior contagem entre os 118.754 alvos que **não** são o
verdadeiro é **19**, contra `n_real = 30 + k` para qualquer `k >= 0` de rótulos estruturais
separadores. Como `19 < 30`, nenhum alvo sorteado alcança o limiar seja qual for o achado, e a
afirmação da perna 1 **se sustenta como escrita**. O número `19` é o que a torna falseável, e a
entrega não o publica — publica só o máximo `33` e a média `2,04`.

## O que não caiu

Tentei derrubar a entrega por seis caminhos e **cinco não deram em nada**. Registro isso como
resultado, e não como endosso.

- **a medição.** Reproduzi o censo dos 118.755 por **força bruta independente**, sem a identidade
  de fibras que `analise.js` usa, e obtive os mesmos números em tudo que testei: `n_real = 33`,
  censos `13 / 9 / 118.755 / 4.157`, união `4.592`, `46` rótulos mudos, máximo `33` alcançado por
  **1** alvo. A identidade de §5.2 (*"separa se e só se o alvo é união de fibras inteiras"*) é
  correta, e a conferência à mão que §5.2 publica para `E-tamanho` e `E-ordensStab` também;
- **a ponte com a fonte viva.** Cruzei `TAB_A` de `analise.js` contra
  `research/tarefas/T-053/outbox/tabelas/gate_orbitas_s1_311.csv` — 11 colunas × 29 órbitas,
  **0 divergências**. O dado embutido é o dado de T-053;
- **a contabilidade de §2, que é onde eu esperava achar folga.** As 31 chaves de invariância, as
  5 que herdam invariância de chave conferida e as 7 que nenhuma verificação cobre estão corretas
  rótulo a rótulo contra o código, e `31 + 5 + 7 = 43` fecha com o estrato 2. A frase *"Não
  afirmo que algum dos 7 varie dentro da órbita; afirmo que a linha 17 não os confere"* é a
  formulação certa e não a achei exagerada em lugar nenhum;
- **a varredura de completude de §0.7, que era o alvo mais promissor** depois de a própria
  entrega ter medido que as duas varreduras anteriores liam 6 de 63 linhas. Rodei a regex
  publicada: dá **74** linhas, e as sete que a seção nomeia (439, 440, 487, 517, 826, 921, 1277)
  são o que ela diz que são. Procurei o ponto cego que a regex teria por **polaridade** — ela
  enumera só as formas negativas (*"não é pequen"*, *"não satisfeita"*, *"não barra"*) e três
  numerais nus, e a propriedade declarada fala em classificar *"como pequena ou não pequena"*.
  Achei cinco linhas com classificação afirmativa fora dos 74 (242, 245, 827, 988, 1252) e **o
  ponto cego não existe**: 242, 827 e 1252 são continuações de linha de sentenças cuja primeira
  linha está nos 74 (241, 826, 1250), e 245 e 988 classificam P3 e P1, que a propriedade
  declarada não cobre. **Nenhuma classificação de P2 escapa.** O conserto do instrumento
  funcionou;
- **`T-078`.** §11 afirma que o critério de morte da tarefa filha já pede taxa exata por rótulo.
  Conferi em `research/tarefas/T-078/tarefa.md`: pede, e com limiar `1e-3` declarado. A frase é
  exata;
- **o achado 2 de `RC-T-077-r8` segue de pé nesta cópia, e não o reivindico como meu.** §8 elimina
  `E-rep` e `E-perfilLocalCanon` pela condição 2 lida **por rótulo** (taxa exata `1,000`), e julga
  `E-ordensStab` só pelas leituras **sobre `L`** da tabela de cinco linhas; §5.3 chega a oferecer
  `1,095e-4` como valor da condição 2 para o próprio `E-ordensStab`, e esse valor não está na
  tabela. §0.7 declara explicitamente que não o trata. Medi e confirmo o fato; a severidade é de
  quem o escreveu.

**O que eu não confiro, e digo em vez de calar:** não julguei conformidade, não fixei o corte de
"pequena" (`OP-686`), não reclassifiquei nem fechei parecer nenhum, e não reabri a leitura da
condição 2 que `RC-T-077-r3`, `-r5`, `-r7` e `-r8` disputam.

**Sobre a lista de exclusões do bundle (papel §2, pergunta 10).** Li `bundle/prova-contexto.md`:
12 exclusões e 11 referências não resolvidas. Para cada uma perguntei se a conclusão sobreviveria
à fonte estar dentro. A que mais importa é
`research/tarefas/T-075/outbox/codigo/verifica.js`, e a consequência dela **está declarada** —
§8 item 1 diz que o item (I) é `gate_orbitas_s1_311.js` verbatim e que concordar com ele é
autoconsistência de **uma** implementação, não medição independente. `RC-T-053-r2` está declarada
na errata de §9. Os 20 histogramas e o bundle de T-053 não tocam rótulo por órbita. **Nenhuma
exclusão mudaria a conclusão**, e a mais perigosa é a única que já vinha declarada.

## Oportunidades

- **`OP-730`** (criada nesta rodada, ao encaminhar a proposta 8 da entrega): classe de caractere
  com acento em regex de varredura casa zero linhas e falha em silêncio. Remedi na cópia final
  antes de encaminhar — o padrão com classe acentuada para "rótulos" casa **8** linhas contra
  **68** da alternância explícita, e o de "não satisfeita" casa **0** contra **6**. É o
  instrumento, não o experimento;
- **o achado 1 deste parecer é de instrumento antes de ser desta tarefa, e registro a
  generalização sem transformá-la em exigência:** *controle fora do conjunto de descoberta
  reportado como binário não é controle quando o rótulo pode ser injetivo no universo estendido*.
  A rota barata é a mesma que `T-078` já adotou — taxa exata de censo, com limiar declarado — e
  ela cabe em qualquer varredura de rótulo contra alvo fixo. Não abro oportunidade nova por isto
  nesta rodada: `OP-653` e `OP-686` já cobrem o eixo do agregado e o do corte, e o achado 1 acima
  já carrega a medição e o bloco regenerável;
- **número verificável que a entrega tem e não publica:** a segunda maior contagem entre os
  118.755 alvos é **19**. É ela que torna a perna 1 (*"qualquer que fosse o achado estrutural"*)
  falseável em vez de plausível — `19 < 30` é a demonstração, e o máximo `33` sozinho não é. Vale
  uma linha em §8, e não é defeito: é reforço que está faltando.
