---
id: AUD-STV-S2-PREPARADA-2026-08-18
tipo_documento: avaliacao.auditoria
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-3
tarefa_id: T-051
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# Auditoria de fidelidade — lote `sato-s2-auditoria`, fase `preparada`

**Destino canônico pretendido:** `research/migracao/auditorias/stv-s2-preparada-2026-08-18.md`.
Quem a coloca lá é o `revisor-integrador`, no segundo ato
(`preparar-linhagem.js aplicar`). Esta cópia vive na `outbox/` e **não** foi escrita em
`research/migracao/auditorias/`.

Escopo: os 22 documentos `migrar=sim` do lote, transcritos por
`preparar-linhagem.js --prefixo STV --lista research/migracao/inventario-bruto/sato-s2-auditoria.jsonl --destino research/tarefas/T-051/outbox/linhagens --ator agente-3`,
rodado da raiz do repositório. Saída da ferramenta: *"22 documentos preparados … 21 com
declaracao de estado transcrita … propriedade.md NAO foi tocado"*.

## 1. Entrada conferida antes de rodar

`sha256sum research/migracao/inventario-bruto/sato-s2-auditoria.jsonl` devolveu
`0b7311765bf1148a5aab4907e951d81c51df3cc960d541de404b2aa508246083`;
`wc -c -l` devolveu **16.708 bytes** e **30 linhas**;
`grep -c` de `"migrar":"sim"` devolveu **22**. Os três casam com o que as Instruções do
bundle registram. A lista foi lida linha a linha (não só pelo digest) — ver §5.

## 2. Identidade dos preparados

Comparação da allowlist de `bundle/outbox/MANIFESTO.md` contra o conteúdo de
`outbox/linhagens/stv/`, por script (`scratchpad/verificar.js`):

- allowlist: **22**; produzidos: **22**; listas **idênticas** (`JSON.stringify` igual, sem
  sobra dos dois lados);
- os três IDs truncados em 54 caracteres saíram exatamente como pré-registrados:
  `STV-auditoria-constancia-orbital-p41-sem-baseline-grau`,
  `STV-auditoria-vetores-recorrentes-sem-baseline-grau7-v`,
  `STV-diagnostico-traco-cubico-representante-legendre-v1`;
- **nenhum ID histórico renumerado**: todos vêm do slug do nome do arquivo de origem;
- 22 companheiros `.log.md` gerados pela ferramenta (efeito automático, previsto como
  opcional na allowlist).

## 3. Corpo verbatim e digest — 22 de 22

Contra as cópias congeladas em `bundle/arquivos/obsidian/labs/sato_tate_vertical_cliques/teorias/`.
`dest.endsWith(orig)` em `verbatim`; `sha256` recalculado sobre o arquivo congelado e
comparado com a linha `LEG-STV-S2-NN` de `bundle/prova-contexto.md`, e com o prefixo de
digest gravado dentro do próprio preparado.

