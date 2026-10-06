---
id: RC-T-155
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-155
ator: agente-3
severidade: bloqueante
estado: resolvida
origem: revisao de merito, faixa em_revisao
criado_em: 2026-09-15T12:56:13-03:00
atualizado_em: 2026-10-05T23:36:19-03:00
---

# RC-T-155 — deduplicarChunks descarta o sobrevivente escolhido por fase quando um terceiro duplicata coincidente existe no grupo

## Contrato e execução

T-155 promete (`tarefa.md`, criterio de morte): "falha se, depois da deduplicação, o número de
chunks não cair pelo menos 30% ao reincluir `research/linhagens`, ou se alguma entidade em fase
`migrada` continuar apontando para `fontes-legadas`." `resultado.md` declara os dois critérios
`passou`, o segundo "por vacuidade" (zero entidades em fase `migrada` hoje).

O que o artefato de fato garante é menos do que o texto da seção 4 afirma. `resultado.md`
diz, sobre o critério 2: "isso não invalida a implementação — a lógica é simétrica em
`origem_atual`, e o teste de código cobre os dois ramos". Medido diretamente contra
`deduplicarChunks` (a mesma função, importada de `outbox/codigo/medir-dedup-t155.js`, rodada
nesta revisão sem alteração): a lógica de escolha por fase está correta isoladamente, mas o
passo seguinte do mesmo algoritmo — o dedup genérico que decide o sobrevivente quando restam
mais de um chunk no grupo — **ignora a decisão de fase já tomada** sempre que um terceiro
chunk coincidente (sem relação com `propriedade.md`) compartilha o mesmo grupo. A lacuna entre
o prometido ("nenhuma entidade migrada aponta para legado") e o que o código de fato faz
("o sobrevivente é sempre `restantes[0]`, mesmo quando uma decisão de fase já escolheu outro
chunk") é o achado abaixo.

## Achados

### 1 — bloqueante: o dedup genérico sobrescreve a decisão de fase em grupos com 3+ membros, e isso já acontece 279 vezes no corpus atual

Em `indexar-corpus.js` e na cópia idêntica `outbox/codigo/medir-dedup-t155.js`,
`deduplicarChunks` (ambos arquivos, mesma lógica):

```js
const restantes = grupo.filter((chunk) => !descartados.has(chunk));
mantidos.push(restantes[0]);
removidosGenericos += restantes.length - 1;
```

Isto é executado incondicionalmente após o laço que decide `ladoAutoritativo` por fase. Quando
um grupo de duplicatas tem **exatamente 2 membros** (o par `origem_legada`/`destino` de uma
entidade), `restantes` fica com 1 elemento após a decisão de fase e `restantes[0]` É o
sobrevivente escolhido — correto. Mas quando o grupo tem **3 ou mais membros** — porque um
terceiro arquivo, sem nenhuma relação com a entidade de `propriedade.md`, coincide byte a byte
com o mesmo texto (por exemplo, uma cópia adicional em `artigos/_outros-do-legado/`) —
`restantes` continua com mais de 1 elemento depois de descartar só o perdedor do par, e o
código empurra `restantes[0]` **na ordem em que os arquivos foram varridos** (alfabética),
não o `ladoAutoritativo` que a própria função acabou de calcular. O `mantido` gravado em
`meta.dedup.decisoes_por_fase` passa a descrever um arquivo que **não é** o que de fato entra
no índice.

**Medido, não hipotético.** Reexecutei `deduplicarChunks` com os mesmos dados reais que
`medir-dedup-t155.js` usa (`indicesPropriedade` sobre `propriedade.md` vigente,
`listarArquivosDe`/`coletarChunks` sobre o corpus vivo), instrumentando cada grupo para
comparar `ladoAutoritativo.arquivo` (o que a decisão de fase registra como `mantido`) contra
`restantes[0]` (o que de fato sobrevive). Confirmação cruzada: os totais da minha reexecução
(`chunksAntes: 29597, chunksDepois: 20028, gruposComDuplicata: 7553, removidosPorFase: 7964`)
batem com os publicados em `outbox/tabelas/medir-dedup-t155.json` (29.581/20.014/7.553/7.964;
a pequena diferença de ~16 chunks é o próprio corpus vivo mudando entre as duas corridas, o
que o JSON já avisa em `corpus_e_vivo`).

Resultado da instrumentação: **279 dos 7.553 grupos com duplicata** (3,7%) têm decisão de fase
E mais de um membro restante depois dela — a condição exata que aciona o defeito. Nesses 279
grupos, **583 decisões de fase individuais** têm `mantido` divergindo do sobrevivente real.

Exemplo concreto e verificável, entidade `PSQ-PREPRINT-SCHOOF-M2`
(`research/migracao/propriedade.md:233`, fase `validada`, `origem_atual: obsidian`):

- grupo de 3 chunks com o mesmo `sha256(texto)`:
  `artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md`,
  `fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md` (origem_legada),
  `research/linhagens/psq/PSQ-preprint-schoof-m2.md` (destino);
- a decisão de fase corretamente escolhe manter o lado `fontes-legadas` (fase `validada`,
  `origem_atual = obsidian`, então o legado é o autoritativo) e descarta
  `research/linhagens/...`;
- mas `restantes` ainda tem 2 membros (`artigos/...` e `fontes-legadas/...`), e como
  `artigos/...` vem primeiro em ordem alfabética, é ELE que sobra em `mantidos` — não
  `fontes-legadas/...`, que é o que `decisoes_por_fase` registra como `mantido`.

O efeito não é "ficou com o lado errado da fase" — é pior: o índice final não contém **nenhum
dos dois lados da entidade** (nem legado, nem destino), e sim um terceiro arquivo alheio a
`propriedade.md` que por coincidência tem o mesmo texto. A tabela de auditoria que
`resultado.md` seção 3 promete ("a decomposição, para que a promoção futura para `migrada` de
qualquer entidade seja auditável sem reler código") mente sobre qual arquivo está de fato
indexado, para 583 decisões já hoje.

**Isto contradiz diretamente a seção 4 do `resultado.md`** ("isso não invalida a implementação
— a lógica é simétrica... o teste de código cobre os dois ramos"): os dois ramos da regra de
fase estão corretos isoladamente, mas a interação com o passo genérico não foi coberta, e falha
de forma mensurável no corpus real, hoje, independente de qualquer entidade estar em fase
`migrada`.

**Consequência para o critério de morte 2, que é o motivo de existir desta tarefa.** O
critério não passou "por vacuidade" pura — ele passou porque nenhuma das 583 decisões afetadas
envolve hoje uma entidade `migrada` (todas as observadas nos exemplos são `validada`, e o
universo hoje é 261 `preparada` + 374 `validada` + 0 `migrada`). Mas a condição que aciona o
defeito (grupo com 3+ membros e decisão de fase) já ocorre 279 vezes na fase atual do
repositório. Nada no código muda esse padrão quando uma dessas entidades específicas mudar
para `migrada` — e se uma delas fizer parte de um dos 279 grupos, o critério de morte 2 será
violado (o índice não vai apontar nem para `research/`, que é o que o critério exige, nem
necessariamente para `fontes-legadas`, mas para o terceiro arquivo coincidente) sem que
nenhuma medição feita nesta entrega tivesse como prever isso.

**Menor conserto:** depois do laço de decisão por fase, se `decisoesDoGrupo.length > 0`,
escolher o sobrevivente entre os `ladoAutoritativo` decididos (por exemplo, o de menor
`arquivo` para manter determinismo) em vez de `restantes[0]` incondicional; só cair no
`restantes[0]` puro quando o grupo não teve nenhuma decisão de fase. Isto não muda a contagem
de `chunksDepois` (ainda sobra 1 por grupo) nem a métrica do critério 1 — só corrige qual
arquivo é esse 1, e torna `meta.dedup.decisoes_por_fase` verdadeiro de novo.

## Explicação rival

A explicação mais barata para o mesmo resultado numérico (32,3% de redução, criterio 1
`passou`) seria "o dedup está certo, só a decisão de QUAL sobrevive dentro de um grupo é
arbitrária e sem consequência". Não é o caso: a contagem agregada (quantos chunks sobrevivem)
é insensível a qual chunk específico sobrevive dentro do grupo, então o critério 1 (redução
≥30%) de fato não é afetado por este achado — é só o critério 2 e a auditabilidade declarada
que dependem de QUAL sobrevive, e é exatamente aí que a medição em si (números corretos) e a
interpretação (o índice resolve corretamente o ponteiro por fase) se separam. Descartei esta
explicação rival porque ela só cobre o critério 1; o critério 2 e a alegação de auditabilidade
da seção 3 dependem precisamente do detalhe que ela varre para debaixo do tapete.

## O que não caiu

- **O critério de morte 1 (redução ≥30%) sobrevive.** A contagem agregada não depende de qual
  chunk específico sobrevive dentro de um grupo, só de quantos sobrevivem — o achado acima não
  muda o número.
- **A decisão de decompor a redução em "atribuível a linhagens" (30,2%) vs. bruta (32,3%)** é
  honesta e não é afetada pelo achado — é uma partição por grupo tocar ou não
  `research/linhagens`, ortogonal a qual chunk sobrevive dentro do grupo.
- **A regra de qual lado é autoritativo por fase** (`origem_atual === "research" ? destino :
  origem_legada`) está correta e simétrica, como a seção 4 afirma — o defeito não está nesse
  cálculo, está no que acontece DEPOIS dele quando o grupo tem mais de 2 membros.
- **A entrega já registrou honestamente a vacuidade do critério 2** (nenhuma entidade migrada
  para testar) em vez de silenciá-la — a seção 4 do próprio `resultado.md` é o que tornou esta
  revisão possível de mirar exatamente no ponto certo.
- **A exclusão de `research/linhagens` e `fontes-legadas` do bundle congelado** (pergunta 10)
  é justificada: ambos são lidos ao vivo pela própria medição, então a exclusão do bundle não
  esconde nada que mudaria a conclusão — o defeito encontrado aqui foi medido contra o corpus
  vivo, não contra uma cópia congelada que poderia estar desatualizada.

## Oportunidades

Nenhuma oportunidade nova além das duas já confirmadas nesta rodada (`OP-736`, encaminhada a
partir de `outbox/propostas.md` proposta 1, e `OP-737`, proposta 2) — este achado já está
registrado como parecer bloqueante, não como oportunidade, porque ele impede a promoção como
escrita, e não é um risco futuro.
