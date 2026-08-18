# Direções — histórico (MER)

> Snapshot integral de `direcoes.md` movido no passe de consolidação de
> 2026-08-03. As decisões vivas estão no arquivo condensado; este é registro
> datado e não autoriza reabrir linha arquivada.

---

# Backlog de direcoes de pesquisa

Mantido pelo diretor nos ciclos ociosos (quando nao ha decisao pendente).
Nada aqui e briefing oficial nem proposta — e insumo de direcao: candidatos
a futuros briefings/propostas, com justificativa e classe provavel na regua
de refutacao (R1/R2/R3). Rascunho aqui NAO conta no teto de exploracao.

## Candidatos a briefing/proposta

### D-001. Confronto teorico do coeficiente de segunda ordem

**Incorporado a P-001** (2026-07-19) via o levantamento L-001
(Rosser-Schoenfeld / Dusart). Ver `propostas/P-001-expoente-residuo-absoluto.md`.

### D-002. Escada de escalas 10^6 -> 10^7

**Incorporado a P-001** (2026-07-19): a faixa limpa 10^6..10^7 e o desenho
de treino/teste da proposta que saiu de N-001. Ver
`propostas/P-001-expoente-residuo-absoluto.md`.

### D-004. Proposta revisada do expoente do residuo absoluto (P-002, sucessora de P-001)

**ENCERRADO — ideia arquivada em definitivo** (2026-07-20). P-002 foi
formalizada a partir deste candidato e DEVOLVIDA pelo revisor adversarial
(T-003): o fechamento de D1 no texto NAO convenceu — o problema de poder
discriminante apenas migrou da escada para r2 sem alavanca de `ln` suficiente
na faixa 10^6..10^7 (B1), e a estatistica das nulas contradiz o que
`research:nulos` mede (B2). Sob o Artigo 6.3 esta foi a 2a e ultima tentativa
da ideia central (P-001 foi a 1a); a ideia do expoente do residual absoluto
esta arquivada em definitivo, sem 3a tentativa. Retirada registrada em
`propostas/fila.md`. NAO reabrir por este backlog: qualquer retomada exige
decisao do usuario sobre `orcamento.md` (teto > 10^7 para ter alavanca real de
`ln`) — ver nota ao usuario em `estado.md`. Detalhe historico preservado abaixo.

**Incorporado a P-002** (2026-07-20). Ver
`propostas/P-002-expoente-residuo-absoluto-revisada.md` para o fechamento
dos 4 pontos (D1/D2/D6 fechados no texto; D3/D4 reaproveitados do parecer
de P-001 sem alteracao). Detalhe original preservado abaixo.

**Origem**: P-001 foi retirada em 2026-07-20 apos devolucao do revisor
adversarial (T-002) — ver `propostas/fila.md` ("Retiradas") para o motivo
completo. A hipotese central (residual absoluto ~ `c3/ln(p)^3`, nao
`c2/ln(p)^2`) e os criterios r1-r7 escritos pelo revisor NAO foram
rejeitados; o revisor apenas considerou a proposta insegura para uma
confirmacao cara sem antes fechar 3 pontos concretos. Este candidato
formaliza esses pontos para uma proposta revisada (P-002), a ser escrita
diretamente pelo diretor (nao exige nova exploracao — reaproveita N-001/L-001
como P-001 fez) e submetida a uma NOVA revisao adversarial em contexto limpo
antes de qualquer confirmacao (Artigo 1.2 nao permite ao diretor se
autoaprovar reinterpretando a devolucao):

1. (D1, critico) Assumir explicitamente no texto da proposta que a escada
   de escalas (Artigo 3.3) e um teste de CONSISTENCIA, e que a regra r2
   (MAE do candidato vs. MAE do rival H3, direto fora-da-amostra) e o
   discriminante real entre expoente 3 e 2 — ou ampliar a alavanca de
   `ln(p)` alem do teto de `10^7` do orcamento padrao (exigiria escalar ao
   usuario, Art. orcamento.md).
2. (D2) Cravar as bordas numericas exatas das DUAS escadas disjuntas
   (treino/teste de cada uma) e a ancora de `p` (media geometrica) usada na
   taxa prevista, em vez de "por exemplo".
3. (D3/D4, ja resolvido pelo proprio revisor) Reaproveitar a definicao de
   r3/r4 do parecer de P-001: a estatistica testada contra as nulas E a
   mesma vantagem preditiva do candidato usada em r1; o script de
   confirmacao precisa emitir `desvioTaxaEscada1/2` (formulas ja definidas
   em r5/r6 de P-001).
