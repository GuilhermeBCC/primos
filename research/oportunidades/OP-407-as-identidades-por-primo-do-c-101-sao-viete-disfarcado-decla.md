---
id: OP-407
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aceita
origem: auditoria da familia espectral por harness externo (descobrir-algo-novo, claim_cspec_familia.py), 2026-08-22
destino: lab
criado_em: 2026-08-25
atualizado_em: 2026-09-01
---

# OP-407 — as identidades por-primo do C-101 sao Viete disfarcado: declaradas exatas, nao podem ser falsas

## Oportunidade

`C-101` declara **exatas** duas identidades por-primo — `f_p + g_p = 1 − 1/p` e
`f_p · g_p = −(p−1)/p²` — e delas deduz traço→0 e energia→`6/π²`.

As duas **não podem ser falsas**. Soma e produto de um par não-ordenado são as
fórmulas de Viète do polinômio `z² − (1−1/p)z − (p−1)/p²`: conferido
simbolicamente em `p` genérico, `(z−f_p)(z−g_p)` é *identicamente* esse
polinômio. O que o claim apresenta como identidade verificada é a **definição**
de `f_p` e `g_p`.

Duas consequências, e a segunda é o defeito de forma que sustenta a primeira:
**o enunciado nunca define `f_p` e `g_p`**, e **`u_p` aparece sem declarar que
depende de `S`**.

## Por que vale

**O conteúdo falsificável existe — está um passo antes, e vale.** Sob a única
leitura em que as duas identidades *e* as duas consequências se sustentam,
`f_p, g_p = 1 − (1−w^±)/p`, com `w^±` as duas raízes da quadrática que o
**`C-100`** declara: `w² + (p−1)w − (p−1) = 0`. Esse elo é verificável e foi
verificado: **8 igualdades exatas por primo, em `Fraction` sobre `Q(√D)`, nos
9592 primos abaixo de 100 000, zero falhas.** Sem float, sem tolerância.

O problema não é o teorema estar errado — é o claim **citar como evidência a
parte que não carrega informação**, e deixar implícita a parte que carrega. Um
leitor que confira as identidades e as veja fechar conclui que verificou algo;
não verificou.

**`u_p` sem `S` é contradição interna.** O `C-101` escreve o produto como
`∏_p (1 − (1−u_p)/p)` com sinal `(−1)^|S|`, e nunca diz que `u_p` é `w_p` fora
de `S` e a **outra raiz** dentro. Lido ao pé da letra, o produto não depende de
`S` nenhum — e aí o sinal `(−1)^|S|`, que varia com `S`, não teria de que
variar. Além disso o sinal é **redundante** sob a leitura correta (`g_p < 0 <
f_p`, o produto já o carrega); tomado como fator, conta duas vezes. Não mordeu
até hoje porque o único uso registrado é `P_{2,3}`, com `|S| = 2` par.

**O que sobrevive limpo, e sobrevive bem:** energia → `6/π²`, exata e robusta —
`f_p² + g_p² = 1 − 1/p²` como identidade de `Fraction`, absolutamente
convergente, e conferida contra a contagem **inteira** de arestas
(`2|E| = Σ_d μ(d)⌊N/d⌋² − 1`): `0,607927104782` medido contra `0,607927101854`
em `N = 10⁶`.

**E a família de autovalores foi reproduzida inteira**, o que nenhum trabalho
anterior no projeto havia feito: os 8 extremos em `N = 10⁶` batem com `λ_S` para
`S = ∅, {2,3}, {2,5}, {2,7}, {3,5}, {2}, {3}, {5}` a **2,29e-7** (tolerância
3e-6 declarada antes), com **janela vazia entre 0,07N e 0,68N** — é isso que faz
`λ₂` ser genuinamente `λ_{{2,3}}`, e não uma coincidência de ordenação.

## Custo estimado

**Zero para estabelecer.** Já medido: a verificação simbólica em `p` genérico é
instantânea, e as 9592×8 igualdades exatas rodam em segundos.

**Baixo para corrigir o enunciado**: declarar `f_p`/`g_p` pela quadrática do
`C-100`, declarar a dependência de `S` em `u_p`, e decidir se o sinal
`(−1)^|S|` fica (redundante) ou sai. É edição de texto.

