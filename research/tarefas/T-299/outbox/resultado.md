---
id: RES-T-299
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-299
ator: cientista-t299
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# RES-T-299 — Prova única da forma fechada de `C_inf` (P-007) e rascunho de claim (OP-981)

**Estado de execução: `passou`** (o critério de morte pré-registrado não disparou). **Rigor: R2.** `passou` significa só que o critério foi aplicado à letra; não é teorema confirmado, claim nem promoção. Esta entrega não escreve em `research/evidencias/`, dossiê, `fontes-externas/`, `fontes-legadas/`, README nem OBJETIVOS.

A forma, a hipótese e a linha são de **Guilherme Farias Lima**. Crédito externo: Sander (H1\*), Sárközy 1985 (parcela `η(1/2)`, via Sander).

## 1. Veredito

1. **A cadeia fecha.** `prova.md` §3 junta, em sete passos, o Teorema A (passo `i = 2`), os Cor. A1/A2, a redução do passo `i = 1` a `H(x)` e H1\* por Sander Teorema 3, e conclui `C(N) → (k−1)/2 − ζ(1/2)(Σ√θ_j − 1)` para `θ_j` racionais em `(0,1)` de soma 1, `k ≥ 2`, `N` múltiplo de `M` (menor inteiro com `Mθ_j ∈ ℤ`). Cada passo tem fonte e a coluna "revisto" nomeia quem o conferiu (`RC-T-288`, `RC-T-298`).
2. **Critério de morte, à letra.** Cláusula 1 (passo sem fonte além das caixas-pretas): **não disparou**; cláusula 2 (enunciado das peças difere do da forma): **não disparou**, e as diferenças existentes estão declaradas em `prova.md` §6: `θ = 1` não entra com `k ≥ 2`; `N` só em `Mℤ`; a identidade de quantidades com `C-091` não está provada; `δ` não efetivo.
3. **`δ` não é efetivo** (vem do `c(ε)` de Sander). A prova dá limite, sem taxa. O Teorema 3 é sem constante explícita e não testável nas escalas do projeto.
4. **Leitura própria de Sander** `[LIDO — Crelle 430, pp. 2, 14, 15, 16, pela imagem; sha256 d50c8b71… conferido]`: o enunciado do Teorema 3 e a definição de `A(X,Y)` conferem com `RES-T-298`; a uniformidade em `σ` (erro de (36) independente de `A, B`) confere com a leitura de `RC-T-298`, mas segue sendo **leitura**, não enunciado do autor.

## 2. Caixas-pretas e LACUNAS (lista exata, detalhe em `prova.md` §4)

- Lemas 1–8 e Teorema 2 de Sander (via Karatsuba [8], Titchmarsh 4.2/4.8, Vaughan [16, 17], Davenport): não lidos.
- Mathematika 39, Lema 1 (`c = c(ε)`): não relido nesta tarefa.
- Livro-texto, não lidos nem conferidos: TNP, Chebyshev, fórmula de `ζ(s)` em `0<s<1`, Legendre, Abel.
- Dependência de leitura: uniformidade em `σ`.
- LACUNA L1: errata/revisão do Teorema 3 não consultadas. LACUNA L2: Sárközy 1985 não lido (só crédito). LACUNA L3: a composição como um todo sem revisor independente.

## 3. Numérico (sanidade, não prova)

`node research/tarefas/T-299/outbox/codigo/verificar-cadeia.js`: ground truth `π(10^5) = 9592`, `π(10^6) = 78498`, `ζ(1/2)` OK; identidades de `v_p` (Legendre contra `g`), de `g(N/p)` em `ψ` e de Abel: `0` falhas em `12` casos. Não exercita Sander nem o Teorema A (OP-447). Saída: `outbox/tabelas/verificar-cadeia.saida.txt`. Digests no `prova.md` §8.

## 4. Classificação proposta

`tipo_enunciado: afirmacao_condicional`; `estado_epistemico: apoiado`; `rigor: R2`; `modo_sustentacao: argumento_teorico, referencia_primaria, evidencia_computacional`; `originalidade: nao_avaliada` (justificativa em `evidencia.md`).

## 5. Rito de claim nativo

Não existe rito documentado; **não inventei** (`propostas.md`, achado 1). O `alvo` do rascunho está em branco.

## 6. A estrutura abstrata se aplica a outra frente?

**Sim**: ver `propostas.md`, seção "Transferencia" (Kummer em dimensão maior; `OP-978`); risco de falsa analogia médio; gera hipótese.

## 7. Arquivos

`outbox/resultado.md`, `outbox/prova.md`, `outbox/evidencia.md`, `outbox/propostas.md`, `outbox/codigo/verificar-cadeia.js`, `outbox/tabelas/verificar-cadeia.saida.txt`.
