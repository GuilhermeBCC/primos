---
id: ENT-T-011
tipo_documento: avaliacao.parecer
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa: T-011
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# T-011 — a barreira espectral é resultado próprio, e o enunciado é maior que a prova

## Passo 1: corolário ou resultado próprio?

**Resultado próprio.** Fonte:
`obsidian/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md`.

- **§6, Teorema 2 (Equivalência com A²)**, linhas 183-195. Prova por verificação algébrica
  direta das quatro componentes do descritor, mais verificação computacional em C₅, K₁,₄, K₅
  e P₅;
- **§8, Teorema 4 (Limite Fundamental)**, linhas 363-369. Prova em dois movimentos: (i) se
  `spec(A_G) = spec(A_H)` então `spec(p(A_G)) = spec(p(A_H))` para todo polinômio `p`;
  (ii) **para SRGs com os mesmos parâmetros**, a álgebra gerada por `A` fecha em dimensão 3
  (`span{I, A, J−I−A}`), logo `(A^k)[u][v]` depende apenas de `c = A[u][v]` e dos parâmetros.

O movimento (ii) é um fato estrutural sobre SRGs que **não vem** de §6. A barreira depende
da equivalência, mas não se deduz dela: precisa de ingrediente próprio. **Logo, dividir.**

## Achado que o passo 1 não pedia: a prova é mais estreita que o enunciado

O enunciado de §8 diz *"Grafos cospectrais não podem ser distinguidos por nenhum nível k"* —
cospectrais **em geral**.

O movimento (i) entrega igualdade de **espectro** de `p(A)`, e igualdade de espectro **não é**
igualdade entrada a entrada; o multiconjunto de descritores 𝒫_k depende de `(A^k)[u][v]`, não
do espectro. Quem entrega a igualdade dos descritores é o movimento (ii) — **e ele só vale
para SRGs com os mesmos parâmetros.**

**O enunciado afirma para cospectrais; a prova estabelece para SRGs cospectrais com
parâmetros iguais.** A verificação oferecida (Shrikhande vs L(K₄), k=1..8) é um par, e ambos
são SRG(16,6,2,2) — dentro da hipótese estreita.

Isto não derruba a barreira: derruba o alcance declarado dela.

## Proposta de divisão

| | `C-097` (mantém ID) | claim novo |
|---|---|---|
| enunciado | 𝒫_k ≡ f(A, A²,…, A^k) | grafos **fortemente regulares cospectrais com os mesmos parâmetros** não são distinguidos por nenhum 𝒫_k |
| tipo | `equivalencia` | `no_go` |
| `estado_prova` | `completa` (§6) | `completa` no escopo SRG |
| rigor sugerido | R4 no escopo n ≤ 8 | **R2** |
| relação | — | `depende_de: C-097` |

**Por que R2 e não R4 para a barreira:** a prova é completa para o escopo SRG, mas o escopo
que ela cobre é menor que o enunciado que hoje está registrado. Enquanto a redação não for
estreitada, o rigor não pode acompanhar a prova — estaria certificando o alcance errado.
Estreitado o enunciado, R4 passa a ser defensável e esta é a recomendação.

## Critério de aceitação, conferido

- ✅ decisão citada por seção e linha: §6 linhas 183-195, §8 linhas 363-369;
- ✅ não renumera `C-097`.

## Limite

Não altera `obsidian/`. A divisão é proposta; `RC-C-097` segue **bloqueante**. E o achado
sobre o alcance da prova é novo — não estava no parecer, e nasceu de ler a prova em vez de
ler o enunciado.