| origem | ID preparado | sha256 (prefixo) | vs. prova-contexto | bytes | verbatim | declarações |
|---|---|---|---|---|---|---|
| LEG-STV-S2-01 | `STV-auditoria-agregados-corrigidos-triviais-v1` | `808aa1f09c6af83f…` | confere | 2901 | sim | 3 |
| LEG-STV-S2-02 | `STV-auditoria-beta-fronteira-degenerada-3f2-u-v1` | `6036d2a06541f30f…` | confere | 2737 | sim | 2 |
| LEG-STV-S2-03 | `STV-auditoria-beta-rota-dixon-greene-v1` | `38a9c64f4f85680e…` | confere | 3682 | sim | 3 |
| LEG-STV-S2-04 | `STV-auditoria-cancelamento-grau7-grau8-multi-primos-v1` | `c9a23bec0d426f66…` | confere | 2507 | sim | 3 |
| LEG-STV-S2-05 | `STV-auditoria-cancelamento-grau8-cauda-p41-v1` | `ca3fdd9e01c88d9e…` | confere | 2731 | sim | 3 |
| LEG-STV-S2-06 | `STV-auditoria-congruencia-contagens-padroes-e7-e8-v1` | `42014d1872edf6b9…` | confere | 2860 | sim | 3 |
| LEG-STV-S2-07 | `STV-auditoria-constancia-orbital-p41-sem-baseline-grau` | `645770217067d14a…` | confere | 2597 | sim | 3 |
| LEG-STV-S2-08 | `STV-auditoria-falha-p41-sem-baseline-grau7-v1` | `c2415927c81c1e8c…` | confere | 2938 | sim | 3 |
| LEG-STV-S2-09 | `STV-auditoria-promocao-s512-c3-k5-v1` | `4dbdcf90c8defd20…` | confere | 5916 | sim | 4 |
| LEG-STV-S2-10 | `STV-auditoria-split-irred-selberg-j-v1` | `3d1aeb5de18d0f80…` | confere | 2697 | sim | 0 |
| LEG-STV-S2-11 | `STV-auditoria-vetor-dominante-sem-baseline-grau7-v1` | `7221904ff3eaf545…` | confere | 2657 | sim | 3 |
| LEG-STV-S2-12 | `STV-auditoria-vetores-recorrentes-sem-baseline-grau7-v` | `368da3176830abb7…` | confere | 3128 | sim | 3 |
| LEG-STV-S2-13 | `STV-diagnostico-nucleos-residuais-grau34-v1-beta` | `6a7aa964aa710cc1…` | confere | 2667 | sim | 3 |
| LEG-STV-S2-14 | `STV-diagnostico-quinticas-tamanho48-c4-gamma-v1` | `0faad9502956c8d3…` | confere | 3746 | sim | 3 |
| LEG-STV-S2-15 | `STV-diagnostico-setimas-tamanho12-c4-gamma-v1` | `da36c2cea3b66bc5…` | confere | 2488 | sim | 3 |
| LEG-STV-S2-16 | `STV-diagnostico-setimas-tamanho24-c4-gamma-v1` | `73e47534071e5fe0…` | confere | 2791 | sim | 3 |
| LEG-STV-S2-17 | `STV-diagnostico-setimas-tamanho48-c4-gamma-v1` | `a7bb42b31f8cdc2b…` | confere | 3007 | sim | 3 |
| LEG-STV-S2-18 | `STV-diagnostico-setimas-tamanho8-c4-gamma-v1` | `705ca4186e5705a0…` | confere | 2404 | sim | 3 |
| LEG-STV-S2-19 | `STV-diagnostico-sexticas-pequenas-c4-gamma-v1` | `2e4ed76e1b5fc239…` | confere | 2037 | sim | 3 |
| LEG-STV-S2-20 | `STV-diagnostico-sexticas-tamanho12-c4-gamma-v1` | `c13dd52d6116d1f5…` | confere | 2018 | sim | 3 |
| LEG-STV-S2-21 | `STV-diagnostico-sexticas-tamanho24-c4-gamma-v1` | `64596c1bf64805d1…` | confere | 2203 | sim | 3 |
| LEG-STV-S2-22 | `STV-diagnostico-traco-cubico-representante-legendre-v1` | `fc1b1af5fad89dd2…` | confere | 1933 | sim | 3 |

**22/22 verbatim. 22/22 com digest conferindo, tanto contra a cópia congelada quanto contra
o prefixo gravado no preparado. Zero divergência**, logo nada interrompeu a entrega. Soma
das origens: **62.645 bytes**, o mesmo total que a montagem e que T-038 mediram.

## 4. Declarações transcritas — o que o vocabulário de rótulos casou

> **63 declarações casadas pelo vocabulário de rótulos dentro da janela de 80 linhas,
> nenhuma promovida.**
>
> **Correção (`RC-T-051`, Achado 1, 2026-08-31):** a janela de 80 linhas limita **onde o
> rótulo é achado**, não **até onde o valor é lido** — um rótulo achado dentro da janela pode
> ter seu valor resolvido numa linha posterior da mesma cerca (é o caso de `promocao_s512`,
> abaixo: rótulo na linha 78, valor na linha 81).

Distribuição medida: 19 documentos com 3, `auditoria_promocao_s512_c3_k5_v1` com 4,
`auditoria_beta_fronteira_degenerada_3f2_U_v1` com 2, `auditoria_split_irred_selberg_j_v1`
com 0. Soma 63. **Nenhuma declaração com valor vazio** — o caso que RC-T-038 decidiu como
"transcrita com valor vazio" não ocorre neste lote: em `promocao_s512_c3_k5` a ferramenta
resolveu o `Status:` vazio da linha 78 pelo valor da cerca seguinte (linha 81) e emitiu
`Status: status: PASSOU`. Conferido no preparado e nas linhas 5, 7, 59, 78 e 81 do original
congelado.

**Reconciliação com o número pré-registrado (`RC-T-051`, Achado 2, 2026-08-31):** `tarefa.md`
pré-registrava 62 declarações casadas, herdado de `RC-T-038`. T-038 media **62 casadas reais**;
são **63 aqui**; a nova é `status_global: PASSOU` (L59), que o extrator corrigido passou a ver
dentro da cerca; a entrada de valor vazio deixou de existir porque L78 foi resolvida por L81.

### 4.1 O que o vocabulário **não** vê — quatro provas medidas nesta execução

O número acima é o que o vocabulário reconheceu, e **só isso**. A origem declara em formas
que o vocabulário não cobre, e estas quatro foram lidas linha a linha no congelado
(`sed -n '<n>p'`); ver correção de 2026-08-31 ao final (item 4 e reclassificação do item 2):