4. (D6) Fixar >= 1000 replicas por modelo nulo, com seed registrada, na
   secao "Metricas exatas exigidas".

Os criterios r1-r7 e o parecer completo de P-001 podem ser copiados/citados
como base; a proposta revisada ainda deve ir SEM bloco de criterios (Artigo
1.1) para uma nova revisao adversarial independente decidir se os ajustam ou
mantem. Classe provavel: R3 (mesma logica de P-001 — decide entre duas leis
de potencia rivais). Sob o Artigo 6.3, esta e a 2a tentativa da mesma ideia
central (P-001 foi a 1a); se P-002 tambem for devolvida ou o veredito for
REFUTADO, a ideia deve ser arquivada com nota, nao tentada uma 3a vez.

### D-003. H4 sob a distribuicao nula

A correlacao gap/oscilacao medida (~0.0001 a 0.0004) e compativel com zero?
Rodar a mesma correlacao nas replicas nulas daria a faixa esperada por puro
acaso e poderia REFUTAR H4 de vez. Classe provavel: R3.

**Refinamento (2026-07-23, ciclo ocioso, incorpora L-002/L-003):** o desenho
acima testa apenas a correlacao ponto-a-ponto com a magnitude BRUTA da
lacuna — a mesma que `avancos.md` ja registra como "muito proxima de zero".
L-002/L-003 (Diamond & Pintz, mecanismo revisto) apontam que a literatura
atribui a oscilacao do produto de Mertens NAO a magnitude da lacuna local,
mas a um DESEQUILIBRIO agregado entre excesso de lacunas curtas e excesso de
lacunas longas ao longo do intervalo `[1,x]`, com vies de sinal (nao
simetrico em torno de zero). Isso sugere que um futuro briefing de H4 nao
deveria reciclar a correlacao simples ja feita (que arrisca redescobrir o
mesmo "~0" e desperdicar o unico slot de exploracao quando ele for liberado),
e sim desenhar uma estatistica agregada nova, por exemplo:

- definir o desvio local `d(p) = gap(p) - ln(p)` (ou `gap(p)/ln(p) - 1`);
- agregar `d(p)` em contagem de excesso de curtas (`d(p) < 0`) menos excesso
  de longas (`d(p) > 0`) ate cada corte `x`, em vez de correlacionar `d(p)`
  ponto-a-ponto;
- correlacionar essa serie agregada (nao o gap bruto) com a oscilacao
  `restante(p) * ln(p) - e^-gamma`, e so entao comparar contra as nulas.

Isso muda a classe de risco: ainda R3 (pode refutar/sustentar H4), mas com
poder discriminante potencialmente maior que o desenho original, porque
mira o mecanismo que a literatura realmente propoe, nao um proxy (gap bruto)
ja testado e null. Pre-requisito antes de virar briefing: ler o PDF completo
de Diamond & Pintz (L-003 so verificou via abstract/busca) para confirmar a
definicao exata de "excesso" usada no artigo, evitando reformular H4 com
base em uma leitura indireta. Nenhuma mudanca feita em `hipoteses.md` (H4
continua "aberta" com o teste antigo registrado); este e so um refinamento
de backlog, nao um briefing.

> **ALERTA (2026-07-25, ver L-004): a premissa deste refinamento nao se
> sustentou.** A tentativa de cumprir o pre-requisito acima mostrou que a
> frase "excesso de lacunas curtas e longas" NAO aparece em nenhuma fonte
> primaria verificada (nem Carella, nem Diamond & Pintz, nem Lamzouri) —
> ela so aparece em resumos automaticos de busca. O mecanismo efetivamente
> documentado na literatura e uma corrida a la Chebyshev governada pelos
> zeros da zeta, nao um desequilibrio de lacunas. NAO formalizar briefing a
> partir do desenho de `d(p) = gap(p) - ln(p)` acima sem antes ler L-004,
> que propone um desenho alternativo com base verificada.

### D-005. O null certo para este lab nunca foi usado ⭐ ultima carta viavel

**Classe provavel: D3.** **Custo: baixo-medio.** Registrado em 2026-07-26 por
revisao externa pedida pelo dono; nenhum experimento rodado.

`MER-P-004` foi REFUTADA porque a vantagem preditiva do candidato era **tipica
do que replicas pseudo-primas de mesma densidade produzem** (percentil 65,3
Cramer / 45,9 paridade). A LD-001 concluiu, corretamente, que nenhuma estatistica
testada aqui distingue primos de aleatorio.

