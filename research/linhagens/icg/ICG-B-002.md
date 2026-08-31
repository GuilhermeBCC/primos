---
id: ICG-B-002
tipo_documento: investigacao.pre_registro
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-002-hazard-informacional-proximo-primo.md`
> - **digest da origem:** `51b490d95656dc0b…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `hipotese_experimental`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# B-002. Hazard informacional para o proximo primo

Emitido em: 2026-08-02
Executor: executor numerico (delegacao tecnica)
Entregavel: nota `N-002-hazard-informacional-proximo-primo.md` em
`pesquisa/lab/notas/`

## Pergunta aberta

A soma de bits

\[
I(y)=-\log_2\prod_{p\le y}(1-1/p)
\]

pode ser transformada numa distribuicao calibrada para a posicao do proximo
primo, depois de usar a tabela para eliminar candidatos divisiveis por
`p <= y`?

O objetivo nao e redescobrir Eratostenes nem alegar previsao exata acima do
alcance da tabela. E separar formalmente:

1. **regime exato:** a tabela contem todos os divisores necessarios;
2. **regime probabilistico:** sobreviventes ainda podem ser compostos com dois
   fatores maiores que `y`.

## Hipotese operacional previa (R1)

Para um candidato `n` e `u=log(n)/log(y)`, seja `r_y(n)=1` quando nenhum primo da
tabela ate `y` divide `n`. Comparar duas hazards sem parametro ajustado:

\[
h_K(n)=r_y(n)\min\left(1,\frac{2^{I(y)}}{\log n}\right)
\]

(Cramer crivado de Kim/Mertens) e

\[
h_B(n)=r_y(n)\min\left(1,\frac{1}{u\,\omega(u)}\right),
\]

onde `omega` e a funcao de Buchstab. A pmf do gap `G` e

\[
P(G=d)=h(x+d)\prod_{1\le j<d}(1-h(x+j)).
\]

**Predicao:** `h_B` corrige o excesso de densidade do produto de Mertens quando
`y` se aproxima de `sqrt(n)` e deve melhorar calibracao/log-loss sobre `h_K`.
O mediano da pmf deve fornecer um palpite numerico melhor que o Poisson apenas
em `log n`; a moda deve coincidir com o primeiro sobrevivente do crivo.

## Criterio de sucesso exploratorio

A hipotese recebe sinal positivo somente se:

1. `h_B` reduzir log-loss contra Poisson e `h_K` nas tres janelas reais;
2. a mediana reduzir MAE contra a mediana Poisson em pelo menos duas janelas;
3. o ganho persistir para pelo menos um corte com `y/sqrt(n) < 0,10`;
4. todas as probabilidades forem calculadas antes de observar o proximo primo.

Isto continua R1; nao promove claim.

## Criterio de morte

Enfraquecer/pivotar se qualquer um ocorrer:

- o ganho so aparece para `y >= 0,5 sqrt(n)`, isto e, crivo quase completo;
- `h_B` perde em log-loss para `h_K` ou Poisson em duas das tres janelas;
- a taxa observada entre sobreviventes diverge mais de 10% da prevista sem
  tendencia de melhora entre escalas;
- o resultado real nao se distingue do que o mesmo mecanismo produz em nulos
  de crivo por construcao.

Numero maximo de tentativas antes de pivotar: 1 exploracao + 1 reformulacao.
Custo estimado: medio.

## Faixas de dados autorizadas

Exploracao; ficam contaminadas para confirmacao futura:

- `[10^6, 2*10^6]` (legado ja contaminado);
- `[10^8, 10^8 + 2*10^6]` (legado ja contaminado em parte);
- `[10^10, 10^10 + 2*10^6]` (nova faixa exploratoria).

Cortes obrigatorios da tabela: `y in {31, 211, 2311, 11701, 30047}`, sempre
registrando `I(y)`, numero de primos e `y/sqrt(n)`. Se `y >= sqrt(n)`, rotular
explicitamente como teto exato, nunca como ganho preditivo.

## Baselines e metricas

Baselines: Poisson em candidatos impares, primeiro sobrevivente, `h_K` e `h_B`.
Se couber no orcamento, acrescentar peso `S2(d)` de Hardy--Littlewood como linha
separada, evitando dupla contagem dos primos ja crivados.

Metricas: log-loss em bits, MAE do gap mediano, acerto top-1, cobertura top-3 e
top-5, rank medio do gap verdadeiro, calibracao prevista/observada e custo medio
de candidatos.

## Ground truth e Red Team

- Todo programa novo deve imprimir e abortar se falhar `pi(10^6)=78498`,
  `pi(10^7)=664579`, `pi(10^8)=5761455`, `pi(10^9)=50847534`.
- Verificar a garantia exata: se a tabela termina em `y`, todo sobrevivente menor
  que o quadrado do proximo primo apos `y` e primo.
- Nulos sinteticos: no minimo 20 seeds, reportando media, sigma, minimo e maximo.
- Procurar outliers, simetrias nao pedidas, convergencia suspeita e estrutura no
  residuo de calibracao.

## Orcamento da exploracao

- ate 10 minutos de CPU e 2 GB de RAM;
- scripts descartaveis somente em `pesquisa/lab/scratch/`;
- resultado numerico e ambiente na nota; nenhum artefato permanente antes de
  Red Team.

## Formato da nota esperada

- formula implementada e referencia da normalizacao;
- output de ground truth;
- tabelas por faixa e por `y`;
- criterio de sucesso/morte avaliado item a item;
- Red Team com 20 seeds;
- anomalias antes da interpretacao;
- classificacao: promissor | inconclusivo | refutado | pivotar;
- limitacoes, faixa contaminada e recomendacao;
- `## Desfecho` inicialmente pendente do diretor.

