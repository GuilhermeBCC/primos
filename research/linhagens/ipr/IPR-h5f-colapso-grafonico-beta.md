---
id: IPR-h5f-colapso-grafonico-beta
tipo_documento: investigacao.hipoteses
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5f_colapso_grafonico_beta.md`
> - **digest da origem:** `a3baad6e80fd32a5…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: exp08_colapso_grafonico.js

---
# H5f — x_i do β-model colapsa em ξ(φ(i)/i): δ_∞(3) como integral grafônica (beta)

## Autor

Guilherme Farias Lima

## Status

~~Hipótese (predição registrada ANTES do experimento — §33)~~
**CONFIRMADA (2026-07-17) — R1.** Colapso forte na mediana; δ_∞(3) reduz a integral 1D em
g. Ressalva registrada (resíduo do radical). Ver desfecho no fim e
`validacoes/exp08_colapso_grafonico_resultado.md`.

## Nível de Rigor

R1 (teste de colapso + integral-limite validada contra Exp07)

## Contexto

Exp07 (R2) estabeleceu δ_∞(3) ≈ 0.9293 via β-model no core. O β-model dá x_i por vértice
resolvendo Σ_j x_i x_j/(1+x_i x_j) = d'_i. Como d'_i é ~ n·(φ(i)/i) menos constantes, os x_i
deveriam ser aproximadamente função de g_i := φ(i)/i. Se colapsam, o limite E[T_null]/C(n,3)
vira integral tripla sobre a distribuição de g (Schoenberg), e δ_∞(3) = A_3 / T_β(graphon)
fica computável sem matriz n×n e sem viés de n finito.

## Definições

- **g_i = φ(i)/i** = densidade limite de coprimos a i (= ∏_{p|i}(1−1/p)).
- **ξ:** função hipotética tal que x_i ≈ ξ(g_i) no core, no limite n→∞ (após reescala apropriada de x com n).
- **A_3 = ∏_p (1−1/p)²(1+2/p)** (densidade de triplos par-a-par coprimos; Exp03).

## Hipótese Central

Se o β-model do core é governado pela distribuição de graus e esta é ~ n·g_i, **então**
os x_i reescalados colapsam numa curva única ξ(g_i) com dispersão residual pequena, **porque**
o grau é quase-determinado por g_i. Resíduo esperado NÃO-nulo: d_i depende do *radical* de i
(via inclusão-exclusão Σ_{d|rad(i)} μ(d)⌊n/d⌋), não só de g_i — logo o colapso deve ser bom
mas imperfeito, com o resíduo carregando estrutura aritmética (assinatura de primos).

## Predição

1. **Colapso:** ao plotar x_i·√(algum fator de n) vs g_i no core de n=800, a dispersão
   relativa de x dentro de bins estreitos de g é pequena (CV intra-bin < 0.10 na maioria dos bins).
2. **Integral-limite:** δ_∞(3) computado como A_3 / T_β, com T_β = ∫∫∫ W(g,g',g'')… estimado
   pela distribuição empírica de g e pela curva ξ, reproduz 0.929 ± 0.01 e é mais estável em n
   que o δ_β direto.

## Critério de Sucesso

Colapso com CV intra-bin mediano < 0.10 E a integral-limite batendo o Exp07 dentro de ±0.01.

## Critério de Morte da Hipótese

**Critério de morte:** se a dispersão intra-bin for grande (CV mediano > 0.25) — isto é, x_i
NÃO é função de g_i — o colapso grafônico falha; δ_∞(3) não reduz a uma integral 1D em g e
permanece um objeto que exige a estrutura fina do radical. Registrar como R1 negativo e manter
δ_∞(3) ≈ 0.929 como constante numérica sem forma fechada em g.
**Número máximo de tentativas:** 1.
**Sinal mínimo:** CV mediano < 0.25 com resíduo estruturado (não puro ruído).
**Custo:** baixo (reusa Exp07; scatter + integral são O(n²) uma vez).

## Validação Computacional

- Arquivo: `codigo/exp08_colapso_grafonico.js`
- Ground truth (§30): x_i reproduz d'_i (residual do solver < 1e−8); δ_β recomputado bate Exp07
  (0.929); g_i = φ(i)/i conferido por fatoração para i pequenos.
- Resultado: `validacoes/exp08_colapso_grafonico_resultado.md` (+ `.json`)

## Red Team (antecipado)

- **Colapso trivial por monotonicidade:** x cresce com d cresce com g; um colapso "óbvio" não é
  novidade. O teste real é a MAGNITUDE do resíduo e se ele tem estrutura (por radical), não só
  a existência de tendência. Reportar CV intra-bin, não só correlação.
- **Reescala de x com n:** x_i não é adimensional; comparar entre n exige normalização. Usar
  g como eixo (invariante) e reportar a reescala usada explicitamente.

## Limitações

- Um n grande (800) para o scatter; a integral-limite usa a distribuição empírica de g nesse n.
- Não prova forma fechada elementar; testa se δ_∞(3) reduz a uma integral 1D em g.

## Próximos Testes

- Se colapsar: ajustar ξ(g) e ver se a integral tem forma fechada em termos de somas sobre primos.
- Se não: aceitar δ_∞(3) numérico (R2, Exp07) e documentar que o radical é irredutível.

---

## Desfecho (2026-07-17) — CONFIRMADA (R1) com ressalva

Exp08 (`codigo/exp08_colapso_grafonico.js`, n=200/400/800; ground truth: δ_β recomputado
bate o Exp07 exatamente):

1. **Colapso (mediana):** CV_x intra-bin mediano = 0.040/0.042/0.048 (gate: <0.10). x_i é,
   na média condicional, função de g=φ(i)/i.
2. **Triângulos preservados:** E[T_core] com x colapsado / com x real = 1.002 — substituir
   x_i por ξ(g_i) quase não muda a contagem. δ_colapso = 0.935/0.929/0.929 ≈ δ_β (dif <0.0014).
3. **⟹ Dimensional reduction:** δ_∞(3) é um funcional **só da distribuição de φ(n)/n**
   (Schoenberg) via o β-graphon — deixa de ser matriz n×n, vira integral 1D em g.

**Ressalva honesta (anomalia §35):** o CV_x **máximo** cresce (0.47→0.58→0.70 com n) nos
bins de g baixo (inteiros muito compostos, muitos radicais com φ/i próximo mas graus
distintos). Logo ξ(g) é a **média condicional** de x dado g, não uma identidade pontual.
Como esses vértices têm grau baixo e entram em poucos triângulos, δ_∞(3) não é afetado —
mas isto barra um colapso pontual perfeito.

**Interpretação para forma fechada:** δ_∞(3) = A_3 / T_β, com T_β = densidade de triângulos
do β-graphon da distribuição de φ(n)/n. **Provavelmente NÃO é elementar** — a distribuição
de φ(n)/n (Schoenberg) é singular e a equação do β-graphon é transcendental. O ganho real:
δ_∞(3) está agora caracterizado por um objeto 1D bem-definido, não uma constante opaca.
δ_∞(3) ≈ 0.929 permanece o valor numérico (do Exp07, R2).