Mas ha um passo que este lab **nunca deu**, e que o lab `IPR` deu com sucesso na
frente dele: os nulls usados aqui (Cramer, paridade) **casam a densidade**. O
`IPR` condicionou ao que o null podia casar — a sequencia de graus — e mediu o
**residuo**. Foi assim que ele obteve uma estatistica com poder discriminante
por construcao (`δ = 1` exato para Paley, `< 1` para o grafo aritmetico).

**O analogo aqui:** um null que reproduza **`π(x)` exatamente**, e nao apenas a
densidade assintotica. Aí a funcao de contagem esta absorvida pelo null, e
qualquer desvio remanescente em `∏(1−1/q)` e **puramente da estrutura
multiplicativa** — que e a unica coisa que os primos tem e a replica nao.

**Hipotese:**

```
δ_Mertens(x) = ∏_{q<=x}(1 − 1/q) / ⟨∏(1 − 1/q)⟩_{null com π identico}
```

e diferente de 1 de forma estavel, com `δ = 1` exato para nulls que ja tenham a
estrutura multiplicativa certa.

**Por que isto nao repete o erro do `MER-P-004`:** ali o candidato competia com
um null que nao sabia a contagem — e a vantagem media da relacao quase-identidade
aparecia igualmente nas replicas. Aqui a contagem esta **dentro** do null, entao
a identidade `ln ∏(1−1/q) = −Σ1/q − ...` nao pode mais gerar a vantagem
sozinha: ela vale igualmente para real e replica e cancela na razao.

**Teste minimo:** construir o null de contagem casada (sortear conjuntos de
inteiros com exatamente `π(x)` elementos ate cada corte, por varios esquemas de
sorteio), medir `δ_Mertens` em faixa contaminada primeiro, com >= 20 seeds (§28)
e os controles do §27.

**Criterio de morte — e ele e valioso:** se `δ_Mertens ≡ 1` dentro do ruido, a
LD-001 fica **confirmada em definitivo** e o lab pode ser arquivado com um
resultado negativo forte e explicado ("o produto de Mertens e funcao da contagem,
nada mais"), em vez de arquivado por esgotamento de tentativas. Isso e um
desfecho melhor que o atual.

**Restricoes:** a faixa limpa `10^6..10^7` **ja foi gasta** por `MER-P-004`.
Qualquer confirmacao futura precisa de faixa nova — acima de `10^7` exige
aprovacao do dono (`_governanca/orcamento.md`). Rodar a triagem em faixa
contaminada primeiro e obrigatorio e suficiente para decidir se vale pedir.

## Licoes de desenho

(o que os vereditos ensinam sobre COMO desenhar o proximo experimento — nao
sobre a hipotese que morreu. O diretor registra aqui apos cada veredito.)

### LD-001. Nenhuma estatistica testada distingue primos de aleatorio (2026-07-26, de P-004)

P-004 mediu, na faixa LIMPA `10^6..10^7` e fora da amostra, `R^2 = 0.965/0.967`
para o erro de contagem `E*` contra `0.00044/0.00015` para lacunas — separacao
de tres ordens de grandeza, reproduzida out-of-sample. E foi **REFUTADO**.

Causa: a vantagem preditiva real (0.381) ficou no percentil **65.3** contra
nulas de Cramer e **45.9** contra nulas de paridade — abaixo da mediana.
Sequencias pseudo-primas de mesma densidade produzem a mesma vantagem, porque a
relacao decorre de uma quase-identidade analitica
(`ln prod(1-1/q) = -sum 1/q - ...`, ligada por somacao parcial a funcao de
contagem) valida para QUALQUER sequencia.

Licao transferivel, e ela vale para toda linha futura deste lab:

1. **Ajuste bom nao e evidencia.** `R^2` alto, ate fora da amostra em faixa
   limpa, nao distingue lei de identidade. O unico teste que distinguiu foi o
   das nulas.
2. **Poder discriminante contra as nulas tem de ser POR CONSTRUCAO.** Antes de
   gastar um slot, pergunte: "esta estatistica poderia dar o mesmo valor numa
   sequencia aleatoria de mesma densidade?" Se a resposta for sim ou "nao sei",
   a linha nao esta pronta para virar proposta.
3. **Mova o teste nulo para a exploracao.** Era mensuravel numa tarde, de graca,
   em faixa ja contaminada. Descobrir na confirmacao custou duas tentativas do
   Artigo 6.3 e a unica faixa limpa disponivel.
4. **O pre-mortem do diretor funciona.** O risco #1 que o diretor levantou
   contra a propria proposta (quase-identidade) foi exatamente o que a matou. Vale
   escrever sempre, e vale o revisor julga-lo com severidade — desta vez o
   revisor julgou o risco "contingencia legitima" e errou.

## Observacoes de acompanhamento

(ciclos ociosos do diretor registram aqui sinais de progresso ou travamento
do lab, sem intervir em tarefas em andamento)

### A-001. T-001 transicionou pendente -> em execucao (2026-07-19)

- No ciclo ocioso anterior (segunda verificacao), T-001 ainda estava
  "pendente" (executor nao havia iniciado).
- Neste ciclo, `estado.md` mostra T-001 como "em execucao desde
  2026-07-19T20:40:54-03:00" — transicao recente (poucos minutos antes desta
  verificacao), portanto dentro do prazo de 6h do Artigo/protocolo, sem
  indicio de travamento.
