---
id: CCL-resultado-f5-tomografia-crt
tipo_documento: avaliacao.relatorio_validacao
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
> - **origem legada:** `obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_tomografia_crt.md`
> - **digest da origem:** `6374d926653ce3fa…`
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
# Resultado F5: Tomografia Inversa — Fases CRT
## Pesquisa de Guilherme Farias Lima
## Data: 2026-05-11 | Escala: 10⁷ | Janelas: 47.614 × W=210

---

## Resultado por Análise

### Análise 1: Fase individual vs #primos — ⚠️ Sinal fraco mas real

Correlações entre φ_p/p e #primos na janela:

| Primo | Correlação | Nota |
|-------|-----------|------|
| 29 | **-0.039** | Mais forte |
| 11 | -0.031 | |
| 17 | -0.023 | |
| 59 | -0.021 | |
| 41 | **+0.020** | Direção oposta! |

As correlações são pequenas (~0.02-0.04), mas **primos específicos** têm correlação consistentemente negativa: quando φ_p é grande (primo p "atrasado" no bombardeio), há MENOS primos na janela.

### Análise 2: Correlação ENTRE fases — ❌ Zero sinal

| Resultado | Valor |
|-----------|-------|
| I.M. entre pares de fases | **0.000000** em TODOS os 45 pares |
| Correlação máxima | 0.000644 (p=17, p=37) |

**As fases de primos diferentes são PERFEITAMENTE independentes.** Isso é esperado pelo CRT: φ_p = X mod p e φ_q = X mod q são independentes quando gcd(p,q)=1.

Consequência: Não há "padrão escondido" nas correlações inter-fases. O CRT garante independência.

### Análise 3: Fases em janelas RICAS vs POBRES — 🔴 SINAL SIGNIFICATIVO!

> [!IMPORTANT]
> Quando separamos janelas com muitos primos (top 10%) vs poucos primos (bottom 10%), as fases de certos primos são SIGNIFICATIVAMENTE diferentes.

| Primo | Fase média (pobres) | Fase média (ricas) | t-stat | Sig |
|-------|--------------------|--------------------|--------|-----|
| 29 | 0.506 | 0.464 | **-7.2** | *** |
| 11 | 0.475 | 0.439 | **-6.0** | *** |
| 17 | 0.478 | 0.451 | **-4.5** | *** |
| 59 | 0.503 | 0.481 | **-3.8** | *** |
| 41 | 0.477 | 0.499 | **+3.8** | *** |
| 13 | 0.454 | 0.471 | **+2.9** | ** |
| 61 | 0.500 | 0.485 | **-2.5** | ** |

**Interpretação:**
- Janelas RICAS em primos tendem a ter fases MENORES para p=29 (0.464 vs 0.506). Isso significa que p=29 bombardeia mais CEDO na janela, concentrando seus múltiplos no início e deixando o final mais livre.
- O primo 41 se comporta no sentido OPOSTO (+3.8): fases MAIORES em janelas ricas.
- O primo 7 tem fase FIXA (0.857 em ambos) — esperado, pois W=210=7×30, então φ_7 repete exatamente.

> [!CAUTION]
> **Red Team:** O efeito pode ser CIRCULAR. Janelas com mais primos SÃO janelas onde os múltiplos dos primos bombardeadores "concentram-se" em menos posições (mais colisões). A correlação pode ser uma CONSEQUÊNCIA trivial da contagem, não uma CAUSA.
>
> **Teste necessário:** Gerar janelas ALEATÓRIAS com mesma densidade esperada e verificar se o efeito desaparece.

### Análise 4: Alinhamento total vs primos — ❌ Nulo

Correlação(alinhamento_médio, #primos) = -0.007. O alinhamento MÉDIO de todas as fases não prediz nada.

---

## Síntese

| Análise | Resultado | Status |
|---------|-----------|--------|
| Fase individual → primos | Corr ~0.03 (fraca) | ⚠️ |
| Fase × fase (inter-primos) | I.M. = 0 (CRT garante) | ❌ |
| Fases em janelas ricas vs pobres | **t=7.2 para p=29** | 🔁 Promissor |
| Alinhamento total | Corr = 0.007 | ❌ |

### O que aprendemos

1. **CRT garante independência entre fases** — não há correlação inter-primos escondida. O CRT é absoluto.
2. **Mas janelas ricas/pobres TÊM fases diferentes** — efeito com t-stat até 7.2, altamente significativo. Precisa Red Team para confirmar que não é circular.
3. **O alinhamento MÉDIO não prediz nada** — a informação está em primos ESPECÍFICOS (29, 11, 17), não na média.

### Próximo passo

Teste de controle: gerar sequência de "pseudo-primos" aleatória com mesma densidade e verificar se o efeito fase-rich/poor sobrevive. Se desaparece, o efeito é REAL nos primos. Se persiste, é artefato da contagem.

---

## Status

| Item | Valor |
|------|-------|
| **Status** | 🔁 Promissor (Análise 3) + ❌ Refutado (Análises 1,2,4) |
| **Descoberta** | Fases de p=29,11,17 diferem em janelas ricas vs pobres (t=7.2) |
| **Risco Red Team** | Pode ser circularidade (efeito de contagem) |
| **Deve repetir?** | Sim — com controle aleatório |
| **Nível de rigor** | R1 → testar para R2 |
