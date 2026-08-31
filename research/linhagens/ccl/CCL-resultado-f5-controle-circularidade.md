---
id: CCL-resultado-f5-controle-circularidade
tipo_documento: avaliacao.veredito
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
> - **origem legada:** `obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_controle_circularidade.md`
> - **digest da origem:** `4dab73e843df61dc…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Resultado F5-Controle: Teste de Circularidade — VEREDICTO
## Pesquisa de Guilherme Farias Lima
## Data: 2026-05-11 | Escala: 10⁷ | 3 populações de controle

---

## Comparação: |t-stat| para p=29 (o caso mais forte)

| População | t-stat (p=29) | Significância |
|-----------|---------------|---------------|
| **Primos REAIS** | **-7.2** | *** |
| Controle A (aleatório puro) | -1.0 | nulo |
| Controle B (aleatório nos spokes) | +0.4 | nulo |
| **Controle C (embaralhados, mesma contagem)** | **-7.2** | *** |

## Tabela Completa

| Primo | REAIS | Ctrl A | Ctrl B | Ctrl C | Genuíno? |
|-------|-------|--------|--------|--------|----------|
| 7 | 0.0 | 0.0 | 0.0 | 0.0 | — (fixa) |
| **11** | **-6.0** | -0.4 | -0.4 | **-6.0** | ❌ ARTEFATO |
| 13 | +2.9 | -0.7 | +0.3 | +2.9 | ❌ ARTEFATO |
| **17** | **-4.5** | -0.6 | -1.7 | **-4.5** | ❌ ARTEFATO |
| 19 | +1.7 | -2.1 | +1.0 | +1.7 | ❌ ARTEFATO |
| 23 | -0.5 | +1.0 | +0.2 | -0.5 | — |
| **29** | **-7.2** | -1.0 | +0.4 | **-7.2** | ❌ ARTEFATO |
| 31 | -1.6 | -0.2 | -1.0 | -1.6 | — |
| 37 | -1.5 | +1.7 | -0.3 | -1.5 | — |
| **41** | **+3.8** | +1.4 | +1.1 | **+3.8** | ❌ ARTEFATO |
| 43 | -0.5 | -0.4 | -0.3 | -0.5 | — |
| 47 | -1.2 | +0.0 | -0.5 | -1.2 | — |
| 53 | -0.6 | -1.8 | +1.8 | -0.6 | — |
| **59** | **-3.8** | -0.5 | -0.3 | **-3.8** | ❌ ARTEFATO |
| 61 | -2.5 | -0.8 | -0.0 | -2.5 | — |

---

## Veredicto

> [!CAUTION]
> **O efeito é um ARTEFATO DE CONTAGEM — confirmado pelo Red Team.**

### Evidência decisiva

O **Controle C** reproduz EXATAMENTE os mesmos t-stats que os primos reais:
- p=29: t = -7.2 (real) vs -7.2 (controle C)
- p=11: t = -6.0 (real) vs -6.0 (controle C)
- p=17: t = -4.5 (real) vs -4.5 (controle C)

O Controle C embaralha as posições dos primos DENTRO de cada janela, preservando EXATAMENTE a mesma contagem por janela. Isso significa que o efeito NÃO depende de ONDE os primos estão dentro da janela — depende APENAS de QUANTOS primos a janela tem.

### Mecanismo do artefato

As "fases" φ_p = X mod p dependem apenas do início da janela X. O início X determina a fase, e TAMBÉM influencia quantos primos a janela contém (porque X está numa região de mais ou menos primos). Logo:

```
X (posição) → determina φ_p (fase)
X (posição) → influencia #primos (densidade local varia)

A correlação fase↔primos é MEDIADA por X, não é causal.
```

### Os controles A e B DESAPARECEM

Controles A e B geram pseudo-primos com posições aleatórias, quebrando a relação X→#primos. Por isso os t-stats caem para ruído (~0-2).

---

## O que aprendemos

1. **O Red Team salvou a pesquisa.** Sem o controle, teríamos publicado um artefato como descoberta.
2. **Fases CRT são determinísticas** — dependem APENAS de X mod p. Não podem conter informação sobre primos, porque primos não são função de X mod p para p fixo.
3. **A densidade local de primos varia** com X (flutuações naturais de π(x)). Essa variação cria correlação espúria com qualquer função de X.
4. **Controle C é o teste definitivo:** preservar contagem e embaralhar posições isola o efeito de contagem.

---

## Status da Hipótese H2

| Critério | Resultado |
|----------|-----------|
| Fases individuais → primos | ❌ Artefato (Controle C confirma) |
| Fases inter-primos | ❌ Zero correlação (CRT garante) |
| Fases em janelas ricas/pobres | ❌ Artefato (mediado por X) |

**Conclusão: Hipótese H2 REFUTADA.** As fases CRT não contêm informação sobre a distribuição fina dos primos.

---

## Implicação para a pesquisa

Duas perspectivas testadas (gaps não-lineares + tomografia CRT), ambas refutadas. Isso é VALIOSO:

1. O padrão fino **NÃO está** na dependência entre gaps (é Lemke-Oliver)
2. O padrão fino **NÃO está** nas fases CRT individuais (são determinísticas de X)
3. O padrão fino **NÃO está** nas correlações inter-fases (CRT garante independência)

O que resta: **interação MULTIPLICATIVA entre primos** (ratios, log-space) e **distribuição completa na mesoscala**.

---

## Status

| Item | Valor |
|------|-------|
| **Status** | ❌ Refutado |
| **Red Team** | ✅ Funcionou — evitou falso positivo |
| **Método útil** | ✅ Controle C (embaralhamento) é padrão-ouro para testes de contagem |
| **Deve repetir?** | Não |
| **Nível de rigor** | R2 (resultado negativo com controle experimental) |
