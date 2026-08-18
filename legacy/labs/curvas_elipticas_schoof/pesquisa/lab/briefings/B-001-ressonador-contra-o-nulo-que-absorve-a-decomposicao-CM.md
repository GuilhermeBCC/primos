# B-001. A Lei do Ressonador contra um nulo que ja absorve a decomposicao CM

Emitido em: 2026-08-01
Executor: Sonnet
Entregavel: nota `N-001` em `pesquisa/lab/notas/`
Origem: 1o ciclo do diretor apos a inscricao do lab (30/jul). Substitui o
"Primeiro passo sugerido" do `estado.md` — ver Portao do brain, item (d).

## Portao do brain — o que o diretor consultou (obrigatorio, `AGENTS.md` §1)

Consultados os tres arquivos, buscando pelos termos tecnicos exatos (`LT-008`):
`Hecke`, `ressonador`, `resonan`, `L(E`, `L(psi`, `CM`, `LMFDB`, `Schoof`, `eliptic`.

(a) **`.research/STATE.md`** (datado de 17/mai) — `F-02 CURVAS_ELIPTICAS_CM ✅ MADURA`.
O item 1 dos "Proximos 3 Passos" ainda diz *"M₂ EC: detrend logaritmico + escala 10¹⁰ →
θ → 0.5"*, **superado** por `R-09`/`R-10`/`C-108`. O `STATE.md` esta desatualizado neste
ponto e **nao e autoridade** para este ciclo.

(b) **`.research/RETRACTIONS.md`** (13 retratacoes) — duas tocam este lab: **`R-09`**
("Σa_p/√p e a soma correta para M₂ EC") e **`R-10`** ("θ_S1=0.363 confirma GRH"), ambas de
17/mai. **Nenhuma** retratacao toca a Lei do Ressonador, a densidade de `q | N_p`, nem a
decomposicao de Hecke. **Este briefing nao se apoia em nada retratado.**

(c) **`REGISTRY.md`** — achados, com IDs:

| ID | o que e | relacao com este briefing |
|---|---|---|
| `C-010` ✅ 14/mai | Lei do Ressonador: `(−D/q)=+1` ⟹ excesso 1.80 | **e o objeto** — mas ver a ressalva abaixo |
| `C-106` ✅ 16/jul | assinatura Hecke/Eisenstein de `y²=x³+7` (d=−3): `p≡2 mod 3` ⟹ `a_p=0`; `p≡1 mod 3` ⟹ `4p−a_p²=3b²`. Verificado `p≤3000`, 221/221 inertes, 206/206 split. **Declarado teorema classico** (Deuring; Ireland–Rosen cap. 18) — a reivindicacao e so a verificacao computacional | **e o nulo** do item 3 |
| `C-108` ✅ 20/jul | muro `R-09` (obstrucao, resultado negativo) | ⛔ delimita o que **nao** se toca |
| `C-012`, `C-013` | **RETRATADOS** (`R-09`, `R-10`) | ⛔ nao reutilizar |
| `C-014`, `C-017`, `C-019`, `C-062` | Schoof puro, 33 zeros vs LMFDB, Schoof 256-bit, SEA CM-Elkies | **ferramentas**, nao objeto |

> **Ressalva que governa o briefing inteiro, e o executor tem de repeti-la na nota.**
> `C-010` e claim **CONFIRMADO** e o `AGENTS.md` §1 proibe re-pesquisa-lo. Este briefing
> **nao mede se o excesso existe** — ele existe, esta medido, e nada aqui o contesta. Ele
> mede a **atribuicao**: o excesso e consequencia da lei de decomposicao CM que `C-106` ja
> verifica, ou sobra alguma coisa depois dela? E um teste de `LT-015` (a variavel nomeada
> como mecanismo ordena o efeito?), nao de existencia. **Nenhum desfecho deste briefing
> promove, rebaixa ou re-rotula `C-010`** — qualquer sugestao nesse sentido e escalada ao
> dono (Artigo 7.2 e 7.6) e **nao** ato do executor nem do diretor.

