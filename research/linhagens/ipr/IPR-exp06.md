---
id: IPR-exp06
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
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06_deficit_triangulos_resultado.md`
> - **digest da origem:** `dc5145216f748780…`
> - **o original declara:** *"status: INCONCLUSIVO"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: exp06_deficit_triangulos.js

---
# Exp06 — Déficit de triângulos: δ(3,n) via configuration model e limite δ_∞(3)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental — negativo sobre o método (Newman esparso não capta δ_∞ no TCG denso), positivo sobre os dados (déficit empírico achatado ~0.94)

## Nível de Rigor

R1

## Validação

```txt
[VALIDACAO]
hipotese: delta(3,n)=N_3(TCG)/E[T]_config tem forma fechada (Newman) e converge para delta_inf(3).
arquivo_teorico: hipoteses/H5d_deficit_limite_pontual_beta.md
arquivo_teste: codigo/exp06_deficit_triangulos.js
metodo: N_3 e S,m exatos (O(n^2)); E[T]_config=S^3/(48 m^3) [Newman]; null empirico=double-edge swap (alvo 20*m aceitos, 20 seeds) so em n<=60
ground_truth: PASSOU
resultado_esperado: validacao E[T]_config/<null> em [0.85,1.15] E delta_config(3,n) converge (|d(2n)-d(n)|<0.01).
resultado_obtido: ACHADO NEGATIVO SOBRE O METODO + POSITIVO SOBRE OS DADOS. (1) O deficit EMPIRICO delta_emp(3,n)=N_3/<null> e ACHATADO ~0.945 (deriva -0.009 em n=30..60) — reconfirma a invariancia do Exp05. (2) MAS a formula esparsa de Newman tem VIES CRESCENTE (E[T]/<null> sobe 1.013->1.075) porque o TCG tem densidade constante ~6/pi^2, nunca esparso. Logo delta_config drifta para 0.822 acompanhando o vies, e NAO estabelece delta_inf(3): o valor confiavel e o empirico ~0.945, mensuravel so ate n=60. Criterio de morte parcial da H5d: a via Newman NAO captura delta_inf(3); precisa de formula de configuration model DENSO.
status: INCONCLUSIVO
nivel_rigor: R1
node: v22.20.0; runtime: 4.2s
```

## Parte A — Validação: E[T]_config (Newman) vs null empírico (double-edge swap)

> E[T]_config = S³/(48 m³), S = Σ d_i(d_i−1), m = nº de arestas. Pré-condição declarada:
> razão E[T]_config/⟨N₃(null)⟩ ∈ [0.85,1.15] (sucesso) ou [0.7,1.3] (sinal mínimo).

| n | m | N₃(TCG) | E[T]_config | ⟨N₃(null)⟩ ± σ | E[T]/⟨null⟩ | δ_emp=N₃/⟨null⟩ | δ_cfg=N₃/E[T] |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | 277 | 1285 | 1367.6 | 1349.8 ± 4.2 | 1.013 | 0.952 | 0.940 |
| 35 | 383 | 2088 | 2230.4 | 2214.8 ± 6.1 | 1.007 | 0.943 | 0.936 |
| 40 | 489 | 2968 | 3270.1 | 3163.2 ± 8.2 | 1.034 | 0.938 | 0.908 |
| 45 | 627 | 4431 | 4899.6 | 4678.3 ± 10.2 | 1.047 | 0.947 | 0.904 |
| 50 | 773 | 6106 | 6849.7 | 6447.9 ± 14.2 | 1.062 | 0.947 | 0.891 |
| 55 | 939 | 8166 | 9171.5 | 8653.5 ± 14.5 | 1.060 | 0.944 | 0.890 |
| 60 | 1101 | 10287 | 11736.7 | 10913.6 ± 21.3 | 1.075 | 0.943 | 0.876 |

**Validação:** razão em [0.85,1.15], PORÉM com **viés crescente** (E[T]/⟨null⟩ deriva 0.062 de n=30 a n=60). δ_empírico é **achatado** (Δ=-0.009).

> **Leitura crítica (§35):** o gate [0.85,1.15] é satisfeito, mas a razão E[T]/⟨null⟩ **sobe monotonicamente** — o TCG tem densidade de arestas constante (→6/π²≈0.61), então **nunca é esparso** e a fórmula de Newman guarda um viés que não some e cresce. Consequência: δ_config e δ_empírico **divergem** (0.82 vs 0.94), e a "convergência" de δ_config na Parte B acompanha o viés da fórmula, não o déficit verdadeiro.

## Parte B — Convergência analítica: δ_config(3,n) para n grande

> δ_config = N₃(TCG)/E[T]_config, tudo exato/analítico (sem Monte Carlo). Escala O(n²).

| n | m | N₃(TCG) | E[T]_config | δ_config(3,n) | t (s) |
|---:|---:|---:|---:|---:|---:|
| 50 | 773 | 6106 | 6849.7 | 0.8914 | 0.0 |
| 100 | 3043 | 47086 | 55181.3 | 0.8533 | 0.0 |
| 200 | 12231 | 387439 | 462830.9 | 0.8371 | 0.0 |
| 400 | 48677 | 3056038 | 3689502.8 | 0.8283 | 0.0 |
| 800 | 194749 | 24505779 | 29720595.2 | 0.8245 | 0.0 |
| 1600 | 778231 | 195641751 | 237922225.0 | 0.8223 | 0.1 |

**Variação ao dobrar n:**

| n → 2n | Δδ_config |
|---|---:|
| 50 → 100 | -0.0381 |
| 100 → 200 | -0.0162 |
| 200 → 400 | -0.0088 |
| 400 → 800 | -0.0038 |
| 800 → 1600 | -0.0022 |

**Convergência:** δ_config estabiliza numericamente em ~0.822, com variações caindo abaixo de 0.01 — MAS este limite herda o viés crescente da Parte A e **não** deve ser lido como δ_∞(3). O valor confiável do déficit é o empírico ~0.945 (n≤60).

## Red Team

- **Fórmula esparsa em grafo denso:** a Parte A é a pré-condição — mede diretamente quanto E[T]_config difere do null empírico exato. O veredito respeita esse gate.
- **Convergência espúria:** a sequência inteira de δ_config é reportada, não só o limite; a coluna Δδ mostra o sinal e a magnitude de cada passo.
- **Originalidade:** E[T]_config (Newman) e A_3 (Tóth) são conhecidos; a razão δ_config(3,n) e a conjectura δ_∞(3) são a contribuição do lab. Precedência de δ_∞(k) não verificada.

## Limitações

- Configuration model (Newman) e aproximacao esparsa; o TCG e denso (vertice universal). A parte A mede exatamente o erro.
- Convergencia analitica testada ate n=1600; sugestivo, nao prova de limite.
- null empirico limitado a n<=60 (custo de enumeracao de triangulos do null denso).

## Próximo Teste

Trocar a fórmula esparsa por E[T] de configuration model DENSO: probabilidade de aresta p_ij = 1 − exp(−d_i d_j/2m) (ou capada em 1), somando E[T] = Σ_{i<j<k} p_ij p_jk p_ki. Isso remove o viés de densidade constante e permite testar se δ_config→δ_emp≈0.94. Alternativamente, medir δ_∞(3) só empiricamente estendendo o swap com amostragem de triângulos (Monte Carlo de trios) para n≫60.
