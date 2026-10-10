---
id: PSQ-teoria-rh-resumo
tipo_documento: operacao.estado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/pesquisas/teoria_rh/RESUMO.md`
> - **digest da origem:** `4254576d7225857d…`
> - **o original declara:** *"Status**: melhor candidato a publicação"* · *"Status**: publicável como matemática experimental"* · *"Status**: nota curta + errata metodológica"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** documento processual/de governança — não carrega afirmação científica testável; classificação aqui é só para consistência de schema
>
> **Nota datada — 2026-10-09 (T-228; origem OP-878; base RES-T-225 e RC-T-225).** O release
> público `openai/math` (commit `fd4aeeb2`, família 003, manuscrito *The Quasi-Riemann Hypothesis:
> A Zero-Free Half-Plane ℜs > 7/8*) declara provar, sem hipótese condicional, que ζ(s) e toda
> L-função de Dirichlet não têm zero em ℜs > 7/8 (Teorema 1.1: *"has no zero in ℜs > 7/8."*
> [LIDO — excerto de 003a: §1–§2 + referências + janelas, l.102]). Estado de verificação
> declarado em 2026-10-09: os dois enunciados-alvo (ζ e Dirichlet, 7/8) constam de `main_results`
> do catálogo Lean do release; o catálogo declara `review: status: unchecked` e não declara
> `sorry_count` para elas (não declarado incompleto não é o mesmo que declarado sem `sorry`); o Lean
> não foi compilado nem verificado por este projeto; nenhuma revisão externa declarada. O manuscrito não afirma a Hipótese de Riemann (l.109). Para este texto: o item 7 toma Vinogradov–Korobov como o termo a superar. O manuscrito 003 diz das regiões livres de zeros clássicas para L-funções de Hecke que elas "approach the line ℜs = 1" e não dão exclusão uniforme num semiplano fixo (003a, l.93); que a região de Vinogradov–Korobov para ζ tem essa mesma forma é leitura do projeto, não frase de 003. O release declara o semiplano fixo ℜs > 7/8 (l.102). Se 003 estiver correto, Vinogradov–Korobov deixa de ser o termo de comparação do estado da arte, e quem retomar o item 7 precisa reescrever a meta contra 7/8. Esta nota não reescreve o item.
> Esta nota não retrata nem enfraquece nenhuma implicação condicional deste texto (RC-T-225 A2:
> superado só na sub-faixa σ > 7/8; a faixa 1/2 < σ ≤ 7/8 fica exatamente como está). Tudo acima
> é condicional à correção do manuscrito, que o projeto não julgou. Registro histórico: o texto
> acima desta nota não foi alterado.

---
# Teoria RH — Resumo & Próximos Passos

> **Frente H** | **Status:** EM FOCO PRINCIPAL — framework condicional + 2 artigos publicáveis

---

## Estado Atual

A frente amadureceu: **deixou de ser narrativa de prova** e passou a conter uma linha publicável clara centrada em uniformidade tensorial, com laboratório computacional extenso.

### Descobertas por Classificação de Confiança

#### Publicáveis (Alta Confiança)
| # | Resultado | Nível |
|---|-----------|:-----:|
| 1 | **Uniformidade Tensorial C_k = O(k log k)** em módulos primoriais, k=2..11 | R3 exp + R2 teórico |
| 2 | **Interferência destrutiva Vaughan**: ρ < 0 estrutural, identidade algébrica | R4 local |
| 3 | **Termômetro M₂**: θ_eff = 0.4961, estável em 5 décadas (10⁶–10¹¹) | R3 evidência |
| 4 | **Elliott-Halberstam restrita**: primoriais excedem BV por 10¹¹× | R3 experimental |
| 5 | **Nicolas verificado 10⁹**: 50.847.534 primos, zero violações | R3 computacional |

#### Corrigidos/Rebaixados (Honestidade)
| # | Afirmação Original | Correção |
|---|-------------------|-----------|
| 1 | "A fita prova RH" | A fita fornece evidência compatível |
| 2 | "Escudo de Taylor prova Nicolas" | Erro de Mertens domina — mecanismo segue aberto |
| 3 | "Ecos primoriais causam macro-variância" | Hardy-Littlewood explica a maior parte |
| 4 | "C_k = O(k)" | Dados favorecem O(k log k), não O(k) |

### Inventário
- **25 arquivos** na pasta (artigos, compilados, resultados, código)
- **36 relatórios** em `resultados/teoria_rh`
- **20+ programas C++** citados/presentes
- **1 artigo formal** (`artigo_final_primorial_dilation.md`, 23KB)
- **1 compilado crítico** (470 linhas, 19KB)

## Pacote Publicável Recomendado

### Artigo 1: Uniformidade Tensorial (MELHOR CANDIDATO)
> *"Tensorial Uniformity of Character Sums over Primorial Moduli"*
- C_k dados k=2..11, estabilidade vs N, exponencial/EVT, Vaughan ρ<0
- **Status**: melhor candidato a publicação

### Artigo 2: Laboratório Computacional da RH
- Nicolas 10⁹, Fórmula Explícita 10⁸, M₂ e θ_eff, resultado negativo CLT→RH
- **Status**: publicável como matemática experimental

### Nota Técnica: Autocorrelação e Hardy-Littlewood
- Correlação positiva de longo alcance + controles + singular series
- **Status**: nota curta + errata metodológica

## Próximos Passos

| # | Ação | Prioridade | Esforço |
|:-:|------|:----------:|:-------:|
| 1 | **Empacotar C_k**: reexecutar `ck_k11_v2.cpp` e `ck_estabilidade_N.cpp` com saída padrão | 🥇 | 1 sessão |
| 2 | **Escalar C_k para k=12** se memória permitir, ou bound por amostragem | 🥇 | 1 sessão |
| 3 | **Formalizar ρ<0 em desigualdade quantitativa** para C_k (Tipo I, II, potências) | 🥇 | difícil |
| 4 | **Reescrever manifestos Frentes A/B/C** com erratas dos 4 nós | 🥈 | 1 sessão |
| 5 | **Criar tabela de programas**: caminho real, compilação, hash, resultado salvo | 🥈 | 30 min |
| 6 | **Separar "provas locais" de "evidência global"** em todos os documentos | 🥈 | revisão |
| 7 | **Fechar o gap de circularidade**: provar que CRT/IE restringe variância mais que Vinogradov-Korobov | 🥉 | pesquisa profunda |

## Bloqueadores

- **Gap de circularidade**: Lema da Rigidez assume implicitamente RH (o CRT prova alcance mecânico mas não controla variância estatística a O(X^{1/2}))
- **k=12**: requer ~φ(P₁₂#) = 92.160 × 37 ≈ 3.4M caracteres — pode exceder RAM
- **Conexão Λ=0 ↔ CRT**: analógica, não dedutiva — precisa de lema intermediário

## Arquivos-chave
- `compilado_resultados_teoria_rh_2026-05-15.md` — compilado crítico (470 linhas)
- `artigo_final_primorial_dilation.md` — paper formal (23KB)
- `compilado_descobertas_rh.md` — 6 descobertas da teoria unificada
- `LOG_PESQUISA.md` — registro completo (24KB)
- `rh_large_sieve_tensorial.md` — Large Sieve (13KB)
- `rh_termometro_espectral.md` — Termômetro M₂ (7KB)
- `rh_trace_selberg_operador.md` — Duplicação Selberg (5KB)
- `codigo/` — programas C++ de validação
