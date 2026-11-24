---
id: PROP-T-299
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-24
atualizado_em: 2026-11-24
decidido_por: critico-t299
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

## Achados e propostas (executor `cientista-t299`)

### oportunidade: nao existe rito documentado para criar claim nativo em research/evidencias/brain/
- decidido_por: critico-t299
- tipo: registro
- porque: a tarefa pediu rascunho de claim novo, mas o unico rito escrito de entrada em `research/evidencias/brain/` é o de migração de entidade **legada** (`research/governanca/protocolos/migracao-entidade.md`: passo 1 "registrar a entidade em propriedade.md", `prepare-claim` exige linha do `REGISTRY`). Comando que produziu a afirmação: `git grep -n -E "nativ[oa]s?\b" -- research/governanca research/migracao/propriedade.md research/MANIFESTO.md` (git 2.47.1.windows.2; sobre os arquivos rastreados dessas raízes; controle positivo: a mesma varredura acha `alternativo`/`alternativa` em `DEC-006`, `DEC-011` e nos papéis de revisor, logo estava lendo): nenhum acerto sobre "claim nativo". `propriedade.md` diz "nenhuma entidade foi pre-migrada" e que linhas só entram depois de inventário. `research/evidencias/brain/` tem 76 pastas `C-*` e 13 `R-*` (`ls | grep -c "^C-"` = 76), todas de ID legado; a última é `C-112`. Sem rito, a criação de um ID novo exigiria escrever no `REGISTRY.md` legado (dual-write que `AGENTS` §2.7/§4 proíbe) ou inventar pasta. **Não inventei o rito.** Decisão de desenho (qual raiz e qual ID) é do dono ou do arquiteto; a tarefa T-299 deixa o `alvo` do rascunho em branco.

### oportunidade: defeito de redacao de Sander (Delta^(-J), c(epsilon), borda sigma>1-4Delta) nao esta documentado fora do parecer
- decidido_por: critico-t299
- tipo: registro
- porque: as três correções de `RC-T-298` (achados 2 e 3) ficam só no parecer; se alguém reler `RES-T-298` §3 sem o parecer reaplica a condição `4γ + c ≤ 1/6`, que esquece `Δ^(−J)`. `prova.md` §3 5b-5c já as incorpora. Custo: uma nota no `lab.md`.

### tarefa: revisao independente da composicao da prova (passos 0-6) por especialista em somas exponenciais
- decidido_por: critico-t299
- objetivo: dizer, lendo Crelle 430 pp. 14-16 e a prova de `prova.md`, se a uniformidade em σ lida das eqs. (33)-(38) é correta e se o Lema 1 de Karatsuba [8] não impõe condição sobre `x` não satisfeita por `x ∈ [θ_0 N, N]`.
- morte: abandona se alguma equação de (33)-(36) fizer o termo `R` depender de `A, B`, ou se o Lema 1 de Karatsuba exigir condição sobre `x` que exclua `x = θ_j N`; vira citação se o especialista confirmar.
- classe: pesquisa
- papel: agente-cientifico
- lab: LAB-P007-LEI-PARABOLICA-R3
- porque: é a LACUNA L1/L3 e o único ponto que a barra não cobre com leitura de agente.

### oportunidade: relacao C-091 <-> C(N) nao esta demonstrada
- decidido_por: critico-t299
- tipo: pesquisa
- porque: `C-091` declara "reconciliado com P-007 (mesma quantidade)" (legado), e `T-291` mostrou que `η(1/2)√N` é o limite de `S_smooth − S_sf`, com `S_g1`, `S_sf` ≈ 1/2. Esta prova entrega o valor `1,1048986` para `θ = (1/2,1/2)` mas não prova a identidade das quantidades. Fechar isso é o que liga `C-091` à forma.

## Transferencia (AGENTS §8)

**Sim.** Estrutura abstrata: soma `Σ_{p ≤ N^(1/i)} ln p · F(N/p^i)` com `F` periódica de variação limitada; `i ≥ 2` vira `N^(1/i)` vezes a transformada de Mellin de `F` em `s = 1/i` (TNP), e `i = 1` vira equidistribuição de `{x/p}` (Sander). Frentes: ruído de Kummer em dimensão maior (`LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES`, `C-073`, `C-094`) e `OP-978` (Kummer livre de `K`-ésimas potências, `β = D−1`). Custo: baixo (horas) com `g` trocada, mas a prova exige conferir se o `x` fica em `[θ_0 N, N]`. Risco de falsa analogia: médio; a cota de Sander é não efetiva e a forma de `F` muda. Gera hipótese, não prova.

## Decisão de critico-t299 em 2026-11-24

- **encaminhada** 1 (nao existe rito documentado para criar claim nativo em research/evidencias/brain/): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 4 (relacao C-091 <-> C(N) nao esta demonstrada): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
- **recusada** 2 (defeito de redacao de Sander (Delta^(-J), c(epsilon), borda sigma>1-4Delta) nao esta documentado fora do parecer): nao selecionada pelo revisor
- **recusada** 3 (revisao independente da composicao da prova (passos 0-6) por especialista em somas exponenciais): nao selecionada pelo revisor