**Não estimado**: reescrever a evidência do claim. Hoje ela aponta para as
identidades; deveria apontar para o elo com `w_p` e para a energia, que são as
partes com conteúdo.

## Critério de morte

Esta oportunidade morre se qualquer um destes for exibido:

1. **uma definição de `f_p` e `g_p` independente da quadrática do `C-100`**, sob
   a qual as duas identidades sejam afirmações sobre o objeto e não Viète. O
   teste é a verificação simbólica em `p` genérico, custo de segundos;
2. **um documento primário do `C-101` que já declare `f_p`, `g_p` e a
   dependência de `S`** — nesse caso o defeito é da linha do registro, não do
   resultado, e a correção é menor;
3. **evidência de que o sinal `(−1)^|S|` não é redundante** — isto é, uma
   leitura em que `g_p` não seja negativo para algum `p`. Medido: `g_p < 0 <
   f_p` para todos os 9592 primos testados.

## Busca de duplicata

Buscado em `research/oportunidades/`: `C-101` → **2**, `C-100` → 2, `C-105` → 1,
`Viete|Viète` → **0**, `identidade.*exata` → 3.

As que citam os claims **não cobrem isto**: a `OP-012` os lista entre sete
claims de `F-08` sem documento de espinha; a `OP-359` é sobre o **valor** da
constante do `C-072`.

**E esta OP corrige uma linha da `OP-359`.** Lá está escrito que `C-100`/`C-101`
*"não dependem disto"* — verdade quanto ao valor do `C-072`, mas incompleto: o
`C-100` tem defeito próprio (ver abaixo) e o `C-101` tem o defeito de forma que
esta OP descreve. A frase foi escrita antes desta auditoria existir.

**Não foi buscado em `legacy/`.**

## Achado de OUTRO tipo, deliberadamente fora desta OP

A mesma auditoria encontrou que **`C-100` e `C-105` são mutuamente
inconsistentes**, e isso **não é `registro`** — é `defeito`, classe
`divergencia-nao-comparada`: duas representações do mesmo fato que nada
comparava até o primeiro exercício real.

Medido: com o `C_spec` correto, `C_spec − P_{2,3} = 0,609023347739`, que
arredonda para os `0,60902335` que o `C-105` publica. Com o `0,67846226` que o
`C-100` publica, daria `0,609023355304 → 0,60902336`. **O `C-105` usou o valor
certo; o `C-100` publicou arredondamento errado** — o exato é `0,678462252435`,
que arredonda para `0,67846225`.

Fica registrado aqui para não se perder, e **pede OP própria**: misturar tipo
numa fila é o que o protocolo §2 diz que gasta o decisor no tipo errado.

## Limitações declaradas

**O que NÃO foi conferido:**

1. **Se as três linhas transcritas são fiéis à fonte primária.** O isolamento
   foi absoluto — nada sob `projects/javascript/primos/` foi aberto pelo agente
   que mediu. Se as linhas do registro parafraseiam o documento original, todo
   veredito acima é provisório. É exatamente a falha que custou uma rodada
   inteira ao `C-093`;
2. **Que `λ_S/N → P_S` seja teorema.** O lema de convergência em métrica de
   corte para *esta* sequência aritmética e *este* núcleo não tem citação — é o
   único átomo `conjectural:` do experimento. Tudo que é espectral aqui é
   **medido**, não provado;
3. **A "conjectura de tamanho finito"** que o `C-105` diz resolver: ela não
   aparece no material disponível, então não se pode dizer se `0,60902335` a
   resolve;
4. **De onde veio o `0,60902864`** que o `C-105` registra como valor anterior
   corrigido. `"P_{2,3} truncado"` não reproduz: implicaria
   `P_{2,3} = 0,06943362` contra o verdadeiro `0,06943890`, erro de 5,3e-6;
5. **Que `S` percorra só conjuntos finitos de primos** — inferido de `P_{2,3}` e
   da regra de sinal, e o espectro medido concorda, mas o claim nunca diz;
6. **Que os `λ_S` esgotem o espectro `Θ(N)`.** A contabilidade de energia e a
   janela vazia sustentam; não houve espectro completo em `N` grande;
7. **As citações em texto integral** — usadas por enunciado.

## Correção de 2026-08-22 — a fonte primária foi conferida

