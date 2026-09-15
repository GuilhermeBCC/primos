---
id: OP-591
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: sem_desfecho
origem: dono
destino: lab
papel_alvo: revisor-critico
criado_em: 2026-09-04
atualizado_em: 2026-09-07
---

# OP-591 — picos de FFT do erro k-livre caem em gamma/k, nao so gamma/2: a estrutura que o LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA mediu e o polo de zeta(s)/zeta(ks), teoria classica reproduzida

## Oportunidade

Os picos que `OP-087` mediu no espectro do erro do crivo squarefree **existem e nao sao artefato
de discretizacao** — e a posicao deles nao e propriedade do caso squarefree: ela e `gamma_n/k`
para o crivo **k-livre**, com `k` variando. Isso identifica a causa: a serie de Dirichlet dos
inteiros k-livres e `zeta(s)/zeta(ks)`, e por Perron os termos oscilatorios de
`Q_k(x) = #{n<=x : n e k-livre}` vem dos **zeros de `zeta(ks)`**, isto e `ks = rho = 1/2 + i*gamma`,
logo `s = 1/(2k) + i*gamma/k`. Em `u = log x`, o erro normalizado oscila com frequencia `gamma/k`.

**Enunciado falseavel:** no espectro de `[Q_k(x) - x/zeta(k)] / x^{1/(2k)}` contra `log x`, os
maiores picos caem em `gamma_n/k` e **nao** em `gamma_n/j` para `j != k`.

**Consequencia para o lab:** o achado do `LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA` e
`reproducao_resultado_conhecido`, nao originalidade. A estrutura e real; a explicacao e classica.
O lab pode fechar como `resolvida` com esse desfecho, e o enunciado NAO deve ser promovido como
descoberta.

## Por que vale

`OP-087` fechou em 2026-08-31 medindo **um** pico (`gamma_1/2`, desvio 0,0051) com controle de
embaralhamento, e o autor recusou-se explicitamente a decidir o desfecho, deixando-o para o
`revisor-critico` — que nunca foi chamado, porque o lab esta sem tarefa viva desde entao. O lab
ficou parado sobre um resultado cuja causa e conhecida.

**O que esta medicao acrescenta ao que `OP-087` ja tinha:**

1. **Nove picos, nao um.** Em `N = 10^9`, `x` de `10^3` a `10^9`, com zero-padding de 64x
   (grade de 0,00711 contra largura natural de lobulo de 0,4548), nove dos dez maiores picos entre
   `f=5` e `f=35` caem em `gamma_n/2`:

   | pico medido | alvo `gamma_n/2` | erro (em larguras de lobulo) |
   |---|---|---|
   | 7,0706 | 7,0674 (n=1) | +0,007 |
   | 10,5100 | 10,5110 (n=2) | −0,002 |
   | 12,4997 | 12,5054 (n=3) | −0,013 |
   | 15,2497 | 15,2124 (n=4) | +0,082 |
   | 16,4578 | 16,4675 (n=5) | −0,021 |
   | 18,7957 | 18,7931 (n=6) | +0,006 |
   | 23,9832 | 24,0026 (n=9) | −0,043 |
   | 26,4845 | 26,4852 (n=11) | −0,001 |
   | 28,2184 | 28,2231 (n=12) | −0,010 |

   O decimo (34,7774) nao casa com nenhum `gamma_n/2` da lista de 15 zeros usada.

2. **Um controle que discrimina, e ele e a parte que decide.** Variando `k`, os picos **se movem**:

   | `k` | previsao da tese | dos 8 maiores picos, casam com `/2` | com `/3` | com `/4` |
   |---|---|---|---|---|
   | 2 | `gamma/2` | **8** | 0 | 0 |
   | 3 | `gamma/3` | **0** | **6** | 0 |
   | 4 | `gamma/4` | **0** | 1 | **3** |

   Em `k=3` os picos de `gamma/2` — que em `k=2` sao os oito maiores — desaparecem por completo
   (mediana 1,27x o piso, percentil 47,3 contra 300 frequencias de controle sorteadas: ruido).
   Nenhuma explicacao por artefato de amostragem, janela ou normalizacao produz um padrao que
   acompanha `k`.

3. **`gamma_n` sem dividir esta ABAIXO do piso.** Em `k=2`, a altura mediana em `gamma_n` (nao
   dividido) e 0,9x o piso, percentil 26,8 — abaixo da media do controle. Os picos estao em
   `gamma/2`, nao em `gamma`.

**O que se perde ao nao fazer:** o lab continua aberto sobre um resultado ja explicado, e existe
risco concreto de o enunciado ser promovido como descoberta. O projeto tem historico registrado
desse erro — `R-04`, `R-08`, `R-11` sao retratacoes de afirmacoes que pareciam originais.

## Custo estimado

**Ja gasto e ja disponivel.** Os dois geradores estao no repositorio e rodam sozinhos:

```
python research/labs/unificacao-fine-structure-alpha/codigo/espectro-squarefree-gamma-meio.py
python research/labs/unificacao-fine-structure-alpha/codigo/espectro-k-livre-gamma-sobre-k.py
```

`sha256` (16 primeiros digitos): `dd93150e60c09ac0` e `aa90d070883d600a`. Sem dependencia alem de
`numpy`. Tempo de parede medido em maquina **nao quiescente** (tres subagentes rodando em paralelo,
12 nucleos, 25 GB): 161 s e 304 s. Pico de memoria da ordem de 9 GB em `N = 10^9` (`k=2,3,4`
sequenciais). O que torna cara e so a memoria do crivo, e ela e linear em `N`.

O que resta e **rito, nao computacao**: um parecer de merito e o desfecho do lab.

## Critério de morte

### Errata de interpretação — 2026-09-14 (OP-596)

O ramo 1 abaixo usa a **leitura A**, já decidida na seção “Decisão sobre a
ambiguidade do ramo 1” de
[[research/revisoes/RC-T-148-a-exclusao-em-bloco-de-artigos-escondeu-o-precedente-que-con.md]].
Esta nota transporta a decisão existente para o lugar do texto ambíguo; não escolhe
um critério novo depois dos resultados. O texto histórico permanece abaixo.

“Casar” significa atribuir cada pico a **um único divisor**, dentre `j = 2, 3, 4`:
para cada divisor, tomar o alvo `gamma_n/j` mais próximo; aceitar somente erro
absoluto **menor que** `0,15` largura de lóbulo; dentre os aceitos, escolher o de
menor erro absoluto. Em empate exato, prevalece o primeiro divisor na ordem
`2, 3, 4`, como no laço do gerador. Não significa contar todo divisor dentro da
tolerância. Assim, o ramo 1 falha se o placar atribuído a `/2` for pelo menos um
ou se o atribuído a `/3` for menor que quatro.

Verificação: `python research/tarefas/T-148/outbox/codigo/tolerancia-e-desempate.py`
reconta os picos publicados do baseline `N = 10^9` e produz, em `k=3`,
`A(/2,/3,/4) = (0,6,0)` contra `B(/2,/3,/4) = (1,6,0)` na tolerância declarada.
É recontagem dos picos arredondados da saída existente, não nova execução do crivo.
A inspeção por `Get-Content research/labs/unificacao-fine-structure-alpha/codigo/espectro-k-livre-gamma-sobre-k.py`
confirma a comparação estrita e a ordem do laço.

Isso resolve a ambiguidade, **não** a falta de poder do controle. O redesenho por
exclusividade ou mudança de tolerância continua em `OP-597`, já dedicada a essa
questão; não é aplicado retroativamente aqui. Esta nota não aprova a hipótese,
não encerra o lab e não altera o estado `sem_desfecho` desta oportunidade.

A tarefa derivada **falha** se qualquer um destes ocorrer:

1. Rodando `espectro-k-livre-gamma-sobre-k.py` em `N = 10^9`, o placar de `k=3` deixar de separar:
   se `gamma/2` casar com **1 ou mais** dos 8 maiores picos em `k=3`, ou se `gamma/3` casar com
   **menos de 4**. (Medido hoje: 0 e 6.)
2. Em `k=2`, menos de **7** dos 8 maiores picos casarem com `gamma_n/2` dentro de 0,15 largura de
   lobulo. (Medido hoje: 8.)
3. A derivacao de Perron para `zeta(s)/zeta(ks)` nao localizar os polos oscilatorios em
   `s = 1/(2k) + i*gamma/k` — isto e, se a explicacao teorica estiver errada, os numeros
   sobrevivem mas a atribuicao de causa cai, e o lab volta a ter pergunta aberta.
4. Aparecer fonte publicada que ja enuncie exatamente a dependencia em `k` medida aqui **e** o lab
   for encerrado como se fosse achado deste projeto.

## Busca de duplicata

### Errata de alcance da busca — 2026-09-14 (OP-595)

A afirmação histórica abaixo de que nenhum `C-ID` cobre `gamma/2` está incorreta.
`rg -n 'C-090' fontes-legadas/brain/REGISTRY.md` localiza a linha de `C-090`, que
nomeia FFT do resíduo squarefree normalizado por `x^{-1/4}` e frequências `gamma/2`
pela estrutura `zeta(s)/zeta(2s)`. O caso `k=2` desta proposta deve ser lido como
validação numérica do objeto já registrado em `C-090`, não como objeto sem precedente.

Também existe o documento interno
`artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.tex`.
[LIDO — seção “Flutuações Analíticas, FFT e Zeros de Riemann”, incluindo seus testes
nulos], por `Get-Content <caminho> | Select-Object -Skip 303 -First 51`: a seção
apresenta `s = rho_n/2`, a normalização `E(e^u)e^{-u/4}`, alvos `gamma_n/2`, uma
tabela de picos de FFT e a atribuição da relação à fórmula de Perron como direção
conhecida. A omissão no índice não demonstra ausência no acervo.

