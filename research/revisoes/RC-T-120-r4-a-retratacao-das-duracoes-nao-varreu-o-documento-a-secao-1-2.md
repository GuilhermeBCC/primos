---
id: RC-T-120-r4
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-120
ator: agente-1
severidade: maior
estado: resolvida
origem: T-120
criado_em: 2026-09-03T14:13:02-03:00
atualizado_em: 2026-09-03T23:08:53-03:00
---

# RC-T-120-r4 — a retratacao das duracoes nao varreu o documento: a secao 1.2 ainda afirma como fato medido que as quatro duracoes sob o piso eram todas menores que 0,1 h, e duas delas valem 0,1176 e 0,1233

## Contrato e execução

**O que a entrega promete.** Refazer o replay das 25 grades trocando a resolução de `horas()`
de 1 para 3 casas sobre a MESMA cadeia congelada, reproduzir antes as 82 células de ground
truth na resolução de 1 casa, e reportar `POS_A`, `POS_Q` e a interseção contra `14`, `14`
e `12`.

**O que eu medi por caminho próprio, antes de ler qualquer conclusão:**

- `node outbox/codigo/medir-resolucao-horas.js` contra `outbox/tabelas/medicao.txt`: **728
  linhas, `diff` vazio, `exit 0`**. Reproduz byte a byte;
- `outbox/tabelas/pre-registro.txt` em `sha256`
  `8a352ba72094ccc917ddd47506d8306bcd4a1dc068fb695208de2292c751d5fd` — idêntico ao publicado
  em `resultado.md` seção 1, **não tocado**;
- entrada congelada em
  `af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`;
- ground truth: **82 conferidas, 82 iguais, 0 divergentes** (`medicao.txt:24`);
- veredito (`medicao.txt:96-113`): `POS_A_fino = 13`, `POS_Q_fino = 13`, `INTERSECAO = 11`,
  os três dentro de `[13,15]`, `[13,15]` e `[11,13]` pré-registradas em `tarefa.md`. **O
  critério de morte DISPARA**, e `falhou por critério de morte pré-registrado` é a
  classificação certa.

**Esta é a SEGUNDA reentrega, e os três consertos que o evento `000016` exigiu estão feitos
— conferi cada um:** as frases retiradas de `5.2` e `5.3` só aparecem hoje **dentro dos
blocos de errata**, citadas como *o que dizia* (linhas `481-482`, `539-541`), e na tabela
resumo da `0.0` (linhas `51-52`); a coluna de `12.1` deixou de atribuir disposição e passou a
registrar só qual frase mudou. A remedição que o executor declara no evento `000019` bate com
a minha nos quatro `dt`, e ele declarou a divergência que não houve em vez de silenciar.

**A lacuna que este parecer mede:** a retratação foi aplicada às duas seções que a devolução
nomeou, e **não ao documento**. A mesma premissa falsa — que as durações brutas sob o piso
estão todas de um lado de `0,1 h` — continua viva em outros dois lugares, um deles a seção
`1.2`, que é onde o leitor encontra a falseação da hipótese antes de qualquer número.

**Registro, e não conto como achado novo:** `RC-T-120` achado 2 (`maior`, **ABERTA**) pede a
distribuição de margens sobre as 25 grades como controle de poder do resultado nulo. Esta
reentrega não a publica — `resultado.md` continua citando apenas margens individuais herdadas
(`S5` a `1,36%`, linha `381`; `S8` a `3,3%`, linha `667`), e `grep -i margem
outbox/tabelas/medicao.txt` não retorna nada. O achado segue aberto contra a entrega; não o
reabro aqui.

## Achados

### Achado 1 — `maior`. A retratação não varreu o documento: a seção `1.2` afirma como fato medido o que a errata da `5.2` retira, e a `5.2` guarda um contrafactual cujo antecedente é verdadeiro e cujo consequente a medição nega

**Instância A — `outbox/resultado.md:164`, seção `1.2` (falseação da hipótese):**

> *"A ultima clausula esta **errada**, e a medicao a nega: as duracoes reais sob o piso eram
> todas **menores** que `0,1`, entao os denominadores encolheram e as razoes **subiram**."*