1. `auditoria_split_irred_selberg_j_v1.md` — linha **43**: ``` `PASSOU` em 21/21 primos: ```;
   linha **55**: *"O elo split/irredutivel e promovido a **R3** (prova formal em"*. O arquivo
   tem 68 linhas (`split('\n').length`; `wc -l` devolve 67 porque conta quebras).
   **A janela de 80 linhas não é a restrição aqui** — o arquivo inteiro cabe nela. A
   restrição é o **vocabulário de rótulos**, que não reconhece a forma em que este original
   declara;
2. **(reclassificado em 2026-08-31, `RC-T-051` Explicação rival)** `diagnostico_traco_cubico_representante_legendre_v1_beta.md`
   — linha **99**: *"- **Nao promovido a R3:** falta provar o total agregado `-6u_p-6`."*,
   fora das 3 declarações casadas para esse documento. Ao contrário do item 1, aqui **a janela
   já explica a ausência**: o arquivo tem 113 linhas e L99 fica além das 80 primeiras — não é
   caso de vocabulário insuficiente, é caso de janela, igual ao item 3 abaixo;
3. `auditoria_promocao_s512_c3_k5_v1.md` (236 linhas por `split`, 235 por `wc -l`) — linhas
   **131**, **135** e **167** (`Status:`, `status: PASSOU`, `Status:`) são casáveis pelo
   vocabulário e ficam **além da linha 80**. Aqui a janela **é** a restrição — e é exatamente
   esta distinção, contra o caso (1), que RC-T-038 cobrou. **(Correção 2026-08-31: a linha 81
   saiu desta lista — ver nota da §4 sobre a janela limitar onde o rótulo é achado, não até
   onde o valor é lido; 81 foi consumida para resolver o `Status:` vazio da linha 78, não
   barrada pela janela.)**
4. **(acrescentado em 2026-08-31, `RC-T-051` Achado 3)** `auditoria_promocao_s512_c3_k5_v1.md`
   — linha **58**: `nivel_rigor: R3 de contabilidade global, herdando blocos locais R3`, na
   mesma cerca 57–60 de onde o extrator levou a linha 59 (`status_global: PASSOU`) para o
   bloco. O preparado exibe só `"Nivel de rigor: R1 documental com decisao de classificacao."`
   como rótulo de rigor — aqui o extrator **viu** a linha (leu dentro da mesma cerca) e a
   descartou; não é caso de vocabulário que não vê, é perda de leitura do bloco. Isolado: é o
   único caso do lote (varredura de `nivel_rigor|nivel de rigor|rigor` nas 22 origens). O
   conserto do extrator não é condição deste parecer — é `OP-158`.

## 5. O caso `auditoria_split_irred_selberg_j_v1` — o zero, e o que ele é

O preparado `STV-auditoria-split-irred-selberg-j-v1.md` sai com **0 declarações casadas** e
com a frase de varredura no cabeçalho, lida do arquivo gerado:

> *"**nenhum rotulo de status ou rigor reconhecido** nas 80 primeiras linhas. Isto e sobre a
> varredura, nao sobre o original: ele pode declarar em prosa ou em forma nao prevista, e a
> leitura cabe a fase `migrada`."*

- **o vocabulário de rótulos não reconheceu nenhuma declaração neste original**;
- o original **declara**, em prosa, `PASSOU` na linha 43 (sob `## Resultado`) e promoção a
  `R3` na linha 55 (sob `## Decisao`);
- a leitura desse conteúdo **cabe à fase `migrada`**;
- **a causa não é a janela de 80 linhas** — o arquivo tem 68 linhas;
- este zero **não é certificado como verdade conferida**. Foi essa certificação que derrubou
  T-038, e ela não é repetida aqui.

A própria lista de trabalho já trazia o sinal: o campo `estado_aparente` da linha desta
entidade no `.jsonl` diz *"Resultado PASSOU em 21/21 primos testados."* — **lido na linha**
(`JSON.parse` sobre as 30 linhas do arquivo), não inferido do hash da lista.

## 6. Campos epistemológicos — nenhum atribuído

Front matter dos 22 preparados, extraído por script: as únicas chaves presentes são
`id`, `tipo_documento`, `estado_documental`, `autoria`, `criado_em`, `atualizado_em`.
Nenhum campo de rigor, nível ou classificação epistemológica foi gravado. Os
`tipo_documento` são os que cada linha da lista declara —
`avaliacao.relatorio_validacao` (20), `avaliacao.auditoria` (1), `formal.derivacao` (1) —
os três tipos presentes no lote, gravados pela ferramenta e não escolhidos pelo executor.

## 7. Onde se escreveu

Só dentro de `research/tarefas/T-051/outbox/`: `linhagens/stv/` (22 + 22 `.log.md`),
`propriedade-pendente.md` (gerado pela ferramenta), este arquivo e `resultado.md`.
`obsidian/`, `research/linhagens/`, `research/migracao/propriedade.md` e
`research/migracao/auditorias/` **não** foram tocados — a ferramenta rodou com `--destino`,
e a própria saída dela declara *"propriedade.md NAO foi tocado"*. O segundo ato
(`preparar-linhagem.js aplicar`) **não** foi executado.