A limitação nº 1 desta OP dizia que a fidelidade das três linhas à fonte
primária não havia sido conferida. **Foi conferida agora**, contra
`P-005_estruturacao_espectral_coprimalidade/R3_ESTRUTURACAO_ESPECTRAL.md`.
Dois dos três achados mudam de dono, e um terceiro fica mais forte.

**A fonte É melhor que a linha do registro. Dois achados são de compressão com
perda, não de conteúdo:**

1. **O `S` não está faltando na fonte.** A linha 43 do `R3` declara literalmente:
   *"onde `u_p = w_p'` se `p ∈ S`, e `u_p = w_p` se `p ∉ S`"*, e a linha 37 define
   `w_p'` como a raiz negativa. A linha 46 **deriva** o sinal `(−1)^|S|` de
   `sgn(1 − (1−u_p)/p)`, observando que a raiz positiva dá fator `> 0` e a
   negativa `< 0` — exatamente a redundância apontada, e a fonte a trata como
   consequência, não como fator extra. **O defeito é da linha do registro**, que
   escreve `u_p` sem a dependência de `S` e enuncia o sinal como se fosse
   independente.

2. **As identidades, na fonte, são passos e não fatos verificados.** O `R3` usa
   `Σ_S λ_S/N → ∏_p[(1−(1−w_p)/p) + (1−(1−w_p')/p)] = ∏(1−1/p) = 0` para o traço,
   e a **soma dos quadrados** `∏_p[f² + g²] = ∏(1−1/p²) = 6/π²` para a energia.
   Foi a linha do registro que comprimiu "soma e soma-de-quadrados" em "soma e
   produto" e as chamou de *"identidades por-primo (exatas)"*. A observação de
   que soma e produto de um par não-ordenado são Viète continua verdadeira e
   continua valendo como crítica **à linha**, não ao trabalho.

**O terceiro achado fica de pé e ganha causa.** `C-100` e `C-105` são mutuamente
inconsistentes, e agora se sabe por quê: truncar o produto de `C_spec` em `10⁷`
sem correção de cauda dá `0,6784622564`, **exatamente o valor que a `P-005`
imprime** — o verdadeiro é `0,6784622524346557`, estável sob cauda em série em
`X = 10⁵, 10⁶, 10⁷`. A linha `C-100` arredondou fielmente um número truncado.

**E a ironia que decide a prioridade:** a linha `C-105` do registro diz
*"Correção P-005: o valor era 0,60902864 (`P_{2,3}` **truncado**) → recomputado em
alta precisão"*. **O projeto encontrou este exato bug e o corrigiu apenas na
quantidade derivada.** Nunca voltou à base. É por isso que os dois claims
divergem hoje: um foi recomputado, o outro não.

**Nota de método, registrada porque custou caro.** O coordenador que escreveu a
versão original desta OP também truncou em `10⁷` e reproduziu o bug da `P-005`
sem perceber, e chegou a publicar que "conferiu" o valor. Bateu oito dígitos e
seguiu. A conferência que vale foi a que somou a cauda em série e mostrou o valor
estável sob três cortes.

## Decisão

**aceita, bloqueada.** Achado bom e já refinado pela própria auditoria (a correção de
2026-08-22 já apurou que o defeito é da **linha do registro**, não do trabalho em si — `R3`
declara `S` e deriva o sinal corretamente). Conferido em 2026-09-01: a linha viva de `C-101`
(`✅`, "Identidades por-primo... (exatas)") está em `fontes-legadas/brain/REGISTRY.md` linha
212, junto com `C-100` (linha 211) e `C-105` (linha 213). Mesmo bloqueio de `OP-359`, e por dois
motivos independentes:

1. `fontes-legadas/` é escrita exclusiva do dono (`PAPEIS.md` §7);
2. reescrever o enunciado de um claim `✅ confirmado` no `REGISTRY` é correção direta de claim
   `C-NNN`, sob a barra de `AGENTS.md` §2.5 — fora do que um executor decide sozinho nesta
   rodada.

Nada foi alterado em `C-100`, `C-101` ou `C-105`. O achado "de outro tipo" que esta OP já
isolou (`C-100`/`C-105` mutuamente inconsistentes por truncamento em `10⁷`) pede OP própria,
como o próprio texto já registra — não a criei aqui (fora do escopo desta rodada: não crio
tarefas/oportunidades novas).
