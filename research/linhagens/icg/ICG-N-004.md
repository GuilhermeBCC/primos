---
id: ICG-N-004
tipo_documento: avaliacao.relatorio_validacao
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
> - **origem legada:** `obsidian/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-004-e7-primos-versus-p2.md`
> - **digest da origem:** `96684e40e4365c87…`
> - **o original declara:** *"Validade: encerrada neste ciclo"* · *"Status: APOIO EXPLORATORIO AO BASELINE, com penalidade bruta de esparsidade; R1."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: b004_e7_prime_vs_p2.js

---
# N-004. E7 — primos versus P2 `y`-rough

Briefing de origem: `B-004-e7-primos-versus-p2.md`
Executada em: 2026-08-02
Validade: encerrada neste ciclo

## Status

**APOIO EXPLORATORIO AO BASELINE, com penalidade bruta de esparsidade; R1.**

No escopo finito testado, o arranjo dos bits de `mask8` nao acrescentou ganho
OOS mensuravel acima de posicao, `spoke` e `dead_count`. O criterio de morte do
ganho relevante foi atingido: nas dez combinacoes de horizonte e resolucao, o
residual real menos nulo ficou abaixo de `0,001` bit/candidato e o valor real
permaneceu dentro do range dos 20 embaralhamentos.

Isto nao prova independencia assintotica nem a barreira de paridade. Fecha
somente H4 na faixa, no corte e nos modelos pre-registrados.

## Populacao completa

- intervalo: `[700.000.000, 1.000.000.000)`;
- corte fixo: `y=11.691`, com `p_next(y)=11.699`;
- candidatos `y`-rough: **17.181.417**;
- primos: **14.594.603**;
- P2: **2.586.814**;
- prevalencia natural de primos: **0,8494411724**;
- quadrados de primos entre os P2: **495** (`0,0191%` dos P2).

Nao houve amostragem, balanceamento de classes ou split por linha. Os folds de
teste foram as dez janelas finais de 10M e os treinos foram as 5/10 janelas
anteriores.

## Ground truth e invariantes

Passaram antes da interpretacao:

- `pi(10^6)=78.498`, `pi(10^7)=664.579`, `pi(10^8)=5.761.455` e
  `pi(10^9)=50.847.534`;
- contagem segmentada na faixa: **14.594.603**, igual a
  `pi(999.999.999)-pi(699.999.999)`;
- comparacao literal com `C26.mark_q`: 601 voltas, **0 divergencias**;
- bit do proprio `spoke`: **0 violacoes** em 17.181.417 candidatos;
- `11.699^3 = 1.601.202.365.099 > 999.999.999`; portanto, todo composto
  `y`-rough da faixa tem exatamente dois fatores primos, contando multiplicidade;
- 100 P2 por janela foram fatorados diretamente: **3.000/3.000 passaram**;
- fator, cofator, tempo de fatoracao e primalidade nao entram nas features.

## Resultado primario e sensibilidade

`Delta = L(Bd)-L(Bm)`, onde `Bd=position+spoke+dead_count` e
`Bm=position+spoke+mask8`. Valores em bit/candidato.

| bins | horizonte | `Delta` real | nulo, media ± sd | range nulo | real - nulo |
|---:|---:|---:|---:|---:|---:|
| 5 | 5 | -0,000760681 | -0,000753226 ± 0,000011283 | [-0,000774203; -0,000729221] | -0,000007456 |
| 5 | 10 | -0,000427286 | -0,000438288 ± 0,000012258 | [-0,000464529; -0,000412776] | +0,000011002 |
| 10 | 5 | -0,001252143 | -0,001229375 ± 0,000024549 | [-0,001274492; -0,001187630] | -0,000022767 |
| 10 | 10 | -0,000755869 | -0,000754359 ± 0,000016966 | [-0,000793400; -0,000730290] | -0,000001510 |
| **20** | **5** | **-0,001926150** | **-0,001898683 ± 0,000021712** | **[-0,001940048; -0,001855721]** | **-0,000027467** |
| **20** | **10** | **-0,001253210** | **-0,001241122 ± 0,000015539** | **[-0,001278742; -0,001212587]** | **-0,000012088** |
| 50 | 5 | -0,003044964 | -0,003011061 ± 0,000021937 | [-0,003051775; -0,002969682] | -0,000033903 |
| 50 | 10 | -0,002188782 | -0,002176631 ± 0,000027076 | [-0,002241814; -0,002118122] | -0,000012151 |
| 100 | 5 | -0,003844582 | -0,003808262 ± 0,000037137 | [-0,003877573; -0,003731902] | -0,000036320 |
| 100 | 10 | -0,003056596 | -0,003045980 ± 0,000035485 | [-0,003119308; -0,002977828] | -0,000010616 |