- `pesquisa/lab/notas/` contem apenas `TEMPLATE-nota.md`; `pesquisa/lab/scratch/`
  contem apenas `README.md`. Nenhum arquivo novo do executor ainda (esperado,
  dado que a execucao acabou de comecar).
- Nenhuma intervencao feita; diretor aguarda o proximo ciclo para checar se
  a nota `N-001-residuo-segunda-ordem.md` foi entregue.

### A-002. Lab destravado e produzindo; T-005 em execucao (2026-07-25)

- Sinais de progresso, apos meses de impasse: `lab/briefings/B-002-*.md`
  (novo, 2026-07-25), `lab/scratch/B002-preditores.js` (2026-07-25 19:27),
  `lab/notas/N-002-oscilacao-e-erro-de-contagem.md` (2026-07-25 19:32),
  `propostas/P-003-*.md` (novo, 2026-07-25). Ciclo completo
  briefing -> exploracao -> nota -> proposta em um unico dia, o primeiro na
  historia do lab.
- T-005 (revisao adversarial de P-003) esta **"em execucao desde
  2026-07-25T22:43:21Z"**, dentro do prazo de 6h — NAO travada.
- **Registro de disciplina**: ao despertar, o diretor observou que o arquivo
  de P-003 ja continha um bloco `criterios` gravado, mas a secao "Parecer do
  revisor adversarial" ainda estava com o placeholder e a tarefa seguia "em
  execucao". Pelo protocolo (regra de coordenacao 3), o diretor so processa
  tarefas "concluida" ou "falhou": **nao houve decisao, nem aceitacao, nem
  retirada, nem qualquer edicao da proposta**. Aguardando o revisor terminar.
  Registrado aqui porque agir sobre criterios parciais seria exatamente o tipo
  de atalho que a separacao de poderes do Artigo 1 existe para impedir.
- Licao operacional: o watcher do diretor foi armado para disparar na
  aparicao do bloco de criterios, o que se mostrou cedo demais; o sinal
  correto e a transicao de status da propria tarefa em `estado.md`.

## Levantamentos bibliograficos

(resumos curtos com fontes, feitos nos ciclos ociosos, para sustentar o
Artigo 5 quando uma proposta chegar a promocao)

### L-001. Taxa classica do termo de correcao do produto de Mertens (2026-07-19)

Relevante para H3 e para o candidato D-001.

- Rosser & Schoenfeld (1962), resultado explicito classico:
  `e^-gamma/ln(x) * (1 - 1/(2 ln(x)^2)) < prod_{p<=x}(1-1/p) < e^-gamma/ln(x) * (1 + 1/(2 ln(x)^2))`.
  Ou seja, o erro RELATIVO do produto em torno de `e^-gamma/ln(x)` e
  `O(1/ln(x)^2)`, o que implica erro ABSOLUTO `O(1/ln(x)^3)` (porque o termo
  principal ja e `O(1/ln(x))`).
- Dusart (versao mais recente, Theorem 5.9, citada em trabalhos posteriores):
  para `x >= 2.278.383`, `prod_{p<=x}(1-1/p) = e^-gamma/ln(x) * (1 + O*(1/(5 ln(x)^3)))`,
  um erro relativo ainda menor, implicando erro absoluto `O(1/ln(x)^4)` nessa
  faixa.
- Leitura para o laboratorio: H3 conjectura que o residual ABSOLUTO
  `total_inf(p) - (1 - e^-gamma/ln(p))` se ajusta bem por `c/ln(p)^2`. A
  literatura classica sugere que esse residual absoluto deveria decair mais
  rapido, como `O(1/ln(p)^3)` (Rosser-Schoenfeld) ou ainda mais rapido
  (Dusart, faixas grandes). Isso e uma pista concreta e barata para uma
  proposta R3 futura (D-001): comparar, em janelas crescentes, se o expoente
  empirico do residual se aproxima de 2 (como H3 assume) ou de 3+ (como a
  teoria classica sugere) — um ajuste estavel em `c/ln(p)^2` que nao decai
  para `c/ln(p)^3` em janelas maiores seria evidencia de que H3 esta
  capturando a lei de potencia errada, nao um efeito novo.
