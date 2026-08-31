---
id: IPR-exp08
tipo_documento: avaliacao.relatorio_validacao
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
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp08_colapso_grafonico_resultado.md`
> - **digest da origem:** `b694f006fecf42b3…`
> - **o original declara:** *"status: PASSOU"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: exp08_colapso_grafonico.js

---
# Exp08 — Colapso grafônico: x_i do β-model é função de φ(i)/i?

## Autor

Guilherme Farias Lima

## Status

Resultado experimental — colapso confirmado; δ_∞(3) reduz a integral 1D em φ(n)/n

## Nível de Rigor

R1

## Validação

```txt
[VALIDACAO]
hipotese: x_i do beta-model colapsa em xi(g=phi(i)/i); delta_inf(3) reduz a integral 1D em g.
arquivo_teorico: hipoteses/H5f_colapso_grafonico_beta.md
arquivo_teste: codigo/exp08_colapso_grafonico.js
metodo: beta-model x_i (Exp07) vs g=phi/i; 40 bins; colapso xi(g)=media de x no bin; E[T] recomputado com x colapsado
ground_truth: PASSOU
resultado_esperado: CV intra-bin mediano < 0.10 e delta_colapso ~ delta_beta (dif<0.01).
resultado_obtido: COLAPSO CONFIRMADO: x_i e funcao de g=phi/i (CV intra-bin mediano 0.042 < 0.10) e o colapso preserva a contagem de triangulos (delta_colapso ~ delta_beta, dif < 0.01). delta_inf(3) reduz a integral 1D na distribuicao de phi(n)/n.
status: PASSOU
nivel_rigor: R1
node: v22.20.0; runtime: 17.3s
```

## Resultado por escala

| n | u | n_c | CV_x intra-bin (mediano) | CV_x (máx) | CV_grau (med) | E[T_core] colapso/atual | δ_β | δ_β ref (Exp07) | δ_colapso |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 200 | 22 | 178 | 0.040 | 0.474 | 0.008 | 1.0021 | 0.9357 | 0.9357 | 0.9348 |
| 400 | 33 | 367 | 0.042 | 0.577 | 0.008 | 1.0025 | 0.9304 | 0.9304 | 0.9291 |
| 800 | 62 | 738 | 0.048 | 0.704 | 0.010 | 1.0025 | 0.9301 | 0.9301 | 0.9287 |

> **CV_x intra-bin** = dispersão relativa de x_i entre vértices no mesmo bin de g=φ(i)/i. Pequeno ⟹ x é função de g. O resíduo mede quanto x depende de *quais* primos (radical), não só de g.
> **E[T_core] colapso/atual** ≈ 1 ⟹ substituir x_i por ξ(g_i) não muda a contagem de triângulos ⟹ δ_∞(3) reduz a uma integral em g.

## Anomalia detectada (§35) — o resíduo do radical cresce com n

O CV_x **mediano** é ~0.04 (colapso forte), mas o CV_x **máximo** sobe monotonicamente:
0.474 (n=200) → 0.577 (n=400) → 0.704 (n=800). Algum bin de g tem dispersão grande e
crescente — vértices com φ(i)/i próximo mas *radicais distintos* têm graus (e x) bem
diferentes. Isto é esperado (o grau depende do radical via ⌊n/d⌋, não só de φ/i) e ocorre
nos bins de **g baixo** (inteiros muito compostos, muitos radicais competindo). **Não
contamina δ_∞(3):** são vértices de grau baixo, que entram em poucos triângulos — por isso
E[T] colapso/atual continua ≈1.002. Mas invalida um colapso *pontual* perfeito: ξ(g) é uma
boa aproximação na média/para triângulos, não uma identidade. Consequência para forma
fechada: a integral em g captura δ_∞(3), mas a curva ξ(g) precisa ser a *média condicional*
de x dado g, não uma função exata.

## Red Team

- **Colapso trivial:** o teste é a MAGNITUDE do CV intra-bin e o efeito na contagem (E[T] colapso/atual), não a mera tendência monotônica x↑ com g↑.
- **Ground truth:** δ_β recomputado aqui é conferido contra o Exp07 (n=200/400/800) — se não bater, é bug e o resultado é descartado.
- **Simetria de radical:** vértices de mesmo radical têm grau/x idênticos; o CV mede variação entre radicais distintos com g próximo — exatamente o resíduo aritmético de interesse.

## Limitações

- Colapso testado em n<=800; a curva xi(g) e por-n (distribuicao empirica de g).
- Vertices de mesmo radical tem grau e x identicos por simetria; o CV intra-bin mede variacao ENTRE radicais de g proximo.
- Nao prova forma fechada elementar; testa reducao a integral 1D em g.

## Próximo Teste

Ajustar ξ(g) e a distribuição-limite de g (Schoenberg) para escrever δ_∞(3) = A_3 / T_β como integral; testar se T_β tem forma fechada via somas sobre primos. Estender a k=4.
