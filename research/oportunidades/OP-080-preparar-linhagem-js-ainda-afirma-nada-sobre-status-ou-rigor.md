---
id: OP-080
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-038
papel_alvo: diretor
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-080 — preparar-linhagem.js ainda afirma 'nada sobre status ou rigor' quando a origem declara rigor em prosa fora do vocabulario de rotulos: em auditoria_split_irred_selberg_j_v1 o original promove o elo a R3 na linha 55 e o preparado nega

## Oportunidade

`transcrever()` só reconhece declaração que venha como **rótulo** (`Status:`, `Nível de rigor:`,
`Validade:`, `Classe de refutação:`) ou como **cabeçalho** desses mesmos rótulos; quando o
original declara rigor em **prosa**, o preparado imprime a negativa
`o original declara: nada sobre status ou rigor` — que é falsa sobre o documento, não sobre a
lista de padrões.

## Por que vale

`OP-039` consertou a forma cabeçalho (`## Status` com valor na linha seguinte) e foi encerrada.
O ramo que sobreviveu ao conserto é a **negativa em si**: a ferramenta continua afirmando
ausência sempre que não casa, e o comentário do próprio arquivo
(`preparar-linhagem.js:58-59`) já enuncia a regra que ela viola —
*"Transcrever de menos e pior que nao transcrever: afirma ausencia."*

**Medido em T-038**, lote `sato-s2-auditoria`, prefixo `STV`:

- `obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_split_irred_selberg_j_v1.md`
  (68 linhas, inteiramente dentro da janela de 80 que `transcrever()` lê) declara, sob
  `## Decisao`, na **linha 55**: *"O elo split/irredutivel e promovido a **R3** (prova formal
  em ...)"*, e na linha 43 registra *"`PASSOU` em 21/21 primos"*;
- o preparado `research/tarefas/T-038/outbox/linhagens/stv/STV-auditoria-split-irred-selberg-j-v1.md`
  imprime `> - **o original declara:** nada sobre status ou rigor`;
- a **própria lista de entrada** da tarefa
  (`research/migracao/inventario-bruto/sato-s2-auditoria.jsonl`, sha256
  `0b7311765bf1148a5aab4907e951d81c51df3cc960d541de404b2aa508246083`) registra, para esse
  caminho, `estado_aparente: "Resultado PASSOU em 21/21 primos testados."` — a informação
  que desmente a negativa estava dentro do insumo conferido.

**Passivo canônico: zero.** Varridos os 402 preparados de `research/linhagens/` que trazem o
bloco `o original declara`: 266 imprimem a negativa, e **0** deles tem origem que declare pela
regra estrita (`promovido a R[0-4]`, `R[0-4] local|documental|operacional|combinatorio|exploratorio`,
linha `status:`, `status_global:`, `nivel_rigor:`, nas 80 primeiras linhas). O instrumento foi
conferido contra o caso conhecido: a mesma regra **casa** a linha 55 de
`auditoria_split_irred_selberg_j_v1`. Ou seja, a superfície canônica está limpa deste ramo e o
caso de T-038 seria **o primeiro a entrar** — motivo pelo qual ele foi barrado antes do
`aplicar`, e não depois.

O que se perde ao não fazer: o cabeçalho que o leitor encontra primeiro nega o que o corpo
afirma logo abaixo, numa linhagem cujo R3 foi **retratado** (`R-13`). Ler *"nada sobre rigor"*
num documento que promove um elo a R3 erra na direção mais cara que existe aqui.

## Custo estimado

Baixo, e menor que o de `OP-039`: não exige reconhecer forma nova de declaração. Basta a
ferramenta **omitir a linha** quando não casa nada, em vez de emitir a negativa
(`preparar-linhagem.js:213`). Encarece se o conserto tentar interpretar prosa — aí vira
classificação, que a preparação não pode fazer.

## Critério de morte