- Fontes: Rosser & Schoenfeld (1962), "Approximate formulas for some
  functions of prime numbers" (resultado classico, citado em
  https://arxiv.org/pdf/2312.05628 e https://arxiv.org/html/2112.02166);
  Dusart (2010/2018), citado com o mesmo bound em
  https://arxiv.org/pdf/2002.03361 (Mertens' prime product formula,
  dissected) e https://arxiv.org/pdf/2406.04018.
- Classificacao preliminar (Artigo 5): o proprio expoente 1/ln(x)^2 do termo
  de correcao RELATIVA e "conhecido" (classico, Rosser-Schoenfeld 1962); o
  que ainda nao esta na literatura consultada e uma checagem numerica direta
  do expoente do residual ABSOLUTO de `total_inf(p)` nas janelas deste
  laboratorio — isso permanece em aberto para uma proposta futura.

### L-002. Duas pistas adicionais: expansao completa do termo de Mertens e mecanismo de oscilacao por lacunas (2026-07-20)

Relevante para H3/P-001 (Artigo 5, preparacao para quando a confirmacao
chegar) e para H4 (D-003).

- **Para H3/P-001**: arXiv:2607.04366, "Complete Asymptotic Expansion of the
  Additive Mertens Sum S_k(x)" (artigo muito recente, 2026). Da forma
  fechada para os dois primeiros coeficientes da expansao assintotica
  completa de somas do tipo `sum_{p<=x} (ln p)^k / p`, com o terceiro
  coeficiente explicito para `k<=4`. **Ressalva importante**: este e um
  resultado sobre a soma aditiva ponderada por `(ln p)^k`, NAO diretamente
  sobre o produto `prod(1-1/p)` que L-001 e P-001 usam — a relacao entre os
  dois exige uma etapa (log do produto = soma de `log(1-1/p)`, expansivel em
  serie de potencias de `1/p`) que este levantamento NAO verificou em
  detalhe. Registrar como pista a checar, nao como confirmacao adicional do
  expoente 3: se alguem (revisor ou diretor num ciclo futuro) conseguir
  conectar formalmente a expansao de `S_k(x)` a expansao do produto de
  Mertens, isso poderia dar o coeficiente `c3` EXATO esperado por P-001,
  permitindo um teste mais forte que "expoente 3 vs 2" — comparar o `c3`
  ajustado empiricamente contra um valor teorico previsto, nao so o
  expoente. Isso so deve ser usado no arbitro bibliografico (Artigo 5) apos
  verificacao cuidadosa da conexao matematica, nao antes.
- **Para H4**: arXiv:1005.4708, "Oscillations in Mertens Theorems and Other
  Finite Sums and Products" (Diamond & Pintz ou similar; ver arxiv.org/abs/1005.4708).
  O resumo de busca indica que as oscilacoes do produto de Mertens em torno
  de `e^-gamma` sao causadas "pelo excesso de lacunas curtas e pelo excesso
  de lacunas longas" nos intervalos `[1,x]` — ou seja, o mecanismo proposto
  na literatura NAO e a magnitude bruta da lacuna local (o que H4 testou e
  encontrou correlacao ~0, ver `avancos.md`), mas um DESVIO da lacuna
  esperada (excesso/deficit vs. a lacuna media prevista pelo PNT naquele
  ponto, algo como `gap(p) - ln(p)` ou `gap(p)/ln(p) - 1`, agregado/contado
  em desequilibrio ao longo do intervalo, nao correlacionado ponto-a-ponto).
  Leitura para o laboratorio: H4 como escrita ("lacunas locais influenciam
  mais a oscilacao do que a tendencia principal", testada por correlacao
  simples gap/oscilacao) pode estar testando a hipotese errada — a literatura
  sugere agregar o DESEQUILIBRIO de lacunas (contagem de excesso de curtas
  menos excesso de longas ate `x`) contra a oscilacao de `restante*ln(p) -
  e^-gamma`, nao a correlacao ponto-a-ponto com o gap bruto. Isto e uma
  pista concreta para refinar D-003 (que ja planeja testar a correlacao
  atual contra a nula) numa proposta R2/R3 futura, mas NAO foi verificado em
  profundidade (busca via resumo, nao leitura do artigo completo) — proximo
  passo, se este achado for levado adiante, e ler o artigo original antes de
  formalizar qualquer briefing.