(d) **Divergencia `ROADMAP` × `REGISTRY`, resolvida pela leitura conservadora.** O
`ROADMAP.md` §1 lista `OP-029` — *"Fatoracao de Hecke `L(E,s)=L(ψ,s)` para curvas CM…
Se coincidem, a Lei do Ressonador (`C-010`) vira corolario de Hecke"* — como **pendente**
(26/jul). O `REGISTRY.md`, na linha "Proximos passos" de `F-02`, ja marca
`~~Hecke L-factorization~~ ✅ avancado (C-106 verificou Hecke/Eisenstein p/ secp256k1)`.
**Conclusao conservadora: a clausula 1 de `OP-029` esta entregue por `C-106` para
secp256k1 e este briefing NAO a repete.** O que continua vivo e a **clausula 2** — a
atribuicao —, e e exatamente o objeto daqui. O `estado.md` deste lab apontava `OP-029`
inteira como primeiro passo; essa parte esta superada e foi corrigida no mesmo ciclo.

## Pergunta aberta

O excesso de `q | N_p` para `q` split no corpo CM sobrevive a um nulo que **ja absorve
toda a lei de decomposicao CM**, ou ele e devolvido por esse nulo — isto e, e corolario
de Chebotarev sobre a representacao de Galois CM, sem conteudo aritmetico adicional?

## Itens, na ordem (do barato para o caro)

### Item 1 — o que a manchete de `C-010` realmente afirma (`LT-014`, custo zero, so leitura)

Ler `codigo/conjectura_ressonador.js` e `codigo/deep_resonance.js` **sem executa-los** e
escrever, com rastreabilidade §43, a **quantidade exata** por tras de cada numero citado:

- `conjectura_ressonador.js` emite `excesso` = `(100·dd.div/dd.total)/(100/q)` (densidade
  observada de `q | N_p` sobre `1/q`), agrega em `avgSplit` / `avgInert`, e a manchete e
  `ratio = avgSplit/avgInert`; grava `conjectura_ressonador.csv` com colunas
  `disc,q,legendre,excesso,previsao,observado,match`. Faixa embutida no fonte:
  `LIMIT = 2000n`, `qPrimos = [5..47]`, 8 discriminantes, `calcularNp` por forca bruta O(p);
- `deep_resonance.js` emite `ratio = actual/expected` por `q` na vizinhanca de `10^10`.

**Responder explicitamente:** (i) o "excesso 1.80" de `C-010` e `ratio` ou `avgSplit`?
(ii) os "664K primos, 0 falhas" vem do mesmo script e da mesma faixa que o 1.80, ou de
artefatos diferentes? Se a fonte de qualquer um dos dois numeros nao for localizavel no
repositorio, **marcar aquele numero como NAO-VERIFICADO** (§43) e seguir — nao e falha da
tarefa, e o resultado do item.

### Item 2 — o valor PREDITO, com zero parametro ajustado (`LT-007`)

Derivar do enunciado da teoria CM (imagem de Galois em `E[q]` contida no normalizador de
um subgrupo de Cartan; **split** quando `(D/q)=+1`, **nao-split** quando `−1`) a densidade
**prevista** de primos `p` com `q | N_p`, em cada um dos dois casos, como funcao de `q`.
**Zero parametros ajustados** — se a derivacao exigir ajustar qualquer constante, escreva
isso e pare o item.

Fonte primaria obrigatoria (Artigo 5, e `LT-008` cobra o REGISTRY interno tambem): ao menos
uma entre Deuring (1941), **Lang–Trotter**, *Frobenius distributions in GL₂-extensions*,
LNM 504 (1976), e Serre, *Proprietes galoisiennes…*, Invent. Math. 15 (1972). **Resumo de
motor de busca nao vale.** Se so conseguir a ficha bibliografica sem o texto, escreva
**"ficha conferida, nao lido"** — e o padrao honesto que os outros labs usam.

### Item 3 — o nulo, e ele e o centro do briefing (`LT-002`)

Construir o nulo que **absorve tudo que a teoria CM ja explica** e randomiza **so** o que
esta em disputa:

- **preserva** (por construcao, nao por ajuste): a classe de `p` no corpo CM
  (inerte/split); `a_p = 0` em todo `p` inerte; e, em todo `p` split, o vinculo de norma
  `4p = a_p² + |D|·b²` — isto e, a solucao e obtida de Cornacchia, nao sorteada livre;
- **randomiza**: **qual** solucao admissivel e **qual sinal** sao tomados — ou seja, a
  escolha aritmetica do `π` primario e do caractere sextico `χ₆` que `C-106` fixa.

Recomputar `excesso`, `avgSplit`, `avgInert` e `ratio` **sobre o nulo**, com **>= 20 seeds**
(§28), reportando `⟨ratio_null⟩ ± σ` com **min e max**.

> **Isencao ja delimitada — nao re-argumentar.** Razao de contagens contra ensemble nulo
> **nao e medicao de dependencia**: `constituicao.md` Artigo 3.5 (delimitado em 30/jul)
> exclui esse caso do §27. Os tres controles (shuffle, jitter, binning) **nao se aplicam**
> aqui. O controle e o proprio nulo, mais o §28 e a calibracao do zero do item 4.

> **Risco declarado (`LT-002`, "se o nulo absorver demais"):** se voce fizer o nulo gerar
> `a_p` pela regra exata de `C-106`, ele reproduz o objeto real e `ratio_null = ratio_real`
> por construcao — teste vazio. A randomizacao da escolha de `π`/`χ₆` e **exatamente** o
> que impede isso. Se, ao implementar, a escolha se revelar unica (nao havendo o que
> randomizar), **escreva isso e pare o item** — seria a resposta, nao uma falha.

### Item 4 — calibracao do zero (`LT-012`, adendo de 29/jul; custo desprezivel)

Por **uma realizacao do nulo no lugar do objeto real**, contra um nulo fresco de **seeds
disjuntos** (obrigatorio — seeds compartilhados tornam o teste tautologico), e conferir se
`ratio` devolve o valor neutro `1`. Reportar o desvio em erros-padrao da media. Se o zero
estiver deslocado, **todo o item 3 se le contra um zero errado** e a nota tem de dizer isso.

### Item 5 — celula de controle CONSTRUIDA: a curva sem CM (`LT-013`, `LT-015`)

Rodar o mesmo pipeline em >= 1 curva **generica (sem CM)** — use `y² = x³ + 3x + 5`, que o
lab ja usou em `codigo/deep_generic.js`, para nao inventar objeto novo. Nela nao existe
corpo CM, logo `(D/q)` nao e definido pela curva.

**Predicao pre-registrada:** nenhuma separacao split/inerte; `ratio ≈ 1` dentro da
flutuacao amostral. **Se a generica TAMBEM separar**, `excesso` esta medindo outra coisa
que nao a estrutura CM (classe de erro `LT-003`, defeito de referencia), e os itens 3 e 6
mudam de leitura inteiramente.

### Item 6 — a variavel nomeada ORDENA o efeito? (`LT-015`)

`C-010` nomeia `(D/q)` como mecanismo, e ele tem **dois** valores. Dois extremos nao elegem
mecanismo. Entregar **uma tabela**, com >= 3 valores de `q` por classe:

`q` · `(D/q)` · `excesso_real` · `excesso_predito` (item 2) · `⟨excesso_null⟩ ± σ` (item 3)

e responder: `excesso_real` acompanha a dependencia em `q` que o item 2 preve, ou so o
**sinal** de `(D/q)` separa? A segunda resposta e um resultado, nao uma falha.

## Bifurcacoes pre-decididas — e o criterio de morte

- **(A)** `ratio_real` **dentro** de `⟨ratio_null⟩ ± 2σ` **e** `excesso_real` compativel com
  o predito de zero parametros do item 2, em >= 2 discriminantes ⟹ **a Lei do Ressonador e
  corolario da lei de decomposicao CM**. Recomendacao: `descartar` como linha de descoberta;
  registrar como **validacao numerica da literatura** (Artigo 5.3). Isto **fecha a clausula
  2 de `OP-029`** e **nao** contesta `C-010`.