Rodar o transcritor corrigido sobre as 22 origens do lote `sato-s2-auditoria` e sobre uma
segunda linhagem já preparada. O conserto falhou se **(a)** algum preparado ainda afirmar
`nada sobre status ou rigor` sobre origem cuja janela de 80 linhas casa a regra estrita acima,
**ou (b)** a omissão da linha derrubar alguma das declarações que hoje são transcritas
corretamente — medido pela contagem: as 62 declarações citadas nos 22 preparados de T-038 têm
de continuar 62.

## Busca de duplicata

Buscada a fila por `preparar-linhagem`, `transcri`, `status`, `rigor` e `nada sobre`.
Encontradas quatro, e nenhuma cobre este ramo:

- `OP-039` (encerrada, **consertada**) — forma cabeçalho `## Status`. O conserto está no código
  e funciona; esta oportunidade é o resíduo dele;
- `OP-044` (encerrada) — duplicata declarada de `OP-039`;
- `OP-075` (aberta) — declaração **casada** e cortada na primeira linha física. Aqui não há
  casamento nenhum;
- `OP-079` (aberta) — rótulo casado com **valor vazio** (`Status:` com o valor em cerca `txt`).
  Aqui não há rótulo.

## Decisão

**Parcialmente consertada em 2026-08-15, e o que ficou de fora está declarado.**

Esta oportunidade tem duas metades, e só uma foi resolvida:

| metade | estado |
|---|---|
| a negativa é *"falsa sobre o documento, não sobre a lista de padrões"* | **resolvida** |
| `transcrever()` não reconhece rigor declarado em **prosa** | **não resolvida** |

**Por que não persegui a prosa.** Cada conserto anterior desta função acrescentou um
padrão e deixou o defeito de pé para o formato seguinte — quatro vezes seguidas. Prosa não
tem forma fechada: um padrão que reconheça *"o método é exploratório e não pretende rigor
formal"* vai errar em outra frase, e desta vez errando para **mais** — transcrevendo como
declaração o que é comentário. Transcrever demais é pior que transcrever de menos, porque
atribui rigor que o original não declarou, e a fase `preparada` proíbe atribuir.

**O que resta, para quem retomar:** decidir se `transcrever()` deve tentar prosa. A saída
barata é não tentar — a negativa já não mente, e a fase `migrada` é onde alguém lê o
documento inteiro. A saída cara é um classificador, que precisaria do seu próprio critério
de morte.

## A raiz é a negativa, e ela era uma asserção falsa assinada pela ferramenta

Quando `transcrever()` não reconhecia nada, o cabeçalho do preparado imprimia:

> `> - **o original declara:** nada sobre status ou rigor`

Isso afirma algo sobre o **documento** a partir do que só se sabe sobre a **lista de
padrões**. E mentiu uma vez por formato, cada um consertado acrescentando um padrão e
deixando a mentira de pé para o próximo:

| formato do legado | quem pegou |
|---|---|
| cabeçalho Markdown com valor na linha seguinte | `OP-039` |
| rótulo depois de barra; veredito em negrito com prosa | `OP-042`/`OP-045`/`OP-049` |
| rótulo depois de travessão, no título | `OP-092` |
| rigor declarado em prosa | `OP-080` |

A linha agora relata a **varredura**:

> `> - **nenhum rotulo de status ou rigor reconhecido** nas 80 primeiras linhas. Isto e
> sobre a varredura, nao sobre o original: ele pode declarar em prosa ou em forma nao
> prevista, e a leitura cabe a fase `migrada`.`

Deixou de ser afirmação falsa e passou a ser afirmação verdadeira, com a decisão devolvida a
quem classifica. **Isto não faz `transcrever()` entender prosa** — não fecha `OP-080` no
mérito —, mas tira o dano: o preparado não desmente mais o original com a assinatura da
ferramenta.

Travado por teste em `operacao.test.js` que confere as três formas novas **e** que a negativa
antiga não volta.