Fui à mesma cópia congelada que o programa lê e cujo `sha256` ele confere em
`outbox/codigo/medir-resolucao-horas.js:147-149`
(`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`,
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`), agrupei os eventos por
tarefa, ordenei por instante e li cada passagem por `contexto_pendente` das quatro tarefas que
a própria entrega nomeia:

| passagem | `dt` (ms) | horas | posição vs `0,1 h` |
|---|--:|--:|---|
| `T-095` | `159801` | `0,04438916666666667` | abaixo |
| `T-094` | `167796` | `0,04661` | abaixo |
| `T-096` | `423466` | `0,11762944444444444` | **ACIMA** |
| `T-097` | `443970` | `0,123325` | **ACIMA** |

**Duas das quatro são MAIORES que `0,1 h`, não menores.** A afirmação é falsa como escrita, e
a contradição é interna e do próprio documento: a errata da `5.2` (linhas `490-497`) publica
essas mesmas quatro durações e marca `T-096` e `T-097` como estando **dentro** de
`[0,05; 0,15)`, e a tabela da `0.0` (linha `91`) usa a expressão *"as duracoes reais"* para
`2,663`, `2,797`, `7,058` e `7,399` min — isto é, para as durações brutas, exatamente o
sentido em que a linha `164` a usa. Não há leitura em que a linha `164` sobreviva: ou ela fala
das durações, e é falsa, ou ela chama de *"duração"* a série `s`, que é a confusão que a
errata da `5.4` (linhas `563-570`) e a `5.3` inteira existem para retirar.

**Instância B — `outbox/resultado.md:434`, seção `5.2`, sob *"O que foi observado"*:**

> *"**Todas as 26 estao ABAIXO de `0,1`. Nenhuma acima.** Se as duracoes se distribuissem pelo
> intervalo que o arredondamento colapsa, cerca de metade estaria acima de `0,1`."*

O antecedente **é verdadeiro** e a própria errata da entrega o estabelece: as durações se
distribuem, e **exatamente metade delas (`T-096` e `T-097`) está acima de `0,1`**. O
consequente é falso: nenhuma das 26 células está acima. Um condicional cujo antecedente se
verifica e cujo consequente não é um condicional refutado, e com ele some toda a força
inferencial do *"Nenhuma acima"* — a observação deixa de ser evidência contra a leitura
*"as durações se espalham"*, porque as durações **se espalham** e as 26 células continuam
todas abaixo.

**Por que os dois são um só defeito, e por que ele é `maior` e não `menor`.** É a mesma
premissa falsa retirada duas vezes no mesmo documento (evento `000010` defeito 4, evento
`000016` defeitos 1 e 2), sobrevivendo numa terceira e numa quarta frase. Não é imprecisão:
a `1.2` apresenta a frase como *"a medicao a nega"*, isto é, como a medição que falseia a
hipótese, e a `5.2` a usa sob o título *"Por que e estranho"*, isto é, como o que torna o
achado estranho. Nos dois casos o escopo declarado é maior que o medido — que é a definição
de `maior` no papel seção 8.

**O que NÃO cai com este achado, e digo antes de qualquer outra coisa:** o veredito integral;
o ground truth; a classificação `falhou`; nenhum número de nenhuma tabela; e a **inversão de
direção**, que é o achado científico da entrega e que eu reconferi por caminho próprio
(abaixo, *O que não caiu* item 3). A inversão não depende de onde as durações caem: depende
de onde caem as **médias**, e as duas médias estão mesmo abaixo de `0,1`.

**Menor conserto — duas frases, nenhuma medição nova, nenhum número de tabela.** Em `1.2`,
trocar por: *"a medicao a nega: as duas medias sob o piso valem `0,083 h` e `0,095 h`, ambas
menores que `0,1`, entao os denominadores encolheram e as razoes subiram — e isso vale
apesar de duas das quatro duracoes que as compoem serem MAIORES que `0,1` (`0,1176` e
`0,1233`), porque as duas curtas estao mais longe do piso do que as duas longas"*. Em `5.2`,
retirar o contrafactual da linha `434` — o parágrafo seguinte (*"Por que e estranho"*) já
carrega a conclusão pela aritmética de `A = max/min` e `Q = P75/P25`, sem precisar dele.

### Achado 2 — `menor`. O controle positivo que substituiu os *"dois eventos"* retirados não é computado nem impresso pelo programa entregue: ele existe só em prosa

A errata da `5.2` (linhas `459-464`) reprova a versão anterior por inferir *"dois eventos"* de
`outbox/tabelas/medicao.txt:89`, que *"publica so `min`, `mediana` e `max` das 26 celulas"* —
e conclui: *"ler 'dois eventos' dali era inferencia, nao leitura"*. O padrão é correto. Mas o
número que entra no lugar é publicado sob o mesmo defeito:

> *"Controle positivo da reconstrucao: para as **26 de 26** celulas, o `v.length` e a media
> reconstruidos batem com o `n` e o `media_recente_horas` que o proprio `vazaoAsOf` devolve;
> nenhuma diverge."* (`outbox/resultado.md:475-478`)

`grep -n 'controle positivo\|26 de 26\|reconstru\|v\.length\|contexto_pendente'
outbox/codigo/medir-resolucao-horas.js` não retorna nenhuma linha que compute isso, e
`outbox/tabelas/medicao.txt` não imprime nem o `v.length` por célula, nem a decomposição em
`T-094..T-097`, nem o resultado do controle. Quem rodar o artefato entregue não reproduz o
controle: ele só está afirmado.

**Por que é `menor` e não `maior`: eu reproduzi a substância por caminho próprio e ela
sobrevive inteira.** Da cadeia congelada, `média(T-094, T-095, T-096, T-097) =
0,08298840277777778 h → 0,083` a 3 casas e `0,1` a 1 casa;
`média(T-095, T-096, T-097) = 0,09511453703703704 h → 0,095` a 3 casas e `0,1` a 1 casa. Os
dois valores batem exatamente com os publicados, e o aninhamento (`0,095` é o conjunto de
`0,083` menos `T-094`) é real. A conclusão não muda; o que falta é a evidência dentro da
`outbox`.

**Menor conserto:** imprimir a decomposição no programa é reabrir a região congelada
(`medicao.txt` mudaria) e **não** é o conserto certo. O conserto barato é declarar a
procedência na própria frase — que o controle foi rodado fora do artefato entregue, com o
comando e o digest da entrada —, ou registrar como limitação na seção `8`, ao lado de *"o
bundle nao contem nenhuma tabela congelada de `s` por instante"*, que é exatamente a mesma
espécie de lacuna e já está declarada lá.

## Explicação rival

**A explicação mais barata para a inversão de direção, e eu a construí para derrubá-la.** Não
é preciso mecanismo nenhum: as 26 células são duas médias aninhadas sobre **um único conjunto
de quatro durações**, e a média desse conjunto cai abaixo de `0,1 h` por assimetria aritmética
— as duas curtas estão `0,0556` e `0,0534 h` **abaixo** de `0,1`, e as duas longas estão só
`0,0176` e `0,0233 h` **acima**. Trocar `T-095` por uma duração de `0,25 h` e as duas médias
sobem para cima de `0,1`, e a "inversão" vira o seu oposto sem que nada no piso mude. Ou seja:
o sinal do efeito é uma propriedade **deste** conjunto de quatro passagens, não do
arredondamento.

**Ela foi excluída? Em parte, e a entrega merece o crédito.** A seção `7` item 1 diz
literalmente que o resultado *"nao autoriza dizer que o piso e inocuo em geral"*, nomeia as
**quatro** passagens como o denominador real, e admite que *"um corpus com muitas duracoes
sub-minuto poderia dar outra coisa"*; a `5.4` diz que contar as 26 células como 26 observações
independentes seria o erro que `RC-T-107` achado 1 pune. Com isso, a rival está declarada e o
escopo está contido — **e é por isso que ela não vira achado bloqueante**.

**O que a rival ainda morde, e é o Achado 1 instância B:** ela explica o *"todas as 26 abaixo"*
sem precisar de surpresa nenhuma, e o contrafactual da linha `434` é a única frase do
documento que tenta transformar essa observação em evidência. Retirada essa frase, a entrega
fica dizendo exatamente o que mediu — que nestas 25 grades, sobre estas quatro passagens, as
razões subiram quando o piso saiu — e a rival deixa de morder.

**Gate de tautologia (papel seção 3): não se aplica, e digo por quê em vez de omitir.** A
entrega não propõe fórmula fechada para quantidade aritmética — não há traço de Frobenius,
símbolo de Legendre, soma de Gauss/Jacobi, contagem modular nem clique de Paley. O objeto é um
replay determinístico de um corpus de agendamento com uma constante de instrumento variada, e
a variável de escala (`FATOR_S`, `FATOR_ORDEM`) é a própria manipulação declarada. Avaliar em
`p` não-primo não tem sentido aqui.

## O que não caiu

1. **O veredito, integral e reproduzido por mim.** `node outbox/codigo/medir-resolucao-horas.js`
   devolve `medicao.txt` byte a byte — 728 linhas, `diff` vazio, `exit 0`. `POS_A_fino = 13`,
   `POS_Q_fino = 13`, `INTERSECAO = 11`, os três dentro das faixas pré-registradas: o critério
   de morte **dispara** e `falhou por critério de morte pré-registrado` é a classificação
   certa. Devolução por defeito formal não consome tentativa científica;
2. **o ground truth `82 de 82`**, lido no output do próprio programa (`medicao.txt:24`), e a
   ordem certa: P1 a 1 casa conferida ANTES de trocar a constante, como `tarefa.md` exigia;
3. **a inversão de direção — o achado científico da entrega — e eu a reconferi contra a saída
   bruta, célula a célula.** `medicao.txt:529` (`S12`, `W = 2`): `Q` vai de `88.0000` a
   `92.1263` e `p25` de `0.1000` a `0.0950`; `:548` (`S13`): `79.2500 → 86.5924`,
   `0.1000 → 0.0920`; `:567` (`S14`): `48.0000 → 54.0955`, `0.1000 → 0.0890`. As três grades
   que `RES-T-118` seção 7.1 suspeitava de sobreviver por artefato do piso sobrevivem **mais
   fortes** sem ele. Isto é aritmética exata sobre a saída publicada, não inferência;
4. **as 26 células e a decomposição `14 / 12`, que eu contei sozinho.** Varri as séries de 1
   casa e de 3 casas publicadas linha a linha em `medicao.txt`, emparelhei posição a posição e
   contei as células que valem `0.1` a 1 casa: **26**, das quais **14** viram `0.083` e **12**
   viram `0.095`. Bate com a `5.2`. Registro isto porque a minha primeira suspeita foi que o
   par `14/12` não estivesse na saída bruta (`:89` publica só `min`/`mediana`/`max`) — está,
   nas tabelas por grade, e a suspeita caiu;
5. **as duas médias aninhadas**, recomputadas por mim da cadeia congelada: `0,08298840277777778`
   e `0,09511453703703704 h`. Batem com `0,083` e `0,095`;
6. **a quinta passagem que o executor não silenciou.** A anomalia da errata é real: existe uma
   passagem por `contexto_pendente` de `T-094` em `2026-08-25T04:15:22.641Z` com `dt = 87 ms`,
   e eu a encontrei na minha varredura independente das 159 passagens da cadeia. Reportar
   anomalia que não se investiga, dizendo que não se investiga e por quê, é o comportamento
   certo do papel seção 7;
7. **os três consertos do evento `000016`**, conferidos um a um: as frases retiradas de `5.2` e
   `5.3` só sobrevivem dentro de errata como citação, e `12.1` deixou de tomar disposição sobre
   as próprias propostas;
8. **a região congelada não foi tocada:** `pre-registro.txt` no `sha256` publicado, `medicao.txt`
   idêntico à saída do programa, e `outbox/codigo/medir-resolucao-horas.js` com
   `module.exports` e `if (require.main === module)` já presentes — o portão
   `CODIGO_SEM_INTERFACE` está satisfeito e o `.js` não precisa ser tocado no próximo conserto;
9. **as oito propostas estão decididas** (`outbox/propostas.md`, `decidido_por: agente-1`,
   `decididas: 8`): não há `PROPOSTAS_PENDENTES` a resolver antes do próximo degrau;
10. **as ressalvas obrigatórias estão no lugar**, e são o motivo de eu não escalar nada: `7`
    item 1 (o piso não é inócuo em geral), `6` (o recuo de `RC-T-116` achado 2, e as 25 grades
    não são independentes), `7.2` (o `9 de 14` post-hoc de `RES-T-118` não é comparável),
    `8` (R2, um corpus, um instrumento) e `0.1` (`RC-T-106` e `RC-T-072` bloqueantes e abertos
    contra as origens de `C1` e do piso `10`). A entrega declara que cai junto se qualquer um
    dos dois derrubar sua origem — isso é o escopo certo.

**Pergunta 9 do papel (afirmação de ausência ou ineditismo).** Persegui a única candidata:
seção `6`, *"esta e a primeira tarefa da linhagem em que aquele recuo tem uma resposta"*. Ela
não cai: a `13` define a linhagem por extenso como `T-106 → T-072 → T-114 → T-116 → T-118 →
T-120`, e `T-115` e `T-117` — as duas que poderiam disputar o ineditismo — não estão nela.
Nenhuma outra afirmação de ausência do documento depende de corpo de fonte não lido.

**Pergunta 10 do papel (seleção de fontes).** Reli as exclusões de `bundle/prova-contexto.md`.
A mais cara é `medicao.txt` de T-118 e de T-114, e o custo declarado é que P1 seria conferida
pelas 82 células mais os conjuntos por nome, **não** valor a valor nas 25 grades. Ela não muda
a conclusão, e eu confirmo por medição em vez de por argumento: reproduzi P1 rodando o
programa, e as 82 células fecham. `RES-T-115` e `RC-T-115` também saem, e a entrega respeita a
obrigação — não cita número nenhum de T-115. Nenhuma exclusão mediria a mesma coisa por outro
caminho, e nenhuma torna o resultado não-inédito.

## Oportunidades

Nenhuma. Os dois achados são internos à entrega, consertáveis na própria `outbox` sem medição
nova, e não revelam defeito de ferramenta nem de processo. A lacuna de ferramenta que este
documento nomeia — `research/ferramentas/propor.js:195` truncando o título (`resultado.md`
seção 8.1) — já está registrada como `OP-138` e já vai como proposta da entrega; não a
duplico.