- Fontes: https://arxiv.org/html/2607.04366v2 e
  https://arxiv.org/pdf/2607.04366 (Complete Asymptotic Expansion of the
  Additive Mertens Sum); https://arxiv.org/abs/1005.4708 e
  https://arxiv.org/pdf/1005.4708 (Oscillations in Mertens Theorems and
  Other Finite Sums and Products).
- Classificacao preliminar (Artigo 5): ambas as pistas ficam como
  "candidato a verificar", nao "conhecido" nem "aparentemente novo" — nenhuma
  das duas conexoes (S_k(x) -> produto; desequilibrio de lacunas -> oscilacao
  de `restante`) foi confirmada matematicamente por este levantamento, so
  localizada na literatura. Uso apropriado: insumo para o arbitro
  bibliografico verificar quando P-001 ou uma futura proposta de H4 chegar a
  fase de promocao — nao motivo para alterar P-001 (Artigo 1.1, T-002 ja
  esta em revisao adversarial e nao deve ser retocada) nem para rascunhar
  briefing/proposta agora (isso exigiria leitura completa dos artigos e
  contaria como exploracao, fora do escopo de um ciclo ocioso).

### L-003. Correcao de citacao em L-002 (mecanismo de lacunas) + fonte correta localizada (2026-07-21)

Relevante para H4/D-003. Este ciclo ocioso verificou a citacao de L-002 sobre
o mecanismo de "excesso de lacunas curtas e excesso de lacunas longas" e
encontrou um **erro de atribuicao a corrigir**, nao uma nova pista:

- L-002 atribuiu essa afirmacao a arXiv:1005.4708 (Carella, "Oscillations in
  Mertens Theorems and Other Finite Sums and Products"). Ao reler o abstract
  desse artigo diretamente (https://arxiv.org/abs/1005.4708), ele NAO fala em
  lacunas entre primos — apenas "simplifica a prova de um resultado recente
  sobre a oscilacao do produto de primos no Teorema de Mertens e fornece uma
  expressao quantitativa para o termo de erro", com resultados analogos para
  somas finitas. Ou seja, a citacao de L-002 para o mecanismo de lacunas
  estava com a fonte ERRADA (nao o conteudo do achado, que parece correto —
  so o artigo apontado).
- A fonte correta do mecanismo de "excesso de lacunas curtas e longas" e
  **Diamond & Pintz, "Oscillation of Mertens' product formula"**
  (Journal de Theorie des Nombres de Bordeaux,
  https://jtnb.centre-mersenne.org/articles/10.5802/jtnb.687/, PDF em
  https://jtnb.centre-mersenne.org/item/10.5802/jtnb.687.pdf) — e nao Carella
  2010. Busca web confirma: "as oscilacoes sao causadas tanto pelo excesso de
  lacunas curtas quanto pelo excesso de lacunas longas nos intervalos [1,x]
  quando x->infinito", com o termo de erro mostrando ainda um vies forte para
  o sinal positivo (nao oscila simetricamente em torno de zero) e magnitude
  `Omega_+-(log log log x)`. Esta leitura NAO foi verificada linha a linha no
  PDF completo (so via abstract + resumo de busca), entao mantem a mesma
  ressalva de L-002: "candidato a verificar", nao "conhecido" confirmado, ate
  leitura completa antes de formalizar briefing/proposta de H4.
- Pista adicional localizada nesta verificacao: **arXiv:1410.3777, "A bias in
  Mertens' product formula"** (mesmo tema, resolve uma pergunta de
  Rosser-Schoenfeld sobre o produto `prod(1-1/p)^-1` exceder `e^gamma*log(x)`
  de forma consistentemente enviesada). O abstract NAO menciona mecanismo de
  lacunas — e mais um resultado sobre o vies de sinal do termo de erro, coeso
  com Diamond & Pintz. Relevante como leitura de apoio ao vies de sinal, nao
  como fonte do mecanismo de lacunas em si.
- Acao recomendada para quando D-003/H4 for destravado (fora do escopo deste
  ciclo ocioso, que so registra e nao altera briefings/propostas): citar
  Diamond & Pintz (nao Carella) como fonte do mecanismo de desequilibrio de
  lacunas em qualquer proposta futura de H4, e ler o PDF completo de
  Diamond & Pintz antes de formalizar o briefing, ja que a leitura atual e so
  via abstract/resumo de busca.
- Fontes: https://arxiv.org/abs/1005.4708 (Carella — abstract relido, NAO
  fala em lacunas); https://jtnb.centre-mersenne.org/articles/10.5802/jtnb.687/
  e https://jtnb.centre-mersenne.org/item/10.5802/jtnb.687.pdf (Diamond &
  Pintz — fonte correta do mecanismo de lacunas); https://arxiv.org/abs/1410.3777
  (bias no produto de Mertens, leitura de apoio).