Na configuracao primaria de 20 bins, os vinte folds (dez por horizonte) tiveram
`Delta<0`: `mask8` bruto perdeu de `dead_count`. Mas o nulo sofreu praticamente
a mesma perda. O maior residual absoluto em todo o grid foi apenas
`3,6320e-5` bit/candidato, cerca de 27 vezes menor que o limiar operacional.

O proprio `dead_count` tambem nao venceu o baseline mais simples: em 20 bins,
`L(B0)-L(Bd)=-0,000184760` (h=5) e `-0,000099620` (h=10).

## Controle e Red Team

- 20 seeds independentes;
- em cada seed, os rotulos foram redistribuidos por amostragem uniforme exata
  sem reposicao dentro de `(janela,pos100,spoke,dead_count)`;
- `pos100` e refinamento comum das cinco resolucoes. Assim, cada permutacao fica
  dentro do estrato pre-registrado e ainda preserva posicao mais fina nos grids
  grossos;
- numero de primos/P2, prevalencia por estrato, masks e dependencia de janela
  foram preservados;
- jitter nao foi usado: o byte categorico nao possui geometria ordinal; shuffle
  e sensibilidade a bins cumprem os dois controles exigidos pelo §27;
- a tendencia bruta cresce em magnitude com os bins, mas o nulo a reproduz.
  Trata-se da penalidade de estados raros do modelo mais complexo, nao de
  informacao primo-especifica;
- a massa de quadrados e desprezivel e nao explica o resultado;
- 20 nulos nao autorizam `p99`. Nenhum valor-p ou bound de equivalencia formal e
  reivindicado.

## Avaliacao critica

**O que funciona:** a construcao por conjunto inteiro, em vez de procurar o
proximo primo, produz duas classes exatas no mesmo universo `y`-rough e permite
um teste OOS sem vazamento de fatores.

**Ponto fragil:** uma escala e um unico `y` nao estabelecem lei assintotica. O
controle comum em `pos100` e mais restritivo que os bins grossos e pode estreitar
o nulo; ainda assim, o valor real permaneceu dentro desse range mais estreito.

**Explicacao mais simples:** aumentar `dead_count` para o byte completo divide a
amostra em estados mais raros; com `lambda=20`, isso piora generalizacao. O mesmo
efeito em rotulos embaralhados explica o delta bruto.

**Isto invalida tudo?** Nao. Invalida, no escopo, a expectativa de que a
geometria fina dos oito bits contenha um separador local relevante entre primo e
P2 depois dos controles. Nao invalida a descricao do conjunto sobrevivente nem
as identidades de Mertens/Euler.

## Interpretacao matematica permitida

Depois de impor `gcd(n,P_y)=1`, os primos e os P2 compartilham exatamente a
informacao local usada pela crivagem ate `y`. A classe composta so e revelada
por fatores maiores que `y`. O experimento indica que olhar tambem a disposicao
dos vizinhos eliminados pelos mesmos primos pequenos nao recupera essa
informacao, alem do que a quantidade de eliminacoes e a posicao ja codificam.

A pergunta seguinte, portanto, nao deve ser “qual mascara local anuncia um
primo?”, mas:

> Em uma coorte `y_max`-rough fixa, como o residual nulo-subtraido de qualquer
> estatistica local varia com `y` e com a escala, e ele converge para zero a uma
> taxa prevista pela teoria de crivos?

## Arquivos e reproducao

- runner: `pesquisa/lab/scratch/b004_e7_prime_vs_p2.js`;
- saida bruta: `pesquisa/relatorios/e7_prime_vs_p2_2026-08-02.json`;
- comando: `node obsidian/labs/informacao_crivo_gaps/pesquisa/lab/scratch/b004_e7_prime_vs_p2.js`;
- ambiente: Node v25.2.1, Windows x64, uma thread;
- tempo: **12,10 s**; pico RSS: **311,9 MiB**.

## Mapa de adjacencias

| Area | Conexao testavel | Estado | Teste minimo |
|---|---|---|---|
| crivo combinatorio / paridade | funcoes de residuos ate `y` nao veem a paridade do numero de fatores restantes | mais promissora | repetir em coorte comum para varios `y` e duas escalas |
| teoria da informacao | `dead_count` pode ser estatistica aproximadamente suficiente do byte sob o alvo binario | apoiada apenas nesta faixa | estimar o residual nulo-subtraido com banda de equivalencia |
| series singulares | correlacoes de vizinhos podem aparecer como termos secundarios conhecidos | nao decomposta | projetar o residual em classes/caracteres pre-fixados |
| fisica estatistica | sobreviventes formam processo rarefeito dependente | analogia, nao evidencia | comparar correlacao por blocos com um crivo aleatorio pareado |

## Desfecho

H4 foi fechada pelo criterio de morte do ganho operacional relevante. Nao
repetir o mesmo teste em `[700M,1B), y=11691`. O proximo desenho deve variar
`y` e escala numa coorte comum, com banda de equivalencia pre-registrada; sem
isso, aumentar modelos ou masks so repete a penalidade de esparsidade.