Esta errata registra a existência e a sobreposição dos enunciados, sem atestar a
correção da derivação, dos testes nulos ou do rigor de `C-090` (questão de `OP-593`).
A dependência em `k` é uma pergunta distinta; esta leitura restrita não demonstra
ausência de outros precedentes internos ou externos para ela. Nenhuma originalidade
é decidida por esta correção. O texto anterior fica abaixo como registro histórico.

- `research/artigos/INDEX.md` **nao existe neste checkout** (a pasta `research/artigos/` nao esta
  no repositorio; o `INDEX.md` de artigos vive em `artigos/INDEX.md`, na raiz, e nao cita `gamma/2`).
- `SRC-BRAIN-REGISTRY.md` e `SRC-BRAIN-RETRACTIONS.md`: **nenhum `C-ID` cobre os picos em
  `gamma/2`** do crivo squarefree. `R-11` (Selberg Duplication) foi retratada por ser identidade
  trivial de Fourier — objeto distinto.
- `research/oportunidades/`: `OP-087` e a unica que toca este lab, e esta `encerrada` (2026-08-31).
  Nenhuma reabertura.
- `RC-T-034` confirma que o objeto do lab foi extraido fielmente do legado.
- **Nao busquei literatura externa.** A afirmacao "isto e teoria classica" e minha, sustentada pela
  derivacao de Perron e pelo teste em `k`, e **nao** por citacao publicada. Localizar a referencia
  primaria e parte do trabalho da tarefa derivada, e a ausencia dela e a fraqueza conhecida desta
  oportunidade.

### O que NAO se sustenta, e fica declarado

- **A mediana agregada nao discrimina, e num ponto ela contradiz a tese.** Em `k=2`, a altura
  mediana em `gamma_n/4` (3,23x o piso, percentil 76,7) ficou **acima** da de `gamma_n/2` (3,01x,
  percentil 72,7). Com 20 zeros, muitos `gamma_n/4` caem por acaso perto de algum `gamma_m/2`, e a
  mediana mistura os dois. O que separa e o teste dos **maiores picos** (8/8 contra 0/8), nao a
  mediana. Quem ler so a mediana conclui o oposto.
- **A normalizacao `x^{1/(2k)}` foi assumida, nao medida.** Ela vem da parte real do polo. Nao
  testei se a amplitude empirica segue esse expoente. Isso nao afeta a **posicao** dos picos, que e
  o que a tese afirma, mas afeta qualquer afirmacao sobre amplitude — e nenhuma e feita aqui.
- **`k=4` e fraco:** 3 dos 8, com 1 casando em `/3`. Consistente com a amplitude caindo
  (`x^{1/8}`), mas sozinho nao sustentaria nada. Quem citar `k=4` como confirmacao esta esticando.
- **A primeira tentativa desta medicao estava errada, por dois defeitos meus**, e o registro fica
  porque o segundo e instrutivo: (a) `U = 9,21` dava passo de frequencia 0,68 e os "picos" caiam
  todos em multiplos exatos do passo — eu estava lendo indice de bin, nao posicao de pico;
  (b) o controle de embaralhamento de `mu^2`, que `OP-087` tambem usou, **nao e controle valido
  para esta normalizacao**: embaralhar preserva a densidade mas torna `Q` um passeio aleatorio,
  cujo erro vai como `sqrt(x)`, muito maior que `x^{1/4}` — dividir por `x^{1/4}` explode, e o
  "controle" deu SNR **maior** que o sinal real. O SNR de ~100.000 que `OP-087` reporta sob Shuffle
  Control merece ser reconferido sob esta luz: o colapso observado pode estar medindo a troca de
  expoente, e nao a destruicao de estrutura aritmetica. Isto e um achado contra `OP-087` e nao
  contra a tese desta oportunidade.

## Decisão

### Errata de proveniência — 2026-09-14 (OP-594)

Os prefixos `dd93150e60c09ac0` e `aa90d070883d600a` publicados acima não
autenticam os geradores indicados. Permanecem como registro do erro. A medição por
`Get-FileHash <caminho> -Algorithm SHA256`, sobre os bytes brutos de cada arquivo
no disco, sem normalizar quebras de linha, produz:

| arquivo em `research/labs/unificacao-fine-structure-alpha/codigo/` | SHA-256 completo | prefixo de 16 dígitos |
|---|---|---|
| `espectro-squarefree-gamma-meio.py` | `fc92f775afdff1afcd43e134570fddef337bc027d0c8c0757f29374243f3e479` | `fc92f775afdff1af` |
| `espectro-k-livre-gamma-sobre-k.py` | `63e2758debf21e03896deaff58da946eb12878b623ff900518b4b106a8cbc1e1` | `63e2758debf21e03` |

Esta errata corrige somente os pinos de proveniência; não reexecuta experimentos,
não decide a hipótese nem altera o critério de morte desta oportunidade.

**Aceita pelo planejador em 2026-09-04.** Encaminhada para `T-148`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
