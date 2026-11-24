---
id: EVD-RASCUNHO-T-299
tipo_documento: evidencia.dossie
estado_documental: rascunho
autoria: Guilherme Farias Lima
alvo: "[[A-A-DEFINIR-PELO-REVISOR-INTEGRADOR]]"
tipo_enunciado: afirmacao_condicional
estado_epistemico: apoiado
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - argumento_teorico
  - referencia_primaria
  - evidencia_computacional
relacoes:
  apoia:
    - "[[A-A-DEFINIR-PELO-REVISOR-INTEGRADOR]]"
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# Rascunho de dossiê — forma fechada do ruído de Kummer de P-007

> **Rascunho de proposta, não é dossiê criado.** Nenhum claim existe para esta forma: o campo `alvo` não tem ID, porque não existe rito documentado para criar claim nativo (ver `propostas.md`, achado 1), e este agente não inventa o rito nem escolhe ID. Nada foi escrito em `research/evidencias/`. Se a barra de `AGENTS.md` §2.5 for cumprida, quem cria o claim é o `revisor-integrador`.

## Enunciado-alvo

Sejam `k ≥ 2` e `θ_1, …, θ_k` racionais em `(0,1)` com `Σ θ_j = 1`; seja `M` o menor inteiro positivo com `Mθ_j ∈ ℤ` para todo `j`; para `N ∈ Mℤ_{>0}` seja `x_j = θ_j N` e

`C(N) := N^(−1/2) · Σ_{p ≤ √N, p primo} v_p( N! / (x_1! ⋯ x_k!) ) · ln p`.

Então, quando `N → ∞` em `Mℤ`,

`C(N) → (k−1)/2 − ζ(1/2) · ( Σ_j √θ_j − 1 )`.

Condicional a: (a) Sander, J. reine angew. Math. 430 (1992), Teorema 3, **tomado como publicado** e com a uniformidade em `σ` **lida da prova** (não enunciada); (b) o teorema dos números primos e os resultados de livro-texto nomeados em `prova.md` §4. O `δ` do erro do passo 1 é **não efetivo**: o enunciado é um limite, sem taxa.

## Escopo

`θ_j` racionais fixos; `N` múltiplo de `M`; limite, sem taxa efetiva. Não cobre `θ_j` irracional, nem a identidade de quantidades com a de `C-091` (`ln A_n/√(2n)`), nem qualquer afirmação de originalidade. Casos particulares: `k = 2`, `θ = (1/2,1/2)` dá `1/2 + η(1/2) = 1,1048986`; central com `k` partes iguais dá `(k−1)/2 − ζ(1/2)(√k − 1)`.

## Evidências

1. **Demonstração (rascunho, com caixas-pretas):** `research/tarefas/T-299/outbox/prova.md`, cadeia de 7 passos, cada um com fonte. Peças: Teorema A, redução e Cor. A1/A2 (`RES-T-288` §3–4, parecer `RC-T-288`); H1\* (Sander Teorema 3, `RES-T-298` §5, parecer `RC-T-298`, com as três correções: `c = c(ε)`, `(4+J)γ + c ≤ 1/6`, borda `σ > 1 − 4Δ` por monotonia).
2. **Fonte primária lida:** Sander, Crelle 430, pp. 2, 14, 15, 16 `[LIDO — pela imagem; sha256 d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6]`; leitura de `RES-T-298` (pp. 1–16) e de `RC-T-298` (pp. 2, 13–16).
3. **Conferência algébrica exata** dos passos 0, 4 e do Abel do passo 5: `outbox/codigo/verificar-cadeia.js` (0 falhas em 12 casos). Não exercita Sander nem o Teorema A.
4. **Conferência numérica da forma** (herdada, não refeita): `RES-T-288` §6, 18 casos, 7 escalas, `N` de `10^8` a `7,9·10^15`; com a previsão corrigida (limite mais parcelas `i ≥ 3`), `|C/pred − 1| ≤ 0,29 %` em `N ≥ 10^13` e `≤ 0,05 %` em `N ≈ 7,9·10^15`; o limite sozinho erra `0,10 %` em `N ≈ 7,9·10^15`. O parecer `RC-T-288` reproduziu com contador independente (soma de dígitos de Kummer, `ζ` por Borwein) 6 casos novos dentro do critério.

## Controles e ground truth

