---
id: RES-T-108
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-2
tarefa_id: T-108
criado_em: 2026-09-06
atualizado_em: 2026-09-06
---

# T-108 — o piso de taxa baixa em `p=3` e `p=5`

> **Este arquivo foi escrito em duas etapas, e a ordem importa.** As seções 1 e 2
> (pré-registro e predição) foram gravadas **enquanto a passada principal ainda rodava**,
> antes de qualquer número desta rodada existir. O resto foi escrito depois. A predição da
> seção 2 está aqui para poder **errar**; se ela errasse, a divergência seria o achado.

## 1. Pré-registro — o que foi fixado antes de medir

**O critério de morte não foi escrito por mim e não foi reescrito nesta rodada.** Ele está no
front matter de `bundle/tarefa.md`, restaurado byte a byte da proposta congelada de `T-086`
em 2026-08-31 (evento `000008`), **antes** desta montagem (2026-09-06T13:39:45Z) e antes de
qualquer medição minha. Conferi nesta rodada que os campos `objetivo` e `criterio_de_morte`
do front matter são íntegros contra a proposta congelada
(`sha256 f4bfaccb312fdb33222b1cf32a3a413ba40f59ca44519e0dd4e66d88c8a48cca`): são, e a
medição está na seção 9.

- **Hipótese:** se o piso de taxa de divergência do comparador de carries é *primo-dependente*
  — e não uma propriedade uniforme do catálogo —, então existe mutante de **uma** edição com
  taxa no intervalo aberto `(0; 0,01)` em `p=3` e em `p=5`, porque `T-083` já mediu que
  `{7, 11}` admite um mutante **comum** nessa faixa e um subconjunto de tamanho 1 não é
  excluído por um máximo de tamanho 2.
- **Predição:** ao enumerar os 66 mutantes do catálogo de `T-083` contra o lado (A) na faixa
  `n` de 201 a 2000, todos os `k`, denominador `1.982.700` por primo, espera-se encontrar ao
  menos um mutante com `0 < taxa < 0,01` em `p=3` e ao menos um em `p=5`.
- **Critério de sucesso:** apoiada se existir tal mutante nos **dois** primos, sob a leitura
  estrita (`ed=1`) que o contrato nomeia.
- **Critério de morte (pré-registrado, verbatim do front matter):** *falha se, para `p=3`
  **ou** para `p=5`, nenhum mutante de uma edição do catálogo ficar em `(0; 0,01)`; nesse caso
  o resultado é a **menor taxa estritamente positiva** medida em cada um dos dois primos, a
  contagem absoluta que a produz, o denominador `1.982.700`, e a declaração de que o piso de
  taxa baixa é primo-dependente e não alcança `p=3` nem `p=5`.*
- **Rigor pretendido:** R3 — enumeração exaustiva e determinística sobre domínio fechado, com
  ground truth no output e reprodução célula a célula de uma tabela publicada e revisada.

**Modelo nulo: não se aplica, e a razão fica escrita.** Esta tarefa não propõe estatística
candidata e não mede dependência. É enumeração **exaustiva e determinística** sobre um domínio
fechado — `1.982.700` pares por primo, sem amostragem, sem seed, sem aleatoriedade. Os
controles da seção 4 do papel (shuffle, jitter, sensibilidade a binning) e o piso de 20 seeds
não têm objeto aqui: não há realização a repetir, o domínio é o universo. O que substitui o
nulo é a reprodução das colunas já publicadas — etapa `[2b]`, seção 4 deste documento.

## 2. Predição registrada antes da medição, e de onde ela veio

A tabela da seção 5.1 de `RES-T-083` está congelada neste bundle e eu a **li antes de rodar**.
Isso não é vício: ela é o ground truth que `bundle/instrucoes.md` item 6 manda **reproduzir**,
e esconder que a li tornaria a reprodução impossível de auditar. O que seria vício é *concordar*
com ela sem reexecutar — e é exatamente contra isso que esta seção existe: escrevo aqui, antes
do resultado, o que a tabela publicada me faz esperar, para que a minha medição possa
**contradizê-la** de forma visível.

Lendo as colunas `p=3` e `p=5` de `RES-T-083` seção 5.1, espero:

| leitura | `p=3` | `p=5` |
|---|---|---|
| menor divergência estritamente positiva, `ed=1` | `E11` = 409.392 (taxa 0,206482) | `E10` = 71.496 (taxa 0,036060) |
| menor divergência estritamente positiva, os 66 | `C9` = 106.218 (taxa 0,053572) | `C9` = 14.650 (taxa 0,007389) |
| algum mutante em `(0; 0,01)`, `ed=1` | espero **nenhum** | espero **nenhum** |
| algum mutante em `(0; 0,01)`, os 66 | espero **nenhum** | espero **`C9`**, e só ele |

Se a predição se confirmar, **o critério de morte dispara**: `p=3` não tem mutante em
`(0; 0,01)` em leitura nenhuma, e `p=5` não tem sob a leitura estrita que o contrato nomeia.
Disparar não é execução inválida — é **resultado**, com saída prescrita pelo próprio critério,
e é o que as seções 5 e 6 publicam.

<!-- A partir daqui, escrito DEPOIS da passada principal terminar. -->
