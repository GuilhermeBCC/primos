---
id: CCL-h1-dependencia-nao-linear-gaps
tipo_documento: investigacao.hipoteses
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
> - **origem legada:** `obsidian/brain/concluidas/padroes_nao_lineares/hipoteses/h1_dependencia_nao_linear_gaps.md`
> - **digest da origem:** `d72858295f71e951…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `hipotese_experimental`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: perspectiva1_entropia_por_nivel.cpp

---
# Hipótese H1 — Dependência Não-Linear entre Gaps Consecutivos

## Autor

Guilherme Farias Lima

## Status

Resultado Experimental (R1)

## Nível de Rigor

R1 → candidato a R2

---

## Hipótese

Se medirmos a dependência entre gaps consecutivos de primos usando **Informação Mútua** (I.M.) em vez de correlação linear, então encontraremos dependência **significativamente maior** que a correlação sugere, porque a relação entre gaps é **não-linear** — governada por restrições modulares (Lemke-Oliver) e estrutura multiplicativa do crivo.

## Predição

Ao executar histograma 2D de (g_n, g_{n+1}) e calcular I.M.:
- I.M. >> correlação² (pelo menos 10×)
- A I.M. deve ser concentrada em regiões específicas do histograma (não uniforme)
- A I.M. deve persistir quando escalamos de 10⁷ para 10⁹ e 10¹¹

## Critério de Sucesso

A hipótese será apoiada se:
- I.M. / correlação² > 10 em todas as escalas testadas
- O histograma 2D revela regiões de excesso/deficiência estatisticamente significativas
- A I.M. não decresce para zero com a escala (não é artefato de amostra pequena)

## Critério de Fracasso

A hipótese será enfraquecida se:
- I.M. / correlação² < 5 em escala 10⁹+ (o sinal em 10⁷ era artefato de amostra)
- O histograma 2D é essencialmente uniforme (sem regiões anômalas)
- A I.M. converge para correlação² conforme a escala cresce

## Critério de Morte da Hipótese

**Abandonar se:** A I.M. em escala 10¹¹ for menor que 0.01 bits (indistinguível de ruído estatístico).

**Número máximo de tentativas:** 3 (10⁷, 10⁹, 10¹¹)

**Sinal mínimo para continuar:** I.M. > 0.05 bits em 10⁹

**Custo de continuar:** baixo (crivo já existe)

---

## Evidência Atual (R1, escala 10⁷)

| Métrica | Valor |
|---------|-------|
| Correlação lag-1 | -0.038 |
| Correlação² | 0.00146 |
| I.M. lag-1 | 0.334 bits |
| Ratio | 228.6× |
| H(gap) | 4.17 bits |
| I.M. / H(gap) | 8.0% |

**Arquivo de teste:** `codigos/perspectiva1_entropia_por_nivel.cpp`

---

## Red Team

**Possível contraexemplo:** A I.M. alta pode ser artefato da discretização dos gaps (gaps são pares, múltiplos de 6 dominam). Isso criaria dependência "estrutural" que não é informação sobre primos, mas sobre a roda mod 30.

**Risco de artefato:** MÉDIO — a quantização dos gaps em bins de tamanho 2 pode inflar a I.M. se a distribuição marginal é muito concentrada em poucos valores.

**Teste para descartar artefato:** Calcular I.M. CONDICIONAL ao spoke (mod 30). Se a I.M. sobrevive dentro de um mesmo spoke, é genuína. Se desaparece, era artefato da roda.

**Explicação alternativa:** A dependência não-linear pode ser INTEIRAMENTE explicada por Lemke-Oliver (primos consecutivos evitam mesmo spoke mod 30). Nesse caso, não é "padrão fino novo" — é o efeito Lemke-Oliver visto por outra lente.

**Conclusão:** Promissor, mas precisa do teste condicional por spoke antes de promover a R2.

---

## Próximos Testes

1. **F1:** Histograma 2D em escala 10⁹ — mapear regiões anômalas
2. **F2:** I.M. condicional por spoke — separar efeito roda
3. **F3:** I.M. em 10⁹ e 10¹¹ — verificar persistência com escala
4. Comparar I.M. de gaps REAIS vs gaps de primos SIMULADOS na roda (controle)

---

## Relação com Outras Frentes

- **Ponte Mat↔CS:** Autocorrelação -0.038 era a medição correta mas com a ferramenta errada
- **Lemke-Oliver:** O viés mod 30 pode explicar PARTE da I.M. — precisa separar
- **Contadores Primoriais:** I.M. condicional ao odômetro pode ser mais informativa
- **Teoria RH:** Se I.M. decai como f(ln x), pode conectar com zeros da zeta
