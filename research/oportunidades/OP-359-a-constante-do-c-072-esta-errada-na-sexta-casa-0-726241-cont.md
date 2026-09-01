---
id: OP-359
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aceita
origem: replicacao cega por harness externo (descobrir-algo-novo, claim_cspec_gauss.py e claim_cspec_dedekind.py), 2026-08-21
destino: lab
criado_em: 2026-08-24
atualizado_em: 2026-09-01
---

# OP-359 — a constante do C-072 esta errada na sexta casa: 0,726241 contra 0,7262344 do proprio produto que ele enuncia

## Oportunidade

`C-072` está no `REGISTRY` como **✅ confirmado** afirmando
`C_spec^{Z[i]} ≈ 0,726241`. O valor correto **do produto que o próprio claim
enuncia** — `∏_π (1 − (1−w_{N(π)})/N(π))` com `w_N` raiz positiva de
`w² + (N−1)w − (N−1) = 0` — é **0,7262344107**. Diferença **6,6e-6**.

Não é divergência de convenção nem de truncamento: é a mesma fórmula, avaliada
errado. O claim deve ser **retratado ou corrigido**, não mantido como está.

## Por que vale

**A medição concorda com o valor certo, não com o publicado.** Uma escada até
`M = 4·10⁶` dá `0,7262356 ± 2,6e-6` (erro-padrão da média, 9 pontos): fica a
**0,47 σ** do correto e a **2,1 σ** do arquivado.

**E o empírico arquivado errou junto.** A `P-006` registra `0,725927` em
`M = 2000`, que está **3,1e-4** abaixo do valor verdadeiro, e chama a
concordância de *"validação numérica irrefutável"*. Ela é irrefutável porque foi
comparada contra a constante errada — **o erro batia com o erro**. Esse é o
mecanismo pelo qual um claim passa a red team e entra no registro confirmado.

**Três fórmulas diferentes vivem na mesma proposta.** O resumo escreve
`∏(1 − (1−w_N)/N)`; a prova, no mesmo parágrafo do Passo 3, escreve
`∏(1 − (1−v²)/N)` e logo depois `∏(1 − (1−v)²/N²)`, esta última justificada só
por *"a dedução exata por Perron-Frobenius fornece o fator quadrático de
escape"*, sem um passo intermediário. E a prova define `v(π) = 1 − h(N(π))` sem
nunca determinar `h` — **a forma dela é incomputável como escrita**. Só a do
resumo, com a quadrática, produz número.

**Os números do erro divergem em três lugares:** `PROPOSTA.md` diz `< 0,0004`,
`PROPOSTA_PROVA.md` diz `< 0,000314`, e a linha do `REGISTRY` diz `< 0,002`.

**O enunciado diz "laplaciano" e não pode ser.** Medido em `N = 10⁵`: laplaciano
combinatório `(D−A)` dá `1,0000000000`; adjacência normalizada dá
`0,9999999999`; laplaciano normalizado dá `1,5000037`. Só a **adjacência crua**
dá `0,678463`. O operador citado no enunciado não é o operador que produz o
número.

**A conflação da classe `R-13` está na prova.** Ela usa `λ₁/|S_M|` e a média de
`v(α)²` como se fossem a mesma quantidade, no mesmo parágrafo. Sob normalização
ℓ² a segunda é **identicamente `1/|S_M|`** e tende a zero (identidade conferida
a 1e-15). São objetos diferentes e só o primeiro dá o valor de controle.

**O que sobrevive, e sobrevive limpo:** a energia generaliza.
`1/ζ_K(2) = 6/(π²·G)` com `G` de Catalan `= 0,6637008046`; medido `0,6636982646`.

## Custo estimado

**Zero para estabelecer o fato.** Já está medido, por duas implementações
independentes que não se viram (o subagente cego e o coordenador), com produto
de Euler estável a 22 dígitos sob `NMAX = 10⁵`, `10⁶` e `10⁷`.

**Baixo para a correção**: trocar a constante na linha do `REGISTRY` e decidir
entre retratar ou corrigir. É edição de documento, sem computação.

**Não estimado**: reavaliar os claims vizinhos que citam a mesma proposta.
`C-100`/`C-101` (o caso `Z`) **não** dependem disto — o controle `Z` reproduziu
`0,6784622524` e a energia `6/π²` bate; mas ninguém conferiu se outros claims
herdaram a constante errada.

## Critério de morte

Esta oportunidade morre se qualquer um destes for exibido:

1. **uma convenção declarada em que `∏_π (1 − (1−w_{N(π)})/N(π))` valha
   `0,726241`.** Foi medida a alternativa óbvia — contar um só conjugado por
   `p ≡ 1 mod 4` — e ela dá `0,7620086`, a 3600× a tolerância declarada. Se
   existir outra, o claim está certo e esta OP se descarta sozinha;
2. **um erro no cálculo independente.** O teste é barato: avaliar o produto com
   `mpmath` a 30 dígitos, primos até `10⁷`, ramificado `1+i` de norma 2, ambos
   os conjugados de norma `p` para `p ≡ 1 mod 4`, inerte de norma `p²` para
   `p ≡ 3 mod 4`;
3. **evidência de que `C-072` nunca afirmou esse produto**, e que `0,726241` vem
   de outra quantidade — nesse caso o defeito é de enunciado, não de valor, e a
   OP muda de forma em vez de morrer.

## Busca de duplicata

Buscado em `research/oportunidades/`: `C-072` → **2** arquivos, `0.726241` → 0,
`espectral.*Gauss` → 0, `cspec` → 0, `Z[i]` → 0.

