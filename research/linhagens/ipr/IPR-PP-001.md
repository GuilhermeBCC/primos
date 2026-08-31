---
id: IPR-PP-001
tipo_documento: avaliacao.revisao_adversarial
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/PP-001-pre-parecer-esboco-ipr-p-002.md`
> - **digest da origem:** `6c161c29e2701070…`
> - **o original declara:** nada sobre status ou rigor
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
> - **modo_sustentacao:** `evidencia_computacional`, `referencia_primaria`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: exp03_euler_product_dk.js

---
# PP-001. Pré-parecer adversarial sobre o ESBOÇO DE 1 PÁGINA PARA `IPR-P-002` (`N-007`, linhas 296–362)

Tarefa: `T-009`, tipo `pre-parecer` (`protocolo.md` passo 3b). Executado em 2026-08-01.
Revisor em contexto limpo, mandato de **máxima severidade**.

**O que este documento NÃO é, dito no topo porque o passo 3b o exige:** não é parecer formal;
**não contém bloco ```json criterios```**; não aprova nem reprova; não cria nada em
`propostas/`. Não é nota de exploração e **não recebe número `N-NNN`** — não conta no
Artigo 6.4.

**Custo: ZERO de computação.** Nenhum script escrito, nenhum script rodado.
**Faixas tocadas: NENHUMA.** O holdout `INT`/`COMP` com `n ∈ {80,100,120}` e o `TCG_n` com
`n > 60` seguem **intactos** e não foram abertos aqui. Não acessei arXiv nem a internet;
não li o arXiv:2508.18731 (a pergunta (4) é sobre o **desenho** do esboço).

**Lido para escrever este parecer:** `N-007` (integral), `N-006` §§4.2, 5.1–5.4, 6, 7(a),
7(b), 7(c), 8, 9.1–9.3, 10, 11; `_governanca/protocolo.md` (passo 3b, "Orientação a
resultado", "esteira de confundidores", tetos); `_governanca/constituicao.md` Artigos 1–8;
`_governanca/LICOES-TRANSFERIVEIS.md` LT-005, LT-012, LT-015, LT-016 no original;
`LOG_PESQUISA.md` do lab (lista "O que NÃO fazer"); `propostas/TEMPLATE-proposta.md`.
A declaração de consulta ao brain do diretor (2026-08-01) foi **repassada, não refeita**.

**Aritmética usada neste parecer:** só soma e subtração sobre números **já publicados** na
`N-006`, sem script e sem tocar faixa alguma — mesmo estatuto das checagens (a)/(b)/(c) da
própria `N-007`. Cada número nomeia a origem.

**Crédito onde é devido, antes da severidade.** O esboço faz quatro coisas que a maioria dos
esboços não faz e que encurtaram este parecer: (a) o item (1) declara **por escrito** que o
desfecho "`F` fora" **não ocorreu** e recusa fingir que ocorreu; (b) o item (6) lista o que a
proposta **não poderá** afirmar **antes** de ela existir; (c) o item (2) trata a `LT-011` por
medida (mediana/assimetria ao lado), e a `N-006` §6 mostra que o viés não está presente
(53/54 células concordam); (d) o item (4) declara a faixa limpa e **não a abre**. Nada disso
salva o esboço, mas nada disso deve ser reclamado de novo num parecer futuro.

---

## (1) Este esboço seria DEVOLVIDO? **Sim.** E o defeito mais grave tem nome.

### O defeito mais grave: **`LT-005` — reciclagem de métrica queimada.** É **corrigível**, não fatal.

`LT-005`, verbatim: *"quando um red team mostra que um efeito não supera o shuffle, a métrica
fica **queimada como evidência positiva** para aquela hipótese. Continuar usando-a por ser a
que existe é confirmation bias com passo extra."*

O red team desta linha **rodou e teve sucesso**. A `N-006` §8 escreve o resultado com todas
as letras: *contra o ensemble `F`, a estatística `δ_k` **NÃO separa** o `TCG_n` de um sistema
de conjuntos genérico com a mesma incidência mais viabilidade de produto* — `tcgDentroDaFaixa_k
= true` em **12/12** células, e a leitura binária **sobrevive a uma cadeia 5× mais longa**
(6/6 células do braço `100·`). Essa é a resposta da `LT-012` para este objeto, e ela é
**negativa**.

O esboço então propõe uma tese nova sustentada **pela mesma `zTriagem_k`, sobre as mesmas 12
células, contra os mesmos três ensembles**. É `LT-005` na forma exata em que ela está escrita:
a métrica que produziu o resultado negativo volta como **evidência positiva** para a mesma
hipótese, com um alvo trocado. **Este defeito sozinho devolve o esboço**, sem precisar de mais
nenhum dos que estão abaixo.

**Por que é corrigível e não fatal — e esta é a parte que decide o item (2).** A queima da
métrica é **condicional**: o "não separa em 12/12" foi medido no alvo de mistura `20·`, e a
própria `N-006` §4.2 mede que **esse alvo não está convergido para o `F`** (drift monotônico
em `k` nas duas escalas, negativo em 6/6, acima de 2 erros-padrão da média em 4/6 células) e
que **`z(F)` sobe em 6/6 células** ao passar para `100·`. Uma métrica queimada num ponto de
operação que o próprio lab mede como não-convergido está queimada **provisoriamente**.
Terminar o red team no alvo certo **não é reciclar** — é completar o teste que foi interrompido.
Reusar o resultado dele como evidência positiva **sem** completá-lo é que é.

### Defeitos secundários, cada um independentemente devolutivo

**D2 — a tese não tipa em nenhuma das duas classes do Artigo 3.** O esboço não declara
`PREDICAO` nem `ESTIMATIVA` (obrigatório no cabeçalho desde 30/jul). E não é omissão de
formulário: a tese é uma **desigualdade entre três `z`**, e nenhuma das duas classes a
comporta. `PREDICAO` (3.1) pede erro de previsão de um modelo candidato ≤ 0,8× o do nulo —
não há modelo candidato que preveja número. `ESTIMATIVA` (3.1) pede valor estável sob ≥ 2
métodos de estimação independentes — não há valor sendo estimado. **Um revisor formal devolve
nesta linha antes de ler o resto.**

**D3 — o item (5) declara conformidade com o Artigo 3.2 que os números do item (3)
contradizem.** O Artigo 3.2 exige a estatística real **além do percentil 99** da distribuição
nula em **≥ 2 nulos distintos**. Pelos números do próprio esboço: contra `F`, o `TCG_n` está
**dentro** da faixa em 12/12; contra `M`, dentro em 2/12 e com `z` mínimo `+1,567`; contra `R`,
o `z` mínimo é `+2,159` (n=40, k=3) — **abaixo** de p99 mesmo pela leitura paramétrica
(≈ 2,326). Sobra **no máximo um** nulo, e nem em todas as células. Agravante mecânico: a
`N-006` §4.2 define o erro-padrão da média como `deltaTriagemStd_k/√20`, isto é, **20
realizações por célula** — com 20 sorteios **não existe** percentil 99 empírico (a resolução
é ~p95). O desenho, como está, **não pode** satisfazer o Artigo 3.2 nem em princípio. Conserto
possível: declarar a rota paramétrica **antes** (justificada pela assimetria medida,
`N-006` §6: [−0,325; +0,020]) ou subir para ≥ 100 realizações por célula.

**D4 — as faixas de pré-registro do item (3) são o mínimo e o máximo dos dados de onde
vieram.** `z(R) ∈ [+2,159; +4,295]` é a amplitude observada nas 12 células da `N-006` §5.4;
pré-registrar que as células novas cairão na amplitude das antigas, sem tolerância, sem taxa
prevista e sem critério de convergência, é um alvo largo demais para falhar. E o Artigo 3.3
(`ESTIMATIVA`) exige que **a variação entre faixas consecutivas decresça**, com o critério
declarado antes: em `k=4` a sequência de `z(R)` é 3,529 → 2,496 → 3,560 → 3,373 (|Δ| = 1,033;
1,064; 0,187 — **não decresce** no primeiro passo) e em `k=5` é 3,801 → 3,004 → 4,295 → 3,818
(|Δ| = 0,797; **1,291**; 0,477 — **não decresce**). **Em 2 de 3 ordens `k`, a exigência do
3.3 falha nos números que o próprio esboço cita como base.**

**D5 — o item (1) afirma a atribuição que o item (6) proíbe.** A tese diz que a posição do
`TCG_n` é *"ordenada pela quantidade de estrutura que o ensemble restaura"*. Isso é uma
**atribuição**, e é exatamente a inferência que a `LT-016` — cuja origem é **esta escada** —
declara inválida: *"o par (fora, dentro) estabelece 'o objeto é indistinguível deste ensemble
e distinguível daquele', e **nada mais**"*. O degrau intermediário que a `LT-016` exige é o
`M`, e a `N-006` §5.2/§9.3 mede que ele **não é degrau puro**: casa `nUniversais` (exato) e
densidade (≤ 1,094 % rel.), mas deixa `cvGraus` a **3,063–5,039 %** relativos contra
**1,784–2,601 %** do `F` — metade do caminho. A própria `N-006` §9.3 registra que o "fora em
10/12" do `M` é compatível com **duas** explicações não separadas (α: viabilidade de produto;
β: metade da estrutura fina de graus). O item (6) do esboço lista essa proibição; o item (1)
a viola. **Contradição interna entre a tese e a sua própria lista de restrições.**

**D6 — a `LT-015` é invocada para a coisa errada.** O esboço diz que a ordenação *"é o que a
`LT-015` pede"* (herdado da `N-006` §9.1). A `LT-015` pede, verbatim, *"em **≥3 pontos casados
nas outras variáveis óbvias**, `X` maior tem de dar `Y` maior"*. `R`, `M` e `F` **não são
pontos casados**: a tabela da `N-006` §5.2 mostra que eles diferem simultaneamente em
`radicalMaximo`, `nUniversais`, densidade e `cvGraus`. Três pontos não-casados não são o teste
de ordenação da `LT-015`; são o cenário da `LT-016`. **A lição citada em apoio é a lição que
condena o desenho.**

**D7 — a ordenação já está implicada pela tabela de proximidade da `N-006` §5.2, que não
contém aritmética.** `F` está mais perto do `TCG_n` que o `M` em `radicalMaximo` (exato contra
385–3 857), igual em `nUniversais` e mais perto em `cvGraus` (1,78–2,60 % contra 3,06–5,04 %);
`R` é o mais distante nos quatro eixos. `z` menor para ensemble mais próximo nas invariantes
de 1ª ordem é o que essa tabela já prevê — **sem saber nada sobre coprimalidade**. É o teste
mínimo da `LT-001` (*"a estatística daria o mesmo valor numa réplica nula de mesma estrutura
de 1ª ordem?"*), e a resposta, no alvo `20·`, é **sim**.

**D8 — dado de base em contradição não resolvida.** A própria `N-007` registra que `N-005`
§3.1 e `N-006` §5.1 dão `grauMin(TCG_n)` **diferente em 4/4 escalas** (8/10/14/16 contra
7/9/11/13), no mesmo objeto e nas mesmas escalas. O esboço cita essas duas tabelas como sua
base. Não devolve sozinho (o esboço não usa `grauMin`), mas **o portão de comparabilidade de
uma proposta formal não pode sair de duas tabelas aceitas que discordam** — tem de ser
resolvido ou declarado antes.

**D9 — o item (7) declara um teto apoiado em referência nomeada e não lida.** Tratado na
pergunta (4) abaixo. **Devolve sozinho.**

---

## (2) O MENOR conserto que o tornaria aprovável

O menor conserto é **um gate de custo zero** seguido de **uma única medida**, mais duas
correções de redação que não custam nada. Nesta ordem.

### Gate (custo ZERO de computação, tem de vir ANTES de escrever a proposta)

**Ler o enunciado do teorema de arXiv:2508.18731 (Isaev–McKay) e registrar cobre / não
cobre.** Justificativa completa na pergunta (4). Se cobrir, o item (7) perde o objeto e
**nenhuma medida** salva a proposta — logo esta leitura é logicamente anterior a qualquer
conserto.

### O conserto (UMA medida): pré-registrar o alvo de mistura, com convergência declarada

**Exatamente qual:** medir `zTriagem_k` e `tcgDentroDaFaixa_k` do ensemble `F` em **n = 60,
k ∈ {3,4,5}**, nos alvos **`500·` e `2 500·`** incidências, nas **escalas já contaminadas**,
com a família de seeds já fixada (`5003 + 7919·j`), e **pré-registrar o alvo** em que
`|driftDeltaEmErrosPadrao_k| < 1` entre alvos consecutivos como o alvo de operação da
proposta. Custo já **dimensionado pelo próprio lab**: `N-006` §10 estima **5–10 minutos de
parede** para `F`+`M`+`R` em n ∈ {30,60} nesses dois alvos, **zero faixa limpa, zero seed
novo, zero caminho de código novo**.

**Por que é a menor, item a item:**

1. **É a única quantidade do esboço cujo valor ainda não está determinado.** Numerador
   (Tóth 2002), 1ª ordem (Erdős–Kac 1940), método (Ryser 1957) e a ordenação no alvo `20·`
   (tabela §5.2, D7) já estão fixados por número publicado ou por proximidade de 1ª ordem.
   O que `tcgDentroDaFaixa_k(F)` faz quando a cadeia converge **ninguém sabe**.
2. **Remove um parâmetro livre que move o veredito na mesma ordem de grandeza do efeito.**
   O esboço pré-registra `zTriagem_k` (item 2) **sem declarar o alvo de mistura** e herda
   silenciosamente o `20·` do item (3). Pela `N-006` §4.2, mudar esse parâmetro por um fator 5
   move `z(F)` em **+0,342 / +0,386 / +0,435** (n=60, k=3/4/5) — comparável ao **valor inteiro**
   sendo alegado (`z(F)` = 0,826 / 0,960 / 1,115). Pré-registrar uma quantidade sem
   pré-registrar o parâmetro que a controla é pré-registro nominal.
3. **Ela desqueima a métrica em vez de reciclá-la** (ver `LT-005` acima): completa o red team
   interrompido em vez de reusar o veredito provisório dele como evidência positiva.
4. **Ela conclui a linha nos dois braços, e é isso que o protocolo cobra.** Se o `TCG_n` sair
   da faixa do `F` no alvo convergido, o "dentro em 12/12" da `N-005` era sub-mistura, a
   `LT-012` passa a ter resposta positiva pela primeira vez nesta linha e a proposta tem
   objeto. Se continuar dentro a `2 500·`, a linha **está fechada** e a nota vira arquivamento
   (Artigo 6.4), não mais um esboço. **Nenhum dos dois braços produz "mais uma exploração".**
5. **Nada menor funciona, e nada maior é necessário:**
   - *o placebo da `LT-012` (pôr uma realização de `F` no lugar do `TCG_n`)* — **já foi feito**,
     em duas formas: a calibração do zero da `N-004` (12/12 células a ≤ 1,00 erro-padrão de 1)
     e a própria tabela da `N-006` §8. Refazê-lo é gasto sem informação;
   - *um ensemble `M2` que case `cvGraus` sem restringir o produto* — fecharia o eixo (iv) e o
     D5, mas a `N-006` §10 declara que **o lab não sabe construí-lo** sem arrastar a
     viabilidade junto (`LT-016`). É maior e pode não existir;
   - *abrir uma escala do holdout* — é o recurso mais escasso do lab e, com o alvo de mistura
     ainda livre, **um resultado no holdout seria não-interpretável**: não se saberia se mediu
     o objeto ou o comprimento da cadeia. Gastar faixa limpa antes de fixar o parâmetro é a
     ordem errada;
   - *só reescrever a tese sem medir nada* — corrige D5/D6/D7 mas deixa D2/D3 de pé e mantém
     a métrica queimada.

### Duas correções de redação, custo zero, obrigatórias junto

- **Declarar a classe** (`PREDICAO` ou `ESTIMATIVA`) e escrever a tese como **binário
  pré-registrado** (`tcgDentroDaFaixa_k(F)` no alvo convergido, por célula), **não** como
  ordenação entre três `z`. Isso resolve D2 e tira a tese do escopo de D5/D6/D7.
- **Trocar "ensemble `F`/`M`" por "componente alcançável a partir de `B(n)` por trocas
  admissíveis"** em todas as ocorrências, e trocar *"quantidade de estrutura que o ensemble
  restaura"* pela lista de **invariantes medidas** da `N-006` §5.2. Ver pergunta (iii).

**Ressalva de governança que sinalizo e não decido:** o passo 5 do `protocolo.md` e o
`TEMPLATE-proposta.md` exigem que o critério seja avaliado **fora** das faixas contaminadas.
A medida acima é **calibração de parâmetro**, não a confirmação — ela habilita a confirmação
a rodar depois no holdout com o alvo já fixo. Se o diretor quiser contá-la como parte da
confirmação, precisa decidir explicitamente se "alvo de mistura nunca medido, na mesma
escala" conta como faixa não contaminada. **Não é decisão de revisor e não a tomo aqui.**

**E respondendo à objeção óbvia contra o meu próprio conserto — "isto não é mais um degrau da
esteira de confundidores?" Não, e o teste distingue:** a esteira acrescenta **um objeto ou
confundidor novo** a cada ciclo (`R` → `M` → `M2` → …) e nunca tem braço terminal. Este
conserto **não acrescenta objeto, ensemble, invariante nem seed** — fixa o valor de um
parâmetro que o experimento já tem — e tem **braço terminal declarado nos dois lados** (item 4
acima). É o oposto da esteira: é o que a encerra.

---

## As três perguntas do item (8) do esboço

### (i) Trocar o alvo de "`F` fora" para a ordenação `z(R) > z(M) > z(F)` é legítimo, ou é mover o gol depois do chute?

**É mover o gol — mas não pelo motivo que a expressão normalmente carrega, e a distinção
importa para o conserto.**

Trocar de alvo **depois** de um desfecho negativo é legítimo quando três condições valem:
(a) o alvo que falhou é declarado por escrito; (b) o alvo novo é pré-registrado antes de abrir
dado novo; (c) o alvo novo tem um estado do mundo em que falha **por razão ligada ao objeto**.
O esboço cumpre (a) exemplarmente (item 1) e pretende cumprir (b). **Falha em (c), e falha de
um jeito específico:**

- **No alvo `20·`, a ordenação não pode falhar por aritmética.** Ela já está implicada pela
  tabela de proximidade de 1ª ordem da `N-006` §5.2 (D7). Confirmá-la em n = 80/100/120
  confirmaria que `F` continua mais perto do objeto que `M`, e `M` mais perto que `R`, nas
  invariantes que o construtor de cada um foi feito para casar. É `LT-001` no formato
  "predição fora da amostra": o ajuste sai perfeito e não diz nada sobre o objeto.
- **A ordenação *pode* falhar — mas só por artefato de mistura, e a própria `N-006` §10 põe
  essa falha dentro da faixa de alvos que ela já dimensionou.** Aritmética sobre números
  publicados, declarada como tal (extrapolação de **dois pontos** no eixo do alvo, a mesma que
  a §10 fez e declarou *"não é lei, é dimensionamento"* — não a trato como lei):

  | n=60 | `z(M)` 20· | drift de `M` (e.p.) | `z(F)` 20· | `z(F)` 100· | Δ por fator 5 | `z(F)` a 500· | `z(F)` a 2 500· |
  |---:|---:|---:|---:|---:|---:|---:|---:|
  | k=3 | 1,567 | +0,127 | 0,826 | 1,168 | +0,342 | ≈ 1,51 | ≈ **1,85** |
  | k=4 | 1,846 | +0,304 | 0,960 | 1,346 | +0,386 | ≈ 1,73 | ≈ **2,12** |
  | k=5 | 2,162 | +0,470 | 1,115 | 1,550 | +0,435 | ≈ 1,98 | ≈ **2,42** |

  (`z(M)` e `z(F)` a 20·: `N-006` §5.4; `z(F)` a 100· e drifts: §4.2. As duas últimas colunas
  são extrapolação linear no número de fatores de 5, **declarada, não medida**.)

  O `M` em n=60 está numericamente estável (|drift| ≤ 0,470 erro-padrão em 3/3); o `F` não
  está. **Nos três `k`, a inversão `z(F) > z(M)` cai entre `500·` e `2 500·` — exatamente os
  dois alvos que a `N-006` §10 já dimensionou e que o esboço mantém "retirados".**

**Conclusão de (i), em uma frase:** a troca de alvo é ilegítima porque o alvo novo é
**verdadeiro por construção no ponto de operação escolhido e falsificável apenas por um
artefato** — e o ponto de operação é um parâmetro livre que o esboço não pré-registra. O
"12/12 sem uma única inversão" é uma afirmação sobre o alvo `20·`, não sobre os objetos.

### (ii) O drift monotônico do `F` (−2,730 a −1,563 e.p., 4/6 células, `N-006` §4.2) mata a proposta sozinho?

**Não mata a proposta. Mata o pré-registro no alvo `20·` — e é, ele próprio, o conserto.**

Três afirmações separadas, porque elas tipam diferente:

1. **Não mata a leitura binária já publicada.** `N-006` §4.2 item (3): `tcgDentroDaFaixa_k` do
   `F` é `true` nos dois alvos em **6/6** células, e do `R` é `false` nos dois em 6/6. A
   conclusão binária da escada sobrevive a uma cadeia 5× mais longa. Isso é medida e continua
   valendo.
2. **Mata o pré-registro de qualquer quantidade **numérica** no alvo `20·`.** O drift é
   monotônico em `k` nas duas escalas, **negativo em 6/6** (afasta o ensemble do `TCG_n`, que
   está acima dele) e passa de 2 erros-padrão em 4/6. `N-006` §4.2 conclui, com essas palavras:
   *"o valor numérico de `δ_k` não está convergido"*. A tese do esboço é uma **desigualdade
   entre valores numéricos** — logo ela é pré-registrada sobre números não convergidos, com
   variação por fator 5 comparável ao efeito inteiro (item 2 do conserto).
3. **É a única coisa no esboço que aponta para um resultado.** O drift é a razão pela qual a
   queima da `LT-005` é provisória, e o motivo pelo qual a medida do item (2) tem braço
   terminal nos dois lados. **A objeção e o conserto são o mesmo número.**

### (iii) A ausência de garantia de irredutibilidade sob restrição de padrão de linha (`N-006` §7a) mata a proposta sozinha?

**Não. É defeito de ESCOPO, não de validade — e o conserto é de redação, custo zero. Mas mata
a tese como ela está escrita hoje.**

O que a `N-006` §7(a) estabelece: para margens fixas **sem** restrição, Ryser 1957 dá
irredutibilidade; limites de célula **positivos** preservam conectividade (Rapallo–Yoshida);
zeros estruturais são problemáticos salvo estrutura monotônica; e a caracterização geral
estava **em aberto**. A restrição do `F`/`M` é de **padrão de linha**, classe que a §7(a)
registra como **não tratada** na literatura (§17). Portanto `F` e `M` amostram **uma componente
alcançável a partir de `B(n)`**, não o conjunto restrito.

**Por que não mata:** a distribuição estacionária da cadeia sobre a componente alcançável é um
objeto estocástico perfeitamente bem definido. Afirmar *"o `TCG_n` é típico/atípico do que esta
cadeia produz partindo de `B(n)`"* é uma afirmação verificável e pré-registrável. O
deslocamento medido na §4.1 (0,576–0,638 das incidências de `B(n)` mudam) exclui o caso
degenerado da vizinhança pontual — **não é prova de conectividade**, e a `N-006` não a
apresenta como tal.

**Por que mata a tese ATUAL:** a tese do item (1) fala em *"quantidade de estrutura que o
**ensemble restaura**"*. "Restaurar estrutura" é propriedade do **conjunto restrito**, que é
precisamente o que a §7(a) diz não estar estabelecido. O conserto é substituir a linguagem de
restauração pela lista de **invariantes medidas na componente amostrada** (`radicalMaximo`,
`nUniversais`, `densidade`, `cvGraus` — `N-006` §5.2) e trocar "ensemble" por "componente
alcançável a partir de `B(n)`" em todas as ocorrências. **Zero custo, e obrigatório.**

---

## (4) O item (7) declara um teto apoiado em referência nomeada e não lida. Devolve só por isso?

**Sim, devolve só por isso.** E o menor conserto **é** ler o enunciado do teorema **antes** de
escrever a proposta. Não há conserto menor que funcione. Três razões, em ordem de força:

**1. O item (7) faz uma afirmação positiva cujo valor-verdade o próprio autor declarou
desconhecido, no mesmo arquivo.** O item (7) diz: *"o denominador continua sem cobertura
publicada"*. A seção "Recomendação" da `N-007`, dez linhas acima do esboço, diz: *"o achado
não previsto abaixo (arXiv:2508.18731) é um terceiro candidato de literatura para o
denominador, mais recente que os dois, cujo abstract reivindica **exatamente** a conjunção que
os outros dois excluem. **Se ele cobrir, o esboço anexo perde o objeto**"*. Um esboço que
carrega, no mesmo documento, o aviso de que seu teto pode ser zero **é devolvido pelo aviso**.
Isso é o Artigo 5.1 (*todo achado presumido redescoberta até a busca falhar*) e é o item 5 da
lista "O que NÃO fazer" do lab, aplicado ao **teto** em vez de à originalidade: ausência de
cobertura **não constatada** não é cobertura ausente.

**2. Não é ausência desconhecida — é ausência já nomeada duas vezes e adiada.** A `N-006`
§7(c)-2 já chamava a conferência de Isaev–McKay contra a faixa do `TCG_n` de *"a checagem de
teto mais barata e mais perigosa que este lab ainda não fez"*, e a §10 a listou como
*"segunda alavanca, de custo ZERO de computação e provavelmente maior … recomendo que preceda
qualquer nova computação"*. A `N-007` §4 declara, honestamente: *"não busquei sistematicamente
outras extensões posteriores à (1.2)"*. **O esboço promove uma busca declaradamente
inacabada a teto declarado.** É o defeito na sua forma mais barata de evitar: um enunciado de
teorema, zero computação.

**3. O desenho do teto é frágil no ponto exato onde precisaria ser forte — e isso se vê sem
ler o artigo.** Raciocínio sobre o **desenho**, não sobre o conteúdo do artigo (que não li): o
denominador de `δ_k` é `⟨N_k⟩` sobre grafos com a sequência de graus do `TCG_n`, e a rota
padrão de uma contagem para uma probabilidade de subgrafo é o quociente
`P(X ⊆ G) = #{grafos com graus d contendo X} / #{grafos com graus d}` — que é justamente a
forma em que o arXiv:2510.24276 (o artigo que a `N-007` leu) trabalha. Um resultado de
enumeração de **fatores** de um hospedeiro **denso** com *"variation in degrees … very large"*
(abstract citado na `N-007`) está, **pelo formato**, no caminho dessa rota. Não afirmo que
cobre — afirmo que **o mecanismo pelo qual cobriria é visível a partir do abstract que a
própria nota transcreveu**, e é isso que torna o item (7) indefensível como está: ele declara
"sem cobertura publicada" contra um candidato cuja plausibilidade de cobertura o esboço já
tinha em mãos.

