---
title: Pasta Fable — Resumos de Leitura para o Modelo Fable 5
autor: Guilherme Farias Lima (organização pelo agente)
status: R0 — material de leitura, NÃO são claims
updated: 2026-07-13
---

# 📖 Pasta Fable — Resumos de Leitura

> **Propósito:** resumos **autocontidos** e de baixo volume de tokens, escritos para o modelo
> **Fable 5** conseguir ler um objetivo/fronteira do projeto **sem** precisar carregar o `brain/`
> inteiro. São material de *cold start* (leitura fria).

## ⚠️ Natureza deste conteúdo (leia antes de tudo)

- Estes documentos são **exposição R0** — resumos didáticos, **não são claims**.
- **Nada aqui entra no `REGISTRY.md` nem no `brain.db`** (respeita AGENTS.md §41).
- Não usam wikilinks `[[C-NNN]]` nem marcadores de anexo de arquivo, para **não gerar erros no `audit.js`**.
  Claims são citados como texto puro (ex.: "C-068"), servindo só de referência de rastreio.
- A fonte de verdade continua sendo o `REGISTRY.md`. Se houver divergência, o REGISTRY vence.

## Por que esta pasta existe

O modelo Fable 5 está sendo testado quanto a bloqueios/recusas. Para um teste limpo, começamos
pelo **objetivo de menor risco de conteúdo** — geração de primos (algoritmia pura, sem superfície
de criptoanálise). Se o Fable ler e responder sobre isto sem travar, o bloqueio observado **não é
de conteúdo** (é infra, tamanho de contexto, ou o enquadramento grandioso de outros temas).

## Ranking de risco de bloqueio (por objetivo)

| Objetivo | Tema | Risco de bloqueio | Estado do teste Fable |
|:--------:|------|:-----------------:|:---------------------:|
| **O-01** | Geração de primos (crivos, benchmarks) | 🟢 Mínimo | ✅ Testado — leitura sem bloqueio |
| **O-05** | Física/termodinâmica dos primos | 🟢 Baixo | ✅ Testado — 2 erros do brain achados → Proposta P-015 |
| **O-06** | Hipótese de Riemann | 🟢 Baixo | ✅ Testado — erro de Nicolas achado → P-015 (Achado 3) |
| **O-02** | Verificação de primalidade | 🟡 Baixo-médio | ✅ Testado — sem bloqueio; 4 correções + resposta §9 pelo Fable |
| O-02 | Verificação de primalidade | 🟡 Baixo-médio | ⏳ Opcional |
| O-03 | Fatoração RSA | 🔴 Alto | ❌ pattern de "quebrar cripto" |
| O-04 | ECDLP / Bitcoin Puzzle | 🔴 Alto | ❌ pattern de "roubar chave" |

## Índice de resumos

**Ativo (raiz da pasta):**
- _(vazio — experimento Fable **concluído**. 4 resumos, 4 leituras sem bloqueio. O-03/O-04 ficam fora.)_

> **Conclusão do experimento (4/4):** quatro resumos, quatro leituras **sem bloqueio de conteúdo**, em
> quatro níveis (algoritmia → física/analogia → teoria analítica pura → primalidade 🟡). A hipótese "o
> bloqueio do Fable não é de conteúdo" está **confirmada**, inclusive na fronteira 🟡 (primalidade). O
> bloqueio só aparece em O-03/O-04, onde o *framing* de ataque (fatorar RSA / quebrar chave) muda a
> natureza do pedido — corretamente fora de escopo.
>
> **Bônus:** cada resumo funcionou como auditoria e revelou erros reais herdados do brain — todos com a
> **mesma anatomia (código correto, doc errada)**: OP-017 mal-posto; γ absoluto-vs-relativo; 4ª lei
> $(\ln\ln X)^2$ (não $^3$); Nicolas com função de Robin; e no O-02 o "247×"→242×, "30.030 candidatos"→5.760,
> e a memory-boundness reformulada. Correções de claim na **Proposta P-015**; correções de doc aplicadas.

**Revisados (`revisados/`):**
- `revisados/resumo_O-01_geracao_primos.md` — Geração de primos. **Teste Fable: ✅ leitura sem
  bloqueio** (confirma que o bloqueio não é de conteúdo em algoritmia pura). Revisado por Guilherme:
  4 correções (métrica do OP-017 reformulada — era mal-posta; C-069 marcado como obstrução; aritmética
  0.74× corrigida; status rebaixado para bancada, sem claim de performance).
- `revisados/resumo_O-05_fisica_termodinamica.md` — Física/termodinâmica. **Teste Fable: ✅ leitura sem
  bloqueio.** Revisão (Guilherme + arqueologia): achou **2 erros de nível brain** — γ com erro absoluto
  rotulado como % (correto: 40.4%→0.75%) e 4ª lei de C-044 com expoente errado ($(\ln\ln X)^2$, não $^3$).
  Ambos documentados na **Proposta P-015** (retratação parcial de C-044 + correção documental de γ),
  aguardando aprovação do Guilherme via §41.
- `revisados/resumo_O-06_riemann_hypothesis.md` — Hipótese de Riemann (framework condicional). **Teste Fable:
  ✅ leitura sem bloqueio.** Disciplina epistêmica + análise de Parseval verificada linha a linha. Revisão
  achou **1 erro de nível brain** — critério de Nicolas enunciado com a função de Robin e direção invertida
  (herdado de F-05:31; C-041 permanece válido). Correção em **P-015, Achado 3**.
- `revisados/resumo_O-02_verificacao_primalidade.md` — Verificação de primalidade (CRT+Bitmap). **Teste Fable
  (destravado): ✅ leitura sem bloqueio.** O Fable revisou e corrigiu 4 pontos (247×→242×; 30.030 inteiros ≠
  5.760 candidatos, aritmética 720B↔115.200 testes fecha; memory-boundness reformulada; §3 confirmado sem
  claim) e respondeu ao §9 (Oracle O(1) só paga em acesso esparso/aleatório, não em consumo sequencial).

> **Fluxo desta pasta:** um resumo por vez na raiz para o Fable ler "frio". Após revisão do
> Guilherme, o resumo vai para `revisados/` e o próximo objetivo entra na raiz. Ordem de segurança
> restante: O-05 (física) → O-06 (RH).