As duas que citam `C-072` **não cobrem isto**: a `OP-012` o lista entre dez
claims de `F-08` sem documento de espinha, e a `OP-071` o menciona ao tratar de
carimbo de data em `preparar-linhagem.js`. Nenhuma fala do valor.

Não foi buscado em `legacy/`, que é o projeto aposentado — mas foi **lido**: a
`P-006` e o `PROPOSTA_PROVA.md` são a fonte deste achado.

## Limitações declaradas

**Quem leu o quê, e por que isso importa.** O experimento foi montado como
**replicação cega**: o coordenador leu a `P-006` e reteve os números; o
subagente que mediu ficou proibido de abrir qualquer caminho sob
`projects/javascript/primos/` e nunca viu `0,726241`. Recebeu apenas a pergunta
e o valor de controle do caso `Z`, para validar o próprio código. O acordo entre
a medição cega e o valor correto **não pode** ser efeito de contaminação.

**O que NÃO foi conferido:**

1. **A fonte primária do enunciado.** A pergunta veio do `lab.md` do `research/`,
   não do texto original do claim. Se o `lab.md` parafraseia, o veredito sobre o
   enunciado é provisório — o valor numérico não;
2. **As citações do corpus declarado** (Neukirch, Hardy–Wright, Lovász) foram
   lidas por título e resumo, nunca em texto integral;
3. **Se "laplaciano" está no enunciado original** ou entrou na migração. Se
   estiver no original, a discrepância de operador é da fonte;
4. **O 8º dígito do controle `Z`.** O valor exato é `0,678462252…`, que arredonda
   para `0,67846225`; a fonte registra `0,67846226`;
5. **Os claims vizinhos.** Ninguém verificou se outros herdaram a constante.

**Achado colateral, de uma segunda rodada em `Z[√−5]` (número de classe 2):** o
que separa a constante **não é** o número de classe. Trocar o conjunto de
vértices entre elementos e ideais move `~1e-5`, dentro da barra de erro; trocar
a **convenção de coprimalidade** move `0,2279`, com separação provada exata. A
escolha que decide o número não aparece no enunciado — o que sugere que o
adjetivo "Dedekind" não é o eixo da afirmação.

## Correção de 2026-08-22 — a fonte primária foi conferida

A limitação nº 1 desta OP dizia que a fidelidade das linhas do registro à fonte
primária não havia sido conferida. **Foi conferida agora**, contra
`P-005_estruturacao_espectral_coprimalidade/R3_ESTRUTURACAO_ESPECTRAL.md`. O
achado central desta OP **permanece**; a atribuição muda, e um número meu cai.

**O que permanece.** `C-072` publica `0,726241`; o valor correto do produto que
ele enuncia é `0,7262344107`, com erro de 6,6e-6. Duas implementações
independentes, por rotas distintas (soma direta da cauda; `L` de Dirichlet mod 4
com inversão de Möbius), concordam nos 22 dígitos. A medição empírica concorda
com o valor correto e não com o publicado.

**O que muda: um "conferido por mim" desta OP era falso.** O texto original dizia
que o coordenador havia confirmado o valor em código independente. Ele truncou o
produto em `10⁷` sem correção de cauda e obteve `0,7262344149` — que difere do
correto no **nono** dígito. Os oito primeiros batiam, e foi isso que ele leu.
**Não houve terceira confirmação independente**; houve correspondência de
prefixo. As duas confirmações que valem são as dos dois agentes isolados.

Isso não move o veredito — 6,6e-6 é três ordens de grandeza acima da
discrepância de 4e-9 entre as implementações —, mas o registro de quem conferiu
o quê fica corrigido.

**E a mesma armadilha explica o `C-100`, o que é achado novo.** Truncar o produto
em `10⁷` sem cauda dá `0,6784622564` — que é **exatamente** o valor que a `P-005`
imprime. O valor verdadeiro, com cauda em série e estável em `X = 10⁵, 10⁶, 10⁷`,
é `0,6784622524346557`. Ou seja: **a linha `C-100` do registro é fiel à fonte; o
erro está na fonte, e é truncamento de produto.**

Ver `OP-407` para o desdobramento, incluindo o fato de que a própria `P-005`
identificou este bug — mas só na quantidade derivada.

## Decisão

**aceita, bloqueada.** Achado bom e conferido em 2026-09-01: a linha viva de `C-072`
(`✅ Claims confirmados`, valor `0.726241`, erro declarado `<0.002`) está em
`fontes-legadas/brain/REGISTRY.md` linhas 69 e 204. Dois bloqueios reais, cada um suficiente
sozinho:

1. `fontes-legadas/` é escrita exclusiva do dono (`PAPEIS.md` §7) — não é arquivo que este
   executor pode tocar.
2. A própria oportunidade pede "retratado ou corrigido" — é retratação/correção direta de
   claim `C-NNN`, decisão de mérito científico sob a barra de `AGENTS.md` §2.5 (artefato +
   parecer de mérito do `revisor-critico` distinto do executor + conformidade do
   `revisor-integrador`), fora do que um executor decide sozinho numa faxina de defeitos.

Não recusada: a matemática já está feita (duas implementações independentes cegas convergem em
`0,7262344107`, a `0,47σ` do medido contra `2,1σ` do publicado) e o conserto — trocar o número
na linha do `REGISTRY` e decidir retratar vs. corrigir — é baixo custo assim que alguém com
autorização (o dono, ou o fluxo `revisor-critico`/`revisor-integrador` sobre `C-072`) executar.