`verificar-cadeia.js`: `π(10^5) = 9592`, `π(10^6) = 78498`, `ζ(1/2)` conferidos na saída (OK). O ancoramento exercita crivo, `ζ` e `v_p`; **não** valida a cota de Sander nem o Teorema A (OP-447). Controle nulo da distribuição de `{N/p}`: `RES-T-288` §4.4 (TV dos primos a `|z| ≤ 1,8` do sorteio, compatível, não prova nada).

## Resultado esperado e obtido

Esperado: cadeia sem passo sem fonte e enunciados das peças iguais ao da forma. Obtido: a cadeia fecha; as diferenças de enunciado (`θ = 1` inexistente com `k ≥ 2`; `N` só em `Mℤ`; `C-091` não demonstrada como mesma quantidade; `δ` não efetivo) estão listadas em `prova.md` §6. `estado_execucao` da verificação algébrica: `passou`; critério de morte da tarefa: **não disparou**.

## Classificação proposta (justificada contra `research/taxonomia/`)

| eixo | proposta | justificativa |
|---|---|---|
| `tipo_enunciado` | `afirmacao_condicional` | "conclusão dependente de hipóteses nomeadas" (`enunciados.md`): depende de um teorema publicado tomado como caixa-preta, com uniformidade lida. `teorema` exige rastreabilidade a `formal.prova` completa, que não há (`prova.md` é `formal.rascunho_demonstracao`). Se a barra promover a prova, a reclassificação é do revisor |
| `estado_epistemico` | `apoiado` | há dedução e conferência numérica, mas sem o parecer da composição; `confirmado_no_escopo` exige escopo explícito e rigor compatível, e a barra não foi cumprida |
| `rigor` | `R2` | "sinal substancial, ainda sem validação completa" (`estados.md`): a cadeia está completa mas a composição não foi revista, `δ` não é efetivo e há dependência de leitura. R3/R4 exigem validação completa/independente |
| `modo_sustentacao` | `argumento_teorico`, `referencia_primaria`, `evidencia_computacional` | `demonstracao_formal` e a relação `demonstra` ficam proibidas até existir `formal.prova` completa (`relacoes.md`); Sander é fonte primária; a conferência algébrica e numérica é computacional |
| `originalidade` | `nao_avaliada` | só decisão humana após busca; o `1/2` e a forma geral não foram achados, mas isso é "zero hits", não ausência (`RES-T-291`) |

## Limitações

- Caixas-pretas: Lemas 1–8 e Teorema 2 de Sander via Karatsuba [8] (e Titchmarsh, Vaughan, Davenport); Mathematika 39, Lema 1; PNT, Chebyshev, fórmula de `ζ`, Legendre, Abel (`prova.md` §4).
- Dependência de leitura: uniformidade em `σ` do `O(·)` do Teorema 3.
- LACUNAS: L1 errata/revisão do Teorema 3 não consultadas; L2 Sárközy 1985 não lido; L3 composição sem revisão independente.
- `δ` e `c` não explícitos; nenhuma taxa. O Teorema 3 é sem constante explícita e não testável em `N ≤ 8·10^15`.
- `θ_j` irracional e identidade com `C-091` fora de escopo.
- Autoria: forma e hipótese de Guilherme Farias Lima; crédito externo a Sander (H1\*) e a Sárközy (parcela `η(1/2)`, via Sander).

## Proveniência e reprodução

- `node research/tarefas/T-299/outbox/codigo/verificar-cadeia.js > research/tarefas/T-299/outbox/tabelas/verificar-cadeia.saida.txt`. Node do ambiente, `estado_execucao: passou`. sha256 (LF) do código `ced98bc43cc74919a5a045b2f78d08a7544621215e545a155d6cdc9127a6637a`; da saída `f0f5896a37b7a3241dd6ce768360300119f5c4237817a0613ee515e80a4c7c33`.
- Comandos herdados: `node research/tarefas/T-288/outbox/codigo/ruido-kummer-componentes.js` (sha256 do código `8d0a75ae…`, `RES-T-288` §10) e `node research/tarefas/T-298/outbox/codigo/sander-conversao.js`.
- PDFs de Sander (fonte aberta, Hannover): `c430.pdf` sha256 `d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6`; `m39.pdf` sha256 `c76ca473947522e16524f5647e55bb1a2362a86130f4dcdb39c789e7fb5b0df8`; conferidos por `sha256sum`. Nenhum paywall contornado.
- `tarefa_id: T-299`; autor de execução `cientista-t299`.
