---
id: PROP-T-282
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-31
atualizado_em: 2026-11-01
decidido_por: critico-T282-s1
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### tarefa: ler o corpo de IPZ01 (Teoremas 3 a 5) e dizer se o teste |S| = s com O(n) portas e a redução de Clique a 3-SAT com O(n) variáveis estão lá como o Corolário 7 da Anthropic afirma
- decidido_por: critico-T282-s1
- objetivo: dizer, com o corpo de Impagliazzo–Paturi–Zane (J. Comput. Syst. Sci. 63(4), 2001, p. 525–526) lido e citando teorema, se a redução de Clique a 3-SAT preserva o número de variáveis até um fator constante e usa um circuito de O(n) portas para |S| = s
- morte: morre se o corpo de IPZ01 não puder ser aberto (acesso ou PDF não extraível), caso em que a conclusão fica pendente como vão de literatura; também morre se o enunciado de IPZ01 não tratar Clique com O(n) variáveis
- classe: pesquisa
- papel: agente-cientifico
- porque: T-276 e T-282 só leram resumos de IPZ01; é o sublema do qual dependem a derivação de T-276 e o Corolário 7 do paper da Anthropic, e continua "citado e não lido"

### oportunidade: `proof/PaperIndex.lean` do repositório anthropics/formal-math não foi copiado nem lido
- decidido_por: critico-T282-s1
- tipo: registro
- porque: o README diz que o arquivo lista, por enunciado numerado do paper, a contraparte em Lean e onde ela difere; seria a única forma de saber se o Corolário 7 tem contraparte formal. Fora do contrato de T-282 (cinco arquivos). Perda ao não fazer: a Nota 2 continuaria dizendo que o Lean não cobre o Cor. 7 sem a fonte que o diria.

### nota datada proposta para `research/objetivos/OBJETIVOS.md` (acrescentar depois da Nota 2, em `## Notas datadas`, fora do bloco do dono; o `revisor-integrador` aplica depois de parecer de mérito)
- alvo: Objetivo 7, "Algoritmo polinomial para o problema do clique máximo"; linha-alvo: a Nota 2 (T-276 / OP-952)
- tarefa e oportunidade: T-282 / OP-962; base RES-T-282
- texto proposto (entre os marcadores):

<!-- inicio-nota T-282 / OP-962 -->
> **Nota datada - 2026-10-31 (T-282; origem OP-962; base RES-T-282).** Complemento à Nota 2, que não é alterada. O paper da Anthropic *A 2^{o(n)} Time Algorithm for 3-SAT* (pasta `eth/` de `anthropics/formal-math`, commit `16a5ce41304f`, Apache-2.0; `paper.pdf` sha256 `7af518b09342c967ea371c74b8989806684c5d02aabe5763ca08554aff5025a0`, copiado em `fontes-t282/`) declara refutar ETH e enuncia, como Corolário 7 (p. 21–22), que para todo δ > 0 conta em O(2^{δn}) os conjuntos independentes e as cliques de tamanho s de um grafo com n vértices (qualquer número de arestas) e decide Clique no mesmo tempo [LIDO - §7, Corolário 7 e prova, texto integral do PDF, enunciado conferido na imagem da p. 21]. A prova de contagem reduz clique a conjunto independente no complemento e usa um circuito de O(n) portas que testa |S| = s, citando Impagliazzo–Paturi–Zane (2001, prova do Teorema 5); a redução de decisão é citada, não reproduzida. Separação: o que o paper traz como argumento próprio é a contagem e Dominating Set; a decisão de Clique em O(2^{δn}) o próprio paper diz que "follow[s] from prior work [IPZ01, FG04]" [LIDO - §1, p. 2; prova do Corolário 7, p. 21]. O circuito do paper é "a circuit with O(n) gates of two inputs" que testa |S| = s, citado de IPZ01, sem vocabulário de limiar [LIDO - Corolário 7, prova, p. 21; 0 hits para "threshold circuit" no texto extraído]; ele conta subconjuntos de tamanho exato e não é, por leitura, o circuito de limiar da Nota 2. Em relação à Nota 2: a construção do circuito segue não lida por este projeto (IPZ01 não aberto), a taxa explícita 2^{O(v log log v/√(log v))} não é enunciada no Corolário 7 (só 2^{δv} para todo δ > 0), e o Lean da fonte enuncia `ETHIsFalse` e o Teorema 1 (contagem de k-CNF), não o Corolário 7. O resultado continua **subexponencial e não polinomial**; o próprio paper diz que não resolve P vs NP diretamente nem dá algoritmos práticos [LIDO - §1, p. 1–2]. O paper se declara concorrente e independente da 378 (OpenAI) [LIDO - §1, p. 2]; este projeto não verificou nenhuma das duas fontes, e duas fontes que declaram o mesmo tipo de resultado não são verificação. Esta nota não retrata nem enfraquece o objetivo, nem altera o texto do dono.
<!-- fim-nota T-282 / OP-962 -->

## Decisão de critico-T282-s1 em 2026-10-31

- **recusada** 1 (ler o corpo de IPZ01 (Teoremas 3 a 5) e dizer se o teste |S| = s com O(n) portas e a redução de Clique a 3-SAT com O(n) variáveis estão lá como o Corolário 7 da Anthropic afirma): recusada por '--aceitar nenhuma'
- **recusada** 2 (`proof/PaperIndex.lean` do repositório anthropics/formal-math não foi copiado nem lido): recusada por '--aceitar nenhuma'
