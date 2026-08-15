---
id: OP-092
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-041 (agente-1, ato 1 do lote s5)
papel_alvo: montador-contexto
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-092 — transcrever() nao alcanca declaracao rotulada quando ela vem depois de travessao dentro de cabecalho: auditoria_tautologia_c6_resultado declara 'status_global: PASSOU' no proprio H1 e o preparado afirma 'nada sobre status ou rigor'

## Oportunidade

`transcrever()` em `research/ferramentas/preparar-linhagem.js` tem duas rotas para achar uma
declaracao: a rota de **cabecalho** (`PADROES_CABECALHO`), que exige que o cabecalho contenha
**somente** o rotulo, e a rota de **segmento** (`PADROES_DECLARACAO` sobre `segmentos(linha)`),
que so quebra a linha em `|`. Quando o legado escreve o rotulo **no meio de um cabecalho, depois
de um travessao**, nenhuma das duas alcanca — e o preparado imprime a negativa `nada sobre
status ou rigor` sobre origem que declara na **primeira linha do arquivo**.

## Por que vale

**Medido em T-041** (ato 1, lote `sato-s5`, prefixo `STV`), contra a copia congelada em
`research/tarefas/T-041/bundle/arquivos/`:

`obsidian/labs/sato_tate_vertical_cliques/auditorias/auditoria_tautologia_c6_resultado.md`
declara, na **linha 1**, no proprio titulo do documento:

    # Auditoria de Tautologia do dataset W3 (c6) — status_global: PASSOU

e repete na linha 52: `status_global: PASSOU` — **5 campos aritmeticos, 0 tautologicos.**
O preparado `research/tarefas/T-041/outbox/linhagens/stv/STV-auditoria-tautologia-c6-resultado.md`
imprime `> - **o original declara:** nada sobre status ou rigor`.

As duas rotas falham por motivos independentes, e o conserto de uma nao conserta a outra:

| rota | por que nao alcanca |
|---|---|
| cabecalho (`PADROES_CABECALHO`) | o padrao e ancorado no fim e exige cabecalho **so** com o rotulo; aqui o `#` carrega titulo + travessao + rotulo |
| segmento (`segmentos()`) | quebra a linha **so** em barra vertical; o separador aqui e travessao, e a linha inteira nao casa o padrao de rotulo porque `status_global` tem `_global` entre `status` e os dois-pontos |

**Dois defeitos somados, e ambos verificaveis isoladamente.** Mesmo que o vocabulario passasse a
incluir `status_global:`, a linha 1 continuaria perdida pela ancoragem; mesmo que a ancoragem
cedesse, `status_global` continuaria fora do vocabulario. A linha 56 de
`STATUS_GLOBAL_POS_512.md` (`status_global: PASSOU`, sozinha na linha) isola o segundo: rotulo
no inicio da linha, valor na mesma linha, e ainda assim nao transcrito.

**Por que este caso e caro em particular.** `auditoria_tautologia_c6_resultado.md` e a auditoria
que **absolveu** o dataset `W3` de tautologia dentro do arco `c6` — o mesmo arco cujo claim de
sobreajuste o `DOSSIE_C6` refutou e cuja formula `R-13` retratou. Quem ler o preparado na fase
`preparada` para decidir promocao le "nada sobre status ou rigor" sobre um documento cujo
**titulo** e um veredito `PASSOU`. Numa linhagem com R3 retratado, apagar o veredito do
cabecalho erra na direcao mais cara.

## Custo estimado

Baixo, e separavel em duas partes independentes:

1. **vocabulario** — aceitar `status_global`, `status_local`, `nivel_rigor` como variantes de
   rotulo (a regra estrita de `OP-080` ja os enumera para **detectar**; aqui e para **casar**);
2. **alcance** — `segmentos()` quebrar tambem em travessao e o ramo de cabecalho aceitar rotulo
   **embutido** em titulo, em vez de exigir cabecalho isolado.

O que encareceria: quebrar em travessao aumenta o falso positivo em prosa, e por isso a mudanca
pertence ao ramo de **rotulo com dois-pontos**, nao a varredura livre.

## Criterio de morte

A tarefa derivada **falha** se, apos a correcao, uma reexecucao de `preparar-linhagem.js` sobre
`sato-s5.jsonl` nao transcrever `status_global: PASSOU` para
`STV-auditoria-tautologia-c6-resultado` — ou se transcrever declaracao onde a origem nao declara,
em qualquer um dos outros 44 preparados do lote (regressao por falso positivo, que e o risco real
de afrouxar o padrao). Uma tentativa. Se afrouxar o padrao produzir falso positivo em mais de 1
dos 45, a via "quebrar em travessao" esta errada e o conserto e so o vocabulario.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` por termo exato: `status_global`, `vocabulario de
rotulos`, `segmentos(`, `PADROES_CABECALHO`, `transcrever`, `nada sobre status ou rigor`.

- **`OP-080` (aberta)** — a vizinha mais proxima, e **nao cobre esta**. `OP-080` e o ramo da
  **prosa**: origem que declara rigor *sem rotulo nenhum*, e a ferramenta nega. Aqui o rotulo
  **existe**, tem dois-pontos e valor na mesma linha. `status_global` aparece em `OP-080` apenas
  dentro da **regra estrita de deteccao** que ela usou para provar a superficie canonica limpa
  ("linha `status:`, `status_global:`, `nivel_rigor:`") — regra **ancorada em linha**, que
  continuaria perdendo a linha 1 deste caso. Consertar `OP-080` nao fecha esta;
- **`OP-075` (aberta)** — ramo de **cabecalho** com elisao: o cabecalho e reconhecido e a
  declaracao sai cortada. Aqui o cabecalho **nao e reconhecido**, porque carrega titulo junto;
- **`OP-079` (aberta)** — ramo de **segmento** com valor em bloco cercado: o rotulo casa e o
  valor sai vazio. Aqui o rotulo **nao casa**, e o valor esta na mesma linha fisica;
- **`OP-039` (encerrada)** — consertou `## Status` com valor na linha seguinte. Ramo distinto,
  ja fechado;
- **`OP-082` (aberta)** — defeito do **encadeamento montagem -> criterio de aceitacao**, nao da
  ferramenta. Esta oportunidade e uma das causas que alimentam aquela: e por este ramo que o
  zero de `auditoria_tautologia_c6_resultado` chegou ao criterio de aceitacao 4 de `T-041` como
  "verdade conferida". Citada, nao duplicada.

Nenhuma oportunidade aberta cobre "rotulo de declaracao embutido em cabecalho depois de
travessao". Nova.

## Decisão

**Consertada em 2026-08-15.** O caso medido em `T-041` foi reproduzido antes de qualquer
conserto e passa a ser reconhecido:

```
linha 1: # Auditoria de Tautologia do dataset W₃ (c₆) — status_global: PASSOU
antes:  transcrever() => []
agora:  transcrever() => ["status_global: PASSOU"]
```

Duas causas, e as duas foram fechadas:

1. **`segmentos()` só quebrava em `|`.** Agora quebra também em travessão (`—`, `–`), que
   é como o legado separa declaração do resto do título;
2. **o rótulo exigia dois-pontos colados em `status`.** `status_global:` e `status_final:`
   são o mesmo rótulo com sufixo, e agora casam.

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