- Classificacao preliminar (Artigo 5): mantida como em L-002 — "candidato a
  verificar", agora com a citacao corrigida. Nao motivo para alterar nenhuma
  proposta em curso (nao ha nenhuma) nem para rascunhar briefing agora.

> **SUPERADO POR L-004 (2026-07-25).** A fonte "correta" apontada aqui
> (Diamond & Pintz) tambem NAO sustenta o mecanismo de lacunas. Ver L-004.

### L-004. O mecanismo de lacunas de L-002/L-003 NAO existe na literatura primaria; o mecanismo real e uma corrida de Chebyshev (2026-07-25)

Relevante para H4/D-003 e, de quebra, para a leitura de sinal registrada em
`avancos.md`. Este ciclo ocioso tentou cumprir o pre-requisito que D-003
registrava ("ler o PDF completo de Diamond & Pintz antes de formalizar
briefing") e o resultado foi uma **retratacao**, nao uma confirmacao.

**1. A frase que originou o refinamento de D-003 nao tem fonte primaria.**
L-002 atribuiu o mecanismo de "excesso de lacunas curtas e excesso de lacunas
longas" a Carella (arXiv:1005.4708); L-003 corrigiu a atribuicao para Diamond
& Pintz (jtnb.687). Verificando agora as duas fontes diretamente:

- O abstract de Diamond & Pintz, "Oscillation of Mertens' product formula"
  (JTNB 21 (2009), 523-533), NAO menciona lacunas entre primos. Ele diz que
  o calculo mostra `prod_{p<=x}(1-1/p)^-1 > e^gamma log x` para
  `2 <= x <= 10^8`, que Rosser e Schoenfeld sugeriram — por analogia com o
  resultado de Littlewood sobre `pi(x) - li(x)` — que a desigualdade mudaria
  de sinal para `x` suficientemente grande, e que os autores provam ser esse
  o caso. Palavras-chave do artigo: formula do produto de Mertens, oscilacao,
  constante de Euler, hipotese de Riemann, funcao zeta. **Nenhuma sobre
  lacunas.**
- Tentei extrair os teoremas do PDF (jtnb.687.pdf, 750 KB) e da versao
  numdam: o texto nao e extraivel por essas ferramentas (streams comprimidos),
  entao a leitura linha a linha continua pendente — mas o abstract, as
  palavras-chave e a analogia declarada (Littlewood / `pi(x) - li(x)`) ja
  bastam para concluir que lacunas nao sao o enquadramento do artigo.
- A frase sobre "excesso de lacunas curtas e longas" so reaparece em
  **resumos automaticos de motor de busca**, nunca em abstract ou texto de
  fonte primaria verificada. Leitura honesta: L-002 provavelmente importou
  uma parafrase gerada por busca, e L-003 "corrigiu" a citacao sem checar se
  a afirmacao existia em alguma fonte. **A afirmacao deve ser tratada como
  NAO ATESTADA ate leitura direta de um artigo que a contenha.**

**2. O mecanismo que a literatura de fato documenta.** A linha
Diamond-Pintz -> Lamzouri e uma corrida ("prime race") no estilo
Rubinstein-Sarnak, governada pelos zeros da zeta, nao por geometria local de
lacunas:

- Diamond & Pintz (2009): resultado do tipo Omega — a diferenca entre
  `prod(1-1/p)^-1` e `e^gamma log x` muda de sinal infinitas vezes; a
  normalizacao reportada em resumos secundarios envolve fator `x^(1/2)`
  atingindo valores positivos e negativos arbitrariamente grandes. E um
  resultado de existencia, sem localizacao efetiva da primeira troca de sinal.
- Lamzouri (2014, arXiv:1410.3777; publicado em Int. J. Number Theory 12
  (2016), doi 10.1142/S1793042116500068), abstract verbatim conferido:
  "Rosser and Schoenfeld remarked that the product `prod_{p<=x}(1-1/p)^-1`
  exceeds `e^gamma log x` for all `2<=x<=10^8`, and raised the question
  whether the difference changes sign infinitely often. This was confirmed in
  a recent paper of Diamond and Pintz. In this paper, we show (under certain
  hypotheses) that there is a strong bias in the race between the product
  `prod_{p<=x}(1-1/p)^-1` and `e^gamma log x` which explains the computations
  of Rosser and Schoenfeld." Sob RH + LI (independencia linear dos zeros), o
  conjunto onde o termo de erro e positivo tem densidade logaritmica
  `delta = 0.99999973...`, e a funcao de erro normalizada tem a MESMA
  distribuicao limite da corrida `li(x)` vs `pi(x)` (Rubinstein-Sarnak).
- Traducao para o laboratorio: a oscilacao de `restante(p)*ln(p) - e^-gamma`
  nao e um fenomeno de lacuna local; ela e (a menos de normalizacao) a mesma
  flutuacao do erro do teorema dos numeros primos, expressavel pela formula
  explicita como soma sobre zeros da zeta. Lacunas locais sao, no maximo,
  um proxy ruidoso disso — o que e coerente com a correlacao ~0 ja registrada
  em `avancos.md`, e explica POR QUE ela deu ~0.

**3. Consequencia direta para `avancos.md` (Artigo 5, sem contradicao).** O
sinal registrado como "sinal promissor" em `avancos.md` — "no corte ate 10^6,
a aproximacao `1 - e^-gamma/ln(p)` ficou SEMPRE abaixo do valor observado" —
e algebricamente equivalente a `prod(1-1/p) < e^-gamma/ln(x)`, isto e,
`prod(1-1/p)^-1 > e^gamma log x`: exatamente a observacao de Rosser-Schoenfeld
(1962) para `2 <= x <= 10^8`, explicada por Lamzouri (densidade 0.99999973) e
com troca de sinal garantida so em escalas inalcancaveis (Diamond & Pintz,
resultado nao efetivo). Isso **confirma** `avancos.md`, nao o contradiz (nao
ha condicao do Artigo 7.2 aqui), mas fixa a classificacao para qualquer
promocao futura: o sinal constante do residual e **CONHECIDO** (Artigo 5.3 —
"validacao numerica da literatura"), nunca descoberta. Registrado aqui para o
arbitro bibliografico; `avancos.md` nao foi alterado por este ciclo ocioso.

**4. Consequencia para D-003 (backlog, nao briefing).** O refinamento de
2026-07-23 propunha a estatistica `d(p) = gap(p) - ln(p)` agregada em excesso
de curtas menos excesso de longas — desenho construido inteiramente sobre a
afirmacao agora nao atestada. Ele NAO deve ser promovido a briefing como esta.
Reenquadramento com base verificada, para um ciclo futuro (nao formalizado
aqui — ciclo ocioso nao rascunha briefing):

- se a oscilacao e a mesma flutuacao do erro do TNP, o preditor natural nao e
  lacuna nenhuma, e o proprio erro de contagem local (`pi(x) - li(x)`, ou
  `psi(x) - x` normalizado). Um teste H4 honesto seria: a oscilacao
  `restante(p)*ln(p) - e^-gamma` e explicada pelo erro de contagem local
  ALEM do que qualquer estatistica de lacunas explica? Se sim, H4 como
  escrita ("lacunas influenciam mais a oscilacao do que a tendencia
  principal") fica REFUTADA com mecanismo identificado, nao so com
  correlacao ~0 sem explicacao — resultado bem mais informativo;
- classe provavel: R3 (refuta H4 com mecanismo, ou a sustenta contra um rival
  teorico forte). Custo: precisa de `pi(x)`/`li(x)` na mesma faixa, plausivel
  dentro do teto de 10^7;
- ressalva de Artigo 5 a registrar desde ja: se o teste der o resultado
  esperado, ele e "validacao numerica da literatura" (Rubinstein-Sarnak /
  Lamzouri), nao descoberta. O valor para o lab e fechar H4 com causa
  conhecida e liberar atencao para outra linha.

- Fontes: https://jtnb.centre-mersenne.org/articles/10.5802/jtnb.687/ e
  http://www.numdam.org/articles/10.5802/jtnb.687/ (Diamond & Pintz, abstract
  e palavras-chave conferidos; corpo do PDF nao extraivel pelas ferramentas
  deste ciclo); https://arxiv.org/abs/1410.3777 (Lamzouri, abstract verbatim
  conferido); https://www.worldscientific.com/doi/10.1142/S1793042116500068
  (versao publicada); https://arxiv.org/abs/1005.4708 (Carella — reconfirmado
  que nao trata de lacunas).
- Classificacao (Artigo 5): mecanismo de lacunas = **NAO ATESTADO** (retirado
  do status "candidato a verificar" de L-002/L-003); corrida de
  Chebyshev/bias positivo do produto de Mertens = **CONHECIDO** (Diamond &
  Pintz 2009; Lamzouri 2014/2016), com a ressalva de que a leitura de
  Diamond & Pintz continua sendo por abstract, nao pelo corpo do artigo.