**Existe conserto menor — reescrever o item (7) para não depender da ausência de cobertura?
Não, e o motivo está dentro do próprio item (7).** Ele já estabelece que o numerador é fórmula
fechada publicada (Tóth 2002, e **já citada no código do lab**, `codigo/exp03_euler_product_dk.js`
linhas 8 e 11), que a 1ª ordem é Erdős–Kac 1940 e que o método é Ryser 1957. **O resíduo do
denominador é a única coisa que sobra.** Uma reescrita que não dependa da não-cobertura do
denominador não tem no que se apoiar: ou o teto é o denominador, ou o teto é zero. As duas
variantes de reescrita e por que não servem:

- *"não sabemos se está coberto, seguimos assim mesmo"* — converte a proposta em aposta
  explícita de orçamento de confirmação contra um teorema possivelmente já publicado, contra a
  postura padrão do Artigo 5.1. Agravante: o item (4) do esboço contempla pedir o **holdout**,
  o recurso mais escasso do lab;
- *"se estiver coberto, registramos como validação numérica da literatura (Artigo 5.3)"* — é
  honesto e custa zero, mas **relabela o desfecho em vez de justificar o gasto**; um revisor
  formal pergunta por que a checagem de zero computação não foi feita antes, e não há resposta.

**Portanto: ler o abstract e o enunciado do teorema de arXiv:2508.18731 é o menor conserto do
item (7), é de custo zero de computação, e é logicamente anterior a todo o resto do conserto
do item (2)** — porque é o único que pode tornar os outros desnecessários.

---

## Veredito-resumo (uma frase, como pedido)

**Devolveria** — e aprovaria com o conserto mínimo em três partes, nesta ordem: **(a)** ler o
enunciado de arXiv:2508.18731 e registrar cobre/não cobre (custo zero, pode encerrar a linha
sozinho); **(b)** trocar a tese da ordenação `z(R) > z(M) > z(F)` pelo binário
`tcgDentroDaFaixa_k` do `F` no alvo de mistura **convergido**, pré-registrando esse alvo com
critério `|drift| < 1` erro-padrão entre alvos consecutivos, medido em n=60, k ∈ {3,4,5}, a
`500·` e `2 500·`, **nas escalas já contaminadas** (5–10 min pela `N-006` §10, zero faixa
limpa, zero seed novo); **(c)** declarar a classe do Artigo 3 e trocar "ensemble" por
"componente alcançável a partir de `B(n)`" em todas as ocorrências.