- **(B)** `ratio_real` **fora** da faixa do nulo em >= 2 discriminantes independentes ⟹ ha
  residuo alem da decomposicao. Recomendacao: `explorar mais`, **nomeando** qual `q` e qual
  `D` carregam o residuo. Unico desfecho com teto de descoberta — e ainda assim exigiria
  confirmacao em faixa limpa.
- **(C)** o item 5 falha (a generica tambem separa) **ou** o item 4 mostra o zero deslocado
  ⟹ **nada dos itens 3 e 6 se le**. Recomendacao: `explorar mais`, com o defeito nomeado.

## Faixas de dados autorizadas (tudo que for tocado fica CONTAMINADO)

- `p <= 10^6`; `q ∈ {5,7,11,13,17,19,23,29,31,37,41,43,47}`;
  `D ∈ {−3,−4,−7,−8,−11,−19,−43}` (os ja presentes em `conjectura_ressonador.js`).
- ⛔ **`p >= 10^8` e PROIBIDO** — reservado como a unica faixa limpa do lab para confirmacao
  futura. **Nao ler `codigo/ap_D7_10M.csv`.**
- ⛔ **NAO reabrir M₂ EC**, em nenhuma forma: nenhuma soma `Σ a_p/√p`, nenhum expoente `θ`,
  nenhum detrending, nenhum artefato `m2_*`. `R-09`, `R-10` e `C-108` sao definitivos e a
  restricao esta em `LABS-INSCRITOS.md`. Briefing que toque nisso morre antes de nascer.
- Para `a_p`: Cornacchia ou o motor Schoof do lab. **Nao** reusar pipeline de M₂.

## Orcamento da exploracao

- teto de parede: **60 min**; ordem de execucao **do barato para o caro**;
- **checkpoint obrigatorio por escala** (`LT-009`): gravar JSON em `pesquisa/lab/scratch/`
  ao terminar cada `(D, q, escala)`, **antes** de comecar o proximo. Imprimir a estimativa
  de custo antes de cada escala e **pular** a que estourar o teto, registrando o motivo.
  `calcularNp` do fonte original e O(p) por primo — nao serve para as escalas maiores;
- scripts descartaveis **somente** em `pesquisa/lab/scratch/`. ⛔ nao editar nada em
  `codigo/` (copie para o scratch); ⛔ nada em `brain/`; ⛔ nao alterar `hipoteses.md`,
  `avancos.md`, `diario.md`, `LOG_PESQUISA.md`, `REGISTRY.md`, `ROADMAP.md` nem o preprint;
- ⛔ **nao escrever bloco de criterios** (Artigo 1.1 — quem propoe nao calibra).

## Teto de recompensa, declarado ANTES de gastar (Artigo 5.3)

O desfecho **(A) e o mais provavel** e vale como **fechamento**, nunca como descoberta: a
dependencia da densidade de `q | #E(F_p)` no comportamento de `q` no corpo CM e teoria
classica (Deuring; Lang–Trotter). Se (A) sair, o resultado do lab e ter **fechado** a
clausula 2 de `OP-029` e tipado corretamente um claim que hoje o projeto carrega sem nulo
nenhum. Apenas o desfecho **(B)** tem teto de descoberta.

## Formato da nota esperada

`pesquisa/lab/notas/N-001-*.md`, pelo `TEMPLATE-nota.md`: observacoes numericas concretas,
o que parece estrutura vs ruido, **faixas tocadas declaradas**, a tabela do item 6, e
**uma** recomendacao (`descartar` / `explorar mais` / `propor`) amarrada a bifurcacao
(A)/(B)/(C) que de fato ocorreu. Repetir na nota a ressalva sobre `C-010` (secao (c) acima).

## Achado nao previsto (secao obrigatoria — a nota TEM de responde-la)

As bifurcacoes acima sao pre-decididas de proposito e continuam valendo. Esta secao existe
porque a imaginacao do diretor limita o que pode ser reconhecido no ciclo seguinte, e **o
desfecho que ninguem listou nao tem casa**. Descoberta costuma chegar assim.

Executor: se medir algo que nao cabe em nenhuma bifurcacao, escreva aqui — numero, onde
aparece, e nada mais. **Nao interprete, nao promova, nao mude o curso do ciclo.** Se nao
houver, escreva "nenhum".
